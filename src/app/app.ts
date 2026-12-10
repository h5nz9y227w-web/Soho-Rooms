import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { I18n, splitUrl } from './core/i18n';
import { Footer } from './layout/footer';
import { Header } from './layout/header';
import { QuickContact } from './layout/quick-contact';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, QuickContact],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip" href="#main">{{ t().nav.skip }}</a>
    <app-header />
    <main id="main" tabindex="-1"><router-outlet /></main>
    <app-footer />
    <app-quick-contact />
  `,
  styles: `
    .skip { position: fixed; top: 8px; left: 8px; z-index: 100; padding: 12px 18px; background: var(--onyx); color: #17120b; text-decoration: none; transform: translateY(-160%); transition: transform .2s; }
    .skip:focus { transform: none; }
    main:focus { outline: none; }
  `,
})
export class App {
  protected readonly t = inject(I18n).t;

  constructor() {
    const i18n = inject(I18n);
    const router = inject(Router);

    // A returning visitor who picked Georgian or Russian lands on the home page
    // in that language. Only on the bare home URL, so shared links are respected.
    afterNextRender(() => {
      const pref = i18n.preferred();
      const { lang, page } = splitUrl(location.pathname);
      if (pref && pref !== lang && page === '' && !location.hash) {
        void router.navigateByUrl(i18n.path('', pref), { replaceUrl: true });
      }
    });
  }
}
