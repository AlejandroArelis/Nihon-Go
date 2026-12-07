import { BadRequestException } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import { parseClientError } from './client-error-input.js';

describe('parseClientError', () => {
  it('acepta un reporte de Turnstile', () => {
    expect(parseClientError({ source: 'turnstile', code: '110200', page: '/entrar' })).toEqual({
      source: 'turnstile',
      code: '110200',
      page: '/entrar',
    });
  });

  it('rechaza fuentes desconocidas y códigos con texto libre', () => {
    expect(() => parseClientError({ source: 'otro', code: '1' })).toThrow(BadRequestException);
    expect(() => parseClientError({ source: 'turnstile', code: 'hola mundo <script>' })).toThrow(BadRequestException);
    expect(() => parseClientError(null)).toThrow(BadRequestException);
  });

  it('ignora una página con formato raro', () => {
    expect(parseClientError({ source: 'turnstile', code: 'script', page: 'https://x' }).page).toBeUndefined();
  });
});
