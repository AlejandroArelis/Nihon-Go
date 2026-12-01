import { NotFoundException } from '@nestjs/common';
import { isDatabaseUnavailable } from './database-unavailable.filter.js';

describe('isDatabaseUnavailable', () => {
  it('reconoce errores de conexión del driver y de Prisma', () => {
    expect(isDatabaseUnavailable({ code: 'ESOCKET', message: 'Failed to connect to 127.0.0.1:1' })).toBe(true);
    expect(isDatabaseUnavailable({ code: 'ETIMEOUT', message: 'x' })).toBe(true);
    expect(isDatabaseUnavailable({ code: 'P1001', message: 'x' })).toBe(true);
  });

  it('reconoce la base de Azure SQL en pausa (40613)', () => {
    const err = new Error("Database 'nihongo' on server 'x' is not currently available. Please retry the connection later. (40613)");
    expect(isDatabaseUnavailable(err)).toBe(true);
    expect(isDatabaseUnavailable({ message: 'wrapped', cause: err })).toBe(true);
  });

  it('no toca otros errores', () => {
    expect(isDatabaseUnavailable(new NotFoundException('Kanji no encontrado'))).toBe(false);
    expect(isDatabaseUnavailable(new Error('Unique constraint failed'))).toBe(false);
    expect(isDatabaseUnavailable({ code: 'P2002', message: 'Unique constraint failed' })).toBe(false);
    expect(isDatabaseUnavailable(null)).toBe(false);
  });
});
