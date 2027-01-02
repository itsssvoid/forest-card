// The model already has a separate cache of verified, content-addressed
// pieces. Keep the single-response viewer and its browser fallbacks here.
const files=[{"path":"./","hash":"VEgvGnuXvyA6H+cM8pT9ezhBDHTJhrGh6i6IcoQCmsI="},{"path":"inflate-209a4412eb48.mjs","hash":"IJpEEutIzmCe20ORmSp5L/zDmD0w7n4rC4moxHDzzYo="},{"path":"front-287b818f65c2.jpg","hash":"KHuBj2XC6r4q/6PmWiawe9H4NgPe2CvgrwmICe/V4/I="}];
// Root desktop pages have their own worker and caches. Never sweep them.
const cachePrefix='forest-phone-shell-';
const cacheName=cachePrefix+files[0].hash;
const entry=new URL('./',self.location).href;
const assets=new Set(files.slice(1).map(file=>new URL(file.path,entry).href));

self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName);
    // Publish a complete, matching HTML/engine/QR set, even if a new release
    // is still propagating across different servers.
    const requests=files.map(file=>new Request(new URL(file.path,entry),{
      integrity:'sha256-'+file.hash,cache:'no-cache'
    }));
    await cache.addAll(requests);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    await self.clients.claim();
    for(const key of await caches.keys()){
      if(key.startsWith(cachePrefix)&&key!==cacheName)await caches.delete(key);
    }
  })());
});

self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||request.cache==='no-store'||request.cache==='reload')return;
  const page=request.mode==='navigate' && (request.url===entry || request.url===entry+'index.html');
  if(!page&&!assets.has(request.url))return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    const cached=await cache.match(page?entry:request);
    if(!cached)return fetch(request);
    // A release changes this worker's embedded integrity values. The browser
    // checks for an update on navigation. Do not retransfer the viewer here.
    return cached;
  })());
});
