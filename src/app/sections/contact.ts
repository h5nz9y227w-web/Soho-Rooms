import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../core/i18n';
import { SITE } from '../core/site';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-contact',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'section', id: 'contact' },
  template: `
    <div class="wrap grid">
      <div class="intro">
        <h2 class="display reveal">{{ t().contact.title }}</h2>
        <p class="lead">{{ t().contact.lead }}</p>
        <a class="call" [href]="site.phoneHref">
          <app-icon name="phone" />
          <span><small>{{ t().quick.call }}</small>{{ site.phoneDisplay }}</span>
        </a>
        <div class="cta">
          <a class="btn ghost" [href]="site.links.airbnb" target="_blank" rel="noopener noreferrer">{{ t().hero.book }} <app-icon name="external" /></a>
          <a class="btn ghost" [href]="site.links.googleMaps" target="_blank" rel="noopener noreferrer">Google Maps</a>
          <a class="btn ghost" [href]="site.links.yandexMaps" target="_blank" rel="noopener noreferrer">Yandex Maps</a>
        </div>
      </div>

      <ul class="rows">
        <li>
          <a [href]="site.links.googleMaps" target="_blank" rel="noopener noreferrer">
            <app-icon name="pin" />
            <span><small>{{ t().contact.address }}</small>{{ t().contact.addressText }}</span>
          </a>
        </li>
        <li>
          <a [href]="site.links.instagram" target="_blank" rel="noopener noreferrer">
            <app-icon name="instagram" />
            <span><small>Instagram</small>&#64;sohoroomstbilisi</span>
          </a>
        </li>
        <li>
          <a [href]="site.links.facebook" target="_blank" rel="noopener noreferrer">
            <app-icon name="facebook" />
            <span><small>Facebook</small>Soho Rooms Tbilisi</span>
          </a>
        </li>
        <li>
          <a [href]="site.links.tiktok" target="_blank" rel="noopener noreferrer">
            <app-icon name="tiktok" />
            <span><small>TikTok</small>&#64;sohoroomstbilisi_</span>
          </a>
        </li>
      </ul>
    </div>
  `,
  styles: `
    :host { background: var(--night-2); scroll-margin-top: var(--header-h); }
    .grid { display: grid; gap: 56px; align-items: center; }
    .lead { margin-top: 28px; }
    /* The phone number is the main action now: big, gold, one tap to call. */
    .call { display: inline-flex; align-items: center; gap: 20px; margin-top: 40px; padding: 22px 32px 22px 26px;
      background: var(--onyx); color: #17120b; text-decoration: none; font: 400 clamp(1.5rem, 4vw, 2.25rem)/1.1 var(--serif);
      transition: background .2s; }
    .call:hover { background: var(--onyx-soft); }
    .call app-icon { width: 30px; height: 30px; }
    .call small { display: block; font: 500 .75rem/1.6 var(--sans); letter-spacing: .1em; text-transform: uppercase; opacity: .75; }
    .cta { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
    .rows { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
    .rows a { display: flex; align-items: center; gap: 20px; padding: 22px 0; border-bottom: 1px solid var(--line); text-decoration: none; font: 400 clamp(1.2rem, 2.2vw, 1.5rem)/1.3 var(--serif); overflow-wrap: anywhere; transition: color .2s; }
    .rows a:hover { color: var(--onyx); }
    .rows app-icon { width: 22px; height: 22px; color: var(--onyx); flex: none; }
    .rows small { display: block; font: 400 .75rem/1.6 var(--sans); letter-spacing: .1em; text-transform: uppercase; color: var(--mute); }
    @media (min-width: 1000px) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8%; } }
  `,
})
export class Contact {
  protected readonly t = inject(I18n).t;
  protected readonly site = SITE;
}
