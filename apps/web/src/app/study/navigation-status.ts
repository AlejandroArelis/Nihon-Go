import { Injectable, inject, signal } from '@angular/core';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router } from '@angular/router';

/**
 * Estado de la navegación para no dejar la página en blanco:
 * - loading: hay una navegación en curso (p. ej. esperando el progreso mientras la base despierta).
 * - slow: lleva más de 5 s.
 * - failed: la navegación falló y no se recargó sola.
 */
@Injectable({ providedIn: 'root' })
export class NavigationStatus {
  readonly loading = signal(false);
  readonly slow = signal(false);
  readonly failed = signal(false);
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(Router).events.subscribe((e) => {
      if (e instanceof NavigationStart) {
        this.loading.set(true);
        this.failed.set(false);
        clearTimeout(this.timer);
        this.timer = setTimeout(() => this.slow.set(true), 5000);
      } else if (e instanceof NavigationEnd || e instanceof NavigationCancel || e instanceof NavigationError) {
        clearTimeout(this.timer);
        this.loading.set(false);
        this.slow.set(false);
        if (e instanceof NavigationError) this.failed.set(true);
      }
    });
  }
}
