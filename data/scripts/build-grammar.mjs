#!/usr/bin/env node
// Genera packages/shared/src/data/grammar.ts a partir de data/grammar/n5-es.json.
// Notación: [漢字:かな] pone la lectura sobre el kanji; en los ejercicios 'fill', ＿ marca el hueco.
//
// Uso: npm run data:grammar

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const source = JSON.parse(readFileSync(join(root, 'data', 'grammar', 'n5-es.json'), 'utf8'));

/** "[私:わたし]は" -> [{ text: '私', reading: 'わたし' }, { text: 'は' }] */
function parse(notation) {
  const out = [];
  const re = /\[([^:\]]+):([^\]]+)\]|([^[]+)/g;
  let m;
  while ((m = re.exec(notation))) {
    if (m[3] !== undefined) out.push({ text: m[3] });
    else out.push({ text: m[1], reading: m[2] });
  }
  if (out.map((s) => (s.reading ? `[${s.text}:${s.reading}]` : s.text)).join('') !== notation) {
    throw new Error(`No se pudo leer la notación: ${notation}`);
  }
  return out;
}

const text = (segs) => segs.map((s) => s.text).join('');
const kana = (segs) => segs.map((s) => s.reading ?? s.text).join('');
const isKana = (s) => /^[ぁ-ゖァ-ヺー]+$/.test(s);

function sentence(notation, translation) {
  const segments = parse(notation);
  const k = kana(segments);
  if (/[一-鿿]/.test(k)) throw new Error(`Hay kanji sin lectura en: ${notation}`);
  return { segments, text: text(segments), kana: k, translation };
}

const ids = new Set();
const points = source.points.map((p) => {
  if (!/^[a-z0-9-]+$/.test(p.id) || ids.has(p.id)) throw new Error(`id inválido o repetido: ${p.id}`);
  ids.add(p.id);
  const exercises = p.exercises.map((e, i) => {
    const where = `${p.id} ejercicio ${i + 1}`;
    if (e.type === 'fill') {
      const holes = (e.sentence.match(/＿+/g) ?? []).length;
      if (holes !== 1) throw new Error(`${where}: debe tener un solo hueco ＿`);
      if (!e.options.includes(e.answer)) throw new Error(`${where}: la respuesta no está en las opciones`);
      if (new Set(e.options).size !== e.options.length) throw new Error(`${where}: opciones repetidas`);
      if (!isKana(e.answer)) throw new Error(`${where}: la respuesta debe ser kana (se teclea en modo difícil)`);
      const [b, a] = e.sentence.split(/＿+/);
      return {
        type: 'fill',
        before: parse(b),
        after: parse(a),
        answer: e.answer,
        options: e.options,
        ...(e.hint ? { hint: e.hint } : {}),
        full: sentence(b + e.answer + a, e.translation),
      };
    }
    if (e.type === 'order') {
      if (e.tokens.length < 3) throw new Error(`${where}: al menos 3 fichas`);
      const tokens = e.tokens.map((t) => {
        const segments = parse(t);
        return { segments, text: text(segments) };
      });
      return { type: 'order', tokens, full: sentence(e.tokens.join('') + (/[か]$/.test(e.tokens.at(-1)) ? '。' : '。'), e.translation) };
    }
    throw new Error(`${where}: tipo desconocido ${e.type}`);
  });
  return {
    id: p.id,
    title: p.title,
    meaning: p.meaning,
    pattern: p.pattern,
    explanation: p.explanation.map(parse),
    notes: (p.notes ?? []).map(parse),
    examples: p.examples.map(([n, t]) => sentence(n, t)),
    exercises,
  };
});

const out =
  `// Generado por data/scripts/build-grammar.mjs a partir de data/grammar/n5-es.json. No editar a mano.\n` +
  `import type { GrammarPoint } from '../grammar.js';\n\n` +
  `export const GRAMMAR_N5: GrammarPoint[] = ${JSON.stringify(points, null, 1)};\n`;
writeFileSync(join(root, 'packages', 'shared', 'src', 'data', 'grammar.ts'), out);
const ex = points.reduce((n, p) => n + p.examples.length, 0);
const exer = points.reduce((n, p) => n + p.exercises.length, 0);
console.log(`${points.length} puntos de gramática, ${ex} ejemplos, ${exer} ejercicios`);
