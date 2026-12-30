// 記事の画像を、押すと元の大きさで新しいタブに開くリンクにする(Next.js 版と同じ)。
// もともとリンクの中にある画像と、広告の計測用の画像(1px)は、そのままにする。
// HTML で書いた部分は、この時点では文字列(raw)なので、<a> の開き閉じを数えながら置き換える。
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*["']([^"']*)["']`, 'i'))?.[1];
const TOKEN = /<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>|<a\b[^>]*>|<\/a\s*>|<img\b[^>]*>/gi;

export default function rehypeImageLink() {
  return (tree) => {
    let depth = 0; // いま入っている <a> の数
    const walk = (parent) => {
      parent.children = parent.children.map((node) => {
        if (node.type === 'raw') {
          node.value = node.value.replace(TOKEN, (tag) => {
            if (/^<a\b/i.test(tag)) depth++;
            else if (/^<\/a/i.test(tag)) depth = Math.max(0, depth - 1);
            else if (/^<img\b/i.test(tag) && !depth) {
              const src = attr(tag, 'src');
              if (src && attr(tag, 'width') !== '1') return `<a href="${src}" target="_blank" rel="noopener">${tag}</a>`;
            }
            return tag;
          });
          return node;
        }
        if (node.type !== 'element') return node;
        if (node.tagName === 'img' && !depth && node.properties?.src) {
          return {
            type: 'element',
            tagName: 'a',
            properties: { href: node.properties.src, target: '_blank', rel: ['noopener'] },
            children: [node],
          };
        }
        if (node.tagName === 'a') {
          depth++;
          walk(node);
          depth--;
        } else if (node.children) walk(node);
        return node;
      });
    };
    walk(tree);
  };
}
