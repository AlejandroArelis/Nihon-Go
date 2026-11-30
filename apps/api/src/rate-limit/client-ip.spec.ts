import { clientIp } from './client-ip.js';

const req = (xff?: string | string[], remote = '127.0.0.1') =>
  ({ headers: xff === undefined ? {} : { 'x-forwarded-for': xff }, socket: { remoteAddress: remote } }) as never;

describe('clientIp', () => {
  it('usa la última entrada de X-Forwarded-For sin el puerto', () => {
    expect(clientIp(req('203.0.113.7:51234'))).toBe('203.0.113.7');
    expect(clientIp(req('1.1.1.1, 203.0.113.7:443'))).toBe('203.0.113.7');
  });

  it('ignora lo que el cliente inventa al inicio del encabezado', () => {
    expect(clientIp(req('6.6.6.6, 203.0.113.7'))).toBe('203.0.113.7');
  });

  it('maneja IPv6', () => {
    expect(clientIp(req('[2001:db8::1]:443'))).toBe('2001:db8::1');
    expect(clientIp(req('2001:db8::1'))).toBe('2001:db8::1');
  });

  it('sin proxy usa la IP del socket', () => {
    expect(clientIp(req(undefined, '::ffff:10.0.0.5'))).toBe('10.0.0.5');
  });
});
