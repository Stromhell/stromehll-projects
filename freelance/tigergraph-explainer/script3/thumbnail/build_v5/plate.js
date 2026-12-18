const {chromium}=require('playwright');const [dir,mode,t,out]=process.argv.slice(2);
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+dir+'/pages/film.html#mode='+mode);await p.waitForFunction(()=>window.ready===true,null,{timeout:120000});await p.evaluate(()=>document.fonts.ready);
for(let i=0;i<2;i++){await p.evaluate(t=>window.seek(t),+t);await p.waitForTimeout(300);}
await p.screenshot({path:out,omitBackground:mode!=='bg'});await b.close()})()
