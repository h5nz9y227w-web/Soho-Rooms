import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { I18n } from '../core/i18n';
import { Seo } from '../core/seo';
import { PageHead } from '../sections/page-head';

@Component({
  selector: 'app-legal',
  imports: [PageHead],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-head photo="terrace" position="50% 65%" [title]="title()" [text]="t().legal.updated" />
    <section class="section">
      <div class="wrap">
        <div class="body">
          @for (s of sections(); track s[0]) {
            <h2>{{ s[0] }}</h2>
            <p>{{ s[1] }}</p>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .body { max-width: 720px; }
    h2 { font-size: clamp(1.5rem, 2.4vw, 2rem); margin: 48px 0 12px; }
    h2:first-child { margin-top: 0; }
    p { color: var(--mute); font-size: 1.0625rem; }
  `,
})
export default class Legal {
  /** Bound from route data via withComponentInputBinding(). */
  readonly doc = input<'privacy' | 'terms'>('privacy');

  protected readonly t = inject(I18n).t;
  protected readonly title = computed(() => (this.doc() === 'terms' ? this.t().legal.terms : this.t().legal.privacy));
  protected readonly sections = computed(() =>
    this.doc() === 'terms' ? this.t().legal.termsBody : this.t().legal.privacyBody,
  );

  constructor() {
    const i18n = inject(I18n);
    const seo = inject(Seo);
    effect(() =>
      seo.set({ title: this.title(), description: `${this.title()}: ${this.sections()[0][1]}`, lang: i18n.lang(), page: this.doc() }),
    );
  }
}
