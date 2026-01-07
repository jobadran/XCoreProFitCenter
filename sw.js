const CACHE = "xcore-pwa-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./assets/promo.mp4",
  "./assets/Small_01.jpg","./assets/Small_02.jpg","./assets/Small_03.jpg",
  "./assets/Big_01.jpg","./assets/Big_02.jpg","./assets/Big_03.jpg",
  "./assets/icon-192.png","./assets/icon-512.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});