import { HttpErrorResponse, type HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';

/** Antepone la URL de la API a las rutas /api y agrega el token de sesión. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith('/api/')) return next(req);
  const auth = inject(AuthService);
  const router = inject(Router);
  const token = auth.token();
  // Rutas sin sesión: no llevan token y un 401 no cierra la sesión.
  const isAuthCall = ['/api/auth/login', '/api/auth/register', '/api/auth/forgot-password', '/api/auth/reset-password'].some((p) =>
    req.url.startsWith(p),
  );

  const request = req.clone({
    url: environment.apiUrl + req.url,
    setHeaders: token && !isAuthCall ? { Authorization: `Bearer ${token}` } : {},
  });

  return next(request).pipe(
    catchError((err: unknown) => {
      if (err instanceof HttpErrorResponse && err.status === 401 && !isAuthCall) {
        auth.logout();
        void router.navigate(['/entrar']);
      }
      return throwError(() => err);
    }),
  );
};
