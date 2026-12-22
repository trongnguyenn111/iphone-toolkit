/* ==========================================================================
   iPhone Toolkit Việt Nam — Service Worker (Offline PWA Support)
   - Cache-first cho tài nguyên tĩnh (HTML, CSS, JS, Manifest, Icon, Sample JSON)
   - Network-first kèm fallback cache / dữ liệu mẫu cho data/tools.json
   ========================================================================== */

const STATIC_CACHE = 'iphone-toolkit-static-v10';
const DATA_CACHE = 'iphone-toolkit-data-v10';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './assets/style.css',
  './assets/app.js',
  './assets/scroll.css',
  './assets/liquid.css',
  './assets/scroll.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-maskable.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './data/tools.json',
  './data/tools.sample.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== STATIC_CACHE && key !== DATA_CACHE)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

function isPrimaryToolsDataRequest(requestUrl) {
  return requestUrl.pathname.endsWith('/data/tools.json') || requestUrl.pathname === '/data/tools.json';
}

async function networkFirstToolsData(request) {
  const dataCache = await caches.open(DATA_CACHE);
  try {
    const networkResponse = await fetch(request);
    if (networkResponse && networkResponse.ok) {
      dataCache.put(request, networkResponse.clone());
      return networkResponse;
    }
    if (networkResponse && networkResponse.status === 404) {
      return networkResponse;
    }
    const cachedLive = await dataCache.match(request);
    if (cachedLive) {
      return cachedLive;
    }
    return networkResponse;
  } catch (_) {
    const cachedLive = await dataCache.match(request);
    if (cachedLive) {
      return cachedLive;
    }
    const precached = await caches.match(request, { ignoreSearch: true });
    if (precached) {
      return precached;
    }
    const sampleFallback = await caches.match('./data/tools.sample.json');
    if (sampleFallback) {
      return sampleFallback;
    }
    return new Response(
      JSON.stringify({ error: 'Ngoại tuyến và chưa có bộ nhớ đệm dữ liệu.' }),
      {
        status: 503,
        headers: { 'Content-Type': 'application/json; charset=utf-8' }
      }
    );
  }
}

async function cacheFirstStatic(request) {
  const cached = await caches.match(request, { ignoreSearch: true });
  if (cached) {
    return cached;
  }

  try {
    const networkResponse = await fetch(request);
    if (networkResponse && networkResponse.ok && networkResponse.type === 'basic') {
      const staticCache = await caches.open(STATIC_CACHE);
      staticCache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (err) {
    if (request.mode === 'navigate') {
      const fallbackIndex = await caches.match('./index.html');
      if (fallbackIndex) {
        return fallbackIndex;
      }
    }
    throw err;
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) return;

  if (isPrimaryToolsDataRequest(requestUrl)) {
    event.respondWith(networkFirstToolsData(request));
    return;
  }

  event.respondWith(cacheFirstStatic(request));
});
