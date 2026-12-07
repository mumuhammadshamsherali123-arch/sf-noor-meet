const CACHE="sfnoor-v1";
self.addEventListener("install",e=>{self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET"||new URL(q.url).origin!==location.origin)return;
e.respondWith(fetch(q).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(q,c));return r}).catch(()=>caches.match(q).then(m=>m||caches.match("./index.html"))))});
