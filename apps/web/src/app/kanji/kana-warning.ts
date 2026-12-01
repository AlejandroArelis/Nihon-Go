import { Component, ElementRef, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { AuthService } from '../auth/auth.service';
import { ALL_KANA, kanaComplete, kanaProgress } from '../kana/kana-data';
import { ProgressStore } from '../review/progress-store';
import { faTriangleExclamation } from '../study/icons';

const SHOWN_KEY = 'nihon-go.kana-warning.shown';

/**
 * Aviso al entrar a JLPT N5 si aún no se estudiaron todos los kana. Sale una vez por sesión del
 * navegador; "No volver a mostrar" se guarda en la cuenta (todos los dispositivos).
 */
@Component({
  selector: 'app-kana-warning',
  imports: [FaIconComponent],
  template: `
    @if (open()) {
      <div class="fixed inset-0 z-50 flex items-end justify-center bg-stone-900/40 p-4 sm:items-center" (click)="close(false)">
        <div
          class="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="kana-warning-title"
          (click)="$event.stopPropagation()"
          (keydown.escape)="close(false)"
        >
          <div class="flex items-start gap-3">
            <fa-icon [icon]="warning" class="mt-1 text-2xl text-amber-500" />
            <div>
              <h2 id="kana-warning-title" class="text-lg font-bold">Primero aprende kana</h2>
              <p class="mt-2 text-sm text-stone-700">
                Desde JLPT N5 en adelante, las lecturas, los ejemplos y los quizzes de kanji se escriben con
                <strong>hiragana</strong> y <strong>katakana</strong>. Para aprovecharlos necesitas leer kana con soltura.
              </p>
              <p class="mt-2 text-sm text-stone-600">
                Llevas {{ progress().seen }} de {{ progress().total }} kana estudiados.
              </p>
            </div>
          </div>
          <label class="mt-4 flex items-center gap-2 text-sm text-stone-700">
            <input type="checkbox" class="accent-shu-600" [checked]="dontShow()" (change)="dontShow.set(!dontShow())" />
            No volver a mostrar este aviso
          </label>
          <div class="mt-5 grid gap-2 sm:grid-cols-2">
            <button #goKana type="button" class="btn-primary" (click)="close(true)">Ir a kana</button>
            <button type="button" class="btn-secondary" (click)="close(false)">Continuar a JLPT N5</button>
          </div>
        </div>
      </div>
    }
  `,
})
export class KanaWarning {
  private readonly auth = inject(AuthService);
  private readonly store = inject(ProgressStore);
  private readonly router = inject(Router);
  protected readonly warning = faTriangleExclamation;
  protected readonly dontShow = signal(false);
  private readonly dismissed = signal(alreadyShown());
  private readonly goKana = viewChild<ElementRef<HTMLButtonElement>>('goKana');

  protected readonly progress = computed(() => kanaProgress(ALL_KANA, this.store.cards()));
  protected readonly open = computed(
    () =>
      !this.dismissed() &&
      !!this.auth.user() &&
      !this.auth.user()?.preferences?.hideKanaWarning &&
      !kanaComplete(this.store.cards()),
  );

  constructor() {
    afterNextRender(() => this.goKana()?.nativeElement.focus());
  }

  protected async close(goToKana: boolean) {
    this.dismissed.set(true);
    try {
      sessionStorage.setItem(SHOWN_KEY, '1');
    } catch {
      // Sin almacenamiento: puede volver a salir en esta sesión.
    }
    if (this.dontShow()) {
      // Si falla (sin conexión), solo vuelve a salir en otra sesión.
      void this.auth.updatePreferences({ hideKanaWarning: true }).catch(() => undefined);
    }
    if (goToKana) await this.router.navigate(['/kana']);
  }
}

function alreadyShown(): boolean {
  try {
    return sessionStorage.getItem(SHOWN_KEY) === '1';
  } catch {
    return false;
  }
}
