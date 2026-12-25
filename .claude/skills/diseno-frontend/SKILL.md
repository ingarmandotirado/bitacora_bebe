---
name: diseno-frontend
description: Reglas de diseño y revisión visual de la Bitácora. Úsala SIEMPRE antes de crear o modificar cualquier página, pantalla, hoja, botón, tarjeta, color, letra o estilo de este repositorio (HTML, CSS o plantillas dentro del JS), y también cuando pidan revisar cómo se ve, si algo está amontonado, desalineado, feo o no cabe en el teléfono.
---

# Diseño frontend de la Bitácora

La usan dos papás cansados, de noche y con una mano. Una pantalla está bien cuando lo importante se encuentra sin leer y se toca sin apuntar.

## 1. Antes de escribir código

1. Lee completo `DESIGN.md` (raíz del repositorio). Es la única fuente de reglas.
2. Busca si ya existe una clase para lo que necesitas (`.card`, `.li`, `.it`, `.row`, `.btn`, `.chip`, `.pl`, `.seg`, `.sheet`…). Reutilízala antes de crear otra.
3. Pantalla nueva: mira cómo la resuelven dos apps reales de bebés y anótalo en el mandamiento 9 de `DESIGN.md`.
4. Decide qué es lo más importante de la pantalla: va arriba. Lo secundario va en **otra pantalla**, no más abajo (`DESIGN.md`, sección 3, «Pantallas»).

## 2. Al escribir

- Todo valor visual sale de un token de `:root` en `v2/index.html`. Nada de `px`, `rem`, colores ni pesos escritos a mano, tampoco en `style="…"` dentro del JS.
- Si ningún token sirve, primero ajusta el diseño a los que hay. Agrega un token solo si se usará en varias partes, y anótalo en `DESIGN.md` en el mismo cambio.
- Cumple los veinte mandamientos (`DESIGN.md`, sección 8). Usa lo que ya los resuelve: `estado()` para estados, `mas()` para plegar explicaciones, `detalle()` para no repetir el título, `esqueleto()` y `sinDatos()` para la carga.
- No mezcles sistemas: la base es Material. No copies componentes con apariencia de iOS o de Windows.
- No modifiques `index.html` de la raíz (versión 1, congelada).

## 3. Al terminar: revisión visual obligatoria

```bash
node .claude/skills/diseno-frontend/scripts/revisar.js            # todo (menos de un minuto)
node .claude/skills/diseno-frontend/scripts/revisar.js --codigo   # solo tokens, sin navegador
```

Usa un bebé ficticio (`scripts/demo.js`); nunca metas registros reales, el repositorio es público. Necesita Playwright con Chromium.

1. **Corrige todas las fallas** que imprima y repite hasta `SIN FALLAS`.
2. **Abre y mira las capturas** cuya ruta imprime (`telefono`, `temas-de-salud`, `temas-varios`, `hojas`, `colores` y `ancho`). El revisor no juzga si se ve bien; tú sí. Comprueba:
   - Alineación: bordes izquierdos en una misma línea; botones de una fila con la misma altura.
   - Espacio: más aire entre grupos que dentro de cada grupo; nada pegado ni amontonado.
   - Jerarquía: lo primero que se ve es lo más importante; un solo botón principal por bloque.
   - Teléfono: el reloj con su fila de botones cabe sin deslizar; ningún texto cortado ni encimado.
   - Letra: todo en la misma familia redonda.
3. **Critica y borra más** (mandamiento 5): recorre cada texto, icono y borde y quita lo que no cambie lo que hace un papá. Nunca quites avisos de seguridad; si lo que sobra es una función o una cifra, pregunta.
4. Corrige lo que encuentres y vuelve al paso 1. No entregues con un problema visible pendiente sin decirlo.

Las pantallas de `PANT` se revisan solas. Una hoja nueva se agrega a `HOJAS` en `scripts/revisar.js`.
