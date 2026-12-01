/**
 * Audios pregrabados (Azure TTS) de kana, palabras de kana y lecturas de los ejemplos de kanji.
 * Se publican en la web como /audio/<archivo>.mp3; el nombre se calcula del texto, así la web no
 * necesita un índice: "ひとつ" -> "3072-3068-3064.mp3".
 */
export function audioFileName(text: string): string {
  return [...text].map((c) => c.codePointAt(0)!.toString(16)).join('-') + '.mp3';
}
