import { Component, Injectable, inject, signal } from '@angular/core';
import type { QuizMode } from '@nihon-go/shared';

const KEY = 'nihon-go.mode.v1';

/** Dificultad elegida al empezar una sesión; se recuerda en este dispositivo. */
@Injectable({ providedIn: 'root' })
export class StudyMode {
  readonly mode = signal<QuizMode>(this.load());

  set(mode: QuizMode) {
    this.mode.set(mode);
    try {
      localStorage.setItem(KEY, mode);
    } catch {
      // Sin almacenamiento: se usa solo en esta sesión.
    }
  }

  private load(): QuizMode {
    try {
      return localStorage.getItem(KEY) === 'hard' ? 'hard' : 'easy';
    } catch {
      return 'easy';
    }
  }
}

/** Selector Fácil / Difícil. */
@Component({
  selector: 'app-mode-picker',
  template: `
    <div class="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Dificultad">
      @for (m of modes; track m.value) {
        <button
          type="button"
          role="radio"
          [attr.aria-checked]="study.mode() === m.value"
          class="rounded-xl border-2 p-3 text-left transition"
          [class]="study.mode() === m.value ? 'border-shu-600 bg-orange-50' : 'border-stone-200 bg-white hover:border-stone-300'"
          (click)="study.set(m.value)"
        >
          <span class="block font-bold">{{ m.label }}</span>
          <span class="block text-xs text-stone-600">{{ m.help }}</span>
        </button>
      }
    </div>
  `,
})
export class ModePicker {
  protected readonly study = inject(StudyMode);
  protected readonly modes: { value: QuizMode; label: string; help: string }[] = [
    { value: 'easy', label: 'Fácil', help: 'Eliges entre opciones. Puedes ver la guía de trazos.' },
    { value: 'hard', label: 'Difícil', help: 'Tecleas la respuesta en romaji (letras latinas, p. ej. ka) o kana. Sin guía de trazos.' },
  ];
}
