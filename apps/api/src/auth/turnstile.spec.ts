import { BadRequestException, ServiceUnavailableException } from '@nestjs/common';
import { TurnstileService } from './turnstile.js';

function service(secret: string, reply: () => Promise<Response>) {
  const prev = process.env['TURNSTILE_SECRET'];
  process.env['TURNSTILE_SECRET'] = secret;
  const s = new TurnstileService();
  if (prev === undefined) delete process.env['TURNSTILE_SECRET'];
  else process.env['TURNSTILE_SECRET'] = prev;
  const fetchMock = vi.fn(reply);
  s.fetch = fetchMock as unknown as typeof fetch;
  return { s, fetchMock };
}
const json = (body: unknown) => Promise.resolve(new Response(JSON.stringify(body)));

describe('TurnstileService', () => {
  it('sin secreto no pide nada', async () => {
    const { s, fetchMock } = service('', () => json({ success: false }));
    expect(s.enabled).toBe(false);
    await s.verify(undefined, '1.2.3.4');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('con secreto exige un token válido', async () => {
    const ok = service('s3cr3t', () => json({ success: true }));
    await ok.s.verify('token', '1.2.3.4');
    const [, init] = ok.fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    const body = init.body as URLSearchParams;
    expect(body.get('secret')).toBe('s3cr3t');
    expect(body.get('remoteip')).toBe('1.2.3.4');

    await expect(ok.s.verify('', '1.2.3.4')).rejects.toBeInstanceOf(BadRequestException);
    const bad = service('s3cr3t', () => json({ success: false }));
    await expect(bad.s.verify('token', '1.2.3.4')).rejects.toBeInstanceOf(BadRequestException);
    const down = service('s3cr3t', () => Promise.reject(new Error('sin red')));
    await expect(down.s.verify('token', '1.2.3.4')).rejects.toBeInstanceOf(ServiceUnavailableException);
  });
});
