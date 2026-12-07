import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './auth/auth.guards';

export const routes: Routes = [
  {
    path: 'entrar',
    canActivate: [guestGuard],
    data: { mode: 'login' },
    loadComponent: () => import('./auth/auth-page').then((m) => m.AuthPage),
  },
  {
    path: 'registro',
    canActivate: [guestGuard],
    data: { mode: 'register' },
    loadComponent: () => import('./auth/auth-page').then((m) => m.AuthPage),
  },
  // Sin guard: se llega también con sesión (desde «Cambiar contraseña»), y el enlace del correo
  // puede abrirse con o sin sesión, en cualquier navegador.
  { path: 'recuperar', loadComponent: () => import('./auth/forgot-page').then((m) => m.ForgotPage) },
  { path: 'restablecer', loadComponent: () => import('./auth/reset-page').then((m) => m.ResetPage) },
  {
    path: '',
    canActivateChild: [authGuard],
    children: [
      { path: '', loadComponent: () => import('./home/home-page').then((m) => m.HomePage) },
      { path: 'n5', loadComponent: () => import('./kanji/kanji-list').then((m) => m.KanjiList) },
      { path: 'n5/gramatica', loadComponent: () => import('./grammar/grammar-list').then((m) => m.GrammarListPage) },
      { path: 'n5/gramatica/repaso', loadComponent: () => import('./grammar/grammar-review').then((m) => m.GrammarReviewPage) },
      { path: 'n5/gramatica/refuerzo', loadComponent: () => import('./grammar/grammar-reinforce').then((m) => m.GrammarReinforcePage) },
      { path: 'n5/gramatica/:id', loadComponent: () => import('./grammar/grammar-detail').then((m) => m.GrammarDetailPage) },
      {
        path: 'kanji/:character',
        loadComponent: () => import('./kanji/kanji-detail').then((m) => m.KanjiDetailPage),
      },
      {
        path: 'kanji/:character/practicar',
        loadComponent: () => import('./practice/practice-page').then((m) => m.PracticePage),
      },
      { path: 'repaso', loadComponent: () => import('./review/review-page').then((m) => m.ReviewPage) },
      { path: 'refuerzo', loadComponent: () => import('./review/reinforce-page').then((m) => m.ReinforcePage) },
      { path: 'kana', loadComponent: () => import('./kana/kana-hub').then((m) => m.KanaHub) },
      { path: 'kana/:script', loadComponent: () => import('./kana/kana-list').then((m) => m.KanaListPage) },
      { path: 'kana/:script/repaso', loadComponent: () => import('./kana/kana-review-page').then((m) => m.KanaReviewPage) },
      { path: 'kana/:script/refuerzo', loadComponent: () => import('./kana/kana-reinforce-page').then((m) => m.KanaReinforcePage) },
      { path: 'kana/:script/:character', loadComponent: () => import('./kana/kana-detail').then((m) => m.KanaDetailPage) },
      { path: 'cuenta', loadComponent: () => import('./auth/account-page').then((m) => m.AccountPage) },
      { path: 'cuenta/contrasena', loadComponent: () => import('./auth/change-password-page').then((m) => m.ChangePasswordPage) },
      { path: 'cuenta/borrar-progreso', loadComponent: () => import('./auth/delete-progress-page').then((m) => m.DeleteProgressPage) },
      { path: 'cuenta/borrar-cuenta', loadComponent: () => import('./auth/delete-account-page').then((m) => m.DeleteAccountPage) },
    ],
  },
  { path: '**', redirectTo: '' },
];
