import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../core/i18n';
import { Photo } from '../shared/photo';

@Component({
  selector: 'app-getting-here',
  imports: [Photo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'section' },
  template: `
    <div class="wrap grid">
      <app-photo class="pic reveal" src="jacuzzi-dusk" ratio="3 / 4" sizes="(min-width: 900px) 40vw, 100vw" />
      <div class="body">
        <h2 class="display reveal">{{ t().getHere.title }}</h2>
        <dl>
          @for (i of t().getHere.items; track i[0]) {
            <div class="reveal"><dt>{{ i[0] }}</dt><dd>{{ i[1] }}</dd></div>
          }
        </dl>
      </div>
    </div>
  `,
  styles: `
    .grid { display: grid; gap: 48px; }
    dl { margin: 48px 0 0; border-top: 1px solid var(--line); }
    dl div { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px 24px; padding: 24px 0; border-bottom: 1px solid var(--line); }
    dt { font: 400 clamp(1.25rem, 2.6vw, 2.25rem)/1.15 var(--serif); color: var(--onyx); }
    dd { margin: 0; color: var(--mute); font-size: .9375rem; text-align: right; }
    @media (min-width: 900px) { .grid { grid-template-columns: 5fr 6fr; gap: 8%; align-items: center; } }
  `,
})
export class GettingHere {
  protected readonly t = inject(I18n).t;
}
