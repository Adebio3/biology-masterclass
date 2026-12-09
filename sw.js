/* Biology Masterclass: works offline after the first sign-in. */
const V = 'bmw-s11a-2026-12-09', BINS = ["./data/core-5358ece4cd.bin", "./data/teacher-608c0a2f92.bin", "./data/student-8e179d1db2.bin", "./data/admin-2e7d445d58.bin"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(['./', './index.html'])).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET') return;
  /* Firebase's own code (fixed version) is kept for offline use */
  if (u.origin === 'https://www.gstatic.com' && u.pathname.indexOf('/firebasejs/') === 0) { e.respondWith(caches.open(V).then((c) => c.match(e.request).then((r) => r || fetch(e.request).then((n) => { if (n.ok) c.put(e.request, n.clone()); return n; })))); return; }
  if (u.origin !== location.origin) return;
  if (/\/data\/.*\.bin$/.test(u.pathname)) { e.respondWith(caches.open(V).then((c) => c.match(e.request).then((r) => r || fetch(e.request).then((n) => { if (n.ok) c.put(e.request, n.clone()); return n; })))); return; }
  e.respondWith(fetch(e.request).then((n) => { if (n.ok) caches.open(V).then((c) => c.put(e.request, n.clone())); return n; }).catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html'))));
});
