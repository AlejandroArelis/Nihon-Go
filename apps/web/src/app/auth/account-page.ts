import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, apiErrorMessage } from './auth.service';

/** /cuenta: datos de la cuenta y cierre de sesión. */
@Component({
  selector: 'app-account-page',
  template: `
    @if (auth.user(); as user) {
      <section class="mx-auto max-w-sm rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <h1 class="text-xl font-bold">Tu cuenta</h1>
        <dl class="mt-4 space-y-2 text-sm">
          <div>
            <dt class="text-stone-500">Nombre</dt>
            <dd class="font-medium">{{ user.name }}</dd>
          </div>
          <div>
            <dt class="text-stone-500">Correo</dt>
            <dd class="font-medium">{{ user.email }}</dd>
          </div>
        </dl>

        @if (error()) {
          <p class="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{{ error() }}</p>
        }

        <div class="mt-6 space-y-3">
          <button type="button" class="btn-primary w-full" (click)="logout()">Salir</button>
          <button type="button" class="btn-secondary w-full" [disabled]="busy()" (click)="logoutAll()">
            {{ busy() ? 'Un momento…' : 'Cerrar sesión en todos los dispositivos' }}
          </button>
          <p class="text-xs text-stone-500">
            Úsalo si entraste en un dispositivo ajeno o crees que alguien más tiene acceso a tu cuenta.
          </p>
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
