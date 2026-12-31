// すべてのファイルを端末に保存し、圏外でも開けるようにする
const V='takken-159e3f016d',FILES=["./", "app.webmanifest", "css/app.css", "data/app.bin", "data/charts.bin", "data/days.bin", "data/lec.bin", "data/mem.bin", "data/q_r3.bin", "data/q_r4.bin", "data/q_r5.bin", "data/q_r6.bin", "data/q_r7.bin", "data/q_r8.bin", "data/q_t1.bin", "data/q_t2.bin", "data/traps.bin", "fonts/BIZUDPGothic-Bold.woff2", "fonts/BIZUDPGothic-Regular.woff2", "fonts/BIZUDPMincho-Regular.woff2", "fonts/ZenMaruGothic-Bold.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "js/open.js"];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(V);await Promise.all(FILES.map(async f=>{const r=await fetch(f,{cache:'reload'});if(!r.ok)throw new Error(f);await c.put(f,r)}));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('takken-')&&k!==V)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(V);const h=await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&await c.match('./'));return h||fetch(e.request)})());
});
