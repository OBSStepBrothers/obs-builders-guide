/* Home screen 2: what's new, the hero truck, the four doors, the pack badge, the Build page,
   and the parallax that runs across the guide. Loaded after app.js. */
(()=>{
const $=i=>document.getElementById(i),esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const still=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
const J=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch{return d}};

/* ---------- what's new: add a date block on top each time something goes in ---------- */
let UPD=[
 {d:"2026-12-31",n:"December 31, 2026",l:[
  ["wiring-fuel","Cranks but gets no fuel, made simpler","The short answer and a picture come first now","Fix"],
  ["dash","Interior parts matched to your dash","Factory look and billet for all four dashes, plus doors, seats and trim","Build"],
  ["wiring-h-inside","The interior, year by year","Square and round dashes, seats, seat belts and door panels","Learn"],
  ["wiring-fuses95","Fuses, 95 to 98","What every fuse runs, dash and under the hood","Fix"],
  ["wiring-wires95","Wire colors, 95 to 98","Radio, ignition, locks, windows, rear lights and trailer wires","Fix"],
  ["dually","LG Billet dually build","What we found, what we're fixing and how far along it is","Step Brothers"],
  ["wiring-h-hiding","What's hiding in that truck?","Hacked up wiring and the other surprises, before you buy one","Learn"],
  ["buy","Am I buying a bad one?","Take it to the seller's driveway. Check it off and see what the truck really costs","Learn"],
  ["wiring-h-y95","1995, a truck of its own","What only fits a 95, how to pull its codes and what to tell the parts counter","Learn"],
  ["wreck","My truck was in a wreck","Show us where it got damaged and get a list of what to check, with the parts","Fix"],
  ["wiring-mounts","Fenders and hood won't line up?","It might be your cab mounts. Learn from Project Nomad","Fix"],
  ["repair","I need a body or interior part","Pick the section, tap the piece, see where to get it","Fix"],
  ["dash","Dash: factory or billet","Both ways to fix up your dash, side by side","Build"]]},
 {d:"2026-12-30",n:"December 30, 2026",l:[
  ["badges","Daily streaks","Open the guide every day and earn seven new odometer badges","Garage"],
  ["map","Show signs on the map","Real roadside signs mark the shows we're headed to","Map"],
  ["my-club","Show off your truck club","Add your club and it goes on your pin and your cards","Garage"],
  ["settings","A cleaner garage","The map and your badges come first. Your account moved to Settings","Garage"]]},
 {d:"2026-12-29",n:"December 29, 2026",l:[
  ["crew","Welcome to the AMD Garage","The Step Brothers area is now a real garage. Tap the SB button","Step Brothers"],
  ["clubs","Clubs and groups","Find a club, join it, and go in on a group order","Map"],
  ["wiring-h-tuck","Will my wheels tuck?","How to tell before you buy","Learn"],
  ["wiring-h-lugs","Lug nuts, studs and bearings","The right numbers at the parts counter","Learn"],
  ["wiring-h-gears","Gears, sticks and swaps","Rear end codes, manual transmissions, Camaro IRS and electric","Learn"],
  ["allshows","Every 2027 show","Every custom truck and car show we could find, by month and state","Shows"],
  ["shows","Show calendar","Where we'll be in 2027 and the shows we partner with","Shows"],
  ["badges","Badge case","Earn badges at shows and in the guide","My garage"],
  ["map","Shows on the map","Partner shows get their own pin","Map"]]},
 {d:"2026-12-28",n:"December 28, 2026",l:[
  ["map","The OBS map is live","Find OBS owners and shops near you. City only, never an address","Map"],
  ["cards","Trade cards","Share in person with a code, or send by screen name","Cards"],
  ["cards","Edit your own cards","Change the details or photo when the truck changes","Cards"],
  ["garage","Sign in to save your garage","Your trucks and lists on your phone and your computer","My garage"]]},
 {d:"2026-12-27",n:"December 27, 2026",l:[
  ["wiring-tirewear","Eating front tires after lowering","Read the tire, the knockouts, and how to tell if something's bent","Fix it"],
  ["builder","Stance builder: 11 body styles","Regular, extended and crew cabs, long beds and duallys","Build"],
  ["parts-billet","Billet parts","71 billet pieces from LG Billet USA and Spare Time Billet","Parts"],
  ["crew","LG Billet USA is a partner","Next to Auto Metal Direct on the Step Brothers page","Step Brothers"],
  ["sbh","El Matador build","Hector's bagged LS 1990 stepside","Step Brothers"],
  ["sbg","Project Nomad build","Gary's cammed LS 1988 stepside","Step Brothers"],
  ["guide","Every OBS pickup at the same scale","Now with crew cabs and duallies","Learn"],
  ["cards","Card collections and My garage cards","Group your cards any way you like","Cards"],
  ["crew","Made by the Step Brothers","Our own parts, our trucks and partners","Step Brothers"],
  ["garage","My garage","Save your trucks and see what fits","Garage"],
  ["parts","Find a part","Auto Metal Direct parts by area of the truck","Parts"],
  ["wiring-clsw","Needle gauges in an 88 to 91","The moonie cluster swap","Build"]]},
 {d:"2026-12-24",n:"December 24, 2026",l:[
  ["wiring-gascap","Runs a while, then dies","The gas cap check","Fix"]]}
];
/* posts from the owner's Control room arrive here and go on top */
const BASE=UPD.map(u=>({...u,l:[...u.l]}));window.obsUPD=()=>BASE;
window.obsNews=posts=>{const g=BASE.map(u=>({...u,l:[...u.l]}));for(const p of posts){if(!/^\d{4}-\d\d-\d\d$/.test(p.d))continue;let u=g.find(x=>x.d===p.d);if(!u){u={d:p.d,n:p.n||p.d,l:[]};g.push(u)}if(!u.l.some(x=>x[1]===p.l[1]))u.l.unshift(p.l)}g.sort((a,b)=>a.d<b.d?1:a.d>b.d?-1:0);UPD=g;if(FIRST)try{localStorage.setItem(NEWK,UPD[0].d)}catch{}banner();navNews();if(location.hash==="#new")window.newV()};
const NEWK="obsnewseen",isNew=()=>(localStorage.getItem(NEWK)||"")<UPD[0].d;
window.newV=()=>{$("newout").innerHTML=`<h1>What's new</h1>
 ${UPD.map(u=>`<section class="nwd"><h2>${esc(u.n)}</h2><ul>${u.l.map(([v,t,s,where])=>`<li><a href="#${esc(v)}"><span><b>${esc(t)}</b><small>${esc(s)} · ${esc(where)}</small></span><i aria-hidden="true">›</i></a></li>`).join("")}</ul></section>`).join("")}
 <p class="sm">The banner on the home screen goes away once you've seen this page, and comes back the next time we add something.</p>`;
 try{localStorage.setItem(NEWK,UPD[0].d)}catch{}banner()};
function banner(){const b=$("hnew");if(b)b.hidden=!isNew()}
/* ---------- somebody new, or not signed in ----------
   Not signed in: "What are you here to do?" comes right under the truck, then search. Favorites wait until they star something.
   First visit on this phone: nothing is "new since your last visit" yet, so the banner starts from here. Signed in: the home page never changes. */
const FIRST=(()=>{try{const f=!localStorage.getItem("obsacct")&&!localStorage.getItem("obslastin")&&!localStorage.getItem(NEWK);if(f)localStorage.setItem(NEWK,UPD[0].d);return f}catch{return false}})();
function guest(){let g=false;try{g=!localStorage.getItem("obsacct")}catch{}document.body.classList.toggle("newv",g);document.body.classList.toggle("nofav",g&&!localStorage.getItem("obsfav"));
 const d=$("hdoors"),x=$("hx");if(!d||!x)return;const L=d.previousElementSibling?.classList.contains("dimln")?d.previousElementSibling:null;if(g&&x.compareDocumentPosition(d)&4){L&&x.before(L);x.before(d)}else if(!g&&x.compareDocumentPosition(d)&2){x.after(d);L&&x.after(L)}}
addEventListener("obsacct",guest);addEventListener("hashchange",()=>setTimeout(guest,0));[0,300,1500].forEach(t=>setTimeout(guest,t));

/* ---------- the hero: their truck first, or one of ours ---------- */
const OURS=[{v:"sb",ym:"1994 C1500 Sportside",img:"gtruck.webp",cut:1,name:"Redemption",line:"Garren's 1994 Sportside · 4/6 on 22s"},{v:"sbj",ym:"1990 C1500 Stepside",img:"juston.webp",cut:1,name:"Grandpa's Hand Me Down",line:"Juston's bagged 1990 stepside"},{v:"sbg",ym:"1988 C1500 Stepside",img:"gary-new.webp",cut:1,name:"Project Nomad",line:"Gary's cammed LS 1988 stepside · 4/6 on 18s"},{v:"sbh",ym:"1990 Cheyenne Stepside",img:"hector-cut.webp",cut:1,name:"El Matador",line:"Hector's bagged LS 1990 stepside"}];
let pick=null;
function cardImg(gid){return new Promise(ok=>{if(!gid)return ok(null);try{const q=indexedDB.open("obscards",2);q.onupgradeneeded=()=>{q.transaction.abort();ok(null)};q.onerror=()=>ok(null);q.onsuccess=()=>{const db=q.result;try{const r=db.transaction("cards").objectStore("cards").getAll();r.onsuccess=()=>{const x=(r.result||[]).filter(c=>c&&c.gid===gid&&c.c&&c.c.img).sort((a,b)=>b.t-a.t)[0];ok(x?{img:x.c.img,cut:!!x.c.cut}:null)};r.onerror=()=>ok(null)}catch{ok(null)}}}catch{ok(null)}})}
async function hero(){const h=$("hhero");if(!h)return;const m=window.LOOK?.mine?.(),g=(window.garage?.()||[]).find(t=>m&&window.sameT?.(t,m))||m;
 let o;if(g){const p=await cardImg(g.id),nm=window.gName?.(g)||"My truck",ln=[g.y,g.model,g.bed&&/Sportside/.test(g.bed)?"Sportside":g.cab,(g.df||g.dr)?`${g.df||"stock"}/${g.dr||"stock"}`:"",g.fw?`on ${String(g.fw).split("x")[0]}s`:""].filter(Boolean).join("\u00a0· ").replace(/\u00a0· ([^·]*)$/,"\u00a0·\u00a0$1");
  o={kick:"From My garage",name:nm,ym:[g.y,g.model,g.bed&&/Sportside/.test(g.bed)?"Sportside":""].filter(Boolean).join(" "),line:ln,img:p?.img||null,cut:p?.cut,btn:["#garage","Switch truck"],none:!p}}
 else{pick=pick||OURS[Math.floor(Math.random()*OURS.length)];o={kick:"Step Brothers build",name:pick.name,ym:pick.ym,line:pick.line,img:pick.img,cut:pick.cut,sk:pick.sk,btn:["#"+pick.v,"See the build"]}}
 const nw=String(o.name).split(" "),ln1=nw.length>1?nw.slice(0,Math.ceil(nw.length/2)).join(" "):nw[0],ln2=nw.length>1?nw.slice(Math.ceil(nw.length/2)).join(" "):"";
 h.innerHTML=`<div class="hwall"></div><div class="htitle"><h2 class="ht1">${esc(ln1)}${ln2?`<br><em>${esc(ln2)}.</em>`:"."}</h2><div class="hstripe"><i></i><i></i><i></i><span>${esc(o.ym||"")}</span></div></div>${o.img?`<img class="htrk${o.cut?"":" ph"}${o.sk?" sk":""}" src="${esc(o.img)}" alt="${esc(o.name)}"><div class="hnote" aria-hidden="true">${esc(String(o.line).split(" · ").slice(-1)[0].replace(/ (\S+) (\S+)$/,"\u00a0$1\u00a0$2"))}<svg viewBox="0 0 70 60" fill="none" stroke="#cf1f25" stroke-width="2.4" stroke-linecap="round"><path d="M60 6 C50 22 38 34 14 50"/><path d="M14 50 L26 47 M14 50 L19 39"/></svg></div>`:`<a class="hmk" href="#cards" data-gmk="1"><b>Make its card</b><span>Add a photo of ${esc(o.name)} and it shows up right here</span></a>`}<div class="hfloor"></div>
 <div class="hcap"><div><small>${esc(o.kick)}</small><b>${esc(o.name)}</b><span>${esc(o.line)}</span></div><a class="hbtn" href="${o.btn[0]}">${o.btn[1]}</a></div>`;px()}

/* ---------- the four doors ---------- */
const DICO={"guide": "<svg viewBox=\"0 0 64 40\" fill=\"none\" stroke=\"#1d1d1f\" stroke-width=\"1.7\"><path d=\"M32 8 C24 3 12 3 4 6 V36 C12 33 24 33 32 38 C40 33 52 33 60 36 V6 C52 3 40 3 32 8 Z\"/><path d=\"M32 8 V38\"/><path d=\"M10 14h14M10 20h14M40 14h14M40 20h10\" stroke-width=\"1.1\"/></svg>", "wiring": "<svg viewBox=\"0 0 64 40\" fill=\"none\" stroke=\"#1d1d1f\" stroke-width=\"1.7\" stroke-linecap=\"round\"><path d=\"M6 20h10\"/><rect x=\"16\" y=\"13\" width=\"30\" height=\"14\" rx=\"4\"/><path d=\"M22 17v6M27 17v6M32 17v6\" stroke-width=\"1.1\"/><rect x=\"37\" y=\"15.5\" width=\"7\" height=\"9\" rx=\"1.5\" fill=\"rgba(207,31,37,.3)\" stroke=\"#cf1f25\"/><path d=\"M46 20 C54 20 52 32 60 32\"/><path d=\"M40 9 l2 -5 M44 10 l4 -4 M36 9 l-1 -5\" stroke=\"#cf1f25\" stroke-width=\"1.3\"/></svg>", "build": "<svg viewBox=\"0 0 64 40\" fill=\"none\" stroke=\"#1d1d1f\" stroke-width=\"1.7\"><path d=\"M12 5h40M12 35h40\"/><path d=\"M16 5 L48 9 L16 13 L48 17 L16 21 L48 25 L16 29 L48 35\"/></svg>", "parts": "<svg viewBox=\"0 0 64 40\" fill=\"none\" stroke=\"#1d1d1f\" stroke-width=\"1.7\"><path d=\"M20 4 L34 4 L41 16 L34 28 L20 28 L13 16 Z\"/><circle cx=\"27\" cy=\"16\" r=\"5\"/><path d=\"M47 9 V36 M43 13 H51 M43 19 H51 M43 25 H51 M43 31 H51\" stroke-width=\"1.2\"/></svg>"};
const DOORS=[["wiring","Fix","Something's wrong","door-fix.webp","A hand holding a lit test light on the wiring under an OBS dash"],["guide","Learn","Know your truck","door-learn.webp","A factory manual open to a blueprint of an OBS pickup, with headlights and a gray Chevy behind"],["build","Build","Change it","door-build.webp","A lowered OBS Chevy on jack stands with a front wheel off"],["parts","Parts","Where to get it","door-parts.webp","A new grille, headlights, bumper and trim laid out on a carport floor"]];
function doors(){const hx=$("hx");if(!hx||$("hdoors"))return;const d=document.createElement("section");d.id="hdoors";d.setAttribute("aria-label","What are you here to do?");
 d.innerHTML=`<h2>What are you here to do?</h2><div class="dg">${DOORS.map(([v,n,s],i)=>`<a class="door sh" href="#${v}"><b>${n}</b><span class="dsub">${s}</span><span class="dic" aria-hidden="true"><img src="dr-${({guide:"learn",wiring:"fix",build:"build",parts:"parts"})[v]}.webp" alt="" loading="lazy"></span></a>`).join("")}</div>`;
 hx.after(d);const ar=$("hareas");if(ar&&!$("harh")){const t=document.createElement("div");t.id="harh";t.innerHTML=`<h2>Or start from a part of the truck</h2><p>How it works, what goes wrong, what changes and where to get parts, all in one place.</p>`;ar.before(t)}px()}

/* ---------- never leave one word alone on the last line: the last two words stay together, everywhere, as pages are drawn ---------- */
(()=>{const Q="p,li,small,dd,label,h1,h2,h3,h4,h5,summary,figcaption,blockquote,.lead,.hint,b,strong,span,div,em,a,dt,td",ANY=/^(B|STRONG|SPAN|DIV|EM|A)$/,seen=new WeakSet(),
 last=e=>{let n=e.lastChild;while(n){if(n.nodeType===3){if(n.data.trim())return n;n=n.previousSibling}else if(n.nodeType===1){if(/^(BR|INPUT|SELECT|TEXTAREA|SVG|IMG)$/i.test(n.tagName))return null;if(!n.textContent.trim()){n=n.previousSibling;continue}if(/^(P|DIV|UL|OL|LI|H[1-6]|BUTTON|LABEL|SMALL)$/.test(n.tagName))return null;n=n.lastChild}else n=n.previousSibling}return null},
 fix=e=>{if(ANY.test(e.tagName)){let own=0;for(const n of e.childNodes)if(n.nodeType===3&&n.data.trim().includes(" ")){own=1;break}if(!own)return;const d=getComputedStyle(e).display;if(d==="inline"&&!e.classList.contains("lnk")||d==="none"&&!e.offsetParent&&e.tagName!=="DIV"&&e.tagName!=="B"&&e.tagName!=="SPAN")return}if(e.isContentEditable||e.closest("svg"))return;const w=e.textContent.trim().split(/\s+/).length;if(w<3)return;const t=last(e);if(!t)return;const m=t.data.match(/^([\s\S]*\S)?([ \n]+)(\S{1,16})(\s*)$/);if(m&&m[3].length>0)t.data=(m[1]||"")+"\u00a0"+m[3]+m[4]},
 run=r=>{if(r.nodeType===1&&r.matches(Q))fix(r);r.querySelectorAll&&r.querySelectorAll(Q).forEach(fix)},
 watch=root=>{if(!root||seen.has(root))return;seen.add(root);run(root.nodeType===9?root.body:root);let q=new Set(),on=0;new MutationObserver(L=>{for(const m of L)for(const n of m.addedNodes){if(n.nodeType===1)q.add(n);else if(n.nodeType===3&&n.parentElement)q.add(n.parentElement)}if(q.size&&!on){on=1;requestAnimationFrame(()=>{on=0;const x=[...q];q=new Set();x.forEach(n=>n.isConnected&&run(n));hosts()})}}).observe(root.nodeType===9?root.body:root,{childList:true,subtree:true})},
 hosts=()=>{for(const i of["chost","whost"]){const h=$(i);if(h){if(h.shadowRoot)watch(h.shadowRoot);for(const c of h.children)if(c.shadowRoot)watch(c.shadowRoot)}}};
 if(window.OBSSAFE>=3)return;watch(document);hosts();window.obsFix=hosts;addEventListener("hashchange",()=>[60,500,1500,4000].forEach(t=>setTimeout(hosts,t)));[500,1500,4000].forEach(t=>setTimeout(hosts,t))})();

/* ---------- the red number on an icon ----------
   Garage: things that need them (acct.js). Cards: unopened packs. Tools, SB and Learn: new things added since they last opened it. */
function navN(k,n,lab){const a=document.querySelector(`nav a[href="#${k}"]`);if(!a)return;let b=a.querySelector(".nb");if(!b){b=document.createElement("span");b.className="nb";const s=a.querySelector("svg");s?s.after(b):a.append(b)}b.textContent=n>9?"9+":n;b.hidden=!n;a.setAttribute("aria-label",lab)}
window.obsNav=navN;
const SECT=v=>/^(parts|tires|offset|codes|bulbs|lists|maint|ttool|tools|builder)/.test(v)?"tools":/^(crew|sb|sbj|sbg|sbh|dually|shows|allshows|showpage)/.test(v)?"crew":/^(guide|wiring|area|buy)/.test(v)?"guide":"",SN={tools:"Tools",crew:"OBS Step Brothers",guide:"Learn"},NSK="obsnavseen";
const nkey=(d,x)=>d+"|"+x[1],nseen=()=>{const v=J(NSK,null);if(v)return new Set(v);const all=UPD.flatMap(u=>localStorage.getItem(NEWK)&&u.d>="2026-12-30"?[]:u.l.map(x=>nkey(u.d,x)));try{localStorage.setItem(NSK,JSON.stringify(all))}catch{}return new Set(all)};
/* which door a new thing is behind: what the list says, or what the page is */
const WH={Fix:"wiring",Learn:"guide",Build:"build",Parts:"parts",Tools:"tools","Step Brothers":"crew",Shows:"crew"},DOORK=x=>{const k=/^wiring-/.test(x[0])?x[0].slice(7):"#"+x[0].split("-")[0];if(window.OBSHOME&&(k[0]!=="#"||/^#(buy|size|wreck|repair)$/.test(k))){const q=OBSHOME(k)[0];return q==="book"?"guide":q==="build"?"build":"wiring"}return WH[x[3]]||SECT(x[0])},OLD=()=>new Date(Date.now()-30*864e5).toISOString().slice(0,10);
const fresh=k=>{const s=nseen(),o=OLD();return UPD.flatMap(u=>u.d<o?[]:u.l.filter(x=>(!k||DOORK(x)===k)&&!s.has(nkey(u.d,x))).map(x=>[u.d,x]))};
const nput=L=>{const s=nseen();L.forEach(([d,x])=>s.add(nkey(d,x)));const live=new Set(UPD.flatMap(u=>u.l.map(x=>nkey(u.d,x))));try{localStorage.setItem(NSK,JSON.stringify([...s].filter(x=>live.has(x))))}catch{}};
function navNews(){for(const k in SN){const n=fresh(k).length;navN(k,n,n?`${SN[k]}, ${n} new`:SN[k])}const g=+localStorage.getItem("obsalerts")||0;navN("garage",g,g?`Garage, ${g} to check`:"Garage");
 document.querySelectorAll("#hdoors .door").forEach(a=>{const n=fresh(a.getAttribute("href").slice(1)).length;let b=a.querySelector(".dnb");if(!n){b&&b.remove();return}if(!b){b=document.createElement("span");b.className="dnb";a.append(b)}b.textContent=n>9?"9+":n;b.setAttribute("aria-label",n+" new")})}
/* follow the red number all the way down: door, then topic, then the page. Every step says NEW, and only opening the page itself clears it.
   If a page has no button to the new thing, a row for it goes at the top, so a number can never lead nowhere (Garren, Jan 1, 2027). tests/newt.py checks every one. */
const upOf=x=>{const k=/^wiring-/.test(x[0])?x[0].slice(7):"#"+x[0],q=window.OBSHOME?.(k)||[];return q[0]==="fix"?"s"+(q[1]+1):q[0]==="book"?"c"+(q[1]+1):""};
function tagNew(h){const root=$("whost")?.shadowRoot,R=[document,root].filter(Boolean);for(const r of R)r.querySelectorAll("main .newt,.newrow").forEach(e=>e.remove());
 const sub=/^wiring-([sc]\d+)$/.exec(h)?.[1]||(h==="wiring-look"?"s10":""),top=h in SN||/^(wiring|build|parts)$/.test(h);if(!sub&&!top)return;
 const mk=()=>{const t=document.createElement("span");t.className="newt";t.textContent="NEW";t.style.cssText="display:inline-block;margin-left:8px;padding:0 8px;border-radius:11px;background:#e0241b;color:#fff;font:800 12px/22px AR,sans-serif;vertical-align:middle";return t},
  put=e=>{const w=e.querySelector("b,h2,h3")||e;if(!e.querySelector(".newt"))w.append(mk())},vis=e=>e.getClientRects().length>0,
  mains=[...document.querySelectorAll("main:not([hidden])"),...(root&&/^wiring/.test(h)?root.querySelectorAll("main"):[])],
  find=(go,hash)=>{const L=[];for(const m of mains)for(const e of m.querySelectorAll("a[href],button[data-go],button[data-v]"))if(!e.closest(".phead,.newrow")&&(e.getAttribute("href")==="#"+hash||e.dataset.go&&(e.dataset.go===go||e.dataset.go==="#"+hash)||e.dataset.v===hash))L.push(e);
   const v=L.find(vis);if(v)return v;for(const e of L){const d=e.closest("details:not([open])"),t=d&&d.querySelector("summary");if(t&&vis(t)){put(t);return e}}return null},rows=[];
 for(const[,x]of fresh()){const door=DOORK(x),up=door==="wiring"||door==="guide"?upOf(x):"",mine=top?door===h||door===SECT(h)&&h in SN&&!/^(wiring|build)$/.test(door):up===sub;if(x[0]===h)continue;
  const e=find(x[0].replace(/^wiring-/,""),x[0]);if(e){put(e);continue}if(!mine)continue;
  const u=top&&up&&find(up,"wiring-"+up);if(u){put(u);continue}rows.push(x)}
 if(!rows.length)return;const m=mains.filter(vis).pop();if(!m)return;const h1=[...m.querySelectorAll("h1")].find(vis),bx=document.createElement("div");bx.className="newrow";bx.style.cssText="margin:12px 0 16px;padding:2px 16px;border-radius:18px;background:linear-gradient(180deg,#fdfcf9,#f7f4ed);box-shadow:0 0 0 .5px rgba(130,110,70,.18),0 5px 16px rgba(80,60,25,.07)";
 const seen=new Set();for(const x of rows){if(seen.has(x[0]))continue;seen.add(x[0]);const l=document.createElement("a");l.href="#"+x[0];l.style.cssText="display:flex;align-items:center;gap:10px;padding:13px 0;color:#1d1d1f;text-decoration:none"+(seen.size>1?";border-top:1px solid #e6e0d3":"");l.innerHTML=`<span style="flex:1;min-width:0"><b style="display:block;font:700 17px/1.3 AR,sans-serif;color:#2f5d7e">${esc(x[1])}</b><small style="display:block;margin-top:2px;font:400 15px/1.35 AR,sans-serif;color:#5b5448">${esc(x[2])}</small></span>`;l.querySelector("b").append(mk());l.onclick=ev=>{ev.preventDefault();location.hash=x[0]};bx.append(l)}
 h1?h1.after(bx):m.prepend(bx)}
function navVisit(){const h=location.hash.slice(1)||"home",d=h.split(".")[0];const L=fresh().filter(([,x])=>x[0]===h||x[0]===d);if(L.length)nput(L);navNews();[200,900].forEach(t=>setTimeout(()=>{if((location.hash.slice(1)||"home")===h){tagNew(h);navNews()}},t))}
addEventListener("hashchange",()=>setTimeout(navVisit,30));setTimeout(navVisit,400);setTimeout(navNews,1500);
/* ---------- unopened packs: a badge on Cards ---------- */
async function badge(){const a=document.querySelector('nav a[href="#cards"]');if(!a)return;let n=0;try{const o=J("obspk",[]);let pk=[];try{pk=(await(await fetch("packs.json",{cache:"no-cache"})).json()).packs||[]}catch{}const ids=new Set([...pk.map(p=>p.id),...(window.OBSDBP||[]).map(p=>p.id)]);n=[...ids].filter(i=>!o.includes(i)).length;n=Math.max(n,+localStorage.getItem("obswait")||0)}catch{}
 let b=a.querySelector(".nb");if(!b){b=document.createElement("span");b.className="nb";a.querySelector("svg").after(b)}b.textContent=n>9?"9+":n;b.hidden=!n;a.setAttribute("aria-label",n?`Cards, ${n} unopened pack${n>1?"s":""}`:"Cards")}
window.obsPacks=()=>badge();addEventListener("obspacks",badge);addEventListener("storage",e=>{if(e.key==="obswait"||e.key==="obspk")badge()});

/* ---------- Build: everything about changing the truck, in one place ---------- */
const BG=[["Stance",[["builder","Suspension and stance","Get it low, and know why it works"],["wiring-h-jdrop","Lower it with springs and spindles","The job, step by step"],["wiring-lean","Fix the Chevy lean","Level it side to side"]]],
 ["Wheels and tires",[["area-wheels","Wheels and tires","Size, offset, backspacing and fit"],["tires","Tire size and gears","Height, speedometer and gears"],["offset","Offset and backspacing","Where a wheel will sit"]]],
 ["Brakes",[["area-brakes","Brakes","Rotors, big brakes and wheel room"],["wiring-rdsc","Rear disc conversion","Drums to discs"],["wiring-mcsw","Newer master cylinder","Why some love it and some hate it"],["wiring-ragj","Steering shaft, no rag joint","Tighten up the steering"]]],
 ["Engine swaps",[["wiring-lsb","LS swap, start to finish","Every step and what goes wrong"],["lsp","LS parts list","What a swap needs"],["wiring-ls","LS swap wiring","Which wires to hook up"],["wiring-e80","4L80E behind an LS","1991 to 93 4L80E"],["ttool","Transmission check","Is that 4L60E right for an LS?"],["wiring-gls","Stock gauges on an LS swap","Keep the factory cluster working"],["area-engine","Engine and drivetrain","Gears, axles and manual swaps"],["wiring-h-automan","Auto to manual, or the other way","What you need from the donor truck"],["wiring-h-irs","Camaro IRS swap","Independent rear suspension"],["wiring-h-ev","Electric swap","What it really takes"]]],
 ["Parts we make",[["wiring-h4q","Swap your headlights to H4","Our retrofit kit, and how to put it in"],["wiring-fogs","Fog light shrouds","Close the gap in the valance"],["wiring-spkg","Dash speaker grilles","No clips to break"]]],
 ["Gauges, lights and wiring",[["wiring-swap-dakota","Dakota Digital gauges","Every wire, and where it goes"],["wiring-swap-relay","Add lights or anything big","Use a relay so you don't cook the switch"],["wiring-swaps","Before you cut a plug off","Do this first, every time"]]],
 ["Inside",[["dash","Dash: factory or billet","Put it back like GM built it, or dress it up"],["wiring-clsw","Needle gauges in an 88 to 91","The moonie cluster swap"],["wiring-h-iswap","Square dash to round, or back","What has to change"],["parts-billet","Billet parts","Dash vents, handles, knobs, pedals and trim"],["area-interior","Interior","Tap a part of the dash"]]],
 ["Outside",[["area-front","Front end","Grilles, lights and what fits what"],["area-body","Body and bed","Rust, panels and trimming for low"]]],
 ["Meet the crew",[["sb","Redemption","Garren's 1994 Sportside"],["sbj","Grandpa's Hand Me Down","Juston's bagged 1990 stepside"],["sbg","Project Nomad","Gary's cammed LS 1988 stepside"],["sbh","El Matador","Hector's bagged LS 1990 stepside"]]]];
window.buildV=()=>{$("buildout").innerHTML=`<h1>Build</h1>
 ${BG.map(([g,l])=>`<section class="bgp"><h2>${g}</h2><div class="bgl cl2">${l.map(([v,n,s])=>`<a href="#${v}"><b>${esc(n)}</b><span>${esc(s)}</span><i aria-hidden="true">›</i></a>`).join("")}</div></section>`).join("")}`;px()};

/* page photos at the top of Learn, Fix and Parts */
function heads(){return;for(const[id,img,k,t,s]of[["v-guide","door-learn.webp","Learn","Know your truck","History, factory specs, sizes and how it all works."],["v-wiring","door-fix.webp","Fix","Something's wrong","Find out why, then trace the wire."],["v-parts","door-parts.webp","Parts","Where to get it","What it looks like, what it does and about what it costs."]]){const m=$(id);if(!m||m.querySelector(":scope>.phead"))continue;const d=document.createElement("div");d.className="phead";d.style.setProperty("--img",`url(${img})`);d.innerHTML=`<div class="phi" data-px=".18"></div><div class="pht"><p class="kick">${k}</p><h2>${t}</h2><p>${s}</p></div>`;m.prepend(d)}wHead()}

/* the guides, history and specs live beside the wiring pages, but they're for learning, so they wear the Learn header */
function wHead(){const d=document.querySelector("#v-wiring>.phead");if(!d)return;const L=/^wiring-(h-|truck)/.test(location.hash.slice(1));if(d.dataset.l===String(L))return;d.dataset.l=L;d.style.setProperty("--img",`url(${L?"door-learn":"door-fix"}.webp)`);d.querySelector(".kick").textContent=L?"Learn":"Fix";d.querySelector("h2").textContent=L?"Know your truck":"Something's wrong";d.querySelector("p:last-child").textContent=L?"History, factory specs and how it all works.":"Find out why, then trace the wire."}
addEventListener("hashchange",()=>setTimeout(wHead,30));setTimeout(wHead,300);setTimeout(wHead,1500);
/* ---------- one shop photo behind everything; the page scrolls over it ---------- */
const DARK=new Set(["guide","size","broke","dually","buy","wreck","repair","dash","home","area","tools","lsp","sb","sbj","sbg","sbh","ttool","maint","build","new","parts","garage","wiring"]);
function bgLayer(){let b=$("bgimg");if(!b){b=document.createElement("div");b.id="bgimg";b.setAttribute("aria-hidden","true");document.body.prepend(b)}
 const h=(location.hash.slice(1)||"home"),v=/^wiring(-|$)/.test(h)?"wiring":/^parts([-.]|$)/.test(h)?"parts":/^repair(-|$)/.test(h)?"repair":/^area-/.test(h)?"area":/^dash-/.test(h)?"dash":h;document.body.classList.toggle("dk",DARK.has(v)&&!document.querySelector("main.sheet"))}
/* ---------- parallax: anything marked data-px drifts slower than the page ---------- */
let tick=0;
function px(){if(tick)return;tick=requestAnimationFrame(()=>{tick=0;const vh=innerHeight,y=scrollY,on=!still();document.documentElement.style.setProperty("--py",on?(y*.25).toFixed(1):0);document.documentElement.style.setProperty("--bgy",on?(-Math.min(y,4000)*.12).toFixed(1)+"px":"0px");
 for(const e of document.querySelectorAll("[data-px]")){const r=e.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200||!e.offsetParent&&e.tagName!=="DIV")continue;const k=+e.dataset.px||.1,off=on?((r.top+r.height/2)-vh/2)*-k:0;e.style.setProperty("--pxy",off.toFixed(1)+"px")}
 /* build page photos */
 for(const i of document.querySelectorAll(".sbh>img:not([data-px])")){const w=document.createElement("span");w.className="pxw";i.before(w);w.append(i);i.dataset.px=".12"}})}
addEventListener("scroll",px,{passive:true});addEventListener("resize",px);matchMedia("(prefers-reduced-motion:reduce)").addEventListener?.("change",px);

document.addEventListener("click",e=>{const a=e.target.closest("#hhero [data-gmk]");if(!a)return;const m=window.LOOK?.mine?.(),g=(window.garage?.()||[]).find(t=>m&&window.sameT?.(t,m))||m;if(!g)return;try{sessionStorage.setItem("obscardfrom",JSON.stringify({...g,name:window.gName?.(g)}))}catch{}setTimeout(()=>window.obsCardFrom&&window.obsCardFrom(),500)});
/* manual-style touches on the home page: same sections, same order, only dressing */
function deco(){const hm=document.querySelector("#v-home .hm");if(!hm)return;
 const dim=(before,txt)=>{const t=$(before);if(!t||t.previousElementSibling?.classList.contains("dimln"))return;const d=document.createElement("div");d.className="dimln";d.setAttribute("aria-hidden","true");d.innerHTML='<i class="l"></i><span>'+txt+'</span><i class="r"></i>';t.before(d)};
 dim("hdoors","Sheet 02");dim("harh","Sheet 03");
 const q=$("sq");if(q&&!q.parentNode.querySelector(".sgo")){const g=document.createElement("button");g.type="button";g.className="sgo";g.textContent="GO";g.setAttribute("aria-label","Search");g.onclick=()=>{if(!q.value.trim()){q.focus();return}q.dispatchEvent(new Event("input",{bubbles:true}));q.blur();q.closest(".seek").scrollIntoView({block:"start",behavior:still()?"auto":"smooth"})};q.after(g)}
 if(!hm.querySelector(".tblk")){const t=document.createElement("div");t.className="tblk";t.innerHTML='<div class="wide"><b>Ultimate Builders Guide</b><span>for 88–98 trucks</span></div><div><small>Drawn</small><b>OBS Step Brothers</b></div><div class="cl"><small>Checked</small><b>Community of Builders &amp; AI</b></div><div><small>Rev</small><b>'+(UPD[0]?UPD[0].d.slice(5).replace("-",".")+"."+UPD[0].d.slice(2,4):"")+'</b></div><div><small>Covers</small><b>1988–1998</b></div><div><small>Scale</small><b>Not to scale</b></div><div><small>Sheet</small><b>01 of 05</b></div>';hm.append(t)}else hm.append(hm.querySelector(".tblk"))}
/* run with the guide's own router */
function homeBtn(){const hd=document.querySelector("header .in");if(!hd)return;let a=$("hhome");if(!a){a=document.createElement("a");a.id="hhome";a.href="#home";a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 4l9 7"/><path d="M5.500 9.500V20h13V9.500"/><path d="M10 20v-5.500h4V20"/></svg><span>Home</span>';const lg=hd.querySelector(".logo");lg?lg.after(a):hd.append(a)}const h=location.hash.slice(1);a.hidden=!h||h==="home"}
function onRoute(){bgLayer();homeBtn();const h=location.hash.slice(1)||"home";if(h==="home"||h===""){banner();hero();doors();badge();deco();guest();setTimeout(deco,400)}if(h==="new")window.newV();if(h==="build")window.buildV();window.repairV?.();heads();px();setTimeout(px,300)}
addEventListener("hashchange",()=>setTimeout(onRoute,0));
addEventListener("storage",e=>{if(e.key==="obsgarage"||e.key==="obsmine")hero()});
document.addEventListener("visibilitychange",()=>{if(!document.hidden){badge();if(!$("v-home").hidden)hero()}});
onRoute();setInterval(()=>{if(!document.hidden)badge()},900000);
})();
