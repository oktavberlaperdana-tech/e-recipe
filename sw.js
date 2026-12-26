var N = 'e-recipe-1', F = ['./', 'manifest.webmanifest', 'ikon-192.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(N).then(function (c) { return c.addAll(F); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x !== N; }).map(function (x) { return caches.delete(x); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { if (r.ok) { var s = r.clone(); caches.open(N).then(function (c) { c.put(e.request, s); }); } return r; }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});
