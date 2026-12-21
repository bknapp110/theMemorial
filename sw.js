const CACHE_NAME = "thememorial-v35";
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
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = e.request.url;

  // Never cache live database calls or satellite map tiles
  if (
    e.request.method !== "GET" ||
    url.includes("supabase.co") ||
    url.includes("arcgisonline.com")
  ) {
    return;
  }

  // Network-First strategy: try fresh files first, fall back to cache offline
  e.respondWith(
    fetch(e.request)
      .then((networkRes) => {
        if (networkRes && networkRes.status === 200) {
          const resClone = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(e.request, resClone);
          });
        }
        return networkRes;
      })
      .catch(() =>
        caches.match(e.request).then((cachedRes) => {
          return cachedRes || new Response("Offline", { status: 503 });
        })
      )
  );
});
