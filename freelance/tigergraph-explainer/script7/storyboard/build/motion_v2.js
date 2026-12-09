// node motion_v1.js framesDir [ids,comma] [--still t1,t2]  -> motion/fNN.mp4 (5 s moving preview per frame, 1280x720, 24 fps)
// Motion = one 3D camera move (orbit + push) on the real CSS 3D stage, elements build in by layer, tiles float.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {execSync}=require('child_process');
const dir=path.resolve(process.argv[2]);const only=process.argv[3]&&!process.argv[3].startsWith('--')?process.argv[3].split(','):null;
const si=process.argv.indexOf('--still');const stills=si>0?process.argv[si+1].split(',').map(Number):null;
const DUR=5,FPS=24;
const INIT=()=>{
  const W=document.querySelector('.W');const cam=document.createElement('div');
  cam.style.cssText='position:absolute;inset:0;transform-style:preserve-3d;transform-origin:50% 46%';
  const flat=()=>{const d=document.createElement('div');d.style.cssText='position:absolute;inset:0';return d};const under=flat(),over=flat();
  [...W.children].forEach(c=>{if(c.classList.contains('hud'))over.appendChild(c);else if(c.dataset.l==='bg'||c.classList.contains('arc'))under.appendChild(c);else cam.appendChild(c)});W.appendChild(cam);document.body.insertBefore(under,W);document.body.appendChild(over);
  const items=[];const add=(e,kind)=>{items.push({e,kind,op:parseFloat(getComputedStyle(e).opacity)})};
  const tops=[...cam.children];
  tops.filter(e=>e.dataset.l==='text').forEach(e=>add(e,'text'));
  tops.filter(e=>e.dataset.l==='floor').forEach(e=>add(e,'floor'));
  tops.filter(e=>e.dataset.l==='mid'||e.dataset.l==='hero').sort((a,b)=>a.getBoundingClientRect().left-b.getBoundingClientRect().left).forEach(e=>{const bb=e.getBoundingClientRect();if(bb.width<150&&bb.height<150&&e.dataset.l==='mid'){add(e,'shard');return}add(e,'obj');
    if(e.dataset.l!=='hero')[...e.querySelectorAll('[data-l="hero"]')].forEach(h=>add(h,'sub'))});
  const n=items.filter(i=>i.kind==='obj'||i.kind==='sub').length;let k=0;
  items.forEach((it,i)=>{it.t0=it.kind==='text'?0.1+0.12*i:(it.kind==='shard'||it.kind==='floor')?0.05+(i%5)*.08:0.3+(k++)*Math.min(0.13,0.8/Math.max(n,1));it.ph=i*1.7;it.i=i});
  const net=tops.filter(e=>e.dataset.l==='net');const huds=[...over.children];const arcs=[...under.querySelectorAll('.arc')].map(e=>({e,op:parseFloat(getComputedStyle(e).opacity)}));
  const eo=x=>1-Math.pow(1-x,3),back=x=>{const c=1.5;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)},ss=x=>x*x*(3-2*x);
  window.setT=t=>{const u=ss(t/5);
    cam.style.transform=`translateZ(${-40+110*u}px) rotateY(${-3.2+6.4*u}deg) rotateX(${1.6-2.2*u}deg)`;
    net.forEach(e=>{e.style.translate=`${-14+28*u}px ${6-12*u}px -4px`});
    arcs.forEach(o=>{o.e.style.translate=`${-18+36*u}px ${40*(1-eo(Math.min(1,t/1.2)))-10*u}px`;o.e.style.opacity=o.op*Math.min(1,t/0.6)});
    huds.forEach((e,i)=>{e.style.translate=i?'0 0':`${10-20*u}px ${-6+12*u}px`});
    items.forEach(it=>{const x=Math.max(0,Math.min(1,(t-it.t0)/0.7));const a=eo(x),b=back(x);
      const fl=(it.kind==='obj'||it.kind==='shard')?Math.sin(t*1.3+it.ph)*5*a:0;
      if(it.kind==='text'){it.e.style.translate=`0 ${28*(1-a)}px ${1+it.i*.4}px`;}
      else if(it.kind==='floor'){it.e.style.translate='0 0 -2px';}
      else if(it.kind==='sub'){it.e.style.translate=`0 ${-40*(1-b)}px 0`;it.e.style.scale=`${.85+.15*b}`;}
      else{it.e.style.translate=`0 ${70*(1-b)+fl}px ${-120*(1-a)+1+it.i*.4}px`;}
      it.e.style.opacity=it.op*Math.min(1,x*2.2);});};
  window.setT(0);};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:2/3});
const fr=fs.readdirSync(dir).filter(f=>f.endsWith('.html')).sort().filter(f=>!only||only.includes(f.replace('.html','')));
const out=path.join(dir,'motion');fs.mkdirSync(out,{recursive:true});
const SET=async t=>{await p.evaluate(t=>{window.setT(t);return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r())))},t);};
for(const f of fr){const id=f.replace('.html','');await p.goto('file://'+path.join(dir,f));await p.evaluate(()=>document.fonts.ready);await p.evaluate(INIT);await p.waitForTimeout(150);
 if(stills){for(const t of stills){await SET(t);await p.screenshot({path:path.join(out,`${id}_t${t}.jpg`),quality:80,type:'jpeg'});}continue;}
 const tmp=path.join('/tmp/mot',id);fs.rmSync(tmp,{recursive:true,force:true});fs.mkdirSync(tmp,{recursive:true});
 for(let i=0;i<DUR*FPS;i++){await SET(i/FPS);await p.screenshot({path:path.join(tmp,String(i).padStart(4,'0')+'.jpg'),quality:92,type:'jpeg'});}
 execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${tmp}/%04d.jpg -vf scale=1280:720:flags=lanczos -c:v libx264 -crf 24 -preset slow -pix_fmt yuv420p -movflags +faststart ${path.join(out,id+'.mp4')}`);
 fs.rmSync(tmp,{recursive:true,force:true});console.log(id);}
await b.close();})();
