// Carga en la base de datos los kanji definidos en @nihon-go/shared.
// Es idempotente y no borra los kanji (eso borraría en cascada el progreso de los usuarios):
// actualiza cada kanji y reemplaza solo sus lecturas y ejemplos.
import { existsSync } from 'node:fs';
import { PrismaMssql } from '@prisma/adapter-mssql';
import { N5_KANJI } from '@nihon-go/shared';
import { KANA } from '@nihon-go/shared/kana-data';
import { PrismaClient } from '../src/generated/prisma/client.js';

if (existsSync('.env')) process.loadEnvFile('.env');
const url = process.env['DATABASE_URL'];
if (!url) throw new Error('Falta DATABASE_URL');
const prisma = new PrismaClient({ adapter: new PrismaMssql(url) });

async function main() {
  for (const k of N5_KANJI) {
    const data = {
      jlpt: k.jlpt,
      strokeCount: k.strokeCount,
      meanings: JSON.stringify(k.meanings),
      strokes: JSON.stringify(k.strokes),
    };
    const kanji = await prisma.kanji.upsert({
      where: { character: k.character },
      update: data,
      create: { character: k.character, ...data },
    });
    await prisma.$transaction([
      prisma.reading.deleteMany({ where: { kanjiId: kanji.id } }),
      prisma.example.deleteMany({ where: { kanjiId: kanji.id } }),
      prisma.reading.createMany({ data: k.readings.map((r) => ({ ...r, kanjiId: kanji.id })) }),
      prisma.example.createMany({
        data: k.examples.map((e) => ({ ...e, segments: JSON.stringify(e.segments), kanjiId: kanji.id })),
      }),
    ]);
  }
  console.log(`${N5_KANJI.length} kanji cargados`);

  // Kana: misma tabla (script = hiragana/katakana) para compartir tarjetas y progreso.
  // El contenido completo vive en @nihon-go/shared; aquí basta lo necesario para las tarjetas.
  for (const k of KANA) {
    const data = {
      script: k.script,
      jlpt: 0,
      strokeCount: k.strokes.length,
      meanings: JSON.stringify([k.romaji]),
      strokes: JSON.stringify(k.strokes),
    };
    await prisma.kanji.upsert({ where: { character: k.character }, update: data, create: { character: k.character, ...data } });
  }
  console.log(`${KANA.length} kana cargados`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
