// Release gate, runs at the end of `npm run build`. Fails the build (exit 1) if any
// prerendered page has a broken internal link, a missing file, a missing #anchor,
// the wrong language tag, or no title/heading/description. Also guards file sizes.
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';

const OUT = new URL('../dist/soho-rooms/browser/', import.meta.url).pathname;
const LIMITS = { image: 450 * 1024, html: 160 * 1024 };
const errors = [];
const fail = (page, msg) => errors.push(`${page}: ${msg}`);

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}
const exists = async (p) => stat(p).then((s) => s.isFile(), () => false);

// Load every page once.
const pages = new Map(); // url path -> html
for await (const file of walk(OUT)) {
  const rel = relative(OUT, file);
  const size = (await stat(file)).size;
  if (/\.(webp|jpe?g|png)$/.test(rel) && size > LIMITS.image) fail(rel, `image is ${(size / 1024) | 0} KB (limit ${LIMITS.image / 1024} KB)`);
  if (!rel.endsWith('index.html') || rel === 'index.csr.html') continue;
  const html = await readFile(file, 'utf8');
  if (html.length > LIMITS.html) fail(rel, `HTML is ${(html.length / 1024) | 0} KB`);
  pages.set(('/' + rel.replace(/index\.html$/, '')).replace(/(.)\/$/, '$1'), html);
}
const pagePath = (p) => (p === '/' ? '/' : p.replace(/\/$/, ''));
const idsOf = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

for (const [path, html] of pages) {
  const page = path;
  const expectedLang = path.startsWith('/ka') ? 'ka' : path.startsWith('/ru') ? 'ru' : 'en';
  if (!html.includes(`<html lang="${expectedLang}"`)) fail(page, `<html lang> should be "${expectedLang}"`);
  if (!/<title>[^<]{3,}<\/title>/.test(html)) fail(page, 'missing <title>');
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) fail(page, 'should have exactly one <h1>');
  if (!/<meta name="description" content="[^"]{20,}"/.test(html)) fail(page, 'missing meta description');
  if (/\{\{|\bundefined\b<|>undefined</.test(html)) fail(page, 'unrendered template text');

  // Anything before <base href> resolves against the page URL, which breaks on hosts that
  // add a trailing slash (/ka/about → /ka/about/). Those URLs must be absolute.
  const beforeBase = html.split('<base ')[0];
  for (const [, url] of beforeBase.matchAll(/<(?:link|script|img)\b[^>]*?\s(?:src|href)="([^"]+)"/g))
    if (!/^(\/|https?:|data:)/.test(url)) fail(page, `relative URL before <base>: ${url}`);

  // Local files referenced by src / href / srcset.
  const refs = new Set();
  // Only real HTML elements (not component hosts like <app-photo src="pool">).
  for (const [, url] of html.matchAll(/<(?:a|img|link|script|source)\b[^>]*?\s(?:src|href)="([^"]+)"/g)) refs.add(url);
  for (const [, set] of html.matchAll(/<(?:img|link|source)\b[^>]*?\s(?:srcset|imagesrcset)="([^"]+)"/g))
    set.split(',').forEach((part) => refs.add(part.trim().split(/\s+/)[0]));

  for (const ref of refs) {
    if (/^(https?:|mailto:|tel:|data:|#)/.test(ref)) continue;
    const [pathPart, hash] = ref.split('#');
    const abs = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
    if (/\.[a-z0-9]+$/i.test(abs)) {
      if (!(await exists(join(OUT, abs)))) fail(page, `missing file ${ref}`);
      continue;
    }
    const target = pages.get(pagePath(abs));
    if (!target) fail(page, `link to missing page ${ref}`);
    else if (hash && !idsOf(target).has(hash)) fail(page, `link to missing anchor ${ref}`);
  }

  // External links opened in a new tab must not leak window.opener / referrer.
  for (const [tag] of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g))
    if (!/rel="[^"]*noopener[^"]*noreferrer/.test(tag)) fail(page, `unsafe target=_blank: ${tag.slice(0, 80)}`);
}

if (!(await exists(join(OUT, '404.html')))) errors.push('404.html missing');
if (!(await exists(join(OUT, '_headers')))) errors.push('_headers missing');

if (errors.length) {
  console.error(`\n✘ verify: ${errors.length} problem(s)\n  ${errors.join('\n  ')}\n`);
  process.exit(1);
}
console.log(`verify: ${pages.size} pages OK (links, anchors, files, lang, headings, sizes).`);
