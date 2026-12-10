# Soho Rooms Tbilisi

Angular 22 site, prerendered to static HTML. Three languages (`/`, `/ka/`, `/ru/`), no server needed.

## Commands

```bash
npm install
npm start          # dev server, http://localhost:4200
npm run build      # production build → dist/soho-rooms/browser  (deploy this folder)
                   # ends with a check that fails the build on broken links, missing files,
                   # missing anchors, wrong language tags or oversized images
npm run preview    # serve the build WITH production security headers, http://localhost:4300
npm run images     # re-generate WebP images after changing anything in /photos or /brand
```

## Where things live

| What | File |
|---|---|
| Phone, social links, Airbnb, form endpoint, domain | `src/app/core/site.ts` |
| All text in EN / KA / RU, photo descriptions | `src/app/content/copy.ts` |
| Guest reviews (section appears once this has entries) | `src/app/content/reviews.ts` |
| Colours, fonts, spacing | `src/styles.scss` (`:root` block) |
| Page sections | `src/app/sections/` |
| Original photos | `photos/` (edit here, then `npm run images`) |

## Hosting

**Render** (free static site): push this folder to a GitHub repo, then in Render choose
New → Blueprint and pick the repo. `render.yaml` sets the build command, publish folder,
Node version and headers. Every push to the repo redeploys the site.

**Netlify / Cloudflare Pages**: deploy `dist/soho-rooms/browser`; they read the generated `_headers`.

The Content-Security-Policy is written into every page as a `<meta>` tag by the build, so it
works on any host, including ones that ignore `_headers`.

## Before going live

0. Add 3–6 real guest reviews to `src/app/content/reviews.ts` (copy them from Airbnb/Google).

1. Set `url` in `site.ts` to your domain → enables canonical/hreflang tags and `sitemap.xml`.
2. Check the Airbnb link in `site.ts` opens your listing.

## Security notes

- Strict Content-Security-Policy: scripts only from this site plus the exact hashes of Angular's
  own inline bootstrap scripts (computed at build time in `scripts/postbuild.mjs`), Trusted Types on,
  no framing, no third-party requests at all (fonts are self-hosted).
- Subresource Integrity on every script and stylesheet.
- Templates never inject raw HTML; Angular escapes all text.
- Contact form: length limits, input cleaning, honeypot, minimum fill time, 30 s cooldown.
- If you add a third-party script or service later, its domain must be added to the CSP in
  `scripts/postbuild.mjs` or the browser will block it.
# Soho-Rooms
# Soho-Rooms
