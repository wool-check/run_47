const CACHE_NAME = 'run-game-v4';
const urlsToCache = [
  './',
  './index.html',
  './assets/run1.png',
  './assets/run2.png',
  './assets/run3.png',
  './assets/run4.png',
  './assets/run5.png',
  './assets/background.png',
  './assets/obstacle.png',
  './assets/obstacle-tall.png',
  './assets/heart.png',
  './assets/life-item.png',
  './assets/smoke.png',
  './assets/start.png',
  './assets/jump.mp3',
  './assets/damage.mp3',
  './assets/heal.mp3',
  './assets/gameover.mp3',
  './assets/game_start.mp3'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
