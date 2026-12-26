// sempre busca a versão nova; usa a cópia guardada só se estiver sem internet
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then(r => {
    const copia = r.clone();
    if (r.ok) caches.open("jp-v1").then(c => c.put(e.request, copia));
    return r;
  }).catch(() => caches.match(e.request)));
});
