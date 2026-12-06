// Cinta · service worker: guarda la app para que abra sin conexión.
// La página siempre intenta traer la versión nueva primero; si no hay internet, usa la guardada.
const VERSION = 'cinta-v2';
const ARCHIVOS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-192.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './fonts/courier-prime-latin-400-normal.woff2',
  './fonts/courier-prime-latin-700-normal.woff2',
  './fonts/courier-prime-latin-400-italic.woff2',
  './fonts/ibm-plex-sans-latin-400-normal.woff2',
  './fonts/ibm-plex-sans-latin-500-normal.woff2',
  './fonts/ibm-plex-sans-latin-600-normal.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(claves => Promise.all(claves.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Pide a la red con un límite de tiempo, para no quedarse esperando con mala señal
function conLimite(peticion, ms) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  return fetch(peticion, {signal: ctrl.signal}).finally(() => clearTimeout(t));
}

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;

  // La página: primero la red (así llegan las actualizaciones), si falla la guardada
  if (r.mode === 'navigate') {
    e.respondWith(
      conLimite(r, 3500)
        .then(res => { const copia = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copia)); return res; })
        .catch(() => caches.match('./index.html').then(res => res || caches.match('./')))
    );
    return;
  }

  // Fuentes, íconos y demás: primero lo guardado, si no está se pide y se guarda
  e.respondWith(
    caches.match(r).then(guardado => guardado || fetch(r).then(res => {
      if (res.ok) { const copia = res.clone(); caches.open(VERSION).then(c => c.put(r, copia)); }
      return res;
    }))
  );
});
