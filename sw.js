self.addEventListener('install', e => e.waitUntil(caches.open('admin-v2').then(c => c.add('admin.html')).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method === 'GET' && new URL(e.request.url).pathname.endsWith('/admin.html'))
    e.respondWith(fetch(e.request).catch(() => caches.match('admin.html')));
});