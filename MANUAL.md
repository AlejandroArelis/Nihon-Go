# Manual de Nihon Go

Nihon Go es una aplicación web para aprender los **79 kanji del JLPT N5**: qué significan,
cómo se leen (on'yomi y kun'yomi), cómo se usan en palabras reales y cómo se escriben trazo
por trazo. El repaso espaciado (FSRS) decide qué estudiar cada día.

- **Versión en línea:** https://alejandroarelis.github.io/Nihon-Go/
- Funciona en computadora, tableta y teléfono. En pantalla táctil puedes dibujar con el dedo
  o con un lápiz; en computadora, con el mouse.

---

## Parte 1. Cómo se usa

### 1. Inicio: lista de kanji y repaso de hoy

La página principal tiene dos partes:

**Repaso de hoy.** Una tarjeta arriba muestra cuántas tarjetas tienes pendientes y cuántos
kanji nuevos toca aprender hoy, por ejemplo `12 pendientes · 5 kanji nuevos`. El botón
**Empezar repaso** abre la sesión. Si no hay nada, verás «¡Al día! Vuelve más tarde.» y el
botón aparece desactivado.

Debajo hay una barra de avance: `X de 79 kanji estudiados` y cuántos tienes **dominados**
(ver [¿Cuándo un kanji está dominado?](#cuándo-un-kanji-está-dominado)).

**Kanji.** La cuadrícula con los 79 kanji y su significado principal. Los que ya estudiaste
llevan un **punto rojo** en la esquina. Toca cualquiera para abrir su ficha.

En la barra superior, **Repaso** te lleva directo a la sesión del día y el logo
**日本 Nihon Go** te regresa al inicio.

### 2. Ficha del kanji

Al abrir un kanji ves:

| Sección | Qué muestra |
| --- | --- |
| Kanji grande | El carácter, sus significados en español, número de trazos y nivel (JLPT N5) |
| Lecturas | Cada lectura marcada como **On'yomi** (lectura china) o **Kun'yomi** (lectura japonesa), en kana y romaji |
| Orden de trazos | Cuadros numerados que muestran cómo se construye el kanji trazo por trazo |
| Ejemplos | Palabras que usan el kanji |
| ✎ Practicar trazos | Botón que abre el lienzo de práctica |

**Cómo leer un ejemplo.** Cada ejemplo trae cuatro líneas:

```
食べる          kun'yomi
たべる          ← la parte del kanji (た) va en rojo
taberu          ← la misma parte (ta) en rojo
comer
```

1. La palabra en japonés.
2. La lectura en hiragana, con **en color** la parte que corresponde a este kanji.
3. El romaji, con la misma parte resaltada.
4. El significado en español.

La etiqueta de la esquina dice si en esa palabra el kanji se lee con **on'yomi** o
**kun'yomi**. Así aprendes las lecturas por contexto en lugar de memorizarlas sueltas.

### 3. Practicar trazos

Desde la ficha, **✎ Practicar trazos** abre el lienzo. Arriba ves el contador
`trazos dibujados / trazos del kanji`.

Controles:

| Botón | Qué hace |
| --- | --- |
| **Deshacer** | Borra el último trazo |
| **Borrar** | Limpia todo el lienzo |
| **Animación** | Muestra la animación del orden de trazos (con **↻ Repetir animación**). Desde ahí, **Dibujar** te regresa al lienzo |
| **Mostrar guía** | Casilla que dibuja el kanji en gris tenue debajo para calcar |
| **Terminar** | Califica el kanji completo |

Dibuja cada trazo **en orden y en el sentido correcto** (normalmente de arriba hacia abajo y
de izquierda a derecha). La calificación se da **al terminar el kanji**, no trazo por trazo.

#### Cómo se calcula el porcentaje

Cada trazo que dibujas se compara con el trazo correspondiente de KanjiVG según cuatro
criterios:

| Criterio | Peso | Qué mide |
| --- | --- | --- |
| Forma | 50% | Qué tanto se parece la silueta, sin importar tamaño ni posición |
| Posición | 20% | Si empieza y termina donde debe dentro del cuadro |
| Dirección | 15% | Si va en el sentido correcto |
| Orden | 15% | Si es el trazo que toca en ese momento |

El porcentaje del kanji es el promedio de sus trazos. **Los trazos que faltan o sobran
cuentan como 0%**, así que dibujar de más o de menos baja mucho la nota.

#### Cómo leer el resultado

- Tu dibujo aparece sobre el kanji de referencia, con cada trazo coloreado:
  **verde** (80% o más), **amarillo** (60–79%) o **rojo** (menos de 60%).
- Un porcentaje grande con un comentario:
  - 90% o más: «¡Excelente!»
  - 75–89%: «Muy bien»
  - 60–74%: «Vas bien, revisa los trazos en amarillo o rojo»
  - Menos de 60%: «Mira la animación y vuelve a intentarlo»
  - Si el número de trazos no coincide, te lo dice: «Dibujaste 4 trazos y este kanji tiene 5».
- Una lista **Trazo 1, Trazo 2…** con la nota de cada uno y una pista: `orden incorrecto`,
  `sentido contrario`, `fuera de lugar`, `forma distinta`, `Casi` o `Bien`. Los que no
  dibujaste dicen `falta · 0%` y los sobrantes `Trazo extra · 0%`.

Al final puedes **Intentar de nuevo**, **Ver animación** o pasar al **Siguiente kanji →**.

La práctica libre **no cambia tu progreso de repaso**; sirve para ensayar cuantas veces
quieras.

### 4. Repaso espaciado

La página **Repaso** arma la sesión del día con el algoritmo
[FSRS](https://github.com/open-spaced-repetition/ts-fsrs) (el mismo tipo de sistema que usa
Anki). El orden es:

1. Primero, las tarjetas **vencidas** (las más atrasadas antes).
2. Después, hasta **5 kanji nuevos por día**, en el orden de la lista. Llevan la etiqueta
   **nuevo**.

Cada kanji tiene **tres tarjetas independientes**, porque recordar el significado, la lectura
y la escritura son habilidades distintas:

| Tarjeta | Qué ves | Qué tienes que recordar |
| --- | --- | --- |
| **Significado** | El kanji | Qué significa («¿Qué significa?») |
| **Lectura** | El kanji | Sus lecturas («¿Cómo se lee?»); al revelar ves on/kun y hasta 3 ejemplos |
| **Trazo** | El significado y las lecturas | Dibujar el kanji de memoria |

Arriba ves el tipo de tarjeta, el avance `hechas / total` y una barra de progreso.

#### Tarjetas de significado y lectura

1. Piensa la respuesta.
2. Toca **Mostrar respuesta**.
3. Califícate con honestidad:

| Botón | Cuándo usarlo |
| --- | --- |
| **Otra vez** | No lo recordaste |
| **Difícil** | Lo recordaste con mucho esfuerzo |
| **Bien** | Lo recordaste sin problema |
| **Fácil** | Lo sabías de inmediato |

#### Tarjetas de trazo

Dibuja el kanji y toca **Terminar**. La app lo califica con el mismo sistema de la práctica
y **el porcentaje elige el botón por ti**:

| Porcentaje | Calificación |
| --- | --- |
| 90% o más | Fácil |
| 75–89% | Bien |
| 60–74% | Difícil |
| Menos de 60% | Otra vez |

- En los kanji **nuevos** la guía aparece sola, para que aprendas a escribirlo.
- En repasos puedes tocar **Ver guía** si te atoras, pero entonces la tarjeta cuenta como
  **Otra vez**.
- Toca **Continuar** para pasar a la siguiente.

#### ¿Qué pasa después de calificar?

FSRS calcula cuándo volver a mostrarte la tarjeta: mañana, en unos días o en semanas,
según qué tan bien la recuerdas. Si una tarjeta debe volver **en menos de 15 minutos**
(por ejemplo, después de «Otra vez»), se vuelve a poner al final de la sesión de hoy.

Al terminar verás «¡Terminaste el repaso de hoy!» con el número de tarjetas repasadas.

#### ¿Cuándo un kanji está dominado?

Cuando sus **tres tarjetas** están en fase de repaso y FSRS estima que las recordarás por
**21 días o más**.

### 5. Dónde se guarda tu progreso

Por ahora el progreso se guarda **en el navegador** (localStorage, clave
`nihon-go.progress.v1`). Esto significa:

- Cada dispositivo y cada navegador tiene su propio progreso; no se sincronizan.
- Si borras los datos del sitio o usas una ventana privada, el progreso se pierde.
- No hace falta cuenta ni conexión al servidor.

Más adelante se desplegará la API para tener cuentas y sincronizar entre dispositivos.

### 6. La versión de GitHub Pages

https://alejandroarelis.github.io/Nihon-Go/ es una versión **estática** de la app: no usa el
backend y lee los datos de los kanji incluidos en el propio sitio. Tiene todas las funciones
(ficha, práctica y repaso), con el progreso guardado en el navegador.

---

## Parte 2. Referencia técnica

### Estructura del monorepo

```
apps/web          Angular 22 + Tailwind CSS 4 (la interfaz)
apps/api          NestJS + Prisma 7 + SQLite (API: /api/kanji, /api/kanji/:c, /api/health)
packages/shared   Tipos, datos de los kanji y lógica compartida:
                    src/data/n5.ts        datos generados de los 79 kanji
                    src/stroke-score.ts   calificación de trazos
                    src/review.ts         repaso espaciado (FSRS)
data/n5/kanji-es.json   fuente editable: significados, lecturas y ejemplos en español
data/scripts/build-n5.mjs   genera packages/shared/src/data/n5.ts
docs/             versión compilada para GitHub Pages (no editar a mano)
```

Rutas de la web: `/` (lista), `/kanji/:c` (ficha), `/kanji/:c/practicar` (práctica) y
`/repaso`.

### Correr localmente (Windows)

Requisito: **Node.js 22.22.3 o superior**. Casi todos los comandos funcionan en PowerShell,
CMD o Git Bash; `npm run build:pages` necesita **Git Bash** (ver más abajo).

```powershell
git pull
npm install
npm run build -w @nihon-go/shared   # compila el paquete compartido
npm run db:setup                    # prisma generate + migrate + seed (crea la base SQLite)
npm run dev:api                     # http://localhost:3000/api
npm run dev:web                     # http://localhost:4200 (en otra terminal)
```

`npm run dev:web` redirige `/api` al backend (`apps/web/proxy.conf.json`), así que corre las
dos terminales a la vez.

Variables opcionales en `apps/api/.env` (copia `apps/api/.env.example`):

| Variable | Valor por defecto | Para qué |
| --- | --- | --- |
| `DATABASE_URL` | `file:./prisma/dev.db` | Archivo SQLite (relativo a `apps/api`) |
| `PORT` | `3000` | Puerto de la API |
| `WEB_ORIGIN` | `http://localhost:4200` | Origen permitido por CORS |

### Prisma 7: `prisma generate` explícito

En Prisma 7, `prisma migrate` **ya no genera el cliente**. Si cambias
`apps/api/prisma/schema.prisma`, corre los dos pasos:

```powershell
npm run db:generate -w api   # prisma generate
npm run db:migrate -w api    # prisma migrate dev
```

`npm run db:setup` ya hace ambos y además carga los datos (`db:seed`). La conexión a SQLite
usa el adaptador `better-sqlite3`.

### Editar los datos de los kanji: `npm run data:n5`

Los significados, lecturas y ejemplos se editan en `data/n5/kanji-es.json`. En los ejemplos,
cada kanji va entre corchetes con su lectura en esa palabra:

```
[食:た]べる      → 食べる / たべる
[学:がっ][校:こう] → 学校 / がっこう
```

Después de editar, regenera los datos:

```powershell
npm run data:n5
```

El script descarga los trazos de KanjiVG (la primera vez), valida las lecturas contra
KANJIDIC2, calcula el romaji, detecta si cada ejemplo usa on'yomi o kun'yomi y escribe
`packages/shared/src/data/n5.ts`. Haz commit de ambos archivos.

### Actualizar GitHub Pages: `npm run build:pages`

GitHub Pages publica la carpeta `docs/` de la rama `main`. Cada cambio que afecte la web
debe recompilarla:

```bash
npm run build:pages
git add docs
```

El comando compila `packages/shared`, construye la web con la configuración `pages` (sin
backend) y crea `docs/404.html` y `docs/.nojekyll` para que funcionen las rutas internas.

> **En Windows:** este script usa `cp` y `touch`, que no existen en PowerShell ni CMD.
> Córrelo desde **Git Bash** (viene con Git para Windows).

### Pruebas

```powershell
npm test                  # shared + api + web
npm run test:e2e -w api   # pruebas de punta a punta de la API
```

### Créditos de datos

- Trazos: [KanjiVG](https://kanjivg.tagaini.net/) (CC BY-SA 3.0).
- Lecturas: [KANJIDIC2](https://www.edrdg.org/wiki/index.php/KANJIDIC_Project) (EDRDG, CC BY-SA 4.0).
- Significados y ejemplos en español: escritos para Nihon Go, en revisión.
