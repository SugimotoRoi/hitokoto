// 電波がないときは、前に読み込んだ画面を出す
const C='hitokoto-4964b5e7df',A=['./','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hitokoto-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).catch(async()=>(await caches.match(e.request,{ignoreSearch:true}))||(e.request.mode==='navigate'?caches.match('./'):Response.error())))});
