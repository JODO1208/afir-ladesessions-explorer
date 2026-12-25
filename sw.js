// Service Worker: macht die Seite installierbar und offline nutzbar.
//   Seite und Preise: immer erst das Netz (höchstens 3 s warten), sonst die gespeicherte Fassung.
//   Schriften und Symbole: aus dem Speicher.
//   data.b64 verwaltet die Seite selbst (Cache "afir-data"); Karten- und Routendienste laufen am Service Worker vorbei.
const SHELL = "afir-shell-1", FILES = ["./", "manifest.webmanifest", "icon-192.png", "tariffs.json"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SHELL).then(c => Promise.allSettled(FILES.map(f => c.add(f)))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("afir-shell-") && k !== SHELL).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

async function networkFirst(req, key) {
  const cache = await caches.open(SHELL), old = await cache.match(key);
  const net = fetch(req).then(r => { if (r.ok) cache.put(key, r.clone()); return r; });
  if (!old) return net;
  net.catch(() => {});
  const late = new Promise(res => setTimeout(() => res(null), 3000));
  try { const r = await Promise.race([net, late]); return r && r.ok ? r : old; } catch (_) { return old; }
}
async function cacheFirst(req) {
  const cache = await caches.open(SHELL), old = await cache.match(req); if (old) return old;
  const r = await fetch(req); if (r.ok) cache.put(req, r.clone()); return r;
}
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url); if (req.method !== "GET") return;
  if (req.mode === "navigate" && url.origin === location.origin) { e.respondWith(networkFirst(req, "./")); return; }
  if (url.origin === location.origin) {
    if (url.pathname.endsWith("/tariffs.json")) e.respondWith(networkFirst(req, "tariffs.json"));
    else if (/\.(png|webmanifest)$/.test(url.pathname)) e.respondWith(cacheFirst(req));
    return;
  }
  if (url.hostname === "fonts.gstatic.com" || url.hostname === "fonts.googleapis.com") e.respondWith(cacheFirst(req));
});
