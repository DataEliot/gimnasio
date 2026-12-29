// Abre sin conexión. La página se pide a la red primero para recibir mejoras; lo demás sale de la copia guardada.
const V='libreta-11',BASE=['./','app.js?v=11','ejercicios.js','nube-config.js','ejemplo.js','miniaturas.webp','tecnica.json','manifest.webmanifest','icono-v2-180.png','icono-v2-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('libreta-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const net=async(r,k)=>{const x=await fetch(r);if(x.ok){const c=await caches.open(V);c.put(k||r,x.clone())}return x};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
 if(r.mode==='navigate'){const n=net(r,'./');e.respondWith(Promise.race([n,new Promise((_,j)=>setTimeout(j,2500))]).catch(()=>caches.match('./').then(x=>x||n)));e.waitUntil(n.catch(()=>{}));return}
 e.respondWith(caches.match(r).then(x=>x||net(r)))});
