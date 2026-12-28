const C='ff-2026-12-27b',A=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ff-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* opens instantly from the phone, then quietly fetches any update for next time */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const k=e.request.mode==='navigate'?'./':e.request;e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(k),net=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(k,r.clone());return r});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
