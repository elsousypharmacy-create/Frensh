// App worker for the weekly French pages.
// Pages (HTML) are network-first so new content shows up; audio, images and fonts are cache-first
// so a week that was opened once keeps working without internet.
const SHELL = 'fr-shell-v2';
const MEDIA = 'fr-media-v1';
const CORE = ['./', 'index.html', 'manifest.json', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => ![SHELL, MEDIA].includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/') || url.pathname.endsWith('.json');

  if (isPage && url.origin === location.origin) {
    e.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(SHELL).then((c) => c.put(req, copy)); return res; })
        .catch(() => caches.match(req).then((r) => r || caches.match('index.html')))
    );
    return;
  }

  // Audio: the browser asks for byte ranges (Range header). Safari/iPad refuses to play
  // unless it gets a proper 206 partial answer, so slice the cached file ourselves.
  if (url.origin === location.origin && url.pathname.endsWith('.mp3')) {
    e.respondWith(audio(req));
    return;
  }

  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(MEDIA).then((c) => c.put(req, copy)); }
      return res;
    }))
  );
});

async function audio(req) {
  const key = req.url.split('#')[0];
  const c = await caches.open(MEDIA);
  let res = await c.match(key);
  if (!res) {
    let net;
    try { net = await fetch(key); } catch (err) { return Response.error(); }
    if (net.status !== 200) return net;
    c.put(key, net.clone()).catch(() => {});
    res = net;
  }
  const range = req.headers.get('range');
  if (!range) return res;
  const buf = await res.arrayBuffer();
  const size = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(range);
  let start = 0, end = size - 1;
  if (m) {
    if (m[1] === '' && m[2] !== '') start = Math.max(0, size - +m[2]);
    else { start = +m[1] || 0; if (m[2] !== '') end = Math.min(+m[2], size - 1); }
  }
  if (start >= size) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${size}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes',
    },
  });
}
