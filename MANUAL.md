# Manual de Nihon Go

Nihon Go es una aplicación web para aprender los **79 kanji del JLPT N5**: qué significan,
cómo se leen (on'yomi y kun'yomi), cómo se usan en palabras reales y cómo se escriben trazo
por trazo. El repaso espaciado (FSRS) decide qué estudiar cada día.

- **Versión en línea (desarrollo):** https://gray-pond-06a738e1e.3.azurestaticapps.net
- Necesitas una cuenta (correo y contraseña) para usarla; tu progreso queda guardado en ella.
- Funciona en computadora, tableta y teléfono. En pantalla táctil puedes dibujar con el dedo
  o con un lápiz; en computadora, con el mouse.

---

## Parte 1. Cómo se usa

### Términos

| Término | Qué es |
| --- | --- |
| **Kana** | Los dos silabarios del japonés: cada carácter es un sonido (か = ka). |
| **Hiragana** | Kana para palabras japonesas y partes gramaticales: あ, か, さ… |
| **Katakana** | Kana para palabras extranjeras y nombres: ア, カ, サ… |
| **Romaji** | El japonés escrito con letras latinas: か = *ka*, し = *shi*, すし = *sushi*. La app lo usa para indicar cómo suena cada kana; la meta es leer kana sin necesitarlo. |
| **Dakuten / handakuten** | Marcas que cambian el sonido: か → が (ka → ga), は → ぱ (ha → pa). |
| **Kanji** | Caracteres de origen chino que representan ideas y palabras: 食 (comer). |
| **On'yomi / kun'yomi** | Lectura de origen chino / lectura japonesa de un kanji. |

### Antes de empezar: crear cuenta y entrar

Al abrir la app sin sesión verás **Entrar**. Si no tienes cuenta, toca **Crear una** y llena
nombre, correo y una contraseña de al menos 8 caracteres.

Abajo del formulario aparece una **verificación de seguridad** de Cloudflare («No soy un robot»).
Casi siempre se resuelve sola en uno o dos segundos y el botón se activa; a veces pide marcar
una casilla. Si falla, verás un aviso que explica la causa (por ejemplo, una VPN o un bloqueador
de anuncios, la conexión, o un problema de nuestro lado) con un código y, cuando sirve, un botón
**Reintentar**. Si el aviso dice que es un problema nuestro, ya quedó registrado: intenta más
tarde. La sesión dura 7 días en ese
navegador y se renueva cada vez que abres la app, así que solo vence si pasas una semana sin
usarla.

**¿Olvidaste tu contraseña?** En **Entrar**, toca **¿La olvidaste?**, escribe tu correo y te
llega un enlace (revisa spam si no aparece en un par de minutos). Sirve una vez y vence en 30
minutos. Puedes abrirlo en cualquier navegador o dispositivo: eliges la contraseña nueva, entras
ahí mismo y se cierra la sesión en tus otros dispositivos.

En **Cuenta** (tu nombre en la barra superior; en el teléfono, **Cuenta**) tienes:

- **Salir**.
- **Seguridad:** **Cambiar contraseña** (pide la actual; sigues dentro en ese dispositivo y en
  los demás se cierra la sesión) y **Cerrar sesión en todos los dispositivos**, útil si entraste
  en un equipo ajeno.
- **Zona de riesgo**, al final:
  - **Borrar progreso:** eliges Kana, Kanji, Gramática o Todo y confirmas con un segundo toque.
    Lo borrado vuelve a empezar como nuevo en todos tus dispositivos; tu cuenta sigue.
  - **Borrar cuenta:** pide tu contraseña y borra la cuenta y todo su progreso. No se puede
    deshacer.

En los campos de contraseña, **Ver** muestra lo que escribiste.

### 1. Inicio: ¿qué quieres estudiar?

La página principal ofrece dos caminos, cada uno con dos barras de avance: **Estudiado** (% que
ya viste al menos una vez) y **Dominado** (% que recuerdas a largo plazo, ver
[¿Cuándo un kanji está dominado?](#cuándo-un-kanji-está-dominado)).

| Opción | Qué es |
| --- | --- |
| **Kana** | Hiragana y katakana, los silabarios del japonés. Empieza aquí si partes de cero. Ver [4.4](#44-hiragana-y-katakana). |
| **JLPT N5** | Los 79 kanji del primer nivel del examen de japonés. |

En la barra superior, **Kana** y **JLPT N5** llevan a cada sección, tu nombre (o **Cuenta** en el
teléfono) abre tu cuenta, **Salir** cierra la sesión y el logo **日本 Nihon Go** regresa al inicio.

> **Aviso de kana.** Al entrar a JLPT N5 sin haber estudiado todos los kana, aparece un aviso:
> los kanji se leen y se preguntan con hiragana y katakana, así que conviene aprenderlos antes.
> Puedes ir a Kana o continuar. Si marcas **No volver a mostrar este aviso**, se guarda en tu
> cuenta y no vuelve a salir en ningún dispositivo. Si no lo marcas, sale una vez cada vez que
> abres la app.

> **Versión nueva.** Si se publica una versión nueva mientras tienes la app abierta, arriba
> aparece «Hay una versión nueva de Nihon Go» con el botón **Recargar**.

### 1.1 JLPT N5: lista de kanji y repaso de hoy

**Repaso de hoy.** Una tarjeta arriba muestra cuántas tarjetas tienes pendientes y cuántos
kanji nuevos toca aprender hoy, por ejemplo `12 pendientes · 5 kanji nuevos`. El botón
**Empezar repaso** abre la sesión. Si ya estudiaste algunos, el botón dice **Continuar desde 四**
(el siguiente kanji nuevo): los nuevos siempre siguen el orden de la lista desde donde te
quedaste. Si no hay nada, verás «¡Al día! Vuelve más tarde.» y el botón aparece desactivado.

**Estudiar desde aquí.** En la ficha de un kanji que aún no estudias, este botón empieza el
repaso con ese kanji como el siguiente nuevo (salta los anteriores sin estudiar). Estos
kanji no cuentan contra el límite de nuevos del día.

Debajo están las barras de avance **Estudiado** y **Dominado** de los 79 kanji.

**Kanji.** La cuadrícula con los 79 kanji y su significado principal. Los que ya estudiaste
llevan un **check verde** en la esquina. Toca cualquiera para abrir su ficha.

> Mientras carga verás «Cargando…» arriba. La primera vez que abres la app en un rato puede tardar **de 10 a 60 segundos** en cargar:
> el servidor y la base de datos de desarrollo se apagan solos cuando nadie los usa. Si sale
> «La base de datos no está disponible…», espera un minuto e intenta de nuevo. Si sigue igual
> todo el día, se agotó el límite gratuito del mes y la app vuelve el día 1.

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

| Tarjeta | Cómo se pregunta |
| --- | --- |
| **Significado** | Quiz con una palabra de ejemplo: qué significa, o al revés, qué kanji le falta |
| **Lectura** | Quiz con una palabra de ejemplo: cómo se lee el kanji marcado en esa palabra |
| **Trazo** | Ves el significado y las lecturas, y dibujas el kanji de memoria |

Antes de empezar eliges la **dificultad** (ver abajo). Arriba ves el tipo de tarjeta, si es
**nuevo**, la dificultad, el avance `hechas / total` y una barra de progreso.

#### Kanji nuevos

La primera vez que aparece un kanji, la app te lo **presenta**: significados, lecturas
on/kun y todos sus ejemplos, cada uno con 🔊 para escucharlo. Toca **Entendido, pregúntame**
y empieza el quiz.

#### Quizzes de significado y lectura

Cada pregunta usa una **palabra de ejemplo** al azar del kanji, así aprendes la lectura que
corresponde a cada palabra y no solo la lista de lecturas:

| Quiz | Qué ves | Qué respondes |
| --- | --- | --- |
| **Lectura** | La palabra con el kanji resaltado en un recuadro de color, p. ej. **三**つ | Cómo se lee el kanji en esa palabra: ひと, いち, いつ… |
| **Significado** | La palabra y su lectura en kana | Qué significa en español |
| **Elige el kanji** (inverso) | La palabra con un recuadro punteado «?» en lugar del kanji, su lectura y su significado: ?つ · ひとつ · uno | Qué kanji va en el hueco |

Las opciones incorrectas de lectura salen primero de **las otras lecturas del mismo kanji**,
que es lo que de verdad confunde.

La app **califica sola**: acertar cuenta como **Bien** y fallar como **Otra vez**. Después de
responder ves la palabra completa con la parte del kanji resaltada, el romaji, el significado y
el botón 🔊. Toca **Continuar** (o Enter) para seguir.

#### Dificultad: Fácil o Difícil

Se elige al empezar el Repaso o el Refuerzo y se recuerda en ese dispositivo.

| | Fácil | Difícil |
| --- | --- | --- |
| Lectura | Eliges entre 4 opciones | **Escribes** la lectura en kana con teclado japonés (`ひと`); el romaji no se acepta |
| Significado | Eliges entre 4 opciones | **Tecleas** el significado en español |
| Elige el kanji | 4 opciones | 8 opciones |
| Trazo | Puedes tocar **Ver guía** (cuenta como fallo) | **Sin guía** |

**Teclado japonés.** El modo difícil se responde en hiragana y katakana, así que al elegirlo
la app pide activar el teclado japonés y escribir **あいう** como prueba; hasta entonces no se
puede empezar. Trae instrucciones para Windows, Mac, Android e iPhone. Se recuerda en ese
dispositivo (puedes repetir la prueba con «Volver a probar»). Trucos con teclado romaji:

| Para escribir | Teclea |
| --- | --- |
| っ pequeña | La consonante doble: `tte` → って, `yottsu` → よっつ. Sola: `ltu` o `xtu` |
| ゃ ゅ ょ pequeñas | `kya` → きゃ, o solas con `lya`, `xyu`… |
| ん | `nn` |
| ー (katakana) | La tecla `-` |
| Katakana | Windows: `F7` antes de Enter. Mac: `Ctrl`+`K` |

En el modo difícil, el significado no tiene que ser idéntico: se ignoran mayúsculas,
acentos, artículos («un año» = «año») y lo que va entre paréntesis, y se tolera un error de
dedo. Si la app marca mal una respuesta que sí era correcta (por ejemplo, un sinónimo), toca
**Mi respuesta era correcta**.

#### Tarjetas de trazo

Dibuja el kanji y toca **Terminar**. La app lo califica con el mismo sistema de la práctica
y **el porcentaje elige el botón por ti**:

| Porcentaje | Calificación |
| --- | --- |
| 90% o más | Fácil |
| 75–89% | Bien |
| 60–74% | Difícil |
| Menos de 60% | Otra vez |

- En modo **Fácil**, en los kanji y kana **nuevos** la guía aparece sola para que aprendas a escribirlos. En modo **Difícil** nunca hay guía, ni siquiera en los nuevos.
- **Deshacer** quita el último trazo y **Borrar** limpia todo el lienzo.
- En repasos, en modo **Fácil** puedes tocar **Ver guía** si te atoras, pero entonces la
  tarjeta cuenta como **Otra vez**. En modo **Difícil** no hay guía.
- Toca **Continuar** para pasar a la siguiente.

#### ¿Qué pasa después de calificar?

FSRS calcula cuándo volver a mostrarte la tarjeta: mañana, en unos días o en semanas,
según qué tan bien la recuerdas. Si una tarjeta debe volver **en menos de 15 minutos**
(por ejemplo, después de «Otra vez»), se vuelve a poner al final de la sesión de hoy.

Al terminar verás «¡Terminaste el repaso de hoy!» con el número de tarjetas repasadas y
cuántas acertaste a la primera.

### 4.1 Refuerzo

**Refuerzo** (junto a «Empezar repaso» en JLPT N5) te pregunta **al azar** sobre
los kanji que ya aprendiste, les toque repaso o no. Sirve para comprobar que de verdad los
sabes.

1. Elige cuántas preguntas (10, 20 o 30) y la dificultad, y toca **Empezar**.
2. Las preguntas mezclan lectura, significado, elige el kanji y trazo (este último solo si
   ya estudiaste el trazo de ese kanji).
3. **Si aciertas**, no cambia nada en tu repaso.
4. **Si fallas**, esa tarjeta **vuelve al repaso de hoy** (cuenta como «Otra vez») y la
   pregunta **se repite al final** de la ronda, marcada «otra vez», hasta que la aciertes.
5. Al final ves cuántas acertaste a la primera y qué kanji volvieron al repaso.

### 4.2 Pronunciar (🎤)

El botón **🎤 Pronunciar** te deja decir en voz alta una palabra o un kana y te da un puntaje
de 0 a 100 (con Azure AI Speech). Está en cada ejemplo de la ficha de un kanji, en la ficha de
cada kana y sus palabras, y como pregunta **Pronunciación** en los Refuerzos.

1. Toca **Pronunciar**. La primera vez, el navegador pide permiso para usar el micrófono.
2. Cuando diga «Escuchando… habla ahora», di la palabra. Al callarte, la app la evalúa.
3. Ves el puntaje (verde con 70 % o más) y, en la ficha, el detalle: exactitud, fluidez y
   completitud. En el Refuerzo cuenta como correcta con **70 % o más**; si no puedes hablar en
   ese momento, toca «No puedo hablar ahora (saltar)».

La app compara lo que dices con la **lectura en kana** de la palabra, así que evalúa la lectura
correcta aunque el kanji tenga varias (一日 → ついたち o いちにち). No califica la entonación.
Funciona en navegadores con micrófono (Chrome, Edge, Safari, Firefox) y necesita conexión.

### 4.3 Escuchar la pronunciación

El botón 🔊 reproduce la palabra en japonés. Está en la ficha de cada kanji y de cada kana, en
la presentación de lo nuevo, en el dictado y después de responder cada quiz. Mientras suena, el
icono se anima.

Los audios están **pregrabados** con una voz neural japonesa de Azure, así que suenan igual en
computadora, Android e iPhone, aunque el dispositivo no tenga voces en japonés. En iPhone el
audio solo arranca al tocar el botón (iOS no deja reproducir sonido automáticamente); en el
dictado toca **Escuchar**.

#### ¿Cuándo un kanji está dominado?

Cuando sus **tres tarjetas** están en fase de repaso y FSRS estima que las recordarás por
**21 días o más**.

### 4.4 Hiragana y katakana

En el inicio, o en **Kana** en la barra superior, eliges **Hiragana** o **Katakana**. Cada uno
muestra su avance (estudiado y dominado) y se estudia por separado, con su propio repaso y
refuerzo. Te recomendamos empezar por hiragana, pero puedes estudiar katakana cuando quieras.

- **Tabla:** los básicos (en orden a-i-u-e-o), los de dakuten/handakuten (が, ぱ…) y las
  combinaciones (きゃ, しゅ…). Un **check verde** marca los que ya estudiaste. Toca uno para
  ver su ficha: sonido, orden de trazos, un lienzo para practicar (con guía y animación) y
  palabras de ejemplo.
- **Repaso de hoy:** funciona igual que el repaso de kanji. Cada día entran hasta **10 kana
  nuevos** de ese silabario, fila por fila; el botón dice **Continuar desde お** con el
  siguiente kana que toca. En la ficha de un kana que aún no estudias, **Estudiar desde aquí**
  empieza el repaso con ese kana.
- **Práctica en la ficha:** después de **Terminar** ves el porcentaje y el botón **Intentar
  de nuevo** (limpia el lienzo).
- **Tarjetas de cada kana:**

| Tarjeta | Fácil | Difícil |
| --- | --- | --- |
| **Lectura** | Ves el kana (o una palabra con kana que ya conoces) y eliges su romaji | Igual, con opciones |
| **Sonido / dictado** | Ves el romaji, oyes el sonido y eliges el kana entre 4 | **Dictado**: solo oyes el sonido (un kana o una palabra con kana que ya conoces) y lo **escribes** con teclado japonés en el silabario que toca |
| **Trazo** | Dibujas el kana; puedes ver la guía (cuenta como fallo) | Sin guía |

  Las combinaciones (きゃ…) no tienen trazo propio: se escriben con き y un ゃ pequeño.
- **Refuerzo de kana:** preguntas al azar de los kana que ya aprendiste. Igual que en kanji, un
  fallo devuelve la tarjeta al repaso de hoy y la pregunta se repite al final.

### 4.5 Gramática N5

En **JLPT N5**, la tarjeta **Gramática** (`文法`) abre la lista de puntos de gramática: 18
puntos con 8 ejemplos cada uno (は〜です, じゃありません, か, も, の, これ/それ/あれ, ここ/そこ/あそこ,
を, に/へ, で, と, から/まで, 〜ました, 〜たい, 〜ましょう/〜ませんか, あります/います, 〜が好きです,
ね/よ). Un
**check verde** marca los que ya estudiaste.

- **Ficha de un punto:** el significado, la estructura (`[tema] は [sustantivo] です`), la
  explicación, notas y ejemplos con furigana, botón 🔊 y botón **Pronunciar**. Abajo,
  **Practicar** da ejercicios sueltos de ese punto que no cambian tu repaso. Si aún no lo
  estudias, **Estudiar desde aquí** empieza el repaso con ese punto.
- **Repaso de hoy:** entran hasta **2 puntos nuevos** por día. Cada punto tiene **dos
  tarjetas**: **Comprensión** y **Producción** (como significado y lectura en los kanji). Un
  punto nuevo se presenta primero con su explicación (**Entendido, practícalo**) y luego se
  pregunta con las dos tarjetas; si aciertas, cada una vuelve unos minutos después en la misma
  sesión, así que el primer día se practica unas 4 veces. Cada repaso es **un ejercicio al azar**
  de esa tarjeta: acertar cuenta como **Bien** y fallar como **Otra vez**. A los puntos que ya
  estudiabas antes les llega su tarjeta de Producción como nueva (sin repetir la lección).
- **Los ejercicios se arman solos a partir de los ejemplos:** cualquier partícula, terminación
  o demostrativo de los ejemplos puede preguntarse, pero **solo si ya estudiaste el punto que
  la enseña** (o es el que repasas): con los puntos 1 y 2, solo は, です y じゃありません. Las
  opciones incorrectas también salen de lo que ya viste, y se prefieren los ejemplos que no usan
  gramática posterior. Por eso el punto 1, solo, únicamente tiene «escuchar» y «armar»: todavía
  no hay con qué comparar. Cada punto nuevo suma variedad (en el repaso de で ya te pueden
  preguntar la を o la に de la misma oración).
- **Tipos de ejercicio:**

| Tarjeta | Ejercicio | Fácil | Difícil |
| --- | --- | --- | --- |
| Comprensión | **Completar** | Eliges la pieza que falta entre otras parecidas (に/で/を, ます/ました…) | La **escribes** en kana con teclado japonés |
| Comprensión | **Elegir la oración** | Ves la traducción y eliges la oración japonesa correcta entre otras casi iguales (otra partícula, negativo, pasado, pregunta) | Igual |
| Comprensión | **Escuchar** | Oyes la oración y eliges su traducción | **Dictado**: la escribes con teclado japonés (en kana o kanji) |
| Producción | **Armar en japonés** | Ves la frase en español y tocas las fichas en orden; sobra 1 ficha (una partícula o conjugación incorrecta) | Sobran 2 fichas |
| Producción | **Transformar** | Ves una oración y la instrucción («En negativo», «En pasado», «En pasado negativo», «Con quiero (〜たい)», «Como pregunta») y eliges la oración transformada | **Escribes** la parte que cambia |
| — | **Pronunciar** | Dices la oración en voz alta (solo en Refuerzo y en la ficha; se puede saltar) | Igual |

  Al armar, también vale cambiar de lugar los bloques que terminan en partícula, como en
  japonés real: バスで学校に行きます y 学校にバスで行きます son correctas (el verbo, al final).

- **Por qué es así:** al responder, debajo de la oración se explica para qué sirve la pieza
  correcta (por ejemplo, **に**: destino, hora o lugar donde algo está) y, si te equivocaste,
  también la que elegiste o escribiste, marcada **(tu respuesta)**. En «armar», se explican las
  fichas de sobra que usaste.
- **Palabras:** en cada ejercicio, el botón **Palabras** muestra el vocabulario de la oración
  con furigana y significado (明日 = mañana, 休み = descanso, día libre); no cuenta como error.
  En «escuchar» aparece después de responder. Si la oración usa gramática de un punto que aún no
  estudias, se lista en **Gramática de otros puntos** con un enlace a ese punto (**Ver «AのB»**).
  La explicación al responder también enlaza al punto de cada pieza. La ficha de cada punto
  tiene una sección **Palabras** con el vocabulario de todos sus ejemplos.
- Las opciones incorrectas evitan las que también serían japonés correcto: です y じゃありません
  solo se confunden entre sí (休み + ました sería 休みました, «descansé»), y は, が, に o で no se
  cambian por の (私の学生です, 図書館の本を読みます también son correctas).
- Las transformaciones respetan las palabras de tiempo: con 昨日 o 先週 no se pide el presente,
  con 明日 no se pide el pasado, y 〜たい solo se usa cuando habla uno mismo.

- **Dictados con puntaje:** en los dictados (de gramática y de palabras de kana) se cuentan las
  letras bien escritas y se marcan en rojo las que fallaste. **100%** cuenta como **Bien**, de
  **80% a 99%** es **¡Casi!** (cuenta como **Difícil**: aprobado, pero vuelve antes) y menos de
  **80%** es **Otra vez**. Lo escrito en kanji se compara con su lectura: 学生 vale lo mismo que
  がくせい.
- **Refuerzo de gramática:** 10, 20 o 30 ejercicios al azar (de todos los tipos) de los puntos
  que ya estudiaste, mezclados. Un fallo devuelve al repaso de hoy la tarjeta de ese ejercicio
  (Comprensión o Producción) y el ejercicio se repite al final.

### 5. Dónde se guarda tu progreso

El progreso se guarda **en tu cuenta**, en la base de datos del servidor:

- Entra con la misma cuenta en otro dispositivo y verás el mismo avance.
- Cada calificación se guarda al momento. Si se cae la conexión, queda en una cola en el
  navegador y se envía cuando vuelve.
- Si usabas la versión anterior (progreso solo en el navegador), ese progreso se sube a tu
  cuenta automáticamente la primera vez que entras desde ese navegador.
- Para proteger el servidor hay límites que el uso normal no alcanza: unas 40 calificaciones
  por minuto y 3000 al día por cuenta. Si respondes más rápido, los repasos esperan en la cola
  y se envían solos unos segundos después; no se pierde nada.

---

## Parte 2. Referencia técnica

### Estructura del monorepo

```
apps/web          Angular 22 + Tailwind CSS 4 (la interfaz)
apps/api          NestJS + Prisma 7 + Azure SQL (API: /api/kanji, /api/auth/*, /api/progress, /api/speech, /api/client-errors, /api/health)
packages/shared   Tipos, datos de los kanji y lógica compartida:
                    src/data/n5.ts        datos generados de los 79 kanji
                    src/stroke-score.ts   calificación de trazos
                    src/review.ts         repaso espaciado (FSRS)
                    src/api.ts            contratos de cuentas y progreso
                    src/quiz.ts           quizzes: preguntas, opciones y revisión de respuestas
                    src/kana.ts           romaji -> hiragana para el modo difícil
data/n5/kanji-es.json   fuente editable: significados, lecturas y ejemplos en español
data/scripts/build-n5.mjs   genera packages/shared/src/data/n5.ts
data/kana/palabras-es.json   palabras de ejemplo de kana (editable)
data/scripts/build-kana.mjs  genera packages/shared/src/data/kana.ts (kana, trazos y palabras)
infra/            infraestructura en Azure y configuración del repo (ver infra/README.md)
scripts/package-api.mjs   arma el paquete de la API para App Service
.github/workflows/deploy.yml   pruebas en cada PR y despliegue en cada push a main
```

Rutas de la web: `/entrar`, `/registro`, `/` (inicio), `/n5` (lista de kanji), `/kanji/:c` (ficha),
`/kanji/:c/practicar` (práctica), `/repaso` y `/refuerzo` (kanji), `/kana`, `/kana/:silabario`,
`/kana/:silabario/repaso`, `/kana/:silabario/refuerzo`, `/kana/:silabario/:kana` y `/cuenta`.
Todas menos las dos primeras piden sesión. Iconos: Font Awesome Free (`apps/web/src/app/study/icons.ts`).

### Correr localmente (Windows)

Requisito: **Node.js 22.22.3 o superior**. La API necesita SQL Server: lo más sencillo es
usar la base de Azure de desarrollo (tu IP debe estar en el firewall, ver
`infra/README.md`). También sirve un SQL Server local en Docker.

```powershell
git pull
npm install
npm run build -w @nihon-go/shared   # compila el paquete compartido
Copy-Item apps/api/.env.example apps/api/.env   # y llena DATABASE_URL y JWT_SECRET
npm run db:setup                    # prisma generate + migrate deploy + seed de los kanji
npm run dev:api                     # http://localhost:3000/api
npm run dev:web                     # http://localhost:4200 (en otra terminal)
```

`npm run dev:web` redirige `/api` al backend (`apps/web/proxy.conf.json`), así que corre las
dos terminales a la vez. El build de producción (`npm run build -w web`) usa
`environment.prod.ts`, que apunta a la API en Azure.

Variables en `apps/api/.env` (copia `apps/api/.env.example`):

| Variable | Valor por defecto | Para qué |
| --- | --- | --- |
| `DATABASE_URL` | (obligatoria) | Cadena de conexión de Prisma a SQL Server |
| `JWT_SECRET` | (obligatoria) | Secreto para firmar las sesiones |
| `PORT` | `3000` | Puerto de la API |
| `WEB_ORIGIN` | `http://localhost:4200` | Orígenes permitidos por CORS, separados por coma |

### Prisma 7 y migraciones en Azure SQL

En Prisma 7, `prisma migrate` **ya no genera el cliente**; corre `npm run db:generate -w api`
después de cambiar `apps/api/prisma/schema.prisma`. La conexión usa el adaptador
`@prisma/adapter-mssql`.

**No uses `prisma migrate dev` contra Azure:** necesita una base *shadow* y crearía otra base
de datos (con costo). Para una migración nueva, genera el SQL comparando la base con el
esquema y guárdalo en una carpeta nueva:

```powershell
cd apps/api
mkdir prisma/migrations/20270101000000_mi_cambio
npx prisma migrate diff --from-config-datasource --to-schema prisma/schema.prisma --script > prisma/migrations/20270101000000_mi_cambio/migration.sql
# Prisma escribe "Loaded Prisma config from prisma.config.ts." al inicio del archivo: bórrala
npx prisma migrate deploy
```

Al hacer push a `main`, GitHub Actions aplica las migraciones pendientes y vuelve a cargar los
kanji (el seed actualiza cada kanji sin borrar el progreso de los usuarios).

> La columna `Kanji.character` usa la colación `Latin1_General_100_BIN2` (está en la
> migración inicial): la colación por defecto de SQL Server puede considerar iguales algunos
> kanji.

### Audios: `npm run data:audio`

Los MP3 de `apps/web/public/audio/` se generan con Azure TTS (voz `ja-JP-NanamiNeural`, un
poco más lenta de lo normal): un archivo por kana, por palabra de kana y por lectura de cada
ejemplo de kanji, y por cada oración de gramática (ejemplos y ejercicios). Las oraciones se generan desde el texto con kanji, porque escritas solo en kana la voz lee la partícula は como «ha»; las palabras de lectura ambigua (家, 七時, 人, 日本, 何) se fijan con su lectura (lista `AMBIGUOUS` en el script). El nombre del archivo son los códigos de sus caracteres (`ひとつ` →
`3072-3068-3064.mp3`, ver `audioFileName` en `packages/shared/src/audio.ts`).

Después de agregar palabras o ejemplos, compila shared y genera los que faltan (usa
`SPEECH_KEY`/`SPEECH_REGION` de `apps/api/.env`; la capa gratuita limita a ~20 por minuto, así
que el script va despacio):

```powershell
npm run build -w @nihon-go/shared
npm run data:audio
```

Si un texto no tiene MP3, la app usa la voz del navegador como respaldo.

### Editar la gramática: `npm run data:grammar`

Los puntos de gramática están en `data/grammar/n5-es.json`. Cada punto tiene `id`, `title`,
`meaning`, `pattern`, `pieces`, `explanation`, `notes` y `examples` (`["oración", "traducción"]`).
`pieces` son las piezas que enseña el punto (`["は", "です"]`): cada pieza marcada en los ejemplos
debe enseñarla exactamente un punto, y los ejercicios solo la preguntan cuando ya lo estudiaste. No hay
ejercicios escritos a mano: **se generan de los ejemplos**. En los textos:

- `[漢字:かんじ]` pone la lectura sobre el kanji (furigana).
- `{は}` marca una **pieza de gramática** que los ejercicios pueden preguntar: partículas,
  です/じゃありません, terminaciones del verbo (`[食:た]べ{ます}`) y これ/この/どれ… Marca todas
  las de cada ejemplo: de ellas salen los huecos de «completar», las fichas de «armar», las
  oraciones casi iguales de «elegir» y las transformaciones.
- `{に|へ}` = la primera va en el ejemplo y las demás también son correctas ahí: no salen como
  opción incorrecta y se aceptan al teclear (`{じゃありません|ではありません}`, `{が|を}`…).
- No marques el です de un adjetivo (`[高:たか]いです`) ni el de 〜たいです: su negativo no es
  じゃありません (sí el de los adjetivos な: [好:す]き{です} → 好きじゃありません). Las oraciones
  con か o con 何も/だれも no se transforman; con 昨日/先週/去年/今朝 no se pasan a presente, con
  明日 no se pasan a pasado, y las que empiezan con 私 no se vuelven pregunta.

Las piezas parecidas de cada pieza marcada están en `GRAMMAR_CONFUSABLES` y la explicación de
cada pieza en `GRAMMAR_PIECE_INFO` (`packages/shared/src/grammar.ts`); las pruebas de shared
fallan si marcas una pieza que no esté en las dos. Si una lectura sale mal en el audio, agrega
la palabra a `AMBIGUOUS` en `data/scripts/build-audio.mjs` (se lee con la furigana).

El vocabulario de los ejemplos está en `data/grammar/vocab-es.json`: cada fila es
`[forma en el texto, palabra con furigana, significado]`, por ejemplo
`["食べ", "[食:た]べます", "comer"]` (la forma puede ser una lista: `["します", "したい"]`). En
cada oración se busca la forma más larga (日本語 antes que 日本). Las pruebas de shared fallan
si un kanji o una palabra en katakana de los ejemplos no está en el vocabulario.

Después de editar:

```powershell
npm run data:grammar
npm run build -w @nihon-go/shared
npm run data:audio
```

El script valida la notación (cada ejemplo con al menos una pieza `{…}` en kana) y escribe `packages/shared/src/data/grammar.ts`
(se importa desde `@nihon-go/shared/grammar-data`). En la base, cada punto es una fila de la
tabla `Kanji` con `script = grammar` y `character = g:<id>`; al hacer push a `main`, el seed los
carga.

### Editar las palabras de kana: `npm run data:kana`

Las palabras de ejemplo de la sección de kana están en `data/kana/palabras-es.json`, en dos
listas (`hiragana` y `katakana`) de pares `["palabra", "significado"]`. Después de editar:

```powershell
npm run data:kana
```

El script calcula el romaji (っ dobla la consonante, ー alarga la vocal), valida que cada
carácter esté en la tabla de kana, descarga los trazos de KanjiVG la primera vez y escribe
`packages/shared/src/data/kana.ts`. Al final lista los kana que aún no tienen palabra de
ejemplo. Al hacer push a `main`, el seed carga los kana en la base.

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

### Despliegue

Cada push a `main` corre `.github/workflows/deploy.yml`: pruebas, migraciones, API en App
Service y web en Static Web Apps. Los recursos, costos, límites y el despliegue manual están
en [`infra/README.md`](infra/README.md).

### Seguridad

La protección contra abuso (límites por IP y por ruta, cuota diaria de repasos, CAPTCHA de
Cloudflare Turnstile, cachés que evitan despertar la base) y cómo ver los logs, incluidos los
errores que reporta el navegador, están en
[`infra/README.md` → Seguridad](infra/README.md#seguridad).

### Pruebas

```powershell
npm test                  # shared + api + web
npm run test:e2e -w api   # punta a punta contra DATABASE_URL (crea y borra un usuario)
```

### Créditos de datos

- Trazos: [KanjiVG](https://kanjivg.tagaini.net/) (CC BY-SA 3.0).
- Lecturas: [KANJIDIC2](https://www.edrdg.org/wiki/index.php/KANJIDIC_Project) (EDRDG, CC BY-SA 4.0).
- Significados y ejemplos en español: escritos para Nihon Go, en revisión.
