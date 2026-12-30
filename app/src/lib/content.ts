import { getCollection, type CollectionEntry } from 'astro:content';
import tagTable from '../data/tags.json';
import categoryTable from '../data/categories.json';
import { SITE } from './site.mjs';

// タグとカテゴリは、今のサイトと同じ番号の URL(/tags/1、/categories/2)にする
// 対応表に無い名前が記事にあればビルドを止める。新しいタグは src/data/tags.json に、いちばん大きい番号の次で足す
const tagIds = new Map(tagTable.map((t) => [t.name, t.id]));
const categoryIds = new Map(categoryTable.map((c) => [c.name, c.id]));
const idOf = (table: Map<string, number>, kind: string, name: string) => {
  const id = table.get(name);
  if (id === undefined) throw new Error(`${kind}「${name}」の番号が src/data/${kind === 'タグ' ? 'tags' : 'categories'}.json にありません`);
  return id;
};
export const tagId = (name: string) => idOf(tagIds, 'タグ', name);
export const categoryId = (name: string) => idOf(categoryIds, 'カテゴリ', name);

export type Post = CollectionEntry<'posts'>;
export type Doc = CollectionEntry<'docs'>;

// 公開する記事を、新しい順に。下書き(draft: true)は、手元の npm run dev でだけ見える
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getDocs(): Promise<Doc[]> {
  const all = await getCollection('docs', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => a.id.localeCompare(b.id, 'ja'));
}

export function countBy(posts: Post[], key: (p: Post) => string[], idFn: (name: string) => number) {
  const map = new Map<string, { name: string; slug: string; posts: Post[] }>();
  for (const p of posts) {
    for (const name of key(p)) {
      const slug = String(idFn(name));
      const e = map.get(slug) ?? { name, slug, posts: [] };
      e.posts.push(p);
      map.set(slug, e);
    }
  }
  return [...map.values()].sort((a, b) => b.posts.length - a.posts.length || a.name.localeCompare(b.name, 'ja'));
}

export const tagsOf = (posts: Post[]) => countBy(posts, (p) => p.data.tags, tagId);
export const categoriesOf = (posts: Post[]) => countBy(posts, (p) => [p.data.category], categoryId);

// タグとカテゴリの一覧を、ページに分ける
export const groupPages = (posts: Post[]) => Math.ceil(posts.length / SITE.groupPerPage);

// /<番号>/pages/<n> で書き出すページ。Next.js 版(10 件ずつ)にあって今は無いページ番号と、1 ページ目(/pages/1)は、
// /<番号> へ移すだけのページにする(redirect: true)
export const groupPagePaths = (groups: ReturnType<typeof countBy>) =>
  groups.flatMap((g) => {
    const last = groupPages(g.posts);
    const oldLast = Math.ceil(g.posts.length / SITE.oldPerPage);
    return Array.from({ length: Math.max(last, oldLast) }, (_, i) => {
      const page = i + 1;
      return { slug: g.slug, page: String(page), props: { ...g, page, redirect: page === 1 || page > last } };
    });
  });

const fmt = new Intl.DateTimeFormat('ja-JP', { timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit' });
export const formatDate = (d: Date) => fmt.format(d);
