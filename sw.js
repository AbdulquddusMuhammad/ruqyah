const SHELL_CACHE = 'ruqyah-shell-v3';
const DATA_CACHE = 'ruqyah-data-v1';
const FONTS_CACHE = 'ruqyah-fonts-v1';
const ACTIVE_CACHES = new Set([SHELL_CACHE, DATA_CACHE, FONTS_CACHE]);

const SHELL_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-32.png',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(cache => cache.addAll(SHELL_ASSETS))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => !ACTIVE_CACHES.has(k)).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response && (response.ok || response.type === 'opaque')) {
    cache.put(request, response.clone());
  }
  return response;
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  const networkPromise = fetch(request).then(response => {
    if (response && (response.ok || response.type === 'opaque')) {
      cache.put(request, response.clone());
    }
    return response;
  }).catch(() => undefined);
  return cached || networkPromise;
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Quran JSON API: immutable text, cache-first.
  if (url.origin === 'https://quran-json.risanb.com') {
    event.respondWith(cacheFirst(request, DATA_CACHE));
    return;
  }

  // Google Fonts stylesheets (SWR) and font files (cache-first).
  if (url.origin === 'https://fonts.googleapis.com') {
    event.respondWith(staleWhileRevalidate(request, FONTS_CACHE));
    return;
  }
  if (url.origin === 'https://fonts.gstatic.com') {
    event.respondWith(cacheFirst(request, FONTS_CACHE));
    return;
  }

  // Same-origin navigation: serve app shell with offline fallback.
  if (url.origin === self.location.origin) {
    if (request.mode === 'navigate') {
      event.respondWith(
        fetch(request)
          .then(async response => {
            if (response && response.ok) {
              const cache = await caches.open(SHELL_CACHE);
              cache.put('./index.html', response.clone());
            }
            return response;
          })
          .catch(async () => {
            const cache = await caches.open(SHELL_CACHE);
            return (await cache.match('./index.html')) || (await cache.match('./'));
          })
      );
      return;
    }

    event.respondWith(cacheFirst(request, SHELL_CACHE));
  }
});
