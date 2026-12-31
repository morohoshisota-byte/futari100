// 電波がないときも開けるように、最後に読み込めた画面を取っておく（つねに最新を優先）
const C = 'futari100';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll([new URL('./', location).href, new URL('icon.png', location).href]))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const key = u.origin + u.pathname;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(C).then(x => x.put(key, c))); }
    return r;
  }).catch(() => caches.match(key).then(r => r || Response.error())));
});
