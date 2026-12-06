#!/usr/bin/env node
// Genera con Azure TTS (voz ja-JP-NanamiNeural) los MP3 que reproduce la web:
//   - cada kana (あ, きゃ, ア...),
//   - cada palabra de ejemplo de kana (data/kana/palabras-es.json),
//   - la lectura en kana de cada ejemplo de kanji (ひとつ, いちがつ...),
//   - cada oración de gramática (ejemplos y sus transformaciones), con el texto en kanji: escrita solo en
//     kana, la voz no distingue la partícula は (wa) de la sílaba ha. Las palabras de lectura
//     ambigua (家 いえ/うち, 七時 しちじ/ななじ...) se fijan con <sub alias> en katakana.
// Se guardan en apps/web/public/audio/<código>.mp3 (ver audioFileName en @nihon-go/shared).
// Solo genera los que faltan, así que se puede volver a correr tras editar los datos.
//
// Requisitos: compilar shared (npm run build -w @nihon-go/shared) y SPEECH_KEY / SPEECH_REGION
// en el entorno o en apps/api/.env. La capa gratuita (F0) limita a ~20 peticiones por minuto:
// el script espera y reintenta cuando Azure responde 429.
//
// Uso: npm run data:audio

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const outDir = join(root, 'apps', 'web', 'public', 'audio');
const { N5_KANJI, wordKana, audioFileName, grammarTransforms } = await import(new URL('../../packages/shared/dist/index.js', import.meta.url));
const { KANA, KANA_WORDS } = await import(new URL('../../packages/shared/dist/data/kana.js', import.meta.url));
const { GRAMMAR_N5 } = await import(new URL('../../packages/shared/dist/data/grammar.js', import.meta.url));

function loadEnv() {
  const file = join(root, 'apps', 'api', '.env');
  if (!existsSync(file)) return {};
  return Object.fromEntries(
    readFileSync(file, 'utf8')
      .split(/\r?\n/)
      .filter((l) => /^[A-Z_]+=/.test(l))
      .map((l) => {
        const i = l.indexOf('=');
        return [l.slice(0, i), l.slice(i + 1).replace(/^"|"$/g, '')];
      }),
  );
}
const fileEnv = loadEnv();
const key = process.env.SPEECH_KEY ?? fileEnv.SPEECH_KEY;
const region = process.env.SPEECH_REGION ?? fileEnv.SPEECH_REGION;
if (!key || !region) throw new Error('Falta SPEECH_KEY o SPEECH_REGION (entorno o apps/api/.env)');

const escapeXml = (s) => s.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c]);
const toKatakana = (s) => s.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));

/** Palabras cuya lectura la voz podría adivinar mal según el contexto: se fija la lectura. */
const AMBIGUOUS = new Set(['家', '七時', '九時', '何時', '人', '日本', '何', '今', '今朝', '明日', '上', '中', '来', '上手', '下手']);

/** SSML de una oración de gramática: el texto con kanji, fijando las lecturas ambiguas. */
const sentenceSsml = (s) =>
  s.segments
    .map((r) => (r.reading && AMBIGUOUS.has(r.text) ? `<sub alias="${toKatakana(r.reading)}">${escapeXml(r.text)}</sub>` : escapeXml(r.text)))
    .join('');

/** Cada audio: el texto que da nombre al archivo y el SSML que se le pasa a la voz. */
const entries = new Map();
const add = (text, ssml = escapeXml(text)) => entries.has(text) || entries.set(text, ssml);
KANA.forEach((k) => add(k.character));
KANA_WORDS.forEach((w) => add(w.word));
N5_KANJI.forEach((k) => k.examples.forEach((e) => add(wordKana(e))));
// Ejemplos de gramática y sus transformaciones (negativo, pasado...), que se oyen al responder.
GRAMMAR_N5.forEach((g) => g.examples.forEach((s) => [s, ...grammarTransforms(s).map((t) => t.result)].forEach((x) => add(x.text, sentenceSsml(x)))));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function synthesize(text, body) {
  const ssml =
    `<speak version="1.0" xml:lang="ja-JP"><voice name="ja-JP-NanamiNeural">` +
    `<prosody rate="-10%">${body}</prosody></voice></speak>`;
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': key,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
        'User-Agent': 'nihon-go-build-audio',
      },
      body: ssml,
    });
    if (res.ok) return Buffer.from(await res.arrayBuffer());
    if (res.status === 429 && attempt < 20) {
      const wait = Number(res.headers.get('retry-after') ?? 10) * 1000;
      await sleep(Math.max(wait, 3000));
      continue;
    }
    throw new Error(`TTS "${text}": HTTP ${res.status} ${await res.text()}`);
  }
}

mkdirSync(outDir, { recursive: true });
const missing = [...entries.keys()].filter((t) => !existsSync(join(outDir, audioFileName(t))));
console.log(`${entries.size} textos, faltan ${missing.length}`);
let done = 0;
for (const text of missing) {
  writeFileSync(join(outDir, audioFileName(text)), await synthesize(text, entries.get(text)));
  done++;
  if (done % 25 === 0 || done === missing.length) console.log(`  ${done}/${missing.length}`);
  await sleep(3100); // ~19 por minuto, dentro del límite de la capa gratuita
}
console.log('Listo');
