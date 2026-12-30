// RSS(新しい 30 本)
import rss from '@astrojs/rss';
import { getPosts } from '../lib/content';
import { SITE } from '../lib/site.mjs';

export async function GET(context) {
  const posts = (await getPosts()).slice(0, 30);
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site,
    trailingSlash: false, // 末尾に / があると、GitHub Pages では 404 になる
    items: posts.map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.description,
      link: `/${p.id}`,
      categories: [p.data.category, ...p.data.tags],
    })),
    customData: '<language>ja</language>',
  });
}
