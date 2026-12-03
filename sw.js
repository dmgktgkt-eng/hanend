const V='hk-9d74c156c8',CORE=["./", "index.html", "manifest.webmanifest", "d/a.txt", "d/o.txt", "icons/app-192.png", "icons/app-512.png", "icons/tile-32.png", "icons/favicon.ico", "icons/tile-96.png", "icons/tile-16.png", "icons/tile-256.png", "icons/app-180.png"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
const net=()=>fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res});
if(/\/f\/|\/icons\//.test(u.pathname)){e.respondWith(caches.match(r).then(m=>m||net()));return}
e.respondWith(net().catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))});
