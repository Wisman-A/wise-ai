const CACHE='wise-core-v0.8.23';
const ASSETS=['./','./index.html','./style.css?v=0.8.23','./app.js?v=0.8.23','./logo.svg','./mark.svg','./manifest.webmanifest'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('wise-core-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const u=new URL(event.request.url);if(event.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/')||u.pathname==='/version.json')return;event.respondWith(fetch(event.request,{cache:'no-store'}).catch(async()=>{const c=await caches.open(CACHE);return await c.match(event.request)||(event.request.mode==='navigate'?await c.match('./index.html'):null)||Response.error()}))});
