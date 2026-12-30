#!/usr/bin/env python3
# 試作の確かめ用。古いサイト(.work/cache/ に取ってあるページ)と、新しいサイト(dist/)の本文の文字を比べる。
# 空白と記号を除いた文字の並びから、10 字ずつの切れ端を作り、古い側の切れ端が新しい側にどれだけあるかを出す。
# 使い方: python3 scripts/compare.py   (dist/ を作ってから)
import glob, html, os, re, sys, urllib.parse

base = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cache = os.path.join(base, '.work', 'cache')

def text(fragment):
    fragment = re.sub(r'<(script|style|svg|annotation)[\s\S]*?</\1>', '', fragment)
    fragment = re.sub(r'<span class="katex-mathml">[\s\S]*?</span>', '', fragment)
    t = html.unescape(re.sub(r'<[^>]+>', ' ', fragment))
    return re.sub(r'[\W_]+', '', t)

def old_body(h):
    i = h.find('text-primary text-md">')
    if i < 0: return ''
    i += len('text-primary text-md">')
    j = h.find('Pinned Articles', i)
    return h[i:j if j > 0 else None]

def new_body(h):
    i = h.find('<div class="prose">'); j = h.find('</article>', i)
    return h[i:j].replace('X の投稿を見る', '')

def shingles(s, n=10, step=1):
    return {s[k:k+n] for k in range(0, max(1, len(s) - n + 1), step)}

rows = []
for f in sorted(glob.glob(os.path.join(base, 'src', 'content', 'posts', '*.md'))):
    slug = os.path.basename(f)[:-3]
    old = os.path.join(cache, urllib.parse.quote('/' + urllib.parse.quote(slug, safe=''), safe='') + '.html')
    new = os.path.join(base, 'dist', slug + '.html')
    if not (os.path.exists(old) and os.path.exists(new)):
        rows.append((0, slug, 'ファイルなし')); continue
    a = text(old_body(open(old).read())); b = text(new_body(open(new).read()))
    sa, sb = shingles(a, step=3), shingles(b)
    score = len(sa & sb) / len(sa) if sa else 1
    rows.append((score, slug, f'{len(a)} → {len(b)} 字'))

rows.sort()
bad = [r for r in rows if r[0] < 0.97]
print(f'{len(rows)} 本のうち、97% 未満が {len(bad)} 本')
for s, slug, note in bad[:40]:
    print(f'{s:.3f} {slug} {note}')
