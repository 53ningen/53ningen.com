// dist/ を、GitHub Pages と同じ返し方で見るためのサーバー。
// astro preview は、末尾に / がある URL に Astro 自身の 404 を返すので、サイトの 404.html の動きを確かめられない。
// - /foo は foo、foo.html の順に探す
// - /foo/ は foo/index.html だけを探す
// - /foo のファイルが無く、foo フォルダーがあれば、/foo/ へ 301 で移す
// - 無ければ 404.html を 404 で返す
// 使い方: npm run preview
import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { extname, join, resolve, sep } from 'node:path';

const root = resolve('dist');
const port = Number(process.env.PORT ?? 3000);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.xml': 'application/xml', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.wasm': 'application/wasm', '.txt': 'text/plain; charset=utf-8',
};
const isFile = (p) => p.startsWith(root + sep) && (statSync(p, { throwIfNoEntry: false })?.isFile() ?? false);

function find(pathname) {
  const p = join(root, pathname);
  if (pathname.endsWith('/')) return [join(p, 'index.html')].find(isFile);
  return [p, `${p}.html`].find(isFile);
}

const isDir = (p) => p.startsWith(root + sep) && (statSync(p, { throwIfNoEntry: false })?.isDirectory() ?? false);

createServer((req, res) => {
  let file;
  try {
    const [path, query] = req.url.split('?');
    const pathname = decodeURIComponent(path);
    file = find(pathname);
    if (!file && !pathname.endsWith('/') && isDir(join(root, pathname))) {
      res.writeHead(301, { Location: `${path}/${query === undefined ? '' : `?${query}`}`, 'Cache-Control': 'no-store' });
      return res.end();
    }
  } catch {
    // 読めない URL は 404 にする
  }
  const status = file ? 200 : 404;
  file ??= join(root, '404.html');
  res.writeHead(status, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' });
  if (req.method === 'HEAD') return res.end();
  createReadStream(file).on('error', () => res.end()).pipe(res);
}).listen(port, '0.0.0.0', () => console.log(`http://localhost:${port}/`));
