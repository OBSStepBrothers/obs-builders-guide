/* Side-view truck for the stance builder. Jim (Gemini) drew the trucks; each body is built at its real wheelbase
   (regular cab 117.5 / 131.5 in, extended cab 141.5 / 155.5 in, crew cab 154.5 / 168.5 in) and split into layers:
   the body (wheels cut out), the wheel wells, a paint mask and a pencil ghost of the same truck at stock height.
   The body drops on the real numbers while the wheels stay on the ground. */
(()=>{
const CW=1800,GY=891;            /* canvas width, and where the ground sits on the canvas */
const CFG={"reg-step":{"w":1344,"f":[264.6,534.6],"r":[1014.6,537.0],"R":96.3,"ground":631,"tire":28.9,"arch":[116,119]},"reg-short":{"w":1344,"f":[264.6,534.6],"r":[1016,537.0],"R":96.3,"ground":631,"tire":28.9,"arch":[116,119]},"reg-long":{"w":1464,"f":[264.6,534.6],"r":[1106,537.0],"R":96.3,"ground":631,"tire":28.9,"arch":[116,119]},"ext-step":{"w":1504,"f":[264.6,534.6],"r":[1174.6,537.0],"R":96.3,"ground":631,"tire":28.9,"arch":[116,119]},"ext-short":{"w":1504,"f":[264.6,534.6],"r":[1176,537.0],"R":96.3,"ground":631,"tire":28.9,"arch":[116,119]},"ext-long":{"w":1624,"f":[264.6,534.6],"r":[1266,537.0],"R":96.3,"ground":631,"tire":28.9,"arch":[116,119]},"crew-short":{"w":1587,"f":[264.6,534.6],"r":[1259,537.0],"R":96.3,"ground":631,"tire":28.9,"arch":[116,119],"wheel":"side-hd-rear","rw":"side-hd-rear","stockOnly":1},"crew-long":{"w":1707,"f":[264.6,534.6],"r":[1349,537.0],"R":96.3,"ground":631,"tire":28.9,"arch":[116,119],"wheel":"side-hd-rear","rw":"side-hd-rear","stockOnly":1},"reg-dually":{"w":1462,"f":[264.6,534.6],"r":[1107,537.0],"R":96.3,"ground":631,"tire":28.9,"arch":[116,119],"wheel":"side-hd-front","rw":"side-hd-rear","stockOnly":1},"ext-dually":{"w":1622,"f":[264.6,534.6],"r":[1267,537.0],"R":96.3,"ground":631,"tire":28.9,"arch":[116,119],"wheel":"side-hd-front","rw":"side-hd-rear","stockOnly":1},"crew-dually":{"w":1705,"f":[264.6,534.6],"r":[1350,537.0],"R":96.3,"ground":631,"tire":28.9,"arch":[116,119],"wheel":"side-hd-front","rw":"side-hd-rear","stockOnly":1}};
const L={};
/* decode pictures off to the side before they are needed, so a tap never waits on it */
const load=n=>L[n]??=new Promise((y,e)=>{const i=new Image;i.decoding="async";i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>y(i));i.onerror=e;i.src=n+".webp"});
let ok={},busy={};
function keyFor(S){const c=S.cab==="ext"||S.cab==="crew"?S.cab:"reg";let b=S.bed==="step"||S.bed==="long"||S.bed==="dually"?S.bed:"short";
 if(c==="crew"&&b==="step")b="short";let k=c+"-"+b;if(!CFG[k])k=CFG[c+"-long"]&&b==="dually"?c+"-long":"reg-step";return k}
/* only the body on screen and the one before it stay in memory, so switching body styles can't fill up a phone */
let order=[];
async function prep(k){if(ok[k]||busy[k])return;busy[k]=1;const C=CFG[k];
 try{const[b,w,sh,gl,wh,gh]=await Promise.all([load(`side-${k}-body`),load(`side-${k}-well`),load(`side-${k}-shade`),load(`side-${k}-gloss`),load(C.wheel||"side-real-wheel"),load(`side-${k}-ghost`).catch(()=>null)]);
  const rw=C.rw?await load(C.rw).catch(()=>null):null;
  ok[k]={body:b,well:w,shade:sh,gloss:gl,wheel:wh,rwheel:rw,ghost:gh,paint:null,pc:null};
  order=order.filter(x=>x!==k);order.push(k);
  while(order.length>2){const o=order.shift();delete ok[o];for(const n of Object.keys(L))if(n.startsWith(`side-${o}-`))delete L[n]}
 }catch(e){ok[k]=null}busy[k]=0;if(window.SIDE.onready)window.SIDE.onready()}
/* paint: the color times the panel's light and dark, kept to the panels, with the shine laid back on top.
   All picture blending, so it is quick on a phone. */
function tinted(k,top){const A=ok[k];if(!top)return A.body;if(A.pc===top&&A.paint)return A.paint;
 const W=A.body.width,H=A.body.height,c=A.paint||document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
 x.globalCompositeOperation="source-over";x.drawImage(A.body,0,0);
 const p=document.createElement("canvas");p.width=W;p.height=H;const y=p.getContext("2d");
 y.fillStyle=top;y.fillRect(0,0,W,H);y.globalCompositeOperation="multiply";y.drawImage(A.shade,0,0);y.globalCompositeOperation="destination-in";y.drawImage(A.shade,0,0);
 y.globalCompositeOperation="source-over";y.drawImage(A.gloss,0,0);
 x.drawImage(p,0,0);p.width=p.height=0;A.paint=c;A.pc=top;return c}
function wheel(x,im,cx,gy,dia,rim,lip,P,plain){const R=dia/2*P,cy=gy-R;
 x.save();x.drawImage(im,cx-R-2,cy-R-2,2*R+4,2*R+4);
 if(!plain&&rim>15.5){const rr=rim/2*P*.98;
  const mg=x.createRadialGradient(cx-rr*.3,cy-rr*.35,rr*.1,cx,cy,rr);mg.addColorStop(0,"#f7f7f5");mg.addColorStop(.6,"#c9cacb");mg.addColorStop(1,"#8d8f92");
  x.beginPath();x.arc(cx,cy,rr,0,7);x.fillStyle=mg;x.fill();x.lineWidth=2;x.strokeStyle="#2b2c2e";x.stroke();
  if(lip){x.beginPath();x.arc(cx,cy,rr*.86,0,7);x.lineWidth=rr*.16;x.strokeStyle="#eceded";x.stroke();x.lineWidth=1.4;x.strokeStyle="#1d1d1f";x.beginPath();x.arc(cx,cy,rr*.78,0,7);x.stroke()}
  const inner=lip?rr*.76:rr*.9;x.fillStyle="#1f2022";
  for(let s=0;s<5;s++){const a0=s*1.2566+.2,a1=a0+.78;x.beginPath();x.moveTo(cx+Math.cos(a0)*inner*.36,cy+Math.sin(a0)*inner*.36);x.arc(cx,cy,inner,a0,a1);x.lineTo(cx+Math.cos(a1)*inner*.36,cy+Math.sin(a1)*inner*.36);x.arc(cx,cy,inner*.36,a1,a0,true);x.fill()}
  x.beginPath();x.arc(cx,cy,inner*.3,0,7);x.fillStyle=mg;x.fill();x.lineWidth=1.6;x.strokeStyle="#1d1d1f";x.stroke();
  for(let s=0;s<5;s++){const a=s*1.2566;x.beginPath();x.arc(cx+Math.cos(a)*inner*.17,cy+Math.sin(a)*inner*.17,2.2,0,7);x.fillStyle="#1d1d1f";x.fill()}}
 x.restore();return R}
/* OBS trucks sit about 2 in higher in the rear from the factory. A 2/4, 3/5, 4/6 or 5/7 drop takes that rake out and
   sits level, and the rake is gone by the time the rear is down 10 in (laid out). */
const rake=v=>2*Math.max(0,Math.min(1,(10-v)/3));
window.SIDE={
 key:keyFor,cfg:k=>CFG[k],
 ready(S){const k=keyFor(S);if(!ok[k]){prep(k);return false}return true},
 draw(c,f,r,S,Wd,F,paint){const k=keyFor(S),C=CFG[k],A=ok[k];if(!A)return false;const x=c.getContext("2d");
  const s=CW/C.w,OY=GY-C.ground*s,P=2*C.R/C.tire;   /* P: drawing pixels per inch, from the stock tire */
  x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.setTransform(s,0,0,s,0,OY);
  const gy=C.ground,fx=C.f[0],rx=C.r[0],wb=rx-fx,W=C.w,du=!!C.rw;
  /* duallys and crew cabs keep their stock wheels in the picture; the wheel sizes in this builder are half-ton */
  const own=!C.stockOnly;
  const df=own&&Wd&&Wd.df||C.tire,dr=own&&Wd&&Wd.dr||C.tire,rim=own&&Wd&&Wd.d||15,lip=!!(own&&Wd&&Wd.split);
  const yf=f*P-(df-C.tire)/2*P,yr=(r-rake(r))*P-(dr-C.tire)/2*P,ang=Math.atan2(yr-yf,wb);
  x.save();const sg=x.createRadialGradient(W/2,gy,40,W/2,gy,W*.52);sg.addColorStop(0,"rgba(40,30,20,.32)");sg.addColorStop(1,"rgba(40,30,20,0)");x.fillStyle=sg;x.beginPath();x.ellipse(W/2,gy+2,W*.48,22,0,0,7);x.fill();x.restore();
  x.strokeStyle="rgba(29,29,31,.55)";x.lineWidth=1.5/s*1.34;x.beginPath();x.moveTo(-60,gy+1);x.lineTo(W+60,gy+1);x.stroke();
  const stance=(dy,a)=>{x.translate(fx,C.f[1]+dy);x.rotate(a);x.translate(-fx,-C.f[1])};
  /* faint pencil copy of this same truck at stock height, factory rake and all */
  if(A.ghost){x.save();x.globalAlpha=.3;stance(0,Math.atan2(-rake(0)*P,wb));x.drawImage(A.ghost,0,0);x.restore()}
  x.save();stance(yf,ang);x.drawImage(A.well,0,0);x.restore();
  wheel(x,A.wheel,fx+(F&&F.poke?F.poke*.6:0),gy,df,rim,lip,P,du);wheel(x,A.rwheel||A.wheel,rx,gy,dr,rim,lip,P,du);
  x.save();stance(yf,ang);x.drawImage(tinted(k,paint),0,0);
  /* red warning on the front fender lip when the tire hits */
  if(!C.stockOnly&&F&&F.lim!=null&&S.f>F.lim&&f>F.lim-.05){x.strokeStyle="#e0262d";x.shadowColor="#ff2a1c";x.shadowBlur=14;x.lineWidth=6;x.lineCap="round";x.beginPath();x.ellipse(fx,C.f[1],C.arch[0],C.arch[1],0,Math.PI*1.08,Math.PI*1.92);x.stroke()}
  x.restore();x.setTransform(1,0,0,1,0,0);return true}
};
prep("reg-step");
})();
