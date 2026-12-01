#!/usr/bin/env node
// Genera packages/shared/src/data/kana.ts:
//   - 104 hiragana y 104 katakana: básicos (46), dakuten/handakuten (25) y combinaciones (33).
//   - Trazos de KanjiVG (CC BY-SA 3.0) para los kana de un solo carácter.
//   - Palabras de ejemplo de data/kana/palabras-es.json, con su romaji calculado.
//
// Uso: node data/scripts/build-kana.mjs   (las descargas se guardan en data/cache/)

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const cacheDir = join(root, 'data', 'cache');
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

function parseStrokes(svg, hex) {
  const paths = [];
  const re = new RegExp(`<path id="kvg:${hex}-s(\\d+)"[^>]*?\\sd="([^"]+)"`, 'g');
  let m;
  while ((m = re.exec(svg))) paths.push([Number(m[1]), m[2]]);
  return paths.sort((a, b) => a[0] - b[0]).map(([, d]) => d);
}

// ---------- Tabla de hiragana (fila, kana, romaji, alternativas aceptadas al teclear) ----------
const ROWS = [
  // básicos
  ['basic', 'a', [['あ', 'a'], ['い', 'i'], ['う', 'u'], ['え', 'e'], ['お', 'o']]],
  ['basic', 'ka', [['か', 'ka'], ['き', 'ki'], ['く', 'ku'], ['け', 'ke'], ['こ', 'ko']]],
  ['basic', 'sa', [['さ', 'sa'], ['し', 'shi', ['si']], ['す', 'su'], ['せ', 'se'], ['そ', 'so']]],
  ['basic', 'ta', [['た', 'ta'], ['ち', 'chi', ['ti']], ['つ', 'tsu', ['tu']], ['て', 'te'], ['と', 'to']]],
  ['basic', 'na', [['な', 'na'], ['に', 'ni'], ['ぬ', 'nu'], ['ね', 'ne'], ['の', 'no']]],
  ['basic', 'ha', [['は', 'ha'], ['ひ', 'hi'], ['ふ', 'fu', ['hu']], ['へ', 'he'], ['ほ', 'ho']]],
  ['basic', 'ma', [['ま', 'ma'], ['み', 'mi'], ['む', 'mu'], ['め', 'me'], ['も', 'mo']]],
  ['basic', 'ya', [['や', 'ya'], ['ゆ', 'yu'], ['よ', 'yo']]],
  ['basic', 'ra', [['ら', 'ra'], ['り', 'ri'], ['る', 'ru'], ['れ', 're'], ['ろ', 'ro']]],
  ['basic', 'wa', [['わ', 'wa'], ['を', 'wo', ['o']]]],
  ['basic', 'n', [['ん', 'n', ['nn']]]],
  // dakuten / handakuten
  ['dakuten', 'ga', [['が', 'ga'], ['ぎ', 'gi'], ['ぐ', 'gu'], ['げ', 'ge'], ['ご', 'go']]],
  ['dakuten', 'za', [['ざ', 'za'], ['じ', 'ji', ['zi']], ['ず', 'zu'], ['ぜ', 'ze'], ['ぞ', 'zo']]],
  ['dakuten', 'da', [['だ', 'da'], ['ぢ', 'ji', ['di']], ['づ', 'zu', ['du']], ['で', 'de'], ['ど', 'do']]],
  ['dakuten', 'ba', [['ば', 'ba'], ['び', 'bi'], ['ぶ', 'bu'], ['べ', 'be'], ['ぼ', 'bo']]],
  ['dakuten', 'pa', [['ぱ', 'pa'], ['ぴ', 'pi'], ['ぷ', 'pu'], ['ぺ', 'pe'], ['ぽ', 'po']]],
];

const COMBO_BASES = [
  ['き', 'k'], ['し', 'sh'], ['ち', 'ch'], ['に', 'n'], ['ひ', 'h'], ['み', 'm'], ['り', 'r'],
  ['ぎ', 'g'], ['じ', 'j'], ['び', 'b'], ['ぴ', 'p'],
];
const SMALL = [['ゃ', 'a'], ['ゅ', 'u'], ['ょ', 'o']];
// Variantes al teclear: sya, tya, zya/jya...
const COMBO_ALT = { sh: ['sy'], ch: ['ty', 'cy'], j: ['zy', 'jy'] };

for (const [base, c] of COMBO_BASES) {
  const row = c === 'sh' || c === 'ch' || c === 'j' ? `${c}a` : `${c}ya`;
  const items = SMALL.map(([small, v]) => {
    const romaji = c === 'sh' || c === 'ch' || c === 'j' ? `${c}${v}` : `${c}y${v}`;
    const alts = (COMBO_ALT[c] ?? []).map((p) => `${p}${v}`);
    return [base + small, romaji, alts];
  });
  ROWS.push(['combo', row, items]);
}

const toKatakana = (s) => s.replace(/[ぁ-ゖ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) + 0x60));
const toHiragana = (s) => s.replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));

// ---------- Kana con trazos ----------
const kana = [];
for (const script of ['hiragana', 'katakana']) {
  for (const [group, row, items] of ROWS) {
    for (const [hira, romaji, alternatives = []] of items) {
      const character = script === 'hiragana' ? hira : toKatakana(hira);
      let strokes = [];
      if ([...character].length === 1) {
        const hex = character.codePointAt(0).toString(16).padStart(5, '0');
        strokes = parseStrokes(await cached(`${hex}.svg`, KANJIVG_URL(hex)), hex);
        if (!strokes.length) throw new Error(`Sin trazos en KanjiVG para ${character} (${hex})`);
      }
      kana.push({ character, script, romaji, alternatives, row, group, strokes });
    }
  }
}

// ---------- Palabras ----------
const romajiOf = new Map(kana.filter((k) => k.script === 'hiragana').map((k) => [k.character, k.romaji]));
const UNITS = new Set(kana.map((k) => k.character));

/** Divide una palabra en unidades de kana (combinaciones juntas) y calcula el romaji. */
function analyzeWord(word) {
  const chars = [...word];
  const units = [];
  let romaji = '';
  let doubleNext = false;
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    if (c === 'っ' || c === 'ッ') {
      doubleNext = true;
      continue;
    }
    if (c === 'ー') {
      const vowel = romaji.match(/[aeiou]$/)?.[0];
      if (!vowel) throw new Error(`"ー" sin vocal previa en ${word}`);
      romaji += vowel;
      continue;
    }
    let unit = c;
    if (chars[i + 1] && 'ゃゅょャュョ'.includes(chars[i + 1])) {
      unit = c + chars[i + 1];
      i++;
    }
    if (!UNITS.has(unit)) throw new Error(`"${unit}" de ${word} no está en la tabla de kana`);
    let r = romajiOf.get(toHiragana(unit));
    if (doubleNext) {
      r = r.startsWith('ch') ? 't' + r : r[0] + r;
      doubleNext = false;
    }
    units.push(unit);
    romaji += r;
  }
  return { units: [...new Set(units)], romaji };
}

const source = JSON.parse(readFileSync(join(root, 'data', 'kana', 'palabras-es.json'), 'utf8'));
const words = [];
for (const script of ['hiragana', 'katakana']) {
  const seen = new Set();
  for (const [word, meaning] of source[script]) {
    if (seen.has(word)) throw new Error(`Palabra repetida: ${word}`);
    seen.add(word);
    const isKata = /[ァ-ヺ]/.test(word);
    if ((script === 'katakana') !== isKata) throw new Error(`${word} no está escrita en ${script}`);
    words.push({ word, script, meaning, ...analyzeWord(word) });
  }
}

// ---------- Salida ----------
const covered = new Set(words.flatMap((w) => w.units));
const missing = kana.filter((k) => !covered.has(k.character)).map((k) => k.character);

const header = `// Generado por data/scripts/build-kana.mjs. No editar a mano.
// Trazos: KanjiVG, (c) Ulrich Apel, CC BY-SA 3.0 (https://kanjivg.tagaini.net/).
// Palabras: data/kana/palabras-es.json.
import type { KanaInfo, KanaWord } from '../kana-quiz.js';
`;
const out =
  header +
  `\nexport const KANA: KanaInfo[] = ${JSON.stringify(kana, null, 1)};\n` +
  `\nexport const KANA_WORDS: KanaWord[] = ${JSON.stringify(words, null, 1)};\n`;
writeFileSync(join(root, 'packages', 'shared', 'src', 'data', 'kana.ts'), out);

console.log(`${kana.length} kana (${kana.filter((k) => k.strokes.length).length} con trazos), ${words.length} palabras`);
console.log(`Kana sin palabra de ejemplo (${missing.length}): ${missing.join(' ')}`);
