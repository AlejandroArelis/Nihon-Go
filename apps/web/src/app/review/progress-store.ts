import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, effect, inject, signal, untracked } from '@angular/core';
import {
  cardKey,
  type ImportProgressRequest,
  type ProgressCard,
  type ProgressResponse,
  type ProgressScope,
  type SaveReviewRequest,
} from '@nihon-go/shared';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../auth/auth.service';

/** Dónde se guarda el progreso del usuario. */
export abstract class ProgressStore {
  abstract readonly cards: () => Record<string, ProgressCard>;
  /** Resuelve cuando el progreso del usuario actual está cargado. */
  abstract ready(): Promise<void>;
  abstract save(card: ProgressCard, log: SaveReviewRequest['log']): void;
  /** Borra el progreso de una sección (o todo) en la cuenta y en este navegador. */
  abstract reset(scope?: ProgressScope): Promise<void>;
}

/** Sección de una tarjeta según su carácter: gramática "g:<id>", kana (あ, きゃ, ア…) o kanji. */
export function cardScope(character: string): Exclude<ProgressScope, 'all'> {
  if (character.startsWith('g:')) return 'grammar';
  return /^[\u3040-\u30ff]+$/.test(character) ? 'kana' : 'kanji';
}

/** Borra lo guardado en el navegador para un usuario (cola pendiente y progreso antiguo). */
export function forgetLocalProgress(userId: number): void {
  write(pendingKey(userId), null);
  write(LEGACY_KEY, null);
}

/** Kanji nuevos que se introducen por día. */
export const NEW_KANJI_PER_DAY = 5;

/** Progreso de la versión anterior, guardado solo en el navegador. Se sube al iniciar sesión. */
const LEGACY_KEY = 'nihon-go.progress.v1';
const pendingKey = (userId: number) => `nihon-go.pending.v1.${userId}`;

function read<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown | null): void {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Almacenamiento bloqueado: lo pendiente solo vive en memoria.
  }
}

/** Error de red o del servidor: vale la pena reintentar más tarde. */
/** Sin conexión, error del servidor o demasiadas peticiones (429): el dato se guarda y se reintenta. */
const retryable = (err: unknown) => err instanceof HttpErrorResponse && (err.status === 0 || err.status === 429 || err.status >= 500);

/** Espera antes de reintentar la cola tras un 429 o un error del servidor. */
const RETRY_MS = 30_000;

/**
 * Progreso guardado en la cuenta (API + Azure SQL), para sincronizar entre dispositivos.
 * Cada calificación se aplica al instante en pantalla y se envía en segundo plano; si no hay
 * conexión queda en una cola en el navegador y se reintenta.
 */
@Injectable()
export class ApiProgressStore extends ProgressStore {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);

  private readonly state = signal<Record<string, ProgressCard>>({});
  readonly cards = () => this.state();

  private loading: Promise<void> | null = null;
  private loadedFor: number | null = null;
  private pending: SaveReviewRequest[] = [];
  private flushing: Promise<void> | null = null;
  private retryTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    super();
    // Al cambiar de usuario (o cerrar sesión) se olvida el progreso en memoria.
    effect(() => {
      const id = this.auth.user()?.id ?? null;
      untracked(() => {
        if (id !== this.loadedFor) {
          this.state.set({});
          this.loadedFor = null;
          this.loading = null;
          this.pending = id ? (read<SaveReviewRequest[]>(pendingKey(id)) ?? []) : [];
        }
      });
    });
    window.addEventListener('online', () => void this.flush());
  }

  ready(): Promise<void> {
    const user = this.auth.user();
    if (!user) return Promise.resolve();
    if (this.loadedFor === user.id) return Promise.resolve();
    this.loading ??= this.load(user.id).finally(() => (this.loading = null));
    return this.loading;
  }

  save(card: ProgressCard, log: SaveReviewRequest['log']): void {
    const user = this.auth.user();
    if (!user) return;
    this.state.update((s) => ({ ...s, [cardKey(card.kanji, card.kind)]: card }));
    this.pending.push({ card, log });
    write(pendingKey(user.id), this.pending);
    void this.flush();
  }

  async reset(scope: ProgressScope = 'all'): Promise<void> {
    const user = this.auth.user();
    await firstValueFrom(this.http.delete('/api/progress', { params: { scope } }));
    const keep = (character: string) => scope !== 'all' && cardScope(character) !== scope;
    // También la cola local y el progreso antiguo: si no, se volverían a subir y lo borrado «revive».
    this.pending = this.pending.filter(({ card }) => keep(card.kanji));
    if (user) write(pendingKey(user.id), this.pending.length ? this.pending : null);
    write(LEGACY_KEY, null);
    this.state.update((cards) => Object.fromEntries(Object.entries(cards).filter(([, c]) => keep(c.kanji))));
  }

  private async load(userId: number): Promise<void> {
    if (!this.pending.length) this.pending = read<SaveReviewRequest[]>(pendingKey(userId)) ?? [];
    await this.importLegacy();
    await this.flush();
    try {
      const res = await firstValueFrom(this.http.get<ProgressResponse>('/api/progress'));
      const cards = Object.fromEntries(res.cards.map((c) => [cardKey(c.kanji, c.kind), c]));
      // Lo que aún no llega al servidor manda sobre lo que devolvió.
      for (const { card } of this.pending) cards[cardKey(card.kanji, card.kind)] = card;
      this.state.set(cards);
      this.loadedFor = userId;
    } catch (err) {
      // Sin conexión: se sigue con lo que haya; ready() volverá a intentarlo en la próxima navegación.
      if (!retryable(err)) throw err;
    }
  }

  /** Sube el progreso que la versión anterior guardaba en el navegador y lo borra de ahí. */
  private async importLegacy(): Promise<void> {
    const legacy = read<{ cards?: Record<string, ProgressCard>; logs?: ImportProgressRequest['logs'] }>(LEGACY_KEY);
    const cards = Object.values(legacy?.cards ?? {});
    if (!legacy || !cards.length) return;
    try {
      const body: ImportProgressRequest = { cards, logs: legacy.logs ?? [] };
      await firstValueFrom(this.http.post('/api/progress/import', body));
      write(LEGACY_KEY, null);
    } catch (err) {
      if (!retryable(err)) write(LEGACY_KEY, null);
    }
  }

  private retryLater() {
    if (this.retryTimer) return;
    this.retryTimer = setTimeout(() => {
      this.retryTimer = null;
      void this.flush();
    }, RETRY_MS);
  }

  private flush(): Promise<void> {
    this.flushing ??= this.sendPending().finally(() => (this.flushing = null));
    return this.flushing;
  }

  private async sendPending(): Promise<void> {
    const user = this.auth.user();
    while (user && this.pending.length && this.auth.user()?.id === user.id) {
      try {
        await firstValueFrom(this.http.post('/api/progress/reviews', this.pending[0]));
      } catch (err) {
        // Sin conexión, límite de peticiones (429) o sesión vencida: se reintenta en el próximo
        // guardado, al volver la conexión, al iniciar sesión de nuevo o, tras un 429 o error del
        // servidor, a los 30 s (la cola queda guardada por usuario).
        if (retryable(err) || (err instanceof HttpErrorResponse && err.status === 401)) {
          if (err instanceof HttpErrorResponse && err.status !== 0 && err.status !== 401) this.retryLater();
          return;
        }
        // Rechazado por el servidor (dato inválido): se descarta.
      }
      this.pending.shift();
      write(pendingKey(user.id), this.pending.length ? this.pending : null);
    }
  }
}
