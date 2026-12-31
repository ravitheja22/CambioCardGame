/* Cambio service worker — offline solo play (airplane mode).
   Cache version is stamped by build.py from a hash of the app sources, so
   every push gets a fresh cache. index.html is stale-while-revalidate:
   an online reload serves the cached game instantly and fetches the newest
   build in the background, so the next load is current — never stuck. */
const CACHE = "cambio-500eb65ba8ed";
const PRECACHE = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg"];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith("cambio-") && k !== CACHE)
            .map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // PeerJS/TURN: network only

  const isIndex = req.mode === "navigate" ||
    url.pathname.endsWith("/") || url.pathname.endsWith("/index.html");

  if (isIndex) {
    event.respondWith(
      caches.open(CACHE).then(async cache => {
        const cached = (await cache.match("./index.html")) ||
                       (await cache.match("./"));
        const network = fetch(req)
          .then(res => {
            if (res.ok) cache.put("./index.html", res.clone());
            return res;
          })
          .catch(() => cached);
        return cached || network;
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(cached => cached || fetch(req).then(res => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(cache => cache.put(req, copy));
      }
      return res;
    }))
  );
});
