import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MIN_PASSWORD_LENGTH } from '@nihon-go/shared';
import { AuthService, apiErrorMessage } from './auth.service';
import { PasswordField } from './password-field';

/** /cuenta/contrasena: cambiar la contraseña sabiendo la actual. */
@Component({
  selector: 'app-change-password-page',
  imports: [RouterLink, PasswordField],
  template: `
    <section class="mx-auto max-w-sm">
      <a routerLink="/cuenta" class="mb-3 inline-block py-2 text-sm text-stone-500 hover:text-shu-600">← Tu cuenta</a>
      <div class="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <h1 class="text-xl font-bold">Cambiar contraseña</h1>
        <p class="mt-1 text-sm text-stone-600">Sigues dentro en este dispositivo; en los demás se cierra la sesión.</p>
        <form class="mt-5 space-y-4" (submit)="$event.preventDefault(); submit()">
          <app-password-field label="Contraseña actual" name="current-password" [(value)]="current">
            <a routerLink="/recuperar" class="-my-2 py-2 text-sm font-normal text-shu-600 hover:underline">¿La olvidaste?</a>
          </app-password-field>
          <app-password-field label="Contraseña nueva" name="new-password" autocomplete="new-password"
            [minlength]="min" [hint]="'Mínimo ' + min + ' caracteres.'" [(value)]="next" />
          @if (error()) {
            <p class="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{{ error() }}</p>
          }
          <button type="submit" class="btn-primary w-full" [disabled]="busy()">{{ busy() ? 'Un momento…' : 'Guardar' }}</button>
        </form>
      </div>
    </section>
  `,
})
export class ChangePasswordPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected readonly min = MIN_PASSWORD_LENGTH;
  protected readonly current = signal('');
  protected readonly next = signal('');
  protected readonly busy = signal(false);
  protected readonly error = signal('');

  protected async submit() {
    if (this.busy()) return;
    this.error.set('');
    if (!this.current()) return this.error.set('Escribe tu contraseña actual');
    if (this.next().length < MIN_PASSWORD_LENGTH) {
      return this.error.set(`La contraseña nueva debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres`);
    }
    this.busy.set(true);
    try {
      await this.auth.changePassword({ currentPassword: this.current(), newPassword: this.next() });
      await this.router.navigate(['/cuenta'], { state: { notice: 'Contraseña cambiada. Se cerró la sesión en tus otros dispositivos.' } });
    } catch (err) {
      this.error.set(apiErrorMessage(err, 'No se pudo cambiar la contraseña. Intenta de nuevo.'));
    } finally {
      this.busy.set(false);
    }
  }
}
