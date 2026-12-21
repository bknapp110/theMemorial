const CACHE_NAME = "thememorial-v35";
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = e.request.url;

  // Never cache live database syncs or dynamic map tiles
  if (
    url.includes("supabase.co") ||
    url.includes("arcgisonline.com") ||
    url.includes("google.com") ||
    e.request.method !== "GET"
  ) {
    return;
  }

  // Network-First for local app files (ensures golfers always get latest bug fixes when online)
  if (url.startsWith(self.location.origin)) {
    e.respondWith(
      fetch(e.request)
        .then((networkRes) => {
          const copy = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
          return networkRes;
        })
        .catch(() => caches.match(e.request))
    );
    return;
  }

  // Cache-First for external CDN libraries (e.g., Leaflet CSS/JS, Supabase SDK)
  e.respondWith(
    caches.match(e.request).then((cachedRes) => {
      return (
        cachedRes ||
        fetch(e.request).then((networkRes) => {
          const copy = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
          return networkRes;
        })
      );
    }).catch(() => new Response("", { status: 404 }))
  );
});
