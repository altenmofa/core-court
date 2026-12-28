// Core Court: Offline-Speicher. Die Seite kommt zuerst aus dem Netz, ohne Netz aus dem Speicher.
const CACHE = "corecourt-v12";
const SHELL = ["./", "./index.html", "./manifest.json", "./firebase-config.js", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
const MERKEN = ["fonts.googleapis.com", "fonts.gstatic.com", "www.gstatic.com"];

self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("corecourt-") && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url), eigen = url.origin === location.origin;
  if (e.request.method !== "GET" || !(eigen || MERKEN.includes(url.hostname))) return; // Datenbank und Anmeldung nie speichern
  e.respondWith((async () => {
    const c = await caches.open(CACHE), hit = await c.match(e.request, { ignoreSearch: eigen });
    if (hit && !eigen) return hit;
    try {
      const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), hit ? 4000 : 20000);
      const r = await fetch(e.request, { signal: ctrl.signal });
      clearTimeout(t);
      if (r.ok || r.type === "opaque") c.put(e.request, r.clone());
      return r;
    } catch (_) {
      return hit || (e.request.mode === "navigate" && await c.match("./index.html")) || Response.error();
    }
  })());
});
