const CACHE='form-v7-bws-routines';
const ASSETS=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('form-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin)return;
  if(url.searchParams.has('_update')){event.respondWith(fetch(request,{cache:'no-store'}));return}
  if(request.mode==='navigate'){
    event.respondWith((async()=>{
      try{
        const response=await fetch(request,{cache:'no-store'});
        if(response.ok&&response.headers.get('content-type')?.includes('text/html')){
          try{const cache=await caches.open(CACHE);await cache.put('./index.html',response.clone())}catch(e){}
        }
        if(!response.ok&&response.status>=500)throw Error('Server unavailable');
        return response;
      }catch(e){return (await caches.open(CACHE)).match('./index.html').then(response=>response||Response.error())}
    })());return;
  }
  event.respondWith(caches.open(CACHE).then(cache=>cache.match(request)).then(response=>response||fetch(request)));
});
