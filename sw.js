// Oyunun tamamını telefona indirir, internetsiz açar
const C = 'okey101-1.37.0-fd23a533dd';
const F = ['./', 'index.html', 'manifest.json', 'icon-180.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' }))).then(() => c.add(new Request('net.js', { cache: 'reload' })).catch(() => {}))))); // online dosyası eksikse botlu oyun yine kurulur
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('okey101-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'yukle') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || e.request.url.includes('.mp4')) return; // video telefona kaydedilmez, doğrudan ağdan akar
  e.respondWith(caches.open(C).then(async c => (e.request.mode === 'navigate' && await c.match('index.html')) || (await c.match(e.request, { ignoreSearch: true })) || fetch(e.request)));
});
