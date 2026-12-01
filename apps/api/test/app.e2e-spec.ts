// Pruebas contra la base configurada en DATABASE_URL (apps/api/.env).
// Crean un usuario temporal y lo borran al terminar.
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { newCard, reviewCard } from '@nihon-go/shared';
import { loadEnv } from '../src/env.js';
import { PrismaService } from '../src/prisma/prisma.service.js';

loadEnv();
const { AppModule } = await import('../src/app.module.js');

describe('API (e2e)', () => {
  let app: INestApplication<App>;
  const email = `e2e-${Date.now()}@test.nihon-go.app`;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  }, 120_000);

  afterAll(async () => {
    await app.get(PrismaService).user.deleteMany({ where: { email } });
    await app.close();
  });

  it('GET /api/health', () => {
    return request(app.getHttpServer()).get('/api/health').expect(200).expect({ status: 'ok' });
  });

  it('GET /api/kanji/食 devuelve lecturas y ejemplos', async () => {
    const res = await request(app.getHttpServer()).get(`/api/kanji/${encodeURIComponent('食')}`).expect(200);
    expect(res.body.character).toBe('食');
    expect(res.body.examples[0].romaji).toBe('[ta]beru');
  });

  it('GET /api/kanji/quiz-data devuelve los 79 kanji sin trazos', async () => {
    const res = await request(app.getHttpServer()).get('/api/kanji/quiz-data').expect(200);
    expect(res.body).toHaveLength(79);
    expect(res.body[0].examples.length).toBeGreaterThan(0);
    expect(res.body[0].strokes).toBeUndefined();
  });

  it('registro, login y progreso', async () => {
    const server = app.getHttpServer();
    await request(server).get('/api/progress').expect(401);
    await request(server).post('/api/auth/register').send({ email, name: 'E2E', password: 'corta' }).expect(400);

    const reg = await request(server)
      .post('/api/auth/register')
      .send({ email: email.toUpperCase(), name: 'E2E', password: 'contraseña-larga' })
      .expect(201);
    expect(reg.body.user.email).toBe(email);
    await request(server).post('/api/auth/register').send({ email, name: 'E2E', password: 'otra-larga' }).expect(409);

    await request(server).post('/api/auth/login').send({ email, password: 'incorrecta' }).expect(401);
    const login = await request(server).post('/api/auth/login').send({ email, password: 'contraseña-larga' }).expect(200);
    const auth = { Authorization: `Bearer ${login.body.token}` };
    await request(server)
      .get('/api/auth/me')
      .set(auth)
      .expect(200, { id: reg.body.user.id, email, name: 'E2E', preferences: { hideKanaWarning: false } });
    // Token de Azure Speech: solo con sesión; con clave configurada devuelve token y región.
    await request(server).get('/api/speech/token').expect(401);
    if (process.env['SPEECH_KEY']) {
      const speech = await request(server).get('/api/speech/token').set(auth).expect(200);
      expect(speech.body.region).toBe(process.env['SPEECH_REGION']);
      expect(speech.body.token.length).toBeGreaterThan(100);
    }
    const prefs = await request(server).patch('/api/auth/preferences').set(auth).send({ hideKanaWarning: true }).expect(200);
    expect(prefs.body.preferences.hideKanaWarning).toBe(true);
    await request(server).patch('/api/auth/preferences').set(auth).send({ hideKanaWarning: 'si' }).expect(400);

    const now = new Date('2026-11-01T10:00:00Z');
    const card = reviewCard(newCard('食', 'meaning', now), 3, now);
    const log = { kanji: '食', kind: 'meaning', rating: 3, reviewedAt: now.toISOString() };
    await request(server).post('/api/progress/reviews').set(auth).send({ card, log }).expect(204);

    // Un dispositivo con un repaso más viejo no pisa el estado más reciente.
    const older = { ...newCard('食', 'meaning', now), lastReview: '2026-10-01T00:00:00.000Z' };
    const other = reviewCard(newCard('水', 'stroke', now), 4, now);
    await request(server).post('/api/progress/import').set(auth).send({ cards: [older, other], logs: [] }).expect(204);

    const progress = await request(server).get('/api/progress').set(auth).expect(200);
    const byKey = Object.fromEntries(progress.body.cards.map((c: { kanji: string; kind: string }) => [`${c.kanji}:${c.kind}`, c]));
    expect(Object.keys(byKey).sort()).toEqual(['水:stroke', '食:meaning']);
    expect(byKey['食:meaning']).toEqual(card);

    await request(server).post('/api/progress/reviews').set(auth).send({ card: { ...card, kind: 'x' }, log }).expect(400);
    await request(server).delete('/api/progress').set(auth).expect(204);
    const empty = await request(server).get('/api/progress').set(auth).expect(200);
    expect(empty.body.cards).toEqual([]);

    // Renovar da un token válido; cerrar todas las sesiones invalida ambos.
    const refreshed = await request(server).post('/api/auth/refresh').set(auth).expect(200);
    const auth2 = { Authorization: `Bearer ${refreshed.body.token}` };
    await request(server).get('/api/auth/me').set(auth2).expect(200);
    await request(server).post('/api/auth/logout-all').set(auth2).expect(204);
    await request(server).get('/api/progress').set(auth).expect(401);
    await request(server).get('/api/progress').set(auth2).expect(401);
    await request(server).post('/api/auth/refresh').set(auth2).expect(401);
  }, 120_000);

  it('limita los intentos de inicio de sesión por IP', async () => {
    const server = app.getHttpServer();
    const statuses: number[] = [];
    for (let i = 0; i < 6; i++) {
      const res = await request(server)
        .post('/api/auth/login')
        // Mismo cliente aunque cambie el puerto (así lo manda el proxy de App Service).
        .set('X-Forwarded-For', `198.51.100.9:${40000 + i}`)
        .send({ email, password: 'incorrecta' });
      statuses.push(res.status);
    }
    expect(statuses.slice(0, 5)).toEqual([401, 401, 401, 401, 401]);
    expect(statuses[5]).toBe(429);
  }, 120_000);
});
