// TiDB から、公開中の記事と docs を Markdown に書き出す。下書き、非公開、しまった記事は書き出さない
// タグとカテゴリの番号と名前の対応表も書き出す(URL の /tags/<番号> と /categories/<番号> に使う)
// 注意: 書き出したあとに記事を直している(画像の URL など)。もう一度動かすと、その直しは消える
// 使い方(リポジトリの直下で):
//   set -a; . ~/.config/53ningen-com/db.env; set +a
//   docker compose run --rm -e DATABASE_URL npm run export
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise';

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('DATABASE_URL がありません');
  process.exit(1);
}

const base = join(dirname(fileURLToPath(import.meta.url)), '..');
const postsDir = join(base, 'src', 'content', 'posts');
const docsDir = join(base, 'src', 'content', 'docs');
const dataDir = join(base, 'src', 'data');

const u = new URL(url);
const db = await mysql.createConnection({
  host: u.hostname,
  port: Number(u.port || 4000),
  user: decodeURIComponent(u.username),
  password: decodeURIComponent(u.password),
  database: u.pathname.slice(1),
  ssl: { minVersion: 'TLSv1.2', rejectUnauthorized: true },
  timezone: 'Z', // DATETIME は UTC で入っている
  dateStrings: false,
});

// 2018-04-13T13:55:12+09:00 の形(日本時間)
const jst = (d) => {
  const t = new Date(d.getTime() + 9 * 3600 * 1000).toISOString().slice(0, 19);
  return `${t}+09:00`;
};
const yamlStr = (s) => JSON.stringify(String(s));
const frontMatter = (obj) => {
  const lines = ['---'];
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null || v === '' || v === false || (Array.isArray(v) && !v.length)) continue;
    if (Array.isArray(v)) lines.push(`${k}: [${v.map(yamlStr).join(', ')}]`);
    else if (typeof v === 'boolean') lines.push(`${k}: ${v}`);
    else lines.push(`${k}: ${yamlStr(v)}`);
  }
  lines.push('---', '');
  return lines.join('\n');
};
const body = (s) => (s ?? '').replace(/\r\n/g, '\n').trimEnd() + '\n';

// 番号と名前の対応表。記事の無いものも含めて全部書く(新しいタグは、いちばん大きい番号の次を使う)
const [tags] = await db.query('SELECT id, displayName AS name FROM Tag ORDER BY id');
const [categories] = await db.query('SELECT id, displayName AS name FROM Category ORDER BY id');
mkdirSync(dataDir, { recursive: true });
writeFileSync(join(dataDir, 'tags.json'), JSON.stringify(tags.map(({ id, name }) => ({ id, name })), null, 2) + '\n');
writeFileSync(join(dataDir, 'categories.json'), JSON.stringify(categories.map(({ id, name }) => ({ id, name })), null, 2) + '\n');

// 記事
const [articles] = await db.query(
  `SELECT a.id, a.slug, a.title, a.body, a.description, a.thumbnailUrl, a.isPinned, a.createdAt, a.updatedAt, c.displayName AS category
   FROM Article a LEFT JOIN Category c ON c.id = a.categoryId
   WHERE a.status = 'PUBLISHED' ORDER BY a.id`,
);
const [articleTags] = await db.query(
  `SELECT x.articleId, t.displayName AS name FROM ArticleTag x JOIN Tag t ON t.id = x.tagId ORDER BY x.articleId, x.id`,
);
const tagsOf = new Map();
for (const { articleId, name } of articleTags) {
  if (!tagsOf.has(articleId)) tagsOf.set(articleId, []);
  tagsOf.get(articleId).push(name);
}

rmSync(postsDir, { recursive: true, force: true });
mkdirSync(postsDir, { recursive: true });
for (const a of articles) {
  const fm = frontMatter({
    title: a.title,
    date: jst(a.createdAt),
    updated: a.updatedAt && a.updatedAt.getTime() !== a.createdAt.getTime() ? jst(a.updatedAt) : undefined,
    category: a.category,
    tags: tagsOf.get(a.id) ?? [],
    description: a.description,
    thumbnail: a.thumbnailUrl,
    pinned: Boolean(a.isPinned),
  });
  writeFileSync(join(postsDir, `${a.slug}.md`), fm + body(a.body));
}

// docs(slug の / はフォルダーにする)
const [docs] = await db.query(
  `SELECT slug, title, body, createdAt, updatedAt FROM Document WHERE status = 'PUBLISHED' ORDER BY id`,
);
rmSync(docsDir, { recursive: true, force: true });
for (const d of docs) {
  const file = join(docsDir, `${d.slug.normalize('NFC')}.md`);
  mkdirSync(dirname(file), { recursive: true });
  const fm = frontMatter({
    title: d.title,
    date: jst(d.createdAt),
    updated: d.updatedAt && d.updatedAt.getTime() !== d.createdAt.getTime() ? jst(d.updatedAt) : undefined,
  });
  writeFileSync(file, fm + body(d.body));
}

await db.end();
console.log(`記事 ${articles.length} 本、docs ${docs.length} 本、タグ ${tags.length} 個、カテゴリ ${categories.length} 個`);
