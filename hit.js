/* Counts visits to obsstepbrothers.com for the traffic page in the Control room. Totals only: nothing about who it was is sent. */
(()=>{
  if(window.__obshit||navigator.webdriver)return;window.__obshit=1;
  const g=k=>{try{return localStorage.getItem(k)}catch{return null}},s=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
  if(/[?&]dontcount\b/.test(location.search))s("obsnocount","1");
  let pages=0,at="";
  const send=(v,n,p)=>{const d=new Date().toLocaleDateString("en-CA",{timeZone:"America/Chicago"}),f=[["w",v],["m",n],["q",p]].filter(x=>x[1]).map(([k,x])=>({fieldPath:k,increment:{integerValue:String(x)}}));
    fetch("https://firestore.googleapis.com/v1/projects/obs-builders-guide/databases/(default)/documents:commit",{method:"POST",keepalive:true,body:JSON.stringify({writes:[{transform:{document:"projects/obs-builders-guide/databases/(default)/documents/traffic/"+d,fieldTransforms:f}}]})}).catch(()=>{})};
  const look=()=>{if(document.hidden||g("obsnocount")==="1")return;const now=Date.now(),last=+g("obslastin")||0;s("obslastin",String(now));
    if(location.pathname!==at){at=location.pathname;pages=(+g("obspages")||0)+1;s("obspages",String(pages))}
    if(now-last>1800000){const p=Math.min(100,Math.max(1,+g("obspages")||1));s("obspages","0");send(1,last?0:1,p)}};
  setTimeout(look,2500);setInterval(()=>{if(location.pathname!==at)look()},3000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)setTimeout(look,1000)});
})();
