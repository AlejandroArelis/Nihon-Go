import { Component, input } from '@angular/core';
import type { DictationScore, ReviewRating } from '@nihon-go/shared';

/** Resultado de una pregunta: si pasó, su calificación para el repaso y el % (en dictados). */
export interface QuizAnswer {
  correct: boolean;
  rating: ReviewRating;
  score?: number;
}

export const answerFrom = (correct: boolean): QuizAnswer => ({ correct, rating: correct ? 3 : 1 });

/** Encabezado de la retroalimentación según el resultado. */
export function feedbackTitle(a: QuizAnswer): string {
  if (a.rating >= 3) return '¡Correcto!';
  if (a.correct) return `¡Casi! ${a.score}% de aciertos`;
  return a.score !== undefined ? `No es correcto · ${a.score}% de aciertos` : 'No es correcto';
}

/** Fondo y color del texto de la retroalimentación: verde, ámbar (casi) o rojo. */
export function feedbackClass(a: QuizAnswer): { box: string; title: string } {
  if (a.rating >= 3) return { box: 'bg-emerald-50', title: 'text-emerald-700' };
  if (a.correct) return { box: 'bg-amber-50', title: 'text-amber-800' };
  return { box: 'bg-red-50', title: 'text-red-700' };
}

/** La respuesta esperada de un dictado, con las letras que fallaste en rojo y subrayadas. */
@Component({
  selector: 'app-dictation-marks',
  template: `
    <p class="font-jp mt-2 text-xl tracking-wide" aria-label="Letras que fallaste, marcadas en rojo">
      @for (m of result().marks; track $index) {
        @if (m.ok) {
          <span>{{ m.char }}</span>
        } @else {
          <span class="rounded bg-red-200 text-red-800 underline decoration-2 underline-offset-4">{{ m.char }}</span>
        }
      }
    </p>
  `,
})
export class DictationMarks {
  readonly result = input.required<DictationScore>();
}
