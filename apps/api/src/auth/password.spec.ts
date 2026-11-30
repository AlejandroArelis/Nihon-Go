import { hashPassword, verifyPassword } from './password.js';

describe('password', () => {
  it('verifica la contraseña correcta y rechaza otras', async () => {
    const stored = await hashPassword('kanji-secreto');
    expect(stored.startsWith('scrypt$')).toBe(true);
    expect(await verifyPassword('kanji-secreto', stored)).toBe(true);
    expect(await verifyPassword('otra-cosa', stored)).toBe(false);
  });

  it('usa una sal distinta cada vez', async () => {
    expect(await hashPassword('igual')).not.toBe(await hashPassword('igual'));
  });

  it('rechaza un hash con formato desconocido', async () => {
    expect(await verifyPassword('x', 'bcrypt$abc')).toBe(false);
  });
});
