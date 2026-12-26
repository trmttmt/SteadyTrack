const CACHE = 'steadytrack-v1-' + self.registration.scope;
const FILES = ['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install', e => {e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate', e => {e.waitUntil(self.clients.claim());});
self.addEventListener('fetch', e => {
 if(e.request.method!=='GET' || new URL(e.request.url).origin!==self.location.origin) return;
 if(e.request.mode==='navigate') {
   e.respondWith(fetch(e.request).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))));
 } else {
   e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request))||fetch(e.request)));
 }
});