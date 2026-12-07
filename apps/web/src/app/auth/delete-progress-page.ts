import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import type { ProgressScope } from '@nihon-go/shared';
import { ProgressStore } from '../review/progress-store';
import { apiErrorMessage } from './auth.service';

const OPTIONS: { value: ProgressScope; label: string; detail: string }[] = [
  { value: 'kana', label: 'Kana', detail: 'Hiragana y katakana' },
  { value: 'kanji', label: 'Kanji', detail: 'Los 79 kanji de JLPT N5' },
  { value: 'grammar', label: 'Gramática', detail: 'Los puntos de gramática N5' },
  { value: 'all', label: 'Todo', detail: 'Empezar desde cero' },
];

/** /cuenta/borrar-progreso: elegir qué reiniciar y confirmar con un segundo toque. */
@Component({
  selector: 'app-delete-progress-page',
  imports: [RouterLink],
  template: `
    <section class="mx-auto max-w-sm">
      <a routerLink="/cuenta" class="mb-3 inline-block py-2 text-sm text-stone-500 hover:text-shu-600">← Tu cuenta</a>
      <div class="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
        <h1 class="text-xl font-bold">Borrar progreso</h1>
        <p class="mt-1 text-sm text-stone-600">Lo que borres vuelve a empezar como nuevo, en todos tus dispositivos. Tu cuenta sigue.</p>
        <fieldset class="mt-5 space-y-2">
          <legend class="sr-only">Qué borrar</legend>
          @for (o of options; track o.value) {
            <label class="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2"
              [class]="scope() === o.value ? 'border-red-400 bg-red-50' : 'border-stone-200'">
              <input type="radio" name="scope" [value]="o.value" [checked]="scope() === o.value" (change)="choose(o.value)" class="accent-red-700" />
              <span><span class="block text-sm font-medium">{{ o.label }}</span><span class="block text-xs text-stone-500">{{ o.detail }}</span></span>
            </label>
          }
        </fieldset>
        @if (error()) {
          <p class="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{{ error() }}</p>
        }
        @if (confirming()) {
          <p class="mt-5 text-sm font-medium text-red-700" role="alert">¿Seguro? Esto no se puede deshacer.</p>
          <button type="button" class="btn-danger mt-2 w-full" [disabled]="busy()" (click)="confirm()">
            {{ busy() ? 'Borrando…' : 'Sí, borrar ' + label() }}
          </button>
          <button type="button" class="btn-secondary mt-2 w-full" (click)="confirming.set(false)">Cancelar</button>
        } @else {
          <button type="button" class="btn-danger mt-5 w-full" [disabled]="!scope()" (click)="confirming.set(true)">Borrar</button>
        }
      </div>
    </section>
  `,
})
export class DeleteProgressPage {
  private readonly progress = inject(ProgressStore);
  private readonly router = inject(Router);
  protected readonly options = OPTIONS;
  protected readonly scope = signal<ProgressScope | null>(null);
  protected readonly confirming = signal(false);
  protected readonly busy = signal(false);
  protected readonly error = signal('');

  protected label(): string {
    const o = OPTIONS.find((x) => x.value === this.scope());
    return o?.value === 'all' ? 'todo el progreso' : `el progreso de ${o?.label.toLowerCase()}`;
  }

  protected choose(value: ProgressScope) {
    this.scope.set(value);
    this.confirming.set(false);
  }

  protected async confirm() {
    const scope = this.scope();
    if (!scope || this.busy()) return;
    this.busy.set(true);
    this.error.set('');
    try {
      await this.progress.reset(scope);
      const what = scope === 'all' ? 'Se borró todo tu progreso.' : `Se borró tu progreso de ${this.label().replace('el progreso de ', '')}.`;
      await this.router.navigate(['/cuenta'], { state: { notice: what } });
    } catch (err) {
      this.error.set(apiErrorMessage(err, 'No se pudo borrar. Intenta de nuevo.'));
    } finally {
      this.busy.set(false);
    }
  }
}
