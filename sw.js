// naturbo Bautagebuch: App auch ohne Internet starten.
// Mit Netz kommt immer die neueste Version (bei schlechtem Netz nach 4 s die gespeicherte). Daten liegen nicht hier, sondern im Gerätespeicher der App.
const CACHE = 'naturbo-app-v1';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // OneDrive, KI usw. nie aus dem Cache
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    const cached = await c.match(e.request, { ignoreSearch: true });
    if (!cached) return net;
    // Netz zuerst, aber nicht ewig warten
    return Promise.race([net.catch(() => cached), new Promise(res => setTimeout(() => res(cached), 4000))]);
  })());
});
