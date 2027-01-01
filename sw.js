// Offline support. Takes over right away and downloads nothing while the app is opening. The app says "fill" once it's open and settled, and the offline copy is saved one file at a time.
const V='obs-v3';
const SHELL=["/", "/index.html", "/pages.js", "/wiring.js", "/app.js", "/home2.js", "/calm.js", "/howto.js", "/repair.js", "/manifest.webmanifest", "/icon-192.png", "/brk-drum.webp", "/brk-mc.webp", "/dash-9596.webp", "/dash-9798.webp", "/dash-97hd.webp", "/dually-lesson.webp", "/gauge-8891.webp", "/gauge-9294.webp", "/grille-chevy-8893.webp", "/grille-chevy-9498.webp", "/grille-chevy-wt.webp", "/grille-corners.webp", "/grille-gmc-8893.webp", "/grille-gmc-9498.webp", "/grille-gmc-wt.webp", "/grille-knockoff.webp", "/grille-premium.webp", "/int-dash.webp", "/side-sketch.webp", "/stamp-sb.webp", "/tw-arm.webp", "/tw-knock.webp", "/tw-wear.webp", "/dr-fix.webp", "/acct.js", "/amd.js", "/billet.js", "/cards.js", "/dually.js", "/env.js", "/gc.js", "/hit.js", "/install.js", "/jsqr.js", "/jszip.js", "/look.js", "/ort.wasm.min.js", "/parts.js", "/reader.js", "/sbdata.js", "/share.js", "/side.js", "/todo.js", "/update.js", "/views.js", "/hub.json", "/shows-all.json", "/packs.json", "/pack-starter.json", "/pack-crew.json", "/fonts/archivo-latin-400-normal.woff2", "/fonts/archivo-latin-600-normal.woff2", "/fonts/archivo-latin-800-normal.woff2", "/fonts/b612-mono-latin-400-normal.woff2", "/fonts/b612-mono-latin-700-normal.woff2", "/fonts/big-shoulders-display-latin-800-normal.woff2", "/fonts/big-shoulders-display-latin-900-normal.woff2", "/fonts/nanum-pen-script-latin-400-normal.woff2", "/fonts/vt323-latin-400-normal.woff2"];
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
let filling=false;
self.addEventListener('message',e=>{if(e.data!=='fill'||filling)return;filling=true;e.waitUntil((async()=>{try{const c=await caches.open(V);for(const u of SHELL)if(!await c.match(u))await c.add(u).catch(()=>{})}finally{filling=false}})())});
const keep=(e,r,res)=>{if(res.ok&&res.status===200){const c=res.clone();e.waitUntil(caches.open(V).then(x=>x.put(r,c)).catch(()=>{}))}return res};
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url); if(r.method!=='GET'||u.origin!==location.origin||/^\/(version\.json|fix\.html|__\/)/.test(u.pathname))return;
  // pages and scripts: always ask the site for the newest copy, use the saved one when there's no signal
  if(r.mode==='navigate'||/\.(js|json|html|webmanifest)$/.test(u.pathname)){
    e.respondWith(fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(res=>u.search?res:keep(e,r,res)).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('/index.html'):Response.error()))));return}
  // images, fonts: saved copy first
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>keep(e,r,res))));
});
