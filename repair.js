/* ---------- Repair: "My truck was in a wreck", parts by section, "I need this part too", and the dash page ----------
   One list of pieces (IT) runs all of it. f picks the AMD parts for a piece. src says where to get it when AMD doesn't have it:
   store = any parts store, shop = shop work, glass = glass shop, used = nobody we list makes it, so a donor or salvage yard (gets the "I need this part too" button).
   sd:1 = there's a driver side and a passenger side. Nothing here gets a link unless the business pays (AMD, LG Billet). */
(()=>{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const G=(...r)=>p=>!p.v&&r.some(x=>x.test(p.g)),N=(...r)=>p=>!p.v&&r.some(x=>x.test(p.s));
const IT={
 /* under the truck: check these before it moves */
 frame:{n:"Frame",w:"Look for kinks, ripples, cracked paint and a wheel that isn't centered in its opening. A frame shop can measure it.",src:"shop"},
 tierod:{n:"Tie rods",w:"Bent, or a boot that's torn. This is what steers the wheel.",src:"store",sd:1},
 arms:{n:"Control arms",w:"Look for bends and torn bushings, upper and lower. Compare it to the other side.",src:"store",sd:1},
 ball:{n:"Ball joints",w:"Jack it up and rock the wheel top to bottom. Any play is bad.",src:"store",sd:1},
 spindle:{n:"Spindle",w:"A bent one won't line up. Hard to see, so have the alignment shop look.",src:"store",sd:1,x:"Lowered truck? It has to match the drop spindle on the other side."},
 brakel:{n:"Brake line and hose",w:"Kinks, wet spots, or a hose stretched tight. Pump the pedal and look again.",src:"store",sd:1},
 caliper:{n:"Caliper and rotor",w:"Cracks, or a rotor that scrapes when you spin it.",src:"store",sd:1,x:"Measure the rotor first. These trucks came with 1.00 in and 1.25 in."},
 wheel:{n:"Wheel and tire",w:"Spin it and watch the edge. Check the back side of the tire too.",src:"store",sd:1},
 hub:{n:"Hub and wheel bearing",w:"Grinding or play after a hit means it's done.",src:"store",sd:1},
 steer:{n:"Steering box and linkage",w:"Turn it lock to lock. It should feel the same both ways, with the wheel straight when the truck is.",src:"store"},
 sway:{n:"Sway bar and links",w:"Compare side to side. Links snap first.",src:"store"},
 shockf:{n:"Front shock",w:"A bent shaft or a wet one is done.",src:"store",sd:1},
 rad:{n:"Radiator and A/C condenser",w:"Green or orange drips, bent fins, or the fan touching something.",src:"store"},
 airbag:{n:"Air bag",w:"Did it go off, or is the light on? That's shop work. Leave it alone.",src:"shop",y:[1995,1998]},
 belts:{n:"Seat belts",w:"If it was a hard hit, have every belt somebody wore checked, even if it still clicks.",src:"shop"},
 axle:{n:"Rear end and differential",w:"Look for a cracked housing or a leak. Measure from each rear wheel to the frame. Both sides should match.",src:"used",sw:"Match the gear ratio, the brakes and the lug count.",nov:1},
 drive:{n:"Driveshaft and u-joints",w:"Dents, or a shaft pushed up tight into the transmission.",src:"store"},
 leaf:{n:"Leaf springs, hangers and shackles",w:"Cracked leaves, bent hangers and a spring that's walked to one side.",src:"store",sd:1},
 brakelr:{n:"Rear brake lines",w:"Follow them along the frame and across the axle.",src:"store"},
 tank:{n:"Fuel tank and straps",w:"Smell gas? Stop there. Don't start it or charge the battery around it.",f:G(/^Gas Tank/),src:"store",x:"The tank hangs on the driver side."},
 exh:{n:"Exhaust",w:"Look where it runs close to the tank, the brake lines and the floor.",src:"store"},
 shockr:{n:"Rear shocks",w:"Bent shaft, or the mount is torn.",src:"store"},
 spare:{n:"Spare tire carrier",w:"It hangs right behind the axle, so a rear hit gets it.",src:"used",sw:"Match your bed length.",nov:1},
 align:{n:"Alignment",w:"The last thing you do. If a wheel took a hit, it needs one.",src:"shop"},
 /* front end */
 fbump:{n:"Front bumper",w:"Pick the one with the same holes as yours: tag bracket, impact strip, bumper guards.",f:G(/^Front Bumpers$/),z:"front"},
 fbrk:{n:"Bumper brackets",w:"They fold before the frame does. A new bumper won't sit right on bent ones.",f:G(/^Bumper Brackets$/),sd:1,z:"front"},
 filler:{n:"Bumper filler panel",w:"The strip between the grille and the bumper. It cracks every time.",f:G(/^Bumper Fillers$/),z:"front"},
 valance:{n:"Front valance",w:"The air dam under the bumper. With or without tow hooks.",f:G(/^Front Valances$/),z:"front"},
 guards:{n:"Bumper guards",w:"The rubber blocks on the front of the bumper.",f:G(/^Bumper Guards$/),sd:1,z:"front"},
 grille:{n:"Grille",w:"88 to 93 and 94 to 98 are different, and so are Chevy and GMC. Match your headlights too.",f:G(/^Grilles/),z:"front",more:["wiring-h-grille","Which grille is it?"]},
 headl:{n:"Headlight and bezel",w:"Check the mount and the adjuster behind it, not just the lens.",f:G(/^Headlamp$/,/^Light Bezels$/,/^Headlight Brackets/),not:/^(X138|142-)/,sd:1,z:"front"},
 park:{n:"Parking light",w:"Next to or under the headlight.",f:G(/^Parking Lamp$/),sd:1,z:"front"},
 marker:{n:"Side marker",w:"The small corner light.",f:G(/^Side Marker$/),sd:1,z:"front"},
 fog:{n:"Fog lights",w:"If your truck has them.",f:N(/^X138/),z:"front"},
 fender:{n:"Fender",w:"Look at the gap to the door. If it closed up, the fender moved or the cab did.",f:G(/^Front Fenders$/),sd:1,z:"front"},
 inner:{n:"Inner fender",w:"Cracked plastic lets the tire throw water on your wiring.",f:G(/^Inner Fenders$/),sd:1,z:"front"},
 hood:{n:"Hood",w:"Check that it opens before you force it. The edges buckle first.",f:G(/^Hoods$/),z:"front"},
 hinge:{n:"Hood hinges and springs",w:"Bent hinges make a good hood look crooked.",f:G(/^Hood Hinges$/),sd:1,z:"front"},
 latch:{n:"Hood latch and cable",w:"It has to catch. A hood that flies up is another wreck.",f:G(/^Hood Latches$/),z:"front"},
 core:{n:"Core support",w:"It holds the radiator and the whole front end. If it's bent, nothing in front lines up.",f:N(/^X?350-/),z:"front"},
 coreb:{n:"Core support mounts",w:"The bushings under it. Cheap, and easy while it's apart.",f:N(/^347-4088-2S/),z:"front",more:["wiring-mounts","Fenders and hood won't line up?"]},
 shroud:{n:"Fan shroud",w:"It breaks when the radiator gets pushed back.",f:G(/^Fan Shrouds$/),z:"front"},
 battery:{n:"Battery tray and hold down",w:"A loose battery can short out on the hood.",f:N(/^340-/,/^X341/),z:"front"},
 fseals:{n:"Hood and fender seals",w:"Easy to lose, and they keep water off the engine.",f:G(/^Fender Gaskets/,/^Hood Seals/),z:"front"},
 clips:{n:"Grille clips and screws",w:"Buy these with the grille. The old ones break coming off.",f:N(/^X153/),z:"front"},
 tag:{n:"License plate bracket",w:"The one on the front bumper.",f:G(/^License Plate Brackets$/),z:"front"},
 plugs:{n:"Light plugs and wiring",w:"Look for pinched wires and broken plugs before you blame a new light.",src:"store",z:"front",more:["wiring-head","Headlights dim or dead"]},
 /* cab */
 door:{n:"Door",w:"A crease through the body line usually means a whole door. Low damage can be a skin.",f:G(/^Door Shells$/,/^Door Skins$/),sd:1,z:"cab"},
 dbot:{n:"Inner door bottom",w:"Behind the skin. Check it for rust while you're in there.",f:G(/^Inner Door Bottom$/),sd:1,z:"cab"},
 dhinge:{n:"Door hinges",w:"Lift up on the open door. If it moves, the hinge or the pins are bad.",f:G(/^Door Hinges$/),sd:1,z:"cab"},
 mirror:{n:"Mirror",w:"Manual or power. Below eyeline mirrors sit lower on the door.",f:G(/^Mirrors$/),sd:1,z:"cab"},
 rocker:{n:"Rocker",w:"Under the door. Look at the inner one too.",f:G(/^Rocker Panels$/),sd:1,z:"cab"},
 corner:{n:"Cab corner",w:"Low, behind the door. It gets hit from the side, and from the bed when it's pushed forward.",f:G(/^Cab Corners$/),sd:1,z:"cab",more:["wiring-h-jcab","Job: cab corners"]},
 floor:{n:"Floor",w:"Pull the carpet back and look for wrinkles.",f:G(/^Floor Pans$/),sd:1,z:"cab"},
 mpan:{n:"Cab mount panels",w:"The metal on the cab that bolts to the frame. Bent or rusted here is structural.",f:N(/^427-/),sd:1,z:"cab"},
 mounts:{n:"Cab mounts",w:"Bad mounts can look like a bent frame. Check them before you blame the frame.",f:N(/^347-4088-(16|24)S/),z:"cab",more:["wiring-mounts","Fenders and hood won't line up?"],none:"Auto Metal Direct's kits are for regular and extended cabs. We didn't see one for a crew cab."},
 posts:{n:"Windshield posts and roof",w:"If the door won't close or the glass cracked in a corner, this may have moved. That's frame shop work.",src:"shop",z:"cab"},
 bwall:{n:"Back cab wall",w:"Open the space between the cab and the bed and look. If the bed got pushed forward, it's creased.",src:"used",sw:"It has to come off the same kind of cab: regular, extended or crew.",z:"cab"},
 glass:{n:"Windshield and back glass",w:"Look for cracks starting at the edges.",src:"glass",z:"cab"},
 dglass:{n:"Door glass and window track",w:"Roll it all the way down and up.",f:G(/^Window Regulators/,/^Window Channel/,/^Beltline/),src:"glass",sd:1,z:"cab",x:"The glass itself comes from a glass shop or a used door."},
 dseal:{n:"Door seals",w:"Wind noise or a wet floor afterward means it isn't sealing.",f:G(/^Door Seals$/,/^Door Bumpers$/),z:"cab"},
 handle:{n:"Outside door handle",w:"88 to 94 and 95 to 98 are different, unless it's chrome.",f:N(/^X530/),sd:1,z:"cab"},
 lock:{n:"Door locks and keys",w:"Get the pair so one key works both.",f:G(/^Door Lock & Keys$/),z:"cab"},
 /* bed */
 rbump:{n:"Rear bumper",w:"Look at how it sits, not just the dent. Crooked means the brackets moved.",src:"used",sw:"Fleetside and Sportside bumpers are different, so match your bed.",z:"bed"},
 rbrk:{n:"Rear bumper brackets",w:"They bend before the frame does. Look at the bolts and the frame right behind them.",src:"used",sw:"Get them with the bumper, off the same truck.",z:"bed"},
 hitch:{n:"Hitch",w:"If it took the hit, it pushed on the frame. Don't tow until both are checked.",src:"shop"},
 gate:{n:"Tailgate",w:"Check that it opens and latches on both sides.",f:G(/^Tailgates$/,/^Tailgate Moldings$/),src:"used",sw:"Fleetside and Sportside tailgates are different.",z:"bed"},
 gparts:{n:"Tailgate hinges, latches and cables",w:"The little parts that keep it from falling on somebody.",f:G(/^Tailgate (Hinges|Links|Latches|Handles|Component)/),z:"bed"},
 tail:{n:"Taillight",w:"Check the plug and the metal behind it too.",f:G(/^Taillight$/),sd:1,z:"bed",x:"Fleetside and Sportside taillights are different. Ask before you order for a Sportside."},
 bside:{n:"Bedside",w:"AMD makes the lower patches and the wheel opening for a Fleetside. We didn't see a whole bedside.",f:G(/^Bed Repair Panels$/),sd:1,src:"used",sw:"Match the bed style and the length. Short and long are different.",z:"bed",both:1},
 rfend:{n:"Sportside rear fender",w:"The bolt-on fender over the rear wheel.",src:"used",sw:"Only a Sportside or stepside truck has them. Match the side.",sd:1,z:"bed",bed:"step"},
 flare:{n:"Rear fender flare, 4x4",w:"If your truck has them.",f:G(/^Rear Fenders$/),sd:1,z:"bed"},
 house:{n:"Wheelhouse",w:"The inner wheel well. Look from underneath.",f:G(/^Bed Wheelhouse$/),sd:1,z:"bed"},
 bfloor:{n:"Bed floor",w:"Look for waves in it. AMD's is for a short Fleetside.",f:G(/^Bed Floor Assembly$/),src:"used",sw:"Match the bed style and length.",z:"bed"},
 bsup:{n:"Bed supports",w:"The braces under the floor that sit on the frame. Bent ones leave the bed crooked.",src:"used",sw:"Match the bed style and length.",z:"bed"},
 bbolt:{n:"Bed bolts",w:"Look for stretched or broken ones.",f:N(/^727-/),z:"bed"},
 bfront:{n:"Front of the bed",w:"Look at the gap to the cab. If it's closed up, the bed moved.",f:G(/^Front Bed Panels$/),src:"used",sw:"Match the bed style.",z:"bed"},
 fdoor:{n:"Fuel door",w:"Make sure it opens, and look at the filler neck behind it.",f:G(/^Fuel Filler Doors$/),z:"bed"},
 plate:{n:"Plate lights",w:"You can get pulled over for these.",src:"store",z:"bed",more:["bulbs","Bulb finder"]},
 tplug:{n:"Trailer plug and rear wiring",w:"Look for pinched wires along the frame.",src:"store",z:"bed",more:["wiring-trailer","Trailer lights don't work"]},
 cargo:{n:"Cargo and third brake light",w:"On the back of the cab.",f:G(/^Cargo Light$/),z:"bed"},
 /* inside */
 ihandle:{n:"Inside door handle",w:"The handle and the trim around it.",f:p=>/^Door (Handles|Trim & Parts)$/.test(p.g)&&p.z==="inside",sd:1,z:"inside",lg:/door handle/i},
 armr:{n:"Armrest",w:"95 to 98 trucks.",f:G(/^Arm Rest/),sd:1,z:"inside"},
 wsw:{n:"Power window switch",w:"Match the year and the trim around it.",f:G(/^Power Window Switches$/),z:"inside"},
 lsw:{n:"Power lock switch",w:"Match the year.",f:G(/^Power Door Lock Switches$/),z:"inside"},
 crank:{n:"Window crank",w:"For manual windows.",f:G(/^Window Crank/),z:"inside"},
 kick:{n:"Kick panels and pillar trim",w:"By your feet, up the windshield posts and around the back glass.",f:p=>p.g==="Panels & Covers"&&!/Coat Hook/.test(p.n),sd:1,z:"inside"},
 sill:{n:"Door sill",w:"The plate you step over.",f:G(/^Door Sills$/),z:"inside",lg:/sill plate/i},
 dome:{n:"Dome light",w:"With or without reading lights.",f:G(/^Dome Light$/),z:"inside",lg:/dome light/i},
 hook:{n:"Coat hook",w:"Small, and always missing.",f:p=>/Coat Hook/.test(p.n)&&!p.v,z:"inside",lg:/coat hook/i},
 dpanel:{n:"Door panel",w:"The whole panel. We haven't found a new one at Auto Metal Direct.",src:"used",sw:"88 to 94 and 95 to 98 are different. Match power or manual windows.",sd:1,z:"inside"},
 /* dash */
 dpad:{n:"Dash panel",w:"The big piece. 88 to 91 and 92 to 94 are different.",f:G(/^Dash Pads$/),src:"used",sw:"95 was a one-year dash. 95 to 98 dashes don't go in older trucks without a lot of work.",z:"dash"},
 bezel:{n:"Gauge bezel and lens",w:"The trim and clear lens around the gauges.",f:G(/^Dash Bezels$/,/^Dash Molding/),src:"used",sw:"Match the year.",z:"dash",lg:/gauge|dash insert|left dash trim/i},
 vents:{n:"Air vents",w:"The ones that snap when you turn them.",f:G(/^Air Vents/),src:"used",sw:"Match the year.",z:"dash",lg:/dash vents|dash saver|defrost/i},
 glove:{n:"Glove box",w:"Hinge, latch, stop strap and bumper.",f:G(/^Glove Box$/),src:"used",sw:"Match the year.",z:"dash",lg:/glove/i},
 spk:{n:"Dash speaker grilles",w:"On top of the dash, each side.",f:G(/^Speaker Grilles$/),src:"used",sw:"Match the year.",sd:1,z:"dash"},
 hsw:{n:"Headlight and dimmer switch",w:"Match the year.",f:G(/^Headlamp Switches$/,/^Dimmer Switch$/),z:"dash",lg:/headlight|head light/i},
 ign:{n:"Ignition lock and keys",w:"Match the year, and automatic or manual on a 95 and up.",f:G(/^Ignition Switch/),z:"dash"},
 col:{n:"Turn signal lever and column",w:"The lever and the canceling cam behind the wheel.",f:G(/^Steering Wheel/),z:"dash",lg:/turn signal|tilt lever|shift lever/i}
};
for(const k in IT)IT[k].k=k;
/* where it got damaged. Four lists each: before you drive it, what you can see, what's hiding behind it, easy to forget */
const FR={front:["Straight on the front",["frame","steer","rad","airbag","belts"],["fbump","grille","headl:LR","park:LR","hood","valance"],["fbrk:LR","filler","core","coreb","hinge:LR","latch","shroud","battery"],["clips","fseals","fog","tag","plugs","mounts","align"]],
 fl:["Front corner or wheel",["tierod","arms","ball","spindle","brakel","caliper","wheel","hub","steer","frame","airbag"],["fbump","grille","headl","park","marker","fender","hood"],["fbrk","filler","inner","core","rad","sway","shockf"],["clips","plugs","fseals","coreb","align"]],
 cl:["Side of the cab",["frame","posts","belts"],["door","mirror","rocker","corner","dglass"],["dhinge","dbot","floor","mpan","mounts"],["dseal","handle","lock"]],
 bl:["Side of the bed",["frame","axle","leaf","wheel","brakelr"],["bside","rfend","tail","flare"],["house","bfloor","bsup","shockr","bwall"],["bbolt","mounts","tplug"]],
 rear:["Back end",["frame","axle","drive","leaf:LR","brakelr","tank","exh"],["rbump","gate","tail:LR"],["rbrk","hitch","bsup","bbolt","bfront","bwall","corner:LR","shockr","spare"],["gparts","plate","tplug","glass","mounts"]]};
FR.fr=FR.fl;FR.cr=FR.cl;FR.br=FR.bl;
const ZN={front:"Front",fl:"Front corner, driver side",fr:"Front corner, passenger side",cl:"Cab, driver side",cr:"Cab, passenger side",bl:"Bed, driver side",br:"Bed, passenger side",rear:"Back end"},ZO=Object.keys(ZN);
const GN=[["Before you drive it","Leave it parked until these are checked. They're what steers it, stops it and holds it together."],["What you can see","The parts that look damaged."],["What's hiding behind it","These get missed, and then the new parts don't fit."],["Easy to forget","Small stuff that holds up the whole job."]];
const SEC=[["front","Front end","Bumper, grille, lights, hood, fenders, core support"],["cab","Cab and doors","Doors, rockers, cab corners, floors, mounts, mirrors"],["bed","Bed and tailgate","Tailgate, taillights, bedsides, bumper, bed floor"],["inside","Door panels and trim","Handles, switches, armrests, kick panels, dome light"],["dash","Dash","Bezel, vents, glove box, switches, ignition"]];
const SD={L:"Driver side",R:"Passenger side"},WK="obswreck";
let W;try{W=JSON.parse(localStorage.getItem(WK))}catch{}W={z:[],b:"",t:{},m:{},p:{},...(W&&typeof W==="object"?W:{})};
const keep=()=>{try{localStorage.setItem(WK,JSON.stringify(W))}catch{}},usd=n=>"$"+n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
/* ---- which truck ---- */
const mine=()=>window.LOOK?.mine?.()||null,TR=()=>{const m=mine();return m?{y:+m.y||null,cab:/Crew/.test(m.cab||"")?"crew":/Ext/.test(m.cab||"")?"ext":m.cab?"reg":"",bed:/Sportside|Step/.test(m.bed||"")?"step":/Long/.test(m.bed||"")?"long":m.bed?"short":"",suv:!!window.isSUV?.(m)}:{y:+W.t.y||null,cab:W.t.cab||"",bed:W.t.bed||""}};
const fits2=(p,t)=>{const g=p.t||[];if(t.y&&!(p.y[0]<=t.y&&t.y<=p.y[1]))return false;if(g.includes("SUV only"))return!!t.suv;if(t.suv)return true;
 if(t.cab&&g.some(x=>/cab$/.test(x))&&!g.includes({reg:"Regular cab",ext:"Extended cab",crew:"Crew cab"}[t.cab]))return false;
 if(t.bed){const sp=t.bed==="step";if(sp&&g.includes("Fleetside"))return false;if(!sp&&g.includes("Stepside"))return false;if(t.bed==="long"&&g.includes("Short bed"))return false;if(t.bed==="short"&&g.includes("Long bed"))return false}return true};
const sideOf=p=>/^Driver/.test(p.sd)?"L":/^Passenger/.test(p.sd)&&!/ or$/.test(p.n)?"R":"";
const parts=(i,s)=>{if(!i.f||!window.AMD)return[];const t=TR();return AMD.p.filter(p=>i.f(p)&&!(i.not&&i.not.test(p.s))&&fits2(p,t)&&(!s||!sideOf(p)||sideOf(p)===s)).sort((a,b)=>(a.a||0)-(b.a||0))};
const lgp=i=>{if(!i.lg||!window.AMD)return[];const t=TR();return AMD.p.filter(p=>p.v&&i.lg.test(p.n)&&fits2(p,t))};
const need=z=>{if(z&&!PIL[z])PIL[z]=fetch("amdimg-"+z+".json").then(r=>r.json()).then(d=>{Object.assign(PIM,d)}).catch(()=>{delete PIL[z]});return PIL[z]};
let asked=new Set();const pics=L=>{for(const z of new Set(L.filter(p=>!p.v&&!PIM[p.s]).map(p=>p.z)))if(!asked.has(z)){asked.add(z);need(z)?.then(()=>paint())}};
const truckBox=()=>{const m=mine();if(m)return`<p class="wtk">Parts below fit <b>${esc(window.gName(m))}</b>. <a href="#garage">Switch truck</a></p>`;const t=W.t,o=(k,L,n)=>`<label>${n}<select data-wt="${k}"><option value="">Pick</option>${L.map(([v,x])=>`<option value="${v}"${String(t[k])===String(v)?" selected":""}>${x}</option>`).join("")}</select></label>`;
 return`<div class="wts" role="group" aria-label="Your truck">${o("y",Array.from({length:11},(_,i)=>[1988+i,1988+i]),"Year")}${o("cab",[["reg","Regular"],["ext","Extended"],["crew","Crew"]],"Cab")}${o("bed",[["short","Short"],["long","Long"],["step","Sportside"]],"Bed")}</div>`};
/* ---- a part to pick from, and the one they picked ---- */
const im=p=>p.v?p.im:PIM[p.s],who=p=>p.v?"LG Billet USA":"Auto Metal Direct",lkp=p=>p.v?p.lk:"https://www.autometaldirect.com/"+encodeURI(p.u);
const nn=p=>p.n.replace(/,? \(?LH.*$/,"")+(sideOf(p)?", "+SD[sideOf(p)].toLowerCase():"");
const optB=(p,id,on)=>`<button type="button" class="wo" data-wp="${esc(id)}" data-s="${esc(p.s)}" aria-pressed="${on}">${im(p)?`<img src="${im(p)}" alt="" width="54" height="54" loading="lazy">`:`<i class="wni"></i>`}<span><b>${esc(nn(p))}</b><small>${yrs(p)}${p.t.length?", "+esc(p.t.join(", ").toLowerCase()):""}${p.a?". May be on backorder":""}</small></span><em>${p.p?usd(p.p):""}</em></button>`;
const bigB=p=>`<div class="bp spn wsp"><em class="tag">Partner</em><small class="mk">${who(p)}</small>${im(p)?`<img src="${im(p)}" alt="${esc(p.n)}">`:""}<h5>${esc(nn(p))}</h5><p><b>Fits:</b> ${yrs(p)}${p.t.length?", "+esc(p.t.join(", ").toLowerCase()):""}</p>${p.v?"":`<button type="button" class="pn" data-wc="${esc(p.s)}"><small>Part number</small><b>${esc(p.s)}</b><u>Copy</u></button>`}${p.p?`<p class="pr"><b>About ${usd(p.p)}</b></p>`:""}<a class="btn f go" href="${lkp(p)}" target="_blank" rel="sponsored noopener">See it at ${who(p)}</a></div>`;
const optList=(L,id)=>{if(!L.length)return"";pics(L);let s=W.p[id];if(!L.some(p=>p.s===s))s=L.length===1?L[0].s:"";const P=L.find(p=>p.s===s),r=L.filter(p=>p!==P);return(P?bigB(P):"")+(r.length?P?`<details class="who wmr"><summary>${r.length} other choice${r.length>1?"s":""}</summary>${r.map(p=>optB(p,id,false)).join("")}</details>`:`<p class="wpk">${L.length} to pick from. Tap yours.</p>${r.slice(0,5).map(p=>optB(p,id,false)).join("")}${r.length>5?`<details class="who wmr"><summary>${r.length-5} more</summary>${r.slice(5).map(p=>optB(p,id,false)).join("")}</details>`:""}`:"")};
const pickOf=(i,s,id)=>{const L=[...parts(i,s),...lgp(i)];return L.find(p=>p.s===W.p[id])||(L.length===1?L[0]:null)};
/* ---- when AMD doesn't make it ---- */
let NV={},MYN=new Set(),nOn=null;const vk=k=>"need-"+k;
function listen(){if(!window.obsDB)return;const u=(window.obsAcctInfo?.()||{}).uid||"";if(nOn===u)return;nOn=u;listen.off?.();const f=window.obsDB.collection("votes").onSnapshot(q=>{const o=JSON.stringify([NV,[...MYN]]);NV={};MYN=new Set();for(const d of q.docs||[]){const x=d.data()||{},k=String(x.k||"");if(!k.startsWith("need-")||x.v!=="y")continue;NV[k]=(NV[k]||0)+1;if(u&&x.u===u)MYN.add(k)}if(JSON.stringify([NV,[...MYN]])!==o)document.querySelectorAll("[data-nb]").forEach(e=>e.outerHTML=needB(e.dataset.nb))},()=>{});listen.off=typeof f==="function"?f:null}
addEventListener("obsacct",()=>{if(PG2(cur()))listen()});
const needB=k=>{const n=NV[vk(k)]||0,me=MYN.has(vk(k));return`<div class="wnb" data-nb="${k}"><button type="button" class="chip" data-wn="${k}" aria-pressed="${me}">${me?"✓ You need this one":"I need this part too"}</button><small>${n?`${n} ${n===1?"person needs":"people need"} it. `:""}We show Auto Metal Direct what people need, just the totals. No promises they'll make it.</small></div>`};
async function vote(k){const u=(window.obsAcctInfo?.()||{}).uid;if(!u||!window.obsDB){if(window.obsAsk)window.obsAsk("page",[location.hash.slice(1)]);else location.hash="signin";return}
 const id="votes/"+vk(k)+"__"+u,on=MYN.has(vk(k));try{if(on)await obsDB.doc(id).delete();else await obsDB.doc(id).set({k:vk(k),v:"y",u,t:Date.now()})}catch{const e=document.querySelector(`[data-nb="${k}"] small`);if(e)e.textContent="That didn't save. Check your signal and try again."}}
window.obsNeedName=k=>IT[String(k).replace(/^need-/,"")]?.n||k;
const used=i=>`<div class="wus"><p><b>${i.f&&i.both?"Need the whole thing?":"We didn't find a new one at Auto Metal Direct."}</b> Try a donor truck, a salvage yard, somebody who sells used OBS parts, or ask your body shop.</p>${i.sw?`<p><b>Match it up:</b> ${i.sw}</p>`:""}${i.nov?"":needB(i.k)}</div>`;
const SRC={store:"A parts store has this new. Match the year, and 2WD or 4WD.",shop:"This one is shop work.",glass:"A glass shop can do this one, and some come to you."};
const where=(i,s,id)=>{const A=parts(i,s),B=lgp(i),L=[...A,...B];return(i.x?`<p class="wx">${i.x}</p>`:"")+(L.length?optList(L,id):"")+(i.src==="used"&&(!A.length||i.both)?used(i):!L.length?`<p class="wsr">${SRC[i.src]||i.none||"We don't see one that fits your truck at Auto Metal Direct. Try a donor truck or a salvage yard."}</p>`:"")+(i.more?`<a class="wml" href="#${i.more[0]}">${i.more[1]} <i aria-hidden="true">›</i></a>`:"")};
/* ---- the wreck list ---- */
function build(){const t=TR(),g=[[],[],[],[]],at=new Map();for(const z of ZO)if(W.z.includes(z)){const S=/l$/.test(z)?"L":/r$/.test(z)&&z!=="rear"?"R":"";FR[z].slice(1).forEach((l,n)=>l.forEach(e=>{const[k,b]=e.split(":"),i=IT[k];if(!i)return;if(i.y&&t.y&&(t.y<i.y[0]||t.y>i.y[1]))return;if(i.bed&&t.bed!==i.bed)return;if(k==="bside"&&t.bed==="step")return;
 for(const s of i.sd?b?["L","R"]:[S]:[""]){const id=k+(s?"."+s:"");if(at.has(id)&&at.get(id)<=n)continue;if(at.has(id))g[at.get(id)]=g[at.get(id)].filter(x=>x.id!==id);at.set(id,n);g[n].push({i,s,id})}}))}
 if(W.z.includes("bl")&&!at.has("tank"))g[0].push({i:IT.tank,s:"",id:"tank"});if(W.z.includes("bl")&&!at.has("fdoor"))g[3].push({i:IT.fdoor,s:"",id:"fdoor"});return g}
const three=[["y",0],["n","It's fine"],["q","Not sure"]];
const line=({i,s,id})=>{const v=W.m[id];return`<li class="wi${v?" "+v:""}" data-id="${id}"><h4>${i.n}${s?`<small>${SD[s]}</small>`:""}</h4><p>${i.w}</p><div class="w3" role="group" aria-label="${i.n}">${three.map(([k,n])=>`<button type="button" data-wm="${id}" data-v="${k}" aria-pressed="${v===k}">${n||(i.src==="shop"?"Needs work":"Need it")}</button>`).join("")}</div>${v==="y"?`<div class="wwh">${where(i,s,id)}</div>`:""}</li>`};
const flat=()=>build().flat();
function sums(){const L=flat(),y=L.filter(x=>W.m[x.id]==="y").map(x=>({...x,p:pickOf(x.i,x.s,x.id)})),q=L.filter(x=>W.m[x.id]!=="y"&&W.m[x.id]!=="n");return{y,q,tot:y.reduce((a,x)=>a+(x.p?.p||0),0),n:y.filter(x=>x.p?.p).length}}
const nmS=x=>x.i.n+(x.s?`, ${SD[x.s].toLowerCase()}`:"");
function listBox(){const{y,q,tot,n}=sums();return`<section class="wls" id="wls" aria-label="Your list"><h2>Your list</h2>${y.length?`<ul>${y.map(x=>`<li><b>${nmS(x)}</b>${x.p?`<span>${who(x.p)}${x.p.v?"":" "+esc(x.p.s)}</span><em>${x.p.p?usd(x.p.p):""}</em>`:`<span>${x.i.f&&parts(x.i,x.s).length?"Pick yours above":x.i.src==="shop"?"Shop":x.i.src==="glass"?"Glass shop":x.i.src==="store"?"Parts store":"Used part"}</span>`}</li>`).join("")}</ul>${n?`<p class="wtt"><span>${n} part${n>1?"s":""} with a price</span><b>${usd(tot)}</b></p><p class="sm">Before shipping, tax, paint and labor. Prices are what AMD and LG listed when we checked.</p>`:""}`:`<p>Tap <b>Need it</b> on anything above and it lands here.</p>`}${q.length?`<p class="sm"><b>Still to check: ${q.length}.</b> Every one you look at now is one less surprise later.</p>`:y.length?`<p class="sm"><b>You checked everything on the list.</b></p>`:""}
 <div class="wbt"><button type="button" class="btn f" data-ws="share"${y.length?"":" disabled"}>Send this list</button><button type="button" class="btn" data-ws="copy"${y.length?"":" disabled"}>Copy it</button></div><p class="sm" id="wsay" role="status">Send it to your body shop, your insurance or your buddy.</p><button type="button" class="lnk" data-ws="clear">Start over</button></section>`}
function text(){const{y,q,tot,n}=sums(),m=mine(),t=W.t,tk=m?window.gName(m):[t.y,{reg:"regular cab",ext:"extended cab",crew:"crew cab"}[t.cab],{short:"short bed",long:"long bed",step:"Sportside"}[t.bed]].filter(Boolean).join(" ");
 return[`Damage list${tk?" for my "+tk:""}`,"Where: "+W.z.map(z=>ZN[z]).join("; "),"","NEEDS",...y.map(x=>`- ${nmS(x)}${x.p?`: ${who(x.p)}${x.p.v?"":" "+x.p.s}${x.p.p?", "+usd(x.p.p):""}`:""}`),...(n?["",`Parts with a price: ${usd(tot)} before shipping, tax, paint and labor`]:[]),...(q.length?["","STILL TO CHECK",...q.map(x=>"- "+nmS(x))]:[]),"","Made with the OBS Step Brothers Ultimate Builders Guide","https://app.obsstepbrothers.com/#wreck"].join("\n")}
/* the truck from above. Front is up, driver side is on the left */
const SH={front:"M40 14Q75 4 110 14L108 32H42Z",fl:"M40 14L42 32H58V92H36V34Q36 20 40 14Z",fr:"M110 14L108 32H92V92H114V34Q114 20 110 14Z",cl:"M36 94H52V166H36Z",cr:"M114 94H98V166H114Z",bl:"M36 170H50V268H36Z",br:"M114 170H100V268H114Z",rear:"M36 270H114V284Q75 290 36 284Z"};
const top=()=>`<div class="wtp"><svg viewBox="0 0 150 296" aria-hidden="true"><g fill="#fff" stroke="#1d1d1f" stroke-width="2" stroke-linejoin="round"><path d="M40 14Q75 4 110 14Q114 20 114 34V284Q75 290 36 284V34Q36 20 40 14Z"/><path d="M27 100l9 4v8l-9-2ZM123 100l-9 4v8l9-2Z" fill="#1d1d1f"/></g><g fill="none" stroke="#1d1d1f" stroke-width="1.4"><path d="M52 34Q75 28 98 34L96 90H54Z"/><path d="M50 168H100M50 172H100V266H50Z"/><path d="M60 172v94M70 172v94M80 172v94M90 172v94" stroke-width=".7"/></g><path d="M48 96Q75 88 102 96L96 114H54Z" fill="#c9d3da" stroke="#1d1d1f" stroke-width="1.4"/><path d="M54 116H96V152H54Z" fill="#f0ede6" stroke="#1d1d1f" stroke-width="1.4"/><path d="M54 154H96L98 164H52Z" fill="#c9d3da" stroke="#1d1d1f" stroke-width="1.4"/>${ZO.map(z=>`<path d="${SH[z]}" fill="${W.z.includes(z)?"#cf1f25":"#cf1f2500"}" fill-opacity=".85"/>`).join("")}</svg>${ZO.map(z=>`<button type="button" class="wz z-${z}" data-wz="${z}" aria-pressed="${W.z.includes(z)}" aria-label="${ZN[z]}">${{front:"Front",fl:"Front corner",fr:"Front corner",cl:"Cab",cr:"Cab",bl:"Bed",br:"Bed",rear:"Back end"}[z]}</button>`).join("")}<span class="wsd wsdl">Driver side</span><span class="wsd wsdr">Passenger side</span></div>`;
const BAD=[["a","Dents and scrapes","It drives fine and nothing moved."],["b","Pushed in","Parts are bent back, or a wheel got hit."],["c","It's bad","It doesn't sit right, won't roll, or the frame looks bent."]];
const ph=(k,h,s,img)=>`<div class="phead" style="--img:url(${img})"><div class="phi" data-px=".18"></div><div class="pht"><p class="kick">${k}</p><h1>${h}</h1><p>${s}</p></div></div>`;
const lead3={a:0,b:1,c:1};
function wreck(){const g=W.z.length&&W.b?build():null,op=window.__wo||{},fst=W.b==="a"?1:0;
 return ph("Fix","My truck was in a wreck","First, we hope everybody's OK.","door-fix.webp")+`<p class="lead">Show us where, and we'll walk you through what to look at. No guessing at parts.</p>
 <section class="wst"><h2>1. Where's the damage?</h2><p>Tap every spot that got it.</p>${top()}</section>
 ${W.z.length?`<section class="wst"><h2>2. How bad is it?</h2><div class="wbd">${BAD.map(([k,n,s])=>`<button type="button" data-wb="${k}" aria-pressed="${W.b===k}"><b>${n}</b><span>${s}</span></button>`).join("")}</div></section>`:""}
 ${g?`<section class="wst" id="wgo"><h2>3. Go down the list</h2>${W.b==="c"?`<div class="wwn"><b>Get the frame measured before you buy a single part.</b><p>If it's bent, new parts won't line up. Then you know what you're deciding: fix it, or let the insurance take it. Get that number in writing first.</p></div>`:""}<p>Take pictures before you take anything apart. If insurance is involved, keep the broken parts until they've seen it.</p>${truckBox()}
 ${g.map((L,n)=>{if(!L.length)return"";const dn=L.filter(x=>W.m[x.id]).length,o=op[n]??(n===fst);return`<details class="wgr wg${n}" data-g="${n}"${o?" open":""}><summary><span><b>${GN[n][0]}</b><small>${W.b==="a"&&n===0?"If a wheel got hit, or it pulls, shakes or leaks, open this one first.":GN[n][1]}</small></span><em>${dn} of ${L.length}</em></summary><ul>${L.map(line).join("")}</ul>${(x=>x>=0?`<button type="button" class="wnx" data-wx="${n}" data-nx="${x}">Next: ${GN[x][0]} <i aria-hidden="true">↓</i></button>`:"")(W.b==="a"?[-1,3,-1,-1][n]:[1,2,3,-1].map(q=>q>0&&g[q].length?q:-1)[n])}</details>`}).join("")}</section>${listBox()}${W.z.some(z=>/^f/.test(z))?`<a class="wml wlow" href="#builder">Front end apart and thinking about lowering it? Now's the time <i aria-hidden="true">›</i></a>`:""}`:""}
 <p class="sm wfn">This is a checklist, not an inspection. If it doesn't steer or stop right, have it towed.</p>`}
/* ---- by section, for anybody who already knows the piece ---- */
function repair(q){const[z,pk]=q.split(".");if(pk&&window.__rk!==q){window.__rk=q;window.__ro=pk;setTimeout(()=>document.querySelector(`[data-r="${pk}"]`)?.scrollIntoView({block:"start"}),120)}if(!pk)window.__rk="";const s=SEC.find(x=>x[0]===z);if(!s)return ph("Fix","I need a part","Pick the section. We'll show you the piece and where to get it.","door-parts.webp")+`<div class="bgl wsc">${SEC.map(([k,n,t])=>`<a href="#repair-${k}"><b>${n}</b><span>${t}</span><i aria-hidden="true">›</i></a>`).join("")}</div>${wlk()}<p class="sm">Looking for wheels, brakes or suspension? Those are in <a href="#build">Build</a>.</p>`;
 const op=window.__ro||"";return ph("Fix",s[1],"Tap the piece you need.","door-parts.webp")+truckBox()+`<div class="wsl">${Object.values(IT).filter(i=>i.z===z&&!(i.bed&&TR().bed&&TR().bed!==i.bed)).map(i=>{const n=parts(i,"").length+lgp(i).length,o=op===i.k;return`<details class="pgrp wpc" data-r="${i.k}"${o?" open":""}><summary><b>${i.n}</b><span>${n?n:i.src==="used"?"Used":""}</span></summary><div class="wpb"><p>${i.w}</p>${o?where(i,"","r."+i.k):""}</div></details>`}).join("")}</div>${wlk()}<a class="wml" href="#parts-${z}">See everything we list for the ${s[1].toLowerCase()} <i aria-hidden="true">›</i></a>`}
const wlk=()=>`<a class="wwk" href="#wreck"><b>Was it in a wreck?</b><span>Tell us where, and we'll show you what else to check.</span><i aria-hidden="true">›</i></a>`;
/* ---- dash: factory look or billet ---- */
const DJ=[["Air vents",/^460-4088-(53|64R|65L?|65R|65|75L)$/,/^Dash vents$/,"The factory ones are plastic and snap. Billet replaces them for good."],["Defrost vents, top of the dash",null,/^Dash (saver|defrost vents)$/,"The plastic gets brittle and cracks from the sun. LG calls the new one a dash saver."],["Gauge trim",/^(460-4088-(1|2|3|74L|74R)|460-4092-3|464-4088)$/,/^(Gauge trim|Moonie gauge inlay|Dash insert|Left dash trim)$/,"What you look at the whole time you drive."],["Radio trim",null,/radio trim$/i,"Clean trim around a newer radio."],["Heat and A/C controls",null,/^(HVAC|Climate)/,"The cover, and on the later trucks the knobs."],["Headlight switch",/^X460-409?\d*-10$|^X460-4088-10$/,/^(Headlight switch cover|Headlight knob)$/,"The switch goes bad. The cover and knob dress it up."],["Glove box",/^461-4088-[2-8]$/,/^Glove box/,"Fix the latch and hinge, or dress up the door."],["Turn signal and column",/^X458-4084|^458-4088-1$/,/^(Turn signal|Column tilt)/,"Lever, cover and tilt."],["Under the dash",/^460-4088-4$/,/^(Under dash kit|E-Brake|Parking brake)/,"Fuse cover, brake release and the lower edge."],["Speaker grilles",/^463-/,null,"On top of the dash, each side."],["The whole dash panel",/^465-/,null,"When it's too cracked to save."]];
let dy=null;
function dash(){const m=mine(),y=dy||(m&&+m.y>=1995?"95":"88"),t=y==="95"?[1995,1998]:[1988,1994],my=m&&+m.y&&(+m.y>=1995)===(y==="95")?+m.y:0,ok=p=>my?p.y[0]<=my&&my<=p.y[1]:p.y[0]<=t[1]&&p.y[1]>=t[0];if(window.AMD)pics([...AMD.p.filter(p=>p.z==="dash"&&!p.v)]);
 const c=(L,w,k)=>L.length?`<div class="dcl"><small class="mk">${w}</small>${L.slice(0,1).map(p=>`${im(p)?`<img src="${im(p)}" alt="${esc(p.n)}" loading="lazy">`:`<i class="wni"></i>`}<b>${esc(nn(p))}</b><span>${yrs(p)}</span>${p.p?`<em>About ${usd(p.p)}</em>`:""}<a class="btn f" href="${lkp(p)}" target="_blank" rel="sponsored noopener">See it<span class="vh"> at ${who(p)}</span></a>`).join("")}${L.length>1?`<details class="who"><summary>${L.length-1} more</summary>${L.slice(1).map(p=>`<a class="dmr" href="${lkp(p)}" target="_blank" rel="sponsored noopener"><b>${esc(nn(p))}</b><span>${p.p?usd(p.p):""}</span></a>`).join("")}</details>`:""}</div>`:`<div class="dcl no"><small class="mk">${w}</small><p>${k==="a"?`We didn't find one for ${t[0]} to ${t[1]}. Look for a clean used one.`:"LG Billet doesn't list one for this."}</p></div>`;
 return ph("Build","Factory or billet?","Same dash, two ways to go. Put it back like GM built it, or dress it up.","door-build.webp")+`<div class="chips dyr" role="group" aria-label="Which dash">${[["88","88 to 94","Square dash"],["95","95 to 98","Round dash"]].map(([k,n,s])=>`<button type="button" class="chip" data-dy="${k}" aria-pressed="${y===k}">${n}<small>${s}</small></button>`).join("")}</div>${my?`<p class="wtk">Showing what fits <b>${esc(window.gName(m))}</b>.</p>`:""}<p class="sm dnt">Factory look is from Auto Metal Direct. Billet is from LG Billet USA. Both are partners.</p>
 ${window.AMD?DJ.map(([n,a,b,s])=>{const A=a?AMD.p.filter(p=>!p.v&&a.test(p.s)&&ok(p)):[],B=b?AMD.p.filter(p=>p.v&&b.test(p.n)&&ok(p)):[];return A.length||B.length?`<section class="djb"><h2>${n}</h2><p>${s}</p><div class="d2">${c(A,"Factory look","a")}${c(B,"Billet","b")}</div></section>`:""}).join(""):"<p>Opening the parts</p>"}
 <p class="pnote">Factory look parts are sold by <b>Auto Metal Direct</b>. Billet is sold by <b>LG Billet USA</b>, and some of it is made by Spare Time Billet. Prices are from when we checked, so look at their page before you order.</p><a class="wml" href="#wiring-h-inside">Which dash do you have, and can you swap it? <i aria-hidden="true">›</i></a>`}
/* ---- drawing it ---- */
const cur=()=>location.hash.slice(1),PG2=h=>h==="wreck"?["wreckout",wreck]:/^repair(-|$)/.test(h)?["repairout",()=>repair(h.slice(7))]:h==="dash"?["dashout",dash]:null;
function paint(){const h=cur(),x=PG2(h);if(!x)return;const o=$(x[0]);if(!o)return;const y=scrollY;const d=[...o.querySelectorAll("details.wmr[open]")].map(e=>e.closest("[data-id],[data-r]")).filter(Boolean).map(e=>e.dataset.id||e.dataset.r);o.innerHTML=x[1]();for(const k of d){const e=o.querySelector(`[data-id="${k}"] .wmr,[data-r="${k}"] .wmr`);if(e)e.open=true}scrollTo(0,y)}
window.repairV=()=>{const h=cur(),f=$("fix3");if(f)f.hidden=h!=="wiring";if(!PG2(h))return;listen();if(!window.AMD)loadAMD().then(paint).catch(e=>{console.warn(String(e));const o=$(PG2(cur())?.[0]||"");if(o&&!o.querySelector(".werr"))o.insertAdjacentHTML("beforeend",'<p class="werr">The parts didn\'t load. Check your signal and open this again.</p>')});paint()};
document.addEventListener("toggle",e=>{const d=e.target;if(!d.matches)return;if(d.matches(".wgr")){(window.__wo||={})[d.dataset.g]=d.open}else if(d.matches(".wpc")&&d.open&&window.__ro!==d.dataset.r){window.__ro=d.dataset.r;paint()}else if(d.matches(".wpc")&&!d.open&&window.__ro===d.dataset.r)window.__ro=""},true);
document.addEventListener("change",e=>{const k=e.target.dataset?.wt;if(!k)return;W.t={...W.t,[k]:e.target.value};keep();paint()});
document.addEventListener("click",async e=>{const b=e.target.closest?.("button");if(!b)return;const d=b.dataset;
 if(d.wz){W.z=W.z.includes(d.wz)?W.z.filter(x=>x!==d.wz):[...W.z,d.wz];keep();paint();document.querySelector(`[data-wz="${d.wz}"]`)?.focus({preventScroll:true})}
 else if(d.wb){W.b=d.wb;window.__wo={};keep();paint();$("wgo")?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}
 else if(d.wm){if(W.m[d.wm]===d.v)delete W.m[d.wm];else W.m[d.wm]=d.v;keep();paint();document.querySelector(`[data-wm="${d.wm}"][data-v="${d.v}"]`)?.focus({preventScroll:true})}
 else if(d.wx){const o=window.__wo||={};o[d.wx]=false;o[d.nx]=true;paint();document.querySelector(`.wg${d.nx}`)?.scrollIntoView()}
 else if(d.wp){W.p[d.wp]=d.s;keep();paint()}
 else if(d.wc){try{await navigator.clipboard.writeText(d.wc);b.querySelector("u").textContent="Copied"}catch{}}
 else if(d.wn)vote(d.wn)
 else if(d.dy){dy=d.dy;paint()}
 else if(d.ws==="clear"){if(!d.sure){d.sure=1;b.textContent="Tap again to clear the list";return}W={z:[],b:"",t:W.t,m:{},p:{}};window.__wo={};keep();paint();scrollTo(0,0)}
 else if(d.ws){const x=text(),say=t=>{const s=$("wsay");if(s)s.textContent=t};if(d.ws==="share"&&navigator.share){try{await navigator.share({title:"Damage list",text:x});return}catch(er){if(er&&er.name==="AbortError")return}}try{await navigator.clipboard.writeText(x);say("Copied. Paste it in a text or an email.")}catch{say("Your phone wouldn't copy it. Take a screenshot instead.")}}
 else if(d.fx==="quit")$("whost")?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})});
window.obsRepair={IT,ZS:Object.fromEntries(SEC.map(x=>[x[0],x[1]])),FR,SEC,parts,lgp,DJ};
repairV();addEventListener("hashchange",()=>setTimeout(repairV,0))})();
