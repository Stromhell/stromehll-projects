const {chromium}=require('playwright');
(async()=>{const [w,h,out,...ts]=process.argv.slice(2);const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:+w,height:+h}});
p.on('console',m=>console.log('C:',m.text()));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///tmp/mv/build/index.html?w='+w+'&h='+h);await p.evaluate(()=>window.ready);
for(const t of ts){await p.evaluate(t=>render(t),+t);await p.screenshot({path:`${out}_${t}.jpg`,type:'jpeg',quality:80});}
await b.close()})();
