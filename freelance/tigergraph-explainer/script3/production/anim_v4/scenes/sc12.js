// Station 12 (light, then dark; two VO beats). Beat 1: the five-item readiness checklist builds, each box ticks blue as it arrives.
// Beat 2: the ground turns dark and the card with it; "can't tick all five" empties the boxes and a "not ready" tag lands;
// "TigerGraph is built to tick them all": the card moves left, the logo builds on the right and the five ticks turn green in a cascade.
const T = window.TOTAL, B2 = window.BEATS[1];
world('light');
const ITEMS = ['Shows the path', 'Current context', 'Policies built in', 'Knows when to hand off', 'Replayable'];
const card = W_(`<div class="cd" style="position:relative;width:820px;padding:40px 50px 44px;border-radius:28px;background-color:#ffffff;color:${NAVY};border:1.5px solid rgba(67,164,220,.4);box-shadow:0 30px 80px rgba(10,38,71,.22)">
  <div class="lab hdl" style="position:relative;height:22px;font-size:18px"><span class="h1" style="position:absolute;left:0;white-space:nowrap">Readiness checklist</span><span class="h2" style="position:absolute;left:0;white-space:nowrap">Ready for production?</span></div>
  ${ITEMS.map((t, i) => `<div class="it" style="display:flex;align-items:center;gap:22px;margin-top:${i ? 20 : 26}px"><div class="bx" style="width:54px;height:54px;border-radius:14px;flex:none;display:flex;align-items:center;justify-content:center;background-color:rgba(67,164,220,.12);border:2.5px solid ${BLUE}">${checkSvg(34)}</div><span class="mono" style="font-size:20px;color:${BLUE};font-weight:600">0${i + 1}</span><span style="font-size:42px;font-weight:700;white-space:nowrap">${t}</span></div>`).join('')}</div>`, 550, 190, {z: 5});
const cd = card.querySelector('.cd'), its = [...card.querySelectorAll('.it')], bxs = [...card.querySelectorAll('.bx')], cks = bxs.map(b => b.querySelector('.ck'));
const cH = card.offsetHeight; card.style.top = (540 - cH / 2) + 'px';   // v2: the checklist sits on the frame's centre line, the same line as the logo
gsap.set(card.querySelector('.h2'), {opacity: 0}); gsap.set(card, {transformPerspective: 1800, transformOrigin: '50% 50%'});
tl.fromTo(card, {opacity: 0, rotationY: 38, rotationX: 8, scale: .86}, {opacity: 1, rotationY: 0, rotationX: 0, scale: 1, duration: .8, ease: EZO}, .15); cue(.15, 'whoosh', .4);
const t0 = at('trust') - .25, step = (at('checklist') + .1 - t0) / 5;
its.forEach((r, i) => { const t = t0 + i * step; tl.fromTo(r, {opacity: 0, x: 90}, {opacity: 1, x: 0, duration: .45, ease: EZO}, t);
  tl.to(bxs[i], {backgroundColor: BLUE, duration: .2}, t + .3); tl.to(cks[i], {attr: {'stroke-dashoffset': 0}, duration: .28, ease: 'power2.out'}, t + .32); cue(t + .32, 'tick2', .5); });
tl.fromTo(card.in, {scale: 1}, {scale: 1.03, duration: B2, ease: 'sine.inOut'}, .9);
// ---- beat 2: dark
const tD = B2 + .1, gd = groundTo('dark', tD, 1.3, 960, 540);
tl.to(cd, {backgroundColor: '#10335a', color: '#ffffff', borderColor: 'rgba(120,190,240,.55)', boxShadow: '0 30px 80px rgba(0,0,0,.5)', duration: .8, ease: 'sine.inOut'}, tD + .1);
tl.to(card.querySelector('.h1'), {opacity: 0, y: -14, duration: .3}, tD + .2); tl.fromTo(card.querySelector('.h2'), {opacity: 0, y: 14}, {opacity: 1, y: 0, duration: .35, immediateRender: false}, tD + .45);
// "if you can't tick all five": the ticks go, the boxes wait
const tN = atb(1, 'cant') - .1;
bxs.forEach((b, i) => { tl.to(cks[i], {attr: {'stroke-dashoffset': 24}, duration: .2}, tN + i * .07); tl.to(b, {backgroundColor: 'rgba(240,160,32,.10)', borderColor: '#f0a020', duration: .25}, tN + i * .07); cue(tN + i * .07, 'tick', .35); });
const nr = W_(`<div style="position:relative;display:flex;gap:12px;align-items:center;padding:14px 26px;border-radius:40px;background:#0b2545;border:2px solid #f0a020;color:#ffc56b;font-size:30px;font-weight:700;white-space:nowrap;box-shadow:0 0 34px rgba(240,160,32,.4)">${icon('warn', 30, '#f0a020')} Not ready for production</div>`, 1150, 540 + cH / 2 + 34, {z: 8});
const tR = atb(1, 'isnt') - .15; tl.fromTo(nr, {opacity: 0, scale: .6, y: 20}, {opacity: 1, scale: 1, y: 0, duration: .4, ease: 'back.out(1.7)'}, tR); cue(tR, 'meh', .4); cue(tR + .05, 'alarm', .18);
// "but TigerGraph is built to tick them all"
const tB = atb(1, 'but') - .25;
fadeOut(nr, tB, .3, {y: 20});
tl.to(card, {x: -400, rotationY: 9, duration: .9, ease: EZ}, tB); cue(tB, 'whoosh_s', .4, -.3);
const logo = W_(`<div style="position:relative;height:150px"><img src="../assets/logo_white.png" style="height:150px;width:auto;max-width:none;display:block"></div>`, 1130, 465, {z: 6});
const lg = logo.in.firstElementChild, tT = atb(1, 'tiger') - .25;
tl.fromTo(lg, {clipPath: 'inset(0% 100% 0% 0%)'}, {clipPath: 'inset(0% 0% 0% 0%)', duration: .75, ease: 'power2.inOut'}, tT); tl.fromTo(logo, {opacity: 0, x: 60}, {opacity: 1, x: 0, duration: .5, ease: EZO}, tT); cue(tT, 'shimmer', .4, .4);
tl.fromTo(logo.in, {filter: 'drop-shadow(0 0 0px rgba(67,164,220,0))'}, {filter: 'drop-shadow(0 0 26px rgba(67,164,220,.9))', duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false}, tT + .5);
const tK = atb(1, 'tick', 2) - .2;
bxs.forEach((b, i) => { const t = tK + i * .1; tl.to(b, {backgroundColor: GREEN, borderColor: GREEN, boxShadow: '0 0 24px rgba(34,181,115,.8)', duration: .18}, t); tl.to(cks[i], {attr: {'stroke-dashoffset': 0}, duration: .22, ease: 'power2.out'}, t + .04); tl.fromTo(b, {scale: 1}, {scale: 1.25, duration: .12, yoyo: true, repeat: 1, immediateRender: false}, t); cue(t, i < 4 ? 'tink' : 'chime', i < 4 ? .5 + i * .06 : .55, -.3); });
camPath([[0, 960, 540, 1.1], [B2, 960, 540, 1], [T, 960, 540, 1]]);   // v2: slow pull back while the list builds
SC.cover = true;   // the dark ground of beat 2 stays until the end card has taken over
window.CLOSED = true;   // plain fade into the end card: no hand-off whoosh
finish();
