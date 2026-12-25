#!/usr/bin/env node
// Revisión de diseño: 1) tokens en el código 2) pantallas dibujadas en teléfono, tableta y computadora.
// Uso: node revisar.js [archivo.html] [--codigo]
const fs = require('fs'), os = require('os'), path = require('path');
const RAIZ = path.resolve(__dirname, '../../../..'), args = process.argv.slice(2);
const ARCHIVO = path.resolve(args.find(a => !a.startsWith('--')) || path.join(RAIZ, 'v2/index.html'));
const RAICES = ['inicio', 'bitacora', 'salud', 'guia', 'ajustes']; // las pantallas interiores se leen de la app (PANT y GMOD)
const LARGAS = /^(bitacora$|guia\/(curso|desarrollo|alarma|lista|fuentes))/; // listas y lectura: pueden deslizar; el resto cabe en un teléfono de 390 × 760
const HOJAS = ['diaper', 'bottle', 'breast', 'sleep', 'med', 'symptom', 'pump', 'note', 'temp', 'bath', 'tummy', 'solid', 'who', 'rx', 'cita', 'visit', 'growth', 'claude', 'profile'];
const fallas = new Map(); // mensaje -> dónde aparece
const falla = (msg, donde) => { if (!fallas.has(msg)) fallas.set(msg, new Set()); fallas.get(msg).add(donde); };

/* ---------- 1. tokens ---------- */
const html = fs.readFileSync(ARCHIVO, 'utf8');
const lineaDe = i => 'línea ' + html.slice(0, i).split('\n').length;
function revisarCodigo() {
  const marca = html.indexOf('/* Reglas en DESIGN.md'), fin = html.indexOf('\n</style>', marca);
  if (marca < 0) { falla('No encuentro la hoja de estilos con la marca «Reglas en DESIGN.md»', path.basename(ARCHIVO)); return; }
  const CRUDO = /(?<![\w#.-])-?\d*\.?\d+(?:px|rem|em|pt)\b|#[0-9a-f]{3,8}\b|\b(?:rgb|hsl)a?\(/i;
  const VISUAL = /^(?:font|line-height|letter-spacing|padding|margin|gap|row-gap|column-gap|border|outline|width|height|min-|max-|flex|grid-template|top|left|right|bottom|inset|box-shadow|color|background|transform|columns)/;
  // dibujos SVG: sus medidas son unidades del dibujo, no de la pantalla
  const SVG = /^(?:\.chart text|\.gfig|\.dlab|\.dcntt|\.dg|\.dselc|\.dface|\.dnext|\.dnow|\.dsweet|\.dtk|\.dref|\.ds\b)/;
  const revisar = (decls, base, sel) => { for (const m of decls.matchAll(/([\w-]+)\s*:\s*([^;]+)/g)) {
    const [, prop, val] = m, donde = lineaDe(base + m.index); if (prop.startsWith('--') || !VISUAL.test(prop)) continue;
    const v = val.replace(/env\([^)]*\)/g, '').replace(/\b0(?:px)?\b(?![.\d])/g, '');
    if (CRUDO.test(v)) falla(`Valor fuera de los tokens: ${sel} { ${prop}: ${val.trim()} }`, donde);
    if (prop === 'font-weight' && /\d/.test(val) || prop === 'line-height' && /^[\d.]+$/.test(val.trim())) falla(`Valor fuera de los tokens: ${sel} { ${prop}: ${val.trim()} }`, donde);
    if ((prop === 'font-family' || prop === 'font') && !/var\(--font\)|inherit/.test(val)) falla(`Letra ajena a var(--font): ${sel}`, donde);
  } };
  const css = html.slice(marca, fin);
  for (const m of css.replace(/\/\*[\s\S]*?\*\//g, c => ' '.repeat(c.length)).matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const sel = m[1].trim(); if (/:root|@font-face/.test(sel) || SVG.test(sel)) continue; revisar(m[2], marca + m.index + m[1].length + 1, sel.slice(0, 50)); }
  for (const m of css.matchAll(/@media[^{]*\((?:min|max)-width:\s*(\d+)px/g)) if (!['360', '600', '840'].includes(m[1])) falla(`Punto de ruptura no permitido: ${m[1]}px`, lineaDe(marca + m.index));
  for (const m of html.slice(fin).matchAll(/style="([^"]*)"/g)) revisar(m[1].replace(/\$\{[^}]*\}/g, x => 'x'.repeat(x.length)), fin + m.index + 7, 'style en JS');
  // mandamientos que se ven en el código
  for (const m of css.matchAll(/([^{}]+)\{[^{}]*border-(?:left|inline-start)(?:-\w+)?:\s*(?!0)([^;}]+)/g)) if (!/var\(--line\)/.test(m[2])) falla(`Mandamiento 1, borde izquierdo de color: ${m[1].trim().slice(0, 40)}`, lineaDe(marca + m.index));
  if ((html.match(/aria-modal/g) || []).length > 1) falla('Mandamiento 3: hay más de una ventana (aria-modal); debe existir solo #sheet', path.basename(ARCHIVO));
  if (/(?<![\w.])(?:confirm|prompt|alert)\(/.test(html.slice(fin))) falla('Mandamiento 3: usa confirm/prompt/alert del navegador', path.basename(ARCHIVO));
  // mandamientos 11 a 20
  const limpio = css.replace(/\/\*[\s\S]*?\*\//g, c => ' '.repeat(c.length));
  for (const m of limpio.matchAll(/(?:linear|radial|conic)-gradient\(|text-shadow|backdrop-filter|blur\(|drop-shadow/g)) falla(`Mandamiento 11, degradado o brillo: ${m[0]}`, lineaDe(marca + m.index));
  for (const m of limpio.matchAll(/box-shadow:([^;}]+)/g)) if (!/^(?:var\(--shadow\)|0 0 0 var\(--bw-[12]\) var\(--(?:line|fg)\)(?: inset)?)$/.test(m[1].trim())) falla(`Mandamiento 11, sombra que parece brillo: ${m[1].trim()}`, lineaDe(marca + m.index));
  for (const m of limpio.matchAll(/([^{}]+)\{[^{}]*\binfinite\b/g)) if (m[1].trim() !== '.ds.live') falla(`Mandamiento 13, algo parpadea sin estar en curso: ${m[1].trim().slice(0, 40)}`, lineaDe(marca + m.index));
  const tam = new Set([...html.matchAll(/(--fs-[\w]+):/g)].map(m => m[1])); if (tam.size > 5) falla(`Mandamiento 17, ${tam.size} tamaños de letra (máximo 5): ${[...tam].join(' ')}`, ':root');
  for (const m of limpio.matchAll(/content:"([^"]+)"/g)) if (/[^\s\w·]/.test(m[1])) falla(`Mandamiento 18, signo usado como dibujo: ${m[1]}`, lineaDe(marca + m.index));
  const js = html.slice(fin), usadas = new Set([...limpio.replace(/\{[^{}]*\}/g, '{}').replace(/url\([^)]*\)/g, '').matchAll(/\.([a-zA-Z][\w-]*)/g)].map(m => m[1]));
  for (const c of usadas) if (!new RegExp(`(?<![\\w-])${c}(?![\\w-])`).test(js)) falla(`Mandamiento 20, estilo que nadie usa: .${c}`, path.basename(ARCHIVO));
  const def = new Set([...html.matchAll(/(--[\w-]+)\s*:/g)].map(m => m[1]));
  for (const m of html.matchAll(/var\((--[\w-]+)\)/g)) if (!def.has(m[1])) falla(`Token que no existe: ${m[1]}`, lineaDe(m.index));
}

/* ---------- 2. pantallas ---------- */
const sonda = ({ letraGrande }) => {
  const out = [], px = v => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(v)), rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const cv = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
  const rgba = c => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); const d = cv.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
  const sobre = (a, b) => [0, 1, 2].map(i => a[i] * a[3] + b[i] * (1 - a[3])).concat(1);
  const fondo = el => { const st = []; for (let n = el; n; n = n.parentElement) { const c = rgba(getComputedStyle(n).backgroundColor); if (c[3] > 0) st.push(c); if (c[3] >= .999) break; } return st.reverse().reduce((b, c) => sobre(c, b), [255, 255, 255, 1]); };
  const visto = el => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden'; };
  const nom = el => (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).join('.') : el.tagName.toLowerCase()) + (el.dataset?.a ? `[${el.dataset.a}]` : '');
  const bd = document.querySelector('#bd'), raiz = bd && !bd.hidden ? bd : document.body;
  if (document.documentElement.scrollWidth > innerWidth) out.push(`La página se desborda ${document.documentElement.scrollWidth - innerWidth}px a lo ancho`);
  const letra = getComputedStyle(document.documentElement).getPropertyValue('--font').split(',')[0].replace(/["']/g, '').trim();
  if (!document.fonts.check(`16px "${letra}"`)) out.push(`No cargó la letra ${letra}`);
  const escala = ['label', 'body', 'text', 'title', 'hero'].map(k => px('--fs-' + k) * rem);
  // mandamientos 12, 14, 15, 16 y 18
  const texto = raiz.innerText, raro = texto.match(/[\u{1F000}-\u{1FAFF}\u2190-\u21FF\u25A0-\u27BF\u2B00-\u2BFF＋‹›⋮★—½]/u); if (raro) out.push(`Mandamiento 12 o 18, signo en lugar de icono: ${raro[0]} en «${texto.slice(Math.max(0, raro.index - 15), raro.index + 15).replace(/\s+/g, ' ')}»`);
  if (getComputedStyle(document.documentElement).scrollbarColor === 'auto') out.push('Mandamiento 15, la barra de deslizar no usa los colores de la app');
  raiz.querySelectorAll('button,.pgo').forEach(e => { if (visto(e) && /^(ok|aceptar|guardar|enviar|continuar|siguiente|listo|sí|no|agregar|copiar|terminar|cancelar|entrar|conectar|ignorar|exportar|importar)$/i.test(e.innerText.trim())) out.push(`Mandamiento 16, el botón no dice qué hace: «${e.innerText.trim()}»`); });
  raiz.querySelectorAll('h2,h3,b').forEach(e => { const a = e.previousElementSibling; if (!a || !visto(e) || !visto(a) || a.matches('svg,button,input,.sh,.ghead') || a.children.length || !a.innerText.trim() || /\d/.test(e.innerText)) return; const x = a.getBoundingClientRect(), y = e.getBoundingClientRect(); if (x.bottom <= y.top + 2 && parseFloat(getComputedStyle(a).fontSize) < parseFloat(getComputedStyle(e).fontSize) && Math.abs(x.left - y.left) < 2) out.push(`Mandamiento 14, frase chica encima del título: «${a.innerText.trim()}» sobre «${e.innerText.trim().slice(0, 30)}»`); });
  const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    const t = w.currentNode.textContent.trim(), el = w.currentNode.parentElement; if (!/[\p{L}\p{N}]/u.test(t) || /^(SCRIPT|STYLE|OPTION|TITLE)$/.test(el.tagName) || !visto(el)) continue;
    const s = getComputedStyle(el), q = `${nom(el)} «${t.slice(0, 24)}»`, tam = parseFloat(s.fontSize), svg = el.closest('svg');
    if (el.tagName !== 'CODE' && !s.fontFamily.replace(/["']/g, '').startsWith(letra)) out.push(`Letra distinta a ${letra}: ${nom(el)} usa ${s.fontFamily.slice(0, 30)}`);
    if (svg) continue;
    if (!escala.some(e => Math.abs(e - tam) < .3)) out.push(`Tamaño de letra fuera de la escala: ${nom(el)} ${tam}px`);
    let op = 1; for (let n = el; n; n = n.parentElement) op *= +getComputedStyle(n).opacity;
    const bg = fondo(el), c = rgba(s.color), fg = sobre([c[0], c[1], c[2], c[3] * op], bg), a = lum(fg), b = lum(bg), cr = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
    if (!el.closest('[disabled]') && cr < (tam >= 24 || tam >= 18.66 && +s.fontWeight >= 700 ? 3 : 4.5)) out.push(`Contraste bajo (${cr.toFixed(1)}:1): ${q}`);
    const rg = document.createRange(); rg.selectNodeContents(w.currentNode); const rt = rg.getBoundingClientRect();
    const caja = el.closest('button,.card,.sm,.wk div,.tag,.pill'); if (caja) { const rc = caja.getBoundingClientRect(); if (rt.right > rc.right + 1 || rt.left < rc.left - 1) if (!caja.closest('.dial') || !caja.matches('.card')) out.push(`Texto que se sale de su caja: ${q}`); }
    if (el.scrollWidth > el.clientWidth + 1 && s.overflowX === 'hidden') out.push(`Texto cortado: ${q}`);
  }
  // mandamientos 2, 3, 6 y 8 (la Guía es lectura: no se le limita el texto)
  const guia = document.querySelector('#v-guia:not([hidden])') && raiz !== bd;
  if (!guia) raiz.querySelectorAll('.hint,.small.muted').forEach(e => { if (!visto(e) || e.closest('details')) return; const n = e.innerText.trim().split(/\s+/).length; if (n > 40) out.push(`Mandamiento 2, ayuda de ${n} palabras (máximo 40 a la vista): «${e.innerText.slice(0, 30)}»`); });
  const rep = {}; raiz.querySelectorAll('.row').forEach(f => { const t = f.querySelector('.rt'), d = f.querySelector('.rd'); if (!t || !d || !visto(f)) return; const x = d.innerText.trim(); if (!x) return; if (t.innerText.startsWith(x)) out.push(`Mandamiento 2, el renglón repite su título: «${x.slice(0, 30)}»`); rep[x] = (rep[x] || 0) + 1; });
  for (const x in rep) if (rep[x] > 4) out.push(`Mandamiento 2, el mismo texto en ${rep[x]} renglones: «${x.slice(0, 30)}»`);
  if (raiz === bd) { const abre = Object.keys(ACT).filter(k => /openSheet\(|askWho\(/.test(String(ACT[k]))); raiz.querySelectorAll('[data-a]').forEach(e => { if (abre.includes(e.dataset.a)) out.push(`Mandamiento 3, una hoja abre otra hoja: ${nom(e)}`); }); }
  raiz.querySelectorAll('.tag').forEach(e => { if (!e.matches('.due,.late')) out.push(`Mandamiento 6, etiqueta en un estado normal: «${e.innerText}»`); });
  raiz.querySelectorAll('.row,.ev,.it,.pt').forEach(e => { if (!e.matches('button,a[href],label') || e.querySelector('button,a,input')) out.push(`Mandamiento 8, el renglón completo no es el botón: ${nom(e)}`); });
  if (letraGrande) return out; // con letra grande solo importa que nada se corte ni se salga
  const T = px('--touch') - .5;
  raiz.querySelectorAll('button,a,input,select,textarea,[role=button],summary').forEach(el => {
    if (!visto(el) || el.type === 'file' || el.tagName === 'A' && getComputedStyle(el).display === 'inline') return;
    const e = /checkbox|radio/.test(el.type) && el.closest('label') || el, r = e.getBoundingClientRect(), af = getComputedStyle(el, '::after');
    const alto = af.position === 'absolute' && af.content !== 'none' ? Math.max(r.height, parseFloat(af.height) || 0) : r.height;
    const largo = af.position === 'absolute' && af.content !== 'none' ? Math.max(r.width, parseFloat(af.width) || 0) : r.width;
    if (e.matches('.row,.it,.avi') && getComputedStyle(e, '::after').gridColumnStart === 'auto' && e.matches('.row')) out.push(`Flecha sin columna fija: ${nom(e)}`);
    if (alto < T || largo < T) out.push(`Zona de toque chica: ${nom(el)} ${Math.round(largo)}×${Math.round(alto)}`);
  });
  // alineación: bloques de una columna con el mismo borde izquierdo; filas de botones con la misma altura
  const hijos = p => [...p.children].flatMap(c => getComputedStyle(c).display === 'contents' ? hijos(c) : visto(c) ? [c] : []);
  const col = raiz === bd ? [] : [...document.querySelectorAll('section.view:not([hidden])')].flatMap(v => { const ps = [...v.querySelectorAll(':scope>.pane')]; return ps.length && getComputedStyle(ps[0]).display !== 'contents' ? ps : [...(getComputedStyle(v).display === 'flex' ? [v] : []), ...v.querySelectorAll('.ld-l,.ld-d,.pz:not([hidden])')].filter(e => getComputedStyle(e).display === 'flex'); });
  for (const c of col) { const h = hijos(c), x0 = Math.min(...h.map(e => e.getBoundingClientRect().left));
    h.forEach((e, i) => { const r = e.getBoundingClientRect(); if (r.left - x0 > 1) out.push(`Bloque desalineado a la izquierda: ${nom(e)} (+${Math.round(r.left - x0)}px)`); if (i) { const g = r.top - h[i - 1].getBoundingClientRect().bottom; if (g < 7.5 || g > 32.5) out.push(`Separación entre bloques fuera de 8–32: ${nom(h[i - 1])} → ${nom(e)} (${Math.round(g)}px)`); } }); }
  raiz.querySelectorAll('.chips,.supps,.dock,.choices,.swatches,.sum,.quick,.filt,.pend').forEach(f => { const filas = {}; hijos(f).forEach(e => { const r = e.getBoundingClientRect(); (filas[Math.round(r.top)] ||= []).push([e, r.height]); });
    for (const k in filas) { const a = filas[k].map(x => x[1]); if (Math.max(...a) - Math.min(...a) > 1.5) out.push(`Fila con alturas disparejas en ${nom(f)}: ${nom(filas[k][0][0])}`); } });
  return out;
};
async function revisarPantallas() {
  let chromium; try { ({ chromium } = require('playwright')); } catch (e) { falla('No está instalado Playwright: no se revisaron las pantallas', 'entorno'); return; }
  const { AHORA, datos } = require('./demo.js'), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'diseno-')), b = await chromium.launch();
  const CASOS = [['telefono', 390, 'light'], ['oscuro', 390, 'dark'], ['noche', 390, 'night'], ['chico', 360, 'light'], ['letra-grande', 390, 'light', 1.3], ['tableta', 700, 'light'], ['amplio', 1100, 'light'], ['amplio-oscuro', 1100, 'dark']];
  const caso = async ([id, ancho, tema, zoom]) => {
    const alto = ancho < 600 ? 844 : 800, cx = await b.newContext({ viewport: { width: ancho, height: alto }, colorScheme: tema === 'light' ? 'light' : 'dark', timezoneId: 'America/Mazatlan', locale: 'es-MX', reducedMotion: 'reduce' });
    await cx.addInitScript(([d, n]) => { for (const [k, v] of [['bb_data', d], ['bb_me', 'Mamá'], ['bb_night', n]]) localStorage.setItem(k, JSON.stringify(v)); }, [datos, tema === 'night' ? 'on' : 'off']);
    const p = await cx.newPage(); p.on('pageerror', e => falla('Error de código: ' + e.message, id)); await p.clock.setSystemTime(AHORA); await p.goto('file://' + ARCHIVO); await p.waitForSelector('#v-inicio>*');
    if (zoom) await p.addStyleTag({ content: `html{font-size:${zoom * 100}%}` });
    await p.evaluate(() => { B.kind = 'sheets'; S.mode = 'cloud'; S.ntfy = 'canal-de-prueba'; S.avisos = true; render(); }); // muestra también lo que solo sale sincronizado (sin red)
    await p.evaluate(() => document.fonts.ready); const mira = async donde => { for (const m of await p.evaluate(sonda, { letraGrande: !!zoom })) falla(m, id + '/' + donde); };
    const foto = async n => { await p.evaluate(() => { document.querySelector('#toasts').innerHTML = ''; }); await p.screenshot({ path: path.join(dir, `${id}-${n.replace(/\//g, '-')}.png`) }); };
    const rutas = RAICES.concat(await p.evaluate(() => [...Object.keys(PANT), ...Object.keys(GMOD)])), ve = async r => { await p.evaluate(x => { location.hash = x; }, r); await p.waitForFunction(x => S.view + (S.sub ? '/' + S.sub : '') === x, r); await p.waitForTimeout(40); };
    for (const r of rutas) { await ve(r); await mira(r); if (id === 'telefono' || RAICES.includes(r)) await foto(r); const raiz = RAICES.includes(r), cab = ancho < 600 || r.startsWith('inicio');
      if (!raiz && cab && !await p.locator('#top .atras').count()) falla('Pantalla sin botón de regresar: ' + r, id);
      if (id === 'telefono' && !LARGAS.test(r)) { await p.setViewportSize({ width: 390, height: 760 }); const a = await p.evaluate(() => document.documentElement.scrollHeight); if (a > 760) falla(`Pantalla que no cabe sin deslizar: ${r} (${a} de 760)`, id); await p.setViewportSize({ width: ancho, height: alto }); }
      if (r === 'inicio') (await p.evaluate(() => { drawDial(); const t = document.querySelector('.dtrack'), c = t.getBoundingClientRect(), x = c.x + c.width / 2, y = c.y + c.height / 2, ri = +t.dataset.r + 2, caja = e => { const g = document.createRange(); g.selectNodeContents(e); return g.getBoundingClientRect(); }, out = [];
        document.querySelectorAll('.dc>div>*').forEach(e => { const q = caja(e); if (Math.max(...[[q.left, q.top], [q.right, q.top], [q.left, q.bottom], [q.right, q.bottom]].map(a => Math.hypot(a[0] - x, a[1] - y))) > ri) out.push('Texto que toca el aro del reloj: ' + e.textContent); });
        if (!document.head.querySelector('link[rel=manifest]') || !document.head.querySelector('link[rel=apple-touch-icon]')) out.push('No se puede instalar: el manifiesto o el icono no están dentro de <head>');
        const m = [...document.querySelectorAll('#d-ring .dbadge .dg')].map(e => e.getBoundingClientRect()), borde = document.querySelector('.dial').getBoundingClientRect(), pie = document.querySelector('.dock').getBoundingClientRect();
        if (m.some(b => b.bottom > pie.top || b.top < borde.top || b.left < borde.left - 8 || b.right > borde.right + 8)) out.push('Registro del reloj fuera de su lugar');
        return out; })).forEach(m => falla(m, id));
      if (r === 'inicio' && ancho < 600 && !zoom && await p.evaluate(() => { scrollTo(0, 0); return document.querySelector('.dock').getBoundingClientRect().bottom > innerHeight - document.querySelector('.tabs').offsetHeight; })) falla('El reloj con su fila de botones no cabe sin deslizar', id); }
    if (id === 'telefono') { // regresar: del teléfono y de la app
      const en = async (r, paso) => { await p.waitForTimeout(120); const x = await p.evaluate(() => [S.view + (S.sub ? '/' + S.sub : ''), !!F]); if (x[0] !== r || x[1]) falla(`Regresar no funciona (${paso}): quedó en ${x}`, id); };
      await ve('inicio'); await ve('salud'); await p.click('#v-salud [data-v="salud/vacunas"]'); await p.click('.row[data-a=vax]'); await p.waitForTimeout(80); await p.goBack(); await en('salud/vacunas', 'cierra la hoja'); await p.goBack(); await en('salud', 'vuelve al menú');
      await p.click('#v-salud [data-v="salud/vacunas"]'); await p.click('.row[data-a=vax]'); await p.waitForTimeout(80); await p.evaluate(() => closeSheet()); await p.waitForTimeout(220); await p.goBack(); await en('salud', 'tras cerrar la hoja con su botón');
      await p.click('#v-salud [data-v="salud/citas"]'); await p.click('#top .atras'); await en('salud', 'flecha'); await ve('ajustes/avisos/ntfy'); await p.click('#top .atras'); await en('ajustes/avisos', 'flecha entrando directo'); }
    for (const t of ['resumen', 'semana']) { await p.evaluate(x => { S.logTab = x; location.hash = 'bitacora'; render(); }, t); await p.waitForTimeout(60); await mira('bitacora ' + t); if (id === 'telefono') await foto('bitacora-' + t); } await p.evaluate(() => { S.logTab = 'lista'; });
    await p.click('#t-inicio');
    for (const h of HOJAS) { await p.evaluate(x => { openSheet(x); if (x === 'diaper') { F.kind = 'poo'; renderSheet(); } }, h); await p.waitForTimeout(60); await mira('hoja ' + h); if (['telefono', 'tableta'].includes(id)) await foto('hoja-' + h); await p.evaluate(() => closeSheet()); }
    await p.waitForTimeout(200);
    if (['telefono', 'noche', 'chico'].includes(id)) { // mandamiento 19: seis días sin anotar; no se inventa cuánto lleva despierto ni cuándo le toca
      await p.clock.setSystemTime(AHORA + 6 * 864e5); await p.evaluate(() => { D.sel = null; location.hash = 'inicio'; render(); }); await p.waitForTimeout(60); await mira('sin registros recientes'); await foto('sin-registros-recientes');
      const t = (await p.locator('.dc,.dock,.now,.pend').allInnerTexts()).join(' '), x = t.match(/\d{2,} h( \d+)?( min)?|superada|Toca comer|cansancio/i); if (x) falla(`Mandamiento 19, dato inventado cuando faltan registros: «${x[0]}»`, id); }
    await cx.close(); };
  // mandamientos 7 y 10: abrir con la hoja y la letra lentas, sin y con datos guardados en el teléfono
  const carga = async guardado => {
    const id = guardado ? 'carga con datos' : 'carga sin datos', U = 'https://script.google.com/macros/s/PRUEBA/exec', cx = await b.newContext({ viewport: { width: 390, height: 844 }, timezoneId: 'America/Mazatlan', locale: 'es-MX' });
    const res = { ok: true, ver: 5, events: Object.values(datos.days).flatMap(d => Object.entries(d.events).map(([k, e]) => [k, JSON.stringify(e)])), meta: datos.meta }, espera = ms => new Promise(r => setTimeout(r, ms));
    await cx.route(U, async r => { await espera(1800); await r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(res) }).catch(() => { }); });
    await cx.route('**/*.woff2', async r => { await espera(900); await r.continue().catch(() => { }); });
    await cx.addInitScript(([d, u, g]) => { const L = (k, v) => localStorage.setItem(k, JSON.stringify(v)); L('bb_sheet', { u }); L('bb_me', 'Mamá'); L('bb_night', 'off'); if (g) L('bb_cache', { u, ver: 5, days: d.days, meta: d.meta });
      window.__cls = []; new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) __cls.push([e.value, e.sources.map(s => s.node?.className || s.node?.nodeName).slice(0, 2).join(' ')]); }).observe({ type: 'layout-shift', buffered: true }); }, [datos, U, guardado]);
    const p = await cx.newPage(); p.on('pageerror', e => falla('Error de código: ' + e.message, id)); await p.clock.setSystemTime(AHORA); await p.goto('file://' + ARCHIVO, { waitUntil: 'commit' }); await p.waitForSelector('#v-inicio>*'); await p.waitForTimeout(300);
    const esq = await p.locator('.esq').count(), txt = await p.innerText('#v-inicio'); await p.screenshot({ path: path.join(dir, (guardado ? 'carga-datos' : 'carga-vacia') + '.png') });
    if (esq !== (guardado ? 0 : 1)) falla(`Mandamiento 10, se esperaba ${guardado ? 'ver los datos guardados' : 'una sola pantalla de carga'} y hay ${esq}`, id); if (!guardado && /nacimiento/.test(await p.innerText('#top'))) falla('Mandamiento 10, el encabezado pide datos que aún no cargan', id); if (!guardado && txt.trim()) falla(`Mandamiento 10, muestra contenido falso al cargar: «${txt.trim().slice(0, 40)}»`, id);
    await p.waitForTimeout(3000); if (await p.locator('.esq').count()) falla('Mandamiento 10, la pantalla de carga no se quita', id);
    const c = await p.evaluate(() => __cls), tot = c.reduce((a, x) => a + x[0], 0); console.log(`  saltos al abrir (${id}): ${tot.toFixed(3)}`); if (tot > .1) falla(`Mandamiento 7, la pantalla salta al abrir: ${tot.toFixed(2)} (máximo 0.10) ${c.map(x => x[1]).join(' | ').slice(0, 90)}`, id);
    await cx.close(); };
  const cargas = Promise.all([carga(false), carga(true)]).catch(e => falla('La revisión se detuvo: ' + e.message.split('\n')[0], 'carga'));
  const cola = CASOS.slice(); await Promise.all([0, 1, 2, 3].map(async () => { while (cola.length) { const c = cola.shift(); try { await caso(c); } catch (e) { falla('La revisión se detuvo: ' + e.message.split('\n')[0], c[0]); } } }));
  await cargas;
  const junta = async (n, w, h, fs_) => { const p = await b.newPage({ viewport: { width: fs_.length * (w + 12) + 12, height: h } }); await p.setContent('<body style="margin:12px;display:flex;gap:12px;background:#777;align-items:flex-start">' + fs_.map(f => path.join(dir, f + '.png')).filter(f => fs.existsSync(f)).map(f => `<img style="width:${w}px" src="data:image/png;base64,${fs.readFileSync(f).toString('base64')}">`).join('')); await p.waitForTimeout(150); await p.screenshot({ path: path.join(dir, n + '.png') }); await p.close(); console.log('  ' + path.join(dir, n + '.png')); };
  console.log('Capturas para mirar:');
  await junta('telefono', 390, 868, RAICES.map(v => 'telefono-' + v));
  await junta('temas-de-salud', 390, 868, ['vacunas', 'medicinas', 'crecimiento', 'citas', 'urgencias'].map(v => 'telefono-salud-' + v));
  await junta('temas-varios', 390, 868, ['inicio-medicinas', 'guia-hoy', 'guia-desarrollo', 'ajustes-avisos', 'ajustes-sincronizacion'].map(v => 'telefono-' + v));
  await junta('hojas', 390, 868, ['diaper', 'bottle', 'breast', 'med', 'temp'].map(v => 'telefono-hoja-' + v));
  await junta('colores', 390, 868, ['oscuro-inicio', 'noche-inicio', 'oscuro-ajustes', 'chico-inicio', 'letra-grande-inicio', 'carga-vacia']);
  await junta('ancho', 700, 824, ['amplio-inicio', 'amplio-ajustes', 'tableta-inicio']);
  await b.close();
}
(async () => {
  revisarCodigo(); if (!args.includes('--codigo')) await revisarPantallas();
  if (!fallas.size) { console.log('SIN FALLAS'); return; }
  console.log(`\n${fallas.size} FALLAS`); for (const [m, d] of fallas) console.log(`- ${m}  (${[...d].slice(0, 3).join(', ')}${d.size > 3 ? ` y ${d.size - 3} más` : ''})`);
  process.exitCode = 1;
})();
