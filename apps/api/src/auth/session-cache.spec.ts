import { SESSION_CACHE_MS, SessionCache } from './session-cache.js';

describe('SessionCache', () => {
  it('recuerda la versión 60 s y la olvida al cerrar sesión', () => {
    const cache = new SessionCache();
    let t = 1_000;
    cache.now = () => t;
    cache.set(7, 2);
    expect(cache.get(7)).toBe(2);
    t += SESSION_CACHE_MS - 1;
    expect(cache.get(7)).toBe(2);
    t += 1;
    expect(cache.get(7)).toBeUndefined();
    cache.set(7, 3);
    cache.forget(7);
    expect(cache.get(7)).toBeUndefined();
  });
});
