// Serves the production build locally WITH the headers from _headers applied,
// so you can test the real Content-Security-Policy before deploying.
// Usage: npm run build && npm run preview   →   http://localhost:4300
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const ROOT = new URL('../dist/soho-rooms/browser/', import.meta.url).pathname;
const PORT = Number(process.env.PORT) || 4300;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.woff': 'font/woff', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.txt': 'text/plain', '.xml': 'application/xml', '.svg': 'image/svg+xml',
};

// Parse the Netlify/Cloudflare-style _headers file.
const rules = [];
let cur = null;
for (const line of (await readFile(join(ROOT, '_headers'), 'utf8')).split('\n')) {
  if (!line.trim()) continue;
  if (!/^\s/.test(line)) rules.push((cur = { pattern: line.trim(), headers: {} }));
  else if (cur) {
    const i = line.indexOf(':');
    cur.headers[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
}
const matches = (pattern, path) =>
  new RegExp(`^${pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`).test(path);

async function resolve(path) {
  const safe = normalize(decodeURIComponent(path)).replace(/^(\.\.[/\\])+/, '');
  for (const p of [safe, join(safe, 'index.html'), `${safe}.html`]) {
    const full = join(ROOT, p);
    if (!full.startsWith(ROOT)) return null;
    try {
      if ((await stat(full)).isFile()) return full;
    } catch {}
  }
  return null;
}

createServer(async (req, res) => {
  const path = new URL(req.url, 'http://x').pathname;
  let file = await resolve(path);
  const status = file ? 200 : 404;
  file ??= join(ROOT, '404.html');
  for (const r of rules) if (matches(r.pattern, path)) for (const [k, v] of Object.entries(r.headers)) res.setHeader(k, v);
  res.setHeader('Content-Type', TYPES[extname(file)] ?? 'application/octet-stream');
  res.writeHead(status);
  res.end(await readFile(file));
}).listen(PORT, () => console.log(`Preview with production headers: http://localhost:${PORT}`));
