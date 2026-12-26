'use strict';
// Only public static resources within this application's registered scope are cached.
const ROOT = new URL(self.registration.scope);
const PREFIX = "ckmyapps-pwa-word-cross-" + encodeURIComponent(ROOT.pathname) + '-';
const CACHE = PREFIX + '20261227-1';
const HOME = new URL('./', ROOT).href;
const INDEX = new URL('./index.html', ROOT).href;
const FILES = [
  "manifest.webmanifest",
  "favicon.ico",
  "extra.css",
  "puzzles.js",
  "model.js?v=0.2.2",
  "history.js",
  "app.js?v=0.2.2",
  "qr.webp",
  "logo.png",
  "grid-mark.webp",
  "icons/icon-1024.png",
  "icons/icon-120.png",
  "icons/icon-128.png",
  "icons/icon-144.png",
  "icons/icon-152.png",
  "icons/icon-16.png",
  "icons/icon-167.png",
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-256.png",
  "icons/icon-32.png",
  "icons/icon-384.png",
  "icons/icon-48.png",
  "icons/icon-512.png",
  "icons/icon-64.png",
  "icons/icon-72.png",
  "icons/icon-76.png",
  "icons/icon-96.png",
  "icons/maskable-512.png"
].map(path => new URL(path, ROOT).href);
const STATIC = new Set(FILES);
const PRECACHE = [HOME, INDEX, ...FILES];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(PRECACHE.map(url => new Request(url, {cache: 'reload'})))));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if ((name.startsWith(PREFIX)) && name !== CACHE) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('authorization') || request.headers.has('range')) return;
  const url = new URL(request.url);
  if (url.origin !== ROOT.origin || !url.pathname.startsWith(ROOT.pathname)) return;
  const isPage = request.mode === 'navigate' && (url.pathname === ROOT.pathname || url.pathname === new URL(INDEX).pathname);
  if (!isPage && !STATIC.has(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = isPage ? (url.pathname === ROOT.pathname ? HOME : INDEX) : url.href;
    try {
      const fresh = await fetch(request);
      if (fresh.ok && fresh.status === 200 && !fresh.redirected && (!isPage || !url.search)) {
        try { await cache.put(key, fresh.clone()); } catch (_) {}
      }
      return fresh;
    } catch (_) {
      const saved = await cache.match(key);
      return saved || (isPage ? new Response('This app is not saved for offline use yet. Connect to the internet and try again.', {status:503, headers:{'Content-Type':'text/plain; charset=utf-8'}}) : Response.error());
    }
  })());
});
