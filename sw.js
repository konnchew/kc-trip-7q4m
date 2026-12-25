// Offline support. The app itself is cached on first visit; documents are cached the first time each one is opened.
const C='austria-trip-v18',FILES=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-512.png'];
// kept on the phone in the background after the first visit, so the hearts street also works without a signal
const LATER=['./art/street-phone-day-heart.webp','./art/street-phone-night-heart.webp','./art/street-phone-day-plants.webp','./art/street-phone-night-plants.webp','./art/street-phone-day-final.webp','./art/street-phone-night-final.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES).then(()=>c.addAll(LATER).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 // documents: from the phone if already opened once, otherwise download and keep
 if(u.origin===location.origin&&u.pathname.includes('/docs/')){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp))}return n})));return}
 e.respondWith(fetch(e.request,e.request.mode==='navigate'||/\/(index\.html|sw\.js)?$/.test(u.pathname)?{cache:'no-cache'}:{}).then(r=>{if(r.ok&&u.origin===location.origin){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))))});
