/**
 * Conversión de romaji a hiragana para el modo difícil (el estudiante puede teclear en romaji
 * sin teclado japonés). Acepta Hepburn y variantes comunes (si, ti, tu, hu, zi...).
 */

const TABLE: Record<string, string> = {
  a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お',
  ka: 'か', ki: 'き', ku: 'く', ke: 'け', ko: 'こ',
  ga: 'が', gi: 'ぎ', gu: 'ぐ', ge: 'げ', go: 'ご',
  sa: 'さ', shi: 'し', si: 'し', su: 'す', se: 'せ', so: 'そ',
  za: 'ざ', ji: 'じ', zi: 'じ', zu: 'ず', ze: 'ぜ', zo: 'ぞ',
  ta: 'た', chi: 'ち', ti: 'ち', tsu: 'つ', tu: 'つ', te: 'て', to: 'と',
  da: 'だ', di: 'ぢ', du: 'づ', de: 'で', do: 'ど',
  na: 'な', ni: 'に', nu: 'ぬ', ne: 'ね', no: 'の',
  ha: 'は', hi: 'ひ', fu: 'ふ', hu: 'ふ', he: 'へ', ho: 'ほ',
  ba: 'ば', bi: 'び', bu: 'ぶ', be: 'べ', bo: 'ぼ',
  pa: 'ぱ', pi: 'ぴ', pu: 'ぷ', pe: 'ぺ', po: 'ぽ',
  ma: 'ま', mi: 'み', mu: 'む', me: 'め', mo: 'も',
  ya: 'や', yu: 'ゆ', yo: 'よ',
  ra: 'ら', ri: 'り', ru: 'る', re: 'れ', ro: 'ろ',
  wa: 'わ', wo: 'を',
  kya: 'きゃ', kyu: 'きゅ', kyo: 'きょ',
  gya: 'ぎゃ', gyu: 'ぎゅ', gyo: 'ぎょ',
  sha: 'しゃ', shu: 'しゅ', sho: 'しょ', sya: 'しゃ', syu: 'しゅ', syo: 'しょ',
  ja: 'じゃ', ju: 'じゅ', jo: 'じょ', jya: 'じゃ', jyu: 'じゅ', jyo: 'じょ', zya: 'じゃ', zyu: 'じゅ', zyo: 'じょ',
  cha: 'ちゃ', chu: 'ちゅ', cho: 'ちょ', tya: 'ちゃ', tyu: 'ちゅ', tyo: 'ちょ',
  nya: 'にゃ', nyu: 'にゅ', nyo: 'にょ',
  hya: 'ひゃ', hyu: 'ひゅ', hyo: 'ひょ',
  bya: 'びゃ', byu: 'びゅ', byo: 'びょ',
  pya: 'ぴゃ', pyu: 'ぴゅ', pyo: 'ぴょ',
  mya: 'みゃ', myu: 'みゅ', myo: 'みょ',
  rya: 'りゃ', ryu: 'りゅ', ryo: 'りょ',
};

const VOWELS = 'aiueo';
const MACRONS: Record<string, string> = { ā: 'aa', ī: 'ii', ū: 'uu', ē: 'ee', ō: 'ou', â: 'aa', î: 'ii', û: 'uu', ê: 'ee', ô: 'ou' };

/**
 * Convierte romaji a hiragana. Lo que no se puede convertir se deja igual (así se ve qué
 * falta mientras se escribe). Deja intacto el kana que ya venga escrito.
 */
export function romajiToHiragana(input: string): string {
  const s = input
    .toLowerCase()
    .replace(/[āīūēōâîûêô]/g, (c) => MACRONS[c])
    .replace(/[\s-]/g, '');
  const isVowel = (ch: string | undefined) => ch !== undefined && VOWELS.includes(ch);
  let out = '';
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    // n' -> ん ; nn al final o antes de consonante -> ん (konn, konnbanwa)
    if (c === 'n' && (s[i + 1] === "'" || (s[i + 1] === 'n' && !isVowel(s[i + 2]) && s[i + 2] !== 'y'))) {
      out += 'ん';
      i += 2;
      continue;
    }
    // n antes de consonante (que no sea y) o al final -> ん
    if (c === 'n' && (i + 1 === s.length || (!isVowel(s[i + 1]) && s[i + 1] !== 'y' && /[a-z]/.test(s[i + 1])))) {
      out += 'ん';
      i += 1;
      continue;
    }
    // consonante doble -> っ (kk, tt, ss, pp, tch...)
    if (/[bcdfghjkmpqrstvwxyz]/.test(c) && (s[i + 1] === c || (c === 't' && s.startsWith('ch', i + 1)))) {
      out += 'っ';
      i += 1;
      continue;
    }
    let matched = false;
    for (const len of [3, 2, 1]) {
      const kana = TABLE[s.slice(i, i + len)];
      if (kana) {
        out += kana;
        i += len;
        matched = true;
        break;
      }
    }
    if (!matched) {
      out += c === "'" ? '' : c;
      i += 1;
    }
  }
  return out;
}

/** Katakana -> hiragana (ァ..ヶ). */
export function katakanaToHiragana(s: string): string {
  return s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
}

export const isKana = (s: string) => /^[ぁ-ゖァ-ヺー]+$/.test(s);

/** Quita el okurigana marcado entre paréntesis: "ひと(つ)" -> "ひと". */
export const readingStem = (kana: string) => kana.replace(/\(.*?\)/g, '').replace(/[.\-]/g, '');
