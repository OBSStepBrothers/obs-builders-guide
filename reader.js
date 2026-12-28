/* Reads a glove box sticker from a photo, on the phone. Nothing is sent or kept.
   The little network in reader-net.json was trained on made-up, worn-out versions of the dot printer lettering GM used. */
(()=>{
const CH="0123456789ABCDEFGHIJKLMNPQRSTUVWXYZ",H=24,W=72,PW=65,wait=()=>new Promise(r=>setTimeout(r));
let N=null,loading=null;
const load=()=>loading||=fetch(new URL("reader-net.json",document.baseURI)).then(r=>{if(!r.ok)throw Error("net");return r.json()}).then(j=>{N={};for(const k in j){const o=j[k],b=atob(o.d),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const q=new Int16Array(u.buffer);N[k]=Float32Array.from(q,v=>v*o.s)}}).catch(e=>{loading=null;throw e});
function conv(x,h,w,c,K,B,n){const o=new Float32Array(h*w*n);for(let y=0;y<h;y++)for(let X=0;X<w;X++){const p=(y*w+X)*n;for(let j=0;j<n;j++)o[p+j]=B[j];
 for(let a=0;a<3;a++){const yy=y+a-1;if(yy<0||yy>=h)continue;for(let b=0;b<3;b++){const xx=X+b-1;if(xx<0||xx>=w)continue;let s=(yy*w+xx)*c,k=(a*3+b)*c*n;for(let i=0;i<c;i++,k+=n){const v=x[s+i];if(v!==0)for(let j=0;j<n;j++)o[p+j]+=v*K[k+j]}}}
 for(let j=0;j<n;j++)if(o[p+j]<0)o[p+j]=0}return o}
function pool(x,h,w,c){const H2=h>>1,W2=w>>1,o=new Float32Array(H2*W2*c);for(let y=0;y<H2;y++)for(let X=0;X<W2;X++)for(let j=0;j<c;j++){const p=((y*2)*w+X*2)*c+j,q=p+w*c;o[(y*W2+X)*c+j]=Math.max(x[p],x[p+c],x[q],x[q+c])}return o}
/* returns 3 x 36 log chances */
function net(x){let t=pool(conv(x,24,72,1,N.aw,N.ab,20),24,72,20);t=pool(conv(t,12,36,20,N.bw,N.bb,40),12,36,40);t=pool(conv(t,6,18,40,N.cw,N.cb,64),6,18,64);
 const out=[];for(let r=0;r<3;r++){const h=Float32Array.from(N.db);for(let y=0;y<3;y++)for(let X=0;X<5;X++)for(let c=0;c<64;c++){const v=t[(y*9+X+r*2)*64+c];if(v!==0){const k=((y*5+X)*64+c)*112;for(let j=0;j<112;j++)h[j]+=v*N.dw[k+j]}}
  const o=Float32Array.from(N.eb);for(let i=0;i<112;i++)if(h[i]>0)for(let j=0;j<36;j++)o[j]+=h[i]*N.ew[i*36+j];let m=-1e9,s=0;for(const v of o)m=Math.max(m,v);for(const v of o)s+=Math.exp(v-m);const z=m+Math.log(s);out.push(o.map(v=>v-z))}return out}
/* sliding max or min, both directions */
function ext(a,w,h,r,mx){const go=(src,n,m,st,sn)=>{const o=new Float32Array(src.length),q=new Int32Array(n);for(let k=0;k<m;k++){const b=k*sn;let f=0,e=0;for(let i=0;i<n+r;i++){if(i<n){const v=src[b+i*st];while(e>f&&(mx?src[b+q[e-1]*st]<=v:src[b+q[e-1]*st]>=v))e--;q[e++]=i}if(i>=r){while(q[f]<i-2*r)f++;o[b+(i-r)*st]=src[b+q[f]*st]}}}return o};return go(go(a,w,h,1,w),h,w,w,1)}
function box(a,w,h,rx,ry){const go=(s,n,m,st,sn,r)=>{const o=new Float32Array(s.length);for(let k=0;k<m;k++){const b=k*sn;let t=0,c=0;for(let i=0;i<Math.min(r,n);i++){t+=s[b+i*st];c++}for(let i=0;i<n;i++){if(i+r<n){t+=s[b+(i+r)*st];c++}if(i-r-1>=0){t-=s[b+(i-r-1)*st];c--}o[b+i*st]=t/c}}return o};return go(go(a,w,h,1,w,rx),h,w,w,1,ry)}
/* dark marks on light paper. Anything that isn't paper comes out empty */
function inkOf(g,w,h){let bg=ext(ext(g,w,h,8,true),w,h,8,false);bg=box(bg,w,h,6,6);const s=[];for(let i=0;i<bg.length;i+=97)s.push(bg[i]);s.sort((a,b)=>a-b);const lim=s[s.length*.98|0]*.48,o=new Float32Array(g.length);for(let i=0;i<g.length;i++)o[i]=bg[i]>lim?Math.max(0,(bg[i]-g[i])/bg[i]*1.6):0;return o}
function cut(I,cx,cy,sl){const{a,w,h}=I,x=new Float32Array(H*W);let m=0;for(let j=0;j<H;j++)for(let i=0;i<W;i++){const dx=i-W/2+.5,dy=j-H/2+.5,X=cx+dx-dy*sl,Y=cy+dy+dx*sl,x0=Math.floor(X),y0=Math.floor(Y);let v=0;if(x0>=0&&y0>=0&&x0<w-1&&y0<h-1){const u=X-x0,t=Y-y0,p=y0*w+x0;v=(a[p]*(1-u)+a[p+1]*u)*(1-t)+(a[p+w]*(1-u)+a[p+w+1]*u)*t}x[j*W+i]=v;m+=v}m/=H*W;let s=0;for(const v of x)s+=(v-m)**2;s=Math.sqrt(s/(H*W))+.03;for(let i=0;i<x.length;i++)x[i]=(x[i]-m)/s;return x}
const sure=L=>{let t=0;for(const l of L){let b=-99;for(let i=0;i<35;i++)b=Math.max(b,l[i]);t+=b}return t/3};
/* look around a spot for the best lined up view */
function look(I,x,y,sl,rx,ry){let b=null;for(const dy of ry)for(const dx of rx){const L=net(cut(I,x+dx,y+dy,sl)),s=sure(L);if(!b||s>b.s)b={s,L,x:x+dx,y:y+dy}}return b}
function blobs(I){const{a,w,h}=I,s=box(a,w,h,5,1),on=new Uint8Array(w*h),id=new Int32Array(w*h),st=[],out=[];let t=0,n=0;for(const v of s)if(v>.02){t+=v;n++}const th=Math.max(.07,t/Math.max(1,n)*.85);for(let i=0;i<s.length;i++)on[i]=s[i]>th?1:0;
 for(let i=0;i<on.length;i++)if(on[i]&&!id[i]){let x0=w,x1=0,y0=h,y1=0,c=0;id[i]=1;st.push(i);while(st.length){const p=st.pop(),x=p%w,y=p/w|0;c++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(x&&on[p-1]&&!id[p-1]){id[p-1]=1;st.push(p-1)}if(x<w-1&&on[p+1]&&!id[p+1]){id[p+1]=1;st.push(p+1)}if(y&&on[p-w]&&!id[p-w]){id[p-w]=1;st.push(p-w)}if(y<h-1&&on[p+w]&&!id[p+w]){id[p+w]=1;st.push(p+w)}}
  const bw=x1-x0+1,bh=y1-y0+1;if(bw>=50&&bw<=96&&bh>=11&&bh<=30&&c>bw*bh*.3)out.push([(x0+x1)/2,(y0+y1)/2])}return out}
function grayAt(src,sw,sh,w,h,ang){const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d",{willReadFrequently:true});x.imageSmoothingQuality="high";x.fillStyle="#222";x.fillRect(0,0,w,h);x.translate(w/2,h/2);x.rotate(ang);const t=Math.abs(Math.round(ang/(Math.PI/2)))%2,k=(t?h:w)/sw;x.drawImage(src,-sw*k/2,-sh*k/2,sw*k,sh*k);const d=x.getImageData(0,0,w,h).data,g=new Float32Array(w*h);for(let i=0;i<g.length;i++)g[i]=d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11+1;c.width=c.height=1;return g}
const med=a=>{a=[...a].sort((p,q)=>p-q);return a[a.length>>1]};
async function pass(src,sw,sh,ang,say,only){const t=Math.abs(Math.round(ang/(Math.PI/2)))%2,rw=t?sh:sw,rh=t?sw:sh;let best=null;const list=only||[12,15,19,24,30,37,45];
 for(const r of list){const w=Math.round(PW*r),h=Math.round(w*rh/rw);if(w*h>1.15e7)continue;say(`Looking for the codes`);await wait();const I={a:inkOf(grayAt(src,sw,sh,w,h,ang),w,h),w,h,r},c=blobs(I).slice(0,400),hit=[];let k=0;
  for(const[x,y]of c){const b=look(I,x,y,0,[0],[0]);if(b.s>-1.1)hit.push(b);if(++k%30===0)await wait()}
  const score=hit.reduce((a,b)=>a+Math.exp(b.s),0);if(!best||score>best.score)best={score,I,hit};else if(!only&&best.score>9&&score<best.score*.6)break}return best}
async function grid(B,say){const{I}=B,done=[];say("Reading the codes");let seeds=[];for(const b of B.hit.sort((a,b)=>b.s-a.s).slice(0,90)){const q=look(I,b.x,b.y,0,[-3,0,3],[-2,0,2]);if(q.s>-.8&&!seeds.some(s=>Math.hypot(s.x-q.x,s.y-q.y)<34))seeds.push(q)}await wait();
 const px=[],sl=[],py=[];for(const a of seeds)for(const b of seeds){const dx=b.x-a.x,dy=b.y-a.y;if(dx>76&&dx<135&&Math.abs(dy)<dx*.16){px.push(dx);sl.push(dy/dx)}if(dy>19&&dy<60&&Math.abs(dx)<14)py.push(dy)}
 if(px.length<2)return{cells:seeds,slope:0};const PX=med(px),SL=med(sl),PY=py.length?med(py):36;
 /* a loner far from everything else is noise */
 seeds=seeds.filter(a=>seeds.some(b=>b!==a&&Math.abs(b.x-a.x)<PX*2.3&&Math.abs(b.y-a.y)<PY*2.3));
 const q=seeds.map(s=>({...s,seed:1})),cells=[...q],tried=[];
 while(q.length&&cells.length<160){const c=q.shift();for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=c.x+i*PX-j*PY*SL,y=c.y+j*PY+i*PX*SL;if(x<20||y<8||x>I.w-20||y>I.h-8||cells.some(s=>Math.abs(s.x-x)<PX*.45&&Math.abs(s.y-y)<PY*.45)||tried.some(s=>Math.abs(s[0]-x)<9&&Math.abs(s[1]-y)<6))continue;tried.push([x,y]);const b=look(I,x,y,SL,[-6,-2,2,6],[-3,0,3]);if(b.s>-1.15){cells.push(b);q.push(b)}if(tried.length%6===0)await wait()}}
 return{cells,slope:SL,PX,PY}}
function settle(I,c,SL){const S=[0,1,2].map(()=>new Float32Array(36));let n=0;for(const[dx,dy]of[[0,0],[1.5,0],[-1.5,0],[0,1.2],[0,-1.2]]){const L=net(cut(I,c.x+dx,c.y+dy,SL));n++;for(let r=0;r<3;r++)for(let i=0;i<36;i++)S[r][i]+=L[r][i]}for(const r of S)for(let i=0;i<36;i++)r[i]/=n;return S}
const top=(l,n=35)=>{let b=0;for(let i=1;i<n;i++)if(l[i]>l[b])b=i;return b};
function name(S,known){const raw=S.map(l=>CH[top(l)]).join(""),sc=S.reduce((a,l)=>a+l[top(l)],0),low=Math.min(...S.map(l=>Math.exp(l[top(l)])));if(known.has(raw))return{c:raw,ok:low>.5};let b=null,bs=-99;for(const k of known){let s=0;for(let i=0;i<3;i++)s+=S[i][CH.indexOf(k[i])];if(s>bs){bs=s;b=k}}if(b&&bs>sc-2.4)return{c:b,ok:false,raw};return{c:raw,ok:low>.72}}
async function run(file,known,say=()=>{}){say("Getting ready");await load();const bm=await createImageBitmap(file,{imageOrientation:"from-image"}).catch(()=>createImageBitmap(file));const sw=bm.width,sh=bm.height;known=new Set([...known].filter(k=>k.length===3&&!k.includes("O")));
 let ang=0,B=await pass(bm,sw,sh,0,say);if(B.score<3.5)for(const a of[Math.PI/2,-Math.PI/2,Math.PI]){const b=await pass(bm,sw,sh,a,say,[15,24,37]);if(b.score>B.score){B=b;ang=a}if(B.score>6)break}
 {const b=await pass(bm,sw,sh,ang,say,[B.I.r*.9,B.I.r*1.1]);if(b&&b.score>B.score)B=b}
 let g=await grid(B,say);if(Math.abs(g.slope)>.035){const a=ang-Math.atan(g.slope),b=await pass(bm,sw,sh,a,say,[B.I.r]);if(b&&b.score>B.score*.7){const g2=await grid(b,say);if(g2.cells.length>=g.cells.length*.9){B=b;g=g2;ang=a}}}
 const cells=g.cells.map(c=>{const S=settle(B.I,c,g.slope);return{...name(S,known),x:c.x,y:c.y,s:sure(S)}}).filter(c=>c.s>-1.2);
 const PY=g.PY||36;cells.sort((a,b)=>{const ya=a.y-a.x*g.slope,yb=b.y-b.x*g.slope;return Math.abs(ya-yb)>PY*.45?ya-yb:a.x-b.x});for(const c of cells)if(!c.ok){const k=document.createElement("canvas"),z=3;k.width=100*z;k.height=36*z;const x=k.getContext("2d"),t=Math.abs(Math.round(ang/(Math.PI/2)))%2,I=B.I,q=(t?I.h:I.w)/sw;x.scale(z,z);x.translate(50-c.x+I.w/2,18-c.y+I.h/2);x.rotate(ang);x.drawImage(bm,-sw*q/2,-sh*q/2,sw*q,sh*q);c.img=k.toDataURL("image/jpeg",.8)}bm.close?.();return{cells,slope:g.slope,r:B.I.r,score:B.score}}
window.STICKER={run,load};
})();
