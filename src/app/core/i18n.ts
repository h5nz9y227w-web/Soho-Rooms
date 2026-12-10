import { Injectable, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { COPY, LANGS, type Lang } from '../content/copy';
import { storage } from './storage';

const PREF_KEY = 'lang';
/** Keep in sync with the `pages` list in app.routes.ts */
const TRANSLATED_PAGES = ['', 'about', 'privacy', 'terms'];

/** Language lives in the URL: /about (en), /ka/about, /ru/about. Every page is prerendered per language. */
export function splitUrl(url: string): { lang: Lang; page: string } {
  const path = url.split(/[?#]/)[0];
  const [, first = '', ...rest] = path.split('/');
  if ((LANGS as readonly string[]).includes(first) && first !== 'en') {
    return { lang: first as Lang, page: rest.join('/') };
  }
  return { lang: 'en', page: path.replace(/^\//, '') };
}

@Injectable({ providedIn: 'root' })
export class I18n {
  private readonly router = inject(Router);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  readonly lang = computed(() => splitUrl(this.url()).lang);
  readonly page = computed(() => splitUrl(this.url()).page);
  readonly t = computed(() => COPY[this.lang()]);

  /** Absolute app path for a page in the current (or given) language. */
  path(page = '', lang: Lang = this.lang()): string {
    const clean = page.replace(/^\//, '');
    const prefix = lang === 'en' ? '' : `/${lang}`;
    return `${prefix}/${clean}`.replace(/\/$/, '') || '/';
  }

  /** Same page, other language. Pages that only exist once (e.g. 404) fall back to home. */
  switchTo(lang: Lang): string {
    const page = this.page();
    return this.path(TRANSLATED_PAGES.includes(page) ? page : '', lang);
  }

  remember(lang: Lang): void {
    storage.set(PREF_KEY, lang);
  }

  preferred(): Lang | null {
    const v = storage.get(PREF_KEY);
    return v && (LANGS as readonly string[]).includes(v) ? (v as Lang) : null;
  }
}
