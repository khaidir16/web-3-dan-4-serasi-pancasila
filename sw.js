/* Service worker SERASI: jaringan dahulu agar selalu terbaru, cache sebagai cadangan saat offline. */
const CACHE = "serasi-v3";
const ASSETS = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "css/style.css",
  "assets/logo.svg",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "assets/fonts/PlusJakartaSans.woff2",
  "assets/fonts/PlusJakartaSans-Italic.woff2",
  "js/core.js",
  "js/data.js",
  "js/ui.js",
  "js/koop.js",
  "js/rp.js",
  "js/pages.js",
  "js/lkpd.js",
  "js/modul.js",
  "js/kelas.js",
  "js/admin.js",
  "js/app.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match("index.html")))
  );
});
