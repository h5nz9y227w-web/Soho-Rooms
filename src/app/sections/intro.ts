import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../core/i18n';
import { Icon } from '../shared/icon';
import { Photo } from '../shared/photo';

@Component({
  selector: 'app-intro',
  imports: [Photo, Icon, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'section paper' },
  template: `
    <div class="wrap">
      <div class="text">
        <h2 class="display reveal">{{ t().intro.title }}</h2>
        <div class="side reveal">
          <p class="lead">{{ t().intro.text }}</p>
          <a class="textlink" [routerLink]="i18n.path('about')">{{ t().nav.about }} <app-icon name="arrow" /></a>
        </div>
      </div>
      <div class="pics">
        <app-photo class="a reveal" src="billiards" ratio="3 / 2" sizes="(min-width: 900px) 62vw, 100vw" />
        <app-photo class="b reveal" src="terrace" ratio="4 / 5" sizes="(min-width: 900px) 30vw, 70vw" />
      </div>
    </div>
  `,
  styles: `
    .text { display: grid; gap: 36px; }
    .side { display: flex; flex-direction: column; gap: 28px; align-items: flex-start; }
    .pics { display: grid; gap: 16px; margin-top: clamp(56px, 8vw, 112px); grid-template-columns: repeat(12, minmax(0, 1fr)); align-items: start; }
    .a { grid-column: 1 / -1; }
    .b { grid-column: 4 / -1; }
    @media (min-width: 900px) {
      .text { grid-template-columns: 7fr 4fr; gap: 8%; align-items: end; }
      .a { grid-column: 1 / span 8; }
      .b { grid-column: 9 / -1; margin-top: 30%; }
      .pics { gap: 24px; }
    }
  `,
})
export class Intro {
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
}
