const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const T=JSON.parse(fs.readFileSync('timeline.json'));
const only=process.argv[2]?process.argv.slice(2).map(Number):null;
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+__dirname+'/overlay.html');await p.evaluate(()=>document.fonts.ready);
await p.evaluate(t=>setT(t),T);
// force font load
await p.evaluate(()=>{render(7);});await p.waitForTimeout(500);
if(only){for(const t of only){await p.evaluate(t=>render(t),t);await p.screenshot({path:`test_${t}.png`,omitBackground:true});}}
else{const N=Math.round(T.DUR*25);for(let i=0;i<N;i++){await p.evaluate(t=>render(t),i/25);await p.screenshot({path:`ov/f${String(i).padStart(5,'0')}.png`,omitBackground:true});if(i%250==0)console.log(i);}}
await b.close();})();
