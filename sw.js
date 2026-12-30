const C='planner2027-v1',F=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;
const net=()=>fetch(r).then(x=>{if(x.ok||x.type=='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x});
e.respondWith(new URL(r.url).origin==location.origin?net().catch(()=>caches.match(r,{ignoreSearch:true})):caches.match(r).then(m=>m||net()))});
