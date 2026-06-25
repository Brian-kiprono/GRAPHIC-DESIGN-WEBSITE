// Service Worker for offline caching
const CACHE_NAME = 'brian-portfolio-v1';
const urlsToCache = [
  '/',
  '/brian.jpg',
  '/Brian-Kiprono-CV.pdf.pdf',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});
