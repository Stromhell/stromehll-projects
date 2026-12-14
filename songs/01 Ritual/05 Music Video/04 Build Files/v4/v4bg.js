// ---------- v4: painted plates with 2.5D depth layers + smooth overlays ----------
const PL={},PN=['night','warm','door','sky','olive','nosvc','chat','count','off','end'],OR=P?'P':'L';
function loadImg(s){return new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s})}
const plateReady=Promise.all(PN.map(async n=>{PL[n]={f:await loadImg(`plates/${n}_${OR}.jpg`),m:await loadImg(`plates/${n}_${OR}_mid.png`),n:await loadImg(`plates/${n}_${OR}_near.png`)}}));
const smo=x=>{x=cl(x);return lerp(x,x*x*(3-2*x),.6)};  // never-stopping eased progress
function scU(st,t){const s=SC.find(s=>s.st===st&&t>=s.a-FADE&&t<s.b+FADE);if(!s)return 0;return smo((t-s.a+FADE)/(s.b-s.a+2*FADE))}
function drawPlate(n,a,u,o={}){const p=PL[n];if(!p||!p.f||a<=0)return;
  const z0=o.z0??1.0,z1=o.z1??1.07,dx=o.dx??.012,dy=o.dy??-.006;const z=lerp(z0,z1,u),ox=lerp(-dx,dx,u)*W,oy=lerp(-dy,dy,u)*H;
  const bw=W*1.1,bh=H*1.1;bg.globalAlpha=a;
  const L=[[p.f,1,0],[p.m,1.45,.35],[p.n,2.1,.8]];
  for(const[img,par,zk] of L){if(!img)continue;const s=z*(1+(z-z0)*zk);const w=bw*s,h=bh*s;bg.drawImage(img,(W-w)/2+ox*par,(H-h)/2+oy*par,w,h)}
  if(o.dim!=null&&o.dim<1){bg.globalAlpha=a*(1-o.dim);bg.fillStyle='#000';bg.fillRect(0,0,W,H)}
  bg.globalAlpha=1}
// rain: fixed drops, continuous fall (no per-frame reseed)
const RAIN=(()=>{const R=rng(77),a=[];for(let i=0;i<260;i++){const d=R();a.push({x:R(),y:R(),d,sp:.9+d*1.6,len:.6+d*1.8,al:.05+d*.16})}return a})();
function rain(a,t,dens=1,col='200,215,255',ang=-.12){if(a<=0)return;bg.lineCap='round';const n=Math.floor(RAIN.length*dens);
  for(let i=0;i<n;i++){const r=RAIN[i];const fall=H*r.sp*1.15;const y=((r.y*H*1.4+t*fall)%(H*1.4))-H*.2;const x=((r.x*W*1.2+y*ang)%(W*1.2)+W*1.2)%(W*1.2)-W*.1;const L=r.len*2.2*U;
    bg.strokeStyle=`rgba(${col},${(r.al*a).toFixed(3)})`;bg.lineWidth=.6+r.d*1.6*U/10;bg.beginPath();bg.moveTo(x,y);bg.lineTo(x+L*ang,y+L);bg.stroke()}}
// fog: soft fbm canvas drifting
let FOG=null;function buildFog(){const s=256,c=mk(s,s),g=c.getContext('2d'),R=rng(5);g.fillStyle='#000';g.fillRect(0,0,s,s);
  for(let o=0;o<5;o++){const n=4<<o;for(let i=0;i<n*n*.5;i++){const x=R()*s,y=R()*s,r=s/n*(1+R());glow(g,x,y,r,'rgba(255,255,255,A)',.18/(o+1))}}
  for(const[dx,dy]of[[-s,0],[s,0],[0,-s],[0,s]])g.drawImage(c,dx,dy);FOG=c}
function fog(a,t,col,sp=.012,al=.18){if(a<=0)return;if(!FOG)buildFog();bg.save();bg.globalCompositeOperation='screen';const S=Math.max(W,H)*1.3;
  for(let k=0;k<2;k++){const off=((t*sp*(k?1.6:1)+k*.37)%1)*S;bg.globalAlpha=a*al*(k?.6:1);bg.filter='none';
    for(const xx of[-off,S-off]){bg.drawImage(FOG,xx,-S*.15+k*S*.1,S,S)}}
  bg.globalCompositeOperation='multiply';bg.globalAlpha=1;bg.fillStyle=col;bg.globalCompositeOperation='source-over';bg.restore()}
// drifting bokeh motes
function motes(a,t,n,seed,col,size=1,up=1){if(a<=0)return;const R=rng(seed);for(let i=0;i<n;i++){const x0=R()*W,y0=R()*H,sp=4+R()*14,ph=R()*6.28,s=(1+R()*4.5)*U*size,al=.05+.16*R();
  const x=((x0+Math.sin(t*.35+ph)*3*U+t*sp*.4)%W+W)%W,y=((y0-t*sp*up)%H+H)%H;const tw=.6+.4*Math.sin(t*(1+R())+ph);bg.globalAlpha=a*al*tw;bg.drawImage(BG.bokeh,x-s,y-s,2*s,2*s)}bg.globalAlpha=1}
function breathe(a,t,col,al,x=.5,y=.4,r=.7){if(a<=0)return;const f=.75+.25*Math.sin(t*1.7)*Math.sin(t*.53+1)+.08*Math.sin(t*13.1);bg.save();bg.globalCompositeOperation='screen';bg.globalAlpha=a;glow(bg,W*x,H*y,Math.max(W,H)*r,`rgba(${col},A)`,al*f);bg.restore()}
function topShade(a,frac,al){if(a<=0)return;const g=bg.createLinearGradient(0,0,0,H*frac);g.addColorStop(0,`rgba(0,0,0,${al*a})`);g.addColorStop(1,'rgba(0,0,0,0)');bg.fillStyle=g;bg.fillRect(0,0,W,H*frac)}
// ---- scene backgrounds ----
function bg4Night(t,a){const pp=t<20?cl(t/17.5):0;drawPlate('night',a,smo(pp),{z0:1.0,z1:1.12,dx:.014,dy:-.008,dim:.82});fog(a,t,'',.01,.16);rain(a,t,1);breathe(a,t,'255,170,90',.08,P?.7:.62,.45,.5);topShade(a,P?.5:.6,.55)}
function bg4End(t,a){const u=cl((t-160)/34);drawPlate('end',a,smo(u),{z0:1.0,z1:1.1,dx:-.012,dy:-.006,dim:.8});fog(a,t,'',.008,.2);rain(a,t,.35);topShade(a,P?.5:.6,.5)}
function bg4Warm(t,a){drawPlate('warm',a,scU('phone',t),{z0:1.02,z1:1.1,dx:.015,dim:.62});motes(a,t,22,31,'',1.2,.3);breathe(a,t,'255,150,70',.1,.5,.45,.6)}
function bg4Door(t,a){drawPlate('door',a,scU('serif',t),{z0:1.0,z1:1.12,dx:-.006,dy:-.004,dim:.72});const pulse=.8+.2*Math.sin(t*2.1+Math.sin(t*5.3));breathe(a*pulse,t,'255,160,70',.12,.5,.62,.35);motes(a,t,40,9,'',.8,.25)}
function twinkle(a,t){const R=rng(55);for(let i=0;i<140;i++){const x=R()*W,y=R()*H*(P?.55:.7),ph=R()*6.28,sp=1+R()*3,s=(.15+R()*.35)*U;const v=Math.pow(.5+.5*Math.sin(t*sp+ph),3);bg.globalAlpha=a*v*.8;bg.fillStyle='#fffbe8';bg.beginPath();bg.arc(x,y,s,0,7);bg.fill()}bg.globalAlpha=1}
function bg4Sky(t,a){drawPlate('sky',a,scU('drum',t),{z0:1.0,z1:1.06,dx:.01,dy:.008,dim:.8});twinkle(a,t);fog(a,t,'',.006,.1);
  const m=BG.moon;const ms=(P?40:38)*U*(1+.03*Math.sin(t*.15));const mx=P?W*.5:W*.76,my=P?H*.16:H*.36;
  bg.save();bg.globalCompositeOperation='screen';bg.globalAlpha=a*.5;glow(bg,mx,my,ms*1.6,'rgba(200,215,255,A)',.3);bg.restore();bg.globalAlpha=a;bg.save();bg.translate(mx,my);bg.rotate(t*.02);bg.drawImage(m,-ms/2,-ms/2,ms,ms);bg.restore();bg.globalAlpha=1}
const TRAILS=(()=>{const R=rng(91),a=[];for(let i=0;i<34;i++)a.push({y:R(),sp:.6+R()*1.4,len:.15+R()*.4,w:.2+R()*.6,c:R()<.6?'235,240,90':'255,150,60',al:.15+R()*.3,o:R()});return a})();
function bg4Olive(t,a){drawPlate('olive',a,scU('blur',t),{z0:1.0,z1:1.16,dx:.004,dy:0,dim:.6});bg.save();bg.globalCompositeOperation='screen';
  for(const s of TRAILS){const x=((s.o+t*s.sp*.55)%1.6-.3)*W,y=s.y*H,l=s.len*W;const g=bg.createLinearGradient(x-l,0,x,0);g.addColorStop(0,`rgba(${s.c},0)`);g.addColorStop(1,`rgba(${s.c},${s.al*a})`);bg.fillStyle=g;bg.fillRect(x-l,y,l,s.w*U)}bg.restore();rain(a*.6,t,.5,'220,240,150',-.6)}
function bg4Chat(t,a){drawPlate('chat',a,scU('chat',t),{z0:1.03,z1:1.1,dx:-.012,dim:.55});motes(a,t,16,44,'',1.4,.2);breathe(a,t,'255,150,70',.08,.7,.5,.5)}
function bg4Nosvc(t,a){const s=SC.find(s=>s.st==='nosvc'&&t>=s.a-FADE&&t<s.b+FADE);const lt=s?t-s.a:0;const R=rng(Math.floor(t*15));const gl=(lt<.4||R()<.12)?(R()-.5)*1.2*U:0;
  drawPlate('nosvc',a,scU('nosvc',t),{z0:1.04,z1:1.12,dx:.006,dim:.42});if(gl){bg.save();bg.globalCompositeOperation='screen';bg.globalAlpha=a*.25;bg.drawImage(bgc,gl,0);bg.restore()}
  breathe(a,t,'90,150,255',.08,.5,.55,.6);rain(a,t,.25,'150,180,255')}
function bg4Count(t,a){drawPlate('count',a,scU('count',t),{z0:1.0,z1:1.1,dx:-.008,dim:.4});rain(a,t,.3,'255,170,170',-.05)}
function bg4Off(t,a){const c2=cl((t-123.3)/.6);drawPlate('off',a*(1-.6*c2),scU('off',t),{z0:1.02,z1:1.12,dx:.008,dim:.45});rain(a,t,.4)}
