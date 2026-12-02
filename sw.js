/* Hat Pixel Studio service worker.
   Pages: network first (so edits to index.html show up), cached copy when offline or slow.
   Fonts, icons, manifest: served from cache, refreshed in the background.
   Change VERSION if you change this file's logic or the asset list. */
const VERSION = 'd1c130b85c';
const CACHE = 'hat-studio-' + VERSION;
const ASSETS = [
  "./",
  "./fonts/inter-latin-400-normal.woff2",
  "./fonts/inter-latin-500-normal.woff2",
  "./fonts/inter-latin-600-normal.woff2",
  "./fonts/silkscreen-latin-400-normal.woff2",
  "./icons/apple-touch-icon.png",
  "./icons/favicon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./index.html",
  "./manifest.webmanifest",
  "./screenshots/narrow.png",
  "./screenshots/wide.png"
];
const PAGE = new URL('./index.html', self.registration.scope).href;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map((a) => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('hat-studio-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

function networkFirst(req, cacheKey) {
  return caches.open(CACHE).then((cache) => {
    const net = fetch(req).then((res) => { if (res.ok) cache.put(cacheKey, res.clone()); return res; });
    const slow = new Promise((r) => setTimeout(r, 3000)).then(() => cache.match(cacheKey));
    return Promise.race([net.catch(() => cache.match(cacheKey)), slow.then((hit) => hit || net)])
      .then((res) => res || cache.match(cacheKey))
      .then((res) => res || new Response('Offline and not cached yet.', { status: 503, headers: { 'Content-Type': 'text/plain' } }));
  });
}

function cacheFirst(req) {
  return caches.open(CACHE).then((cache) => cache.match(req, { ignoreSearch: true }).then((hit) => {
    const net = fetch(req).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
}

self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  if (req.mode === 'navigate' || url.pathname.endsWith('/index.html')) e.respondWith(networkFirst(req, PAGE));
  else e.respondWith(cacheFirst(req));
});
