// Önceki sürümün önbelleğini temizler ve kendini kaldırır. Yeni sitede servis çalışanı kullanılmaz.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('kombi724')).map((k) => caches.delete(k)));
    await self.registration.unregister();
  })());
});
