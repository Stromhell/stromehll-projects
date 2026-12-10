// Key-art layer: replaces rig story shots with painted anime stills + camera, weather and impact effects.
const AF={a_breath:[.3,.4],a_village_watch:[.75,.4],a_children:[.65,.45],a_father:[.3,.5],a_garrick_fence:[.45,.5],a_trader:[.6,.5],a_nan_floor:[.7,.55],a_gate:[.55,.5],a_garrick_night:[.45,.45],a_garrick_push:[.4,.6],a_900:[.5,.4],a_beyond:[.62,.65],a_year4:[.82,.5],a_hands:[.5,.6],a_sleep4:[.5,.55],a_walk4:[.78,.5],a_fest2:[.5,.6],a_paper:[.45,.45],a_hero_stone:[.55,.5],a_onearm:[.45,.45],a_whistle:[.55,.45],a_carry_final:[.42,.45],a_gym:[.4,.6],a_old:[.5,.6],a_reason:[.5,.42],k002:[.6,.4],a_vase:[.83,.5],a_days:[.48,.6],a_fall0:[.5,.6],a_garrick_lift:[.47,.38],a_stone_still:[.5,.55],a_lender:[.48,.42],a_silver:[.5,.6],a_pat:[.42,.5],a_alone:[.48,.6],a_calfborn:[.6,.7],a_nan_door:[.48,.5],a_nan_close:[.5,.42],a_day2:[.42,.45],a_shake:[.45,.5],a_day10:[.45,.5],a_day30:[.48,.45],a_day100:[.45,.5],a_stone_pass:[.5,.6],a_sleep:[.4,.45],a_eat:[.45,.45],a_shirt:[.5,.4],a_knee_fore:[.55,.45],a_pebble_night:[.52,.55],a_winter:[.55,.5],a_duck:[.52,.4],a_looks:[.45,.45],a_wrap:[.48,.45],a_bed:[.45,.5],a_window:[.45,.5],a_limp:[.45,.5],a_year1:[.4,.55]};
const AFX={a_father:'snow',a_nan_floor:'snow',a_choice:'snow',a_bull_gate:'dust',a_carry_final:'dust',a_garrick2:'dust',a_900:'dust',a_reason:'dust',a_sleep4:'dust',a_fall0:'rain',a_rain:'rain',a_slip:'rain',a_down:'rain',a_looks:'rain',a_winter:'snow',a_snow_carry:'snow',a_trader:'snow',a_silverbag:'snow',a_gate:'snow',
 a_calfborn:'dust',test_barn_v1:'dust',a_nan_door:'dust',a_nan_close:'dust',a_muscle:'dust',a_cant:'dust',a_nan_says:'dust',a_pebble_night:'dust',a_sleep:'dust',a_wrap:'dust',a_eat:'dust'};
const AM={'02_2':'a_vase','02_4':'a_days','02_5':'a_days','03_1':'a_fall0','04_1':'a_weak','04_2':'a_weak','04_3':'a_fest_wide','05_1':'a_fest_wide','05_2':'a_stone','05_3':'a_stone','05_4':'a_stone','06_1':'a_garrick_lift',
 '07_1':'k002','07_2':'a_strain_close','07_3':'a_stone_still','07_4':'k002','08_1':'a_laugh','08_2':'a_lender','08_3':'a_lender','08_4':'a_lender','09_1':'a_lender_talk','09_2':'a_silver','09_3':'a_stone','09_4':'a_lender_talk',
 '10_1':'a_pat','10_2':'a_pat','11_1':'a_alone','11_2':'a_alone','12_2':'a_calfborn','12_3':'a_calfborn','13_1':'a_nan_door','13_2':'a_nan_door','13_3':'a_nan_close','13_4':'a_nan_close','13_5':'a_nan_close','13_6':'a_nan_close','14_1':'test_barn_v1',
 '15_1':'a_day2','15_2':'a_day2','15_3':'a_shake','15_4':'a_shake','16_1':'a_day10','16_2':'a_day10','16_3':'a_day10','16_4':'a_trough','16_5':'a_trough','16_6':'a_trough','17_1':'a_except','17_2':'a_except','17_3':'a_day30','17_5':'a_day30','18_1':'a_day30',
 '19_2':'a_day100','19_3':'a_danger','20_1':'a_day100','20_2':'a_day100','20_3':'a_stone_pass','20_4':'a_stone_pass','21_1':'a_muscle','21_3':'a_sleep','22_1':'a_eat','22_2':'a_shirt','23_1':'a_knee_fore','24_2':'a_pebble_night','24_3':'a_pebble_night',
 '25_1':'a_winter','25_2':'a_winter','25_3':'a_snow_carry','26_1':'a_day200','26_2':'a_day200','26_3':'a_day200','26_4':'a_duck','27_1':'a_rain','27_2':'a_rain','27_3':'a_rain','27_4':'a_slip','28_1':'a_slip','28_2':'a_down','28_3':'a_down','29_1':'a_looks',
 '30_1':'a_looks','30_2':'a_wrap','30_3':'a_wrap','31_1':'a_bed','31_3':'a_bed','31_4':'a_bed','31_5':'a_window','31_6':'a_window','31_7':'a_window','32_1':'a_limp','32_2':'a_cant','32_3':'a_cant','32_4':'a_cant','33_1':'a_cant',
 '34_1':'a_nan_says','34_2':'a_nan_says','34_3':'a_nan_says','35_1':'a_onestep','35_2':'a_onestep','35_3':'a_back','36_1':'a_back','37_1':'a_year1','37_2':'a_year1','37_3':'a_year1','38_2':'a_1000','38_4':'a_1000','38_5':'a_1000',
 '41_1':'a_breath','42_2':'a_year1','42_3':'a_1000','43_1':'a_day400','44_1':'a_day400','45_1':'a_village_watch','45_2':'a_village_watch','45_3':'a_children','45_4':'a_garrick_fence',
 '46_1':'a_trader','46_2':'a_trader','46_3':'a_silverbag','46_4':'a_silverbag','46_5':'a_silverbag','47_1':'a_father','47_2':'a_nan_floor','48_1':'a_choice','48_2':'a_choice','49_1':'a_gate',
 '50_1':'a_garrick_night','50_2':'a_garrick_push','50_3':'a_garrick_push','50_4':'a_garrick_push','51_1':'a_year2','51_2':'a_year2','51_3':'a_year2','51_4':'a_year2','51_5':'a_gentle','51_6':'a_gentle','52_1':'a_gentle','52_2':'a_gentle',
 '52_3':'a_still','52_4':'a_still','52_5':'a_still','53_1':'a_900','53_2':'a_900','53_3':'a_900','55_1':'a_beyond','55_4':'a_beyond','56_1':'a_beyond','56_2':'a_field_only','56_3':'a_field_only',
 '57_1':'a_year4','57_2':'a_year4','57_3':'a_year4','57_4':'a_hands','59_1':'a_eat4','59_2':'a_sleep4','59_3':'a_walk4','60_1':'a_walk4','60_2':'a_walk4','61_1':'a_fest2','61_2':'a_fest2','61_3':'a_paper',
 '62_1':'a_garrick2','62_2':'a_stone','62_3':'a_garrick2','62_4':'a_garrick2','63_1':'a_hero_stone','63_2':'a_hero_stone','63_3':'a_hero_stone','63_4':'k002','64_1':'a_onearm','65_1':'a_silence','66_1':'a_whistle','66_2':'a_bull_gate',
 '68_1':'a_carry_final','68_2':'a_silence','68_3':'a_carry_final','69_1':'a_tear','70_1':'a_garrick_respect','70_3':'a_garrick_respect','71_1':'a_vase','71_2':'a_milo','71_3':'a_milo','71_4':'a_milo','72_1':'a_vase','72_2':'a_vase','72_3':'a_vase',
 '73_1':'a_milo','73_2':'a_gym','73_3':'a_gym','73_4':'a_back','73_8':'a_back','74_1':'a_milo','74_2':'a_old','74_3':'a_old','75_1':'a_reason','75_2':'a_reason'};
const AOV={'02_2':()=>CAP('ANCIENT GREECE, 500s BC'),'05_4':()=>B('300 LB','RIVER GRANITE','tr'),'07_4':()=>CAP('NOT ONE INCH'),'08_4':()=>CAP('DEBT: THE FAMILY FIELD'),'09_4':()=>B('4 HARVESTS','TO PAY','tr'),'10_2':()=>CAP('“GO HOME, LITTLE CLOUD.”'),
 '11_2':()=>B('4 YEARS','NO MONEY','tr'),'13_6':()=>CAP('NEVER MISS A DAY'),'14_1':()=>CAP('PEBBLE'),'15_1':()=>B('DAY 2','87 LB','tl'),'16_1':()=>B('DAY 10','107 LB','tl'),'17_3':()=>B('DAY 30','160 LB','tl'),'20_1':()=>B('DAY 100','335 LB','tl'),
 '25_1':()=>B('WINTER','DAY 150','tl'),'26_1':()=>B('DAY 200','600 LB','tl'),'27_1':()=>B('DAY 212','RAIN','tl'),'30_3':()=>CAP('“REST.”'),'31_6':()=>CAP('+7.5 LB'),'32_1':()=>B('DAY 216','4 DAYS LOST','tl'),'34_3':()=>CAP('CARRY HIM TODAY'),
 '35_3':()=>CAP('3 WEEKS LATER'),'37_1':()=>B('YEAR 1','DONE','tl'),'38_2':()=>B('DAY 365','1,000 LB','tl'),'38_5':()=>CAP('EVERY MORNING'),'42_2':()=>CAP('A LITTLE SHORTER BY EVENING'),'43_1':()=>B('DAY 400','1,080 LB','tl'),'44_1':()=>CAP('BEFORE BREAKFAST'),
 '46_1':()=>B('SECOND','WINTER','tl'),'48_2':()=>CAP('THE WEAKEST KID. AGAIN.'),'50_4':()=>CAP('*chew*'),'51_1':()=>B('YEAR 2','1,500 LB','tl'),'53_1':()=>B('DAY 900','1,565 LB','tl'),'55_1':()=>B('DAY 901','HEAVIER','tl'),'56_2':()=>CAP('FROM HERE: PAST THE SCIENCE'),
 '57_1':()=>B('YEAR 4','2,000 LB','tl'),'61_1':()=>B('THE HARVEST GAMES','4 YEARS LATER','tc'),'62_3':()=>B('300 LB','THE STONE','tr'),'66_2':()=>B('2,000 LB','PEBBLE','tr'),'71_2':()=>B('MILO OF CROTON','A REAL WRESTLER','bc'),'71_3':()=>CAP('6 OLYMPIC TITLES'),
 '72_2':()=>CAP('ALMOST CERTAINLY NOT'),'73_2':()=>CAP('PROGRESSIVE OVERLOAD','t'),'73_8':()=>CAP('IF YOU GIVE THEM TIME')};
const ASH={'03_1':16,'06_1':8,'07_2':14,'15_3':7,'15_4':7,'16_3':6,'26_4':9,'28_1':16,'28_3':30,'32_3':8,'49_1':10,'50_3':7,'62_3':8,'64_1':16,'66_2':12,'69_1':8,'53_2':8};
const AFL={'07_2':1,'28_1':1,'28_3':1,'64_1':1,'02_5':1};
const ATINT={'63_4':'#5b3d8a'};
const AWALK={};'a_days a_day2 a_day10 a_day30 a_day100 a_stone_pass a_snow_carry a_day200 a_rain a_onestep a_back a_1000 a_day400 a_village_watch a_children a_900 a_beyond a_walk4 a_limp a_milo a_bull_gate a_garrick_fence a_year1 k002'.split(' ').forEach(n=>AWALK[n]=1);
const ANOLEG={a_bull_gate:1,a_beyond:1,k002:1,a_village_watch:1,a_children:1,a_garrick_fence:1,a_walk4:1,a_year1:1};
const ASTRAIN={};'a_strain_close a_garrick_lift a_garrick2 a_garrick_push a_breath a_carry_final a_shake a_cant a_slip a_muscle a_knee_fore'.split(' ').forEach(n=>ASTRAIN[n]=1);
const AFLICK={a_eat4:.09,a_wrap:.09,a_bed:.05,a_nan_says:.05,a_sleep4:.07,a_sleep:.06,a_eat:.08,a_shirt:.05,a_pebble_night:.05};
const ANORAY={};'a_pebble_night a_garrick_night a_garrick_push a_beyond a_gym a_hands a_window a_nan_floor a_silverbag a_trader a_father a_choice a_gate'.split(' ').forEach(n=>ANORAY[n]=1);
const HAVE=new Set(window.ART_HAVE||[]);
function artRect(a,p,lt){ // returns crop rect in source units (1344x756) for this moment
 const f=AF[a.img]||[.5,.44];const v=a.v%4;let z0,z1,dx0=0,dx1=0;
 if(v==0){z0=1.0;z1=1.09}else if(v==1){z0=1.42;z1=1.55}else if(v==2){z0=1.22;z1=1.22;dx0=-.07;dx1=.07}else{z0=1.75;z1=1.62}
 const e=p,z=lerp(z0,z1,e)+(FMT=='v'?0.0:0),dx=lerp(dx0,dx1,e);
 const ar=FMT=='h'?16/9:1;const h=756/z,w=Math.min(1344,h*ar);
 let cx=(f[0]+dx)*1344,cy=f[1]*756;if(v==0&&FMT=='h'){cx=672+(f[0]-.5)*1344*(1-1/z)*1;cy=378}
 if(FMT=='v'&&(v==0||v==2)){cx=(f[0]+lerp(-.1,.1,e))*1344}
 cx=cl(cx,w/2,1344-w/2);cy=cl(cy,h/2,756-h/2);return [cx-w/2,cy-h/2,w,h]}
function fxLayer(kind,t,x0,y0,w,h){let s='';
 if(kind=='rain'){for(let i=0;i<70;i++){const sp=1500+rnd(i)*700,x=x0+((rnd(i+50)*w*1.3+t*(-260))%(w*1.3)+w*1.3)%(w*1.3)-w*.15,y=y0+((rnd(i+90)*h+t*sp)%h);s+=`<path d="M${f1(x)} ${f1(y)} l-14 62" stroke="#dfe9f5" stroke-width="2.4" opacity="${f1(.25+rnd(i+7)*.3)}"/>`}
  s+=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#1c2a44" opacity=".12"/>`}
 if(kind=='snow'){for(let i=0;i<90;i++){const sp=90+rnd(i)*120,x=x0+((rnd(i+50)*w+Math.sin(t*1.2+i)*30+t*(-30))%w+w)%w,y=y0+((rnd(i+90)*h+t*sp)%h),r=2+rnd(i+3)*4.5;s+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="#fff" opacity="${f1(.45+rnd(i+7)*.45)}"/>`}}
 if(kind=='dust'){for(let i=0;i<26;i++){const x=x0+((rnd(i+50)*w+Math.sin(t*.5+i)*40+t*14)%w+w)%w,y=y0+(((rnd(i+90)*h-t*(10+rnd(i)*16))%h)+h)%h,r=1.6+rnd(i+3)*2.8;s+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="#ffe9b0" opacity="${f1((.18+rnd(i+7)*.3)*(0.6+0.4*Math.sin(t*2+i)))}"/>`}
  s+=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="#ffb347" opacity="${f1(.03+.025*Math.sin(t*7)*Math.sin(t*2.3))}"/>`}
 return s}
function artFrame(sh,lt){const a=sh.art,p=cl(lt/sh.dur),e=eo?p:p;let [sx,sy,sw,shh]=artRect(a,p,lt);{const kz=(a.v%2==1)?0.10*Math.pow(Math.max(0,1-lt/0.28),2):0;if(kz>0){sx-=sw*kz/2;sy-=shh*kz/2;sw*=1+kz;shh*=1+kz;if(sx<0)sx=0;if(sy<0)sy=0;if(sx+sw>1344)sw=1344-sx;if(sy+shh>756)shh=756-sy}}
 let k=0;if(a.shake){k=a.shake*Math.max(0,1-lt/0.7);sx+=(rnd(Math.floor(lt*25))-.5)*k*.6;sy+=(rnd(Math.floor(lt*25)+9)-.5)*k*.6}
 // gentle handheld drift
 sx+=Math.sin(lt*0.9+a.v)*1.2;sy+=Math.cos(lt*0.7+a.v)*0.9;
 const href=`art/${a.img}.jpg`;let s='',X,Y,W,H;
 if(FMT=='h'){X=0;Y=420;W=1920;H=1080}else{X=420;Y=420;W=1080;H=1080}
 const sc=W/sw;
 if(FMT=='v'){s+=`<image href="art/${a.img}_b.jpg" x="${420-520}" y="0" width="${1920*16/9*0.62}" height="1920" preserveAspectRatio="xMidYMid slice" transform="translate(${-((AF[a.img]||[.5])[0]-.5)*600},0)"/><rect x="420" y="0" width="1080" height="1920" fill="#0d0a12" opacity=".35"/>`}
 let au=null;if(window.ANIM&&window.ART_META&&ART_META[a.img]&&!window.NOANIM){const fxk=AFX[a.img];au=ANIM.draw(a.img,W,H,{rect:[sx,sy,sw,shh],t:sh.t0+lt,lt,dur:sh.dur,v:a.v,walk:AWALK[a.img]||0,legs:!ANOLEG[a.img],strain:(ASTRAIN[a.img]||a.shake)?1:0,flick:AFLICK[a.img]||0,ray:(fxk=='rain'||fxk=='snow'||ANORAY[a.img])?0:(AFLICK[a.img]?.05:.16),wind:fxk=='rain'?2.2:1})}
 if(au)s+=`<image href="${au}" x="${X}" y="${Y}" width="${W}" height="${H}"/>`;else s+=`<svg x="${X}" y="${Y}" width="${W}" height="${H}" viewBox="${f1(sx*2)} ${f1(sy*2)} ${f1(sw*2)} ${f1(shh*2)}" preserveAspectRatio="xMidYMid slice"><image href="${href}" x="0" y="0" width="2688" height="1512"/></svg>`;
 if(ATINT[sh.key])s+=`<rect x="${X}" y="${Y}" width="${W}" height="${H}" fill="${ATINT[sh.key]}" opacity=".45" style="mix-blend-mode:multiply"/><rect x="${X}" y="${Y}" width="${W}" height="${H}" fill="#fff" opacity=".08"/>`;
 const fx=AFX[a.img];if(fx)s+=`<svg x="${X}" y="${Y}" width="${W}" height="${H}" viewBox="${X} ${Y} ${W} ${H}">`+fxLayer(fx,sh.t0+lt,X,Y,W,H)+`</svg>`;
 if(FMT=='v')s+=`<rect x="${X}" y="${Y-5}" width="${W}" height="5" fill="#f3e6c8"/><rect x="${X}" y="${Y+H}" width="${W}" height="5" fill="#f3e6c8"/>`;
 else s+=`<rect x="0" y="420" width="1920" height="1080" fill="url(#vg)"/>`;
 if(sh.ov)s+=sh.capov?G(FMT=='h'?'translate(0,52)':'translate(0,78)',sh.ov(p,lt,sh)):sh.ov(p,lt,sh);
 if(a.flash){const f=Math.max(0,1-lt/0.22);if(f>0)s+=`<rect x="${FMT=='h'?0:420}" y="${FMT=='h'?420:0}" width="${FMT=='h'?1920:1080}" height="${FMT=='h'?1080:1920}" fill="#fff" opacity="${f1(f)}"/>`}
 if(sh.fadeIn){const f=1-cl(lt/sh.fadeIn);if(f>0)s+=`<rect x="0" y="0" width="1920" height="1920" fill="#000" opacity="${f.toFixed(2)}"/>`}
 return vignette()+s}
function applyArt(SH){const use={},out=[],miss=new Set();
 for(const sh of SH){const img=AM[sh.key];if(!img||!HAVE.has(img)){if(img)miss.add(img);out.push(sh);continue}
  const n=sh.dur>2.7?2:1;for(let j=0;j<n;j++){const u=use[img]=(use[img]||0)+1;const d=sh.dur/n;
   out.push({key:sh.key,t0:sh.t0+j*d,dur:d,art:{img,v:u-1,shake:j==0?ASH[sh.key]:0,flash:j==0&&AFL[sh.key]},ov:AOV[sh.key]?((f=>(p,lt,s)=>f(p,lt+j*d,s))(AOV[sh.key]())):null,fadeIn:j==0?sh.fadeIn:0,capov:AOV[sh.key]&&AOV[sh.key].toString().includes('CAP(')})}}
 window.ART_MISS=[...miss];return out}
