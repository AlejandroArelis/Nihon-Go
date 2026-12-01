import { Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import type { SpeechToken } from '@nihon-go/shared';

/** Los tokens de Azure Speech valen 10 minutos; se reutilizan 8 para ahorrar llamadas. */
const REUSE_MS = 8 * 60 * 1000;

/**
 * Emite tokens temporales de Azure AI Speech para que el navegador evalúe la pronunciación sin
 * conocer la clave del recurso (la clave vive en Key Vault y llega como SPEECH_KEY).
 */
@Injectable()
export class SpeechService {
  private readonly logger = new Logger('Speech');
  private cached: { token: string; expiresAt: number } | null = null;

  async token(): Promise<SpeechToken> {
    const key = process.env['SPEECH_KEY'];
    const region = process.env['SPEECH_REGION'];
    if (!key || !region || key.startsWith('@Microsoft.KeyVault')) {
      throw new ServiceUnavailableException('La evaluación de pronunciación no está configurada.');
    }
    const now = Date.now();
    if (!this.cached || this.cached.expiresAt <= now) {
      const res = await fetch(`https://${region}.api.cognitive.microsoft.com/sts/v1.0/issueToken`, {
        method: 'POST',
        headers: { 'Ocp-Apim-Subscription-Key': key, 'Content-Length': '0' },
      });
      if (!res.ok) {
        this.logger.error(`issueToken respondió ${res.status}`);
        throw new ServiceUnavailableException('No se pudo iniciar la evaluación de pronunciación. Intenta más tarde.');
      }
      this.cached = { token: await res.text(), expiresAt: now + REUSE_MS };
    }
    return { token: this.cached.token, region, expiresAt: new Date(this.cached.expiresAt).toISOString() };
  }
}
