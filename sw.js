const CACHE_NAME = 'glico-mamae-v1';
const ASSETS = ['./index.html'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).catch(() => caches.match('./index.html')))
  );
});

// ── Notificações agendadas ──────────────────────────────────────────────────
self.addEventListener('message', e => {
  if (e.data?.type === 'SCHEDULE_NOTIFICATIONS') {
    // Salva os lembretes no cache para reuso
    self.lembretes = e.data.lembretes || [];
  }
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      if (list.length > 0) { list[0].focus(); return; }
      clients.openWindow('./');
    })
  );
});

// Verifica lembretes a cada minuto via periodic sync ou alarm simulado
self.addEventListener('periodicsync', e => {
  if (e.tag === 'check-reminders') {
    e.waitUntil(checkAndNotify());
  }
});

async function checkAndNotify() {
  const db = await getDB();
  const lembretes = db.lembretes || [];
  const now = new Date();
  const hhmm = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
  const dayOfWeek = now.getDay(); // 0=dom, 1=seg...

  lembretes.forEach(l => {
    if (!l.ativo) return;
    const diasMatch = l.dias.includes(dayOfWeek);
    if (diasMatch && l.horario === hhmm) {
      self.registration.showNotification('💉 GlicoMamãe', {
        body: `Hora de medir: ${l.label} — ${l.horario}`,
        icon: './icon-192.png',
        badge: './icon-192.png',
        tag: `lembrete-${l.id}`,
        renotify: true,
        requireInteraction: false,
        data: { url: './' }
      });
    }
  });
}

// Simples store via indexedDB-like usando cache
async function getDB() {
  try {
    const cache = await caches.open('glico-db');
    const resp = await cache.match('db');
    if (resp) return resp.json();
  } catch(_) {}
  return { lembretes: [] };
}
