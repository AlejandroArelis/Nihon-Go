import { Component, input } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faVolumeHigh } from './icons';

/** Pronuncia texto en japonés con la voz del navegador (Web Speech API). */
export function speakJapanese(text: string): void {
  if (!('speechSynthesis' in window)) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ja-JP';
  u.rate = 0.85;
  const voice = synth.getVoices().find((v) => v.lang.replace('_', '-').toLowerCase().startsWith('ja'));
  if (voice) u.voice = voice;
  synth.speak(u);
}

export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

/** Botón 🔊 que pronuncia `text` (se oculta si el navegador no tiene voz). */
@Component({
  selector: 'app-speak',
  imports: [FaIconComponent],
  template: `
    @if (available) {
      <button
        type="button"
        class="inline-flex h-8 w-8 items-center justify-center rounded-full text-lg text-stone-500 hover:bg-stone-100 hover:text-shu-600"
        [attr.aria-label]="'Escuchar ' + text()"
        title="Escuchar"
        (click)="$event.stopPropagation(); speak()"
      >
        <fa-icon [icon]="icon" />
      </button>
    }
  `,
})
export class SpeakButton {
  protected readonly icon = faVolumeHigh;
  /** Texto a pronunciar; conviene pasar la lectura en kana para que la pronunciación sea exacta. */
  readonly text = input.required<string>();
  protected readonly available = canSpeak();

  protected speak() {
    speakJapanese(this.text());
  }
}
