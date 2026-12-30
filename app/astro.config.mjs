// 53ningen.com の試作。Markdown(src/content/)から静的サイトを作る。
// 記事は /<slug> で開けるように、<slug>.html の形で書き出す(今のサイトと同じ URL)。
import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import remarkCjkFriendly from 'remark-cjk-friendly';
import rehypeKatex from 'rehype-katex';
import remarkSite from './src/markdown/remark-site.mjs';
import rehypeImageLink from './src/markdown/rehype-image-link.mjs';

// 別の URL へ移すだけのページ(古い /tags/<番号>/pages/<n> など)は、サイトマップに載せない
const isRedirect = (url) => {
  const path = decodeURIComponent(new URL(url).pathname).replace(/\/$/, '') || '/index';
  return readFileSync(new URL(`./dist${path}.html`, import.meta.url), 'utf8').includes('<meta http-equiv="refresh"');
};

export default defineConfig({
  site: 'https://53ningen.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap({ filter: (url) => !isRedirect(url) })],
  markdown: {
    // 引用符や ... を “ や … に変えない。書いたとおりに出す
    smartypants: false,
    // remark-cjk-friendly: 「**強調**です」のように、日本語の中の ** が強調にならない CommonMark の決まりを直す
    remarkPlugins: [remarkCjkFriendly, remarkMath, remarkSite],
    rehypePlugins: [rehypeKatex, rehypeImageLink],
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: true,
    },
  },
});
