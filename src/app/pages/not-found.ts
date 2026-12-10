import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../core/i18n';
import { Seo } from '../core/seo';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="wrap">
      <p class="code">404</p>
      <h1>{{ t().notFound.title }}</h1>
      <p class="lead">{{ t().notFound.text }}</p>
      <a class="btn" [routerLink]="i18n.path('')">{{ t().notFound.back }} <app-icon name="arrow" /></a>
    </div>
  `,
  styles: `
    :host { display: flex; align-items: center; min-height: 100svh; padding: calc(var(--header-h) + 48px) 0 96px; }
    .code { font: 400 clamp(6rem, 22vw, 16rem)/.85 var(--serif); color: var(--onyx); letter-spacing: -.04em; }
    h1 { font-size: clamp(2rem, 4vw, 3rem); margin-top: 24px; }
    .lead { margin: 16px 0 36px; }
  `,
})
export default class NotFound {
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;

  constructor() {
    const seo = inject(Seo);
    effect(() =>
      seo.set({ title: this.t().notFound.title, description: this.t().notFound.text, lang: this.i18n.lang(), page: '', noindex: true }),
    );
  }
}
