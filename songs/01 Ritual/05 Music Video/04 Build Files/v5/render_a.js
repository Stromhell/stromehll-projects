const {chromium}=require('playwright');const {spawn}=require('child_process');
(async()=>{const [w,h,f0,f1,out]=process.argv.slice(2);const FPS=+(process.env.FPS||60);
const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:+w,height:+h}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///tmp/mv/build/index_v5.html?w='+w+'&h='+h);await p.evaluate(()=>window.ready);
const cdp=await p.context().newCDPSession(p);await cdp.send('Emulation.setDefaultBackgroundColorOverride',{color:{r:0,g:0,b:0,a:0}});
const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',''+FPS,'-c:v','png','-i','-','-filter_complex','[0:v]format=rgba,split[c][a];[a]alphaextract,format=gray[am]','-map','[c]','-c:v','libx264','-preset','fast','-crf','14','-pix_fmt','yuv420p','-r',''+FPS,out+'_c.mp4','-map','[am]','-c:v','libx264','-preset','fast','-crf','12','-pix_fmt','yuv420p','-r',''+FPS,out+'_a.mp4'],{stdio:['pipe','inherit','inherit']});
const t0=Date.now();
for(let f=+f0;f<+f1;f++){await p.evaluate(t=>render(t),f/FPS);const r=await cdp.send('Page.captureScreenshot',{format:'png',optimizeForSpeed:true});
 const buf=Buffer.from(r.data,'base64');if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));
 if((f-f0)%300===0)console.log(out,f,((Date.now()-t0)/1000).toFixed(0)+'s');}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done',out,((Date.now()-t0)/1000).toFixed(0)+'s')})();
