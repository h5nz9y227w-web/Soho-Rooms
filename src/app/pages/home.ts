import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { I18n } from '../core/i18n';
import { Seo } from '../core/seo';
import { Contact } from '../sections/contact';
import { Features } from '../sections/features';
import { Gallery } from '../sections/gallery';
import { GettingHere } from '../sections/getting-here';
import { Hero } from '../sections/hero';
import { Intro } from '../sections/intro';
import { Reviews } from '../sections/reviews';
import { Services } from '../sections/services';

@Component({
  selector: 'app-home',
  imports: [Hero, Intro, Features, Services, Gallery, Reviews, GettingHere, Contact],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero />
    <app-intro />
    <app-features />
    <app-services />
    <app-gallery />
    <app-reviews />
    <app-getting-here />
    <app-contact />
  `,
})
export default class Home {
  constructor() {
    const i18n = inject(I18n);
    const seo = inject(Seo);
    effect(() => seo.set({ description: i18n.t().metaDescription, lang: i18n.lang(), page: '' }));
  }
}
