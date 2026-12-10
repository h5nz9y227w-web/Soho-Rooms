import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { LANGS, type Lang } from '../content/copy';
import { SITE } from './site';

const OG_LOCALE: Record<Lang, string> = { en: 'en_US', ka: 'ka_GE', ru: 'ru_RU' };

@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  set(opts: { title?: string; description: string; lang: Lang; page: string; noindex?: boolean }): void {
    const full = opts.title ? `${opts.title} · ${SITE.name}` : SITE.name;
    this.title.setTitle(full);
    this.doc.documentElement.lang = opts.lang;

    this.meta.updateTag({ name: 'description', content: opts.description });
    this.meta.updateTag({ property: 'og:title', content: full });
    this.meta.updateTag({ property: 'og:description', content: opts.description });
    this.meta.updateTag({ property: 'og:locale', content: OG_LOCALE[opts.lang] });
    this.meta.updateTag({ name: 'robots', content: opts.noindex ? 'noindex' : 'index,follow' });

    this.setLinks(opts.lang, opts.page, !!opts.noindex);
  }

  /** canonical + hreflang alternates. Only emitted once SITE.url is configured. */
  private setLinks(lang: Lang, page: string, noindex: boolean): void {
    this.doc.head.querySelectorAll('link[data-seo]').forEach((el) => el.remove());
    if (!SITE.url || noindex) return;

    const href = (l: Lang) => `${SITE.url}${l === 'en' ? '' : `/${l}`}/${page}`.replace(/\/$/, '') || SITE.url;
    const add = (attrs: Record<string, string>) => {
      const link = this.doc.createElement('link');
      Object.entries(attrs).forEach(([k, v]) => link.setAttribute(k, v));
      link.setAttribute('data-seo', '');
      this.doc.head.appendChild(link);
    };

    add({ rel: 'canonical', href: href(lang) });
    LANGS.forEach((l) => add({ rel: 'alternate', hreflang: l, href: href(l) }));
    add({ rel: 'alternate', hreflang: 'x-default', href: href('en') });
    this.meta.updateTag({ property: 'og:url', content: href(lang) });
    this.meta.updateTag({ property: 'og:image', content: `${SITE.url}/brand/og.jpg` });
  }
}
