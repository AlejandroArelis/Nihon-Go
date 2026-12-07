import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import type {
  AuthResponse,
  AuthUser,
  ChangePasswordRequest,
  DeleteAccountRequest,
  ForgotPasswordRequest,
  LoginRequest,
  RegisterRequest,
  ResetPasswordRequest,
  UserPreferences,
} from '@nihon-go/shared';
import { firstValueFrom } from 'rxjs';

const KEY = 'nihon-go.session.v1';

interface Session {
  token: string;
  user: AuthUser;
}

/** Sesión del usuario: el JWT y sus datos se guardan en el navegador. */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly session = signal<Session | null>(this.load());

  readonly user = computed(() => this.session()?.user ?? null);
  readonly token = computed(() => this.session()?.token ?? null);
  readonly loggedIn = computed(() => this.session() !== null);

  async login(body: LoginRequest): Promise<void> {
    this.set(await firstValueFrom(this.http.post<AuthResponse>('/api/auth/login', body)));
  }

  async register(body: RegisterRequest): Promise<void> {
    this.set(await firstValueFrom(this.http.post<AuthResponse>('/api/auth/register', body)));
  }

  /**
   * Pide un token nuevo para que la sesión (7 días) no venza mientras se use la app.
   * Si el token ya no sirve, el interceptor cierra la sesión.
   */
  async refresh(): Promise<void> {
    if (!this.session()) return;
    try {
      this.set(await firstValueFrom(this.http.post<AuthResponse>('/api/auth/refresh', {})));
    } catch {
      // Sin conexión: se conserva la sesión actual y se reintentará la próxima vez.
    }
  }

  /** Cambia preferencias de la cuenta y actualiza la sesión guardada. */
  async updatePreferences(prefs: Partial<UserPreferences>): Promise<void> {
    const user = await firstValueFrom(this.http.patch<AuthUser>('/api/auth/preferences', prefs));
    const current = this.session();
    if (current) this.set({ token: current.token, user });
  }

  /** Cierra la sesión en todos los dispositivos (invalida todos los tokens). */
  async logoutAll(): Promise<void> {
    await firstValueFrom(this.http.post('/api/auth/logout-all', {}));
    this.logout();
  }

  /** Pide el correo con el enlace para restablecer la contraseña. */
  async forgotPassword(body: ForgotPasswordRequest): Promise<void> {
    await firstValueFrom(this.http.post('/api/auth/forgot-password', body));
  }

  /** Contraseña nueva con el token del correo; entra con la cuenta. */
  async resetPassword(body: ResetPasswordRequest): Promise<void> {
    this.set(await firstValueFrom(this.http.post<AuthResponse>('/api/auth/reset-password', body)));
  }

  /** Cambia la contraseña; esta sesión sigue (con un token nuevo) y las demás se cierran. */
  async changePassword(body: ChangePasswordRequest): Promise<void> {
    this.set(await firstValueFrom(this.http.post<AuthResponse>('/api/auth/change-password', body)));
  }

  /** Borra la cuenta y todo su progreso, y cierra la sesión. */
  async deleteAccount(body: DeleteAccountRequest): Promise<void> {
    await firstValueFrom(this.http.delete('/api/auth/account', { body }));
    this.logout();
  }

  logout(): void {
    this.session.set(null);
    try {
      localStorage.removeItem(KEY);
    } catch {
      // Sin almacenamiento: la sesión solo vivía en memoria.
    }
  }

  private set(res: AuthResponse): void {
    this.session.set(res);
    try {
      localStorage.setItem(KEY, JSON.stringify(res));
    } catch {
      // Sin almacenamiento: la sesión dura hasta cerrar la pestaña.
    }
  }

  private load(): Session | null {
    try {
      const raw = localStorage.getItem(KEY);
      const parsed = raw ? (JSON.parse(raw) as Session) : null;
      return parsed?.token && parsed.user ? parsed : null;
    } catch {
      return null;
    }
  }
}

/** Texto del error que devuelve la API (Nest manda { message }). */
export function apiErrorMessage(err: unknown, fallback: string): string {
  const e = err as { status?: number; error?: { message?: string | string[] } };
  if (e?.status === 0) return 'No se pudo conectar con el servidor. Intenta de nuevo en unos segundos.';
  const m = e?.error?.message;
  return (Array.isArray(m) ? m[0] : m) || fallback;
}
