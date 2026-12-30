// このサイトの Markdown の独自の書き方。今のサイト(Next.js の Markdown.tsx)と同じ表示にするものと、図の書き方。
//
// - ```mermaid のコードブロックは、Mermaid の図(ブラウザーで描く)
// - ![説明](図.mmd) は、記事と同じフォルダーの .mmd を読んで Mermaid の図にする
// - ```twitter のコードブロック(中身は投稿の ID)は、X の投稿の埋め込み
// - https:// で始まらない画像のパスは、前に画像の置き場所(SITE.imageBase)を付ける
// - 外へのリンクは、新しいタブで開く
//
// 図や埋め込みがあるページには、file.data.astro.frontmatter に印(hasMermaid、hasTweet)を付け、
// レイアウトが、そのページにだけスクリプトを読み込む。
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { visit } from 'unist-util-visit';
import { SITE } from '../lib/site.mjs';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const mermaidHtml = (src, caption) =>
  `<figure class="mermaid-fig"><pre class="mermaid">${esc(src.trim())}</pre>${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}</figure>`;
const isExternal = (url) => /^(https?:)?\/\//i.test(url) || /^(data|mailto):/i.test(url);

export default function remarkSite() {
  return (tree, file) => {
    const fm = (file.data.astro ??= {}).frontmatter ??= {};
    const dir = file.path ? dirname(file.path) : process.cwd();

    visit(tree, 'code', (node, index, parent) => {
      if (node.lang === 'mermaid') {
        fm.hasMermaid = true;
        parent.children[index] = { type: 'html', value: mermaidHtml(node.value) };
      } else if (node.lang === 'twitter') {
        fm.hasTweet = true;
        const id = node.value.trim();
        if (!/^\d+$/.test(id)) return;
        parent.children[index] = {
          type: 'html',
          value: `<blockquote class="twitter-tweet" data-dnt="true"><a href="https://twitter.com/i/status/${id}">X の投稿を見る</a></blockquote>`,
        };
      }
    });

    // 画像だけの段落に .mmd があれば、段落ごと図にする
    visit(tree, 'paragraph', (node, index, parent) => {
      const only = node.children.filter((c) => !(c.type === 'text' && !c.value.trim()));
      if (only.length !== 1 || only[0].type !== 'image' || !/\.mmd$/i.test(only[0].url)) return;
      const img = only[0];
      const path = join(dir, img.url);
      if (!existsSync(path)) throw new Error(`${file.path}: Mermaid の図のファイルがありません: ${img.url}`);
      fm.hasMermaid = true;
      parent.children[index] = { type: 'html', value: mermaidHtml(readFileSync(path, 'utf8'), img.alt) };
    });

    visit(tree, 'image', (node) => {
      if (!isExternal(node.url) && !node.url.startsWith('/')) node.url = `${SITE.imageBase}/${node.url}`;
    });

    // HTML で書いた <img src="パス"> にも、置き場所を付ける
    visit(tree, 'html', (node) => {
      node.value = node.value.replace(/(<img\b[^>]*\bsrc=")(?!https?:|\/\/|\/|data:)([^"]+)"/gi, (_, a, src) => `${a}${SITE.imageBase}/${src}"`);
    });

    visit(tree, 'link', (node) => {
      if (/^https?:\/\//i.test(node.url)) {
        node.data ??= {};
        node.data.hProperties = { ...(node.data.hProperties ?? {}), target: '_blank', rel: 'noopener' };
      }
    });
  };
}
