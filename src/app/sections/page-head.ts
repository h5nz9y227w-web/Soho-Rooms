import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { ImageKey } from '../core/images.generated';
import { Photo } from '../shared/photo';

/** Photo banner used at the top of inner pages. */
@Component({
  selector: 'app-page-head',
  imports: [Photo],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-photo class="bg" [src]="photo()" ratio="auto" sizes="100vw" [position]="position()" [priority]="true" />
    <div class="wrap">
      <h1>{{ title() }}</h1>
      @if (text()) { <p>{{ text() }}</p> }
    </div>
  `,
  styles: `
    :host { position: relative; display: flex; align-items: flex-end; min-height: min(78svh, 720px); padding: calc(var(--header-h) + 96px) 0 clamp(48px, 7vw, 96px); isolation: isolate; color: #f6f0e6; }
    .bg { position: absolute; inset: 0; z-index: -1; }
    .bg::after { content: ''; position: absolute; inset: 0; background: linear-gradient(0deg, rgb(13 11 9 / .9), rgb(13 11 9 / .25) 60%, rgb(13 11 9 / .5)); }
    h1 { font-size: clamp(2.4rem, 8vw, 6.5rem); max-width: 14ch; letter-spacing: -.02em; }
    :host-context(:lang(ka)) h1 { font-size: clamp(1.25rem, 6.4vw, 5rem); max-width: none; }
    :host-context(:lang(ru)) h1 { font-size: clamp(1.5rem, 8vw, 6rem); max-width: none; }
    p { margin-top: 24px; max-width: 58ch; color: rgb(246 240 230 / .82); font-size: clamp(1rem, 1.4vw, 1.2rem); }
  `,
})
export class PageHead {
  readonly photo = input.required<ImageKey>();
  readonly title = input.required<string>();
  readonly text = input<string>();
  readonly position = input('50% 50%');
}
