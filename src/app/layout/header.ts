import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { NavigationStart, Router, RouterLink } from '@angular/router';
import { LANGS, type Lang } from '../content/copy';
import { I18n } from '../core/i18n';
import { SITE } from '../core/site';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-header',
  imports: [RouterLink, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: { '[class.solid]': 'scrolled()' },
})
export class Header {
  protected readonly i18n = inject(I18n);
  protected readonly t = this.i18n.t;
  protected readonly site = SITE;
  protected readonly langs = LANGS;
  protected readonly scrolled = signal(false);

  private readonly menu = viewChild<ElementRef<HTMLDialogElement>>('menu');

  protected readonly nav = computed(() => {
    const t = this.t().nav;
    const home = this.i18n.path('');
    return [
      { label: t.about, link: this.i18n.path('about'), fragment: undefined },
      { label: t.services, link: home, fragment: 'services' },
      { label: t.gallery, link: home, fragment: 'gallery' },
      { label: t.contact, link: home, fragment: 'contact' },
    ];
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    const router = inject(Router);

    afterNextRender(() => {
      const onScroll = () => this.scrolled.set(window.scrollY > 24);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
    });

    const sub = router.events.subscribe((e) => e instanceof NavigationStart && this.closeMenu());
    destroyRef.onDestroy(() => sub.unsubscribe());
  }

  protected langLabel(l: Lang): string {
    // Latin labels on purpose: a Georgian label would pull the Georgian font onto every page.
    return l.toUpperCase();
  }

  protected pick(l: Lang): void {
    this.i18n.remember(l);
  }

  protected openMenu(): void {
    this.menu()?.nativeElement.showModal();
  }

  protected closeMenu(): void {
    const d = this.menu()?.nativeElement;
    if (d?.open) d.close();
  }

  /** Click on the backdrop (the dialog element itself, outside the panel) closes it. */
  protected backdrop(e: MouseEvent): void {
    if (e.target === e.currentTarget) this.closeMenu();
  }
}
