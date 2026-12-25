# Bitácora de José Gabriel

App de un solo archivo (`index.html`) para registrar la rutina y la salud del bebé desde el teléfono, con botones grandes y pocos toques. Se sincroniza entre los teléfonos de mamá y papá a través de una **hoja de Google Sheets**.

**App:** https://ingarmandotirado.github.io/bitacora_bebe/

## Versión 2
**App v2:** https://ingarmandotirado.github.io/bitacora_bebe/v2/ (la versión anterior sigue en la dirección de arriba; las dos usan los mismos datos y la misma hoja).

- **Inicio con reloj de 24 h:** el aro muestra el sueño de las últimas 24 horas (noche y siesta en colores distintos) y el rato despierto actual en verde, ámbar o rojo según su ventana de vigilia. Las tomas van por fuera, los pañales por dentro y en el centro se lee el tiempo, la siesta ideal y la próxima toma. Lo de ayer aparece atenuado.
- **Toca cualquier punto o franja** para ver su detalle (hora, duración, lados o ml, tiempo desde la anterior, quién lo registró) y editarlo.
- **Fila de registro bajo el reloj:** Pecho, Biberón, Pañal y Sueño, con su último registro, y **Más** (Extracción, Medicina, Síntoma y Nota).
- **Funciones ocultas:** Barriga, Sólidos, Temperatura y Baño. Se vuelven a activar en **Ajustes → Registros en «Más»** (por ejemplo, sólidos hacia los 6 meses). Lo registrado antes se conserva.
- **Tarjeta «Ahora»:** un solo consejo según la hora y lo que está pasando (toma nocturna, despierto de noche, siesta en curso, siesta larga, buenos días con el resumen de anoche, en rango, buscar señales, ventana superada, rutina de noche), con el botón de la acción que toca.
- **Punto ideal de siesta:** dentro de su ventana por edad, afinado con la mediana de sus siestas largas (45 min o más) de los últimos 5 días. Se marca en el reloj.
- **Modo noche** (21:00–6:00 automático, o siempre / nunca en Ajustes): colores cálidos y tenues, botones grandes de un toque (pecho del lado que sigue, pipí, pipí y popó, con «Deshacer») y solo lo esencial en Inicio.
- **Bitácora → Semana:** tramo más largo de noche, sueño por día y tomas por día, comparados con la semana anterior si hay al menos 3 días con registros de cada una.
- **Registros por revisar:** un sueño de más de 14 h o una toma al pecho de más de 2 h se marca «Revisar» y no se suma a los totales. Con más de 12 h sin anotar, el reloj muestra lo último registrado en lugar de calcular.
- **Siesta ideal y toma probable (como SweetSpot de Huckleberry):** la siesta ideal parte de la ventana de su edad y se afina con sus propias ventanas antes de siestas de 45 min o más (últimos 6 días, más peso a lo reciente, la primera ventana de la mañana aparte); después de una siesta corta adelanta la siguiente y se muestra como rango (p. ej. 17:15–17:30). La toma probable usa la mediana de sus intervalos de los últimos 4 días, de día y de noche por separado, ignora huecos de más de 5 h (tomas sin registrar) y nunca pasa del máximo del plan de tomas. Ajuste manual de ±15 min en **Ajustes → Siesta ideal y toma probable**.
- **Nota de Claude:** Claude revisa la hoja varias veces al día (6:30, 9:30, 12:30, 15:30, 18:30 y 21:30) y deja una nota con lo que ve; desde **💬 Preguntarle a Claude** se le pueden dejar preguntas, que responde en la siguiente revisión. La nota y las respuestas viven en las filas `claude` y `preguntas` de la pestaña *Datos*; la app las revisa cada 4 min. No sustituye al pediatra: lo urgente, al pediatra o a urgencias.
- **Diseño:** las reglas están en [`DESIGN.md`](DESIGN.md); la revisión automática, en `.claude/skills/diseno-frontend` (`node .claude/skills/diseno-frontend/scripts/revisar.js`).
- **Pantallas:** cada pestaña es una portada corta y cada tema se abre en su propia pantalla; el botón de regresar del teléfono funciona dentro de la app.
- **Instalarla como app:** abre la dirección v2 en el teléfono. Android (Chrome): botón **Instalar en este teléfono** en Inicio, o menú ⋮ → **Agregar a la pantalla principal** → **Instalar**. iPhone (Safari): Compartir → **Agregar a inicio**. En iPhone la app instalada empieza vacía: conéctala en **Ajustes → Sincronización y respaldo**.

## Qué registra
- **Alimentación:** pecho (temporizador por lado y lado sugerido), biberón (leche materna o fórmula, en **ml u oz**), sólidos y extracción de leche.
- **Pañales:** pipí y popó, con color (tarjeta colorimétrica) y consistencia.
- **Sueño:** temporizador, calidad, lugar y ventana de vigilia según la edad.
- **Tiempo de barriga** con meta diaria por edad.
- **Salud:** temperatura, medicinas, suplementos diarios (vitamina D), síntomas, baño y notas.
- **Vacunas:** Esquema de Vacunación Universal (Cartilla Nacional de Salud) con fecha de cada dosis y su estado.
- **Crecimiento:** peso, talla y perímetro cefálico con percentiles OMS (niños, 0–12 meses).
- **Consultas:** tamizajes, consultas de niño sano y un registro de consultas y estudios.
- **Guía (0–6 meses):** curso de sueño y cuidado por módulos (sueño seguro, ventanas de vigilia, alimentación, calmar, rutinas, siestas, regresión de los 4 meses, casos prácticos). Elige la etapa según la edad, compara un día de ejemplo con sus últimas 24 h registradas en un reloj de 24 h, calcula la siguiente siesta desde su último despertar e incluye una lista de preparación compartida entre los dos teléfonos.
- **Sueño de hoy:** checklist diario (mañana, siestas y noche) que se reinicia cada día y se comparte entre los dos teléfonos. Tiempo boca abajo, siestas dentro de la ventana y siesta en cuna se marcan solos con lo registrado; se elige la hora de dormir objetivo. Resumen en Inicio.

Avisa cuando se registra lo mismo dos veces en poco tiempo (en medicinas, dentro de 4 h) y muestra alertas como fiebre en menores de 3 meses, heces pálidas o pocos pañales mojados.

## Conectar la hoja de Google (una sola vez, ~5 minutos, se puede desde el teléfono)

1. **Copia el código:** abre https://raw.githubusercontent.com/ingarmandotirado/bitacora_bebe/main/sheets/Codigo.gs → mantén presionado el texto → **Seleccionar todo → Copiar**.
2. **Abre Apps Script en modo escritorio** (la app de Hojas de cálculo no sirve para esto):
   - **iPhone (Safari):** abre https://script.google.com/create → toca **"aA"** → **Solicitar sitio web de escritorio**.
   - **Android (Chrome):** abre https://script.google.com/create → menú **⋮** → activa **Sitio de escritorio**.
   Entra con la cuenta de Google donde está la hoja "Bitácora José Gabriel". Con otra cuenta también funciona: el código crea una hoja nueva en esa cuenta.
3. En el editor, mantén presionado el código que aparece → **Seleccionar todo** → **Pegar**. Toca 💾 **Guardar**.
4. **Implementar → Nueva implementación** → en el engrane ⚙️ junto a *Seleccionar tipo* elige **App web**:
   - *Ejecutar como:* **Yo**
   - *Quién tiene acceso:* **Cualquier usuario**
5. **Implementar** → **Autorizar acceso** → elige tu cuenta.
   Google mostrará "Google no verificó esta app" (es normal: la app eres tú). Toca **Configuración avanzada → Ir a … (no seguro) → Permitir**.
6. Copia la **URL de la app web** (termina en `/exec`) y mándasela a Claude, o pégala en la app en **Ajustes → Sincronización y respaldo → Conectar**.

Después, en **Ajustes → Sincronización y respaldo → Copiar enlace de conexión**, manda ese enlace por WhatsApp: al abrirlo, su teléfono queda conectado.

> La dirección `/exec` funciona como llave: cualquiera que la tenga puede leer y escribir la bitácora. Compártela solo entre ustedes dos y no la publiques.

## Cómo funciona la sincronización
- Cada registro se guarda como una fila en la pestaña **Eventos** (fecha, hora, tipo, detalle y quién lo registró), así que la hoja también sirve para consultar o analizar.
- Lo que registra uno aparece en el teléfono del otro en unos 20 segundos, o al volver a abrir la app, con un aviso ("Papá registró Pañal 💧").
- Los temporizadores (pecho, sueño, barriga) son compartidos: uno puede iniciarlo y el otro terminarlo.
- **Sin conexión** se sigue registrando; se envía solo al volver la señal.
- No edites a mano las columnas ocultas (ID, Datos, Actualizado, Estado): la app las usa para sincronizar.

## Actualizar el código de la hoja (avisos nuevos)
Cuando el código de `sheets/Codigo.gs` cambia (por ejemplo, los avisos de **🌙 Rutina de sueño**), ábrelo en Apps Script como en los pasos 1–3, reemplaza todo el código y toca 💾 **Guardar**. La revisión cada 5 min usa el código guardado, así que no hace falta una nueva implementación.

Avisos de rutina (se apagan en **Ajustes → Avisos al teléfono → 🌙 Rutina de sueño**):
- ☀️ Buenos días: luz natural y toma al despertar, poco después del despertar de la mañana.
- 🛁 Hora de la rutina de noche: 30 min antes de la hora de dormir objetivo (desde las 6 semanas).
- 🧸 Tiempo boca abajo: a las 17:00 si va por debajo de la mitad de la meta del día.
- Consejos al cambiar de etapa (6 semanas, 2, 3½ y 5½ meses), a las 11:00.

## Respaldo
**Ajustes → Sincronización y respaldo → Exportar / Importar** (archivo `.json`). Además, la hoja de Google es en sí un respaldo.

## Instalar en el teléfono
Abre la app en el navegador del teléfono → compartir / menú → **Agregar a pantalla de inicio**.

> Herramienta de observación; no sustituye la valoración del pediatra.
