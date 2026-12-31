// Shows device notifications for new quests, also while no page of the site is open.
// It caches nothing and handles no page requests.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  let message = {};
  try { message = event.data ? event.data.json() : {}; } catch (e) { /* shown with the default text */ }
  event.waitUntil(self.registration.showNotification(message.title || 'Phủ Hách Hòa', {
    body: message.body || 'Bạn có nhiệm vụ mới đang chờ xác nhận.',
    icon: '/phh-icon-192.png',
    badge: '/phh-badge-96.png',
    tag: 'phh-quest',
    renotify: true,
    lang: 'vi',
  }));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil((async () => {
    const pages = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const page = pages.find((p) => p.visibilityState === 'visible') || pages[0];
    if (!page) return self.clients.openWindow('/');
    page.postMessage({ type: 'phh-open-quests' });
    return page.focus();
  })());
});
