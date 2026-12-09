const {chromium}=require('playwright');const fs=require('fs');(async()=>{const tl=JSON.parse(fs.readFileSync('timeline.json'));const b=await chromium.launch();
for(const fmt of (process.argv[2]||'h,v').split(',')){const p=await b.newPage({viewport:fmt=='h'?{width:1920,height:1080}:{width:1080,height:1920}});let errs=0;
p.on('pageerror',e=>{console.log('PAGEERR',e.message.slice(0,200))});await p.goto('file://'+__dirname+'/film.html');await p.waitForTimeout(400);
const n=await p.evaluate(([f,t])=>{try{return setup(f,t)}catch(e){return 'ERR '+e.message}},[fmt,tl]);console.log(fmt,'shots',n);if(typeof n!='number')continue;
const info=await p.evaluate(()=>SH.map(s=>[s.key,s.t0,s.dur]));fs.writeFileSync('shots_info.json',JSON.stringify(info));
const from=+(process.argv[3]||0),to=+(process.argv[4]||info.length);
for(let i=from;i<Math.min(to,info.length);i++){const [k,t0,d]=info[i];for(const fr of [0.5]){const r=await p.evaluate(t=>{try{render(t);return 'ok'}catch(e){return 'ERR '+e.message}},t0+d*fr);if(r!='ok'){console.log(i,k,r);errs++;continue}
 await p.screenshot({path:`/tmp/p10/chk2/${fmt}_${String(i).padStart(3,'0')}.jpg`,quality:60})}}
console.log(fmt,'errors',errs)}await b.close()})();
