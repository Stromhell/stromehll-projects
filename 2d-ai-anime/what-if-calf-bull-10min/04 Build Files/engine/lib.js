// ---------- helpers ----------
const OUT='#2B1E16',CREAM='#f3e6cf',NAVY='#141a33';
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,p)=>a+(b-a)*p;
const ez=p=>{p=cl(p);return p*p*(3-2*p)},eo=p=>1-Math.pow(1-cl(p),3),ei=p=>Math.pow(cl(p),3);
const seg=(t,a,b)=>cl((t-a)/(b-a));
const back=p=>{p=cl(p);const c=1.70158;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2)};
function rnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}
const f1=v=>v.toFixed(1);
function mix(a,b,p){const h=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));const A=h(a),B=h(b);return '#'+A.map((v,i)=>Math.round(lerp(v,B[i],cl(p))).toString(16).padStart(2,'0')).join('')}
function ik(ax,ay,bx,by,l1,l2,dir){let dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||.01;const m=l1+l2-.5;if(d>m){dx*=m/d;dy*=m/d;d=m;bx=ax+dx;by=ay+dy}
 const a=Math.atan2(dy,dx),c=cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),th=a+dir*Math.acos(c);return [[ax,ay],[ax+Math.cos(th)*l1,ay+Math.sin(th)*l1],[bx,by]]}
function L(pts,w,col,ow=9){const d='M'+pts.map(p=>f1(p[0])+' '+f1(p[1])).join(' L');
 return `<path d="${d}" fill="none" stroke="${OUT}" stroke-width="${w+ow}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`}
const G=(tr,s,op)=>`<g transform="${tr}"${op!=null?` opacity="${f1(op*100)/100}"`:''}>${s}</g>`;
const P=(d,fill,sw=7,extra='')=>`<path d="${d}" fill="${fill}" stroke="${OUT}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;

// ---------- Stormi head ----------
function shead(r,ex,t=0){const k=r/100;let s='';
 // tuft
 s+=P('M-62 -78 Q-80 -112 -44 -118 Q-36 -150 4 -140 Q30 -160 56 -128 Q84 -122 72 -84 Z','#6f7fa8',8);
 s+=`<circle cx="-22" cy="-124" r="11" fill="#9aa6c6"/>`;
 s+=P('M70 -150 L44 -112 L62 -112 L50 -82 L88 -122 L70 -122 Z','#f6c62e',6);
 s+=`<circle r="100" fill="#fff" stroke="${OUT}" stroke-width="9"/><path d="M40 -90 A100 100 0 0 1 -60 78 A118 118 0 0 0 40 -90" fill="#d9d5cf"/><circle r="100" fill="none" stroke="${OUT}" stroke-width="9"/>`;
 s+=`<ellipse cx="-58" cy="26" rx="17" ry="9" fill="#f6b6c2"/><ellipse cx="58" cy="26" rx="17" ry="9" fill="#f6b6c2"/>`;
 const st=`fill="none" stroke="${OUT}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"`;
 const eye=(x,kind)=>{if(kind=='arc')return `<path d="M${x-18} 2 Q${x} -22 ${x+18} 2" ${st}/>`;
  if(kind=='dot')return `<ellipse cx="${x}" cy="-6" rx="8" ry="11" fill="${OUT}"/>`;
  if(kind=='x')return `<path d="M${x-16} -18 L${x+12} -4 L${x-16} 10" ${st} ${x>0?`transform="translate(${2*x},0) scale(-1,1)"`:''}/>`;
  if(kind=='wide')return `<circle cx="${x}" cy="-8" r="15" fill="#fff" stroke="${OUT}" stroke-width="6"/><circle cx="${x}" cy="-8" r="6" fill="${OUT}"/>`;
  if(kind=='shut')return `<path d="M${x-16} -4 L${x+16} -4" ${st}/>`;return ''};
 const brow=(a)=>`<path d="M-52 ${-34-a} L-20 ${-34+a}" ${st}/><path d="M52 ${-34-a} L20 ${-34+a}" ${st}/>`;
 if(ex=='happy')s+=eye(-36,'arc')+eye(36,'arc')+P('M-44 34 Q0 30 44 34 Q40 86 0 88 Q-40 86 -44 34 Z','#4a1a16',8)+`<path d="M-20 76 Q0 58 20 76 Q0 86 -20 76" fill="#f47f8e"/>`;
 else if(ex=='calm')s+=eye(-36,'dot')+eye(36,'dot')+`<path d="M-16 40 Q0 50 16 40" ${st}/>`;
 else if(ex=='det')s+=eye(-36,'dot')+eye(36,'dot')+brow(9)+`<path d="M-14 44 L14 44" ${st}/>`;
 else if(ex=='sad')s+=eye(-36,'dot')+eye(36,'dot')+brow(-9)+`<path d="M-16 50 Q0 38 16 50" ${st}/>`;
 else if(ex=='strain')s+=eye(-36,'x')+eye(36,'x')+P('M-30 36 L30 36 L26 58 L-26 58 Z','#fff',7)+`<path d="M-10 36 L-10 58 M10 36 L10 58" ${st} stroke-width="5"/>`+`<path d="M78 -40 q10 16 0 24 q-10 -8 0 -24" fill="#8fd0ee" stroke="${OUT}" stroke-width="4"/>`;
 else if(ex=='shock')s+=eye(-36,'wide')+eye(36,'wide')+`<ellipse cx="0" cy="50" rx="11" ry="15" fill="#4a1a16" stroke="${OUT}" stroke-width="6"/>`;
 else if(ex=='pain')s+=eye(-36,'x')+eye(36,'x')+P('M-22 38 Q0 30 22 38 Q18 70 0 70 Q-18 70 -22 38 Z','#4a1a16',7);
 else if(ex=='sleep')s+=eye(-36,'shut')+eye(36,'shut')+`<path d="M-10 44 Q0 50 10 44" ${st}/>`;
 else if(ex=='smile')s+=eye(-36,'arc')+eye(36,'arc')+`<path d="M-22 38 Q0 58 22 38" ${st}/>`;
 return G(`scale(${k})`,s)}

// generic face head
function fhead(r,o){const k=r/50,st=`fill="none" stroke="${OUT}" stroke-width="6" stroke-linecap="round"`;let s='';const sk=o.skin||'#e9b990',h=o.hair||'#5a3a26',ex=o.ex||'neutral';
 if(o.style=='bun')s+=`<circle cx="0" cy="-58" r="20" fill="${h}" stroke="${OUT}" stroke-width="6"/>`;
 s+=`<circle r="50" fill="${sk}" stroke="${OUT}" stroke-width="7"/>`;
 if(o.style=='short'||o.style=='big')s+=P('M-50 -8 Q-56 -62 0 -60 Q56 -62 50 -8 Q30 -34 0 -30 Q-30 -34 -50 -8 Z',h,6);
 if(o.style=='bun')s+=P('M-50 -4 Q-52 -58 0 -56 Q52 -58 50 -4 Q24 -40 0 -36 Q-24 -40 -50 -4 Z',h,6);
 if(o.style=='hat')s+=P('M-64 -22 L64 -22 L60 -34 L40 -36 L34 -78 L-34 -78 L-40 -36 L-60 -34 Z',o.hat||'#2e2a33',6);
 if(o.style=='fur')s+=P('M-58 -14 Q-64 -70 0 -72 Q64 -70 58 -14 Q30 -30 0 -28 Q-30 -30 -58 -14 Z','#8b7355',6)+`<path d="M-50 -40 q10 -8 20 0 q10 -8 20 0 q10 -8 20 0 q10 -8 20 0" ${st} stroke-width="4"/>`;
 if(o.style=='kid')s+=P('M-50 -6 Q-50 -60 0 -58 Q50 -60 50 -6 Q20 -26 -10 -22 Q-30 -22 -50 -6 Z',h,6);
 if(o.style=='scarf')s+=P('M-54 6 Q-60 -64 0 -64 Q60 -64 54 6 Q40 -36 0 -38 Q-40 -36 -54 6 Z',o.hat||'#a2574a',6);
 if(o.beard)s+=P('M-40 14 Q-36 58 0 60 Q36 58 40 14 Q20 30 0 28 Q-20 30 -40 14 Z',h,6);
 const ey=ex=='laugh'||ex=='smile'?`<path d="M-28 -6 Q-18 -18 -8 -6 M8 -6 Q18 -18 28 -6" ${st}/>`:ex=='shock'?`<circle cx="-18" cy="-8" r="8" fill="#fff" stroke="${OUT}" stroke-width="4"/><circle cx="18" cy="-8" r="8" fill="#fff" stroke="${OUT}" stroke-width="4"/><circle cx="-18" cy="-8" r="3" fill="${OUT}"/><circle cx="18" cy="-8" r="3" fill="${OUT}"/>`:ex=='strain'?`<path d="M-28 -14 L-10 -6 L-28 2 M28 -14 L10 -6 L28 2" ${st}/>`:`<ellipse cx="-18" cy="-8" rx="5" ry="7" fill="${OUT}"/><ellipse cx="18" cy="-8" rx="5" ry="7" fill="${OUT}"/>`;
 s+=ey;
 if(ex=='angry'||ex=='stern'||ex=='smirk')s+=`<path d="M-30 -26 L-8 -18 M30 -26 L8 -18" ${st}/>`;
 if(ex=='sadf')s+=`<path d="M-30 -18 L-8 -26 M30 -18 L8 -26" ${st}/>`;
 const mo=ex=='laugh'?P('M-18 12 Q0 10 18 12 Q16 34 0 34 Q-16 34 -18 12 Z','#4a1a16',5):ex=='smile'?`<path d="M-14 16 Q0 28 14 16" ${st}/>`:ex=='smirk'?`<path d="M-12 20 Q4 26 16 12" ${st}/>`:ex=='shock'?`<ellipse cx="0" cy="22" rx="7" ry="10" fill="#4a1a16" stroke="${OUT}" stroke-width="4"/>`:ex=='strain'?P('M-16 14 L16 14 L14 28 L-14 28 Z','#fff',5):ex=='sadf'?`<path d="M-12 24 Q0 16 12 24" ${st}/>`:`<path d="M-11 20 L11 20" ${st}/>`;
 if(!o.beard||ex=='laugh'||ex=='shock')s+=mo;
 return G(`scale(${k})`,s)}

// ---------- human rig ----------
// o:{x,y,s,f, hip:[dx,dy], lean, bulk, fl:[x,y], fr:[x,y], hl:[x,y], hr:[x,y] (hand targets, local), head:{...}|'stormi', ex, top, legs, belt, skin, dress, coat, carry(svg in local), front(svg), headTilt, hr0 (head radius)}
function hum(o){const b=o.bulk||1,s=o.s||1,f=o.f||1,LL=80*(o.leg||1),AL=62*(o.arm||1),TH=(o.th||118),sw=40*b;
 const hip=[(o.hip?o.hip[0]:0),-(2*LL-6)+(o.hip?o.hip[1]:0)],ln=(o.lean||0)*Math.PI/180,R=(x,y)=>[hip[0]+x*Math.cos(ln)-y*Math.sin(ln),hip[1]+x*Math.sin(ln)+y*Math.cos(ln)];
 const fl=o.fl||[-30*b,0],fr=o.fr||[30*b,0],shl=R(-sw,-TH+10),shr=R(sw,-TH+10);
 const hl=o.hl||[shl[0]-14,shl[1]+AL*1.9],hr=o.hr||[shr[0]+14,shr[1]+AL*1.9];
 const skin=o.skin||'#f1c9a5',top=o.top||'#d2a23a',legs=o.legs||'#2f4266',lw=30*b,aw=22*b;
 const hr0=o.hr0||(o.head=='stormi'||!o.head?78:46);const hc=R(0,-TH-hr0*0.82);
 let s1='';
 const leg=(ft,side)=>{const p=ik(hip[0]+side*16*b,hip[1],ft[0],ft[1]-8,LL,LL,o.kf?-1:-side);return L(p,lw,legs)+`<ellipse cx="${f1(ft[0]+10)}" cy="${f1(ft[1]-6)}" rx="${24*b}" ry="10" fill="${o.shoe||'#8a5a3a'}" stroke="${OUT}" stroke-width="6"/>`};
 const arm=(sh,h,side)=>{const p=ik(sh[0],sh[1],h[0],h[1],AL,AL,(o.elb!=null?o.elb:1)*side*-1);return L(p,aw,o.sleeve||skin)+`<circle cx="${f1(p[2][0])}" cy="${f1(p[2][1])}" r="${13*b}" fill="${skin}" stroke="${OUT}" stroke-width="6"/>`};
 if(o.back)s1+=o.back;
 if(!o.dress){s1+=leg(fl,-1)+leg(fr,1);}
 // torso
 const A=R(-sw-6,-TH),B=R(sw+6,-TH),C=R(sw*0.92+4,o.dress?(2*LL-14):26),D=R(-sw*0.92-4,o.dress?(2*LL-14):26);
 if(o.dress)s1+=`<ellipse cx="${f1(fl[0]+8)}" cy="-6" rx="20" ry="9" fill="#5b4636" stroke="${OUT}" stroke-width="6"/><ellipse cx="${f1(fr[0]+8)}" cy="-6" rx="20" ry="9" fill="#5b4636" stroke="${OUT}" stroke-width="6"/>`;
 s1+=P(`M${f1(A[0])} ${f1(A[1])} Q${f1((A[0]+B[0])/2)} ${f1((A[1]+B[1])/2-14)} ${f1(B[0])} ${f1(B[1])} L${f1(C[0]+(o.dress?26:0))} ${f1(C[1])} L${f1(D[0]-(o.dress?26:0))} ${f1(D[1])} Z`,top,8);
 if(o.belt){const E=R(-sw-3,-22),F=R(sw+3,-22);s1+=`<path d="M${f1(E[0])} ${f1(E[1])} L${f1(F[0])} ${f1(F[1])}" stroke="${OUT}" stroke-width="24"/><path d="M${f1(E[0])} ${f1(E[1])} L${f1(F[0])} ${f1(F[1])}" stroke="${o.belt}" stroke-width="15"/>`}
 if(o.shawl){const E=R(-sw-12,-TH-4),F=R(sw+12,-TH-4),M=R(0,-TH+62);s1+=P(`M${f1(E[0])} ${f1(E[1])} L${f1(F[0])} ${f1(F[1])} L${f1(M[0])} ${f1(M[1])} Z`,o.shawl,7)}
 if(o.carry)s1+=o.carry(shl,shr,hc);
 const hd=(o.head=='stormi'||!o.head)?shead(hr0,o.ex||'calm'):fhead(hr0,Object.assign({ex:o.ex},o.head));
 const armsFirst=o.armsBehindHead;
 const arms=arm(shl,hl,-1)+arm(shr,hr,1);
 if(armsFirst)s1+=arms;
 s1+=G(`translate(${f1(hc[0])},${f1(hc[1])}) rotate(${(o.headTilt||0)+(o.lean||0)*0.6})`,hd);
 if(o.mid)s1+=o.mid(shl,shr,hc);
 if(!armsFirst)s1+=arms;
 if(o.front)s1+=o.front(shl,shr,hc,hl,hr);
 return G(`translate(${f1(o.x)},${f1(o.y)}) rotate(${o.rot||0}) scale(${f*s},${s})`,s1)}

// ---------- Pebble ----------
// o:{x,y,s,g(0..1 growth),f,ph (walk phase),legs:'stand'|'hang'|'lie',anchor:'feet'|'belly',headA,chew,rot,ex,tail}
function bull(o){const g=o.g==null?1:o.g,s=o.s||1,f=o.f||1,col=mix('#c08a5c','#8a4f2f',g),dk=mix('#a06f47','#6e3c22',g);
 const BH=lerp(105,165,g),LH=lerp(125,110,g),BLn=300,top=-(LH+BH),legw=lerp(24,34,g);let s1='';
 const ph=o.ph||0,mode=o.legs||'stand';
 const leg=(x,i,c)=>{let a=0,k=0;if(mode=='stand'){a=Math.sin(ph+i*Math.PI)*(o.walk?24:0);k=Math.max(0,Math.sin(ph+i*Math.PI+1))*(o.walk?22:0)}
  if(mode=='hang'){a=Math.sin((o.sw||0)+i)*6+(x>0?-8:8);k=10}
  const ar=a*Math.PI/180,kr=(a-k*(x>0?1:-1))*Math.PI/180,l1=LH*0.5,l2=LH*0.5;const y0=-LH-6;
  const kx=x+Math.sin(ar)*l1,ky=y0+Math.cos(ar)*l1,fx=kx+Math.sin(kr)*l2,fy=ky+Math.cos(kr)*l2;
  return L([[x,y0],[kx,ky],[fx,fy-8]],legw,c,8)+`<path d="M${f1(fx-legw*0.6)} ${f1(fy-12)} l${legw*1.2} 0 l-2 12 l${-legw*1.2+4} 0 Z" fill="#3a2a22" stroke="${OUT}" stroke-width="5"/>`};
 if(mode!='lie'){s1+=leg(-92,1,dk)+leg(98,0,dk)}
 // tail
 const tw=Math.sin((o.tail||0))*14;s1+=`<path d="M-150 ${top+34} Q${-190+tw} ${top+90} ${-176+tw*1.6} ${top+BH+10}" fill="none" stroke="${OUT}" stroke-width="15" stroke-linecap="round"/><path d="M-150 ${top+34} Q${-190+tw} ${top+90} ${-176+tw*1.6} ${top+BH+10}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round"/><ellipse cx="${f1(-176+tw*1.6)}" cy="${f1(top+BH+18)}" rx="10" ry="18" fill="#3a2a22" stroke="${OUT}" stroke-width="5"/>`;
 // body
 const hump=g*26;
 s1+=P(`M-150 ${top+30} Q-150 ${top} -100 ${top+4} Q0 ${top-6} 70 ${top-hump} Q140 ${top-hump-4} 160 ${top+30} Q172 ${top+BH*0.6} 140 ${top+BH} Q0 ${top+BH+16} -120 ${top+BH} Q-165 ${top+BH*0.7} -150 ${top+30} Z`,col,8);
 s1+=`<path d="M-120 ${top+BH-6} Q0 ${top+BH+8} 140 ${top+BH-6} Q60 ${top+BH-26} -40 ${top+BH-24} Q-100 ${top+BH-20} -120 ${top+BH-6}" fill="${dk}" opacity=".55"/>`;
 if(mode=='lie'){s1+=P(`M-110 ${top+BH-4} q-20 26 30 26 l50 0 q20 -10 -10 -24 Z`,dk,7)+P(`M60 ${top+BH-4} q-10 28 40 26 l40 0 q16 -12 -12 -24 Z`,dk,7)}
 else s1+=leg(-70,0,col)+leg(120,1,col);
 // head
 const hs=lerp(1.08,0.9,g),ha=(o.headA||0);let h='';
 const hl=g*46;if(g>0.25){h+=`<path d="M-8 -46 Q${-10-hl*0.4} ${-70-hl} ${24} ${-74-hl*1.1}" fill="none" stroke="${OUT}" stroke-width="${15+g*8}" stroke-linecap="round"/><path d="M-8 -46 Q${-10-hl*0.4} ${-70-hl} ${24} ${-74-hl*1.1}" fill="none" stroke="#e9dcc3" stroke-width="${7+g*8}" stroke-linecap="round"/>`}
 if(g>0.25)h+=`<path d="M-30 -44 Q${-44-hl*0.4} ${-66-hl} ${-14} ${-72-hl}" fill="none" stroke="${OUT}" stroke-width="${13+g*8}" stroke-linecap="round"/><path d="M-30 -44 Q${-44-hl*0.4} ${-66-hl} ${-14} ${-72-hl}" fill="none" stroke="#cdbfa6" stroke-width="${5+g*8}" stroke-linecap="round"/>`;h+=P('M-52 -40 q-34 -18 -40 8 q14 14 40 4 Z',dk,6);
 h+=P('M-50 -44 Q-10 -62 30 -44 Q66 -20 78 20 Q80 50 50 54 Q10 56 -6 36 Q-50 20 -50 -44 Z',col,8);
 h+=P(`M40 14 Q78 8 80 30 Q82 ${52+(o.chew||0)} 52 ${54+(o.chew||0)} Q30 54 28 34 Q28 18 40 14 Z`,'#ecd6bd',6)+`<ellipse cx="64" cy="26" rx="4" ry="5" fill="${OUT}"/>`;
 const ex=o.ex||'calm';h+=ex=='shut'?`<path d="M2 -12 q10 8 20 0" fill="none" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/>`:`<ellipse cx="12" cy="-12" rx="${ex=='wide'?10:7}" ry="${ex=='wide'?12:9}" fill="${OUT}"/><circle cx="14" cy="-15" r="2.6" fill="#fff"/>`;
 s1+=G(`translate(${150+g*8},${top+10+g*4}) rotate(${ha}) scale(${hs})`,h);
 const oy=o.anchor=='belly'?(LH+BH*0.15):(mode=='lie'?LH-16:0);
 return G(`translate(${f1(o.x)},${f1(o.y)}) rotate(${o.rot||0}) scale(${f*s},${s}) translate(0,${f1(oy)})`,s1)}

// story curve: day -> weight, scale, growth, hero bulk
function wt(d){const pts=[[1,85],[30,160],[100,335],[200,600],[365,1000],[400,1080],[730,1500],[900,1565],[1460,2000]];for(let i=1;i<pts.length;i++)if(d<=pts[i][0]){const a=pts[i-1],b=pts[i];return lerp(a[1],b[1],(d-a[0])/(b[0]-a[0]))}return 2000}
function bsc(d){return 0.36*Math.pow(wt(d)/85,1/2.45)}       // 85lb .36 -> 2000lb ~1.3
function bgr(d){return cl((wt(d)-85)/1500)}
function hbulk(d){return lerp(0.9,1.5,cl(d/1460))}

// ---------- boards / chalk ----------
function board(x,y,l1,l2,p,t=0,sc=1){if(p<=0)return'';const yy=y-(1-back(p))*-140,w=Math.max(l1.length*46,(l2||'').length*26,220)+70,h=l2?170:130,sw=Math.sin(t*2.2)*1.6*(1-cl(t/3)*0.5);
 let s=`<path d="M${-w/2+40} ${-h/2-60} L${-w/2+40} ${-h/2} M${w/2-40} ${-h/2-60} L${w/2-40} ${-h/2}" stroke="${OUT}" stroke-width="8"/>`;
 s+=`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="12" fill="#b9854f" stroke="${OUT}" stroke-width="9"/><path d="M${-w/2+14} ${-h/2+34} h${w-28} M${-w/2+14} ${h/2-30} h${w-28}" stroke="#96683a" stroke-width="5" stroke-linecap="round"/>`;
 s+=`<text x="0" y="${l2?6:30}" text-anchor="middle" font-family="Anton" font-size="${l2?76:84}" fill="${CREAM}" stroke="${OUT}" stroke-width="10" paint-order="stroke">${l1}</text>`;
 if(l2)s+=`<text x="0" y="62" text-anchor="middle" font-family="Anton" font-size="40" fill="#ffd66b" stroke="${OUT}" stroke-width="7" paint-order="stroke">${l2}</text>`;
 return G(`translate(${x},${f1(yy)}) rotate(${f1(sw)}) scale(${sc})`,s,cl(p*3))}
function ctext(x,y,txt,size,p,o={}){if(p<=0)return'';const n=Math.ceil(txt.length*cl(p*1.15));return `<text x="${x}" y="${y}" text-anchor="${o.anchor||'middle'}" font-family="${o.font||'Gochi Hand'}" font-size="${size}" fill="${o.fill||'#fff'}" stroke="${o.stroke||'rgba(20,16,30,.55)'}" stroke-width="${o.sw||8}" paint-order="stroke" ${o.rot?`transform="rotate(${o.rot} ${x} ${y})"`:''}>${txt.slice(0,n)}</text>`}
function cpath(d,p,o={}){if(p<=0)return'';return `<path d="${d}" pathLength="100" fill="none" stroke="${o.col||'#fff'}" stroke-width="${o.w||7}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="100" stroke-dashoffset="${f1(100*(1-cl(p)))}" opacity="${o.op||.95}"/>`}
function stone(x,y,s=1,rot=0){return G(`translate(${f1(x)},${f1(y)}) rotate(${rot}) scale(${s})`,P('M-110 0 Q-126 -96 -60 -128 Q0 -150 66 -126 Q124 -96 108 0 Z','#9a9aa0',8)+`<path d="M-70 -30 q30 -50 80 -60" fill="none" stroke="#c4c4c8" stroke-width="9" stroke-linecap="round"/><path d="M20 -20 q40 -6 60 -40" fill="none" stroke="#7c7c84" stroke-width="7" stroke-linecap="round"/>`)}
function burst(cx,cy,n,r1,r2,col,seed,wd=10){let s='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2+rnd(i+seed)*.2,q1=r1*(.8+rnd(i*3+seed)*.4),q2=r2*(.7+rnd(i*7+seed)*.6);s+=`<path d="M${f1(cx+Math.cos(a)*q1)} ${f1(cy+Math.sin(a)*q1)} L${f1(cx+Math.cos(a)*q2)} ${f1(cy+Math.sin(a)*q2)}" stroke="${col}" stroke-width="${wd}" stroke-linecap="round"/>`}return s}
