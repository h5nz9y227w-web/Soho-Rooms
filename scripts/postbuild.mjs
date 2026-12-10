// Runs after `ng build`. Produces deploy-ready files in dist/soho-rooms/browser:
//  - _headers   security + caching headers (Netlify, Cloudflare Pages)
//               with a strict, hash-based Content-Security-Policy computed from the real HTML
//  - 404.html   the prerendered not-found page, where static hosts look for it
//  - sitemap.xml + robots.txt sitemap line, once SITE.url is set in src/app/core/site.ts
import { createHash } from 'node:crypto';
import { copyFile, readFile, readdir, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const OUT = join(root, 'dist/soho-rooms/browser');

// Read the few settings we need straight from the TS source so there is one source of truth.
const siteTs = await readFile(join(root, 'src/app/core/site.ts'), 'utf8');
const setting = (key) => siteTs.match(new RegExp(`${key}:\\s*'([^']*)'`))?.[1] ?? '';
const SITE_URL = setting('url').replace(/\/$/, '');

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

const mediaFiles = await readdir(join(OUT, 'media'));
const FONT_PRELOADS = {
  en: [/^onest-latin-wght/, /^prata-latin-400/],
  ru: [/^onest-cyrillic-wght/, /^prata-latin-400/],
  ka: [/^noto-sans-georgian-georgian-wght/, /^noto-serif-georgian-georgian-wght/],
};

// 1. Hash every inline script the browser would execute (importmap counts as script under CSP).
const hashes = new Set();
const pages = [];
const EXECUTABLE = /^(|text\/javascript|module|importmap)$/i;
for await (const file of walk(OUT)) {
  if (!file.endsWith('.html')) continue;
  let html = await readFile(file, 'utf8');
  pages.push(relative(OUT, file));

  // Preload exactly the fonts this page's language renders above the fold, so text
  // doesn't wait for the stylesheet to be parsed first.
  if (!html.includes('rel="preload" as="font"')) {
    const lang = html.match(/<html lang="(\w+)"/)?.[1] ?? 'en';
    const links = FONT_PRELOADS[lang]
      .map((re) => mediaFiles.find((f) => re.test(f)))
      .filter(Boolean)
      .map((f) => `<link rel="preload" as="font" type="font/woff2" href="/media/${f}" crossorigin>`)
      .join('');
    html = html.replace('</title>', `</title>${links}`);
  }

  // Give modulepreload links the same SRI hash as the import map, otherwise the
  // browser discards the preload and downloads each chunk a second time.
  const map = html.match(/<script type="importmap">([\s\S]*?)<\/script>/)?.[1];
  if (map) {
    const integrity = JSON.parse(map).integrity ?? {};
    html = html.replace(/<link rel="modulepreload" href="([^"]+)">/g, (tag, href) => {
      const sri = integrity[`./${href.replace(/^\.?\//, '')}`];
      return sri ? `<link rel="modulepreload" href="${href}" crossorigin="anonymous" integrity="${sri}">` : tag;
    });
    await writeFile(file, html);
  }

  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\bsrc=/i.test(attrs)) continue;
    const type = attrs.match(/\btype=["']?([^"'\s>]*)/i)?.[1] ?? '';
    if (!EXECUTABLE.test(type)) continue; // JSON-LD / ng-state are data, not code
    hashes.add(`'sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}'`);
  }
  if (/\son[a-z]+=["']/i.test(html.replace(/<script[\s\S]*?<\/script>/gi, ''))) {
    throw new Error(`Inline event handler found in ${file}; it would be blocked by CSP.`);
  }
}


const csp = [
  "default-src 'self'",
  `script-src 'self' ${[...hashes].sort().join(' ')}`,
  // Angular writes component styles into <style> tags at runtime.
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "require-trusted-types-for 'script'",
  "trusted-types angular angular#bundler angular#unsafe-bypass",
  'upgrade-insecure-requests',
].join('; ');

const headers = `/*
  Content-Security-Policy: ${csp}
  Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()
  Cross-Origin-Opener-Policy: same-origin
  Cross-Origin-Resource-Policy: same-origin
  X-Permitted-Cross-Domain-Policies: none

/*.js
  Cache-Control: public, max-age=31536000, immutable
/*.css
  Cache-Control: public, max-age=31536000, immutable
/media/*
  Cache-Control: public, max-age=31536000, immutable
/img/*
  Cache-Control: public, max-age=2592000
/brand/*
  Cache-Control: public, max-age=2592000
/*.html
  Cache-Control: public, max-age=0, must-revalidate
/
  Cache-Control: public, max-age=0, must-revalidate
`;
await writeFile(join(OUT, '_headers'), headers);

// The same policy as a <meta> tag in every page, so it works on hosts that don't read
// _headers (Render, GitHub Pages, S3...). The script hashes change on every build, which
// is why this can't live in static host config. frame-ancestors is not allowed in a meta
// tag, so clickjacking protection comes from the X-Frame-Options header (render.yaml / _headers).
const metaCsp = csp
  .split('; ')
  .filter((d) => !d.startsWith('frame-ancestors'))
  .join('; ');
for await (const file of walk(OUT)) {
  if (!file.endsWith('.html')) continue;
  const html = (await readFile(file, 'utf8')).replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, '');
  if (!html.includes('<meta charset="utf-8">')) throw new Error(`No <meta charset> in ${file}`);
  // Must come before any <script>, so it goes right after the charset tag.
  await writeFile(
    file,
    html.replace('<meta charset="utf-8">', `<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${metaCsp}">`),
  );
}

// 2. Static hosts serve /404.html for unknown URLs.
await copyFile(join(OUT, '404/index.html'), join(OUT, '404.html'));

// 3. Sitemap, only when the real domain is known.
if (SITE_URL) {
  const urls = pages
    .filter((p) => p.endsWith('index.html') && !p.startsWith('404'))
    .map((p) => `${SITE_URL}/${p.replace(/index\.html$/, '')}`.replace(/\/$/, '') || SITE_URL);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u}</loc></url>`)
    .join('\n')}\n</urlset>\n`;
  await writeFile(join(OUT, 'sitemap.xml'), xml);
  const robots = await readFile(join(OUT, 'robots.txt'), 'utf8');
  await writeFile(join(OUT, 'robots.txt'), `${robots.trim()}\nSitemap: ${SITE_URL}/sitemap.xml\n`);
}

console.log(`postbuild: ${pages.length} pages, ${hashes.size} inline script hash(es) in CSP${SITE_URL ? ', sitemap written' : ''}.`);
