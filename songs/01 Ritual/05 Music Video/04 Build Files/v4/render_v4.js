const {chromium}=require('playwright');const {spawn}=require('child_process');
(async()=>{const [w,h,f0,f1,out]=process.argv.slice(2);const FPS=+(process.env.FPS||30);
const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:+w,height:+h}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///tmp/mv/build/index.html?w='+w+'&h='+h);await p.evaluate(()=>window.ready);
const cdp=await p.context().newCDPSession(p);
const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',''+FPS,'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','17','-pix_fmt','yuv420p','-r',''+FPS,out],{stdio:['pipe','inherit','inherit']});
const t0=Date.now();
for(let f=+f0;f<+f1;f++){await p.evaluate(t=>render(t),f/FPS);const r=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:93,optimizeForSpeed:true});
 const buf=Buffer.from(r.data,'base64');if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));
 if((f-f0)%300===0)console.log(out,f,((Date.now()-t0)/1000).toFixed(0)+'s');}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('done',out,((Date.now()-t0)/1000).toFixed(0)+'s')})();
