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

La letra, los tamaños de letra y los colores son decisiones de este proyecto.

## 2. Tokens

Están en `:root`, al inicio del `<style>` de `v2/index.html`. **Está prohibido escribir a mano** espacios, esquinas, tamaños de letra, pesos, medidas de componentes o colores, también en los `style="…"` del JS.

| Grupo | Tokens |
|---|---|
| Espacio | `--sp-2` `--sp-4` `--sp-8` `--sp-12` `--sp-16` `--sp-24` `--sp-32` |
| Letra | `--font` (Quicksand, única familia) |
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

## 8. Revisión

`node .claude/skills/diseno-frontend/scripts/revisar.js` comprueba tokens, letra, contraste, toque, alineación, separaciones, textos cortados y desbordes en 8 combinaciones de ancho y tema, y deja capturas. Después hay que **mirarlas**: el revisor no juzga la belleza ni la jerarquía.
