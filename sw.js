const C='intense-v1',F=['./','manifest.json','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.host))return e.respondWith(caches.open(C).then(async c=>(await c.match(q.url))||fetch(q).then(r=>{c.put(q.url,r.clone());return r})));
 if(u.origin!==location.origin)return;
 const key=q.mode==='navigate'?'./':q.url;
 e.respondWith(caches.open(C).then(async c=>{const old=await c.match(key),net=fetch(u.origin+u.pathname,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(key,r.clone());return r});
  if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(k=>setTimeout(()=>k(old),4000))])}))});
