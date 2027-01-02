/* ---------- My list: everything somebody wants to get back to. Signed in people only (it's a perk, Garren Jan 1, 2027) ----------
   One wording everywhere: "Add to list", then "On list". Articles get one button, top right by Back. Parts get one beside the buy button. Shows get a +.
   Saved in obsmylist (follows the account by itself). Notes in obsmynotes. Small part pictures stay on this phone in mlpics so the junkyard page works with no signal.
   A price shows only for partners (and our own parts). No price on anybody else, and we never ask for one. The total adds up only what has a price. */
(()=>{
const $=i=>document.getElementById(i),esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const J=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},usd=n=>"$"+n.toLocaleString("en-US",{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});
const signed=()=>{try{return !!(window.obsAcct?.()||localStorage.getItem("obsacct"))}catch{return false}},hash=()=>location.hash.slice(1);
const tie=s=>esc(s).replace(/ (\S+)$/,"\u00a0$1");
const list=()=>{const L=J("obsmylist",[]);return Array.isArray(L)?L.filter(x=>x&&x.k&&x.n):[]};
const put=L=>{try{localStorage.setItem("obsmylist",JSON.stringify(L));return true}catch{say("Your phone is out of room, so that didn't save");return false}};
const has=k=>signed()&&list().some(x=>x.k===k);
const edit=(k,f)=>{const L=list(),x=L.find(y=>y.k===k);if(x){f(x);put(L)}return x};
/* pictures, this phone only */
const pics=()=>J("mlpics",{}),picPut=(k,v)=>{if(!v||v.length>24e3)return;const P=pics();P[k]=v;try{localStorage.setItem("mlpics",JSON.stringify(P))}catch{}};
const pic=x=>x.im||pics()[x.k]||(x.z&&typeof PIM!=="undefined"&&PIM[x.k.slice(2)])||"";

/* what every Add to list button on screen stands for */
const R=window.MLR={};
const inner=(k,sm)=>{const on=has(k);return sm?`<i aria-hidden="true">${on?"\u2713":"+"}</i>`:`<i aria-hidden="true">${on?"\u2713":"+"}</i>${on?"On list":"Add to list"}`};
window.mlB=(k,item,o={})=>{R[k]=item;const on=has(k);return `<button type="button" class="mlb${o.sm?" sm":""}${o.c?" "+o.c:""}" data-ml="${esc(k)}" aria-pressed="${on}"${o.sm?` aria-label="${on?"On list":"Add to list"}: ${esc(item.n)}"`:""}>${inner(k,o.sm)}</button>`};
const paint=()=>document.querySelectorAll("[data-ml]").forEach(b=>{const k=b.dataset.ml,on=has(k);b.setAttribute("aria-pressed",on);if(b.classList.contains("sm"))b.setAttribute("aria-label",(on?"On list: ":"Add to list: ")+(R[k]?.n||""));const h=inner(k,b.classList.contains("sm"));if(b.innerHTML!==h)b.innerHTML=h});
/* the kinds of things */
const side=p=>/^(Driver|Passenger)/.test(p.sd||"")?p.sd:"";
window.mlAMD=p=>({t:"part",n:p.n.replace(/,? \(?[LR]H\)?.*$/,""),s:side(p),p:p.p||null,v:p.v?"LG Billet USA":"AMD",pn:p.v?"":p.s,y:p.y,f:(p.t||[]).join(", "),u:p.v?p.lk:"https://www.autometaldirect.com/"+encodeURI(p.u),...(p.v?{im:p.im,r:p.p2?1:0}:{z:p.z})});
window.mlPart=(p,o={})=>mlB("a:"+p.s,mlAMD(p),o);
const ymd=t=>new Date(t).toLocaleDateString("en-US",{month:"short",day:"numeric"});
const nrm=s=>String(s).toLowerCase().replace(/[^a-z0-9]/g,"").replace(/^the/,"");
window.mlShow=(s,o={})=>mlB("s:"+nrm(s.n)+(s.A?new Date(s.A).getUTCFullYear():""),{t:"show",n:s.n,s:s.s,A:s.A||0,B:s.B||0,h:s.id?"showpage="+s.id:"",u:s.id?"":s.u||""},o);

/* ---- add and take off ---- */
function add(items){const L=list(),K=new Set(L.map(x=>x.k)),now=Date.now();let n=0;for(const[k,i]of items){if(K.has(k)||!i)continue;L.unshift({k,...i,d:now});K.add(k);n++;if(i.z&&typeof PIM!=="undefined")picPut(k,PIM[k.slice(2)])}if(n&&!put(L))return -1;return n}
const PEND="mlpend";
function ask(items){try{sessionStorage.removeItem(PEND);localStorage.setItem(PEND,JSON.stringify({t:Date.now(),i:items,h:hash()}))}catch{}
 shut();const d=document.createElement("div");d.id="mlask";d.innerHTML=`<div class="mlsh" role="dialog" aria-modal="true" aria-label="Sign in to start your list"><button type="button" class="mlx" data-mlx aria-label="Close">\u00d7</button><h3>Sign in to start your list</h3><p>It's free. Save parts, articles and shows, and see what your parts add up\u00a0to.</p><button type="button" class="mlgo" data-mlin>Sign in</button></div>`;document.body.append(d);const q=d.querySelector(".mlsh");q.tabIndex=-1;q.focus()}
const shut=()=>$("mlask")?.remove();
function pend(){if(!signed())return;let p;try{p=JSON.parse(localStorage.getItem(PEND));localStorage.removeItem(PEND)}catch{}if(!p||Date.now()-p.t>18e5||!p.i?.length)return;const n=add(p.i);if(n>0)say(n>1?`${n} things are on your list`:`${p.i[0][1].n} is on your list`,1);paint();draw()}
let sayT;function say(t,go){let b=$("mlsay");if(!b){b=document.createElement("div");b.id="mlsay";b.setAttribute("role","status");document.body.append(b)}b.innerHTML=`<span>${esc(t)}</span>${go&&!/^lists/.test(hash())?`<a href="#lists">See it</a>`:""}`;b.classList.add("on");clearTimeout(sayT);sayT=setTimeout(()=>b.classList.remove("on"),3600)}
function tap(k){const i=typeof R[k]==="function"?R[k]():R[k];if(!i)return;if(!signed())return ask([[k,i]]);
 if(has(k)){put(list().filter(x=>x.k!==k));say("Took it off your list")}else if(add([[k,i]])>0)say(`${i.n} is on your list`,1);paint();draw()}
window.mlAdd=items=>{items=items.filter(x=>x[1]);if(!items.length)return;if(!signed())return ask(items);const n=add(items);if(n>=0)say(n?`${n} part${n>1?"s":""} added to your list`:"Those are already on your list",1);paint();draw()};
window.mlHas=has;window.mlSigned=signed;

/* ---- the one button on an article ---- */
const ART=k=>/^wiring-.+/.test(k)&&k!=="wiring-diagrams"||/^(sb|sbj|sbg|sbh|dually|lsp|buy|broke)$/.test(k);
const OWN={};/* our own parts pages: saved as a part, with our price */
window.mlOwn=(k,i)=>{OWN[k]=i};
const kind=k=>{if(/^sb|^dually/.test(k))return"Crew build";if(/^(lsp)$/.test(k))return"Build";if(!/^wiring-/.test(k))return"Learn";const w=k.slice(7),x=/^c\d/.test(w)?"book":window.OBSHOME?.(w)?.[0];return x==="book"?"Learn":x==="build"?"Build":"Fix"};
function top(){const b=$("backbar");if(!b)return;const k=hash(),ok=!b.hidden&&ART(k);let w=$("mltop");if(!ok){w?.remove();return}
 const key=OWN[k]?"o:"+k:"g:"+k,mk=()=>OWN[k]?{t:"part",v:"OBS Step Brothers",h:k,...OWN[k]}:{t:"read",n:window.obsPage?.()?.n||document.title,s:kind(k),h:k};
 if(w&&w.dataset.ml===key)return paint();w?.remove();b.insertAdjacentHTML("beforeend",mlB(key,mk(),{}));w=b.lastElementChild;w.id="mltop";R[key]=mk}
addEventListener("hashchange",()=>{shut();[0,60,500].forEach(t=>setTimeout(top,t))});[0,300,1500].forEach(t=>setTimeout(top,t));

/* ---- the list itself ---- */
/* keep prices current: partners only. A brand that stops being a partner loses its price here too */
function fresh(){let ch=false;const L=list(),A=window.AMD?.p;for(const x of L){if(x.t!=="part")continue;let p;if(x.k.startsWith("a:")&&A){const q=A.find(y=>y.s===x.k.slice(2));if(q)p=q.p||null;else continue}else if(x.k.startsWith("p:")&&window.obsPrice)p=window.obsPrice(x.k.slice(2));else continue;if(p===undefined)continue;if((x.p??null)!==(p??null)){x.p=p;ch=true}}if(ch)put(L);return ch}
/* parts saved on the LS page before this list existed */
function old(){const O=J("obsplist",[]);if(!Array.isArray(O)||!O.length)return;const L=list();for(const x of O)if(!L.some(y=>y.k==="r:"+x.id))L.push({k:"r:"+x.id,t:"part",n:x.n,s:x.a||"",v:"",u:window.obsBuy?.(x.u)||"",d:Date.now(),...(x.done?{g:Date.now()}:{})});if(put(L))try{localStorage.removeItem("obsplist")}catch{}}
const sums=L=>{const P=L.filter(x=>x.t==="part"),todo=P.filter(x=>!x.g),pr=todo.filter(x=>x.p!=null),cost=x=>x.pd!=null?x.pd:x.yd?0:x.p||0;return{P,todo,pr,left:pr.reduce((a,x)=>a+x.p,0),spent:P.filter(x=>x.g).reduce((a,x)=>a+cost(x),0)}};
const days=x=>Math.ceil((x.A-Date.now())/864e5),over=x=>x.B&&x.B<Date.now();
let open="",asked=false;
const yrT=x=>x.y?(x.y[0]===x.y[1]?""+x.y[0]:`${x.y[0]} to ${x.y[1]}`):"";
const sub=x=>[x.s,x.y&&!(x.y[0]<=1988&&x.y[1]>=1998)?yrT(x).replace(/\b19/g,""):"",x.v].filter(Boolean).join(", ");
const im=x=>{const p=pic(x);return p?`<img src="${esc(p)}" alt="">`:""};
const price=x=>x.g?(x.pd!=null?usd(x.pd):x.yd?"":x.p!=null?usd(x.p):""):x.p!=null?(x.r?"<small>from</small> ":"")+usd(x.p):"";
function row(x){const o=open===x.k;return `<li class="mlr${x.g?" got":""}${o?" op":""}"><button type="button" class="mlc" role="checkbox" aria-checked="${!!x.g}" data-mlg="${esc(x.k)}" aria-label="Got it: ${esc(x.n)}">${x.g?"\u2713":""}</button>${im(x)}<button type="button" class="mlt" data-mlo="${esc(x.k)}" aria-expanded="${o}"><b>${tie(x.n)}</b><small>${x.g?`Got it ${ymd(x.g)}`:tie(sub(x)||"You wrote this in")}</small>${x.nt&&!o?`<small class="mln">${esc(x.nt)}</small>`:""}</button><em>${price(x)}</em>
 ${o?`<div class="mlm">${x.pn?`<small class="mlpn">Part number <b>${esc(x.pn)}</b>${x.y?`. Fits ${yrT(x)}`:""}</small>`:""}<label>Note<input type="text" maxlength="160" data-mlnt="${esc(x.k)}" value="${esc(x.nt||"")}" placeholder="Color, size, who has one"></label>${x.g?`<label>What you paid<span class="mlp">$<input type="text" inputmode="decimal" maxlength="9" data-mlpd="${esc(x.k)}" value="${x.pd??""}" placeholder="${x.p!=null&&!x.yd?x.p:""}"></span></label>`:""}<p>${x.u?`<a href="${esc(x.u)}" target="_blank" rel="${/amzn\.to|amazon\./.test(x.u)?"sponsored ":""}noopener">${/amzn\.to|amazon\./.test(x.u)?"See it on Amazon":"See it at "+esc(x.v==="OBS Step Brothers"?"our shop":x.v==="LG Billet USA"?"LG Billet":x.v||"the store")} \u203a</a>`:""}${x.h?`<a href="#${esc(x.h)}">How to \u203a</a>`:""}<button type="button" data-mlrm="${esc(x.k)}">Take it off</button></p></div>`:""}</li>`}
const showR=x=>{const n=x.A?days(x):null,l=over(x)?"It's over":n==null?"":n<=0?"Happening now":n===1?"Tomorrow":`${n} days`;return `<li class="mlr${over(x)?" got":""}"><a class="mlt" href="${x.h?"#"+esc(x.h):esc(x.u||"#allshows")}"${x.h||!x.u?"":` target="_blank" rel="noopener"`}><b>${tie(x.n)}</b><small>${tie(x.s||"")}</small></a><em class="d">${l}</em><button type="button" class="mlq" data-mlrm="${esc(x.k)}" aria-label="Take ${esc(x.n)} off your list">\u00d7</button></li>`};
const readR=x=>`<li class="mlr"><a class="mlt" href="#${esc(x.h)}"><b>${tie(x.n)}</b><small>${esc(x.s||"")}</small></a><button type="button" class="mlq" data-mlrm="${esc(x.k)}" aria-label="Take ${esc(x.n)} off your list">\u00d7</button></li>`;
const box=(h,r,b)=>`<section class="mlk"><h2>${h}${r?`<span>${r}</span>`:""}</h2>${b}</section>`;
const gate=()=>`<section class="mlk mlgate"><h2>It's free when you sign in</h2><p>Add parts, articles and shows from anywhere in the guide. See what your parts add up to, then take the list to the junkyard with\u00a0you.</p><button type="button" class="mlgo" data-mlin>Sign in</button></section>`;
let bH="";
window.mlPage=(o,builds)=>{if(builds!=null)bH=builds;if(!signed()){o.innerHTML=gate();return}old();fresh();
 if(!asked&&list().some(x=>x.k.startsWith("a:"))&&typeof loadAMD==="function"){asked=true;loadAMD().then(()=>{fresh();need();draw()}).catch(()=>{asked=false})}
 if(hash()==="lists-yard")return yard(o);
 const L=list(),{P,todo,pr,left,spent}=sums(L),S=L.filter(x=>x.t==="show").sort((a,b)=>over(a)-over(b)||(a.A||9e15)-(b.A||9e15)),D=L.filter(x=>x.t==="read"),nx=S.find(x=>x.A&&!over(x)),got=P.filter(x=>x.g).sort((a,b)=>b.g-a.g);
 o.innerHTML=(pr.length||spent?`<section class="mlk mltot"><div><small>Still to buy</small><b>${usd(left)}</b></div><p>${spent?`${usd(spent)} spent so far<br>`:""}${todo.length&&pr.length<todo.length?`${pr.length} of ${todo.length} parts have a\u00a0price`:"Before shipping and\u00a0tax"}</p></section>`:"")
 +box("Parts",P.length?`${got.length} of ${P.length} got\u00a0it`:"",`${P.length?`<ul class="mll">${[...todo,...got].map(row).join("")}</ul>`:`<p>Tap <b>Add to list</b> on any part in the guide and it lands\u00a0here.</p>`}<form class="mlw" data-mlw><input type="text" maxlength="80" placeholder="Write one in" aria-label="Write in a part"><button type="submit">Add to list</button></form>${todo.length?`<button type="button" class="mlgo" data-mlyd>Take it to the junkyard</button>`:""}${P.length?`<button type="button" class="mlln" data-mlsend>Send my list</button>`:""}${P.some(x=>/^(AMD|LG)/.test(x.v||""))?`<p class="mlf">Prices are what AMD and LG Billet listed when we checked. Look at their page before you\u00a0order.</p>`:""}${P.some(x=>/amzn\.to|amazon\./.test(x.u||""))?`<p class="mlf">The Amazon links are affiliate links. As an Amazon Associate, OBS Step Brothers earns from qualifying\u00a0purchases.</p>`:""}`)
 +(S.length?box("Shows",nx?days(nx)<=0?"One's on right\u00a0now":`Next one in ${days(nx)} day${days(nx)===1?"":"s"}`:"",`<ul class="mll">${S.map(showR).join("")}</ul>`):"")
 +(D.length?box("Read later",`${D.length} saved`,`<ul class="mll">${D.map(readR).join("")}</ul>`):"")
 +(bH?`<section class="mlk mlbd">${bH}</section>`:"")
 +box("My notes","",`<textarea rows="4" maxlength="8000" data-mlnotes placeholder="Measurements, phone numbers, what the guy at the yard said">${esc(localStorage.getItem("obsmynotes")||"")}</textarea>`)}
/* part pictures for a list that came from another phone */
function need(){const P=pics();const Z=new Set(list().filter(x=>x.z&&!P[x.k]).map(x=>x.z));for(const z of Z){if(typeof PIM==="undefined")return;PIL[z]||(PIL[z]=fetch("amdimg-"+z+".json").then(r=>r.json()).then(d=>Object.assign(PIM,d)).catch(()=>{delete PIL[z]}));PIL[z].then(()=>{for(const x of list())if(x.z===z&&!pics()[x.k])picPut(x.k,PIM[x.k.slice(2)]);draw()})}}
/* ---- at the junkyard: big buttons, works with no signal ---- */
const today=t=>new Date(t).toDateString()===new Date().toDateString();
function yard(o){const L=list().filter(x=>x.t==="part"),T=L.filter(x=>!x.g),G=L.filter(x=>x.yd&&x.g&&today(x.g)).sort((a,b)=>a.g-b.g),sp=G.reduce((a,x)=>a+(x.pd||0),0),sv=G.reduce((a,x)=>a+(x.pd!=null&&x.p!=null?Math.max(0,x.p-x.pd):0),0);
 const r=x=>`<li class="mlr${x.g?" got":""}"><button type="button" class="mlc" role="checkbox" aria-checked="${!!x.g}" data-mly="${esc(x.k)}" aria-label="Pulled it: ${esc(x.n)}">${x.g?"\u2713":""}</button>${im(x)}<span class="mlt"><b>${tie(x.n)}</b><small>${tie([x.s,x.y?"Fits "+yrT(x).replace(/\b19/g,""):"",x.f].filter(Boolean).join(". "))}</small>${x.nt?`<small class="mln">${esc(x.nt)}</small>`:""}${x.g?`<label class="mlp">You paid $<input type="text" inputmode="decimal" maxlength="9" data-mlpd="${esc(x.k)}" value="${x.pd??""}" placeholder="0"></label>`:""}</span></li>`;
 o.innerHTML=`<div class="mlyd">${box(T.length?"Pull these":G.length?"You got it all":"Nothing to pull",T.length?`${T.length} left`:"",`<ul class="mll">${[...T,...G].map(r).join("")}</ul>`)}<section class="mlk mltot" id="mlys"${G.length?"":" hidden"}>${yS(sp,sv)}</section>${box("See something else you need?","",`<form class="mlw" data-mlw><input type="text" maxlength="80" placeholder="Write it in" aria-label="Write in a part"><button type="submit">Add to list</button></form>`)}</div>`}
const yS=(sp,sv)=>`<div><small>Spent today</small><b>${usd(sp)}</b></div>${sv?`<div class="r"><small>Saved over new</small><b>${usd(sv)}</b></div>`:""}`;
function draw(){if(/^lists(-|$)/.test(hash())){const o=$("lout"),h=document.querySelector("#v-lists h1");if(h)h.textContent=hash()==="lists-yard"?"At the yard":"My list";if(o)mlPage(o)}card()}
window.mlDraw=draw;
/* ---- the card in My garage, right under the map ---- */
function card(){const c=$("mlcard");if(!c)return;if(!signed()){const h=`<div><h2>My list</h2><p>Save parts, articles and shows, and see what it adds up\u00a0to.</p></div><button type="button" class="mlgo" data-mlin>Sign in</button>`;if(c.dataset.h!==h){c.innerHTML=h;c.dataset.h=h}return}
 const L=list(),{todo,pr,left}=sums(L),s=L.filter(x=>x.t==="show"&&!over(x)),d=L.filter(x=>x.t==="read").length,w=[todo.length?`${todo.length} part${todo.length>1?"s":""}`:"",s.length?`${s.length} show${s.length>1?"s":""}`:"",d?`${d} to read`:""].filter(Boolean).join(", ");
 const h=`<a href="#lists"><span><h2>My list</h2><small>${w||"Parts, shows and things to read\u00a0later"}</small></span>${pr.length?`<b>${usd(left)}</b>`:""}<i aria-hidden="true">\u203a</i></a>`;if(c.dataset.h!==h){c.innerHTML=h;c.dataset.h=h}}
window.mlCard=card;
/* ---- taps and typing ---- */
const signIn=()=>{shut();if(window.obsAsk)window.obsAsk("list",[hash()||"home"]);else location.hash="signin"};
const num=v=>{const n=parseFloat(String(v).replace(/[^0-9.]/g,""));return isFinite(n)&&String(v).trim()!==""?Math.round(n*100)/100:null};
document.addEventListener("click",e=>{const t=e.target.closest?.("[data-ml],[data-mlx],[data-mlin],[data-mlg],[data-mly],[data-mlo],[data-mlrm],[data-mlsend],[data-mlyd]");if(!t){if(e.target.id==="mlask")shut();return}
 e.preventDefault();e.stopPropagation();const d=t.dataset;
 if(d.ml!=null)return tap(d.ml);if(d.mlx!=null){try{localStorage.removeItem(PEND)}catch{}return shut()}if(d.mlin!=null)return signIn();
 if(d.mlyd!=null){location.hash="lists-yard";return}
 if(d.mlg!=null){edit(d.mlg,x=>{if(x.g){delete x.g;delete x.pd;delete x.yd}else x.g=Date.now()});draw()}
 else if(d.mly!=null){const x=edit(d.mly,x=>{if(x.g){delete x.g;delete x.pd;delete x.yd}else{x.g=Date.now();x.yd=1}});draw();if(x?.g)document.querySelector(`[data-mlpd="${CSS.escape(x.k)}"]`)?.focus()}
 else if(d.mlo!=null){open=open===d.mlo?"":d.mlo;draw()}
 else if(d.mlrm!=null){put(list().filter(x=>x.k!==d.mlrm));const P=pics();delete P[d.mlrm];try{localStorage.setItem("mlpics",JSON.stringify(P))}catch{}paint();draw();say("Took it off your list")}
 else if(d.mlsend!=null)send()},true);
document.addEventListener("keydown",e=>{if(e.key==="Escape")shut()});
document.addEventListener("submit",e=>{const f=e.target.closest?.("[data-mlw]");if(!f)return;e.preventDefault();const i=f.querySelector("input"),n=i.value.trim();if(!n)return;add([["w:"+Date.now().toString(36),{t:"part",n}]]);draw();document.querySelector("#lout [data-mlw] input")?.focus({preventScroll:true})});
document.addEventListener("input",e=>{const d=e.target.dataset||{};if(d.mlnotes!=null){try{localStorage.setItem("obsmynotes",e.target.value)}catch{}}else if(d.mlnt!=null)edit(d.mlnt,x=>{x.nt=e.target.value.trim()});else if(d.mlpd!=null){edit(d.mlpd,x=>{const n=num(e.target.value);if(n==null)delete x.pd;else x.pd=n});const y=$("mlys");if(y){const G=list().filter(x=>x.yd&&x.g&&today(x.g));y.innerHTML=yS(G.reduce((a,x)=>a+(x.pd||0),0),G.reduce((a,x)=>a+(x.pd!=null&&x.p!=null?Math.max(0,x.p-x.pd):0),0))}}});
document.addEventListener("change",e=>{if(e.target.dataset?.mlpd!=null&&hash()==="lists")draw()});
function send(){const L=list(),{P,pr,left,todo}=sums(L),t=["My parts list, from the OBS Step Brothers Ultimate Builders Guide","",...P.map(x=>`${x.g?"[x]":"[ ]"} ${x.n}${x.s?", "+x.s:""}${x.pn?` (AMD ${x.pn})`:""}${!x.g&&x.p!=null?", about "+usd(x.p):""}${x.nt?". "+x.nt:""}`),...(pr.length?["",`Still to buy: ${usd(left)}${pr.length<todo.length?` (${pr.length} of ${todo.length} have a price)`:""}`]:[]),"","https://guide.obsstepbrothers.com"].join("\n");
 if(navigator.share)navigator.share({text:t}).catch(()=>{});else navigator.clipboard?.writeText(t).then(()=>say("Copied. Paste it anywhere"),()=>say("That didn't copy. Try again"))}
addEventListener("obsacct",()=>{paint();pend();draw()});[400,2500].forEach(t=>setTimeout(()=>{pend();card()},t));addEventListener("hashchange",()=>setTimeout(()=>{card();if(/^lists/.test(hash()))draw()},0));
const st=document.createElement("style");st.textContent=`
.mlb{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:44px;padding:0 4px;border:0;background:none;color:#2f5d7e;font:700 15px/1.1 AR,sans-serif;white-space:nowrap;cursor:pointer}.mlb i{font:800 18px/1 AR,sans-serif;font-style:normal}.mlb.sm{width:44px;flex:none;padding:0}.mlb.sm i{font-size:23px}
#backbar:not([hidden]){display:flex;justify-content:space-between;align-items:center;gap:12px}
.prow.pr2{grid-template-columns:98px minmax(0,1fr);gap:6px 10px;padding:10px 0;align-items:center}.pr2>img,.pr2>.noimg{width:98px!important;height:72px!important;background:#fff!important;align-self:start}.pr2 small{margin-top:2px!important}.pr2 .pgo{margin:0!important;min-height:44px!important;justify-content:center;padding:8px 10px!important}.pr2 .gbadd{grid-column:1/-1}
.w3b{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:8px}.w3b .btn{width:auto!important;margin:0!important;padding:8px 4px!important;font-size:15px!important}.dcm{min-height:38px;width:100%}.prow.sprow{display:block!important}.mlpair{display:flex;align-items:center;gap:10px}.mlpair .btn{flex:1;margin:0!important}.dmw{display:flex;align-items:center}.dmw .dmr{flex:1;min-width:0}.calrw{display:flex;align-items:center}.calrw .calr{flex:1;min-width:0}.calrw{border-top:1.5px solid #cfc8ba}.calrw .calr{border-top:0!important}.actop .mlb{margin-left:auto;flex:none}
#mlsay{position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom));transform:translate(-50%,20px);z-index:9990;display:flex;gap:16px;align-items:center;justify-content:space-between;width:max-content;max-width:min(92vw,460px);padding:14px 18px;border-radius:14px;background:#1d1d1f;color:#fff;font:700 15.5px/1.3 AR,sans-serif;opacity:0;pointer-events:none;transition:.22s}#mlsay.on{opacity:1;transform:translate(-50%,0);pointer-events:auto}#mlsay a{color:#ffcf3f;white-space:nowrap;text-decoration:none}
#mlask{position:fixed;inset:0;z-index:9995;background:rgba(20,18,14,.45);display:flex;align-items:flex-end;justify-content:center}.mlsh{position:relative;width:min(100%,480px);background:#fbf9f4;border-radius:22px 22px 0 0;padding:26px 22px calc(26px + env(safe-area-inset-bottom));color:#1d1d1f}.mlsh:focus{outline:0}.mlsh h3{margin:0 44px 8px 0;font:900 32px/1 BS,Impact,sans-serif;text-transform:uppercase}.mlsh p{margin:0 0 18px;font:400 17px/1.45 AR,sans-serif}.mlx{position:absolute;right:12px;top:14px;width:44px;height:44px;border:0;background:none;font:400 30px/1 AR,sans-serif;color:#1d1d1f;cursor:pointer}@media(min-width:700px){#mlask{align-items:center}.mlsh{border-radius:22px}}
.mlgo{display:flex;align-items:center;justify-content:center;width:100%;min-height:50px;margin:12px 0 0;border:0;border-radius:13px;background:linear-gradient(#37698c,#2c5877);color:#fff!important;font:700 17px/1.2 AR,sans-serif;text-decoration:none!important;cursor:pointer}
.mlk,#mlcard{background:linear-gradient(180deg,#fdfcf9,#f7f4ed);border-radius:20px;padding:16px;margin:0 0 12px;box-shadow:0 0 0 .5px rgba(130,110,70,.18),0 5px 16px rgba(80,60,25,.07);color:#1d1d1f}.mlk h2,#mlcard h2{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:0!important;font:900 26px/1 BS,Impact,sans-serif!important;text-transform:uppercase;color:#1d1d1f}.mlk h2 span{font:600 14px/1.2 AR,sans-serif;text-transform:none;color:#5b5448;text-align:right}.mlk>p{margin:10px 0 0;font-size:16px;line-height:1.45}.mlk .mlf{font-size:13.5px;color:#5b5448}
.mltot{display:flex;justify-content:space-between;align-items:flex-end;gap:12px}.mltot[hidden]{display:none}.mltot small{display:block;font:600 14px/1.3 AR,sans-serif;color:#5b5448}.mltot b{display:block;font:900 44px/1 BS,Impact,sans-serif}.mltot>p{margin:0!important;text-align:right;font-size:14px!important;color:#5b5448}.mltot .r{text-align:right}.mltot .r b{color:#2f5d7e}
.mll{list-style:none!important;margin:8px 0 0!important;padding:0!important}.mlpn{flex:0 0 100%;font-size:14.5px;color:#5b5448}.mlr{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:9px 0;margin:0!important;border-top:1px solid #e6e0d3}.mlr:first-child{border-top:0}.mlr>img{width:46px;height:42px;object-fit:contain;background:#fff;border-radius:8px;flex:none}.mlc{position:relative;flex:none;width:27px;height:27px;padding:0;border:2px solid #a79f8f;border-radius:8px;background:#fff;color:#fff;font:800 17px/1 AR,sans-serif;cursor:pointer}.mlc::after{content:"";position:absolute;inset:-10px}.mlc[aria-checked=true]{background:#2f5d7e;border-color:#2f5d7e}
.mlt{flex:1;min-width:0;padding:2px 0;border:0;background:none;text-align:left;color:#1d1d1f!important;text-decoration:none!important;cursor:pointer;font:400 16px/1.25 AR,sans-serif}.mlt b{display:block;color:#1d1d1f;font-weight:700;font-size:16px}.mlt small{display:block;margin-top:2px;font-size:13.5px;line-height:1.3;color:#5b5448}.mlt .mln{color:#2f5d7e}.mlr>em{flex:none;font:800 16px/1 AR,sans-serif}.mlr>em small{font:600 12px AR,sans-serif;color:#5b5448}.mlr>em.d{font-weight:700;font-size:14px;color:#5b5448}.mlr.got .mlt b,.mlr.got>em{color:#8b8373}.mlr.got>img{opacity:.55}.mlq{flex:none;width:36px;height:44px;margin-right:-8px;border:0;background:none;color:#8b8373;font:400 24px/1 AR,sans-serif;cursor:pointer}
.mlm{flex:0 0 100%;display:flex;flex-wrap:wrap;gap:10px;padding:2px 0 6px}.mlm label{flex:1 1 130px;font:600 14px/1.3 AR,sans-serif;color:#5b5448}.mlm input,.mlw input,.mlk textarea,.mlp input{width:100%;min-height:46px;margin-top:4px;padding:10px 12px;border:1px solid #cfc7b6;border-radius:11px;background:#fff;color:#1d1d1f;font:400 16px/1.3 AR,sans-serif}.mlm .mlp{display:flex;align-items:center;gap:6px}.mlm p{flex:0 0 100%;display:flex;flex-wrap:wrap;gap:0 18px;margin:0!important}.mlm a,.mlm p button,.mlln{min-height:44px;display:inline-flex;align-items:center;padding:0;border:0;background:none;color:#2f5d7e!important;font:700 15.5px/1.2 AR,sans-serif;text-decoration:none!important;cursor:pointer}.mlm p button{color:#5b5448!important;margin-left:auto}.mlln{width:100%;justify-content:center;margin-top:4px}
.mlw{display:flex;gap:8px;margin-top:10px}.mlw input{margin:0;flex:1;min-width:0}.mlw button{flex:none;min-height:46px;padding:0 14px;border:0;border-radius:11px;background:#d9e2e7;color:#2f5d7e;font:700 15px/1 AR,sans-serif;cursor:pointer}.mlk textarea{min-height:110px;resize:vertical;margin-top:10px}
.mlyd .mlc{width:46px;height:46px;border-radius:13px;font-size:28px}.mlyd .mlc::after{inset:-6px}.mlyd .mlr{padding:13px 0;gap:13px}.mlyd .mlt b{font-size:20px}.mlyd .mlt small{font-size:15.5px}.mlyd .mlr>img{width:58px;height:52px}.mlyd .mlp{display:flex;align-items:center;gap:6px;margin-top:6px;font:700 16px/1 AR,sans-serif;color:#1d1d1f}.mlyd .mlp input{width:96px;margin:0}
#mlcard{margin:14px 0;max-width:560px}#mlcard a{display:flex;align-items:center;gap:12px;color:#1d1d1f;text-decoration:none}#mlcard a>span{flex:1;min-width:0}#mlcard small{display:block;margin-top:4px;font:600 14.5px/1.3 AR,sans-serif;color:#5b5448}#mlcard b{font:900 32px/1 BS,Impact,sans-serif}#mlcard i{font:800 22px/1 AR,sans-serif;font-style:normal;color:#2f5d7e}#mlcard p{margin:6px 0 0;font-size:15.5px;line-height:1.4}
.mlbd h2{margin-bottom:10px!important}.mlbd .ml{background:rgba(255,255,255,.6)}.mlbd .ml:last-child{margin-bottom:0}`;document.head.append(st);
})();
