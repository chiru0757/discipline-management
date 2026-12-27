const cacheName='rns-shell-1'
const shell=['/','/manifest.webmanifest','/crest.webp','/192.png','/512.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(shell))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('rns-shell-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url)
 if(req.method!=='GET'||url.origin!==location.origin||!shell.includes(url.pathname))return
 e.respondWith(fetch(req).catch(()=>caches.match(url.pathname)))
})