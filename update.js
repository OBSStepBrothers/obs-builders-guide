/* No timer: it only looks when the app comes back on screen, every 20 seconds at most, so it costs almost no battery or data. */
/* When someone comes back to the app, see if a newer version is out and refresh to it in the same spot.
   Never refreshes over something half done: typing, picking a photo, scanning, signing in or making a card. Those get a small bar instead. */
(()=>{
  const V=window.OBSV;if(!V)return;
  const get=k=>{try{return sessionStorage.getItem(k)}catch{return null}},set=(k,v)=>{try{v==null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch{}};
  let busy=false,keep=false,last=0,running=false,page=location.hash.split("=")[0];
  const mark=t=>{busy=true;if(t.closest&&t.closest("#v-cards"))keep=true};
  const search=t=>t.type==="search"||/search|find/i.test((t.placeholder||"")+(t.id||""));
  addEventListener("input",e=>{const t=e.target;if(t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)&&!search(t))mark(t)},true);
  // opening the camera or photo picker sends the app to the background, so note it before that happens
  addEventListener("click",e=>{const t=e.target;if(!t||!t.closest)return;const l=t.closest("label"),i=t.type==="file"?t:l&&(l.control||(l.htmlFor&&document.getElementById(l.htmlFor)));if(i&&i.type==="file")mark(t)},true);
  addEventListener("hashchange",()=>{const p=location.hash.split("=")[0];if(p!==page){page=p;if(!keep)busy=false}});
  const video=()=>[...document.querySelectorAll("video")].some(v=>v.srcObject);
  const hold=()=>busy||video()||/^#(signin|acct|move)/.test(location.hash);
  const go=v=>{set("obsupd",v);set("obsupdy",location.hash+"|"+Math.round(scrollY));location.reload()};
  const bar=v=>{if(document.getElementById("updbar"))return;const b=document.createElement("div");b.id="updbar";b.setAttribute("role","status");b.innerHTML='<span>A new update is ready</span><button type="button">Refresh</button>';
    b.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom));z-index:99999;display:flex;align-items:center;gap:14px;white-space:nowrap;background:#1d1d1f;color:#fff;border-radius:14px;padding:9px 9px 9px 16px;font:600 15px AR,Archivo,sans-serif;box-shadow:0 6px 20px #0006";
    b.lastChild.style.cssText="min-height:44px;border:0;border-radius:10px;background:#ffd23f;color:#1d1d1f;font:800 15px AR,Archivo,sans-serif;padding:0 16px;cursor:pointer";b.lastChild.onclick=()=>go(v);document.body.appendChild(b)};
  // ask with a time limit, because a phone waking up can leave a request hanging
  const ask=u=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),7000);return fetch(u,{cache:"no-store",signal:c.signal}).finally(()=>clearTimeout(t))};
  let tries=0,at=0;
  const again=()=>{if(tries<3){tries++;last=0;setTimeout(check,3000*tries)}};
  async function check(){
    if(document.hidden||(running&&Date.now()-at<10000)||Date.now()-last<20000)return;running=true;at=last=Date.now();
    try{const r=await ask("/version.json?"+Date.now());if(!r.ok)throw 0;const {v,t}=await r.json();
      // the host hands out old and new copies for a few minutes after a push. Never go back to an older one
      if(!v||v===V||!(+t>(window.OBST||0))){tries=0;return}
      // only refresh once the new page is really there, so it never refreshes into the old one
      const h=await ask("/?"+Date.now());if(!h.ok||!(await h.text()).includes('OBSV="'+v+'"'))throw 0;
      tries=0;if(hold()){bar(v);return}
      if(Date.now()-(+get("obsupdt")||0)<6e5){bar(v);return} // one refresh by itself every ten minutes, no matter how many updates go out. After that it's the small bar
      set("obsupdt",Date.now());go(v)
    }catch{again()}finally{running=false}
  }
  document.addEventListener("visibilitychange",check);addEventListener("pageshow",e=>{if(e.persisted)check()});addEventListener("focus",check);document.addEventListener("resume",check);addEventListener("online",check);
  addEventListener("load",()=>{setTimeout(check,2500);
    const y=get("obsupdy");set("obsupdy",null);if(!y)return;const i=y.lastIndexOf("|"),h=y.slice(0,i),n=+y.slice(i+1);if(h!==location.hash||!n)return;
    let moved=false;for(const k of["touchstart","wheel","keydown"])addEventListener(k,()=>{moved=true},{once:true,passive:true});for(const t of[150,700,1600])setTimeout(()=>{if(!moved&&location.hash===h)scrollTo(0,n)},t)});
})();
