const CACHE = "brora-map-cache-v2";
const FILES = ["./", "./index.html", "./style.css", "./map.js", "./images/icon-192.png", "./images/icon-512.png"];

self.addEventListener("install", event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("brora-map-cache") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Try the network first so updates show; fall back to the saved copy when offline
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const sameSite = new URL(event.request.url).origin === self.location.origin;
  event.respondWith(
    fetch(event.request, sameSite ? { cache: "no-cache" } : undefined)
      .then(response => {
        if (sameSite && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
