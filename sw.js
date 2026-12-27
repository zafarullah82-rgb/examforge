const C='examforge-v15';
const save=async(req,res)=>{if(res&&(res.ok||res.type==='opaque'))(await caches.open(C)).put(req,res.clone());return res;};
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-v4-192.png','icon-v4-512.png'])));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// keep the libraries the page already loaded, so it opens offline
self.addEventListener('message',e=>e.waitUntil(Promise.all(e.data.map(u=>fetch(u).then(r=>save(u,r)).catch(()=>{})))));
// network first, saved copy when offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith('http'))return;e.respondWith(fetch(e.request).then(r=>save(e.request,r)).catch(()=>caches.match(e.request,{ignoreVary:true})));});
