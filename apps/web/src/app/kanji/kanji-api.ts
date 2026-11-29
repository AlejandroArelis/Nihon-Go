import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { KanjiDetail, KanjiSummary } from '@nihon-go/shared';

@Injectable({ providedIn: 'root' })
export class KanjiApi {
  private readonly http = inject(HttpClient);

  list() {
    return this.http.get<KanjiSummary[]>('/api/kanji');
  }

  get(character: string) {
    return this.http.get<KanjiDetail>(`/api/kanji/${encodeURIComponent(character)}`);
  }
}
