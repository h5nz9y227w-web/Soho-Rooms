import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { REVIEWS } from '../content/reviews';
import { I18n } from '../core/i18n';
import { SITE } from '../core/site';
import { Icon } from '../shared/icon';

/** Real guest quotes from content/reviews.ts. Renders nothing while that list is empty. */
@Component({
  selector: 'app-reviews',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.section]': 'reviews.length > 0', '[class.paper]': 'reviews.length > 0' },
  template: `
    @if (reviews.length) {
      <div class="wrap">
        <header class="head">
          <h2 class="display reveal">{{ t().reviews.title }}</h2>
          @if (average(); as avg) {
            <p class="avg">
              <span class="num">{{ avg }}</span>
              <span class="stars" aria-hidden="true">@for (s of five; track s) {<app-icon name="star" />}</span>
              <span class="sr-only">{{ avg }} {{ t().reviews.stars }}</span>
            </p>
          }
        </header>

        <ul class="list">
          @for (r of reviews; track r.name + r.date) {
            <li class="reveal">
              <figure>
                <div class="rating" role="img" [attr.aria-label]="r.rating + ' ' + t().reviews.stars">
                  @for (s of five; track s) {<app-icon name="star" [class.off]="s > r.rating" />}
                </div>
                <blockquote [attr.lang]="r.lang"><p>{{ r.text }}</p></blockquote>
                <figcaption>{{ r.name }} · {{ r.source }} · <time [attr.datetime]="r.date">{{ r.date }}</time></figcaption>
              </figure>
            </li>
          }
        </ul>

        <a class="textlink more" [href]="site.links.airbnb" target="_blank" rel="noopener noreferrer">{{ t().reviews.more }} <app-icon name="external" /></a>
      </div>
    }
  `,
  styles: `
    .head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 24px; margin-bottom: clamp(40px, 6vw, 72px); }
    .avg { display: flex; align-items: center; gap: 14px; }
    .num { font: 400 clamp(2.4rem, 5vw, 4rem)/1 var(--serif); }
    .stars, .rating { display: flex; gap: 3px; color: var(--onyx); }
    .rating { margin-bottom: 20px; }
    .off { opacity: .25; }
    .list { list-style: none; margin: 0; padding: 0; display: grid; column-gap: 48px; border-top: 1px solid var(--line); }
    li { border-bottom: 1px solid var(--line); }
    figure { margin: 0; padding: 32px 0; height: 100%; display: flex; flex-direction: column; }
    blockquote { margin: 0 0 24px; flex: 1; }
    blockquote p { font: 400 clamp(1.15rem, 1.6vw, 1.35rem)/1.5 var(--serif); }
    figcaption { font-size: .875rem; color: var(--mute); }
    .more { margin-top: 40px; }
    @media (min-width: 800px) { .list { grid-template-columns: repeat(2, minmax(0, 1fr)); } figure { padding: 40px 0; } }
    @media (min-width: 1200px) { .list { grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: 56px; } }
  `,
})
export class Reviews {
  protected readonly t = inject(I18n).t;
  protected readonly site = SITE;
  protected readonly reviews = REVIEWS;
  protected readonly five = [1, 2, 3, 4, 5];
  protected readonly average = computed(() =>
    this.reviews.length ? (this.reviews.reduce((a, r) => a + r.rating, 0) / this.reviews.length).toFixed(1) : null,
  );
}
