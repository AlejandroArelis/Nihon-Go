import { SCRIPT_FAILED, turnstileProblem } from './turnstile-errors';

describe('turnstileProblem', () => {
  it('un dominio no permitido es problema nuestro y no se reintenta', () => {
    const p = turnstileProblem('110200');
    expect(p.canRetry).toBe(false);
    expect(p.message).toContain('nuestro lado');
  });

  it('sin conexión con Cloudflare se puede reintentar', () => {
    expect(turnstileProblem(SCRIPT_FAILED).canRetry).toBe(true);
    expect(turnstileProblem('200500').message).toContain('conexión');
  });

  it('un reto fallido sugiere VPN o bloqueadores', () => {
    expect(turnstileProblem('600010').message).toContain('VPN');
  });

  it('un código desconocido da un mensaje general', () => {
    expect(turnstileProblem('999').canRetry).toBe(true);
  });
});
