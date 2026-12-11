const CACHE='appletrade-pwa-v19';
const CORE=['./','./index.html','./styles.css','./common.js?v=iphone-3d-1','./logo.css?v=20261211-9','./data.js','./product-images.js','./product-photos.css','./sell.html','./trade.html','./devices.html','./contact.html','./enhancements.js','./enhancements.css','./calculator-layout.css','./device-viewer.js?v=iphone-3d-1','./manifest.webmanifest','./app-icon.svg','./appletrade-logo.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.map(k=>k===CACHE?Promise.resolve():caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin===location.origin){e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));}});

