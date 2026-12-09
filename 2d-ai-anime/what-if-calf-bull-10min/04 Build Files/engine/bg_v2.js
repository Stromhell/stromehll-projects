// world: x -600..2520, y 0..1920, ground line GY
const GY=1230,X0=-600,X1=2520,WW=X1-X0;
const TOD={dusk:['#7d6a94','#e8a98c','#f6d9a8','#6f7d5a','#56633f'],sunrise:['#b9a4c4','#f4c7a1','#ffe9b8','#869a62','#667a48'],day:['#9fc0d8','#dfe9ea','#fff7dc','#8ea564','#6f8a4c'],
 night:['#141a38','#3a3d6a','#e8ecff','#3f4d4a','#2b3736'],rain:['#59626f','#8e97a3','#b9c0c8','#5f6a52','#6b5a4a'],snow:['#aab7cc','#e3e9f1','#ffffff','#e9eef4','#cfd8e3'],fog:['#b7bac4','#dcdde2','#eeeeee','#8d977a','#737d62'],gold:['#e8b56a','#f8dba0','#fff3c8','#8c9a58','#6c7a40']};
function sky(tod,t){const c=TOD[tod];let s=`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs><rect x="${X0}" y="0" width="${WW}" height="${GY+10}" fill="url(#sk)"/>`;
 if(tod=='night')for(let i=0;i<70;i++)s+=`<circle cx="${f1(X0+rnd(i)*WW)}" cy="${f1(rnd(i+90)*GY*0.8)}" r="${f1(1.5+rnd(i+7)*2.5)}" fill="#fff" opacity="${f1(.4+.5*Math.abs(Math.sin(t*1.5+i)))}"/>`;
 if(tod=='night')s+=`<circle cx="1330" cy="330" r="74" fill="#f1f0dc"/><circle cx="1300" cy="312" r="64" fill="${c[0]}" opacity=".0"/>`;
 if(tod=='sunrise'||tod=='dusk'||tod=='gold')s+=`<circle cx="${tod=='sunrise'?620:1340}" cy="${GY-150}" r="120" fill="${c[2]}" opacity=".9"/><circle cx="${tod=='sunrise'?620:1340}" cy="${GY-150}" r="210" fill="${c[2]}" opacity=".25"/>`;
 if(tod!='night'&&tod!='fog')for(let i=0;i<7;i++){const x=((rnd(i+3)*WW+t*(6+i*2))%WW)+X0,y=160+rnd(i+11)*520,w=140+rnd(i+5)*200;s+=`<g opacity="${tod=='rain'?.5:.75}" fill="${tod=='rain'?'#4c5460':c[2]}"><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(w)}" ry="34"/><ellipse cx="${f1(x-w*0.4)}" cy="${f1(y+14)}" rx="${f1(w*0.6)}" ry="26"/><ellipse cx="${f1(x+w*0.3)}" cy="${f1(y-22)}" rx="${f1(w*0.5)}" ry="30"/></g>`}
 return s}
function hills(tod){const c=TOD[tod],a=mix(c[3],c[1],.55),b=mix(c[3],c[1],.3);let d1=`M${X0} ${GY}`,d2=`M${X0} ${GY}`;
 for(let x=X0;x<=X1;x+=120){d1+=` L${x} ${f1(GY-190-Math.sin(x*0.0031)*90-Math.sin(x*0.011)*30)}`;d2+=` L${x} ${f1(GY-90-Math.sin(x*0.0045+2)*60-Math.sin(x*0.017)*18)}`}
 let s=`<path d="${d1} L${X1} ${GY} Z" fill="${a}"/><path d="${d2} L${X1} ${GY} Z" fill="${b}"/>`;
 for(let i=0;i<26;i++){const x=X0+rnd(i+40)*WW,y=GY-70-rnd(i+41)*50,h=60+rnd(i+42)*70;s+=`<path d="M${f1(x)} ${f1(y-h)} l${f1(h*0.32)} ${f1(h)} l${f1(-h*0.64)} 0 Z" fill="${mix(c[4],c[0],.35)}"/>`}
 return s}
function ground(tod){const c=TOD[tod];let s=`<defs><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[3]}"/><stop offset="1" stop-color="${c[4]}"/></linearGradient></defs><rect x="${X0}" y="${GY-6}" width="${WW}" height="${1920-GY+6}" fill="url(#gr)"/>`;
 // dirt track
 s+=`<path d="M${X0} ${GY+70} Q960 ${GY+40} ${X1} ${GY+70} L${X1} ${GY+190} Q960 ${GY+150} ${X0} ${GY+190} Z" fill="${tod=='snow'?'#c9d2de':tod=='rain'?'#5a4a3d':mix('#b08a60',c[4],.35)}" opacity=".85"/>`;
 for(let i=0;i<90;i++){const x=X0+rnd(i+200)*WW,y=GY+10+rnd(i+201)*640;if(y>GY+50&&y<GY+200)continue;const k=.7+rnd(i+202)*.9;s+=`<path d="M${f1(x)} ${f1(y)} l${f1(-7*k)} ${f1(-22*k)} M${f1(x)} ${f1(y)} l0 ${f1(-28*k)} M${f1(x)} ${f1(y)} l${f1(8*k)} ${f1(-20*k)}" stroke="${tod=='snow'?'#b9c4d2':mix(c[4],'#1c2414',.3)}" stroke-width="4" stroke-linecap="round"/>`}
 return s}
function fence(tod,y=GY+8){let s='';const col=tod=='night'?'#3b3440':tod=='snow'?'#6b5a50':'#7a5a40';for(let x=X0+40;x<X1;x+=170){s+=`<rect x="${x-9}" y="${y-92}" width="18" height="96" rx="4" fill="${col}" stroke="${OUT}" stroke-width="5"/>`}
 s+=`<path d="M${X0} ${y-66} H${X1} M${X0} ${y-32} H${X1}" stroke="${OUT}" stroke-width="15"/><path d="M${X0} ${y-66} H${X1} M${X0} ${y-32} H${X1}" stroke="${col}" stroke-width="8"/>`;return s}
function barnFar(x,y,s,tod){const r=tod=='night'?'#5b3a3c':'#a8503f';return G(`translate(${x},${y}) scale(${s})`,P('M-150 0 L-150 -150 L0 -240 L150 -150 L150 0 Z',r,7)+P('M-170 -146 L0 -252 L170 -146 L150 -134 L0 -226 L-150 -134 Z','#5c4a44',6)+`<rect x="-44" y="-96" width="88" height="96" fill="#3d2a25" stroke="${OUT}" stroke-width="6"/><path d="M-44 -96 L44 0 M44 -96 L-44 0" stroke="${OUT}" stroke-width="5"/>`+(tod=='night'?`<rect x="-20" y="-190" width="40" height="34" fill="#ffd27a" stroke="${OUT}" stroke-width="5"/>`:''))}
function weather(tod,t){let s='';
 if(tod=='rain'){for(let i=0;i<150;i++){const x=X0+((rnd(i)*WW+t*380)%WW),y=((rnd(i+50)*1920+t*1500*(0.8+rnd(i+9)*0.4))%1920);s+=`<path d="M${f1(x)} ${f1(y)} l-14 62" stroke="#dfe8f2" stroke-width="3.5" opacity=".5" stroke-linecap="round"/>`}s+=`<rect x="${X0}" y="0" width="${WW}" height="1920" fill="#2a3340" opacity=".22"/>`}
 if(tod=='snow'){for(let i=0;i<130;i++){const x=X0+((rnd(i)*WW+Math.sin(t*0.8+i)*30+t*22)%WW),y=((rnd(i+50)*1920+t*(70+rnd(i+9)*80))%1920);s+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(3+rnd(i+3)*5)}" fill="#fff" opacity=".85"/>`}}
 if(tod=='fog'){s+=`<defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe0e6" stop-opacity=".0"/><stop offset=".55" stop-color="#dfe0e6" stop-opacity=".34"/><stop offset="1" stop-color="#dfe0e6" stop-opacity=".12"/></linearGradient></defs><rect x="${X0}" y="300" width="${WW}" height="1300" fill="url(#fg)"/>`}
 return s}
function bgField(tod,t,o={}){let s=sky(tod,t)+hills(tod);if(o.barn!==false)s+=barnFar(o.barnx||1650,GY-40,0.9,tod);s+=ground(tod);if(o.fence!==false)s+=fence(tod);
 if(o.stone)s+=stone(o.stone,GY+30,0.6);return s}
// barn interior
function bgBarn(t,o={}){const fl=0.85+0.15*Math.sin(t*9)*Math.sin(t*3.1);let s=`<rect x="${X0}" y="0" width="${WW}" height="1920" fill="#3a2a26"/>`;
 for(let x=X0;x<X1;x+=110)s+=`<rect x="${x}" y="0" width="104" height="${GY}" fill="${rnd(x)>.5?'#59402f':'#513a2b'}"/>`;
 s+=`<rect x="${X0}" y="${GY-10}" width="${WW}" height="${1920-GY+10}" fill="#7a6238"/>`;
 for(let i=0;i<160;i++){const x=X0+rnd(i+300)*WW,y=GY+rnd(i+301)*640;s+=`<path d="M${f1(x)} ${f1(y)} l${f1(30+rnd(i)*40)} ${f1(-8+rnd(i+1)*16)}" stroke="${rnd(i+2)>.5?'#d9b65e':'#b8963f'}" stroke-width="5" stroke-linecap="round"/>`}
 // beams
 s+=`<rect x="${X0}" y="250" width="${WW}" height="46" fill="#2e211c"/><rect x="330" y="0" width="52" height="${GY}" fill="#2e211c"/><rect x="1500" y="0" width="52" height="${GY}" fill="#2e211c"/>`;
 // door
 if(o.door){const dc=o.door=='snow'?'#c9d6e6':'#1b2348';s+=`<rect x="1640" y="560" width="330" height="${GY-560}" fill="${dc}" stroke="${OUT}" stroke-width="10"/>`+(o.door=='snow'?'':`<circle cx="1860" cy="690" r="34" fill="#f1f0dc"/>`)+`<path d="M1640 ${GY-160} Q1800 ${GY-230} 1970 ${GY-170} V${GY} H1640 Z" fill="${o.door=='snow'?'#eef2f7':'#2c3a4a'}"/>`}
 // stall rail
 s+=`<path d="M${X0} ${GY-150} H300 M${X0} ${GY-80} H300" stroke="${OUT}" stroke-width="22"/><path d="M${X0} ${GY-150} H300 M${X0} ${GY-80} H300" stroke="#7a5a40" stroke-width="13"/>`;
 // lantern
 s+=`<path d="M700 296 V420" stroke="${OUT}" stroke-width="6"/><circle cx="700" cy="470" r="${f1(330*fl)}" fill="#ffc35a" opacity=".16"/><circle cx="700" cy="470" r="${f1(170*fl)}" fill="#ffd27a" opacity=".22"/>`+P('M674 420 h52 l10 80 h-72 Z','#ffe29a',6)+`<rect x="664" y="408" width="72" height="16" rx="4" fill="#4a3a30" stroke="${OUT}" stroke-width="5"/>`;
 return s}
function barnShade(){return `<defs><radialGradient id="bs" cx="50%" cy="42%" r="62%"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#120a08" stop-opacity=".62"/></radialGradient></defs><rect x="${X0}" y="0" width="${WW}" height="1920" fill="url(#bs)"/>`}
// festival dressing (drawn over field bg)
function crowd(t,o={}){let s='';const n=o.n||34,mood=o.mood||'neutral',y=o.y||GY+6;const cols=['#8b5e4a','#6f7d5a','#7d6a94','#a2574a','#b08a60','#56637a','#9c7b4f'];
 for(let r=1;r>=0;r--)for(let i=0;i<n;i++){const x=X0+140+i*((WW-280)/n)+(r?44:0)+rnd(i+r*50)*20;if(o.gap&&x>o.gap[0]&&x<o.gap[1])continue;
  const b=mood=='laugh'?Math.abs(Math.sin(t*9+i))*12:mood=='cheer'?Math.abs(Math.sin(t*7+i*1.7))*20:mood=='still'?0:Math.sin(t*1.5+i)*2,sc=(r?0.74:0.86)*(0.9+rnd(i*3+r)*0.2),yy=y-(r?46:0)-b;
  const ex=mood=='laugh'?'laugh':mood=='cheer'?'laugh':mood=='shock'||mood=='still'?'shock':'neutral';
  let p=P('M-46 0 Q-50 -120 0 -124 Q50 -120 46 0 Z',cols[(i+r*3)%7],6);
  if(mood=='cheer')p+=L([[-40,-100],[-62,-170-b]],16,'#e9b990',7)+L([[40,-100],[62,-170-b]],16,'#e9b990',7);
  p+=G('translate(0,-156)',fhead(40,{ex,skin:['#e9b990','#d9a47a','#f1c9a5'][i%3],hair:['#5a3a26','#2e2a33','#8a5a3a','#c9c0b0'][(i+r)%4],style:['short','bun','short','scarf','kid'][(i*7+r)%5],beard:(i%5==2)}));
  s+=G(`translate(${f1(x)},${f1(yy)}) scale(${f1(sc*100)/100})`,p,r?0.92:1)}
 return s}
function tents(t){let s='';[[-200,'#a2574a'],[420,'#6f7d5a'],[1560,'#b9854f'],[2150,'#7d6a94']].forEach(([x,c],k)=>{let st='';for(let i=0;i<6;i++)st+=`<path d="M${-180+i*60} -250 l30 0 l${(i-2.5)*4} 70 l-30 0 Z" fill="${CREAM}" opacity=".85"/>`;
  s+=G(`translate(${x},${GY-40})`,`<rect x="-170" y="-180" width="12" height="190" fill="#5c4a44"/><rect x="158" y="-180" width="12" height="190" fill="#5c4a44"/>`+P('M-200 -180 L-180 -250 L180 -250 L200 -180 Z',c,7)+st+P('M-200 -180 q25 30 50 0 q25 30 50 0 q25 30 50 0 q25 30 50 0 q25 30 50 0 q25 30 50 0 q25 30 50 0 q25 30 50 0 Z',c,6))});
 // bunting
 for(let k=0;k<2;k++){const y0=GY-480-k*90;let d=`M${X0} ${y0}`;for(let x=X0;x<=X1;x+=260)d+=` Q${x+130} ${y0+70} ${x+260} ${y0}`;s+=`<path d="${d}" fill="none" stroke="${OUT}" stroke-width="4"/>`;
  for(let x=X0+20,i=0;x<X1;x+=52,i++){const u=((x-X0)%260)/260,yy=y0+70*2*u*(1-u)*1.0+2,a=Math.sin(t*3+i)*8;s+=`<path d="M0 0 L26 0 L13 34 Z" transform="translate(${x},${f1(yy)}) rotate(${f1(a)} 13 0)" fill="${['#a2574a','#e2b354','#6f7d5a','#7d6a94','#f3e6cf'][i%5]}" stroke="${OUT}" stroke-width="3"/>`}}
 return s}
function bgFest(tod,t,o={}){return sky(tod,t)+hills(tod)+ground(tod)+tents(t)+crowd(t,o)}
// x-ray / slate
function bgX(t){let s=`<defs><radialGradient id="xg" cx="50%" cy="50%" r="70%"><stop offset="0" stop-color="#27407a"/><stop offset="1" stop-color="#0c1230"/></radialGradient></defs><rect x="${X0}" y="0" width="${WW}" height="1920" fill="url(#xg)"/>`;
 for(let x=X0;x<X1;x+=80)s+=`<path d="M${x} 0 V1920" stroke="#5f86d6" stroke-width="3.5" opacity=".075"/>`;for(let y=0;y<1920;y+=80)s+=`<path d="M${X0} ${y} H${X1}" stroke="#5f86d6" stroke-width="3.5" opacity=".075"/>`;
 const sy=(t*260)%1920;s+=`<rect x="${X0}" y="${f1(sy)}" width="${WW}" height="6" fill="#9fc4ff" opacity=".28"/>`;return s}
function bgSlate(){let s=`<rect x="${X0}" y="0" width="${WW}" height="1920" fill="#2c3440"/>`;for(let i=0;i<60;i++)s+=`<ellipse cx="${f1(X0+rnd(i)*WW)}" cy="${f1(rnd(i+7)*1920)}" rx="${f1(80+rnd(i+3)*200)}" ry="${f1(20+rnd(i+5)*40)}" fill="#fff" opacity=".025"/>`;return s}
function vignette(){return `<defs><radialGradient id="vg" cx="50%" cy="50%" r="72%"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1a1020" stop-opacity=".42"/></radialGradient></defs>`}
