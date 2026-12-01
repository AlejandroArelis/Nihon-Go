import { Injectable, computed, signal } from '@angular/core';
import type { QuizMode } from '@nihon-go/shared';

const KEY = 'nihon-go.mode.v1';
const KEYBOARD_KEY = 'nihon-go.keyboard-ok.v1';

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // Sin almacenamiento: se usa solo en esta sesión.
  }
}

/**
 * Dificultad elegida al empezar una sesión y si el teclado japonés ya se probó en este
 * dispositivo (necesario para el modo difícil). Ambos se recuerdan en el navegador.
 */
@Injectable({ providedIn: 'root' })
export class StudyMode {
  readonly mode = signal<QuizMode>(read(KEY) === 'hard' ? 'hard' : 'easy');
  readonly keyboardOk = signal(read(KEYBOARD_KEY) === '1');
  /** Se puede empezar: fácil siempre; difícil solo con el teclado japonés probado. */
  readonly canStart = computed(() => this.mode() === 'easy' || this.keyboardOk());

  set(mode: QuizMode) {
    this.mode.set(mode);
    write(KEY, mode);
  }

  setKeyboardOk(ok: boolean) {
    this.keyboardOk.set(ok);
    write(KEYBOARD_KEY, ok ? '1' : null);
  }
}
