// node render.js fmt startFrame endFrame outDir
const {chromium}=require('playwright');const fs=require('fs');(async()=>{const [fmt,a,b,out]=[process.argv[2],+process.argv[3],+process.argv[4],process.argv[5]];
const tl=JSON.parse(fs.readFileSync(__dirname+'/timeline.json'));const br=await chromium.launch();const p=await br.newPage({viewport:fmt=='h'?{width:1920,height:1080}:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,200)));await p.goto('file://'+__dirname+'/film.html');await p.evaluate(()=>document.fonts.ready);await p.evaluate(([f,t])=>setup(f,t),[fmt,tl]);await p.evaluate(()=>render(30));await p.waitForTimeout(400);
for(let i=a;i<b;i++){await p.evaluate(async t=>{render(t);const im=[...document.querySelectorAll('image')];if(im.length){await Promise.all(im.map(e=>{const i=new Image();i.src=e.href.baseVal;return i.decode().catch(()=>{})}));await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))}},i/25);await p.screenshot({path:`${out}/f${String(i).padStart(6,'0')}.jpg`,quality:93,type:'jpeg'});if((i-a)%500==0)console.log(fmt,i)}
await br.close()})();
