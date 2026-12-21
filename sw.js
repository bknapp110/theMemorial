const CACHE_NAME = "thememorial-v20";
const ASSETS = ["./", "./index.html", "./style.css", "./app.js", "./manifest.json"];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
});

self.addEventListener("fetch", (e) => {
  if (
    e.request.url.includes("supabase.co") ||
    e.request.url.includes("arcgisonline.com") ||
    e.request.url.includes("google.com") ||
    e.request.url.includes("jsdelivr.net")
  ) {
    return;
  }
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request)).catch(() => new Response("", { status: 404 }))
  );
});