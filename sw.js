const prefix='forma52-'+self.registration.scope,version=prefix+'-v4'
const assets=['./','./index.html','./forma.css','./data.js','./app.js','./manifest.webmanifest','./icon192.png','./icon512.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(assets))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k);await clients.claim()})()))
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(version).then(async c=>await c.match(e.request,{ignoreSearch:true})||await fetch(e.request)))})
