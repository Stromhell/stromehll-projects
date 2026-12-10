// node tshot.js fmt imgName outPrefix : renders first shot using that image, 25fps
const {chromium}=require('playwright');const fs=require('fs');(async()=>{const [fmt,img,out]=process.argv.slice(2);const tl=JSON.parse(fs.readFileSync(__dirname+'/timeline.json'));
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:fmt=='h'?{width:1920,height:1080}:{width:1080,height:1920}});p.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,300)));p.on('console',m=>{if(m.type()=='error')console.log('CE',m.text().slice(0,200))});
await p.goto('file://'+__dirname+'/film.html');await p.evaluate(([f,t])=>setup(f,t),[fmt,tl]);
const sh=await p.evaluate(n=>{const s=SH.filter(s=>s.art&&s.art.img==n).sort((a,b)=>b.dur-a.dur)[0];return s?[s.t0,s.dur,s.key]:null},img);console.log(img,sh);if(!sh){await b.close();return}
fs.mkdirSync(out,{recursive:true});const n=Math.floor(sh[1]*25);const t0=Date.now();
for(let i=0;i<n;i++){await p.evaluate(async t=>{render(t);for(let k=0;k<4&&window.__animWait;k++){const w=window.__animWait;window.__animWait=null;await w;render(t)}const im=[...document.querySelectorAll('image')];await Promise.all(im.map(e=>{const i=new Image();i.src=e.href.baseVal;return i.decode().catch(()=>{})}));await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},sh[0]+i/25);await p.screenshot({path:`${out}/f${String(i).padStart(4,'0')}.jpg`,quality:90,type:'jpeg'})}
console.log('frames',n,'ms/frame',Math.round((Date.now()-t0)/n));await b.close()})();
