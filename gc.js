/* Counts the public guide pages for the Traffic page in the Control room. Totals only: nothing about who it was is sent. */
(()=>{
  if(navigator.webdriver&&!window.__countme)return;
  const g=k=>{try{return localStorage.getItem(k)}catch{return null}},s=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
  const day=()=>new Date().toLocaleDateString("en-CA",{timeZone:"America/Chicago"}),D="projects/obs-builders-guide/databases/(default)/documents/";
  const send=(path,f)=>fetch("https://firestore.googleapis.com/v1/"+D.slice(0,-1)+":commit",{method:"POST",keepalive:true,body:JSON.stringify({writes:[{transform:{document:D+path,fieldTransforms:f.map(k=>({fieldPath:k,increment:{integerValue:"1"}}))}}]})}).catch(()=>{});
  const slug=(x,n)=>String(x||"").replace(/[^\x20-\x7e]/g,"").trim().replace(/[^A-Za-z0-9.:_+-]+/g,"-").replace(/^-+|-+$/g,"").slice(0,n),name=slug(location.pathname.replace(/^\/guides\/?|\/$/g,""),80)||"all-guides",off=()=>g("obsnocount")==="1";
  setTimeout(()=>{if(off()||document.hidden)return;const now=Date.now(),last=+g("obslastin")||0,f=["k"];s("obslastin",String(now));
    if(now-last>1800000){f.push("g");if(!last)f.push("n");let z="x";try{z=slug(Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/\//g,":"),50)||"x"}catch{}send("counts/"+day()+"~tz~"+z,["c"])}
    send("traffic/"+day(),f);send("counts/"+day()+"~gp~"+name,["c"])},2000);
  document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest('a[href^="http"]');if(!a||off())return;let u;try{u=new URL(a.href)}catch{return}const h=u.hostname.replace(/^www\./,"").toLowerCase();if(h===location.hostname||!/^[a-z0-9.-]{3,50}$/.test(h))return;
    const soc=/(^|\.)(instagram|facebook|tiktok|youtube|x|twitter|pinterest)\.com$/.test(h),b=a.closest("aside,li");
    if(!soc)send("taps/"+day()+"~"+h,["c"]);send("counts/"+day()+"~out~"+h+(soc?":"+slug(u.pathname.split("/").filter(Boolean).pop(),30):"")+"~guide:"+name.slice(0,60)+"~"+(slug((b&&b.querySelector("b")||a).textContent,50)||"-"),["c"])},true);
})();
