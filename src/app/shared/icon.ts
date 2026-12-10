import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName = 'phone' | 'pin' | 'instagram' | 'facebook' | 'tiktok' | 'arrow' | 'external' | 'close' | 'prev' | 'next' | 'star';

/** Inline line icons. Static SVG markup in the template, so nothing is ever injected as HTML. */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      @switch (name()) {
        @case ('phone') { <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /> }
        @case ('pin') { <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /> }
        @case ('instagram') { <rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" /> }
        @case ('facebook') { <path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5v2H8V14h2.5v7H14v-7h2.5l.5-3.5h-3V9c0-.3.2-.5.5-.5z" /> }
        @case ('tiktok') { <path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5" /><path d="M14 4c.4 2.3 2 3.8 4.5 4" /> }
        @case ('arrow') { <path d="M5 12h14M13 6l6 6-6 6" /> }
        @case ('external') { <path d="M7 17 17 7M9 7h8v8" /> }
        @case ('close') { <path d="M6 6l12 12M18 6 6 18" /> }
        @case ('prev') { <path d="M15 5l-7 7 7 7" /> }
        @case ('next') { <path d="M9 5l7 7-7 7" /> }
        @case ('star') { <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" fill="currentColor" stroke="none" /> }
      }
    </svg>
  `,
  styles: `:host { display: inline-block; width: 1.25em; height: 1.25em; flex: none; } svg { width: 100%; height: 100%; display: block; }`,
})
export class Icon {
  readonly name = input.required<IconName>();
}
