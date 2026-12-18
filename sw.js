/* Macht die App offline nutzbar. Bei neuen Dateien die Nummer erhöhen. */
const C="trading-schule-2",F=["./","index.html","lektionen.js","fragen.js","app.js","manifest.json","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||!(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.host)))return;
 e.respondWith(caches.match(e.request,{ignoreSearch:u.origin===location.origin}).then(r=>{const n=fetch(e.request).then(x=>{if(x.ok||x.type==="opaque"){const y=x.clone();caches.open(C).then(c=>c.put(e.request,y))}return x});if(r){n.catch(()=>{});return r}return n}))});
