// Shows device notifications for quests and announcements, also while no page of the site is open.
// It caches nothing and handles no page requests.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  let message = {};
  try { message = event.data ? event.data.json() : {}; } catch (e) { /* shown with the default text */ }
  event.waitUntil(self.registration.showNotification(message.title || 'Phủ Hách Hòa', {
    body: message.body || 'Bạn có thông báo mới.',
    icon: '/phh-icon-192.png',
    badge: '/phh-badge-96.png',
    tag: message.tag || 'phh-quest',
    renotify: true,
    lang: 'vi',
  }));
});

self.addEventListener('notificationclick', (event) => {
  const isQuest = event.notification.tag === 'phh-quest';
  event.notification.close();
  event.waitUntil((async () => {
    const pages = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const page = pages.find((p) => p.visibilityState === 'visible') || pages[0];
    if (!page) return self.clients.openWindow('/');
    if (isQuest) page.postMessage({ type: 'phh-open-quests' });
    return page.focus();
  })());
});
