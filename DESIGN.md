# Diseño de la Bitácora

Reglas para todas las pantallas de `v2/index.html`. Si una regla y el código no coinciden, se corrige el código o se cambia la regla aquí, en el mismo cambio.

## 1. Para quién y con qué base

Dos papás con el bebé en brazos: una mano, poca luz, poco tiempo. La app es web, de un solo archivo, y se usa casi siempre en el teléfono.

**Sistema base: Material (Google).** Es el que mejor encaja con una app web: define sus puntos de ruptura para web y teléfono, y permite usar letra y colores propios. De los otros dos se toman principios, nunca la apariencia de sus componentes.

| Guía | Qué se toma |
|---|---|
| [Google, ejemplos canónicos de distribución](https://m3.material.io/foundations/layout/canonical-examples/overview) y sus puntos de ruptura | Paneles según el ancho, márgenes, navegación abajo o al lado |
| [Apple, distribución](https://developer.apple.com/design/human-interface-guidelines/layout) | Lo importante arriba, alinear, agrupar, mostrar por partes, soportar letra grande |
| [Microsoft, distribución](https://fluent2.microsoft.design/layout) | Rampa de espacio de 4, cercanía = relación, aire = importancia, zona de toque mínima |

La letra, los tamaños de letra y los colores son decisiones de este proyecto. Las reglas de contenido y comportamiento están en los veinte mandamientos (sección 8).

## 2. Tokens

Están en `:root`, al inicio del `<style>` de `v2/index.html`. **Está prohibido escribir a mano** espacios, esquinas, tamaños de letra, pesos, medidas de componentes o colores, también en los `style="…"` del JS.

| Grupo | Tokens |
|---|---|
| Espacio | `--sp-2` `--sp-4` `--sp-8` `--sp-12` `--sp-16` `--sp-24` `--sp-32` |
| Letra | `--font` (Quicksand, única familia; mientras carga se usa una de respaldo ajustada a las mismas medidas) |
| Tamaño | `--fs-label` 12 · `--fs-body` 14 · `--fs-text` 16 · `--fs-title` 20 · `--fs-hero` 40 (en `rem`: crecen con la letra del teléfono) |
| Peso | `--fw-text` 500 · `--fw-strong` 700 |
| Interlineado | `--lh-one` · `--lh-tight` · `--lh-text` |
| Esquinas | `--r-4` detalles · `--r-8` etiquetas · `--r-12` botones y campos · `--r-16` tarjetas · `--r-24` hojas · `--r-full` círculos y píldoras |
| Borde | `--bw-1` normal · `--bw-2` con color o seleccionado |
| Componentes | `--ctl` 36 (alto que se ve) · `--touch` 44 (alto que se toca) · `--icon-s` 20 · `--icon-m` 32 · `--icon-l` 48 · `--tile-s` 56 · `--tile` 64 · `--appbar` 52 · `--bar` 56 · `--rail` 80. De noche: `--ctl` 44, `--touch` 48, `--tile-s` 72 |
| Columnas | `--col-s` · `--col-tab` · `--col-m` · `--col-l` (ancho mínimo antes de pasar al siguiente renglón) |
| Anchos | `--w-page` 600 · `--w-wide` 1120 · `--w-sheet` 560 |
| Color base | `--bg` `--surface` `--surface2` `--fg` `--muted` `--line` `--accent` `--on` (texto sobre relleno); `--icomax` aclara u oscurece los iconos para que lleguen a 3:1 |
| Estado | `--ok` `--warn` `--bad` para rellenos; `--ok-t` `--warn-t` `--bad-t` para texto |
| Categoría | `--c-breast`, `--c-bottle`, `--c-diaper`, `--c-sleep`… Cada tipo de registro conserva siempre su color; el componente lo recibe en `--c` |

Excepciones: las medidas internas de los dibujos SVG (reloj y gráficas), que son unidades del dibujo, y los números de los puntos de ruptura, porque CSS no admite tokens ahí.

## 3. Distribución y puntos de ruptura

| Ancho | Paneles | Navegación | Margen | Captura |
|---|---|---|---|---|
| Compacto, menos de 600 | 1 | Barra abajo | 16 | Hoja que sube desde abajo |
| Medio, 600 a 839 | 1, máximo 600 de ancho | Lateral izquierda | 24 | Ventana centrada |
| Amplio, 840 o más | 2: en Inicio y Bitácora, dos paneles; en Salud, Guía y Ajustes, menú a la izquierda y tema a la derecha | Lateral izquierda | 24, y 24 entre paneles | Ventana centrada |

- Primero se diseña para 390 px y luego se adapta. Debe funcionar desde 360.
- Se decide por el ancho disponible, no por el tipo de aparato. Las funciones son las mismas en todos.
- En 360 px o menos, las etiquetas de pestañas y accesos bajan a `--fs-label`.
- Un panel es un `<div class="pane">`.

### Pantallas

La app se recorre por pantallas, no deslizando: **dos toques antes que una página larga**.

- Cada pestaña es una portada corta. Salud, Guía y Ajustes son menús de renglones (`fila()` dentro de `lista()`) con el dato de hoy a la derecha; cada tema se abre en su propia pantalla.
- **Todo cabe sin deslizar en 390 × 760.** Excepciones: la lista de registros y la lectura de la Guía (`LARGAS` en el revisor). Si algo no cabe: primero se quita, luego se separa en segmentos (`segm()`), luego se pliega por partes (`gPl()`, abierta solo la que toca) y al final se hace otra pantalla.
- Una pantalla nueva se declara en `PANT` (título y contenido) con su ruta, por ejemplo `ajustes/avisos/ntfy`. Máximo tres niveles.
- La barra superior muestra el título y, dentro de un tema, la flecha de regresar. El botón de regresar del teléfono hace lo mismo y, si hay una hoja abierta, la cierra.
- Entrar desliza desde la derecha, regresar desde la izquierda, cambiar de pestaña solo aparece. Menos de 250 ms.
- Hoja para **registrar o editar**; pantalla para **consultar o configurar**.
- Los renglones de una lista van juntos en una sola superficie (`.li`), separados por una línea; no son tarjetas sueltas. Las tarjetas no llevan borde.
- Iconos: siempre de línea, con `ico()` (24 de lado, trazo 2; Lucide, y Tabler para los de bebé). **Ningún emoji en pantalla**: traen sus propios colores y formas. Un icono va solo donde ayuda a reconocer (tipo de registro, estado, menú); si la opción ya se entiende con su texto, no lleva.
- El encabezado no anuncia lo normal. Si se pierde la conexión o el teléfono no está conectado, aparece una franja (`.tira`) que lleva a Sincronización.
- Instalada desde `manifest.webmanifest`, abre sin la barra del navegador, y sin internet gracias a `sw.js`. El manifiesto y los iconos se enlazan dentro de `<head>`: fuera de ahí Android no los ve. El logo es el reloj con el bebé dormido; todo cabe en el círculo central del 80 %, que es lo que Android no recorta.

## 4. Espacio y agrupación

- Dentro de un componente: 4 a 8. Entre elementos de un grupo: 8. Relleno de tarjeta: 16. Entre tarjetas: 12 (8 en Inicio).
- Siempre hay más aire entre grupos que dentro de un grupo.
- Se agrupa primero con espacio; el borde o la tarjeta, solo si contiene algo distinto o tocable.

## 5. Alineación

- Todos los bloques de una columna empiezan en el mismo borde izquierdo.
- El texto va a la izquierda. Se centra solo en botones, en el reloj y en avisos cortos.
- Las opciones van en columnas iguales (`.chips`, `.c2`, `.c3`, `.n4`), nunca en escalera. En una fila, todos los botones miden lo mismo de alto.
- Las horas y cantidades de una lista van a la derecha.

## 6. Jerarquía

Inicio: 1. Avisos graves, completos. 2. Reloj. 3. Temporizador en curso y botones de registro. 4. Qué hacer ahora. 5. Lo pendiente de hoy, un dato por casilla. Los resúmenes y la lista viven en Bitácora.
- El reloj con su fila de botones cabe en la primera pantalla sin deslizar. De noche, los botones rápidos van entre los dos.
- El reloj ocupa el ancho, solo y centrado, sin tarjeta. De fuera hacia dentro: tomas, aro de sueño, pañales y carátula. El aro despierto mide 6 y el sueño 12, para que se distinga por grosor y no solo por color. La carátula lleva cuatro líneas: estado, tiempo (`--fs-hero`), siesta y toma.
- Los botones de registro van juntos abajo del reloj (`.dock`): cuatro frecuentes y «Más».
- Un solo botón principal (relleno) por bloque.
- Como máximo tres tamaños de letra por tarjeta. Primero se destaca con peso, después con tamaño.
- Las explicaciones largas van plegadas en `details.more`.
- Se escribe con mayúscula inicial, no todo en mayúsculas.

## 7. Legibilidad y toque

- Los controles se ven compactos (`--ctl`, 36) y se tocan en 44 × 44 o más (`--touch`): la diferencia la da un `::after` invisible. 44 es el mínimo de Apple; de noche sube a 48.
- Contraste de 4.5:1 en texto y 3:1 en texto grande, en los temas claro, oscuro y noche. Los rellenos claros llevan letra oscura.
- El color nunca es la única señal: siempre va con texto o icono.
- Con la letra 30 % más grande nada se corta ni se encima: las filas pasan a otro renglón.
- Se respetan las zonas seguras del teléfono (`env(safe-area-inset-*)`).

## 8. Los veinte mandamientos

Listas «How to unslop your UI», partes 1 (1 a 10) y 2 (11 a 20), de @gkurttech. De las dos solo vimos los títulos; el significado se completó con las fuentes del final. «Auto» = lo comprueba el revisor.

| # | Mandamiento | Qué significa aquí | Excepción | Auto |
|---|---|---|---|---|
| 1 | Sin bordes izquierdos de color | Ninguna tarjeta, renglón o aviso lleva una franja de color a un lado. Se distingue con espacio, peso, icono o fondo parejo. | Línea neutra (`--line`) para separar | Sí |
| 2 | Borra el texto que sobra | Nada repite su título, su etiqueta o al renglón de junto. Lo que aplica a toda la lista se dice una vez, arriba. Ayuda a la vista: 40 palabras como máximo; el resto, en `mas()`. | Dosis, fiebre, sueño seguro, urgencias y acciones que no se deshacen: se acortan, no se quitan ni se esconden. La Guía es lectura | Sí |
| 3 | Nunca una ventana sobre otra | Solo existe `#sheet`. Una hoja no abre otra: lo secundario se despliega dentro o reemplaza el contenido. Sin `confirm()`: eliminar pide un segundo toque en el mismo botón. | Ninguna | Sí |
| 4 | Escribe sencillo | Palabras de papás, verbo primero, el dato antes que la explicación. Sin frases ingeniosas ni entusiasmo de anuncio. | Término médico cuando es el que usa el pediatra | No |
| 5 | Critica y borra más | Con la pantalla terminada, pregunta de cada elemento: «si lo quito, ¿un papá se equivoca o tarda más?». Si no, se quita. Se hace al menos una vez. | Quitar una función o una cifra se consulta con los papás | No |
| 6 | Etiquetas solo para excepciones | `estado()` pone color a lo que pide atención (`due`, `late`). Lo normal —aplicada, próxima, compartida— va en texto simple. | Ninguna | Sí |
| 7 | Nada brinca | Lo que llega tarde ya tiene su lugar. Salto acumulado al abrir: 0.10 como máximo. Se anima con `transform`, no con posición ni tamaño. | Lo que cambia por un toque del usuario | Sí |
| 8 | Todo el renglón se toca | `.row` y `.ev` son un solo `<button>`, sin botones adentro. `.row` termina en «›», que sale del CSS. | Tarjeta con una acción nombrada («Registrar») | Sí |
| 9 | Estudia apps reales | Antes de una pantalla común, mira cómo la resuelven dos apps de bebés y anota qué se toma. | Ninguna | No |
| 10 | Un solo esqueleto | `esqueleto()` es la única pantalla de carga: forma de Inicio, sin texto ni animación. Con datos guardados se muestran esos datos. Si falla, `sinDatos()` lo dice; nunca se piden datos que quizá ya existen. | Ninguna | Sí |
| 11 | Sin brillos ni degradados | Colores parejos, también en el logo. Nada de halos, desenfoques ni sombras de color. | `--shadow` en el aviso que flota sobre la pantalla | Sí |
| 12 | Un emoji no es un icono | Iconos de línea con `ico()`. | Ninguna en la app | Sí |
| 13 | Sin puntos «en vivo» falsos | Solo se anima lo que de verdad corre: el sueño en curso (`.ds.live`). Ningún punto de color sin significado. | Los puntos de dosis de una medicina: cada uno es un día | Sí |
| 14 | Sin frase chica encima del título | El título se entiende solo. El dato secundario va debajo. | Nombre de una cifra encima de la cifra («Sueño» / 9.8 h) | Sí |
| 15 | Cuida la barra de deslizar | Delgada, con los colores de cada tema; en pantalla ancha tiene su lugar reservado y nada se recorre. | Ninguna | Sí |
| 16 | El botón dice qué hace | Verbo y objeto: «Guardar correos», no «Guardar». | «Editar» y «Eliminar» junto a lo que afectan; opciones de una pregunta («Pipí») | Sí |
| 17 | Menos tamaños de letra | Cinco en toda la app. Para destacar algo más se usa el peso. | Textos dentro de los dibujos SVG | Sí |
| 18 | Sin signos raros | Flechas, equis, más y palomitas se dibujan con `ico()` o `--flecha`. Lo que falta se dice: «Sin dato», no «—». | «−5 min», rangos con «–», comillas «», y «·» entre dos datos | Sí |
| 19 | No inventes números | Toda cifra sale de un registro o de una referencia médica, y un promedio dice de cuántos días es (mínimo 3). Con más de 12 h sin anotar (`VIEJO`) no se calcula nada: se muestra lo último anotado. Lo que dura demasiado (`dudoso()`) se marca «Revisar» y no se suma. | Ninguna | En parte |
| 20 | Reutiliza componentes | Una función por pieza: `paso()`, `saveBtn()`, `fila()`, `.bar`, `--flecha`. Antes de crear una clase, busca la que ya existe; la que nadie usa se borra. | Ninguna | En parte |

**Mandamiento 9, lo tomado hasta hoy.** Huckleberry, según su ficha y reseñas, no por uso directo: registro de un toque, última toma y último pañal a la vista, modo noche y categorías que se apagan. Todo eso ya está en la app. De Nara, también por su ficha: interfaz limpia y tendencias aparte del registro; por eso Resumen y Semana son segmentos propios. El patrón de menú y detalle sale de la [guía de lista y detalle de Android](https://developer.android.com/develop/adaptive-apps/guides/list-detail): en pantalla chica se ve una cosa a la vez y regresar vuelve a la lista. [Napper](https://screensdesign.com/showcase/napper-baby-sleep-tracker), por una reseña y no por uso directo: el día completo en un reloj circular de 24 h como protagonista de la pantalla.

**Fuentes.** Reglas: [Suede, unslop UI](https://skills.suedeai.ai/skills/suede-unslop-ui.html) · [Supercharge, señales de diseño genérico](https://supercharge.design/blog/60-signs-of-ai-slop-in-ui-design). 3: [ventanas anidadas](https://smart-interface-design-patterns.com/articles/the-case-against-nested-modals/). 4: [NN/g, las 3 C del texto](https://www.nngroup.com/articles/3-cs-microcopy/). 7: [web.dev, saltos de pantalla](https://web.dev/articles/optimize-cls). 11, 13, 14 y 18: Supercharge, misma lista. 16: [NN/g, textos de interfaz](https://www.nngroup.com/articles/ui-copy/). 15, 17 y 20: ninguna fuente los explica con detalle; el criterio es de este proyecto. 8: [zona de toque](https://ishadeed.com/article/clickable-area/). 9: [Huckleberry](https://apps.apple.com/mx/app/id1169136078). 10: [NN/g, esqueletos](https://www.nngroup.com/articles/skeleton-screens/). El límite de 40 palabras es de este proyecto.

## 9. Revisión

`node .claude/skills/diseno-frontend/scripts/revisar.js` comprueba tokens, letra, contraste, toque, alineación, separaciones, textos cortados, desbordes y los mandamientos marcados «Sí», en todas las pantallas y 8 combinaciones de ancho y tema. También comprueba que cada pantalla quepa sin deslizar, que tenga flecha de regresar, que el botón de regresar del teléfono funcione y cómo abre con conexión lenta. Deja capturas y después hay que **mirarlas**: el revisor no juzga la belleza, la jerarquía ni los mandamientos 4, 5 y 9; del 19 solo prueba qué pasa tras seis días sin anotar y del 20 solo busca estilos sin uso.
