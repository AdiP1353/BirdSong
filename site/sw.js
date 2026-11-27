// The phone app used to live at the root of this site and installed a service worker here (sw.js) that cached it.
// The app now lives at app/ and the root is the showcase page. This replacement removes the old worker and its
// caches, then reloads open pages, so returning visitors see the showcase instead of a cached copy of the old app.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(client.url);
  })());
});
