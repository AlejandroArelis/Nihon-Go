/**
 * Calificación de trazos dibujados a mano contra los trazos de referencia de KanjiVG.
 *
 * Todo trabaja en el sistema de coordenadas de KanjiVG (cuadro de 109 × 109).
 * Cada trazo dibujado se empareja con el trazo de referencia del mismo número
 * y recibe una nota de 0 a 100 que combina:
 *   - Forma (50%): parecido de la silueta, sin importar tamaño ni posición.
 *   - Posición (20%): si empieza y termina donde debe dentro del cuadro.
 *   - Dirección (15%): si va en el sentido correcto.
 *   - Orden (15%): si es el trazo que toca en ese momento.
 * La nota del kanji es el promedio; los trazos que faltan o sobran cuentan como 0.
 */

export type Point = [number, number];

export interface StrokeScore {
  /** Nota total del trazo, 0–100. */
  score: number;
  shape: number;
  position: number;
  direction: number;
  order: number;
}

export interface KanjiScore {
  /** Porcentaje del kanji, 0–100. */
  score: number;
  strokes: StrokeScore[];
  expectedStrokes: number;
  drawnStrokes: number;
}

export const STROKE_WEIGHTS = { shape: 0.5, position: 0.2, direction: 0.15, order: 0.15 };
export const KANJIVG_SIZE = 109;

const SAMPLES = 32;

// ---------------------------------------------------------------------------
// Trazos de referencia: SVG path → puntos
// ---------------------------------------------------------------------------

/** Convierte el atributo `d` de un trazo de KanjiVG (M, C, S, L y sus minúsculas) en puntos. */
export function pathToPoints(d: string, stepsPerCurve = 12): Point[] {
  const tokens = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) ?? [];
  const points: Point[] = [];
  let i = 0;
  let cmd = '';
  let cur: Point = [0, 0];
  let lastCtrl: Point | null = null;
  const num = () => Number(tokens[i++]);

  const cubic = (p0: Point, p1: Point, p2: Point, p3: Point) => {
    for (let s = 1; s <= stepsPerCurve; s++) {
      const t = s / stepsPerCurve;
      const u = 1 - t;
      points.push([
        u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
        u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
      ]);
    }
  };

  while (i < tokens.length) {
    if (/[a-zA-Z]/.test(tokens[i])) cmd = tokens[i++];
    const rel = cmd === cmd.toLowerCase();
    const off = (p: Point): Point => (rel ? [cur[0] + p[0], cur[1] + p[1]] : p);

    switch (cmd.toUpperCase()) {
      case 'M': {
        cur = off([num(), num()]);
        points.push(cur);
        lastCtrl = null;
        cmd = rel ? 'l' : 'L'; // coordenadas extra tras M se tratan como L
        break;
      }
      case 'L': {
        cur = off([num(), num()]);
        points.push(cur);
        lastCtrl = null;
        break;
      }
      case 'C': {
        const c1 = off([num(), num()]);
        const c2 = off([num(), num()]);
        const end = off([num(), num()]);
        cubic(cur, c1, c2, end);
        lastCtrl = c2;
        cur = end;
        break;
      }
      case 'S': {
        const c1: Point = lastCtrl ? [2 * cur[0] - lastCtrl[0], 2 * cur[1] - lastCtrl[1]] : cur;
        const c2 = off([num(), num()]);
        const end = off([num(), num()]);
        cubic(cur, c1, c2, end);
        lastCtrl = c2;
        cur = end;
        break;
      }
      default:
        throw new Error(`Comando SVG no soportado: ${cmd}`);
    }
  }
  return points;
}

// ---------------------------------------------------------------------------
// Utilidades geométricas
// ---------------------------------------------------------------------------

const dist = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);

function length(points: Point[]): number {
  let total = 0;
  for (let i = 1; i < points.length; i++) total += dist(points[i - 1], points[i]);
  return total;
}

/** Remuestrea un trazo en `n` puntos a la misma distancia entre sí. */
export function resample(points: Point[], n = SAMPLES): Point[] {
  if (points.length === 0) return [];
  const total = length(points);
  if (points.length === 1 || total === 0) return Array.from({ length: n }, () => points[0]);
  const step = total / (n - 1);
  const out: Point[] = [points[0]];
  let acc = 0;
  for (let i = 1; i < points.length && out.length < n; i++) {
    let prev = points[i - 1];
    let d = dist(prev, points[i]);
    while (acc + d >= step && out.length < n) {
      const t = (step - acc) / d;
      const q: Point = [prev[0] + t * (points[i][0] - prev[0]), prev[1] + t * (points[i][1] - prev[1])];
      out.push(q);
      prev = q;
      d = dist(prev, points[i]);
      acc = 0;
    }
    acc += d;
  }
  while (out.length < n) out.push(points[points.length - 1]);
  return out;
}

/** Centra el trazo en su centroide y lo escala para que su lado más largo mida 1. */
function normalize(points: Point[]): Point[] {
  const cx = points.reduce((s, p) => s + p[0], 0) / points.length;
  const cy = points.reduce((s, p) => s + p[1], 0) / points.length;
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const size = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), 1);
  return points.map(([x, y]) => [(x - cx) / size, (y - cy) / size]);
}

const meanDistance = (a: Point[], b: Point[]) => a.reduce((s, p, i) => s + dist(p, b[i]), 0) / a.length;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// ---------------------------------------------------------------------------
// Componentes de la nota (cada uno de 0 a 1)
// ---------------------------------------------------------------------------

/** Parecido de forma. Se compara también con el trazo invertido para no castigar dos veces la dirección. */
function shapeScore(drawn: Point[], ref: Point[]): number {
  const a = normalize(drawn);
  const b = normalize(ref);
  const d = Math.min(meanDistance(a, b), meanDistance(a, [...b].reverse()));
  return clamp01(1 - d / 0.35);
}

/** Cercanía de los extremos (inicio con inicio y fin con fin) dentro del cuadro de 109. */
function positionScore(drawn: Point[], ref: Point[]): number {
  const d = (dist(drawn[0], ref[0]) + dist(drawn[drawn.length - 1], ref[ref.length - 1])) / 2;
  return clamp01(1 - d / 25);
}

/** Coincidencia del sentido general del trazo (vector inicio → fin). */
function directionScore(drawn: Point[], ref: Point[]): number {
  const v1: Point = [drawn[drawn.length - 1][0] - drawn[0][0], drawn[drawn.length - 1][1] - drawn[0][1]];
  const v2: Point = [ref[ref.length - 1][0] - ref[0][0], ref[ref.length - 1][1] - ref[0][1]];
  const n1 = Math.hypot(...v1);
  const n2 = Math.hypot(...v2);
  if (n1 < 1 || n2 < 1) return 1; // puntos: no hay dirección que evaluar
  return clamp01((v1[0] * v2[0] + v1[1] * v2[1]) / (n1 * n2));
}

/** Parecido sin tener en cuenta el orden, para saber a qué trazo de referencia se parece más. */
const similarity = (drawn: Point[], ref: Point[]) =>
  shapeScore(drawn, ref) * 0.5 + positionScore(drawn, ref) * 0.3 + directionScore(drawn, ref) * 0.2;

// ---------------------------------------------------------------------------
// Calificación
// ---------------------------------------------------------------------------

/**
 * Califica un kanji dibujado.
 * @param drawn trazos dibujados, en orden, con puntos en coordenadas de 0 a 109.
 * @param reference trazos de KanjiVG (atributo `d`).
 */
export function scoreKanji(drawn: Point[][], reference: string[]): KanjiScore {
  const refs = reference.map((d) => resample(pathToPoints(d)));
  const user = drawn.filter((s) => s.length > 0).map((s) => resample(s));

  const strokes: StrokeScore[] = user.map((stroke, i) => {
    const ref = refs[i];
    if (!ref) return { score: 0, shape: 0, position: 0, direction: 0, order: 0 };

    const shape = shapeScore(stroke, ref);
    const position = positionScore(stroke, ref);
    const direction = directionScore(stroke, ref);
    const sims = refs.map((r) => similarity(stroke, r));
    const best = sims.indexOf(Math.max(...sims));
    // Orden correcto si este trazo se parece más al que toca que a cualquier otro.
    // Si se parece igual de bien (trazos casi idénticos, como en 三), también cuenta.
    const order = best === i || sims[i] >= sims[best] - 0.02 ? 1 : 0;

    const score =
      100 *
      (STROKE_WEIGHTS.shape * shape +
        STROKE_WEIGHTS.position * position +
        STROKE_WEIGHTS.direction * direction +
        STROKE_WEIGHTS.order * order);
    return { score: Math.round(score), shape, position, direction, order };
  });

  const denominator = Math.max(refs.length, user.length, 1);
  const total = strokes.reduce((s, x) => s + x.score, 0) / denominator;
  return {
    score: Math.round(total),
    strokes,
    expectedStrokes: refs.length,
    drawnStrokes: user.length,
  };
}

/** Convierte el porcentaje en la calificación del repaso espaciado: 1 olvidado, 2 difícil, 3 bien, 4 fácil. */
export function ratingFromScore(score: number): 1 | 2 | 3 | 4 {
  if (score >= 90) return 4;
  if (score >= 75) return 3;
  if (score >= 60) return 2;
  return 1;
}
