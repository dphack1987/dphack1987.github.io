/* ============================================================
   MAPA TURÍSTICO DEL QUINDÍO — Service Worker v2 (Fase 2 PWA)
   Estrategia:
   - Navegaciones: network-first con fallback a caché (offline)
   - Estáticos same-origin (css/js/img/fonts): stale-while-revalidate
   - Cross-origin (CDN, OSM, fuentes Google): solo caché bajo demanda, sin precache
   ============================================================ */

const VERSION = 'mtq-v3';
const STATIC_CACHE = `${VERSION}-static`;
const PAGES_CACHE = `${VERSION}-pages`;

const PRECACHE = [
  '/',
  '/index.html',
  '/assets/css/main.css',
  '/assets/css/evolution.css',
  '/assets/js/app.js',
  '/assets/js/nav.js',
  '/assets/js/datos.js',
  '/assets/js/map-data.geojson',
  '/assets/js/hero-slides.js',
  '/assets/js/i18n.js',
  '/assets/js/image-paths.js',
  '/assets/js/geolocation-content.js',
  '/assets/vendor/quicklink/quicklink.umd.js',
  '/manifest.webmanifest',
  '/favicon-192x192.png',
  '/favicon-32x32.png',
  '/favicon.ico'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => cache.addAll(PRECACHE).catch(() => undefined))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((k) => k !== STATIC_CACHE && k !== PAGES_CACHE)
          .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;

  // Navegaciones: network-first con fallback offline
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(PAGES_CACHE).then((c) => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() =>
          caches.match(req).then((hit) => hit || caches.match('/index.html'))
        )
    );
    return;
  }

  // Estáticos same-origin: stale-while-revalidate
  if (sameOrigin) {
    event.respondWith(
      caches.match(req).then((hit) => {
        const network = fetch(req)
          .then((res) => {
            if (res && res.status === 200) {
              const copy = res.clone();
              caches.open(STATIC_CACHE).then((c) => c.put(req, copy)).catch(() => {});
            }
            return res;
          })
          .catch(() => hit);
        return hit || network;
      })
    );
    return;
  }

  // Cross-origin: solo si ya está en caché, si no dejar pasar (sin romper CDN)
  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req))
  );
});
