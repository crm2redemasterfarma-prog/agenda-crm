// Service Worker for Agenda CRM (GitHub Pages-ready)
// Cache static assets
const CACHE_NAME = 'agenda-crm-v2';
const FILES_TO_CACHE = [
  '.',
  '/index.html',
  '/manifest.json',
  '/service-worker.js',
  '/assets/icon-192.png',
  '/assets/icon-512.png'
];

self.addEventListener('install', (evt) => {
  evt.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (evt) => {
  evt.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (evt) => {
  if (evt.request.method !== 'GET') return;
  evt.respondWith(
    caches.match(evt.request).then((r) => r || fetch(evt.request))
  );
});

// IndexedDB helper (same store structure as client)
function openEventsDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('agenda_crm_db', 1);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains('events')) {
        db.createObjectStore('events', { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function getAllEvents() {
  const db = await openEventsDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('events', 'readonly');
    const store = tx.objectStore('events');
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

function showNotificationForEvent(ev) {
  const title = ev.title || 'Evento Agenda CRM';
  const options = {
    body: ev.description || '',
    tag: ev.id,
    data: { id: ev.id }
  };
  return self.registration.showNotification(title, options);
}

self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'agenda-notifications') {
    event.waitUntil(handleNotificationsCheck());
  }
});

self.addEventListener('sync', (event) => {
  if (event.tag === 'agenda-notifications') {
    event.waitUntil(handleNotificationsCheck());
  }
});

self.addEventListener('message', (evt) => {
  if (!evt.data) return;
  if (evt.data.type === 'CHECK_NOTIFS') {
    evt.waitUntil(handleNotificationsCheck());
  }
});

async function handleNotificationsCheck() {
  try {
    const events = await getAllEvents();
    const now = Date.now();
    for (const ev of events) {
      const dt = new Date(ev.datetime).getTime();
      const notifyBefore = ev.notifyBefore || 0;
      const notifyAt = dt - notifyBefore * 60000;
      if (notifyAt <= now && !ev.notified) {
        await showNotificationForEvent(ev);
        // mark as notified in DB
        const db = await openEventsDB();
        const tx = db.transaction('events', 'readwrite');
        const store = tx.objectStore('events');
        ev.notified = true;
        store.put(ev);
      }
    }
  } catch (err) {
    console.error('SW notification error', err);
  }
}

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      if (clientList.length > 0) {
        return clientList[0].focus();
      }
      return clients.openWindow('/');
    })
  );
});
