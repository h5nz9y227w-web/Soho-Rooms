import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import type { ImageKey } from '../core/images.generated';
import { I18n } from '../core/i18n';
import { Photo } from '../shared/photo';

/** The four signature spaces, as alternating editorial rows. */
@Component({
  selector: 'app-features',
  imports: [Photo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'section' },
  template: `
    <div class="wrap list">
      @for (f of t().features; track $index) {
        <article class="item" [class.flip]="$odd">
          <app-photo class="pic reveal" [src]="pics[$index]" ratio="4 / 3" sizes="(min-width: 900px) 58vw, 100vw" />
          <div class="copy reveal">
            <span class="num">{{ '0' + ($index + 1) }}</span>
            <h3>{{ f[0] }}</h3>
            <p>{{ f[1] }}</p>
          </div>
        </article>
      }
    </div>
  `,
  styles: `
    .list { display: grid; gap: clamp(72px, 10vw, 144px); }
    .item { display: grid; gap: 28px; align-items: center; }
    .num { display: block; font-size: .8125rem; letter-spacing: .1em; color: var(--onyx); padding-bottom: 18px; margin-bottom: 22px; border-bottom: 1px solid var(--line); }
    h3 { font-size: clamp(2rem, 3.6vw, 3.25rem); margin-bottom: 18px; }
    p { color: var(--mute); max-width: 38ch; font-size: 1.0625rem; }
    @media (min-width: 900px) {
      .item { grid-template-columns: 7fr 4fr; gap: 7%; }
      .item.flip { grid-template-columns: 4fr 7fr; }
      .item.flip .pic { order: 2; }
    }
  `,
})
export class Features {
  protected readonly t = inject(I18n).t;
  protected readonly pics: ImageKey[] = ['indoor-jacuzzi', 'sauna-plunge', 'poker', 'bedroom-marble'];
}
