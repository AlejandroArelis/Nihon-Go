import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { KanjiDetail, KanjiSummary } from '@nihon-go/shared';
import { Observable, shareReplay } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class KanjiApi {
  private readonly http = inject(HttpClient);
  /** La lista no cambia durante la sesión: se pide una vez. */
  private readonly all$ = this.http.get<KanjiSummary[]>('/api/kanji').pipe(shareReplay(1));

  list(): Observable<KanjiSummary[]> {
    return this.all$;
  }

  get(character: string): Observable<KanjiDetail> {
    return this.http.get<KanjiDetail>(`/api/kanji/${encodeURIComponent(character)}`);
  }
}
