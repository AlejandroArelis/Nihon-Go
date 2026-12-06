#!/usr/bin/env node
// Genera packages/shared/src/data/grammar.ts a partir de data/grammar/n5-es.json.
// Notación:
//   [漢字:かな]  pone la lectura sobre el kanji.
//   {は}         marca una pieza de gramática (partícula, terminación, これ/この...): los
//                ejercicios (completar, armar, elegir, transformar) se generan a partir de ellas.
//   {に|へ}      la primera es la del ejemplo; las demás también son correctas (no salen como
//                opción incorrecta y se aceptan al teclear).
// Que cada pieza marcada sea conocida (tenga opciones parecidas) lo comprueban las pruebas de shared.
//
// Uso: npm run data:grammar

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const source = JSON.parse(readFileSync(join(root, 'data', 'grammar', 'n5-es.json'), 'utf8'));
const vocab = JSON.parse(readFileSync(join(root, 'data', 'grammar', 'vocab-es.json'), 'utf8'));

const isKana = (s) => /^[ぁ-ゖァ-ヺー]+$/.test(s);

/** "[私:わたし]{は}" -> [{ text: '私', reading: 'わたし' }, { text: 'は', slot: true }] */
function parse(notation, allowSlots = false) {
  const out = [];
  const re = /\[([^:\]]+):([^\]]+)\]|\{([^}]+)\}|([^[{]+)/g;
  let m;
  let rebuilt = '';
  while ((m = re.exec(notation))) {
    rebuilt += m[0];
    if (m[4] !== undefined) out.push({ text: m[4] });
    else if (m[3] !== undefined) {
      if (!allowSlots) throw new Error(`Las marcas {…} solo van en los ejemplos: ${notation}`);
      const [text, ...alts] = m[3].split('|');
      for (const t of [text, ...alts]) if (!isKana(t)) throw new Error(`La marca {${m[3]}} debe ser kana: ${notation}`);
      out.push(alts.length ? { text, slot: true, alts } : { text, slot: true });
    } else out.push({ text: m[1], reading: m[2] });
  }
  if (rebuilt !== notation) throw new Error(`No se pudo leer la notación: ${notation}`);
  return out;
}

function sentence(notation, translation) {
  const segments = parse(notation, true);
  const kana = segments.map((s) => s.reading ?? s.text).join('');
  if (/[一-鿿]/.test(kana)) throw new Error(`Hay kanji sin lectura en: ${notation}`);
  if (!segments.some((s) => s.slot)) throw new Error(`El ejemplo no marca ninguna pieza {…}: ${notation}`);
  return { segments, text: segments.map((s) => s.text).join(''), kana, translation };
}

const ids = new Set();
const points = source.points.map((p) => {
  if (!/^[a-z0-9-]+$/.test(p.id) || ids.has(p.id)) throw new Error(`id inválido o repetido: ${p.id}`);
  ids.add(p.id);
  return {
    id: p.id,
    title: p.title,
    meaning: p.meaning,
    pattern: p.pattern,
    pieces: p.pieces,
    explanation: p.explanation.map((x) => parse(x)),
    notes: (p.notes ?? []).map((x) => parse(x)),
    examples: p.examples.map(([n, t]) => sentence(n, t)),
  };
});

// Cada pieza marcada en un ejemplo la enseña exactamente un punto.
const owner = new Map();
for (const p of points) {
  if (!Array.isArray(p.pieces) || !p.pieces.length) throw new Error(`El punto ${p.id} no dice qué piezas enseña ("pieces")`);
  for (const piece of p.pieces) {
    if (owner.has(piece)) throw new Error(`La pieza ${piece} está en ${owner.get(piece)} y en ${p.id}`);
    owner.set(piece, p.id);
  }
}
for (const p of points)
  for (const e of p.examples)
    for (const s of e.segments.filter((s) => s.slot))
      for (const piece of [s.text, ...(s.alts ?? [])])
        if (!owner.has(piece)) throw new Error(`Ningún punto enseña la pieza {${piece}} de: ${e.text}`);

const words = vocab.words.map(([surface, word, meaning]) => {
  const surfaces = Array.isArray(surface) ? surface : [surface];
  if (!surfaces.length || !meaning) throw new Error(`Palabra incompleta: ${JSON.stringify([surface, word, meaning])}`);
  return { surfaces, word: parse(word), meaning };
});

const out =
  `// Generado por data/scripts/build-grammar.mjs a partir de data/grammar/n5-es.json y vocab-es.json. No editar a mano.\n` +
  `import type { GrammarPoint, GrammarWord } from '../grammar.js';\n\n` +
  `export const GRAMMAR_N5: GrammarPoint[] = ${JSON.stringify(points, null, 1)};\n\n` +
  `export const GRAMMAR_VOCAB: GrammarWord[] = ${JSON.stringify(words, null, 1)};\n`;
writeFileSync(join(root, 'packages', 'shared', 'src', 'data', 'grammar.ts'), out);
const ex = points.reduce((n, p) => n + p.examples.length, 0);
const slots = points.reduce((n, p) => n + p.examples.reduce((m, e) => m + e.segments.filter((s) => s.slot).length, 0), 0);
console.log(`${points.length} puntos de gramática, ${ex} ejemplos, ${slots} piezas marcadas, ${words.length} palabras`);
