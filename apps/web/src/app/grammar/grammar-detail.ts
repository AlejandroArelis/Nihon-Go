import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { buildGrammarExercise, type GrammarExercise, type GrammarExerciseKind } from '@nihon-go/shared';
import { faArrowLeft, faPlay } from '../study/icons';
import { canRecord } from '../study/pronunciation';
import { StudyMode } from '../study/study-mode';
import { GrammarExerciseCard } from './grammar-exercise-card';
import { ALL_GRAMMAR_EXERCISES, GRAMMAR_BY_ID, GRAMMAR_N5, isGrammarStudied, knownPieces } from './grammar-data';
import { GrammarLesson } from './grammar-lesson';
import { ProgressStore } from '../review/progress-store';

/** /n5/gramatica/:id: la lección y práctica libre (no cambia el repaso). */
@Component({
  selector: 'app-grammar-detail',
  imports: [RouterLink, FaIconComponent, GrammarLesson, GrammarExerciseCard],
  template: `
    <a routerLink="/n5/gramatica" class="inline-flex items-center gap-1 text-sm text-stone-500 hover:text-shu-600">
      <fa-icon [icon]="icons.back" /> Gramática N5
    </a>
    @if (point(); as g) {
      <section class="mt-3 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <app-grammar-lesson [point]="g" />
        @if (!studied()) {
          <a routerLink="/n5/gramatica/repaso" [queryParams]="{ desde: 'g:' + g.id }" class="btn-primary mt-5 inline-flex items-center gap-1.5">
            <fa-icon [icon]="icons.play" /> Estudiar desde aquí
          </a>
        }
      </section>

      <h2 class="mt-8 mb-3 text-lg font-bold">Practicar</h2>
      <section class="mx-auto max-w-md rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        @if (exercise(); as ex) {
          @for (a of [attempt()]; track a) {
            <app-grammar-exercise-card [exercise]="ex" [mode]="study.mode()" [known]="known()" (answered)="next()" />
          }
        } @else {
          <p class="text-sm text-stone-600">Ejercicios de este punto: completar, elegir la oración, escuchar, armar en japonés, transformar y pronunciar. No cambian tu repaso.</p>
          <button type="button" class="btn-primary mt-3 w-full" (click)="next()">Practicar</button>
        }
      </section>
    } @else {
      <p class="mt-4 text-stone-500">No se encontró este punto de gramática.</p>
    }
  `,
})
export class GrammarDetailPage {
  readonly id = input.required<string>();
  protected readonly study = inject(StudyMode);
  private readonly store = inject(ProgressStore);
  protected readonly icons = { back: faArrowLeft, play: faPlay };
  protected readonly point = computed(() => GRAMMAR_BY_ID.get(this.id()) ?? null);
  protected readonly studied = computed(() => isGrammarStudied(this.store.cards(), this.id()));
  protected readonly exercise = signal<GrammarExercise | null>(null);
  protected readonly attempt = signal(0);
  /** Piezas de los puntos estudiados más este. */
  protected readonly known = signal<ReadonlySet<string> | undefined>(undefined);

  protected next() {
    const g = this.point();
    if (!g) return;
    const kinds: GrammarExerciseKind[] = [...ALL_GRAMMAR_EXERCISES];
    if (canRecord()) kinds.push('pronounce');
    this.attempt.update((n) => n + 1);
    this.known.set(knownPieces(this.store.cards(), g.id));
    this.exercise.set(buildGrammarExercise(g, GRAMMAR_N5, this.study.mode(), kinds, Math.random, this.known()));
  }
}
