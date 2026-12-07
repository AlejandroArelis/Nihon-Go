/** Contratos de la API de cuentas y progreso, compartidos por web y api. */
import type { ProgressCard, ReviewLogEntry } from './review.js';

export interface UserPreferences {
  /** No mostrar el aviso de aprender kana antes de JLPT N5. */
  hideKanaWarning: boolean;
}

export interface AuthUser {
  id: number;
  email: string;
  name: string;
  preferences: UserPreferences;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

export interface RegisterRequest {
  email: string;
  name: string;
  password: string;
  /** Token de Cloudflare Turnstile, si la API pide CAPTCHA. */
  captcha?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  captcha?: string;
}

export const MIN_PASSWORD_LENGTH = 8;

/** POST /api/progress/reviews: una calificación con el estado nuevo de la tarjeta. */
export interface SaveReviewRequest {
  card: ProgressCard;
  log: ReviewLogEntry;
}

/** POST /api/progress/import: progreso que estaba en el navegador antes de iniciar sesión. */
export interface ImportProgressRequest {
  cards: ProgressCard[];
  logs: ReviewLogEntry[];
}

/** GET /api/speech/token: token temporal de Azure Speech (la clave nunca llega al navegador). */
export interface SpeechToken {
  token: string;
  region: string;
  /** Cuándo deja de servir (ISO). */
  expiresAt: string;
}

/** GET /api/progress */
export interface ProgressResponse {
  cards: ProgressCard[];
}

/** Error del navegador que la web reporta para que lo vean los desarrolladores (solo va a los logs). */
export interface ClientErrorReport {
  /** Qué falló, p. ej. 'turnstile'. */
  source: string;
  /** Código del error, p. ej. '110200'. */
  code: string;
  /** Ruta de la página, p. ej. '/entrar'. */
  page?: string;
}

/** Pedir un enlace para restablecer la contraseña. */
export interface ForgotPasswordRequest {
  email: string;
  captcha?: string;
}

/** Contraseña nueva con el token del enlace del correo. */
export interface ResetPasswordRequest {
  token: string;
  password: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

/** Borrar la cuenta pide la contraseña. */
export interface DeleteAccountRequest {
  password: string;
}

/** Qué progreso borrar. */
export type ProgressScope = 'kana' | 'kanji' | 'grammar' | 'all';
export const PROGRESS_SCOPES: readonly ProgressScope[] = ['kana', 'kanji', 'grammar', 'all'];

/** Minutos que sirve un enlace para restablecer la contraseña. */
export const PASSWORD_RESET_MINUTES = 30;
