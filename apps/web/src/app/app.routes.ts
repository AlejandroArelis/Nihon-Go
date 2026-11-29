import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./kanji/kanji-list').then((m) => m.KanjiList) },
  {
    path: 'kanji/:character',
    loadComponent: () => import('./kanji/kanji-detail').then((m) => m.KanjiDetailPage),
  },
  { path: '**', redirectTo: '' },
];
