/* Keeps photos and map tiles on the visitor's device, so a second visit is quick and works with a weak signal. */
const C="p-8c8c5c58d3",PAGE="page";
self.addEventListener("install",e=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C&&n!==PAGE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin||r.headers.has("range"))return;
 if(r.mode==="navigate"){if(u.pathname!=="/"&&u.pathname!=="/index.html")return;e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();e.waitUntil(caches.open(PAGE).then(k=>k.put("/",c)).catch(()=>{}))}return x}).catch(()=>caches.match("/").then(x=>x||Response.error())));return}
 if(!/^\/(photos\/.*\.(webp|jpg|png|json|bin)|a\/[\w.]+)$/.test(u.pathname))return;
 e.respondWith(caches.open(C).then(k=>k.match(r,{ignoreVary:true}).then(h=>h||fetch(r).then(x=>{if(x.status===200&&x.type==="basic")e.waitUntil(k.put(r,x.clone()).catch(()=>{}));return x}))).catch(()=>fetch(r)))});
