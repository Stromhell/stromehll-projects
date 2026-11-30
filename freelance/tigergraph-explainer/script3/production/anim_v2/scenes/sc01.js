// Station 1 (dark). Beat 1: 2:06 a.m. clock -> the ops console swings in -> the agent's approval card springs forward, cursor hovers Approve.
// Beat 2: close on the card: an answer and "Confidence 92%"; a magnifier keeps scanning the number and finds nothing behind it; the % cracks and drops.
const T = window.TOTAL, B2 = window.BEATS[1];
world('dark');
// ---- clock: on screen from frame 0, so the first frame is the clean opening state [L 1.1]
const clock = W_(`<div style="position:relative;width:900px;text-align:center;white-space:nowrap"><span class="mono" style="font-size:210px;font-weight:500;letter-spacing:-4px;color:#fff;text-shadow:0 0 40px rgba(120,200,250,.55)">02<span class="col">:</span>0<span style="display:inline-block;position:relative"><span class="d5" style="display:inline-block">5</span><span class="d6" style="position:absolute;left:0;top:0;display:inline-block">6</span></span></span><span class="mono" style="font-size:70px;font-weight:400;color:#cfe9fa;margin-left:22px">AM</span></div>`, 510, 370, {z: 5});
gsap.set(clock, {transformOrigin: '50% 50%'});
const tFlip = atb(0, 'its') - .75, tC = Math.min(atb(0, 'ai') - .55, atb(0, 'and') - .7), tA = atb(0, 'change') - .25, tK = Math.max(atb(0, 'click') - .35, tA + 1.2);   // v2: console a little earlier, card a little later, so the camera has time
gsap.set(clock.querySelector('.d6'), {opacity: 0, yPercent: 55});
tl.to(clock.querySelector('.d5'), {yPercent: -55, opacity: 0, duration: .32, ease: 'power2.in'}, tFlip);
tl.to(clock.querySelector('.d6'), {yPercent: 0, opacity: 1, duration: .38, ease: 'back.out(2)'}, tFlip + .2);
cue(tFlip + .22, 'clack', .5);
tl.fromTo(clock.querySelector('.col'), {opacity: 1}, {opacity: .25, duration: .5, ease: 'sine.inOut', repeat: 9, yoyo: true}, .2);
tl.fromTo(clock, {scale: .96}, {scale: 1.03, duration: tC, ease: 'sine.inOut'}, 0);
// two thin rings round the clock that keep breathing
const rings = [330, 430].map((r, i) => { const e = node(`<div class="ring" style="left:${960 - r}px;top:${500 - r}px;width:${2 * r}px;height:${2 * r}px;border:1.5px solid rgba(${i ? '236,100,8,.28' : '120,200,250,.35'})"></div>`); tl.fromTo(e, {scale: .94}, {scale: 1.05, duration: 2.2 + i * .5, ease: 'sine.inOut', repeat: 3, yoyo: true}, 0); return e; });
shock(960, 500, tFlip + .2, ORANGE, 460);
const sev = W_(`<div class="dk" style="position:relative;display:flex;align-items:center;gap:14px;padding:14px 26px;border-radius:40px;font-size:28px;font-weight:600;white-space:nowrap">${icon('warn', 30, ORANGE)} SEV-1 · Checkout slowdown</div>`, 960, 700, {z: 6});
gsap.set(sev, {xPercent: -50}); rise(sev, tFlip + .45, .5, 30); cue(tFlip + .5, 'alarm', .2);
// ---- console
const con = box(310, 190, 1300, `
  <div style="display:flex;align-items:center;gap:12px;font-size:24px;font-weight:600"><span style="width:14px;height:14px;border-radius:50%;background:${ORANGE};box-shadow:0 0 14px ${ORANGE}"></span>Ops Console · Production</div>
  <div class="dk tA" style="position:absolute;left:40px;top:96px;width:640px;height:330px;border-radius:16px;box-shadow:none;padding:22px 26px"><div class="lab">Payments API · p99 latency</div><div class="bars" style="position:absolute;left:26px;right:26px;bottom:24px;height:230px;display:flex;align-items:flex-end;gap:10px"></div></div>
  <div class="dk tB" style="position:absolute;left:710px;top:96px;width:550px;height:150px;border-radius:16px;box-shadow:none;padding:22px 26px"><div class="lab" style="color:${ORANGE};display:flex;gap:10px;align-items:center">${icon('warn', 20, ORANGE)} Active alert · SEV-1</div><div style="font-size:34px;font-weight:700;margin-top:10px">Checkout slowdown</div><div class="mono" style="font-size:16px;opacity:.6;margin-top:6px">started 02:04 · us-east</div></div>
  ${[['Error rate', '4.8%', ORANGE], ['Requests / s', '12.4k', '#fff'], ['p99', '2,310 ms', '#fff']].map(([k, v, c], i) => `<div class="dk st" style="position:absolute;left:${40 + i * 220}px;top:452px;width:200px;height:128px;border-radius:16px;box-shadow:none;padding:18px 22px"><div class="lab" style="font-size:13px">${k}</div><div style="font-size:36px;font-weight:700;margin-top:12px;color:${c}">${v}</div></div>`).join('')}`,
  'dk', 'height:620px;padding:30px 40px', {z: 3});
const H = [22, 26, 24, 30, 34, 38, 44, 50, 58, 74, 88, 96, 92, 100], bars = con.querySelector('.bars');
H.forEach((h, i) => { const b = node(`<div style="flex:1;height:${h}%;border-radius:5px 5px 0 0;background-color:${BLUE};transform-origin:50% 100%"></div>`, bars);
  tl.fromTo(b, {scaleY: 0}, {scaleY: i > 8 ? .55 : 1, duration: .5, ease: EZO}, tC + .45 + i * .035);
  if (i > 8) { tl.to(b, {scaleY: 1, backgroundColor: ORANGE, duration: .45, ease: 'back.out(1.6)'}, tC + 1.15 + (i - 9) * .07); tl.to(b, {scaleY: .93, duration: .9, ease: 'sine.inOut', repeat: 12, yoyo: true}, tC + 1.7 + (i - 9) * .13); } });
cue(tC + 1.15, 'riser', .22);
// the tilt lives on the panel inside a flattened wrapper, so the console never cuts through the approval card in 3D
const cp = con.in.firstElementChild; con.in.style.transformStyle = 'flat'; gsap.set(cp, {transformOrigin: '50% 50%', transformPerspective: 1800});
tl.fromTo(con, {opacity: 0}, {opacity: 1, duration: .5, ease: 'sine.out'}, tC);
tl.fromTo(cp, {rotationY: 20, rotationX: 6, scale: .82}, {rotationY: -5, rotationX: 2, scale: 1, duration: 1.0, ease: EZO}, tC);
tl.to(cp, {rotationY: -1, rotationX: 0, duration: B2 - tC - 1, ease: 'sine.inOut'}, tC + 1.0);
cue(tC, 'whoosh', .4);
// the clock becomes the console's own clock (top right); rings and the alert chip hand over to the console's alert tile
tl.to(clock, {x: 548, y: -352, scale: .19, duration: .95, ease: EZ}, tC);
tl.to(rings, {opacity: 0, scale: 1.3, duration: .6, ease: 'power2.in'}, tC);
fadeOut(sev, tC + .1, .35, {y: -30});
// ---- the agent's approval card
const card = W_(`<div class="dk" style="position:relative;width:640px;padding:32px 38px">
  <div class="lab" style="display:flex;gap:10px;align-items:center">${icon('bolt', 18, '#7cc4ee')} AI agent · proposed action</div>
  <div class="ttl" style="font-size:42px;font-weight:700;margin-top:14px;white-space:nowrap">Roll back config change</div>
  <div class="conf" style="height:0;opacity:0;overflow:visible;display:flex;align-items:center;gap:22px"><span style="font-size:26px;font-weight:300;opacity:.85">Confidence</span><span class="pc" style="font-size:78px;font-weight:700;color:${BLUE};display:inline-block;letter-spacing:-2px">0%</span></div>
  <div style="display:flex;gap:16px;margin-top:22px"><span class="btn o ap">Approve</span><span class="btn g">Reject</span></div></div>`, 790, 520, {z: 20});
gsap.set(card, {transformOrigin: '0 0'}); gsap.set(card.in, {transformOrigin: '50% 50%'});
tl.fromTo(card.in, {opacity: 0, scale: .7, z: -300}, {opacity: 1, scale: 1, z: 0, duration: 1.0, ease: 'power3.out'}, tA); cue(tA, 'pop', .7);
const ap = card.querySelector('.ap');
tl.fromTo(ap, {scale: 1}, {scale: 1.07, duration: .55, ease: 'sine.inOut', repeat: 5, yoyo: true, immediateRender: false}, tK + .5);
const cur = cursor(1560, 980); gsap.set(cur, {opacity: 0});
tl.fromTo(cur, {opacity: 0, x: 0, y: 0}, {opacity: 1, x: -660, y: -238, duration: .9, ease: EZ}, tK);
tl.to(cur, {x: '+=10', y: '+=6', duration: .7, ease: 'sine.inOut', repeat: 2, yoyo: true}, tK + .9);
// ---- beat 2: close on the card
const tZ = B2 - .25, tCf = atb(1, 'confidence') - .5, tM = atb(1, 'but') - .5, tN = atb(1, 'isnt') - .1, tE = atb(1, 'evidence') - .15, tQ = atb(1, 'audit') - .15, tD = atb(1, 'percentage');
fadeOut(cur, tZ, .3);
tl.to(con, {opacity: .04, scale: .93, duration: 1.5, ease: 'sine.inOut'}, tZ); tl.to(clock, {opacity: .07, duration: 1.5, ease: 'sine.inOut'}, tZ);
tl.to(card, {x: -590, y: -250, scale: 1.4, duration: 1.7, ease: 'sine.inOut'}, tZ);   // card: left 200, top 270, 896 px wide
const conf = card.querySelector('.conf'), pc = card.querySelector('.pc');
tl.to(conf, {height: 104, opacity: 1, marginTop: 8, duration: .5, ease: EZO}, tCf);
count(pc, tCf + .15, 0, 92, 1.0); [0, .14, .28, .45, .66, .95].forEach(d => cue(tCf + .15 + d, 'tick', .45));
tl.fromTo(card.querySelector('.ttl'), {textShadow: '0 0 0 rgba(120,200,250,0)'}, {textShadow: '0 0 22px rgba(120,200,250,.9)', duration: .4, yoyo: true, repeat: 1}, atb(1, 'answer') - .1);
// magnifier: one continuous path in, a scan loop that never stops, and out [L 1.6]
const PX = 648, PY = 512;
const mag = W_(`<svg style="position:static" width="210" height="210" viewBox="0 0 210 210"><circle cx="86" cy="86" r="70" fill="rgba(190,230,255,.10)" stroke="#fff" stroke-width="9"/><circle cx="86" cy="86" r="70" fill="none" stroke="rgba(67,164,220,.9)" stroke-width="3"/><path d="M138 138l54 54" stroke="#fff" stroke-width="15" stroke-linecap="round"/></svg>`, 0, 0, {z: 40});
const tX = Math.max(B2 + 6.75, tD + .7), m = {u: 0}, sm = x => x * x * (3 - 2 * x);
const putM = () => { const a = m.u * Math.PI * 2 * 1.6, kin = sm(Math.min(1, m.u / .24)), kout = sm(Math.max(0, (m.u - .84) / .16));   // v2: half the speed (Pushpam: magnifier was very fast)
  gsap.set(mag, {x: PX - 86 + Math.cos(a) * 120 + (1 - kin) * 820 + kout * 760, y: PY - 86 + Math.sin(2 * a) * 34 + (1 - kin) * 420 - kout * 620, rotation: Math.sin(a) * 5, opacity: Math.min(1, kin * 3, (1 - kout) * 3)}); };
tl.fromTo(m, {u: 0}, {u: 1, duration: tX - tM, ease: 'none', onUpdate: putM, immediateRender: true}, tM); putM();
cue(tM + .2, 'whoosh_s', .4); cue(tM + 1.1, 'whoosh_s', .25);
// nothing behind the number: an empty evidence box, and the not-equal sign between
const ne = W_(`<div style="position:relative;font-size:150px;font-weight:700;color:${ORANGE};line-height:1;text-shadow:0 0 40px rgba(236,100,8,.6)">≠</div>`, 1196, 400, {z: 22});
slam(ne, tN, .4);
const ev = W_(`<div style="position:relative;width:400px;height:330px;border-radius:22px;border:2.5px dashed rgba(160,215,245,.75);background:rgba(11,37,69,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px">${icon('search', 84, '#fff', 1.6)}<div class="mono" style="font-size:22px;color:#bfe6ff;text-align:center;line-height:1.4">evidence:<br>none found</div></div>`, 1400, 320, {z: 21});
rise(ev, tE, .55, 40); cue(tE, 'meh', .35);
tl.fromTo(ev.in, {scale: 1}, {scale: 1.03, duration: 1.1, ease: 'sine.inOut', repeat: 3, yoyo: true}, tE + .6);
const sup = words('Confidence|<em>≠</em>|evidence', 0, 850, {size: 76}); wordsIn(sup, tN + .25, .16); cue(tN + .25, 'thump', .4);
// "you can't audit a percentage": the number goes hollow, shakes, cracks and drops out
tl.to(pc, {color: 'rgba(67,164,220,0)', webkitTextStroke: '2.5px #43a4dc', duration: .3, ease: 'power2.out'}, tQ);
tl.fromTo(pc, {x: 0}, {x: 7, duration: .06, repeat: 7, yoyo: true, ease: 'sine.inOut', immediateRender: false}, tQ + .3);
tl.to(pc, {y: 420, rotation: 24, opacity: 0, duration: .75, ease: 'power2.in'}, tD); cue(tD, 'crack', .35);
// ---- v2 camera: close on the growing bars, across to the alert tile, pull back as the approval card arrives;
// beat 2: push in on the card, drift onto the number while it counts, slow pull back to show the empty evidence box and the line
{ const g = tA - tC;
  camPath([[0, 960, 540, 1], [tC + .35, 960, 540, 1], [tC + .35 + g * .26, 670, 470, 1.7], [tC + g * .46, 670, 470, 1.74], [tC + g * .72, 1290, 372, 1.7], [tA - .45, 1290, 372, 1.72], [tA + 1.3, 960, 540, 1],
    [tZ, 960, 540, 1], [tZ + 1.9, 650, 420, 1.42], [tCf, 650, 425, 1.45], [tCf + 1.5, 735, 505, 1.72], [tN - .55, 740, 508, 1.75], [tE + 1.0, 960, 540, 1], [T, 960, 540, 1]]); }
closeMove('pull');
finish();
