import { IMAGE_CONFIG, IMAGE_LOADER, type ImageLoaderConfig } from '@angular/common';
import type { Provider } from '@angular/core';
import { IMAGES, type ImageKey } from './images.generated';

/** Must match WIDTHS in scripts/optimize-images.mjs */
const BREAKPOINTS = [480, 800, 1200, 1600, 2000];

/** Maps a requested width to the closest generated WebP file (never upscales). */
export function photoUrl(src: string, width?: number): string {
  const entry = IMAGES[src as ImageKey];
  if (!entry) return `/img/${src}`;
  const widths: readonly number[] = entry.widths;
  const target = width ?? 1200;
  const w = widths.find((x) => x >= target) ?? widths[widths.length - 1];
  return `/img/${src}-${w}.webp`;
}

export const imageProviders: Provider[] = [
  { provide: IMAGE_LOADER, useValue: (c: ImageLoaderConfig) => photoUrl(c.src, c.width) },
  { provide: IMAGE_CONFIG, useValue: { breakpoints: BREAKPOINTS, placeholderResolution: 30 } },
];
