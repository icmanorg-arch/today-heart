/* 오늘의 마음 — 오프라인 보관. 앱 파일만 기기에 보관하고, 답변은 여기에 넣지 않는다. */
const VERSION = '76c15ddd3aba';
const CACHE = 'heart2-' + VERSION;
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('heart2-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(request, {ignoreSearch: true}).then(hit => {
    if (hit) return hit;
    return fetch(request).catch(() => request.mode === 'navigate' ? caches.match('index.html') : Response.error());
  }));
});
