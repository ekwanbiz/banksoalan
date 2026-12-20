'use strict';
/* Bank Soalan Matematik: simpanan luar talian. Setiap kali fail diubah: tukar versi (tarikh-masa) di sini DAN dalam index.html (BSV, ?v=). */
const CACHE = 'banksoalan-20261220-1730';
const FILES = ["./", "index.html", "bank.css", "bank.js", "word.js", "baharu.js", "manifest.webmanifest", "icons/logo.svg", "icons/favicon-48.png", "icons/apple-180.png", "icons/icon-192.png", "icons/icon-512.png", "fonts/nunito-latin-700-normal.woff2", "fonts/nunito-latin-800-normal.woff2", "fonts/nunito-latin-900-normal.woff2", "fonts/inter-latin-400-normal.woff2", "fonts/inter-latin-600-normal.woff2", "fonts/inter-latin-700-normal.woff2", "t2.js", "t2s2.js", "t2s3.js", "t2s4.js", "t2s5.js", "t2s6.js", "t2s7.js", "t2s8.js", "t2s9.js", "t2s10.js", "t2s11.js", "t2s12.js", "t2s13.js", "t2s14.js", "t2s15.js", "t2s16.js", "t2s17.js", "t2s18.js", "t2s19.js", "t2s20.js", "t2s21.js", "t2s22.js", "t3.js", "t3s2.js", "t3s3.js", "t3s4.js", "t3s5.js", "t3s6.js", "t3s7.js", "t3s8.js", "t3s9.js", "t1.js", "t1s2.js", "t1s3.js", "t1s4.js", "t1s5.js", "t1s6.js", "t1s7.js", "t1s8.js", "t1s9.js", "t1s10.js", "t1s11.js", "t4.js", "t5.js"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
