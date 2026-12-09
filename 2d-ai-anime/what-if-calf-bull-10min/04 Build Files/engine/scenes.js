// ---------- cast ----------
const HERO=o=>hum(Object.assign({head:'stormi',top:'#d2a23a',belt:'#8f2f2c',legs:'#2f4266',bulk:1},o));
const GARRICK=o=>hum(Object.assign({head:{style:'big',hair:'#b5472f',skin:'#e9b990'},top:'#7a8c5a',legs:'#4a3a30',belt:'#3a2a22',bulk:1.5,s:1.2,hr0:50,skin:'#e9b990'},o));
const NAN=o=>hum(Object.assign({head:{style:'bun',hair:'#dcd8d0',skin:'#e2b08a'},top:'#7d6a94',dress:true,shawl:'#b9854f',s:0.86,skin:'#e2b08a',sleeve:'#7d6a94'},o));
const LENDER=o=>hum(Object.assign({head:{style:'hat',skin:'#d9a47a',hair:'#3a3038',beard:true},top:'#33303c',dress:true,bulk:1.25,s:1.14,skin:'#d9a47a',sleeve:'#33303c'},o));
const TRADER=o=>hum(Object.assign({head:{style:'fur',skin:'#e9b990',hair:'#6b4a30',beard:true},top:'#8b7355',dress:true,bulk:1.35,s:1.1,skin:'#e9b990',sleeve:'#8b7355'},o));
const DAD=o=>hum(Object.assign({head:{style:'short',skin:'#e9b990',hair:'#4a3a30',beard:true},top:'#6f7d5a',legs:'#4a3a30',belt:'#3a2a22',bulk:1.15,s:1.08,skin:'#e9b990'},o));
const KID=(o,i=0)=>hum(Object.assign({head:{style:'kid',skin:['#e9b990','#d9a47a','#f1c9a5'][i%3],hair:['#5a3a26','#b5472f','#2e2a33'][i%3]},top:['#a2574a','#6f7d5a','#7d6a94'][i%3],legs:'#4a3a30',s:0.6,hr0:54},o));
// walk pose helper
function walk(ph,b=1,amp=44){const a=Math.sin(ph),c=Math.cos(ph);return {kf:1,fl:[-18*b+a*amp,-Math.max(0,c)*24],fr:[18*b-a*amp,-Math.max(0,-c)*24],hip:[0,Math.abs(a)*-6+6]}}
const PH=x=>x/176*Math.PI*2/2;
// hero carrying Pebble. mode:'arms'|'sh'. up:0..1 (0 ducked under, 1 standing) for 'sh'
function carry(o){const d=o.day,bs=bsc(d)*(o.bsk||1),g=bgr(d),b=o.bulk||hbulk(d),t=o.t||0,sh=(o.shake||0)*Math.sin(t*38)*3;
 const w=o.ph!=null?walk(o.ph,b,o.amp||40):{};const up=o.up==null?1:o.up;
 if(o.mode=='arms'){return HERO(Object.assign({x:o.x+sh,y:o.y,s:o.s,f:o.f,bulk:b,ex:o.ex||'strain',lean:-6,hl:[-6,-178+bs*30],hr:[70,-176+bs*30],elb:1,
   mid:(shl,shr,hc)=>bull({x:30,y:-196+bs*20,s:bs,g,anchor:'belly',legs:'hang',sw:t*5,tail:t*4,headA:-8+Math.sin(t*3)*4,ex:o.bex})},w,o.pose||{}))}
 const hipd=(1-up)*150,lean=(1-up)*14;
 return HERO(Object.assign({x:o.x+sh,y:o.y,s:o.s,f:o.f,bulk:b,ex:o.ex||'det',lean,hip:[w.hip?w.hip[0]:0,hipd+(w.hip?w.hip[1]:0)],armsBehindHead:false,
   fl:w.fl||[-44*b,0],fr:w.fr||[44*b,0],
   carry:(shl,shr,hc)=>bull({x:(shl[0]+shr[0])/2,y:Math.min(Math.min(shl[1],shr[1])-6,-(110+26)*bs+4),s:bs,g,anchor:'belly',legs:up<0.12?'stand':'hang',sw:t*4,tail:t*3,headA:Math.sin(t*2)*3,ex:o.bex,chew:o.chew?Math.abs(Math.sin(t*6))*5:0}),
   hl:null,hr:null,front:null},o.pose||{},{hl:undefined,hr:undefined},handsUp(bs,b,up,lean,hipd)))}
function handsUp(bs,b,up,lean,hipd){ // hands grip the hanging legs beside the shoulders
 const LL=80,TH=118,hy=-(2*LL-6)+hipd,ln=lean*Math.PI/180,sx=Math.max(62*b,82*bs),sy=-TH+10-18;const R=(x,y)=>[x*Math.cos(ln)-y*Math.sin(ln),hy+x*Math.sin(ln)+y*Math.cos(ln)];
 return {hl:R(-sx,sy),hr:R(sx,sy),elb:-1}}
// props
function trough(x,y,ice){return G(`translate(${x},${y})`,P('M-130 -70 L130 -70 L110 0 L-110 0 Z','#7a5a40',7)+`<path d="M-118 -62 L118 -62 L112 -44 L-112 -44 Z" fill="${ice?'#dff1fb':'#7fb6d6'}"/>`+(ice?`<path d="M-60 -60 l30 14 M10 -62 l-18 16 M60 -60 l14 14" stroke="#9cc4dc" stroke-width="4"/>`:''))}
function bowl(x,y,full){return G(`translate(${x},${y})`,P('M-46 -30 Q-40 0 0 0 Q40 0 46 -30 Z','#c9b28c',6)+(full?`<ellipse cx="0" cy="-30" rx="44" ry="10" fill="#e9d9a8" stroke="${OUT}" stroke-width="5"/>`:`<ellipse cx="0" cy="-30" rx="44" ry="8" fill="#8a7a5c" stroke="${OUT}" stroke-width="5"/>`))}
function paper(x,y,s,rot,tear){const half=(sx)=>P(`M0 -60 L${sx*56} -60 L${sx*56} 60 L0 60 ${tear?`L${sx*-6} 40 L${sx*5} 20 L${sx*-5} 0 L${sx*6} -24 L${sx*-4} -44`:''} Z`,'#f1e3c0',6)+`<path d="M${sx*10} -36 h${sx*36} M${sx*10} -16 h${sx*36} M${sx*10} 4 h${sx*30} M${sx*10} 24 h${sx*36}" stroke="#8a7a5c" stroke-width="4"/>`;
 const sp=tear||0;return G(`translate(${x},${y}) rotate(${rot||0}) scale(${s||1})`,G(`translate(${-sp*46},${sp*10}) rotate(${-sp*24})`,half(-1))+G(`translate(${sp*46},${sp*10}) rotate(${sp*24})`,half(1))+(sp?'':`<circle cx="36" cy="40" r="11" fill="#a2382f" stroke="${OUT}" stroke-width="4"/>`))}
function gate(x,y,open){return G(`translate(${x},${y})`,`<rect x="-14" y="-190" width="28" height="196" rx="5" fill="#6b5a50" stroke="${OUT}" stroke-width="6"/>`+G(`skewY(${-open*14}) scale(${1-open*0.55},1)`,P('M14 -170 H330 V-20 H14 Z','none',10)+`<path d="M14 -170 H330 M14 -95 H330 M14 -20 H330 M14 -170 L330 -20 M330 -170 V-20" stroke="${OUT}" stroke-width="20"/><path d="M14 -170 H330 M14 -95 H330 M14 -20 H330 M14 -170 L330 -20 M330 -170 V-20" stroke="#8a6a4a" stroke-width="11"/>`))}
function coins(x,y,p){let s=P('M-50 0 Q-70 -70 -20 -90 L20 -90 Q70 -70 50 0 Z','#8b7355',7)+`<path d="M-24 -90 q24 -30 48 0" fill="none" stroke="${OUT}" stroke-width="7"/>`;for(let i=0;i<9;i++){const q=cl(p*1.6-i*0.07);if(q<=0)continue;s+=`<ellipse cx="${f1(60+i*17+rnd(i)*10)}" cy="${f1(-8-rnd(i+3)*10-(1-eo(q))*60)}" rx="15" ry="8" fill="#e8e3d6" stroke="${OUT}" stroke-width="4"/>`}return G(`translate(${x},${y})`,s)}
