/* ==========================================================================
   iPhone Toolkit Việt Nam — Service Worker (Offline PWA Support)
   - HTML/CSS/JS/manifest: stale-while-revalidate (trả cache ngay để mở nhanh
     + offline, đồng thời tải bản mới ở nền cho lần mở sau — không kẹt bản cũ)
   - data/tools.json: network-first kèm fallback cache / dữ liệu mẫu
   - Icon/ảnh: cache-first
   - Không precache ảnh demo/OG nặng; ảnh showcase chỉ cache khi đã xem
   ========================================================================== */

const STATIC_CACHE = 'iphone-toolkit-static-v11';
const DATA_CACHE = 'iphone-toolkit-data-v11';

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

function isAppShellRequest(request, requestUrl) {
  if (request.mode === 'navigate') return true;
  return /\.(?:html|css|js|webmanifest)$/.test(requestUrl.pathname);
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

async function staleWhileRevalidate(request, event) {
  const cache = await caches.open(STATIC_CACHE);
  const cached = await caches.match(request, { ignoreSearch: true });
  const networkPromise = fetch(request)
    .then((networkResponse) => {
      if (networkResponse && networkResponse.ok && networkResponse.type === 'basic') {
        cache.put(request, networkResponse.clone());
      }
      return networkResponse;
    })
    .catch(() => null);

  if (cached) {
    // Cập nhật nền cho lần mở sau; không chặn phản hồi hiện tại.
    if (event) event.waitUntil(networkPromise);
    return cached;
  }

  const networkResponse = await networkPromise;
  if (networkResponse) return networkResponse;

  if (request.mode === 'navigate') {
    const fallbackIndex = await caches.match('./index.html');
    if (fallbackIndex) return fallbackIndex;
  }
  throw new Error('Ngoại tuyến và chưa có bộ nhớ đệm cho tài nguyên này.');
}

async function cacheFirstStatic(request) {
  const cached = await caches.match(request, { ignoreSearch: true });
  if (cached) {
    return cached;
  }

  const networkResponse = await fetch(request);
  if (networkResponse && networkResponse.ok && networkResponse.type === 'basic') {
    const staticCache = await caches.open(STATIC_CACHE);
    staticCache.put(request, networkResponse.clone());
  }
  return networkResponse;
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

  if (isAppShellRequest(request, requestUrl)) {
    event.respondWith(staleWhileRevalidate(request, event));
    return;
  }

  event.respondWith(cacheFirstStatic(request));
});
