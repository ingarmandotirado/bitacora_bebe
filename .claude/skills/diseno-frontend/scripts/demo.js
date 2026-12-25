// Datos ficticios para revisar el diseño. No usar registros reales: el repositorio es público.
const H = 3600000, M = 60000, AHORA = Date.UTC(2030, 0, 15, 22, 5); // 15:05 en Mazatlán
const clave = t => new Date(t - 7 * H).toISOString().slice(0, 10);
const days = {}; let n = 0;
const ev = e => { const k = clave(e.t); (days[k] = days[k] || { date: k, events: {} }).events['demo' + n++] = Object.assign({ by: n % 3 ? 'Mamá' : 'Papá' }, e); };
for (let d = 0; d < 9; d++) {
  const b = AHORA - d * 24 * H, en = (h, m = 0) => b - (15 * 60 + 5 - h * 60 - m) * M; // hora local de ese día
  const s = (a, z) => { if (z < AHORA) ev({ type: 'sleep', t: a, end: z, place: 'Cuna / moisés' }); };
  const p = (t, l, r) => { if (t < AHORA) ev({ type: 'breast', t, end: t + (l + r) * M, L: l, R: r, first: 'L', last: r ? 'R' : 'L' }); };
  s(en(0, 20), en(3, 10)); p(en(3, 15), 14, 9); s(en(3, 50), en(6, 30)); p(en(6, 35), 16, 0); s(en(8, 5), en(9, 40)); p(en(9, 45), 12, 11);
  s(en(10, 50), en(12, 20)); p(en(12, 25), 15, 6); s(en(13, 10), en(14, 20)); if (d) { p(en(15, 30), 10, 10); s(en(16, 20), en(17, 50)); s(en(21, 10), en(23, 50)); }
  if (en(18) < AHORA) ev({ type: 'bottle', t: en(18), ml: 90, milk: 'materna' });
  ev({ type: 'diaper', t: en(6, 50), pee: true }); ev({ type: 'diaper', t: en(9, 50), pee: true, poo: true, color: 'mostaza', texture: 'Grumosa' }); ev({ type: 'diaper', t: en(14, 30), pee: true });
}
module.exports = { AHORA, datos: { days, meta: {
  profile: { name: 'Bebé de Prueba', birth: '2029-12-06', birthTime: '08:00', ga: 38.2, bw: '3.000', bl: '49', bh: '34' },
  growth: { a: { date: '2029-12-20', peso: '3.300', talla: '50' }, b: { date: '2030-01-10', peso: '4.100', talla: '53', pc: '37' } },
  vaccines: { bcg: { date: '2029-12-07' } },
  prefs: { meds: { a: { n: 'Vitamina D', dose: '400 UI', how: 'hora', at: '09:00', start: '2030-01-10' }, b: { n: 'Gotas', dose: '5 gotas', how: 'prn' }, c: { n: 'Crema', how: 'panal' } } },
  health: { citas: { q: { title: 'Revisión', date: '2030-01-16', time: '10:00' } }, visits: { v: { kind: 'Consulta', date: '2030-01-08', title: 'Control' } }, checks: {} },
  claude: { note: { text: 'Esta es una nota de prueba para revisar cómo se acomoda un texto de dos o tres líneas en la tarjeta.', at: AHORA - 2 * H }, answers: {} } } } };
