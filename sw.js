const CACHE_NAME = "thememorial-v35";
const TILE_CACHE = "thememorial-tiles-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./manifest.json",
  "https://unpkg.com",
  "https://unpkg.com"
];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(ASSETS.map((url) => cache.add(url)))
    )
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== CACHE_NAME && k !== TILE_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = e.request.url;

  // Never cache live Supabase score API calls
  if (url.includes("supabase.co")) {
    return;
  }

  // Cache-First for Esri satellite map tiles so viewed holes work offline
  if (url.includes("arcgisonline.com")) {
    e.respondWith(
      caches.open(TILE_CACHE).then((cache) =>
        cache.match(e.request).then((cached) => {
          if (cached) return cached;
          return fetch(e.request).then((netRes) => {
            if (netRes && netRes.ok) cache.put(e.request, netRes.clone());
            return netRes;
          }).catch(() => new Response("", { status: 404 }));
        })
      )
    );
    return;
  }

  // Network-First with cache fallback for core app files & Leaflet CDN
  e.respondWith(
    fetch(e.request)
      .then((netRes) => {
        if (netRes && netRes.ok && e.request.method === "GET") {
          const clone = netRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone));
        }
        return netRes;
      })
      .catch(() =>
        caches.match(e.request).then((cached) => cached || new Response("", { status: 404 }))
      )
  );
});
