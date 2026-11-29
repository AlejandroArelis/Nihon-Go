import { Injectable, signal } from '@angular/core';
import { cardKey, type ProgressCard, type ReviewLogEntry } from '@nihon-go/shared';

/**
 * Dónde se guarda el progreso del usuario. Hoy vive en el navegador
 * (LocalProgressStore). Para sincronizar entre dispositivos basta con otra
 * implementación que hable con la API y registrarla en app.config.ts.
 */
export abstract class ProgressStore {
  abstract readonly cards: () => Record<string, ProgressCard>;
  abstract save(card: ProgressCard, log: ReviewLogEntry): void;
  abstract reset(): void;
}

interface Stored {
  version: 1;
  cards: Record<string, ProgressCard>;
  logs: ReviewLogEntry[];
}

/** Kanji nuevos que se introducen por día. */
export const NEW_KANJI_PER_DAY = 5;

const KEY = 'nihon-go.progress.v1';
const MAX_LOGS = 2000;

@Injectable()
export class LocalProgressStore extends ProgressStore {
  private readonly state = signal<Stored>(this.load());
  readonly cards = () => this.state().cards;

  save(card: ProgressCard, log: ReviewLogEntry): void {
    this.state.update((s) => ({
      version: 1,
      cards: { ...s.cards, [cardKey(card.kanji, card.kind)]: card },
      logs: [...s.logs, log].slice(-MAX_LOGS),
    }));
    this.persist();
  }

  reset(): void {
    this.state.set({ version: 1, cards: {}, logs: [] });
    this.persist();
  }

  private load(): Stored {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Stored;
        if (parsed.version === 1 && parsed.cards) return parsed;
      }
    } catch {
      // Navegación privada o almacenamiento bloqueado: se empieza de cero.
    }
    return { version: 1, cards: {}, logs: [] };
  }

  private persist(): void {
    try {
      localStorage.setItem(KEY, JSON.stringify(this.state()));
    } catch {
      // Si no se puede guardar, el progreso dura solo esta sesión.
    }
  }
}
