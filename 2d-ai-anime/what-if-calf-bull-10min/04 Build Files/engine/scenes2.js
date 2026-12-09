// ---------- x-ray inserts (centre 960,960; fit in 1000x1000) ----------
const XL='#9fc4ff',XG='#ffe08a',XR='#ff6b5a';
const xs=(w=6,c=XL,op=1)=>`fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"`;
function xlabel(x,y,txt,p,size=64,col='#fff'){return ctext(x,y,txt,size,p,{font:'Anton',fill:col,stroke:'#0c1230',sw:10})}
// arm with nerve + fibres. q: 0..1 share of fibres firing, sig: 0..1 signal travel, brain glow
function xNerve(t,q,sig,brain){let s='';
 s+=`<circle cx="700" cy="640" r="150" ${xs(7)}/><path d="M640 770 Q620 900 560 980 M760 770 Q800 860 860 900" ${xs(7)}/>`; // head + neck/shoulder
 s+=`<path d="M640 610 q20 -50 60 -30 q40 -40 70 0 q40 10 20 50 q20 40 -30 50 q-40 30 -70 0 q-50 10 -50 -70" ${xs(6,brain>0?XG:XL,0.5+brain*0.5)}/>`;
 if(brain>0)s+=`<circle cx="700" cy="640" r="${f1(90+brain*40)}" fill="${XG}" opacity="${f1(brain*0.22*100)/100}"/>`;
 // arm outline
 s+=`<path d="M840 900 Q1000 880 1130 960 Q1220 1010 1280 1100 M800 1010 Q960 1010 1080 1090 Q1160 1150 1200 1220" ${xs(7)}/>`;
 // nerve
 const nd='M700 760 Q720 900 860 950 Q1000 970 1120 1040 Q1190 1090 1230 1160';s+=`<path d="${nd}" ${xs(5,XL,.35)}/>`+cpath(nd,sig,{col:XG,w:8});
 // fibres
 for(let i=0;i<9;i++){const on=i<Math.round(q*9),y=i*13;const d=`M880 ${930+y*0.9} Q1010 ${930+y} 1110 ${1010+y*0.8}`;const fl=on?0.75+0.25*Math.sin(t*14+i*2):0.3;s+=`<path d="${d}" ${xs(on?9:6,on?XG:XL,f1(fl*100)/100)}/>`}
 return s}
// fibre bundle: fray 0..1, thick 0..1
function xFibre(t,fray,thick){let s='';for(let i=0;i<8;i++){const y=820+i*40,w=10+thick*12;const br=fray>0&&i%2==0?fray:0;const mid=960+rnd(i)*160-80;
  if(br>0.05&&thick<0.5){const gap=br*34*(1-thick*2);s+=`<path d="M520 ${y} Q740 ${y-14} ${f1(mid-gap)} ${y}" ${xs(w,'#ff9d8a',.95)}/><path d="M${f1(mid+gap)} ${y} Q1180 ${y+14} 1400 ${y}" ${xs(w,'#ff9d8a',.95)}/>`+burst(mid,y,6,gap*0.6,gap*1.2+8,XR,i,4)}
  else s+=`<path d="M520 ${y} Q960 ${y+(i%2?16:-16)} 1400 ${y}" ${xs(w,thick>0.4?XG:'#ff9d8a',.95)}/>`}
 s+=`<path d="M500 790 Q960 750 1420 790 M500 1130 Q960 1170 1420 1130" ${xs(6)}/>`;return s}
// knee: muscle glow m, tendon strength q (0 thin dim, 1 thick bright), strain 0..1
function xKnee(t,m,q,strain){let s='';
 s+=P('M860 520 L1040 520 L1030 900 Q1060 940 1040 980 L880 980 Q850 940 880 900 Z','none',0).replace(/stroke="[^"]*"/,`stroke="${XL}"`).replace('stroke-width="0"','stroke-width="7"');
 s+=`<path d="M890 1050 Q860 1090 880 1120 L900 1400 M1030 1050 Q1060 1090 1040 1120 L1020 1400" ${xs(7)}/><path d="M880 1050 H1040" ${xs(7)}/>`;
 s+=`<ellipse cx="1090" cy="1010" rx="34" ry="46" ${xs(6)}/>`;
 // muscle (thigh front)
 s+=`<path d="M1060 520 Q1210 640 1150 900 Q1120 940 1100 960" fill="${m>0?XR:'none'}" fill-opacity="${f1(m*0.55*100)/100}" stroke="${m>0?'#ff9d8a':XL}" stroke-width="8" stroke-linecap="round"/>`;
 if(m>0)s+=`<path d="M1100 580 Q1170 700 1130 880 M1130 600 Q1190 720 1150 860" ${xs(4,'#ffd0c6',.7)}/>`;
 // tendon
 const tw=8+q*16,tc=mix('#7f93c9','#ffe08a',q),sh=strain*Math.sin(t*40)*4;
 s+=`<path d="M${1100+sh} 960 Q1122 1010 ${1086+sh} 1062 Q1070 1090 1050 1120" ${xs(tw,tc,0.55+q*0.45)}/>`;
 if(strain>0)s+=burst(1100,1010,9,60,60+strain*50,XR,3,6);
 return s}
function xBone(x,y,len,w,col=XL,op=1){return `<path d="M${x} ${y} h${len}" ${xs(w,col,op)}/><circle cx="${x-4}" cy="${y-w*0.45}" r="${w*0.55}" fill="${col}" opacity="${op}"/><circle cx="${x-4}" cy="${y+w*0.45}" r="${w*0.55}" fill="${col}" opacity="${op}"/><circle cx="${x+len+4}" cy="${y-w*0.45}" r="${w*0.55}" fill="${col}" opacity="${op}"/><circle cx="${x+len+4}" cy="${y+w*0.45}" r="${w*0.55}" fill="${col}" opacity="${op}"/>`}
// skeleton with highlights hi:{spine,hips,shins} 0..1 and load arrows
function xSkel(t,hi={},load=0){let s='';const H=(k)=>hi[k]||0,c=k=>mix('#9fc4ff','#ffe08a',H(k)),w=(k,b)=>b+H(k)*10;
 s+=`<circle cx="960" cy="560" r="78" ${xs(7)}/><path d="M930 580 h20 M972 580 h20 M940 610 h40" ${xs(5)}/>`;
 for(let i=0;i<9;i++)s+=`<rect x="${944-H('spine')*5}" y="${656+i*38}" width="${32+H('spine')*10}" height="26" rx="6" fill="none" stroke="${c('spine')}" stroke-width="${w('spine',5)}"/>`;
 for(let i=0;i<5;i++)s+=`<path d="M944 ${690+i*40} Q${840-i*4} ${700+i*40} ${850} ${760+i*36} M976 ${690+i*40} Q${1080+i*4} ${700+i*40} 1070 ${760+i*36}" ${xs(5,XL,.8)}/>`;
 s+=`<path d="M820 670 H1100" ${xs(8)}/><path d="M820 670 L770 860 L760 1010 M1100 670 L1150 860 L1160 1010" ${xs(8)}/>`;
 s+=`<path d="M850 1010 Q960 960 1070 1010 Q1090 1080 1010 1100 H910 Q830 1080 850 1010 Z" fill="none" stroke="${c('hips')}" stroke-width="${w('hips',8)}"/>`;
 s+=`<path d="M900 1100 L890 1270 M1020 1100 L1030 1270" ${xs(11)}/>`;
 s+=`<path d="M890 1290 L884 1450 M1030 1290 L1036 1450" fill="none" stroke="${c('shins')}" stroke-width="${w('shins',10)}" stroke-linecap="round"/><path d="M884 1450 h-40 M1036 1450 h40" ${xs(9)}/>`;
 if(load>0){const b=Math.sin(t*5)*8;s+=`<rect x="700" y="${470+b*0.3}" width="520" height="34" rx="12" fill="${XG}" opacity="${f1(load*0.9*100)/100}"/>`;for(const x of [800,960,1120])s+=`<path d="M${x} ${520+b} v70 m-18 -22 l18 22 l18 -22" ${xs(8,XG,load)}/>`}
 return s}
function xPillar(t,p){let s=`<path d="M780 620 Q760 900 800 1240 H1120 Q1160 900 1140 620 Q960 560 780 620 Z" ${xs(8)}/>`;
 for(let i=0;i<8;i++)s+=`<rect x="1050" y="${660+i*66}" width="44" height="46" rx="8" ${xs(5)}/>`;
 const k=eo(p);s+=`<ellipse cx="900" cy="960" rx="${f1(60+k*90)}" ry="${f1(120+k*150)}" fill="${XG}" opacity="${f1((0.18+k*0.3)*100)/100}" stroke="${XG}" stroke-width="7"/>`;
 if(k>0.6)s+=`<path d="M830 760 v400 M900 720 v480 M970 760 v400" ${xs(7,'#fff',f1((k-0.6)*2*100)/100)}/>`;return s}
function xDiscs(t,sq){let s='';for(let i=0;i<5;i++){const y=640+i*(128-sq*8);s+=`<rect x="850" y="${f1(y)}" width="220" height="84" rx="16" ${xs(8)}/>`;if(i<4)s+=`<rect x="${f1(858-sq*14)}" y="${f1(y+90)}" width="${f1(204+sq*28)}" height="${f1(32-sq*14)}" rx="12" fill="${XG}" opacity=".85"/>`}
 if(sq>0.1)s+=`<path d="M960 520 v70 m-22 -26 l22 26 l22 -26" ${xs(10,XR,sq)}/>`;return s}
function xHeart(t,th){const b=1+Math.max(0,Math.sin(t*7))*0.06;const d='M0 120 C-170 0 -150 -150 -60 -150 C-20 -150 0 -120 0 -100 C0 -120 20 -150 60 -150 C150 -150 170 0 0 120 Z';
 return G(`translate(960,960) scale(${f1(2.2*b*100)/100})`,`<path d="${d}" fill="${XR}" fill-opacity=".35" stroke="${XR}" stroke-width="${f1(5+th*14)}" stroke-linejoin="round"/><path d="${d}" transform="scale(${f1((0.62-th*0.14)*100)/100}) translate(0,-8)" fill="#0c1230" stroke="#ff9d8a" stroke-width="3"/>`)}
// ---------- chalk drawings on slate ----------
function chPiano(p){return cpath('M560 900 H1360 Q1400 900 1400 940 V1040 H560 Z',p*2,{w:9})+cpath('M620 900 Q640 760 800 760 H1100 Q1240 770 1300 900',p*2-0.4,{w:9})+cpath('M600 1040 V1200 M1360 1040 V1200 M960 1040 V1180',p*2-0.9,{w:9})+cpath('M600 990 H1360 M660 990 V1040 M720 990 V1040 M780 990 V1040 M840 990 V1040 M900 990 V1040 M960 990 V1040 M1020 990 V1040 M1080 990 V1040 M1140 990 V1040 M1200 990 V1040 M1260 990 V1040 M1320 990 V1040',p*2-1.1,{w:5})}
function chMan(x,y,s,p,squat=0){return G(`translate(${x},${y}) scale(${s})`,cpath('M0 -330 m-44 0 a44 44 0 1 0 88 0 a44 44 0 1 0 -88 0',p*2,{w:9})+cpath(`M0 -286 V${-130+squat*40} M0 ${-130+squat*40} L${-60-squat*30} ${-60+squat*20} L-50 0 M0 ${-130+squat*40} L${60+squat*30} ${-60+squat*20} L50 0`,p*2-0.5,{w:9}))}
function chLifter(p,lights,crowd){let s=chMan(960,1280,1.25,p,1);s+=cpath('M560 930 Q960 880 1360 930',p*2-0.8,{w:11})+cpath('M520 840 V1020 M580 860 V1000 M1400 840 V1020 M1340 860 V1000',p*2-1,{w:16})+cpath('M900 1040 L860 930 M1020 1040 L1060 930',p*2-1.1,{w:9});
 if(lights>0)for(const x of [620,960,1300])s+=cpath(`M${x} 420 l-70 190 M${x} 420 l70 190 M${x-26} 400 h52`,lights,{w:6,col:XG});
 if(crowd>0)for(let i=0;i<11;i++)s+=cpath(`M${480+i*96} 1500 a30 30 0 1 0 0.1 0 M${450+i*96} 1600 q30 -60 60 0`,crowd*2-i*0.08,{w:6,op:.6});return s}
function chYoke(p,walk){let s=G(`translate(${f1(walk*150)},0)`,chMan(880,1300,1.3,p,0.3)+cpath('M560 860 H1200 M600 860 V1300 M1160 860 V1300 M540 1300 H660 M1100 1300 H1220',p*2-0.7,{w:13})+cpath('M620 900 h70 v70 h-70 Z M1070 900 h70 v70 h-70 Z',p*2-1,{w:9}));
 s+=cpath('M620 1400 H1300 M620 1375 V1425 M1300 1375 V1425',walk*2,{w:7,col:XG});return s}
function chBars(vals,labels,p,o={}){let s='';const n=vals.length,mx=Math.max(...vals),bw=(o.bw||110),gap=(o.gap||60),x0=960-(n*bw+(n-1)*gap)/2,base=o.base||1300,H=o.h||560;
 s+=cpath(`M${x0-40} ${base} H${x0+n*bw+(n-1)*gap+40}`,p*3,{w:7});
 vals.forEach((v,i)=>{const q=eo(cl(p*n*0.9-i*0.75));if(q<=0)return;const h=v/mx*H*q,x=x0+i*(bw+gap);s+=`<rect x="${f1(x)}" y="${f1(base-h)}" width="${bw}" height="${f1(h)}" fill="${o.cols?o.cols[i]:'#fff'}" opacity=".9" rx="6"/>`;
  if(labels&&labels[i])s+=`<text x="${f1(x+bw/2)}" y="${f1(base-h-22)}" text-anchor="middle" font-family="Anton" font-size="${o.fs||54}" fill="#fff" opacity="${f1(q)}">${labels[i]}</text>`;
  if(o.under&&o.under[i])s+=`<text x="${f1(x+bw/2)}" y="${base+56}" text-anchor="middle" font-family="Gochi Hand" font-size="44" fill="#cfd6e2" opacity="${f1(q)}">${o.under[i]}</text>`});return s}
function chTennis(p){return chMan(880,1300,1.2,p,0.1)+cpath('M940 1010 L1100 900',p*2-0.8,{w:9})+cpath('M1100 900 m0 -70 a52 70 30 1 0 60 40 a52 70 30 1 0 -60 -40',p*2-1,{w:8})+cpath('M700 1120 a26 26 0 1 0 0.1 0',p*2-1.2,{w:7,col:XG})}
// ---------- sets ----------
function bgRoom(t,view){let s=`<rect x="${X0}" y="0" width="${WW}" height="1920" fill="#6b5446"/><rect x="${X0}" y="${GY+40}" width="${WW}" height="700" fill="#4a382e"/>`;
 for(let x=X0;x<X1;x+=150)s+=`<path d="M${x} 0 V${GY+40}" stroke="#5c473b" stroke-width="5"/>`;
 // window
 s+=`<rect x="1180" y="560" width="520" height="420" fill="#8e97a3" stroke="${OUT}" stroke-width="14"/><rect x="1180" y="830" width="520" height="150" fill="#6d7a5c"/>`+(view?G('translate(0,0)',view):'')+`<path d="M1440 560 V980 M1180 770 H1700" stroke="${OUT}" stroke-width="12"/><rect x="1150" y="980" width="580" height="30" fill="#7a5a40" stroke="${OUT}" stroke-width="8"/>`;
 return s}
function bed(x,y,who){return G(`translate(${x},${y})`,P('M-380 -120 H360 V-10 H-380 Z','#7a5a40',9)+P('M-390 -210 H-350 V0 H-390 Z','#5c4634',8)+`<rect x="-340" y="-170" width="150" height="60" rx="24" fill="#f3e6cf" stroke="${OUT}" stroke-width="7"/>`+(who||'')+P('M-150 -176 Q100 -200 350 -160 V-90 H-150 Z','#a2574a',8)+`<path d="M-150 -130 H350" stroke="#8a4338" stroke-width="6"/>`)}
function tree(x,y,s=1){return G(`translate(${x},${y}) scale(${s})`,P('M-34 0 Q-20 -160 -40 -300 H40 Q20 -160 34 0 Z','#6b4a32',8)+`<g stroke="${OUT}" stroke-width="8" fill="#6f8a4c"><circle cx="-120" cy="-360" r="120"/><circle cx="110" cy="-380" r="130"/><circle cx="0" cy="-470" r="150"/></g><circle cx="-40" cy="-500" r="60" fill="#86a05e"/>`)}
function bgVase(t,crack=0){let s=`<rect x="${X0}" y="0" width="${WW}" height="1920" fill="#c96f3f"/>`;
 for(const y of [420,1500]){s+=`<rect x="${X0}" y="${y-60}" width="${WW}" height="120" fill="#1f1714"/>`;for(let x=X0;x<X1;x+=120)s+=`<path d="M${x} ${y+30} v-60 h80 v40 h-40 v-20" fill="none" stroke="#c96f3f" stroke-width="10"/>`}
 if(crack>0)s+=cpath('M1250 480 l-40 120 l60 90 l-50 130 l40 110 l-30 160',crack,{col:'#1f1714',w:9});return s}
function vaseMilo(t,withBull=1){return G(FMT=='v'?'translate(960,960) scale(0.72) translate(-960,-960)':'translate(0,0)',vaseMilo0(t,withBull))}
function vaseMilo0(t,withBull=1){const k='#1f1714';let s='';
 // black-figure wrestler
 s+=`<g fill="${k}"><circle cx="960" cy="${withBull?810:760}" r="56"/><path d="M890 ${withBull?870:820} h140 l30 260 h-200 Z"/><path d="M880 1130 l-50 250 h70 l40 -200 l40 200 h70 l-50 -250 Z"/>`;
 if(withBull)s+=`<path d="M890 880 l-110 -130 l40 -30 l110 110 Z M1030 880 l110 -130 l-40 -30 l-110 110 Z"/><path d="M640 610 Q650 520 760 530 H1180 Q1300 520 1320 620 Q1330 720 1260 760 H700 Q630 720 640 610 Z"/><path d="M1300 600 q90 -30 130 40 q10 60 -50 70 q-60 0 -90 -50 Z"/><path d="M1380 590 q10 -70 70 -80 q-20 50 -40 90 Z"/><path d="M700 740 l-20 150 h44 l30 -140 Z M1180 740 l30 150 h44 l-30 -150 Z"/><path d="M650 600 q-70 60 -50 190" fill="none" stroke="${k}" stroke-width="16" stroke-linecap="round"/>`;
 else s+=`<path d="M890 830 l-120 110 l30 40 l120 -90 Z M1030 830 l120 110 l-30 40 l-120 -90 Z"/>`;
 s+=`</g><path d="M930 ${withBull?800:750} h18 M972 ${withBull?800:750} h18" stroke="#c96f3f" stroke-width="7"/><path d="M900 940 h120 M905 1010 h110" stroke="#c96f3f" stroke-width="6"/>`;return s}
function wreath(x,y,p){return G(`translate(${x},${y}) scale(${f1(back(p)*100)/100})`,`<path d="M-40 30 A52 52 0 1 1 40 30" fill="none" stroke="#f6c62e" stroke-width="10" stroke-linecap="round"/>`+[...Array(8)].map((_,i)=>{const a=(200+i*20)*Math.PI/180;return `<ellipse cx="${f1(Math.cos(a)*52)}" cy="${f1(Math.sin(a)*52)}" rx="14" ry="7" transform="rotate(${200+i*20+60} ${f1(Math.cos(a)*52)} ${f1(Math.sin(a)*52)})" fill="#f6c62e" stroke="#1f1714" stroke-width="3"/>`}).join(''),cl(p*3))}
function silFilter(col){const h=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)/255);const [r,g,b]=h(col);return `<defs><filter id="sil" x="-20%" y="-20%" width="140%" height="140%"><feColorMatrix values="0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} 0 0 0 1 0"/></filter></defs>`}
const SIL=(s,col)=>silFilter(col)+`<g filter="url(#sil)">${s}</g>`;
function aiImg(n,o={}){n=Math.round(cl(n,1,750));return `<image href="../ai/a${String(n).padStart(4,'0')}.jpg" x="0" y="420" width="1920" height="1080" preserveAspectRatio="xMidYMid slice"/>`}
function still(name){return `<image href="${name}" x="-8" y="415" width="1936" height="1090" preserveAspectRatio="xMidYMid slice"/>`}
function footprints(x0,x1,y,n,p){let s='';for(let i=0;i<n;i++){if(i/n>p)break;const x=lerp(x0,x1,i/Math.max(1,n-1));s+=`<ellipse cx="${f1(x)}" cy="${y+(i%2?16:-10)}" rx="22" ry="10" fill="#3d3027" opacity=".6"/>`}return s}
function zzz(x,y,t){let s='';for(let i=0;i<3;i++){const q=((t*0.5+i/3)%1);s+=`<text x="${f1(x+q*90)}" y="${f1(y-q*130)}" font-family="Anton" font-size="${f1(40+q*40)}" fill="#fff" opacity="${f1((1-q)*0.9)}">Z</text>`}return s}
