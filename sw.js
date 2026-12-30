const CACHE = 'kept-a010b1de43c9';
const FILES = ["/kept/","/kept/manifest.webmanifest","/kept/favicon.svg","/kept/icon-192.png","/kept/assets/index-qNrak5eb.js","/kept/assets/atkinson-hyperlegible-next-latin-wght-normal-C_xdwKcO.woff2","/kept/assets/familjen-grotesk-latin-wght-normal-DlJLLT2R.woff2","/kept/assets/index-78ps4IGt.css"];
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
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // Pages come from the network when there is one, so updates arrive straight away.
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.match('/kept/')));
  else if (FILES.includes(url.pathname)) e.respondWith(caches.match(url.pathname).then((hit) => hit || fetch(e.request)));
});
