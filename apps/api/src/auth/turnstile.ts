import { BadRequestException, Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';

const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

/**
 * CAPTCHA de Cloudflare Turnstile para crear cuenta y entrar: frena los scripts que crean
 * cuentas o prueban contraseñas desde muchas IPs. Se activa al poner TURNSTILE_SECRET (y la
 * clave pública en la web); sin ella no se pide (desarrollo local).
 */
@Injectable()
export class TurnstileService {
  private readonly logger = new Logger(TurnstileService.name);
  private readonly secret = process.env['TURNSTILE_SECRET'] ?? '';
  /** fetch reemplazable en las pruebas. */
  fetch: typeof fetch = (...args) => fetch(...args);

  get enabled(): boolean {
    return this.secret.length > 0;
  }

  async verify(token: unknown, ip: string): Promise<void> {
    if (!this.enabled) return;
    if (typeof token !== 'string' || !token || token.length > 2048) {
      throw new BadRequestException('Completa la verificación «No soy un robot»');
    }
    let success = false;
    try {
      const res = await this.fetch(VERIFY_URL, {
        method: 'POST',
        body: new URLSearchParams({ secret: this.secret, response: token, remoteip: ip }),
        signal: AbortSignal.timeout(10_000),
      });
      success = ((await res.json()) as { success?: boolean }).success === true;
    } catch (err) {
      this.logger.warn(`No se pudo verificar el CAPTCHA: ${String(err)}`);
      throw new ServiceUnavailableException('No se pudo comprobar la verificación. Intenta de nuevo en un momento.');
    }
    if (!success) throw new BadRequestException('La verificación «No soy un robot» falló o venció. Intenta de nuevo.');
  }
}
