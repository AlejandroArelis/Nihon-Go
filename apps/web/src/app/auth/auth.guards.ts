import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { ProgressStore } from '../review/progress-store';
import { AuthService } from './auth.service';

/** Pide sesión y espera a que el progreso de la cuenta esté cargado. */
export const authGuard: CanActivateFn = async (_route, state) => {
  const router = inject(Router);
  if (!inject(AuthService).loggedIn()) {
    return router.createUrlTree(['/entrar'], { queryParams: { volver: state.url } });
  }
  try {
    await inject(ProgressStore).ready();
    return true;
  } catch {
    // La sesión ya no es válida (el interceptor la cerró).
    return router.createUrlTree(['/entrar'], { queryParams: { volver: state.url } });
  }
};

/** Las páginas de entrar y registro no tienen sentido con sesión iniciada. */
export const guestGuard: CanActivateFn = () =>
  inject(AuthService).loggedIn() ? inject(Router).createUrlTree(['/']) : true;
