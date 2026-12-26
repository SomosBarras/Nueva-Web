// Control Mochileros: funciona sin internet.
// Con internet pide siempre la versión nueva; si no llega en 3 s, usa la guardada.
// Al publicar una versión nueva, cambia el número de CACHE.
const CACHE = 'mochileros-13.8-1'
const ARCHIVOS = [
  './', 'manifest.json', 'icon-512.png',
  'lib/jspdf.umd.min.js', 'lib/jspdf.plugin.autotable.min.js', 'lib/xlsx.bundle.js',
  'fonts/bebas-neue-latin-400-normal.woff2', 'fonts/dm-sans-latin-400-normal.woff2',
  'fonts/dm-sans-latin-500-normal.woff2', 'fonts/dm-sans-latin-700-normal.woff2',
  'fonts/dm-sans-latin-900-normal.woff2'
]
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache: 'reload' }))))
    .then(() => self.skipWaiting()))
})
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('mochileros-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()))
})
self.addEventListener('fetch', e => {
  const r = e.request
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return
  const clave = r.mode === 'navigate' ? './' : r
  e.respondWith((async () => {
    const c = await caches.open(CACHE)
    const guardada = await c.match(clave, { ignoreSearch: true })
    const red = fetch(r).then(resp => {
      if (resp.ok && !resp.redirected) e.waitUntil(c.put(clave, resp.clone()))
      return resp
    })
    if (!guardada) return red
    red.catch(() => {})
    const espera = new Promise(ok => setTimeout(() => ok(guardada), 3000))
    return Promise.race([red.then(x => x.ok ? x : guardada).catch(() => guardada), espera])
  })())
})
