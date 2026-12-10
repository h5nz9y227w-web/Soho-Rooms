import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../core/i18n';
import { SITE } from '../core/site';
import { Icon } from '../shared/icon';
import { Photo } from '../shared/photo';

@Component({
  selector: 'app-hero',
  imports: [Photo, Icon, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-photo class="bg" src="pool" ratio="auto" sizes="100vw" position="30% 50%" [priority]="true" />

    <div class="content wrap">
      <p class="place">{{ t().hero.place }}</p>
      <h1>{{ t().hero.title }}</h1>
      <div class="row">
        <p class="lead">{{ t().hero.lead }}</p>
        <div class="cta">
          <a class="btn" [routerLink]="i18n.path('')" fragment="gallery">{{ t().hero.photos }} <app-icon name="arrow" /></a>
          <a class="btn ghost" [href]="site.links.airbnb" target="_blank" rel="noopener noreferrer">{{ t().hero.book }} <app-icon name="external" /></a>
        </div>
      </div>
    </div>

    <dl class="facts wrap">
      @for (f of t().getHere.items.slice(1); track f[0]) {
        <div><dt>{{ f[0] }}</dt><dd>{{ f[1] }}</dd></div>
      }
    </dl>
  `,
  styles: `
    :host { position: relative; display: flex; flex-direction: column; justify-content: flex-end; min-height: 100svh; isolation: isolate; color: #f6f0e6; }
    .bg { position: absolute; inset: 0; z-index: -1; }
    .bg::after { content: ''; position: absolute; inset: 0; background:
      linear-gradient(180deg, rgb(13 11 9 / .55) 0%, rgb(13 11 9 / 0) 22%),
      linear-gradient(0deg, rgb(13 11 9 / .92) 0%, rgb(13 11 9 / .35) 42%, rgb(13 11 9 / 0) 70%); }
    .content { padding-top: calc(var(--header-h) + 80px); }
    .place { font-size: .8125rem; letter-spacing: .1em; text-transform: uppercase; color: rgb(246 240 230 / .75); }
    h1 { font-size: clamp(3.6rem, 13vw, 11.5rem); line-height: .92; letter-spacing: -.025em; margin: 18px 0 0 -.04em; }
    .row { display: grid; gap: 28px; margin-top: 32px; align-items: end; }
    .lead { color: rgb(246 240 230 / .86); max-width: 40ch; font-size: clamp(1.05rem, 1.5vw, 1.25rem); }
    .cta { display: flex; flex-wrap: wrap; gap: 12px; }
    .facts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); max-width: var(--max); margin: 56px auto 0; padding-block: 22px calc(22px + env(safe-area-inset-bottom, 0px)); border-top: 1px solid rgb(246 240 230 / .2); gap: 16px; }
    .facts dt { font: 400 clamp(1.1rem, 2vw, 1.5rem)/1.2 var(--serif); }
    .facts dd { margin: 4px 0 0; font-size: .8125rem; color: rgb(246 240 230 / .66); line-height: 1.4; }
    :host-context(:lang(ka)) h1 { font-size: clamp(2.8rem, 11vw, 9.5rem); }
    @media (min-width: 900px) { .row { grid-template-columns: 1fr auto; } .cta { justify-content: flex-end; } }
  `,
})
export class Hero {
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
  protected readonly site = SITE;
}
