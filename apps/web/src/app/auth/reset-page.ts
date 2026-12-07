import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MIN_PASSWORD_LENGTH } from '@nihon-go/shared';
import { AuthService, apiErrorMessage } from './auth.service';
import { PasswordField } from './password-field';

/**
 * /restablecer#<token>: el enlace del correo. Funciona en cualquier navegador (el del correo
 * puede no ser el de siempre): al guardar, entra con la cuenta ahí mismo.
 */
@Component({
  selector: 'app-reset-page',
  imports: [RouterLink, PasswordField],
  template: `
    <section class="mx-auto max-w-sm rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <h1 class="text-xl font-bold">Contraseña nueva</h1>
      @if (!token) {
        <p class="mt-3 text-sm text-stone-700" role="alert">
          El enlace está incompleto. Ábrelo de nuevo desde el correo o pide uno nuevo.
        </p>
        <a routerLink="/recuperar" class="btn-primary mt-6 block w-full text-center">Pedir otro enlace</a>
      } @else {
        <p class="mt-1 text-sm text-stone-600">Al guardarla se cierra la sesión en tus otros dispositivos.</p>
        <form class="mt-5 space-y-4" (submit)="$event.preventDefault(); submit()">
          <app-password-field
            label="Contraseña nueva"
            name="new-password"
            autocomplete="new-password"
            [minlength]="min"
            [hint]="'Mínimo ' + min + ' caracteres.'"
            [(value)]="password"
          />
          @if (error()) {
            <p class="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
              {{ error() }}
              @if (expired()) {
                <a routerLink="/recuperar" class="mt-1 block font-medium text-shu-600 hover:underline">Pedir otro enlace</a>
              }
            </p>
          }
          <button type="submit" class="btn-primary w-full" [disabled]="busy()">
            {{ busy() ? 'Un momento…' : 'Guardar y entrar' }}
          </button>
        </form>
      }
    </section>
  `,
})
export class ResetPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected readonly min = MIN_PASSWORD_LENGTH;
  protected readonly password = signal('');
  protected readonly busy = signal(false);
  protected readonly error = signal('');
  protected readonly expired = signal(false);
  /** El token va en el # del enlace; se quita de la barra de direcciones y del historial. */
  protected readonly token = location.hash.slice(1);

  constructor() {
    if (this.token) history.replaceState(history.state, '', location.pathname);
  }

  protected async submit() {
    if (this.busy()) return;
    this.error.set('');
    this.expired.set(false);
    if (this.password().length < MIN_PASSWORD_LENGTH) {
      this.error.set(`La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres`);
      return;
    }
    this.busy.set(true);
    try {
      await this.auth.resetPassword({ token: this.token, password: this.password() });
      await this.router.navigateByUrl('/');
    } catch (err) {
      const status = (err as { status?: number }).status;
      this.expired.set(status === 400);
      this.error.set(apiErrorMessage(err, 'No se pudo guardar la contraseña. Intenta de nuevo.'));
    } finally {
      this.busy.set(false);
    }
  }
}
