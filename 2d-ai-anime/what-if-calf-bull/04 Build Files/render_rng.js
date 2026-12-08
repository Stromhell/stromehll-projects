const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const T=JSON.parse(fs.readFileSync('timeline.json'));const a=+process.argv[2],z=+process.argv[3];
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+__dirname+'/overlay.html');await p.evaluate(()=>document.fonts.ready);await p.evaluate(t=>setT(t),T);
await p.evaluate(()=>{render(7);});await p.waitForTimeout(500);
for(let i=a;i<=z;i++){await p.evaluate(t=>render(t),i/25);await p.screenshot({path:`ov/f${String(i).padStart(5,'0')}.png`,omitBackground:true});}
await b.close();})();
