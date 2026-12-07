import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { forgetLocalProgress } from '../review/progress-store';
import { AuthService, apiErrorMessage } from './auth.service';
import { PasswordField } from './password-field';

/** /cuenta/borrar-cuenta: pide la contraseña para que nadie con tu teléfono pueda borrarla. */
@Component({
  selector: 'app-delete-account-page',
  imports: [RouterLink, PasswordField],
  template: `
    <section class="mx-auto max-w-sm">
      <a routerLink="/cuenta" class="mb-3 inline-block py-2 text-sm text-stone-500 hover:text-shu-600">← Tu cuenta</a>
      <div class="rounded-2xl border border-red-200 bg-white p-6 shadow-sm">
        <h1 class="text-xl font-bold">Borrar cuenta</h1>
        <p class="mt-2 text-sm text-stone-700">
          Se borran tu cuenta y todo tu progreso de kana, kanji y gramática, en todos tus dispositivos.
          <strong>No se puede deshacer.</strong>
        </p>
        <p class="mt-2 text-sm text-stone-500">Si solo quieres empezar de nuevo, mejor
          <a routerLink="/cuenta/borrar-progreso" class="font-medium text-shu-600 hover:underline">borra tu progreso</a>.</p>
        <form class="mt-5 space-y-4" (submit)="$event.preventDefault(); submit()">
          <app-password-field label="Escribe tu contraseña para confirmar" [(value)]="password" />
          @if (error()) {
            <p class="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{{ error() }}</p>
          }
          <button type="submit" class="btn-danger w-full" [disabled]="busy()">{{ busy() ? 'Borrando…' : 'Borrar mi cuenta' }}</button>
          <a routerLink="/cuenta" class="btn-secondary block w-full text-center">Cancelar</a>
        </form>
      </div>
    </section>
  `,
})
export class DeleteAccountPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected readonly password = signal('');
  protected readonly busy = signal(false);
  protected readonly error = signal('');

  protected async submit() {
    if (this.busy()) return;
    this.error.set('');
    if (!this.password()) return this.error.set('Escribe tu contraseña');
    const userId = this.auth.user()?.id;
    this.busy.set(true);
    try {
      await this.auth.deleteAccount({ password: this.password() });
      if (userId) forgetLocalProgress(userId);
      await this.router.navigate(['/entrar'], { state: { notice: 'Tu cuenta se borró.' } });
    } catch (err) {
      this.error.set(apiErrorMessage(err, 'No se pudo borrar la cuenta. Intenta de nuevo.'));
    } finally {
      this.busy.set(false);
    }
  }
}
