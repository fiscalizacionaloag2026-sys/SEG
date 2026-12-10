/* SEG Fiscalización Pro — trabajador de servicio: la app abre y funciona sin internet. */
const VERSION = 'seg-202612092155';
const ARCHIVOS = ['./', 'index.html', 'css/app.css?v=202612092155', 'js/app.js?v=202612092155', 'config-servidor.js?v=202612092155', 'manifest.webmanifest',
  'img/logo.png', 'img/plano.jpg', 'img/icono-192.png', 'img/icono-512.png', 'img/icono-180.png',
  'vendor/pdf.min.js', 'vendor/pdf.worker.min.js', 'vendor/jspdf.umd.min.js', 'vendor/jspdf.plugin.autotable.min.js', 'vendor/html2canvas.min.js',
  'vendor/pizzip.min.js', 'vendor/docxtemplater.js', 'plantillas/Reporte_Diario.docx', 'plantillas/Informe_Mensual.docx', 'plantillas/Informe_Planilla.docx'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== 'seg-miniaturas').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // Miniaturas de fotos de Drive: se guardan para verlas sin internet
  if (u.hostname === 'drive.google.com' && u.pathname === '/thumbnail') {
    e.respondWith(caches.open('seg-miniaturas').then(async c => {
      const r = await c.match(e.request);
      if (r) return r;
      try { const x = await fetch(e.request); if (x && (x.ok || x.type === 'opaque')) c.put(e.request, x.clone()); return x; }
      catch (err) {
        // Sin internet: cualquier tamaño guardado de la misma foto sirve
        const id = u.searchParams.get('id'), ks = await c.keys();
        const k = ks.find(q => new URL(q.url).searchParams.get('id') === id);
        if (k) return c.match(k);
        throw err;
      }
    }));
    return;
  }
  if (u.origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: u.pathname.endsWith('/') || u.pathname.endsWith('index.html') }).then(r => r || fetch(e.request).then(x => {
    if (x.ok) { const cp = x.clone(); caches.open(VERSION).then(c => c.put(e.request, cp)); }
    return x;
  }).catch(() => caches.match('index.html'))));
});
