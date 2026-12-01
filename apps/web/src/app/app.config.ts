import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideRouter, withComponentInputBinding, withNavigationErrorHandler } from '@angular/router';
import { routes } from './app.routes';
import { reloadOnStaleChunk } from './study/stale-chunk';
import { authInterceptor } from './auth/auth.interceptor';
import { ApiProgressStore, ProgressStore } from './review/progress-store';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding(), withNavigationErrorHandler(reloadOnStaleChunk)),
    provideHttpClient(withFetch(), withInterceptors([authInterceptor])),
    { provide: ProgressStore, useClass: ApiProgressStore },
  ],
};
