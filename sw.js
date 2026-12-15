// Keeps Blip Bowl playable offline. Always asks the network first (skipping the browser cache) so updates arrive,
// and falls back to the saved copy when offline.
const C='blip-bowl-v4',FILES=['./','index.html','manifest.webmanifest','apple-touch-icon.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 const same=new URL(e.request.url).origin===location.origin;
 e.respondWith(fetch(same?new Request(e.request,{cache:'no-cache'}):e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r})
  .catch(()=>caches.match(e.request).then(hit=>hit||caches.match('index.html'))))});
