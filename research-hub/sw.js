// SAFAR Research Hub service worker: makes the hub installable and lets it open without a connection.
// Data itself lives in Firestore, which keeps its own offline copy; this file only caches the app's files.
const V = 'safar-hub-v5';
const SHELL = ['./', 'index.html', 'firebase-config.js', 'firebase-adapter.js', 'manifest.webmanifest',
  'img/seal.png', 'img/logo-white.png', 'img/emblem-96.png', 'img/icon-192.png', 'img/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const put = (req, res) => { if (res && res.ok) { const c = res.clone(); caches.open(V).then(x => x.put(req, c)); } return res; };

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const same = u.origin === location.origin;
  // Firebase SDK files are versioned and never change: cache first.
  if (u.hostname === 'www.gstatic.com' && u.pathname.startsWith('/firebasejs/')) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => put(r, res))));
    return;
  }
  // Fonts: cache first, refresh in the background.
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.match(r).then(m => { const f = fetch(r).then(res => put(r, res)).catch(() => m); return m || f; }));
    return;
  }
  if (!same) return; // everything else (sign-in, database) goes straight to the network
  // The hub's own files: network first so updates arrive at once; the cache when offline.
  e.respondWith(fetch(r).then(res => put(r, res)).catch(() =>
    caches.match(r).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
