#!/usr/bin/env python3
# 今の 53ningen.com の URL(記事、docs、ページ送り、タグとカテゴリの番号)を、新しいサイトで開き、
# 404 のページでないかと、転送を通らないかを確かめる。
# 使い方: python3 scripts/check-urls.py http://127.0.0.1:3100
import collections, glob, json, os, sys, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor

site = sys.argv[1].rstrip('/')
base = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
q = lambda p: urllib.parse.quote(p)
paths = ['/' + q(os.path.basename(f)[:-3]) for f in glob.glob(f'{base}/src/content/posts/*.md')]
paths += ['/docs/' + q(os.path.relpath(f, f'{base}/src/content/docs')[:-3]) for f in glob.glob(f'{base}/src/content/docs/**/*.md', recursive=True)]
# タグとカテゴリは、対応表の番号のうち、公開の記事に付いているもの(今のサイトで開けるもの)を見る
used_tags, used_cats = collections.Counter(), collections.Counter()
for f in glob.glob(f'{base}/src/content/posts/*.md'):
    fm = open(f).read().split('---', 2)[1]
    for line in fm.splitlines():
        if line.startswith('tags:'): used_tags.update(json.loads(line[5:]))
        if line.startswith('category:'): used_cats[json.loads(line[9:])] += 1
paths += [f"/tags/{t['id']}" for t in json.load(open(f'{base}/src/data/tags.json')) if t['name'] in used_tags]
paths += [f"/categories/{c['id']}" for c in json.load(open(f'{base}/src/data/categories.json')) if c['name'] in used_cats]
# 一覧の 2 ページ目から。Next.js 版は 10 件ずつだった。/pages/1 も開けた
for kind, used in (('tags', used_tags), ('categories', used_cats)):
    for t in json.load(open(f'{base}/src/data/{kind}.json')):
        paths += [f"/{kind}/{t['id']}/pages/{n}" for n in range(1, (used[t['name']] + 9) // 10 + 1)]
paths += [f'/pages/{n}' for n in range(1, 38)] + ['/', '/docs', '/privacy', '/rss.xml']

def check(p):
    try:
        with urllib.request.urlopen(site + p, timeout=20) as r:
            body = r.read().decode('utf-8', 'replace')
            hops = r.url != site + p
            return p, r.status, 'ページが見つかりません' in body, hops
    except Exception as e:
        return p, getattr(e, 'code', 0), True, False

with ThreadPoolExecutor(8) as ex:
    results = list(ex.map(check, paths))
bad = [r for r in results if r[1] != 200 or r[2]]
moved = [r for r in results if r[3]]
print(f'{len(results)} 件のうち、開けないもの {len(bad)} 件、転送を通るもの {len(moved)} 件')
for p, code, nf, _ in bad[:30]:
    print('NG', code, urllib.parse.unquote(p))
