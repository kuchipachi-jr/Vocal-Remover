// GitHub Pagesでは設定できないヘッダーを付けて、AIが複数のCPUコアを使えるようにする
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.mode!=='navigate'&&r.destination!=='worker')return;
  e.respondWith(fetch(r).then(res=>{
    if(!res.status)return res;
    const h=new Headers(res.headers);
    h.set('Cross-Origin-Opener-Policy','same-origin');h.set('Cross-Origin-Embedder-Policy','require-corp');
    return new Response(res.body,{status:res.status,statusText:res.statusText,headers:h});
  }));
});
