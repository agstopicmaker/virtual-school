const CACHE="vs-v1";
self.addEventListener("install",()=>{self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
if(r.method!=="GET"||u.origin!==location.origin)return;
e.respondWith((async()=>{try{const res=await fetch(r);
if(res.ok&&(r.mode==="navigate"||/\.(js|png|json|html)$/.test(u.pathname)||u.pathname.endsWith("/"))){const c=await caches.open(CACHE);c.put(r,res.clone())}
return res}catch(err){const m=await caches.match(r)||await caches.match("./");if(m)return m;throw err}})())});
