import { Component, computed, inject, input, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MIN_PASSWORD_LENGTH } from '@nihon-go/shared';
import { environment } from '../../environments/environment';
import { AuthService, apiErrorMessage } from './auth.service';
import { PasswordField } from './password-field';
import { TurnstileWidget } from './turnstile-widget';

/** Página de entrar (/entrar) y de crear cuenta (/registro). */
@Component({
  selector: 'app-auth-page',
  imports: [FormsModule, RouterLink, TurnstileWidget, PasswordField],
  template: `
    <section class="mx-auto max-w-sm rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <h1 class="text-xl font-bold">{{ isRegister() ? 'Crear cuenta' : 'Entrar' }}</h1>
      <p class="mt-1 text-sm text-stone-600">
        {{ isRegister() ? 'Tu progreso se guarda en tu cuenta y se sincroniza entre dispositivos.' : 'Continúa con tu repaso.' }}
      </p>

      @if (notice) {
        <p class="mt-4 rounded-lg bg-stone-100 px-3 py-2 text-sm text-stone-700" role="status">{{ notice }}</p>
      }
      <form class="mt-5 space-y-4" (ngSubmit)="submit()">
        @if (isRegister()) {
          <label class="block text-sm font-medium">
            Nombre
            <input name="name" [(ngModel)]="name" required maxlength="100" autocomplete="name"
              class="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2" />
          </label>
        }
        <label class="block text-sm font-medium">
          Correo
          <input name="email" type="email" [(ngModel)]="email" required autocomplete="email"
            class="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2" />
        </label>
        <app-password-field
          label="Contraseña"
          [(value)]="password"
          [minlength]="isRegister() ? minPassword : null"
          [autocomplete]="isRegister() ? 'new-password' : 'current-password'"
          [hint]="isRegister() ? 'Mínimo ' + minPassword + ' caracteres.' : ''"
        >
          @if (!isRegister()) {
            <a routerLink="/recuperar" class="-my-2 py-2 text-sm font-normal text-shu-600 hover:underline">¿La olvidaste?</a>
          }
        </app-password-field>

        @if (siteKey) {
          <app-turnstile [siteKey]="siteKey" (token)="captcha.set($event)" />
        }

        @if (error()) {
          <p class="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{{ error() }}</p>
        }

        <button type="submit" class="btn-primary w-full" [disabled]="busy() || (!!siteKey && !captcha())">
          {{ busy() ? 'Un momento…' : isRegister() ? 'Crear cuenta' : 'Entrar' }}
        </button>
        @if (slow()) {
          <p class="text-center text-xs text-stone-500" role="status">
            El servidor está despertando después de un rato sin uso. La primera vez puede tardar hasta un minuto.
          </p>
        }
      </form>

      <p class="mt-4 text-center text-sm text-stone-600">
        @if (isRegister()) {
          ¿Ya tienes cuenta? <a routerLink="/entrar" class="font-medium text-shu-600 hover:underline">Entrar</a>
        } @else {
          ¿No tienes cuenta? <a routerLink="/registro" class="font-medium text-shu-600 hover:underline">Crear una</a>
        }
      </p>
    </section>
  `,
})
export class AuthPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  /** Viene de la ruta: 'login' o 'register'. */
  readonly mode = input<'login' | 'register'>('login');
  /** Query param ?volver=/ruta para regresar después de entrar. */
  readonly volver = input<string>();

  protected readonly isRegister = computed(() => this.mode() === 'register');
  protected readonly minPassword = MIN_PASSWORD_LENGTH;
  protected readonly busy = signal(false);
  /** La petición lleva más de 5 s. */
  protected readonly slow = signal(false);
  protected readonly error = signal('');
  /** Aviso que deja otra página (p. ej. «Tu cuenta se borró»). */
  protected readonly notice: string = (history.state as { notice?: string } | null)?.notice ?? '';

  /** Clave pública de Turnstile: si hay, se pide la verificación «No soy un robot». */
  protected readonly siteKey = environment.turnstileSiteKey;
  protected readonly captcha = signal('');
  private readonly turnstile = viewChild(TurnstileWidget);

  protected name = '';
  protected email = '';
  protected readonly password = signal('');

  protected async submit() {
    if (this.busy()) return;
    this.error.set('');
    if (this.isRegister() && this.password().length < MIN_PASSWORD_LENGTH) {
      this.error.set(`La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres`);
      return;
    }
    this.busy.set(true);
    // Si tarda, avisar: la API (plan gratuito) y la base se apagan cuando nadie las usa.
    const slowTimer = setTimeout(() => this.slow.set(true), 5000);
    try {
      const captcha = this.siteKey ? this.captcha() : undefined;
      if (this.isRegister()) {
        await this.auth.register({ name: this.name, email: this.email, password: this.password(), captcha });
      } else {
        await this.auth.login({ email: this.email, password: this.password(), captcha });
      }
      const target = this.volver();
      await this.router.navigateByUrl(target?.startsWith('/') && !target.startsWith('//') ? target : '/');
    } catch (err) {
      this.error.set(apiErrorMessage(err, 'No se pudo completar. Intenta de nuevo.'));
      // Cada token de Turnstile sirve una vez: se pide otro para el siguiente intento.
      this.turnstile()?.reset();
    } finally {
      clearTimeout(slowTimer);
      this.busy.set(false);
      this.slow.set(false);
    }
  }
}
