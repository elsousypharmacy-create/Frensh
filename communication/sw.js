const CACHE_NAME = 'sousi-comm-a1-v27';
const PRECACHE = [
  './',
  './index.html',
  './styles.css?v=27',
  './app.js?v=27',
  './data/units.js?v=27',
  './data/full_g1.js?v=27',
  './data/full_g2.js?v=27',
  './data/full_g3.js?v=27',
  './data/full_g4.js?v=27',
  './data/full_g5.js?v=27',
  './data/full_g6.js?v=27',
  './data/full_g7.js?v=27',
  './data/full_g8.js?v=27',
  './data/pronunciation.js?v=27',
  './data/verbs.js?v=27',
  './data/seance_audio.js?v=27',
  './manifest.json',
  './logo.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;
  const scopePath = new URL(self.registration.scope).pathname;
  if (!reqUrl.pathname.startsWith(scopePath)) return;

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
