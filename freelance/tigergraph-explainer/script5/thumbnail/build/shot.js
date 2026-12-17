const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
for(const n of process.argv.slice(2)){await p.goto('file:///tmp/th/build/'+n+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.screenshot({path:'/tmp/th/build/'+n+'.png'});}await b.close()})()
