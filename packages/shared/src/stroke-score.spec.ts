import { describe, expect, it } from 'vitest';
import { N5_KANJI } from './data/n5.js';
import { pathToPoints, ratingFromScore, scoreKanji, type Point } from './stroke-score.js';

const kanji = (c: string) => N5_KANJI.find((k) => k.character === c)!;
const asDrawn = (strokes: string[]) => strokes.map((d) => pathToPoints(d));

describe('pathToPoints', () => {
  it('interpreta los trazos de los 79 kanji dentro del cuadro de 109', () => {
    for (const k of N5_KANJI) {
      for (const d of k.strokes) {
        const pts = pathToPoints(d);
        expect(pts.length).toBeGreaterThan(1);
        for (const [x, y] of pts) {
          expect(x).toBeGreaterThan(-5);
          expect(x).toBeLessThan(114);
          expect(y).toBeGreaterThan(-5);
          expect(y).toBeLessThan(114);
        }
      }
    }
  });
});

describe('scoreKanji', () => {
  it('da 100% al trazo de referencia', () => {
    for (const c of ['一', '人', '書', '食']) {
      const k = kanji(c);
      expect(scoreKanji(asDrawn(k.strokes), k.strokes).score).toBe(100);
    }
  });

  it('da una nota alta a un dibujo un poco desplazado y con temblor', () => {
    const k = kanji('木');
    const drawn = asDrawn(k.strokes).map((s) =>
      s.map(([x, y], i): Point => [x * 0.95 + 4 + Math.sin(i) * 1.5, y * 0.95 + 3 + Math.cos(i) * 1.5]),
    );
    const result = scoreKanji(drawn, k.strokes);
    expect(result.score).toBeGreaterThanOrEqual(80);
    expect(result.score).toBeLessThan(100);
  });

  it('castiga los trazos dibujados en sentido contrario', () => {
    const k = kanji('三');
    const reversed = asDrawn(k.strokes).map((s) => [...s].reverse());
    const result = scoreKanji(reversed, k.strokes);
    expect(result.strokes.every((s) => s.direction === 0)).toBe(true);
    expect(result.score).toBeLessThan(70);
  });

  it('castiga el orden incorrecto', () => {
    const k = kanji('十');
    const [a, b] = asDrawn(k.strokes);
    const result = scoreKanji([b, a], k.strokes);
    expect(result.strokes.map((s) => s.order)).toEqual([0, 0]);
    expect(result.score).toBeLessThan(50);
  });

  it('cuenta como 0 los trazos que faltan o sobran', () => {
    const k = kanji('人');
    const drawn = asDrawn(k.strokes);
    expect(scoreKanji(drawn.slice(0, 1), k.strokes).score).toBe(50);
    const extra = scoreKanji([...drawn, drawn[0]], k.strokes);
    expect(extra.score).toBe(67);
  });

  it('da una nota baja a un garabato', () => {
    const k = kanji('日');
    const scribble: Point[][] = k.strokes.map((_, i) =>
      Array.from({ length: 20 }, (_, j): Point => [((j * 37 + i * 11) % 100) + 4, ((j * 53 + i * 29) % 100) + 4]),
    );
    expect(scoreKanji(scribble, k.strokes).score).toBeLessThan(40);
  });

  it('no falla con un dibujo vacío', () => {
    expect(scoreKanji([], kanji('一').strokes).score).toBe(0);
  });
});

describe('ratingFromScore', () => {
  it('convierte porcentajes en calificaciones de repaso', () => {
    expect([95, 80, 65, 30].map(ratingFromScore)).toEqual([4, 3, 2, 1]);
  });
});
