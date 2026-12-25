// Permite instalar la app y abrirla sin internet. Siempre busca primero la versión nueva; la copia guardada solo se usa si no hay red o tarda más de 4 s.
const COPIA = 'bitacora-v2', ARCHIVOS = ['./', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(COPIA).then(c => c.addAll(ARCHIVOS))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), pagina = e.request.mode === 'navigate';
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // la hoja de Google y las letras van directo
  const clave = pagina ? './' : e.request, guardada = () => caches.match(clave);
  const red = fetch(pagina ? u.href.split('#')[0] : e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(COPIA).then(c => c.put(clave, k))); } return r; });
  e.respondWith(Promise.race([red, new Promise(ok => setTimeout(ok, 4000))]).catch(() => null).then(async r => r || (await guardada()) || red));
});
