#!/usr/bin/env node
// Genera packages/shared/src/data/n5.ts a partir de:
//   - data/n5/kanji-es.json: significados, lecturas y ejemplos en español (editado a mano).
//   - KanjiVG (CC BY-SA 3.0): trazos en orden, https://github.com/KanjiVG/kanjivg
//   - kanji-data (derivado de KANJIDIC2, CC BY-SA 4.0): número de trazos y lecturas
//     para validar, https://github.com/davidluzgouveia/kanji-data
//
// Notación de los ejemplos: cada kanji va entre corchetes con su lectura en esa palabra,
// p. ej. "[食:た]べる" o "[学:がっ][校:こう]". Un tercer elemento opcional fija el tipo
// de lectura ("on" o "kun") cuando no se puede deducir.
//
// Uso: node data/scripts/build-n5.mjs   (las descargas se guardan en data/cache/)

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const cacheDir = join(root, 'data', 'cache');
const KANJIDATA_URL = 'https://raw.githubusercontent.com/davidluzgouveia/kanji-data/master/kanji.json';
const KANJIVG_URL = (hex) => `https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/${hex}.svg`;

async function cached(name, url) {
  mkdirSync(cacheDir, { recursive: true });
  const file = join(cacheDir, name);
  if (existsSync(file)) return readFileSync(file, 'utf8');
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  const text = await res.text();
  writeFileSync(file, text);
  return text;
}

// ---------- kana → romaji (estilo "wapuro": どう → dou, えい → ei) ----------
const BASE = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko',
  が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
  ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to',
  だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo',
  や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro',
  わ: 'wa', を: 'wo', ん: 'n',
};
const SMALL_Y = { ゃ: 'a', ゅ: 'u', ょ: 'o' };

/** Convierte una cadena de kana en una lista de sílabas romanizadas, una por carácter de entrada. */
function romajiPerChar(kana) {
  const chars = [...kana];
  const out = chars.map(() => '');
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    const next = chars[i + 1];
    if (c === 'っ') continue; // se resuelve con la sílaba siguiente
    if (SMALL_Y[c]) continue; // ya se unió a la anterior
    let syl = BASE[c];
    if (syl === undefined) throw new Error(`Kana no soportado: ${c} en ${kana}`);
    if (next && SMALL_Y[next]) {
      const stem = syl.slice(0, -1); // き → k, し → sh, ち → ch, じ → j
      syl = ['sh', 'ch', 'j'].includes(stem) ? stem + SMALL_Y[next] : stem + 'y' + SMALL_Y[next];
      out[i + 1] = '';
    }
    out[i] = syl;
    if (i > 0 && chars[i - 1] === 'っ') {
      out[i - 1] = syl.startsWith('ch') ? 't' : syl[0];
    }
  }
  return out;
}

// ---------- validación de lecturas ----------
const DAKUTEN = { か: 'が', き: 'ぎ', く: 'ぐ', け: 'げ', こ: 'ご', さ: 'ざ', し: 'じ', す: 'ず', せ: 'ぜ', そ: 'ぞ', た: 'だ', ち: 'ぢ', つ: 'づ', て: 'で', と: 'ど', は: 'ば', ひ: 'び', ふ: 'ぶ', へ: 'べ', ほ: 'ぼ' };
const HANDAKUTEN = { は: 'ぱ', ひ: 'ぴ', ふ: 'ぷ', へ: 'ぺ', ほ: 'ぽ' };

/** Variantes aceptadas de una lectura: rendaku (か→が, は→ば/ぱ) y gemínada final (がく→がっ). */
function variants(reading) {
  const r = reading.replace(/^-|-$/g, '').split('.')[0];
  const set = new Set([r]);
  const first = r[0];
  for (const map of [DAKUTEN, HANDAKUTEN]) if (map[first]) set.add(map[first] + r.slice(1));
  for (const v of [...set]) if (v.length > 1) set.add(v.slice(0, -1) + 'っ');
  return set;
}

function readingTypeOf(kana, on, kun) {
  if (on.some((r) => variants(r).has(kana))) return 'on';
  if (kun.some((r) => variants(r).has(kana))) return 'kun';
  return null;
}

function parseExample(notation) {
  const segments = [];
  const re = /\[([^:\]]+):([^\]]+)\]|([^[]+)/g;
  let m;
  while ((m = re.exec(notation))) {
    if (m[1]) segments.push({ kanji: m[1], kana: m[2] });
    else segments.push({ kana: m[3] });
  }
  return segments;
}

function exampleRomaji(segments, mainKanji) {
  const kana = segments.map((s) => s.kana).join('');
  const per = romajiPerChar(kana);
  let i = 0;
  let out = '';
  for (const s of segments) {
    const len = [...s.kana].length;
    const part = per.slice(i, i + len).join('');
    out += s.kanji === mainKanji ? `[${part}]` : part;
    i += len;
  }
  return out;
}

/** Lectura para mostrar: "た.べる" → kana "た(べる)", romaji "ta(beru)". */
function displayReading(r) {
  const [stem, okuri] = r.replace(/^-|-$/g, '').split('.');
  const rs = romajiPerChar(stem).join('');
  if (!okuri) return { kana: stem, romaji: rs };
  return { kana: `${stem}(${okuri})`, romaji: `${rs}(${romajiPerChar(okuri).join('')})` };
}

// ---------- KanjiVG ----------
function parseStrokes(svg, hex) {
  const paths = [];
  const re = new RegExp(`<path id="kvg:${hex}-s(\\d+)"[^>]*?\\sd="([^"]+)"`, 'g');
  let m;
  while ((m = re.exec(svg))) paths.push([Number(m[1]), m[2]]);
  return paths.sort((a, b) => a[0] - b[0]).map(([, d]) => d);
}

// ---------- main ----------
const source = JSON.parse(readFileSync(join(root, 'data', 'n5', 'kanji-es.json'), 'utf8'));
const kanjidata = JSON.parse(await cached('kanji-data.json', KANJIDATA_URL));
const warnings = [];
const errors = [];
const result = [];

for (const [character, entry] of Object.entries(source)) {
  const ref = kanjidata[character];
  if (!ref) throw new Error(`${character} no está en kanji-data`);
  if (ref.jlpt_new !== 5) warnings.push(`${character}: no es N5 en kanji-data (jlpt_new=${ref.jlpt_new})`);

  const allOn = ref.readings_on ?? [];
  const allKun = ref.readings_kun ?? [];
  for (const r of entry.on) if (!allOn.includes(r)) warnings.push(`${character}: on'yomi ${r} no está en KANJIDIC`);
  for (const r of entry.kun) {
    const ok = allKun.some((k) => k.replace(/^-|-$/g, '') === r) || r === 'き.ます';
    if (!ok) warnings.push(`${character}: kun'yomi ${r} no está en KANJIDIC`);
  }

  const hex = character.codePointAt(0).toString(16).padStart(5, '0');
  const strokes = parseStrokes(await cached(`${hex}.svg`, KANJIVG_URL(hex)), hex);
  if (strokes.length !== ref.strokes) {
    warnings.push(`${character}: KanjiVG tiene ${strokes.length} trazos y KANJIDIC ${ref.strokes}`);
  }

  const examples = entry.examples.map(([notation, meaning, forcedType]) => {
    const segments = parseExample(notation);
    const main = segments.find((s) => s.kanji === character);
    if (!main) throw new Error(`${character}: el ejemplo ${notation} no contiene el kanji`);
    const detected = readingTypeOf(main.kana, allOn, allKun);
    const readingType = forcedType ?? detected;
    if (!readingType) errors.push(`${character}: no se pudo deducir on/kun en ${notation} (añade "on" o "kun")`);
    return {
      word: segments.map((s) => s.kanji ?? s.kana).join(''),
      segments,
      romaji: exampleRomaji(segments, character),
      meaning,
      readingType: readingType ?? 'on',
    };
  });

  result.push({
    character,
    jlpt: 5,
    strokeCount: strokes.length,
    meanings: entry.meanings,
    readings: [
      ...entry.on.map((r) => ({ type: 'on', ...displayReading(r) })),
      ...entry.kun.map((r) => ({ type: 'kun', ...displayReading(r) })),
    ],
    examples,
    strokes,
  });
}

if (errors.length) {
  console.error(`Errores:\n  - ${errors.join('\n  - ')}`);
  process.exit(1);
}

const header = `// ARCHIVO GENERADO por data/scripts/build-n5.mjs. No lo edites a mano:
// cambia data/n5/kanji-es.json y vuelve a ejecutar \`npm run data:n5\`.
//
// Trazos: KanjiVG, (c) Ulrich Apel, CC BY-SA 3.0 (https://kanjivg.tagaini.net/).
// Lecturas: KANJIDIC2, (c) Electronic Dictionary Research and Development Group,
// CC BY-SA 4.0 (https://www.edrdg.org/), vía https://github.com/davidluzgouveia/kanji-data.
// Traducciones al español: proyecto Nihon Go.

import type { KanjiDetail } from '../kanji.js';

export const N5_KANJI: KanjiDetail[] = ${JSON.stringify(result, null, 2)};
`;
writeFileSync(join(root, 'packages', 'shared', 'src', 'data', 'n5.ts'), header);

console.log(`${result.length} kanji generados.`);
if (warnings.length) console.log(`Avisos:\n  - ${warnings.join('\n  - ')}`);
