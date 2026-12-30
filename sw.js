// Offline support: app shell is cached on install; everything else is cached as it's used.
const V='obs-v2';
const SHELL=["/", "/index.html", "/manifest.webmanifest", "/icon-192.png", "/acct.js", "/amd.js", "/app.js", "/billet.js", "/cards.js", "/env.js", "/hit.js", "/home2.js", "/howto.js", "/install.js", "/jsqr.js", "/jszip.js", "/look.js", "/ort.wasm.min.js", "/parts.js", "/reader.js", "/sbdata.js", "/share.js", "/side.js", "/todo.js", "/update.js", "/views.js", "/wiring.js", "/hub.json", "/shows-all.json", "/packs.json", "/pack-starter.json", "/pack-crew.json", "/fonts/archivo-latin-400-normal.woff2", "/fonts/archivo-latin-600-normal.woff2", "/fonts/archivo-latin-800-normal.woff2", "/fonts/b612-mono-latin-400-normal.woff2", "/fonts/b612-mono-latin-700-normal.woff2", "/fonts/big-shoulders-display-latin-800-normal.woff2", "/fonts/big-shoulders-display-latin-900-normal.woff2", "/fonts/nanum-pen-script-latin-400-normal.woff2", "/fonts/vt323-latin-400-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin||new URL(r.url).pathname==='/version.json')return;
  // pages and scripts: network first so updates show up, cache when offline
  if(r.mode==='navigate'||/\.(js|json|html|webmanifest)$/.test(new URL(r.url).pathname)){
    // always ask the site for the newest copy instead of trusting the phone's saved one
    e.respondWith(fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(res=>{const c=res.clone();if(res.ok)caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match('/index.html'):Response.error()))));return}
  // images, fonts: cache first
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res})));
});
