// Station 6 (light, five VO beats): the evidence trail as ONE graph that grows through the five steps, on one slowly swaying plane.
// 1 Trace the alert: Alert -> Payments API -> DB cluster.   2 Find the change: Config change #4471 lands on the cluster, source + time tags, 20 min timeline.
// 3 Measure the impact: Checkout, Refunds, 12 premium accounts (SLA at risk).   4 Check the policy (ground turns dark): the policy card docks, two
// conditions tick, a green tick stamps.   5 Flag the gap (ground back to light): Refunds gets an amber scan ring, the gap card opens, hand-off to a human.
// All edges are drawn in one svg that sits under every card, and run centre to centre, so lines are always behind cards and always touch them [L 1.3, 1.5].
const T = window.TOTAL, B = window.BEATS;
world('light', {drift: false});
const cam = $('#cam');
const plane = node('<div style="position:absolute;inset:0"></div>'); gsap.set(plane, {transformPerspective: 2400, transformOrigin: '960px 600px'});
tl.fromTo(plane, {rotationY: -5, rotationX: 5}, {rotationY: 4, rotationX: 2.5, duration: T + 1, ease: 'sine.inOut'}, 0);
const panel = node(`<div style="position:absolute;left:90px;top:200px;width:1740px;height:790px;border-radius:44px;background-color:rgba(255,255,255,.62);border:1.5px solid rgba(255,255,255,.95);box-shadow:0 40px 90px rgba(31,111,163,.16)"></div>`, plane);
tl.fromTo(panel, {opacity: 0, scale: .94}, {opacity: 1, scale: 1, duration: .8, ease: EZO}, .1);
const sv = svgLayer(plane);
// ---- header: step number + title, rolled at each step
const TIT = ['Trace the alert', 'Find the change', 'Measure the impact', 'Check the policy', 'Flag the gap'];
const hd = node(`<div style="position:absolute;left:110px;top:84px;display:flex;align-items:center;gap:24px"><div class="stepno" style="position:relative">${TIT.map((_, i) => `<span class="sn" style="position:absolute">${i + 1}</span>`).join('')}</div><div class="tt" style="position:relative;height:64px;width:900px">${TIT.map(t => `<div class="st" style="position:absolute;left:0;top:2px;font-size:48px;font-weight:700;white-space:nowrap;color:${NAVY}">${t}</div>`).join('')}</div></div>`);
const SN = [...hd.querySelectorAll('.sn')], ST = [...hd.querySelectorAll('.st')], disc = hd.querySelector('.stepno');
gsap.set([SN.slice(1), ST.slice(1)], {opacity: 0}); gsap.set(ST.slice(1), {y: 36});
tl.fromTo(hd, {opacity: 0, x: -40}, {opacity: 1, x: 0, duration: .5, ease: EZO}, .15);
const roll = (k, t) => { tl.to([SN[k - 1], ST[k - 1]], {opacity: 0, y: -36, duration: .3, ease: 'power2.in'}, t); tl.fromTo([SN[k], ST[k]], {opacity: 0, y: 36}, {opacity: 1, y: 0, duration: .4, ease: EZO, immediateRender: false}, t + .25);
  tl.fromTo(disc, {scale: 1}, {scale: 1.22, duration: .2, yoyo: true, repeat: 1, ease: 'power2.out', immediateRender: false}, t + .25); cue(t + .25, 'step', .8); cue(t + .3, 'tick2', .5); };
// ---- nodes
const AL = gnode(300, 600, 'warn', 'Alert', 'checkout slow · 02:04', {parent: plane, icol: ORANGE, style: `border-color:${ORANGE}`}),
  API = gnode(720, 600, 'api', 'Payments API', '', {parent: plane}), DB = gnode(1140, 600, 'db', 'DB cluster', 'pg-pay-03', {parent: plane}),
  CFG = gnode(1140, 340, 'gear', 'Config change #4471', '', {parent: plane}),
  CK = gnode(1570, 430, 'cart', 'Checkout', '', {parent: plane}), RF = gnode(1570, 600, 'refund', 'Refunds', '', {parent: plane}),
  PR = gnode(1560, 790, 'users', '<span class="n12">12</span> premium accounts', 'SLA at risk', {parent: plane, icol: ORANGE, style: `border-color:${ORANGE}`});
const ALL = [AL, API, DB, CFG, CK, RF, PR];
const E = {a: gedge(sv, 'M300,600 L720,600'), b: gedge(sv, 'M720,600 L1140,600'), c: gedge(sv, 'M1140,340 L1140,600'),
  d: gedge(sv, 'M1140,600 C1330,600 1340,430 1570,430'), e: gedge(sv, 'M1140,600 L1570,600'), f: gedge(sv, 'M1140,600 C1330,600 1330,790 1560,790', ORANGE)};
const lit = (n, t) => { tl.fromTo(n, {opacity: 0, scale: .8, y: 14}, {opacity: 1, scale: 1, y: 0, duration: .45, ease: 'back.out(1.7)'}, t); cue(t, 'pop', .6, (n.cx - 960) / 1400); };
// dimming fades a card's CONTENT, never the card: the card stays opaque so no edge ever shows through it [L 1.3]
const kids = n => [...(n.card || n.in.firstElementChild).children];
const dim = (ns, t, o = .36) => ns.forEach(n => tl.to(kids(n), {opacity: o, duration: .5, ease: 'sine.inOut'}, t));
const undim = (n, t, d = .3) => tl.to(kids(n), {opacity: 1, duration: d, ease: 'sine.out'}, t);
const pulse = (n, t, col = '67,164,220') => tl.fromTo(n.card, {boxShadow: `0 14px 34px rgba(10,38,71,.16), 0 0 0 0 rgba(${col},0)`}, {boxShadow: `0 14px 34px rgba(10,38,71,.16), 0 0 0 14px rgba(${col},.35)`, duration: .28, yoyo: true, repeat: 1, ease: 'power2.out', immediateRender: false}, t);
// ---- step 1
const t1 = atb(0, 'alert') - .3;
lit(AL, t1); shock(300, 600, t1 + .1, ORANGE, 230, plane); cue(t1 + .1, 'alarm', .2, -.5);
[API, DB].forEach((n, i) => { gsap.set(kids(n), {opacity: .3}); tl.fromTo(n, {opacity: 0}, {opacity: 1, duration: .5}, t1 + .5 + i * .15); });   // ghosts waiting to be traced
E.a.draw(atb(0, 'traces') - .1, .75); undim(API, atb(0, 'payment') - .05); pulse(API, atb(0, 'payment')); cue(atb(0, 'payment') - .05, 'tink', .6, -.2);
E.b.draw(atb(0, 'depends') - .1, .8); undim(DB, atb(0, 'database') - .05); pulse(DB, atb(0, 'database')); cue(atb(0, 'database') - .05, 'tink', .6, .1);
// ---- step 2
roll(1, B[1] + .05); dim([AL, API], B[1] + .3);
const t2 = atb(1, 'configuration') - .2;
tl.fromTo(CFG, {opacity: 0, y: -300, scale: 1.25}, {opacity: 1, y: 0, scale: 1, duration: .55, ease: 'power3.in'}, t2 - .5); shock(1140, 340, t2 + .05, BLUE, 220, plane); cue(t2 + .05, 'thump', .7, .1);
tl.fromTo(CFG, {scaleY: .86}, {scaleY: 1, duration: .35, ease: 'elastic.out(1.2,.5)', immediateRender: false}, t2 + .05);
E.c.draw(t2 + .2, .5); pulse(DB, t2 + .7); cue(t2 + .7, 'tink', .5, .1);
const tag = (x, txt, t, drop) => { const g = W_(`<div class="mono" style="position:relative;padding:8px 14px;border-radius:9px;background-color:${NAVY};color:#fff;font-size:19px;font-weight:600;white-space:nowrap"><span>${txt}</span></div>`, x, 321, {parent: plane}); gsap.set(g, {transformOrigin: '0 50%', transformPerspective: 900}); if (drop) { tl.fromTo(g, {opacity: 0, y: -150, scale: 1.5}, {opacity: 1, y: 0, scale: 1, duration: .32, ease: 'power3.in'}, t - .32); tl.fromTo(g.in, {scaleY: .7, y: 5}, {scaleY: 1, y: 0, duration: .6, ease: 'elastic.out(1.3,.4)', immediateRender: false}, t); shake(t, 9, .4); } else { tl.fromTo(g, {opacity: 0, rotationY: -80}, {opacity: 1, rotationY: 0, duration: .45, ease: 'back.out(1.6)'}, t); cue(t, 'click', .5, .3); } return g; };
const tg1 = tag(1330, '01:44 AM', atb(1, '44') - .1, true), tg2 = tag(1470, 'source: deploy-log', atb(1, 'source') - .15);
tl.fromTo([tg1.in.firstElementChild, tg2.in.firstElementChild], {boxShadow: '0 0 0 rgba(67,164,220,0)'}, {boxShadow: '0 0 26px rgba(67,164,220,.95)', duration: .3, yoyo: true, repeat: 1, stagger: .12, immediateRender: false}, atb(1, 'time') - .1);
// the 20 minute gap
const tlb = box(520, 850, 880, `<div style="position:relative;height:16px;margin:6px 6px 14px"><div style="position:absolute;left:0;right:0;top:6px;height:4px;border-radius:2px;background:rgba(67,164,220,.3)"></div><div class="fill" style="position:absolute;left:0;top:6px;height:4px;width:100%;border-radius:2px;background:linear-gradient(90deg,${BLUE},${ORANGE});transform-origin:0 50%"></div><div class="d0" style="position:absolute;left:-8px;top:0;width:16px;height:16px;border-radius:50%;background:${BLUE}"></div><div class="d1" style="position:absolute;left:-10px;top:-2px;width:20px;height:20px;border-radius:50%;background:${ORANGE};box-shadow:0 0 16px ${ORANGE}"></div></div>
  <div class="mono" style="display:flex;justify-content:space-between;font-size:18px;font-weight:600"><span>01:44 change</span><span class="p20" style="color:${ORANGE};font-size:22px">+20 min</span><span>02:04 slowdown</span></div>`, 'lt', 'padding:20px 30px 18px;border-radius:18px', {parent: plane});
const t20 = atb(1, '20') - .15;
rise(tlb, atb(1, 'am') - .1, .45, 30); gsap.set(tlb.querySelector('.fill'), {scaleX: 0}); gsap.set(tlb.querySelector('.p20'), {opacity: 0});
tl.to(tlb.querySelector('.fill'), {scaleX: 1, duration: 1.0, ease: 'power2.inOut'}, t20 - .7); tl.fromTo(tlb.querySelector('.d1'), {x: 0}, {x: 808, duration: 1.0, ease: 'power2.inOut'}, t20 - .7); cue(t20 - .7, 'whoosh_s', .35);
tl.fromTo(tlb.querySelector('.p20'), {opacity: 0, scale: 2.2}, {opacity: 1, scale: 1, duration: .3, ease: EZO}, t20 + .3); cue(t20 + .3, 'clack', .5);
tl.to(tlb.querySelector('.d1'), {scale: 1.3, duration: .7, ease: 'sine.inOut', repeat: 7, yoyo: true}, t20 + .4);
// ---- step 3
roll(2, B[2] + .05); fadeOut(tlb, B[2] - .1, .4, {y: 30}); dim([CFG, tg1, tg2], B[2] + .3);
const t3 = atb(2, 'cluster') - .1; [0, .25].forEach(d => shock(1140, 600, t3 + d, BLUE, 260, plane)); pulse(DB, t3); cue(t3, 'whomp', .5, .1);
E.d.draw(atb(2, 'checkout') - .45, .5); lit(CK, atb(2, 'checkout') - .1);
E.e.draw(atb(2, 'refunds') - .45, .5); lit(RF, atb(2, 'refunds') - .1);
const t12 = atb(2, '12') - .1; E.f.draw(t12 - .5, .55); lit(PR, t12 - .1);
const n12 = PR.querySelector('.n12'), sub = PR.querySelector('.sub'); count(n12, t12, 0, 12, .8, v => Math.round(v)); gsap.set(sub, {opacity: 0, color: ORANGE});
tl.to(sub, {opacity: 1, duration: .3}, atb(2, 'risk') - .35); pulse(PR, atb(2, 'risk') - .3, '236,100,8'); cue(atb(2, 'risk') - .3, 'alarm', .2, .5);
// ---- step 4: the ground turns dark, cards turn dark with it (never white on dark) [L 1.4]
roll(3, B[3] + .05);
const tDk = B[3] + .15, gd = groundTo('dark', tDk, 1.4, 940, 820);
const restyle = (dark, t) => { ALL.forEach(n => { tl.to(n.card, {backgroundColor: dark ? '#10335a' : '#ffffff', color: dark ? '#ffffff' : NAVY, duration: .7, ease: 'sine.inOut'}, t); });
  tl.to(panel, {backgroundColor: dark ? 'rgba(16,51,90,.5)' : 'rgba(255,255,255,.62)', borderColor: dark ? 'rgba(120,190,240,.45)' : 'rgba(255,255,255,.95)', duration: .9, ease: 'sine.inOut'}, t);
  tl.to(ST, {color: dark ? '#ffffff' : NAVY, duration: .6}, t); tl.to([tg1.in.firstElementChild, tg2.in.firstElementChild], {backgroundColor: dark ? '#1f5d90' : NAVY, duration: .6}, t); };
restyle(true, tDk + .25); dim([CK, RF, PR, CFG, tg1, tg2, AL, API], tDk + .2, .5);
const pol = box(540, 720, 760, `<div class="lab" style="display:flex;gap:10px;align-items:center;color:#7cc4ee">${icon('shield', 20, '#7cc4ee')} Policy · rollback-001</div>
  <div style="font-size:26px;font-weight:500;line-height:1.35;margin-top:12px">Auto-rollback allowed when the change is <b>under 1 hour old</b> and <b>premium SLAs are at risk</b>.</div>
  <div style="display:flex;gap:26px;margin-top:14px;font-size:21px;font-weight:600;color:${GREEN}"><span class="c1" style="display:flex;gap:8px;align-items:center">${checkSvg(22, GREEN)} change age 22 min</span><span class="c2" style="display:flex;gap:8px;align-items:center">${checkSvg(22, GREEN)} premium SLA at risk</span></div>`, 'dk', 'padding:24px 30px', {parent: plane});
const tP = atb(3, 'policy') - .55;
gsap.set(pol, {transformPerspective: 1600, transformOrigin: '50% 50%'});
tl.fromTo(pol, {opacity: 0, x: 620, rotationY: -75, scale: .8}, {opacity: 1, x: 0, rotationY: 0, scale: 1, duration: .8, ease: 'back.out(1.1)'}, tP); cue(tP, 'whoosh', .4, .5); cue(tP + .6, 'lock', .6);
const ep = gedge(sv, 'M1140,600 L1140,735', BLUE, 3.5); ep.draw(atb(3, 'lives') - .2, .45); pulse(DB, atb(3, 'graph') - .1); 
const c1 = pol.querySelector('.c1'), c2 = pol.querySelector('.c2'); gsap.set([c1, c2], {opacity: 0});
[[c1, atb(3, 'hour') - .2], [c2, atb(3, 'premium') - .1]].forEach(([c, t]) => { tl.to(c, {opacity: 1, duration: .25}, t); drawCheck(c, t + .05, .3); });
undim(CFG, atb(3, 'change') - .2); pulse(CFG, atb(3, 'change') - .1); undim(PR, atb(3, 'premium') - .2); pulse(PR, atb(3, 'premium') - .1, '236,100,8');
const tk = W_(`<div style="position:relative;width:84px;height:84px;border-radius:50%;background:${GREEN};display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 6px rgba(34,181,115,.25),0 0 44px rgba(34,181,115,.9)">${checkSvg(50)}</div>`, 1258, 678, {parent: plane, z: 9});
const tOk = atb(3, 'allows') - .1; slam(tk, tOk, .35); drawCheck(tk, tOk + .2, .3); cue(tOk + .25, 'chime', .6);
Object.values(E).forEach((e, i) => tl.to(e.p, {attr: {stroke: '#bff3da'}, duration: .25, yoyo: true, repeat: 1, ease: 'sine.inOut'}, tOk + .35 + i * .07));   // a soft wave over the path
tl.fromTo(tk.in, {scale: 1}, {scale: 1.08, duration: .6, ease: 'sine.inOut', repeat: 1, yoyo: true}, tOk + .7);
// ---- step 5: back to the light ground, opening from Refunds
roll(4, B[4] + .05);
const tLt = B[4] + .15; gd.close(tLt, 1.4, 1570, 600); restyle(false, tLt + .2);
fadeOut(pol, B[4], .45, {y: 40}); fadeOut(tk, B[4], .35, {scale: .6}); tl.to([ep.p, ep.glow], {opacity: 0, duration: .3}, B[4]);
dim([CFG, PR, DB], tLt + .2);
const tR = atb(4, 'doesnt') - .25;
undim(RF, tR, .25); [0, .09, .18, .27].forEach((d, i) => tl.to(kids(RF), {opacity: i % 2 ? 1 : .3, duration: .07}, tR + .3 + d)); undim(RF, tR + .7, .1);
tl.to(RF.card, {borderColor: '#f0a020', duration: .3}, tR + .3);
const ring = svgPath(sv, 'M1570,600 m-170,0 a170,74 0 1,0 340,0 a170,74 0 1,0 -340,0', '#f0a020', 3); ring.setAttribute('stroke-dasharray', '10 12');
tl.fromTo(ring, {opacity: 0}, {opacity: 1, duration: .4}, tR + .2); tl.fromTo(ring, {attr: {'stroke-dashoffset': 0}}, {attr: {'stroke-dashoffset': -440}, duration: T - tR + 1, ease: 'none'}, tR + .2); cue(tR + .2, 'whoosh_s', .4, .5);   // keeps scanning [L 1.6]
const gap = box(700, 720, 620, `<div class="lab" style="display:flex;gap:10px;align-items:center;color:#d98200">${icon('flag', 20, '#d98200')} Evidence gap</div>
  <div style="font-size:27px;font-weight:500;line-height:1.35;margin-top:10px">No evidence on whether the change touched the refunds schema.</div>
  <div class="hc" style="display:flex;gap:10px;align-items:center;margin-top:12px;font-size:24px;font-weight:700;color:#d98200">${icon('user', 24, '#d98200')} Human check recommended</div>`, 'lt', 'padding:22px 28px;border-color:#f0a020;box-shadow:0 24px 60px rgba(10,38,71,.18),0 0 0 6px rgba(240,160,32,.14)', {parent: plane, z: 8});
const eg = gedge(sv, 'M1570,600 C1500,690 1400,700 1320,770', '#f0a020', 3, {dash: '4 9'});
const tGp = atb(4, 'found') - .25; gsap.set(gap, {transformOrigin: '100% 0%'});
tl.fromTo(gap, {opacity: 0, scale: .45}, {opacity: 1, scale: 1, duration: 1.3, ease: 'power2.out'}, tGp + .1); eg.draw(tGp, .9); cue(tGp, 'pop', .6, .4);
const hc = gap.querySelector('.hc'); gsap.set(hc, {opacity: 0});
const tH = atb(4, 'human') - .45;
tl.to(hc, {opacity: 1, duration: .3}, tH + .3);
const hum = W_(`<div style="position:relative;width:120px;height:120px;border-radius:50%;background:#fff;border:3px solid ${BLUE};display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 10px rgba(67,164,220,.16),0 18px 40px rgba(10,38,71,.22)">${icon('user', 62, NAVY, 1.8)}</div>`, 430, 760, {parent: plane, z: 8});
const eh = gedge(sv, 'M700,820 L490,820', BLUE, 3.5, {dash: '2 10'});
slideIn(hum, tH + .15, -1, 1.15, 300); eh.draw(tH + .8, .6);
tl.fromTo(hum.in, {scale: 1}, {scale: 1.07, duration: .6, ease: 'sine.inOut', repeat: 3, yoyo: true}, tH + .7); cue(tH + .65, 'chime1', .5, -.4);
// light keeps travelling along every edge once it is drawn, to the end of the station
[['a', atb(0, 'payment') + .3], ['b', atb(0, 'database') + .3], ['c', t2 + .9], ['d', atb(2, 'checkout') + .4], ['e', atb(2, 'refunds') + .4], ['f', t12 + .5]].forEach(([k, t], i) => E[k].flow(t, T + .6, 2.3 + i * .21, k === 'f' ? '#ffd9bd' : '#ffffff'));
// ---- v2 camera (Pushpam 30 Nov): the whole slate first, then in on each new card, along each line to the next card, slow pull backs
{ const pA = atb(0, 'payment') + .3, dA = atb(0, 'database') + .4, ck = atb(2, 'checkout'), rf = atb(2, 'refunds'), rk = atb(2, 'risk');
  shake(t2 + .05, 13);
  // v3 (v2 review): glide right along the trail without stopping; after the config drop ONE direct slow zoom out; slow zoom to the DB cluster and
  // lower zoom along the three branches; step 5 opens on the full slate so the title reads, then a slow push to Refunds; nothing parks.
  camPath([[0, 960, 540, 1], [t1 - .55, 960, 540, 1.01], [t1 + 1.1, 330, 600, 1.72], [pA, 720, 600, 1.8], [dA, 1130, 590, 1.86],
    [B[1] + .3, 1135, 560, 1.8], [t2 - .5, 1140, 410, 1.8], [t2 + .9, 1150, 520, 1.72], [t20 + .6, 960, 550, 1],
    [B[2] - .3, 1060, 520, 1.08], [t3 + .9, 1150, 600, 1.5], [ck + .6, 1450, 490, 1.5], [rf + .5, 1480, 580, 1.5], [t12 + .7, 1470, 730, 1.5], [rk + 1.2, 1340, 610, 1.25],
    [B[3] + .1, 1335, 612, 1.27], [tP + .9, 960, 540, 1], [B[4] - .4, 1000, 600, 1.08],
    [B[4] + .9, 960, 540, 1], [tR - .5, 965, 542, 1.02], [tR + 1.3, 1540, 600, 1.6], [tGp + 1.0, 1300, 690, 1.36], [tH - .5, 1290, 695, 1.38], [tH + 1.2, 960, 540, 1], [T, 960, 540, 1.02]]); }
closeMove('pull');
finish();
