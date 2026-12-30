const CACHE = 'kept-2cb6e5895ba2';
const FILES = ["/kept/","/kept/manifest.webmanifest","/kept/favicon.svg","/kept/icon-192.png","/kept/assets/index-BqMSmrZr.js","/kept/assets/atkinson-hyperlegible-next-latin-wght-normal-C_xdwKcO.woff2","/kept/assets/familjen-grotesk-latin-wght-normal-DlJLLT2R.woff2","/kept/assets/index-BudiytXi.css"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((all) => Promise.all(all.filter((k) => k.startsWith('kept-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('push', (e) => {
  let m = {};
  try { m = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(m.title || 'Kept', { body: m.body || '', tag: m.title, icon: '/kept/icon-192.png' }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window' }).then((all) => (all[0] ? all[0].focus() : self.clients.openWindow('/kept/'))),
  );
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // Pages come from the network when there is one, so updates arrive straight away.
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.match('/kept/')));
  else if (FILES.includes(url.pathname)) e.respondWith(caches.match(url.pathname).then((hit) => hit || fetch(e.request)));
});
