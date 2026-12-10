import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { ALT } from '../content/copy';
import { photoUrl } from '../core/image-loader';
import { IMAGES, type ImageKey } from '../core/images.generated';
import { I18n } from '../core/i18n';
import { Icon } from '../shared/icon';
import { Photo } from '../shared/photo';

@Component({
  selector: 'app-gallery',
  imports: [Photo, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'section', id: 'gallery' },
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
})
export class Gallery {
  protected readonly t = inject(I18n).t;
  protected readonly photos: ImageKey[] = [
    'jacuzzi-view', 'pool', 'spa', 'bedroom', 'lounge', 'sauna',
    'jacuzzi-dusk', 'billiards', 'room-detail', 'terrace-seating', 'indoor-jacuzzi', 'poker',
    'terrace', 'sauna-plunge', 'bedroom-marble',
  ];

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('box');
  protected readonly altMap = ALT;
  protected readonly index = signal(0);
  protected readonly isOpen = signal(false);
  protected readonly current = computed(() => this.photos[this.index()]);
  protected readonly full = computed(() => photoUrl(this.current(), 2000));
  protected readonly dims = computed(() => IMAGES[this.current()]);
  protected readonly alt = computed(() => ALT[this.current()]);
  private touchX: number | null = null;
  private opener: HTMLElement | null = null;

  protected open(i: number, e: Event): void {
    this.opener = e.currentTarget as HTMLElement;
    this.index.set(i);
    this.isOpen.set(true);
    this.dialog().nativeElement.showModal();
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  protected onClosed(): void {
    this.isOpen.set(false);
    this.opener?.focus();
  }

  protected step(d: number): void {
    const n = this.photos.length;
    this.index.update((i) => (i + d + n) % n);
  }

  protected onKey(e: KeyboardEvent): void {
    if (e.key === 'ArrowRight') this.step(1);
    else if (e.key === 'ArrowLeft') this.step(-1);
  }

  protected onBackdrop(e: MouseEvent): void {
    if (e.target === e.currentTarget) this.close();
  }

  protected touchStart(e: TouchEvent): void {
    this.touchX = e.touches[0]?.clientX ?? null;
  }

  protected touchEnd(e: TouchEvent): void {
    if (this.touchX === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? this.touchX) - this.touchX;
    if (Math.abs(dx) > 40) this.step(dx < 0 ? 1 : -1);
    this.touchX = null;
  }
}
