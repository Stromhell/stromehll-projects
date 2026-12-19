// node shoot_v1.js [framesDir] [--layers]  -> full PNG per frame (+ per-layer transparent PNGs for After Effects)
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const dir=path.join(__dirname,process.argv[2]&&!process.argv[2].startsWith('--')?process.argv[2]:'frames_v1');
const layers=process.argv.includes('--layers');const LS=['bg','net','floor','mid','hero','text'];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
const fr=fs.readdirSync(dir).filter(f=>f.endsWith('.html')).sort();
for(const f of fr){await p.goto('file://'+path.join(dir,f));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(250);
await p.screenshot({path:path.join(dir,f.replace('.html','.png'))});
if(layers){const ld=path.join(dir,'layers',f.replace('.html',''));fs.mkdirSync(ld,{recursive:true});
for(const [i,L] of LS.entries()){const n=await p.evaluate(L=>{let n=0;document.body.style.background='transparent';document.querySelectorAll('[data-l]').forEach(e=>{const on=e.dataset.l===L;e.style.visibility=on?'visible':'hidden';if(on)n++;});return n;},L);
if(n)await p.screenshot({path:path.join(ld,`${i+1}_${L}.png`),omitBackground:true});}}}
await b.close();console.log(fr.length,'frames',layers?'+layers':'')})();
