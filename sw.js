// Service worker: makes the game work offline.
//
// TO SHIP AN UPDATE: change VERSION below (e.g. 'v2'), then redeploy.
// Players get an "Update available, tap to refresh" message on their next visit.

const VERSION = 'v7';
const CACHE = `arrow-escape-${VERSION}`;

// Every file the app needs, relative to this file, so it works from a sub-folder too.
const ASSETS = [
  './',
  'index.html',
  'privacy.html',
  'manifest.webmanifest',
  'css/style.css',
  'js/main.js',
  'js/rng.js',
  'js/art.js',
  'js/art-kit.js',
  'js/art-animals.js',
  'js/art-things.js',
  'js/art-people.js',
  'js/art-scenes.js',
  'js/levels.js',
  'js/generator.js',
  'js/arrows.js',
  'js/jigsaw.js',
  'js/audio.js',
  'js/storage.js',
  'js/ui.js',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
];

self.addEventListener('install', (event) => {
  // { cache: 'reload' } skips the browser's HTTP cache so we store fresh copies.
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS.map((url) => new Request(url, { cache: 'reload' }))))
  );
  // No skipWaiting() here: the page shows a toast and asks first (see below).
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('arrow-escape-') && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes('/.well-known/')) return; // always from the network

  // The privacy policy must always be the latest version: network first,
  // saved copy only when offline. (`cache: 'no-cache'` also skips the browser's
  // HTTP cache, so an edit shows up immediately.)
  if (url.pathname.endsWith('/privacy.html')) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await fetch(req, { cache: 'no-cache' });
        if (res.ok && res.type === 'basic') cache.put(req, res.clone());
        return res;
      } catch (err) {
        const saved = await cache.match(req, { ignoreSearch: true });
        if (saved) return saved;
        throw err;
      }
    })());
    return;
  }

  // Cache first for app files; fall back to the network (and keep a copy).
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok && res.type === 'basic') cache.put(req, res.clone());
      return res;
    } catch (err) {
      // Offline and not cached: for page loads, show the game.
      if (req.mode === 'navigate') {
        const shell = await cache.match('index.html');
        if (shell) return shell;
      }
      throw err;
    }
  })());
});
