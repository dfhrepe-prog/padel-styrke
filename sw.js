// Nyeste version fra nettet, når der er net. Ellers den gemte.
const C='padel-styrke',FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','config.js','firebase-app-compat.js','firebase-auth-compat.js','firebase-firestore-compat.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),own=u.origin===location.origin;
 if(e.request.method!=='GET'||!own&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.host))return;
 e.respondWith(caches.open(C).then(async c=>{const old=await c.match(e.request,{ignoreSearch:own});if(old&&!own)return old;
  try{const r=await fetch(e.request);if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}catch(x){if(old)return old;throw x}}))});
