import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage) },
  { path: 'article', loadComponent: () => import('./pages/article/article.page').then((m) => m.ArticlePage) },
  {
    path: 'bookmarks',
    loadComponent: () => import('./pages/bookmarks/bookmarks.page').then((m) => m.BookmarksPage),
  },
  {
    path: 'settings',
    loadComponent: () => import('./pages/settings/settings.page').then((m) => m.SettingsPage),
  },
];
