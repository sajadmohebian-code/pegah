// سرویس‌ورکر ساده: پوسته‌ی برنامه را برای باز شدن سریع نگه می‌دارد؛ داده‌ها همیشه از اینترنت می‌آیند.
const C = "pegah-v1", SHELL = ["./", "index.html", "logo.png", "manifest.json"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x != C).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;                       // درخواست‌های Adafruit را دست نمی‌زنیم
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request)));
});
