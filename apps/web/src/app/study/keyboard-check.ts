import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faCircleCheck, faKeyboard } from './icons';
import { StudyMode } from './study-mode.service';

type Platform = 'windows' | 'mac' | 'android' | 'ios';

function detectPlatform(): Platform {
  const ua = typeof navigator === 'undefined' ? '' : navigator.userAgent;
  if (/android/i.test(ua)) return 'android';
  if (/iphone|ipad|ipod/i.test(ua)) return 'ios';
  if (/mac os x|macintosh/i.test(ua)) return 'mac';
  return 'windows';
}

/**
 * Prueba de teclado japonés para el modo difícil: hay que escribir あいう. Mientras no se pase,
 * no se puede empezar una sesión en difícil. Se recuerda en este dispositivo.
 */
@Component({
  selector: 'app-keyboard-check',
  imports: [FormsModule, FaIconComponent],
  template: `
    @if (study.keyboardOk()) {
      <p class="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">
        <fa-icon [icon]="ok" /> Teclado japonés listo en este dispositivo.
        <button type="button" class="ml-auto text-xs underline" (click)="study.setKeyboardOk(false)">Volver a probar</button>
      </p>
    } @else {
      <div class="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-stone-800">
        <p class="flex items-center gap-2 font-bold"><fa-icon [icon]="keyboard" class="text-amber-600" /> Activa el teclado japonés</p>
        <p class="mt-1">
          En modo difícil respondes escribiendo en <strong>hiragana o katakana</strong>, no en romaji. Activa el
          teclado japonés y escribe <span class="font-jp font-bold">あいう</span> abajo para continuar.
        </p>

        <div class="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Sistema">
          @for (p of platforms; track p.id) {
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="platform() === p.id"
              class="rounded-full px-3 py-1 text-xs font-medium"
              [class]="platform() === p.id ? 'bg-stone-800 text-white' : 'bg-white text-stone-700 ring-1 ring-stone-300'"
              (click)="platform.set(p.id)"
            >
              {{ p.label }}
            </button>
          }
        </div>

        <div class="mt-3 rounded-lg bg-white p-3 text-xs leading-relaxed text-stone-700">
          @switch (platform()) {
            @case ('windows') {
              <p class="font-semibold">Instalar (una vez)</p>
              <ol class="ml-4 list-decimal">
                <li>Configuración → Hora e idioma → Idioma y región → <strong>Agregar un idioma</strong>.</li>
                <li>Busca <strong>Japonés</strong> e instálalo (basta con el teclado, «Microsoft IME»).</li>
              </ol>
              <p class="mt-2 font-semibold">Usar</p>
              <ul class="ml-4 list-disc">
                <li><kbd>Win</kbd> + <kbd>Espacio</kbd> cambia entre español y japonés.</li>
                <li>Si sale «A» en la barra de tareas, pulsa <kbd>Alt</kbd> + <kbd>\`</kbd> (o la tecla 半角/全角) para que cambie a «あ».</li>
                <li>Escribes en romaji y se convierte: <code>a</code> → あ. Pulsa <kbd>Enter</kbd> para confirmar sin convertir a kanji.</li>
                <li>Para katakana pulsa <kbd>F7</kbd> antes de <kbd>Enter</kbd>: あい → アイ.</li>
              </ul>
            }
            @case ('mac') {
              <p class="font-semibold">Instalar (una vez)</p>
              <ol class="ml-4 list-decimal">
                <li>Ajustes del Sistema → Teclado → Fuentes de entrada → <strong>Editar</strong> → <strong>+</strong>.</li>
                <li>Elige <strong>Japonés – Romaji</strong> y agrégalo.</li>
              </ol>
              <p class="mt-2 font-semibold">Usar</p>
              <ul class="ml-4 list-disc">
                <li><kbd>Ctrl</kbd> + <kbd>Espacio</kbd> (o la tecla 🌐) cambia entre español y japonés.</li>
                <li>Escribes en romaji y se convierte: <code>a</code> → あ. Pulsa <kbd>Enter</kbd> para confirmar.</li>
                <li>Para katakana pulsa <kbd>Ctrl</kbd> + <kbd>K</kbd> antes de <kbd>Enter</kbd>.</li>
              </ul>
            }
            @case ('android') {
              <ol class="ml-4 list-decimal">
                <li>En Gboard: Ajustes → Idiomas → <strong>Agregar teclado</strong> → <strong>Japonés</strong>.</li>
                <li>Elige el diseño <strong>Kana 12 teclas</strong> (flick) o <strong>QWERTY</strong> (romaji).</li>
                <li>Cambia de teclado con el globo 🌐 o manteniendo la barra espaciadora.</li>
              </ol>
            }
            @case ('ios') {
              <ol class="ml-4 list-decimal">
                <li>Ajustes → General → Teclado → Teclados → <strong>Agregar teclado</strong> → <strong>Japonés</strong>.</li>
                <li>Elige <strong>Kana</strong> (flick) o <strong>Romaji</strong>.</li>
                <li>Cambia de teclado con el globo 🌐.</li>
              </ol>
            }
          }
          <p class="mt-2 font-semibold">Trucos</p>
          <ul class="ml-4 list-disc">
            <li><span class="font-jp">っ</span> pequeña: repite la consonante (<code>tte</code> → <span class="font-jp">って</span>, <code>yotsu</code> con doble t: <code>yottsu</code> → <span class="font-jp">よっつ</span>) o escríbela sola con <code>ltu</code> / <code>xtu</code>.</li>
            <li><span class="font-jp">ゃゅょ</span> pequeñas: <code>kya</code> → <span class="font-jp">きゃ</span>, o solas con <code>lya</code> / <code>xya</code>.</li>
            <li><span class="font-jp">ん</span>: <code>nn</code>. Raya larga <span class="font-jp">ー</span> (katakana): la tecla <code>-</code>.</li>
          </ul>
        </div>

        <label class="mt-3 block text-sm font-medium" for="ime-test">Escribe <span class="font-jp">あいう</span>:</label>
        <input
          id="ime-test"
          name="ime-test"
          [(ngModel)]="text"
          (ngModelChange)="check($event)"
          autocomplete="off"
          class="font-jp mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-lg"
        />
        @if (latin()) {
          <p class="mt-1 text-xs text-red-700">Eso está en letras latinas. Cambia al teclado japonés e inténtalo de nuevo.</p>
        }
      </div>
    }
  `,
})
export class KeyboardCheck {
  protected readonly study = inject(StudyMode);
  protected readonly ok = faCircleCheck;
  protected readonly keyboard = faKeyboard;
  protected readonly platforms: { id: Platform; label: string }[] = [
    { id: 'windows', label: 'Windows' },
    { id: 'mac', label: 'Mac' },
    { id: 'android', label: 'Android' },
    { id: 'ios', label: 'iPhone / iPad' },
  ];
  protected readonly platform = signal<Platform>(detectPlatform());
  protected text = '';
  private readonly typed = signal('');
  protected readonly latin = computed(() => /[a-z]{2,}/i.test(this.typed()));

  protected check(value: string) {
    this.typed.set(value);
    if (value.replace(/\s/g, '').includes('あいう')) this.study.setKeyboardOk(true);
  }
}
