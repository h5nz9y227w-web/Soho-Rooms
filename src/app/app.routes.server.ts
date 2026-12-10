import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * Every real page is prerendered to static HTML at build time (fast first paint,
 * full content for search engines, no server needed). Unknown URLs fall back to
 * the client app, which shows the 404 page.
 */
export const serverRoutes: ServerRoute[] = [
  { path: '**', renderMode: RenderMode.Prerender },
];
