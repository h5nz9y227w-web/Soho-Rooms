import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { I18n } from '../core/i18n';
import { SITE } from '../core/site';
import { Icon } from '../shared/icon';

/**
 * "Call" button pinned to the bottom of the screen on phones and tablets.
 * A plain tel: link, so it works even before JavaScript loads; the script only
 * slides it in once the visitor has scrolled past the first screen.
 */
@Component({
  selector: 'app-quick-contact',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.show]': 'show()', role: 'complementary', '[attr.aria-label]': 't().quick.label' },
  template: `
    <a class="call" [href]="site.phoneHref"><app-icon name="phone" />{{ t().quick.call }} · {{ site.phoneDisplay }}</a>
  `,
  styles: `
    :host {
      position: fixed; z-index: 40; left: 12px; right: 12px; bottom: calc(12px + env(safe-area-inset-bottom, 0px));
      display: block; padding: 8px;
      background: rgb(21 18 14 / .9); border: 1px solid var(--line-strong);
      -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
      transform: translateY(calc(100% + 24px)); transition: transform .4s var(--ease);
    }
    :host(.show) { transform: none; }
    a { display: flex; align-items: center; justify-content: center; gap: 10px; min-height: 52px; text-decoration: none;
        font-weight: 500; font-size: 1rem; background: var(--onyx); color: #17120b; }
    @media (min-width: 1100px) { :host { display: none; } }
    @media print { :host { display: none; } }
  `,
})
export class QuickContact {
  protected readonly t = inject(I18n).t;
  protected readonly site = SITE;
  protected readonly show = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      let ticking = false;
      const update = () => {
        ticking = false;
        // Hide near the very bottom so it never covers the footer's links.
        const nearEnd = window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 160;
        this.show.set(window.scrollY > window.innerHeight * 0.6 && !nearEnd);
      };
      const onScroll = () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      };
      update();
      window.addEventListener('scroll', onScroll, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
    });
  }
}
