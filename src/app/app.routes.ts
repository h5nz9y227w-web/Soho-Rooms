import { Routes } from '@angular/router';

/** The same set of pages, mounted once per language (/, /ka, /ru). */
const pages: Routes = [
  { path: '', pathMatch: 'full', loadComponent: () => import('./pages/home') },
  { path: 'about', loadComponent: () => import('./pages/about') },
  { path: 'privacy', loadComponent: () => import('./pages/legal'), data: { doc: 'privacy' } },
  { path: 'terms', loadComponent: () => import('./pages/legal'), data: { doc: 'terms' } },
];

export const routes: Routes = [
  { path: 'ka', children: pages },
  { path: 'ru', children: pages },
  ...pages,
  { path: '404', loadComponent: () => import('./pages/not-found') },
  { path: '**', loadComponent: () => import('./pages/not-found') },
];
