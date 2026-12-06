import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { newCard } from '@nihon-go/shared';
import { AuthService } from '../auth/auth.service';
import { ApiProgressStore } from './progress-store';

describe('ApiProgressStore', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        ApiProgressStore,
        { provide: AuthService, useValue: { user: signal({ id: 1, email: 'a@example.test', name: 'A' }) } },
      ],
    });
  });

  afterEach(() => vi.useRealTimers());

  it('con 429 (demasiadas peticiones) guarda el repaso y lo reenvía a los 30 s', async () => {
    const store = TestBed.inject(ApiProgressStore);
    const http = TestBed.inject(HttpTestingController);
    TestBed.tick();
    const now = new Date('2026-12-06T10:00:00Z');
    store.save(newCard('日', 'meaning', now), { kanji: '日', kind: 'meaning', rating: 3, reviewedAt: now.toISOString() });

    http.expectOne('/api/progress/reviews').flush('Demasiados intentos', { status: 429, statusText: 'Too Many Requests' });
    await vi.advanceTimersByTimeAsync(0);
    expect(JSON.parse(localStorage.getItem('nihon-go.pending.v1.1')!)).toHaveLength(1);

    await vi.advanceTimersByTimeAsync(30_000);
    http.expectOne('/api/progress/reviews').flush(null, { status: 204, statusText: 'No Content' });
    await vi.advanceTimersByTimeAsync(0);
    expect(localStorage.getItem('nihon-go.pending.v1.1')).toBeNull();
    http.verify();
  });
});
