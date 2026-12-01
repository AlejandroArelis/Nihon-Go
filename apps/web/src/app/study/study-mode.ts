import { Component, inject } from '@angular/core';
import type { QuizMode } from '@nihon-go/shared';
import { KeyboardCheck } from './keyboard-check';
import { StudyMode } from './study-mode.service';

export { StudyMode } from './study-mode.service';

/** Selector Fácil / Difícil; en difícil pide probar el teclado japonés. */
@Component({
  selector: 'app-mode-picker',
  imports: [KeyboardCheck],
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
    @if (study.mode() === 'hard') {
      <div class="mt-3"><app-keyboard-check /></div>
    }
  `,
})
export class ModePicker {
  protected readonly study = inject(StudyMode);
  protected readonly modes: { value: QuizMode; label: string; help: string }[] = [
    { value: 'easy', label: 'Fácil', help: 'Eliges entre opciones. Puedes ver la guía de trazos.' },
    { value: 'hard', label: 'Difícil', help: 'Escribes en hiragana o katakana con teclado japonés y oyes dictados. Sin guía de trazos.' },
  ];
}
