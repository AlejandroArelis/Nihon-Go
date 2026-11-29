import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { KanjiDetail, KanjiSummary } from '@nihon-go/shared';
import { Observable, from, map } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class KanjiApi {
  private readonly http = inject(HttpClient);

  /** Carga diferida de los datos estáticos para no inflar el bundle inicial. */
  private staticData(): Observable<KanjiDetail[]> {
    return from(import('@nihon-go/shared').then((m) => m.N5_KANJI));
  }

  list(): Observable<KanjiSummary[]> {
    if (environment.dataSource === 'static') {
      return this.staticData().pipe(
        map((all) =>
          all.map(({ character, jlpt, strokeCount, meanings }) => ({
            character,
            jlpt,
            strokeCount,
            meanings,
          })),
        ),
      );
    }
    return this.http.get<KanjiSummary[]>('/api/kanji');
  }

  get(character: string): Observable<KanjiDetail> {
    if (environment.dataSource === 'static') {
      return this.staticData().pipe(
        map((all) => {
          const k = all.find((x) => x.character === character);
          if (!k) throw new Error(`Kanji ${character} no encontrado`);
          return k;
        }),
      );
    }
    return this.http.get<KanjiDetail>(`/api/kanji/${encodeURIComponent(character)}`);
  }
}
