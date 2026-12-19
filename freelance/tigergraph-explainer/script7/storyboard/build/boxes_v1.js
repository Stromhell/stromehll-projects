// node boxes_v1.js [framesDir] -> framesDir/boxes.json : focal boxes, text sizes, depth planes per frame (input for attn_sim_v1.py)
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const dir=path.join(__dirname,process.argv[2]||'frames_v1');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});const out={};
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.html')).sort()){await p.goto('file://'+path.join(dir,f));await p.evaluate(()=>document.fonts.ready);
out[f.replace('.html','')]=await p.evaluate(()=>{
 const R=e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom].map(v=>Math.round(v))};
 const lay=e=>{const a=e.closest('[data-l]');return a?a.dataset.l:''};
 const vis=e=>{let o=1,bl=false;for(let n=e;n&&n!==document.body;n=n.parentElement){const c=getComputedStyle(n);o*=parseFloat(c.opacity);if(c.filter&&c.filter.includes('blur'))bl=true;}return {o,bl}};
 const focal=[];document.querySelectorAll('[data-l="hero"],.hl,.ost').forEach(e=>focal.push(R(e)));
 const hl=[...document.querySelectorAll('.hl')].map(R);
 const texts=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 while(w.nextNode()){const t=w.currentNode.textContent.trim();if(!t)continue;const e=w.currentNode.parentElement;if(e.closest('svg text')&&0)continue;
  const v=vis(e);const rg=document.createRange();rg.selectNodeContents(w.currentNode);const rs=[...rg.getClientRects()];if(!rs.length)continue;
  const h=Math.min(...rs.map(r=>r.height));const fsz=parseFloat(getComputedStyle(e).fontSize);const lh=e.offsetHeight?fsz*(h/ (parseFloat(getComputedStyle(e).lineHeight)||fsz*1.2)):fsz;
  texts.push({t,layer:lay(e),px:Math.round(Math.min(fsz,lh)*10)/10,o:Math.round(v.o*100)/100,blur:v.bl,words:t.split(/\s+/).length});}
 const planes=new Set();document.querySelectorAll('.o').forEach(e=>{if(!e.offsetWidth)return;const v=vis(e);if(v.o<.3)return;const r=e.getBoundingClientRect();
  const tr=getComputedStyle(e).transform;const sc=Math.round((r.width/e.offsetWidth)*10)/10;planes.add((tr.startsWith('matrix3d')?'3d':'2d')+sc+(v.bl?'b':''));});
 const n3d=[...document.querySelectorAll('.o')].filter(e=>getComputedStyle(e).transform.startsWith('matrix3d')).length;
 return {focal,hl,texts,planes:planes.size,n3d};});}
fs.writeFileSync(path.join(dir,'boxes.json'),JSON.stringify(out));await b.close();console.log(Object.keys(out).length)})();
