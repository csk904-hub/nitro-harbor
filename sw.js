/* 한 번 연 뒤에는 인터넷 없이도 열린다. 담아 둔 것을 바로 보여 주고, 뒤에서 새 판을 받아 다음에 열 때 쓴다 */
const BOX = 'nitro-harbor', FILES = ['./', 'app.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
addEventListener('install', e => e.waitUntil(caches.open(BOX).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request.url.split('#')[0];
  e.respondWith(caches.open(BOX).then(async c => {
    const old = await c.match(key), get = fetch(key, { cache: 'no-cache' }).then(r => { if (r.ok) return c.put(key, r.clone()).then(() => r); return r; });
    if (!old) return get; e.waitUntil(get.catch(() => {})); return old;
  }));
});
