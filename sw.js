const C='001-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icono-192.png','https://cdnjs.cloudflare.com/ajax/libs/chess.js/0.10.3/chess.min.js'])))});
self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).then(r=>{const k=r.clone();if(e.request.method=='GET')caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
