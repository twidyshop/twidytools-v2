/* TwidyTools freshness worker — deliberately does not cache site files. */
const WORKER_VERSION = 'twidytools-live-2026-12-08-1';

self.addEventListener('install', event => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Always ask the deployment for the current HTML, scripts, styles and icons.
  // No Cache Storage fallback is used, so an older deployment cannot be replayed.
  event.respondWith(fetch(new Request(request, { cache: 'no-store' })));
});
