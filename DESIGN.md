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

La letra, los tamaños de letra y los colores son decisiones de este proyecto. Las reglas de contenido y comportamiento están en los diez mandamientos (sección 8).

## 2. Tokens

Están en `:root`, al inicio del `<style>` de `v2/index.html`. **Está prohibido escribir a mano** espacios, esquinas, tamaños de letra, pesos, medidas de componentes o colores, también en los `style="…"` del JS.

| Grupo | Tokens |
|---|---|
| Espacio | `--sp-2` `--sp-4` `--sp-8` `--sp-12` `--sp-16` `--sp-24` `--sp-32` |
| Letra | `--font` (Quicksand, única familia; mientras carga se usa una de respaldo ajustada a las mismas medidas) |
| Tamaño | `--fs-label` 12 · `--fs-body` 14 · `--fs-text` 16 · `--fs-title` 20 · `--fs-number` 24 · `--fs-clock` 28 · `--fs-hero` 48 (en `rem`: crecen con la letra del teléfono) |
| Peso | `--fw-text` 500 · `--fw-strong` 700 |
| Interlineado | `--lh-one` · `--lh-tight` · `--lh-text` |
| Esquinas | `--r-4` detalles · `--r-8` etiquetas · `--r-12` botones y campos · `--r-16` tarjetas · `--r-24` hojas · `--r-full` círculos y píldoras |
| Borde | `--bw-1` normal · `--bw-2` con color o seleccionado |
| Componentes | `--touch` 48 · `--icon-s` 24 · `--icon-m` 40 · `--icon-l` 56 · `--tile-s` 64 · `--tile` 88 · `--bar` 64 · `--rail` 88 |
| Columnas | `--col-s` · `--col-tab` · `--col-m` · `--col-l` (ancho mínimo antes de pasar al siguiente renglón) |
| Anchos | `--w-page` 600 · `--w-wide` 1120 · `--w-sheet` 560 |
| Color base | `--bg` `--surface` `--surface2` `--fg` `--muted` `--line` `--accent` `--on` (texto sobre relleno) |
| Estado | `--ok` `--warn` `--bad` para rellenos; `--ok-t` `--warn-t` `--bad-t` para texto |
| Categoría | `--c-breast`, `--c-bottle`, `--c-diaper`, `--c-sleep`… Cada tipo de registro conserva siempre su color; el componente lo recibe en `--c` |

Excepciones: las medidas internas de los dibujos SVG (reloj y gráficas), que son unidades del dibujo, y los números de los puntos de ruptura, porque CSS no admite tokens ahí.

## 3. Distribución y puntos de ruptura

| Ancho | Paneles | Navegación | Margen | Captura |
|---|---|---|---|---|
| Compacto, menos de 600 | 1 | Barra abajo | 16 | Hoja que sube desde abajo |
| Medio, 600 a 839 | 1, máximo 600 de ancho | Lateral izquierda | 24 | Ventana centrada |
| Amplio, 840 o más | 2 en Inicio, Bitácora y Ajustes; Salud en 2 columnas | Lateral izquierda | 24, y 24 entre paneles | Ventana centrada |

- Primero se diseña para 390 px y luego se adapta. Debe funcionar desde 360.
- Se decide por el ancho disponible, no por el tipo de aparato. Las funciones son las mismas en todos.
- En 360 px o menos, las etiquetas de pestañas y accesos bajan a `--fs-label`.
- Un panel es un `<div class="pane">`: en el teléfono se leen uno tras otro.

## 4. Espacio y agrupación

- Dentro de un componente: 4 a 8. Entre elementos de un grupo: 8. Relleno de tarjeta: 16. Entre tarjetas: 16. Antes de un título de sección: 24.
- Siempre hay más aire entre grupos que dentro de un grupo.
- Se agrupa primero con espacio; el borde o la tarjeta, solo si contiene algo distinto o tocable.

## 5. Alineación

- Todos los bloques de una columna empiezan en el mismo borde izquierdo.
- El texto va a la izquierda. Se centra solo en botones, en el reloj y en avisos cortos.
- Las opciones van en columnas iguales (`.chips`, `.c2`, `.c3`, `.n4`), nunca en escalera. En una fila, todos los botones miden lo mismo de alto.
- Las horas y cantidades de una lista van a la derecha.

## 6. Jerarquía

1. Qué hacer ahora (tarjeta «Ahora»). 2. Reloj y botones de registro. 3. Lo que sigue hoy. 4. Resúmenes.
- El reloj con sus cuatro botones cabe en la primera pantalla sin deslizar. De noche van antes los botones rápidos.
- Un solo botón principal (relleno) por bloque.
- Como máximo tres tamaños de letra por tarjeta. Primero se destaca con peso, después con tamaño.
- Las explicaciones largas van plegadas en `details.more`.
- Se escribe con mayúscula inicial, no todo en mayúsculas.

## 7. Legibilidad y toque

- Zona de toque de 48 × 48 o más, aunque el botón se vea más chico.
- Contraste de 4.5:1 en texto y 3:1 en texto grande, en los temas claro, oscuro y noche. Los rellenos claros llevan letra oscura.
- El color nunca es la única señal: siempre va con texto o icono.
- Con la letra 30 % más grande nada se corta ni se encima: las filas pasan a otro renglón.
- Se respetan las zonas seguras del teléfono (`env(safe-area-inset-*)`).

## 8. Los diez mandamientos

Lista «How to unslop your UI, parte 1», de @gkurttech. El original solo da los títulos que vimos; el significado se completó con las fuentes del final. «Auto» = lo comprueba el revisor.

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

**Mandamiento 9, lo tomado hasta hoy.** Huckleberry, según su ficha y reseñas, no por uso directo: registro de un toque, última toma y último pañal a la vista, modo noche y categorías que se apagan. Todo eso ya está en la app.

**Fuentes.** Reglas: [Suede, unslop UI](https://skills.suedeai.ai/skills/suede-unslop-ui.html) · [Supercharge, señales de diseño genérico](https://supercharge.design/blog/60-signs-of-ai-slop-in-ui-design). 3: [ventanas anidadas](https://smart-interface-design-patterns.com/articles/the-case-against-nested-modals/). 4: [NN/g, las 3 C del texto](https://www.nngroup.com/articles/3-cs-microcopy/). 7: [web.dev, saltos de pantalla](https://web.dev/articles/optimize-cls). 8: [zona de toque](https://ishadeed.com/article/clickable-area/). 9: [Huckleberry](https://apps.apple.com/mx/app/id1169136078). 10: [NN/g, esqueletos](https://www.nngroup.com/articles/skeleton-screens/). El límite de 40 palabras es de este proyecto.

## 9. Revisión

`node .claude/skills/diseno-frontend/scripts/revisar.js` comprueba tokens, letra, contraste, toque, alineación, separaciones, textos cortados, desbordes y los mandamientos marcados «Sí», en 8 combinaciones de ancho y tema, y abre la app con conexión lenta. Deja capturas y después hay que **mirarlas**: el revisor no juzga la belleza, la jerarquía ni los mandamientos 4, 5 y 9.
