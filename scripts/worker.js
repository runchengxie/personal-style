// key and urls are injected from the finished static build.
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(key);
      try {
        for (let i = 0; i < urls.length; i += 12)
          await cache.addAll(urls.slice(i, i + 12).map((url) => new Request(url, { cache: 'reload' })));
      } catch (error) {
        await caches.delete(key);
        throw error;
      }
    })(),
  );
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) {
        if (name.startsWith('personal-style-v1-') && name !== key) await caches.delete(name);
      }
      await self.clients.claim();
    })(),
  );
});
const allowed = new Set(urls);
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (
    event.request.method !== 'GET' ||
    url.origin !== self.location.origin ||
    !allowed.has(url.pathname)
  )
    return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(key);
      const hit = await cache.match(url.pathname);
      if (hit) return hit;
      return fetch(event.request);
    })(),
  );
});
