import { Component, Injectable, computed, inject, input, signal } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { audioFileName } from '@nihon-go/shared';
import { faVolumeHigh } from './icons';

/**
 * Reproduce la pronunciación de un texto en japonés.
 *
 * Usa los MP3 pregrabados con Azure TTS (/audio/<código>.mp3, ver `npm run data:audio`): suenan
 * igual en todos los dispositivos, incluido iOS, y empiezan completos. Si un texto no tiene
 * audio, se usa la voz del navegador como respaldo.
 */
@Injectable({ providedIn: 'root' })
export class AudioPlayer {
  /** Texto que está sonando (para la animación del botón). */
  readonly playing = signal<string | null>(null);
  private audio: HTMLAudioElement | null = null;

  /** Reproduce `text`. Si el navegador bloquea la reproducción automática, no hace nada. */
  play(text: string): void {
    this.stop();
    const audio = new Audio(`${document.baseURI}audio/${audioFileName(text)}`);
    this.audio = audio;
    audio.onplaying = () => this.playing.set(text);
    audio.onended = audio.onpause = () => {
      if (this.audio === audio) this.playing.set(null);
    };
    audio.onerror = () => {
      if (this.audio === audio) this.speakWithBrowser(text);
    };
    audio.play().catch((e: unknown) => {
      // NotAllowedError: reproducción automática bloqueada (iOS); se espera a que toque el botón.
      if ((e as Error)?.name !== 'NotAllowedError' && this.audio === audio) this.speakWithBrowser(text);
    });
  }

  stop(): void {
    if (this.audio) {
      this.audio.onpause = null;
      this.audio.pause();
      this.audio = null;
    }
    if (canUseBrowserVoice()) window.speechSynthesis.cancel();
    this.playing.set(null);
  }

  /** Respaldo: voz del navegador (puede no existir o sonar distinto según el dispositivo). */
  private speakWithBrowser(text: string): void {
    this.audio = null;
    if (!canUseBrowserVoice()) {
      this.playing.set(null);
      return;
    }
    const synth = window.speechSynthesis;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ja-JP';
    u.rate = 0.85;
    const voice = synth.getVoices().find((v) => v.lang.replace('_', '-').toLowerCase().startsWith('ja'));
    if (voice) u.voice = voice;
    u.onstart = () => this.playing.set(text);
    u.onend = u.onerror = () => this.playing.set(null);
    synth.speak(u);
  }
}

const canUseBrowserVoice = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

/** ¿Se puede reproducir audio? (Siempre que haya un navegador; los MP3 funcionan en todos.) */
export const canSpeak = () => typeof window !== 'undefined' && typeof Audio !== 'undefined';

/**
 * Botón que pronuncia `text`. Para palabras sueltas conviene la lectura en kana; para oraciones,
 * el texto con kanji (en kana la voz no distingue la partícula は de la sílaba ha). Se anima mientras suena.
 */
@Component({
  selector: 'app-speak',
  imports: [FaIconComponent],
  template: `
    @if (available) {
      <button
        type="button"
        class="inline-flex h-8 w-8 items-center justify-center rounded-full text-lg transition"
        [class]="isPlaying() ? 'bg-orange-100 text-shu-600' : 'text-stone-500 hover:bg-stone-100 hover:text-shu-600'"
        [attr.aria-label]="'Escuchar ' + text()"
        [attr.aria-pressed]="isPlaying()"
        title="Escuchar"
        (click)="$event.stopPropagation(); player.play(text())"
      >
        <fa-icon [icon]="icon" [animation]="isPlaying() ? 'beat' : undefined" />
      </button>
    }
  `,
})
export class SpeakButton {
  protected readonly icon = faVolumeHigh;
  protected readonly player = inject(AudioPlayer);
  /** Texto a pronunciar; conviene pasar la lectura en kana para que la pronunciación sea exacta. */
  readonly text = input.required<string>();
  protected readonly available = canSpeak();
  protected readonly isPlaying = computed(() => this.player.playing() === this.text());
}
