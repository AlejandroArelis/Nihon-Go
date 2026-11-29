import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('API (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  });

  it('GET /api/health', () => {
    return request(app.getHttpServer()).get('/api/health').expect(200).expect({ status: 'ok' });
  });

  it('GET /api/kanji/食 devuelve lecturas y ejemplos', async () => {
    const res = await request(app.getHttpServer()).get(`/api/kanji/${encodeURIComponent('食')}`).expect(200);
    expect(res.body.character).toBe('食');
    expect(res.body.examples[0].romaji).toBe('[ta]beru');
  });

  afterEach(async () => {
    await app.close();
  });
});
