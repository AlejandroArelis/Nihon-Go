import { Component, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PASSWORD_RESET_MINUTES } from '@nihon-go/shared';
import { environment } from '../../environments/environment';
import { AuthService, apiErrorMessage } from './auth.service';
import { TurnstileWidget } from './turnstile-widget';

/** /recuperar: pide el correo y manda el enlace para restablecer la contraseña. */
@Component({
  selector: 'app-forgot-page',
  imports: [FormsModule, RouterLink, TurnstileWidget],
  template: `
    <section class="mx-auto max-w-sm rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <h1 class="text-xl font-bold">Recuperar contraseña</h1>
      @if (sentTo(); as address) {
        <div class="mt-4 space-y-3 text-sm text-stone-700" role="status">
          <p>
            Si hay una cuenta con <strong class="break-all">{{ address }}</strong>, te mandamos un correo con un enlace
            para elegir una contraseña nueva. Sirve {{ minutes }} minutos.
          </p>
          <p class="text-stone-500">
            Puede tardar un par de minutos. Si no llega, revisa la carpeta de spam o correo no deseado.
          </p>
        </div>
        <a routerLink="/entrar" class="btn-secondary mt-6 block w-full text-center">Volver a entrar</a>
      } @else {
        <p class="mt-1 text-sm text-stone-600">Escribe el correo de tu cuenta y te mandamos un enlace para elegir una contraseña nueva.</p>
        <form class="mt-5 space-y-4" (ngSubmit)="submit()">
          <label class="block text-sm font-medium">
            Correo
            <input name="email" type="email" [(ngModel)]="email" required autocomplete="email" inputmode="email"
              class="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2" />
          </label>
          @if (siteKey) {
            <app-turnstile [siteKey]="siteKey" (token)="captcha.set($event)" />
          }
          @if (error()) {
            <p class="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{{ error() }}</p>
          }
          <button type="submit" class="btn-primary w-full" [disabled]="busy() || (!!siteKey && !captcha())">
            {{ busy() ? 'Un momento…' : 'Mandar enlace' }}
          </button>
        </form>
        <p class="mt-4 text-center text-sm text-stone-600">
          <a routerLink="/entrar" class="font-medium text-shu-600 hover:underline">Volver a entrar</a>
        </p>
      }
    </section>
  `,
})
export class ForgotPage {
  private readonly auth = inject(AuthService);
  protected readonly siteKey = environment.turnstileSiteKey;
  protected readonly minutes = PASSWORD_RESET_MINUTES;
  protected readonly captcha = signal('');
  protected readonly busy = signal(false);
  protected readonly error = signal('');
  protected readonly sentTo = signal('');
  private readonly turnstile = viewChild(TurnstileWidget);
  protected email = '';

  protected async submit() {
    if (this.busy()) return;
    this.error.set('');
    const email = this.email.trim();
    if (!email) {
      this.error.set('Escribe tu correo');
      return;
    }
    this.busy.set(true);
    try {
      await this.auth.forgotPassword({ email, captcha: this.siteKey ? this.captcha() : undefined });
      this.sentTo.set(email);
    } catch (err) {
      this.error.set(apiErrorMessage(err, 'No se pudo mandar el enlace. Intenta de nuevo.'));
      this.turnstile()?.reset();
    } finally {
      this.busy.set(false);
    }
  }
}
