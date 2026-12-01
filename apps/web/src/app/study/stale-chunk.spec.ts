import { isStaleChunkError } from './stale-chunk';

describe('isStaleChunkError', () => {
  it('reconoce el error de un archivo de página que ya no existe', () => {
    expect(isStaleChunkError(new TypeError('Failed to fetch dynamically imported module: https://x/chunk-BBzYYdD4.js'))).toBe(true);
    expect(isStaleChunkError(new TypeError('Importing a module script failed.'))).toBe(true);
    expect(isStaleChunkError(new Error('error loading dynamically imported module'))).toBe(true);
  });

  it('no confunde otros errores', () => {
    expect(isStaleChunkError(new Error('Http failure response for /api/kanji: 500'))).toBe(false);
    expect(isStaleChunkError(undefined)).toBe(false);
  });
});
