// Panel del entrenador: lo justo para poder instalarlo como app. Siempre trae la versión nueva de internet
// (si no hay conexión, muestra la última que se abrió). Los datos nunca se guardan acá: vienen siempre del Panel.
const C = 'panel-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(C).then(k => k.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request)));
});
