const CACHE_NAME = 'educstars-v3';
const STATIC_ASSETS = [
  './',
  'index.html',
  'talents.html',
  'poles.html',
  'classements.html',
  'equipe.html',
  'blog.html',
  'inscription.html',
  'manifest.json',
  'css/style.css',
  'js/data.js',
  'js/app.js',
  'images/Logo.png',
  'images/icon-192.png',
  'images/icon-512.png',
  'images/icon-maskable-512.png',
  'images/gaming.png',
  'images/SAVE_20260818_011025.jpg',
  'images/SAVE_20260818_011016.jpg',
  'images/talent_football.jpg',
  'images/talent_foot_kevin.jpg',
  'images/talent_foot_samira.jpg',
  'images/talent_gaming.jpg',
  'images/talent_gaming_flora.jpg',
  'images/talent_danse.jpg',
  'images/talent_danse_romaric.jpg'
];

// Installation & Pre-caching
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch((err) => {
        console.warn('Some assets could not be cached on install:', err);
      });
    })
  );
  self.skipWaiting();
});

// Activation & Old Cache Clean-up
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

// Fetch Strategy: Network First for HTML pages, Cache First for Static Assets
self.addEventListener('fetch', (event) => {
  const request = event.request;

  // Ignore non-GET requests
  if (request.method !== 'GET') return;

  // For HTML navigations: Network First with Cache Fallback
  if (request.mode === 'navigate' || request.headers.get('accept')?.includes('text/html')) {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
          }
          return networkResponse;
        })
        .catch(() => {
          return caches.match(request).then((cachedResponse) => {
            return cachedResponse || caches.match('index.html');
          });
        })
    );
    return;
  }

  // For static assets (CSS, JS, Images, Fonts): Stale-While-Revalidate
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const fetchPromise = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
          }
          return networkResponse;
        })
        .catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    })
  );
});
