# Nihon Go

Aplicación para aprender los kanji del JLPT N5: significados, lecturas (on'yomi y kun'yomi), ejemplos y orden de trazos dibujados en un lienzo.

## Estructura

```
apps/web         Angular + Tailwind CSS
apps/api         NestJS + Prisma + Azure SQL (SQL Server)
packages/shared  Tipos y lógica compartida entre web y api
infra            Documentación y scripts de la infraestructura en Azure
```

**En línea (desarrollo):** https://gray-pond-06a738e1e.3.azurestaticapps.net — crea una cuenta
para guardar tu progreso. Cada push a `main` se despliega solo; ver [`infra/README.md`](infra/README.md).

## Requisitos

- Node.js 22.22.3 o superior

## Primeros pasos

La API usa SQL Server. En desarrollo puedes apuntar a la base de Azure (tu IP debe estar en el
firewall, ver `infra/README.md`) o a un SQL Server local en Docker.

```bash
npm install
npm run build -w @nihon-go/shared
cp apps/api/.env.example apps/api/.env   # y llena DATABASE_URL y JWT_SECRET
npm run db:setup          # prisma generate + migrate deploy + seed de los kanji
npm run dev:api           # http://localhost:3000/api
npm run dev:web           # http://localhost:4200 (redirige /api al backend)
```

Variables en `apps/api/.env` (ver `.env.example`): `DATABASE_URL`, `JWT_SECRET`, `PORT`, `WEB_ORIGIN`,
`SPEECH_KEY`, `SPEECH_REGION`, `TURNSTILE_SECRET` (opcional; vacía = sin CAPTCHA) y
`ACS_CONNECTION_STRING` / `MAIL_FROM` (opcionales; sin ellas, el enlace para restablecer la
contraseña se escribe en la consola de la API).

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

## Hiragana y katakana

El inicio (`/`) ofrece **Kana** y **JLPT N5** (`/n5`), cada uno con su % estudiado y dominado.
La sección **Kana** (`/kana`) enseña los 104 hiragana y 104 katakana: 46 básicos, 25 con
dakuten/handakuten y 33 combinaciones (きゃ, しゅ…). Hiragana y katakana se estudian por
separado (`/kana/hiragana`, `/kana/katakana`), cada uno con su repaso diario (10 kana nuevos
por día, por filas) y su Refuerzo, con las mismas dificultades Fácil/Difícil. Al entrar a
JLPT N5 sin haber estudiado todos los kana aparece un aviso; «No volver a mostrar» se guarda en
la cuenta (`User.hideKanaWarning`, `PATCH /api/auth/preferences`).

Tarjetas de cada kana: **lectura** (kana → romaji; cuando ya conoces los kana de una palabra
de ejemplo, a veces se pregunta la palabra), **sonido** (🔊 o romaji → elegir el kana; en
Difícil solo audio) y **trazo** (las combinaciones no tienen trazo propio). Las opciones
incorrectas salen de kana parecidos (シ/ツ, ぬ/め, ね/れ/わ…).

Los kana y sus trazos se generan con `npm run data:kana` (`data/scripts/build-kana.mjs`, trazos
de KanjiVG) a partir de `data/kana/palabras-es.json` (palabras de ejemplo con su significado,
para revisar y ampliar). Se importan desde `@nihon-go/shared/kana-data` para que solo los
carguen las páginas de kana. En la base de datos los kana viven en la tabla `Kanji` con
`script = hiragana | katakana`, así comparten el sistema de tarjetas y progreso.

## Gramática N5

`/n5/gramatica` tiene 18 puntos de gramática del N5 con explicación, 8 ejemplos con furigana y
audio. Los ejercicios se generan de los ejemplos, donde cada pieza de gramática va marcada
(`[図書館:としょかん]{で}[本:ほん]{を}[読:よ]み{ます}`): completar, elegir la oración correcta entre
otras casi iguales, escuchar (dictado en Difícil), armar en japonés con fichas de sobra,
transformar (negativo, pasado, 〜たい, pregunta) y pronunciar. Al responder se explica para qué
sirve la pieza correcta y la elegida por error (`GRAMMAR_PIECE_INFO`). Solo se preguntan piezas de
puntos ya estudiados (`pieces` de cada punto) y cada ejercicio tiene un botón **Palabras** con el
vocabulario de la oración (`data/grammar/vocab-es.json`) y enlaces a la gramática de otros puntos. Cada punto tiene dos tarjetas,
`grammar` (comprensión) y `grammar-use` (producción), con su repaso diario
(`/n5/gramatica/repaso`, 2 puntos nuevos por día) y su Refuerzo (`/n5/gramatica/refuerzo`). El
contenido está en `data/grammar/n5-es.json` y se genera con `npm run data:grammar`
(`data/scripts/build-grammar.mjs` → `@nihon-go/shared/grammar-data`). En la base, cada punto
vive en la tabla `Kanji` con `script = grammar` y `character = g:<id>`.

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

## Repaso espaciado y quizzes

La página **Repaso** arma la sesión del día con [FSRS](https://github.com/open-spaced-repetition/ts-fsrs):
primero las tarjetas vencidas y después hasta 5 kanji nuevos (que se presentan antes de
preguntarlos). Cada kanji tiene tres tarjetas:

- **Significado**: quiz sobre una palabra de ejemplo (qué significa) o inverso (qué kanji falta).
- **Lectura**: quiz sobre cómo se lee el kanji en una palabra de ejemplo (一つ → ひと / いち / いつ).
- **Trazo**: ves el significado y dibujas el kanji. El porcentaje decide la calificación
  (90% o más es fácil, 75% bien, 60% difícil y menos de 60% otra vez).

Los quizzes se califican solos: acertar = Bien, fallar = Otra vez. Hay dos dificultades:
**Fácil** (opciones y guía de trazos) y **Difícil** (se teclea la respuesta en romaji, kana o
español, y sin guía). **Refuerzo** (`/refuerzo`) pregunta al azar sobre los kanji aprendidos;
un fallo devuelve la tarjeta al repaso de hoy y la pregunta se repite al final. El botón 🔊
pronuncia las palabras con la voz del navegador (Web Speech API).

La lógica de los quizzes está en `packages/shared/src/quiz.ts` (preguntas, opciones y revisión
de respuestas tecleadas) y `kana.ts` (romaji → hiragana).

El progreso se guarda en la cuenta del usuario (Azure SQL) y se sincroniza entre dispositivos
(`ApiProgressStore`). Cada calificación se aplica al instante y se envía en segundo plano; sin
conexión queda en una cola del navegador y se reintenta. El progreso que la versión anterior
guardaba solo en el navegador se sube a la cuenta la primera vez que inicias sesión.

## Cuentas

Registro e inicio de sesión con correo y contraseña (`/registro`, `/entrar`). La API guarda la
contraseña con scrypt y devuelve un JWT válido por 7 días, que la web renueva al abrirse.
Cerrar sesión en todos los dispositivos incrementa `User.tokenVersion` e invalida los tokens
anteriores. Crear cuenta y entrar piden el CAPTCHA de Cloudflare Turnstile cuando está
configurado (`turnstileSiteKey` en la web y `TURNSTILE_SECRET` en la API). Quien olvida su
contraseña recibe un enlace por correo (`/recuperar` → `/restablecer`). En `/cuenta` se puede
cambiar la contraseña, borrar el progreso (por sección o todo) y borrar la cuenta.

| Ruta | Qué hace |
| --- | --- |
| `POST /api/auth/register` | Crea la cuenta `{ email, name, password, captcha? }` |
| `POST /api/auth/login` | `{ email, password, captcha? }`; devuelve `{ token, user }` |
| `GET /api/kanji/quiz-data` | Lecturas y ejemplos de todos los kanji (sin trazos), para las opciones de los quizzes |
| `GET /api/auth/me` | Usuario de la sesión |
| `POST /api/auth/refresh` | Token nuevo con 7 días más |
| `POST /api/auth/logout-all` | Cierra la sesión en todos los dispositivos |
| `POST /api/auth/forgot-password` | Manda el enlace para restablecer `{ email, captcha? }`; responde 204 aunque no haya cuenta |
| `POST /api/auth/reset-password` | Contraseña nueva con el token del correo `{ token, password }`; devuelve `{ token, user }` |
| `POST /api/auth/change-password` | `{ currentPassword, newPassword }`; devuelve un token nuevo y cierra las demás sesiones |
| `DELETE /api/auth/account` | Borra la cuenta y su progreso `{ password }` |
| `GET /api/speech/token` | Token temporal (10 min) de Azure AI Speech para evaluar la pronunciación |
| `PATCH /api/auth/preferences` | Cambia preferencias, p. ej. `{ hideKanaWarning: true }` |
| `GET /api/progress` | Tarjetas del usuario |
| `POST /api/progress/reviews` | Guarda una calificación `{ card, log }` |
| `POST /api/progress/import` | Une progreso del navegador `{ cards, logs }` (gana el repaso más reciente) |
| `DELETE /api/progress?scope=` | Borra el progreso: `kana`, `kanji`, `grammar` o `all` (por defecto) |
| `POST /api/client-errors` | La web reporta un error del navegador `{ source, code, page? }`; solo va a los logs |

### Seguridad y límites

- **Límite por IP**: 50 peticiones por minuto en general y límites más estrictos por ruta
  (login 5/min, registro 5/hora, repasos 40/min…). Al pasarse, la API responde `429` y la web
  reenvía los repasos más tarde sin perderlos.
- **Cuota diaria**: hasta 3000 repasos por cuenta y día.
- **CAPTCHA** (Cloudflare Turnstile) en crear cuenta y entrar. Si falla, la web explica al
  usuario qué pasa y avisa a la API para que quede en los logs.
- **Cachés en memoria** de sesiones (60 s) y kanji, para no despertar la base de datos (Azure SQL
  serverless) con cada petición.

Detalle, tabla completa de límites y cómo configurar el CAPTCHA: [`infra/README.md`](infra/README.md#seguridad).

## Pruebas

```bash
npm test
npm run test:e2e -w api   # usa la base de DATABASE_URL; crea y borra un usuario temporal
```

## Créditos de datos

Los datos de trazos provendrán de [KanjiVG](https://kanjivg.tagaini.net/) (CC BY-SA 3.0) y las lecturas y ejemplos de los diccionarios de [EDRDG](https://www.edrdg.org/) (KANJIDIC2 y JMdict, CC BY-SA 4.0).
