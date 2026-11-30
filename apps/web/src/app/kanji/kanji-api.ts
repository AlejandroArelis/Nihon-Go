import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { KanjiDetail, KanjiSummary, QuizKanji } from '@nihon-go/shared';
import { Observable, shareReplay } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class KanjiApi {
  private readonly http = inject(HttpClient);
  /** La lista no cambia durante la sesión: se pide una vez. */
  private readonly all$ = this.http.get<KanjiSummary[]>('/api/kanji').pipe(shareReplay(1));

  /** Lecturas y ejemplos de todos los kanji (para las opciones de los quizzes). */
  private readonly quiz$ = this.http.get<QuizKanji[]>('/api/kanji/quiz-data').pipe(shareReplay(1));

  quizData(): Observable<QuizKanji[]> {
    return this.quiz$;
  }

  list(): Observable<KanjiSummary[]> {
    return this.all$;
  }

  get(character: string): Observable<KanjiDetail> {
    return this.http.get<KanjiDetail>(`/api/kanji/${encodeURIComponent(character)}`);
  }
}
