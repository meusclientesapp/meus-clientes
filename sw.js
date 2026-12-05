const C='mc-1.0-5',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','xlsx.full.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('mc-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
const G=()=>caches.match(r).then(h=>h||(r.mode==='navigate'?caches.match('./'):null));
const N=fetch(r).then(n=>{if(new URL(r.url).origin!==location.origin)return n;if(n.ok){const cp=n.clone();return caches.open(C).then(c=>c.put(r,cp)).then(()=>n,()=>n)}return G().then(h=>h||n)});
if(r.mode!=='navigate'){e.respondWith(N.catch(()=>G().then(h=>h||Response.error())));return}
e.waitUntil(N.then(()=>{},()=>{}));
e.respondWith(new Promise(ok=>{let f=0;const d=x=>{if(!f&&x){f=1;ok(x)}};const t=setTimeout(()=>G().then(d),4000);N.then(n=>{clearTimeout(t);d(n)},()=>{clearTimeout(t);G().then(h=>{if(!f){f=1;ok(h||Response.error())}})})}))});
