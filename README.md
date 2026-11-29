# Nihon Go

Aplicación para aprender los kanji del JLPT N5: significados, lecturas (on'yomi y kun'yomi), ejemplos y orden de trazos dibujados en un lienzo.

## Estructura

```
apps/web         Angular + Tailwind CSS
apps/api         NestJS + Prisma + SQLite
packages/shared  Tipos y lógica compartida entre web y api
```

## Requisitos

- Node.js 22.22.3 o superior

## Primeros pasos

```bash
npm install
npm run build -w @nihon-go/shared
npm run db:setup          # crea la base SQLite y carga datos de ejemplo
npm run dev:api           # http://localhost:3000/api
npm run dev:web           # http://localhost:4200 (redirige /api al backend)
```

Variables opcionales en `apps/api/.env` (ver `.env.example`): `DATABASE_URL`, `PORT`, `WEB_ORIGIN`.

## Datos de los kanji

Los 79 kanji N5 se editan en [`data/n5/kanji-es.json`](data/n5/kanji-es.json): significados
en español, lecturas y ejemplos. En los ejemplos, cada kanji va entre corchetes con su
lectura en esa palabra, por ejemplo `[食:た]べる` o `[学:がっ][校:こう]`.

Después de editarlo, regenera los datos (descarga los trazos de KanjiVG la primera vez):

```bash
npm run data:n5
```

El script valida las lecturas contra KANJIDIC2, calcula el romaji, detecta si cada ejemplo
usa on'yomi o kun'yomi y escribe `packages/shared/src/data/n5.ts`.

## Práctica de trazos

En la ficha de cada kanji, **Practicar trazos** abre un lienzo donde puedes dibujar con el
dedo, un lápiz o el mouse. Al terminar, la app compara cada trazo con el de KanjiVG
(`packages/shared/src/stroke-score.ts`) y muestra el porcentaje del kanji y la nota de
cada trazo:

| Criterio | Peso | Qué mide |
| --- | --- | --- |
| Forma | 50% | Parecido de la silueta, sin importar tamaño ni posición |
| Posición | 20% | Si empieza y termina donde debe dentro del cuadro |
| Dirección | 15% | Si va en el sentido correcto |
| Orden | 15% | Si es el trazo que toca en ese momento |

Los trazos que faltan o sobran cuentan como 0.

## Repaso espaciado

La página **Repaso** arma la sesión del día con [FSRS](https://github.com/open-spaced-repetition/ts-fsrs):
primero las tarjetas vencidas y después hasta 5 kanji nuevos. Cada kanji tiene tres tarjetas:

- **Significado**: ves el kanji y recuerdas qué significa.
- **Lectura**: ves el kanji y recuerdas sus lecturas y ejemplos.
- **Trazo**: ves el significado y dibujas el kanji. El porcentaje decide la calificación
  (90% o más es fácil, 75% bien, 60% difícil y menos de 60% otra vez).

Por ahora el progreso se guarda en el navegador (`LocalProgressStore`), así que cada
dispositivo tiene el suyo. Para sincronizarlo con la API basta con otra implementación de
`ProgressStore` registrada en `apps/web/src/app/app.config.ts`.

## Versión web en GitHub Pages

La carpeta `docs/` contiene la versión estática que publica GitHub Pages en
https://alejandroarelis.github.io/Nihon-Go/. Esa versión no usa el backend: lee los
datos de los kanji directamente de `packages/shared`.

Para actualizarla, compila y haz commit de `docs/`:

```bash
npm run build:pages
```

## Pruebas

```bash
npm test
npm run test:e2e -w api
```

## Créditos de datos

Los datos de trazos provendrán de [KanjiVG](https://kanjivg.tagaini.net/) (CC BY-SA 3.0) y las lecturas y ejemplos de los diccionarios de [EDRDG](https://www.edrdg.org/) (KANJIDIC2 y JMdict, CC BY-SA 4.0).
