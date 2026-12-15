// Read-only static cache Service Worker for offline studying.
// Strictly caches same-origin GET static assets; never executes untrusted code.
// scripts/prerender-routes.mjs replaces the version hash and asset manifest in dist/sw.js.
const CACHE_NAME = '__TRACE_CACHE_VERSION__';
const CORE_ROUTES = [
  '/',
  '/roadmap',
  '/story',
  '/atlas',
  '/case-studies',
  '/practice',
  '/projects',
  '/revision',
  '/glossary',
  '/sources',
  '/favicon.svg',
  '/manifest.webmanifest',
];
const BUILD_ASSETS = /* __TRACE_PRECACHE_ASSETS__ */ [];

// Precache each asset individually so a single interrupted optional download
// does not brick the whole offline install, while still guaranteeing '/'.
async function precacheResilient(cache, urls) {
  let rootFailed = null;
  await Promise.allSettled(
    urls.map(async (url) => {
      try {
        const res = await fetch(url, { cache: 'reload' });
        if (!res || !res.ok) throw new Error(`HTTP ${res ? res.status : 'error'} for ${url}`);
        await cache.put(url, res);
      } catch (err) {
        if (url === '/') rootFailed = err;
      }
    })
  );
  if (rootFailed) throw rootFailed;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => precacheResilient(cache, [...new Set([...CORE_ROUTES, ...BUILD_ASSETS])]))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === '/sw.js') return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() =>
          caches
            .match(req)
            .then((hit) => hit || caches.match('/'))
            .then((fallback) => fallback || new Response('Offline', { status: 503, statusText: 'Service Unavailable' }))
        )
    );
    return;
  }

  // Cache-first for versioned static assets (JS chunks, CSS, self-hosted fonts, icons)
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          if (res.ok && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => new Response('Offline asset unavailable', { status: 503, statusText: 'Service Unavailable' }));
    })
  );
});
