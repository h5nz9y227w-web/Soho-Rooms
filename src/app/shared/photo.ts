import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ALT } from '../content/copy';
import { IMAGES, type ImageKey } from '../core/images.generated';

/**
 * Responsive photo. Reserves its box up front (no layout shift), paints the
 * photo's dominant colour while loading, and serves the right WebP width.
 */
@Component({
  selector: 'app-photo',
  imports: [NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<img [ngSrc]="src()" fill [sizes]="sizes()" [alt]="alt() ?? altText()" [priority]="priority()" [style.object-position]="position()" />`,
  host: {
    '[style.aspect-ratio]': 'ratio() ?? natural()',
    '[style.background-color]': 'color()',
  },
  styles: `
    :host { display: block; position: relative; overflow: hidden; }
    img { object-fit: cover; }
  `,
})
export class Photo {
  readonly src = input.required<ImageKey>();
  /** CSS aspect-ratio, e.g. "4 / 5". Defaults to the photo's own shape. Pass "auto" to size from CSS. */
  readonly ratio = input<string>();
  readonly sizes = input('100vw');
  readonly priority = input(false);
  readonly position = input('50% 50%');
  readonly alt = input<string>();

  protected readonly altText = computed(() => ALT[this.src()]);
  protected readonly natural = computed(() => `${IMAGES[this.src()].w} / ${IMAGES[this.src()].h}`);
  protected readonly color = computed(() => IMAGES[this.src()].color);
}
