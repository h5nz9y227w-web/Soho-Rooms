import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { I18n } from '../core/i18n';
import { Seo } from '../core/seo';
import { Contact } from '../sections/contact';
import { GettingHere } from '../sections/getting-here';
import { PageHead } from '../sections/page-head';
import { Photo } from '../shared/photo';

@Component({
  selector: 'app-about',
  imports: [PageHead, Photo, GettingHere, Contact],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-head photo="jacuzzi-view" position="50% 70%" [title]="t().about.title" [text]="t().about.text" />

    <section class="section paper">
      <div class="wrap grid">
        <div>
          <h2 class="display reveal">{{ t().about.listTitle }}</h2>
          <app-photo class="pic reveal" src="terrace-seating" ratio="4 / 3" sizes="(min-width: 1000px) 40vw, 100vw" />
        </div>
        <ol class="list">
          @for (item of t().about.list; track item; let i = $index) {
            <li class="reveal"><span>{{ (i + 1).toString().padStart(2, '0') }}</span>{{ item }}</li>
          }
        </ol>
      </div>
    </section>

    <section class="strip" aria-hidden="true">
      <app-photo src="spa" ratio="3 / 4" sizes="33vw" />
      <app-photo src="sauna" ratio="3 / 4" sizes="33vw" />
      <app-photo src="room-detail" ratio="3 / 4" sizes="33vw" />
    </section>

    <app-getting-here />
    <app-contact />
  `,
  styles: `
    .grid { display: grid; gap: 56px; }
    .pic { margin-top: 48px; }
    .list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--line); }
    li { display: flex; gap: 28px; align-items: baseline; padding: 22px 0; border-bottom: 1px solid var(--line); font: 400 clamp(1.3rem, 2.2vw, 1.75rem)/1.25 var(--serif); }
    li span { font: 500 .8125rem/1 var(--sans); color: var(--onyx); letter-spacing: .06em; min-width: 2ch; }
    .strip { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2px; }
    @media (min-width: 1000px) { .grid { grid-template-columns: 5fr 6fr; gap: 8%; } }
  `,
})
export default class About {
  protected readonly t = inject(I18n).t;

  constructor() {
    const i18n = inject(I18n);
    const seo = inject(Seo);
    effect(() =>
      seo.set({ title: i18n.t().nav.about, description: i18n.t().about.seo, lang: i18n.lang(), page: 'about' }),
    );
  }
}
