/* Solo la pagina informativa offline viene conservata: il gioco usa sempre la rete. */
const CACHE_NAME = 'linea24-offline-v1'
const offlineUrl = new URL('./offline.html', self.registration.scope).href

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.add(offlineUrl)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('linea24-offline-') && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || event.request.mode !== 'navigate' || !event.request.url.startsWith(self.registration.scope)) return
  event.respondWith(fetch(event.request).catch(async () => (await caches.match(offlineUrl)) || new Response('Connessione non disponibile. Riprova quando torni online.', {status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}})))
})
