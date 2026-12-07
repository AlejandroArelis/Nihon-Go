import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService, apiErrorMessage } from './auth.service';

/**
 * /cuenta: datos, seguridad y, al final y aparte, lo que borra cosas. Cada acción delicada
 * abre su propia página (en el teléfono, una ventana flotante con teclado queda tapada).
 */
@Component({
  selector: 'app-account-page',
  imports: [RouterLink],
  template: `
    @if (auth.user(); as user) {
      <section class="mx-auto max-w-sm space-y-4">
        <div class="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <h1 class="text-xl font-bold">Tu cuenta</h1>
          <p class="mt-1 font-medium">{{ user.name }}</p>
          <p class="break-all text-sm text-stone-500">{{ user.email }}</p>
          @if (notice()) {
            <p class="mt-4 rounded-lg bg-green-50 px-3 py-2 text-sm text-green-800" role="status">{{ notice() }}</p>
          }
          @if (error()) {
            <p class="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{{ error() }}</p>
          }
          <button type="button" class="btn-primary mt-5 w-full" (click)="logout()">Salir</button>
        </div>

        <div class="rounded-2xl border border-stone-200 bg-white px-6 py-2 shadow-sm">
          <h2 class="pb-1 pt-3 text-xs font-semibold uppercase tracking-wide text-stone-500">Seguridad</h2>
          <a routerLink="/cuenta/contrasena" class="flex min-h-12 items-center justify-between border-b border-stone-100 text-sm font-medium hover:text-shu-600">
            Cambiar contraseña <span aria-hidden="true">›</span>
          </a>
          <button type="button" class="flex min-h-12 w-full items-center justify-between text-left text-sm font-medium hover:text-shu-600 disabled:opacity-40"
            [disabled]="busy()" (click)="logoutAll()">
            {{ busy() ? 'Un momento…' : 'Cerrar sesión en todos los dispositivos' }} <span aria-hidden="true">›</span>
          </button>
          <p class="pb-3 text-xs text-stone-500">Úsalo si entraste en un dispositivo ajeno o crees que alguien más tiene acceso a tu cuenta.</p>
        </div>

        <div class="rounded-2xl border border-red-200 bg-white px-6 py-2 shadow-sm">
          <h2 class="pb-1 pt-3 text-xs font-semibold uppercase tracking-wide text-red-700">Zona de riesgo</h2>
          <a routerLink="/cuenta/borrar-progreso" class="flex min-h-12 items-center justify-between border-b border-stone-100 text-sm font-medium hover:text-red-700">
            Borrar progreso <span aria-hidden="true">›</span>
          </a>
          <a routerLink="/cuenta/borrar-cuenta" class="flex min-h-12 items-center justify-between text-sm font-medium text-red-700 hover:text-red-600">
            Borrar cuenta <span aria-hidden="true">›</span>
          </a>
        </div>
      </section>
    }
  `,
})
export class AccountPage {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected readonly busy = signal(false);
  protected readonly error = signal('');
  /** Aviso que deja otra página al volver (p. ej. «Contraseña cambiada»). */
  protected readonly notice = signal<string>((history.state as { notice?: string } | null)?.notice ?? '');

  protected logout() {
    this.auth.logout();
    void this.router.navigate(['/entrar']);
  }

  protected async logoutAll() {
    this.busy.set(true);
    this.error.set('');
    try {
      await this.auth.logoutAll();
      await this.router.navigate(['/entrar']);
    } catch (err) {
      this.error.set(apiErrorMessage(err, 'No se pudo cerrar las sesiones. Intenta de nuevo.'));
    } finally {
      this.busy.set(false);
    }
  }
}
