/** Contratos de la API de cuentas y progreso, compartidos por web y api. */
import type { ProgressCard, ReviewLogEntry } from './review.js';

export interface AuthUser {
  id: number;
  email: string;
  name: string;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

export interface RegisterRequest {
  email: string;
  name: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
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

/** GET /api/progress */
export interface ProgressResponse {
  cards: ProgressCard[];
}
