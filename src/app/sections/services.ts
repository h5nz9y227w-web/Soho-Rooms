import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import type { ImageKey } from '../core/images.generated';
import { I18n } from '../core/i18n';
import { Photo } from '../shared/photo';

@Component({
  selector: 'app-services',
  imports: [Photo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'section paper', id: 'services' },
  template: `
    <div class="wrap">
      <header class="head">
        <h2 class="display reveal">{{ t().services.title }}</h2>
        @if (t().services.text) { <p class="lead reveal">{{ t().services.text }}</p> }
      </header>
      <ol class="grid">
        @for (s of t().services.items; track $index) {
          <li class="reveal">
            <app-photo [src]="pics[$index]" ratio="4 / 5" sizes="(min-width: 1100px) 32vw, (min-width: 640px) 46vw, 100vw" [alt]="s[0]" />
            <h3>{{ s[0] }}</h3>
            <p>{{ s[1] }}</p>
          </li>
        }
      </ol>
    </div>
  `,
  styles: `
    :host { scroll-margin-top: var(--header-h); }
    .head { display: grid; gap: 28px; margin-bottom: clamp(48px, 7vw, 96px); }
    .grid { list-style: none; margin: 0; padding: 0; display: grid; gap: 48px 24px; grid-template-columns: 1fr; }
    h3 { font-size: 1.5rem; margin: 24px 0 10px; }
    li p { color: var(--mute); font-size: .9688rem; max-width: 36ch; }
    @media (min-width: 640px) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (min-width: 1100px) {
      .head { grid-template-columns: 7fr 4fr; gap: 8%; align-items: end; }
      .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      li:nth-child(even) { margin-top: 72px; }
    }
  `,
})
export class Services {
  protected readonly t = inject(I18n).t;
  protected readonly pics: ImageKey[] = ['spa', 'food', 'lounge'];
}
