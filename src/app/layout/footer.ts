import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../core/i18n';
import { SITE } from '../core/site';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="wrap">
      <div class="grid">
        <div class="mark">
          <img src="/brand/logo.webp" width="210" height="168" alt="{{ site.name }}" loading="lazy" decoding="async" />
          <p class="tag">{{ t().getHere.tagline }}</p>
        </div>

        <div class="col">
          <h2>{{ t().contact.title }}</h2>
          <a [href]="site.phoneHref">{{ site.phoneDisplay }}</a>
          <a [href]="site.links.googleMaps" target="_blank" rel="noopener noreferrer">{{ t().contact.addressText }}</a>
          <a [href]="site.links.yandexMaps" target="_blank" rel="noopener noreferrer">Yandex Maps</a>
          <a [href]="site.links.airbnb" target="_blank" rel="noopener noreferrer">Airbnb</a>
        </div>

        <nav class="col" aria-label="Footer">
          <h2>{{ t().brand }}</h2>
          <a [routerLink]="i18n.path('')">{{ t().nav.home }}</a>
          <a [routerLink]="i18n.path('about')">{{ t().nav.about }}</a>
          <a [routerLink]="i18n.path('')" fragment="services">{{ t().nav.services }}</a>
          <a [routerLink]="i18n.path('')" fragment="gallery">{{ t().nav.gallery }}</a>
        </nav>

        <div class="col">
          <h2>{{ t().social }}</h2>
          <div class="social">
            <a [href]="site.links.instagram" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><app-icon name="instagram" /></a>
            <a [href]="site.links.facebook" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><app-icon name="facebook" /></a>
            <a [href]="site.links.tiktok" target="_blank" rel="noopener noreferrer" aria-label="TikTok"><app-icon name="tiktok" /></a>
          </div>
        </div>
      </div>

      <div class="base">
        <small>© {{ year }} {{ site.name }}. {{ t().rights }}</small>
        <nav aria-label="Legal">
          <a [routerLink]="i18n.path('privacy')">{{ t().legal.privacy }}</a>
          <a [routerLink]="i18n.path('terms')">{{ t().legal.terms }}</a>
        </nav>
      </div>
    </div>
  `,
  styles: `
    :host { display: block; background: var(--night-2); border-top: 1px solid var(--line); padding: 88px 0 calc(32px + env(safe-area-inset-bottom, 0px)); font-size: .9375rem; }
    .grid { display: grid; gap: 48px; grid-template-columns: 1fr; }
    .mark img { width: 168px; height: auto; opacity: .92; }
    .tag { font: 400 1.25rem/1.3 var(--serif); color: var(--onyx); margin-top: 16px; }
    .col { display: flex; flex-direction: column; gap: 10px; align-items: flex-start; }
    h2 { font: 500 .75rem/1 var(--sans); letter-spacing: .1em; text-transform: uppercase; color: var(--mute); margin-bottom: 10px; }
    .col a { text-decoration: none; color: rgb(237 230 218 / .82); }
    .col a:hover { color: var(--text); }
    .social { display: flex; gap: 10px; }
    .social a { width: 46px; height: 46px; display: grid; place-items: center; border: 1px solid var(--line-strong); border-radius: 50%; transition: border-color .2s, color .2s; }
    .social a:hover { border-color: var(--onyx); color: var(--onyx); }
    .base { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px 24px; margin-top: 72px; padding-top: 24px; border-top: 1px solid var(--line); color: var(--mute); font-size: .8125rem; }
    .base nav { display: flex; gap: 24px; }
    .base a { text-decoration: none; } .base a:hover { color: var(--text); }
    @media (min-width: 720px) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (min-width: 1100px) { .grid { grid-template-columns: 1.4fr 1fr 1fr 1fr; } }
  `,
})
export class Footer {
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
  protected readonly site = SITE;
  protected readonly year = new Date().getFullYear();
}
