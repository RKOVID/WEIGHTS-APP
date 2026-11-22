// Cache-first: l'app funziona offline in cantiere. Aumenta VERSION a ogni aggiornamento.
const VERSION = 'wr-v22';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'i18n.js', 'view3d.js', 'gru.glb', 'cervello.png', 'fonts/BarlowCondensed-600.woff2','manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});


















