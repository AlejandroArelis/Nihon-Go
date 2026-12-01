import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { SpeechToken } from '@nihon-go/shared';
import { firstValueFrom } from 'rxjs';

/** Puntaje mínimo (0-100) para contar la pronunciación como correcta. */
export const PASS_SCORE = 70;

export interface PronunciationResult {
  /** Puntaje general 0-100. */
  score: number;
  accuracy: number;
  fluency: number;
  completeness: number;
  /** Lo que entendió el reconocedor. */
  heard: string;
  passed: boolean;
}

export class PronunciationError extends Error {
  constructor(
    readonly kind: 'no-mic' | 'denied' | 'no-speech' | 'unavailable',
    message: string,
  ) {
    super(message);
  }
}

type SpeechSdk = typeof import('microsoft-cognitiveservices-speech-sdk');

/** Carga el bundle del SDK para navegador (unos 560 KB) solo la primera vez que se usa. */
async function loadSdk(): Promise<SpeechSdk> {
  if (!window.SpeechSDK) {
    await import('microsoft-cognitiveservices-speech-sdk/distrib/browser/microsoft.cognitiveservices.speech.sdk.bundle-min.js');
  }
  if (!window.SpeechSDK) throw new PronunciationError('unavailable', 'No se pudo cargar la evaluación de pronunciación.');
  return window.SpeechSDK;
}

/** ¿El navegador puede grabar audio? */
export const canRecord = () => typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia;

/**
 * Evaluación de pronunciación con Azure AI Speech (ja-JP). El SDK se carga solo al usarlo
 * (es grande) y se autentica con un token temporal que da la API (la clave no llega aquí).
 */
@Injectable({ providedIn: 'root' })
export class Pronunciation {
  private readonly http = inject(HttpClient);
  private token: SpeechToken | null = null;

  /** Graba una frase por el micrófono y la compara con `reference` (la lectura en kana). */
  async assess(reference: string): Promise<PronunciationResult> {
    if (!canRecord()) throw new PronunciationError('no-mic', 'Tu navegador no permite usar el micrófono.');
    const [sdk, token] = await Promise.all([loadSdk(), this.getToken()]);

    const config = sdk.SpeechConfig.fromAuthorizationToken(token.token, token.region);
    config.speechRecognitionLanguage = 'ja-JP';
    const audio = sdk.AudioConfig.fromDefaultMicrophoneInput();
    const recognizer = new sdk.SpeechRecognizer(config, audio);
    new sdk.PronunciationAssessmentConfig(
      reference,
      sdk.PronunciationAssessmentGradingSystem.HundredMark,
      sdk.PronunciationAssessmentGranularity.Word,
      true,
    ).applyTo(recognizer);

    try {
      const result = await new Promise<import('microsoft-cognitiveservices-speech-sdk').SpeechRecognitionResult>((resolve, reject) =>
        recognizer.recognizeOnceAsync(resolve, (e) => reject(new Error(String(e)))),
      );
      if (result.reason === sdk.ResultReason.Canceled) {
        const details = sdk.CancellationDetails.fromResult(result);
        if (/permission|NotAllowed|denied/i.test(details.errorDetails)) {
          throw new PronunciationError('denied', 'No hay permiso para usar el micrófono. Actívalo en el navegador.');
        }
        if (/microphone|device|NotFound/i.test(details.errorDetails)) {
          throw new PronunciationError('no-mic', 'No se encontró un micrófono.');
        }
        this.token = null; // puede ser un token vencido
        throw new PronunciationError('unavailable', 'No se pudo evaluar la pronunciación. Intenta de nuevo.');
      }
      if (result.reason !== sdk.ResultReason.RecognizedSpeech) {
        throw new PronunciationError('no-speech', 'No te escuché. Acércate al micrófono y habla al tocar el botón.');
      }
      const pa = sdk.PronunciationAssessmentResult.fromResult(result);
      const score = Math.round(pa.pronunciationScore);
      return {
        score,
        accuracy: Math.round(pa.accuracyScore),
        fluency: Math.round(pa.fluencyScore),
        completeness: Math.round(pa.completenessScore),
        heard: result.text.replace(/[。、]$/, ''),
        passed: score >= PASS_SCORE,
      };
    } catch (e) {
      if (e instanceof PronunciationError) throw e;
      const msg = String((e as Error)?.message ?? e);
      if (/permission|NotAllowed|denied/i.test(msg)) {
        throw new PronunciationError('denied', 'No hay permiso para usar el micrófono. Actívalo en el navegador.');
      }
      throw new PronunciationError('unavailable', 'No se pudo evaluar la pronunciación. Intenta de nuevo.');
    } finally {
      recognizer.close();
    }
  }

  private async getToken(): Promise<SpeechToken> {
    // Se pide uno nuevo si falta o le queda menos de un minuto.
    if (!this.token || new Date(this.token.expiresAt).getTime() - Date.now() < 60_000) {
      try {
        this.token = await firstValueFrom(this.http.get<SpeechToken>('/api/speech/token'));
      } catch {
        throw new PronunciationError('unavailable', 'La evaluación de pronunciación no está disponible en este momento.');
      }
    }
    return this.token;
  }
}
