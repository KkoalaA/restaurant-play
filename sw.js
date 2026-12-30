'use strict';

var CACHE_NAME = 'street-tea-pwa-f23da986';
var PRECACHE_URLS = [
  './',
  './index.html',
  './style.css',
  './core.js',
  './sfx.js',
  './icons-sprite.js',
  './ui.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './assets/art/batch-concept-v2.webp',
  './assets/art/brown-concept.webp',
  './assets/art/cooler-concept.webp',
  './assets/art/cream-concept.webp',
  './assets/art/enthusiast-concept.webp',
  './assets/art/enthusiast-face.webp',
  './assets/art/grape-concept.webp',
  './assets/art/jasmine-concept.webp',
  './assets/art/lemon-concept.webp',
  './assets/art/linkage-concept.webp',
  './assets/art/mixer-concept.webp',
  './assets/art/mixer-face.webp',
  './assets/art/orange-concept.webp',
  './assets/art/osmanthus-concept.webp',
  './assets/art/pearl-concept.webp',
  './assets/art/prep-concept.webp',
  './assets/art/prep-face.webp',
  './assets/art/promoter-concept.webp',
  './assets/art/promoter-face.webp',
  './assets/art/pulse-concept.webp',
  './assets/art/sales-concept.webp',
  './assets/art/sales-face.webp',
  './assets/art/service-concept.webp',
  './assets/art/service-face.webp',
  './assets/art/shaker-concept.webp',
  './assets/art/starter-concept.webp',
  './assets/art/student-concept.webp',
  './assets/art/student-face.webp',
  './assets/art/tangerine-concept.webp',
  './assets/art/veteran-concept.webp',
  './assets/art/veteran-face.webp'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(PRECACHE_URLS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE_NAME; })
            .map(function (k) { return caches.delete(k); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  var isNav = req.mode === 'navigate' || url.pathname === '/' || /\/index\.html$/.test(url.pathname);
  if (isNav) {
    event.respondWith(
      fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(req, copy);
          });
        }
        return res;
      }).catch(function () {
        return caches.match(req).then(function (cached) {
          return cached || caches.match('./index.html') || Response.error();
        });
      })
    );
    return;
  }
  event.respondWith(
    caches.match(req).then(function (cached) {
      if (cached) return cached;
      return fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(req, copy);
          });
        }
        return res;
      }).catch(function () {
        return Response.error();
      });
    })
  );
});
