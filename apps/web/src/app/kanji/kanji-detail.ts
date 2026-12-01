import { Component, computed, inject, input } from '@angular/core';
import { PronounceButton } from '../study/pronounce-button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { ProgressStore } from '../review/progress-store';
import { faArrowLeft, faPen, faPlay } from '../study/icons';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { cardKey, wordKana, type Example } from '@nihon-go/shared';
import { KanjiApi } from './kanji-api';
import { SpeakButton } from '../study/speech';
import { StrokeOrder } from './stroke-order';

/** Divide "[ta]beru" en partes resaltadas y normales. */
function romajiParts(romaji: string) {
  return romaji
    .split(/(\[[^\]]+\])/)
    .filter(Boolean)
    .map((p) => (p.startsWith('[') ? { text: p.slice(1, -1), hl: true } : { text: p, hl: false }));
}

@Component({
  selector: 'app-kanji-detail',
  imports: [RouterLink, StrokeOrder, SpeakButton, FaIconComponent, PronounceButton],
  template: `
    <a routerLink="/n5" class="inline-flex items-center gap-1 text-sm text-stone-500 hover:text-shu-600"><fa-icon [icon]="icons.back" /> JLPT N5</a>
    @if (kanji.value(); as k) {
      <section class="mt-4 flex flex-col gap-6 sm:flex-row">
        <div
          class="flex size-40 shrink-0 items-center justify-center rounded-2xl border border-stone-200 bg-white font-jp text-8xl shadow-sm"
        >
          {{ k.character }}
        </div>
        <div class="space-y-3">
          <p class="text-2xl font-bold">{{ k.meanings.join(', ') }}</p>
          <p class="text-sm text-stone-500">{{ k.strokeCount }} trazos · JLPT N{{ k.jlpt }}</p>
          <a [routerLink]="['/kanji', k.character, 'practicar']" class="btn-primary inline-flex items-center gap-1.5"><fa-icon [icon]="icons.pen" /> Practicar trazos</a>
          @if (!studied()) {
            <a routerLink="/repaso" [queryParams]="{ desde: k.character }" class="btn-secondary ml-2 inline-flex items-center gap-1.5"><fa-icon [icon]="icons.play" /> Estudiar desde aquí</a>
          }
          <dl class="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
            @for (r of k.readings; track r.kana) {
              <dt class="font-medium text-stone-500">{{ r.type === 'on' ? "On'yomi" : "Kun'yomi" }}</dt>
              <dd><span class="font-jp">{{ r.kana }}</span> · {{ r.romaji }}</dd>
            }
          </dl>
        </div>
      </section>

      @if (k.strokes.length) {
        <h2 class="mt-8 mb-3 text-lg font-bold">Orden de trazos</h2>
        <app-stroke-order [strokes]="k.strokes" />
      }

      <h2 class="mt-8 mb-3 text-lg font-bold">Ejemplos</h2>
      <ul class="space-y-3">
        @for (e of examples(); track e.word) {
          <li class="rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
            <div class="flex items-baseline justify-between gap-2">
              <span class="flex items-center gap-1">
                <span class="font-jp text-2xl">{{ e.word }}</span>
                <app-speak [text]="e.kana" />
                <app-pronounce [reading]="e.kana" [compact]="true" />
              </span>
              <span class="rounded-full bg-stone-100 px-2 py-0.5 text-xs text-stone-600">
                {{ e.readingType === 'on' ? "on'yomi" : "kun'yomi" }}
              </span>
            </div>
            <p class="font-jp mt-1 text-lg">
              @for (s of e.segments; track $index) {
                <span [class]="s.kanji === k.character ? 'font-bold text-shu-600' : ''">{{ s.kana }}</span>
              }
            </p>
            <p class="text-stone-600">
              @for (p of e.romajiParts; track $index) {
                <span [class]="p.hl ? 'font-bold text-shu-600' : ''">{{ p.text }}</span>
              }
            </p>
            <p class="mt-1">{{ e.meaning }}</p>
          </li>
        }
      </ul>
    } @else if (kanji.error()) {
      <p class="mt-4 text-stone-500">No se encontró este kanji.</p>
    } @else {
      <p class="mt-4 text-stone-500">Cargando…</p>
    }
  `,
})
export class KanjiDetailPage {
  protected readonly icons = { back: faArrowLeft, pen: faPen, play: faPlay };
  private readonly api = inject(KanjiApi);
  readonly character = input.required<string>();
  private readonly store = inject(ProgressStore);
  protected readonly studied = computed(() => !!this.store.cards()[cardKey(this.character(), 'meaning')]);

  protected readonly kanji = rxResource({
    params: () => this.character(),
    stream: ({ params }) => this.api.get(params),
  });

  protected readonly examples = computed(() =>
    (this.kanji.value()?.examples ?? []).map((e: Example) => ({ ...e, romajiParts: romajiParts(e.romaji), kana: wordKana(e) })),
  );
}
