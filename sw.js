const C='leanlog-v2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||new URL(q.url).origin!=location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C),hit=await c.match(q,{ignoreSearch:true})||(q.mode=='navigate'?await c.match('./index.html'):undefined);
  const net=fetch(q).then(r=>{if(r.ok)c.put(q,r.clone());return r}).catch(()=>null);
  e.waitUntil(net);
  return hit||await net||new Response('Offline',{status:503})})())});
