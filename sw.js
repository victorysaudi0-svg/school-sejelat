/* السجلات المدرسية — offline support.
   Pages load from the network first (so uploads show up), and from the cache when offline.
   app.<hash>.js and img/<hash>.jpg never change once published, so they are served from the cache.
   assets.json lists them; after activation all images are fetched in the background for offline use. */
const C='sr-app-v2';
const CORE=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
const assets=()=>fetch('./assets.json',{cache:'no-store'}).then(r=>r.json());
self.addEventListener('install',e=>{e.waitUntil(
  assets().then(a=>caches.open(C).then(c=>c.addAll(CORE.concat('./'+a.app).concat(a.extras?['./'+a.extras]:[]).concat(a.shell?['./'+a.shell]:[]))))
  .catch(()=>caches.open(C).then(c=>c.addAll(CORE)))
  .then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(
  /* only this site's own old caches: other projects on the same github.io domain keep theirs */
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('sr-app-')&&k!==C).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim())
  .then(()=>assets()).then(a=>caches.open(C).then(c=>
    /* drop superseded app/extras bundles, then fill in any missing images */
    c.keys().then(ks=>Promise.all(ks.filter(k=>{const n=new URL(k.url).pathname.split('/').pop();return /^((app|extras|jsqr|view)\.[0-9a-f]{10}\.js|(site|view|shell)\.[0-9a-f]{10}\.css|sr-icons\.[0-9a-f]{10}\.woff)$/.test(n)&&n!==a.app&&n!==a.extras&&n!==a.shell&&(a.more||[]).indexOf(n)<0}).map(k=>c.delete(k))))
    .then(()=>Promise.all(a.img.concat(a.more||[]).map(p=>c.match(p).then(m=>m||c.add(p).catch(()=>{})))))))
  .catch(()=>{}));});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;   /* never cache other sites' responses */
  if(r.mode==='navigate'){
    /* cache each page under its own name (the home page as index.html, the share viewer as view.html) */
    const page=u.pathname.split('/').pop();
    const key=(!page||page==='index.html')?'./index.html':'./'+page;
    e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(key,cp));}return res;})
      .catch(()=>caches.match(key).then(m=>m||caches.match('./index.html')).then(m=>m||caches.match('./'))));
    return;
  }
  /* the forms' field list changes when fields are added: from the network, the saved copy only offline */
  if(u.pathname.endsWith('/pdf/manifest.json')){
    e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(u.pathname,cp));}return res;})
      .catch(()=>caches.match(u.pathname).then(m=>m||caches.match(r))));
    return;
  }
  /* pdf/simple/<id>.pdf?v=<hash>: one version never changes, so it is kept for offline use; a new version replaces the old one */
  if(u.pathname.includes('/pdf/simple/')&&u.searchParams.has('v')){
    e.respondWith(caches.open(C).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{
      if(res.ok&&res.type==='basic'){const cp=res.clone();
        c.keys().then(ks=>Promise.all(ks.filter(k=>{const o=new URL(k.url);return o.pathname===u.pathname&&o.search!==u.search}).map(k=>c.delete(k)))).then(()=>c.put(r,cp));}
      return res;}))));
    return;
  }
  if(u.pathname.endsWith('/assets.json')||u.search)return;   /* the asset list and anything with a query string are always fresh */
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res&&res.ok&&res.type==='basic'){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));}return res;})));
});
