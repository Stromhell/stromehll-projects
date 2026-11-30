// Station 3 (TG blue): black box vs glass box. The black box only hands out an answer and a score; the glass box shows the same answer
// and the path inside lights up on "facts ... connect ... rules ... order". Both boxes keep turning slowly.
const T = window.TOTAL;
world('blue');
const hd = words('What does it take to|<em>show the evidence?</em>', 0, 92, {size: 62}); hd.ws.forEach((w, i) => rise(w, .45 + i * .9, .55, 30));
const tB = at('black') - .35, tBa = at('answer') - .15, tG = at('glass') - .35, tGa = at('answer', 2) - .15, tP = at('path') - .3;
const mkBox = (cx, inner, style) => { const w = W_(`<div style="position:relative;width:400px;height:400px;border-radius:44px;${style}">${inner}</div>`, cx - 200, 330, {z: 4}); gsap.set(w.in, {transformPerspective: 1500, transformOrigin: '50% 50%'}); w.in.style.transformStyle = 'flat'; return w; };
const lab = (cx, t) => node(`<div class="lab" style="position:absolute;left:${cx - 200}px;top:276px;width:400px;text-align:center;color:#fff;font-size:20px;letter-spacing:5px">${t}</div>`);
// black box
const bb = mkBox(520, `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:190px;font-weight:300;color:#59636f">?</div>`, 'background:linear-gradient(150deg,#232a33 0%,#0b0e12 60%,#020304 100%);box-shadow:0 50px 90px rgba(5,25,50,.55),inset 0 2px 0 rgba(255,255,255,.14)');
const lb = lab(520, 'Black box');
tl.fromTo(bb, {x: -900, opacity: 0, rotation: -10}, {x: 0, opacity: 1, rotation: 0, duration: 1.1, ease: 'power3.out'}, tB - .3); cue(tB - .25, 'whoosh', .4, -.5); cue(tB + .45, 'thump', .5, -.4); rise(lb, tB + .3, .4, 16);
const ta = box(520 - 230, 770, 460, `<div style="font-size:30px;font-weight:700">Roll back config change</div><div class="mono" style="font-size:19px;opacity:.6;margin-top:6px">score 0.92</div>`, 'lt', 'padding:20px 28px', {z: 6});
tl.fromTo(ta, {y: -120, opacity: 0, scale: .7}, {y: 0, opacity: 1, scale: 1, duration: .5, ease: 'back.out(1.6)'}, tBa); cue(tBa, 'pop', .6, -.4);
// glass box with the path inside
const gb = mkBox(1400, `<svg class="pth" width="400" height="400" viewBox="0 0 400 400" style="position:absolute;left:0;top:0"></svg>`, 'background:linear-gradient(150deg,rgba(255,255,255,.50),rgba(255,255,255,.20));border:2px solid rgba(255,255,255,.9);box-shadow:0 50px 90px rgba(5,40,80,.35),inset 0 2px 0 #fff,0 0 70px rgba(255,255,255,.45)');
const lg = lab(1400, 'Glass box');
tl.fromTo(gb, {x: 900, opacity: 0, rotation: 10}, {x: 0, opacity: 1, rotation: 0, duration: 1.1, ease: 'power3.out'}, tG - .3); cue(tG - .25, 'whoosh', .4, .5); cue(tG + .45, 'thump', .45, .4); rise(lg, tG + .3, .4, 16);
const tg = box(1400 - 250, 770, 500, `<div style="font-size:30px;font-weight:700">Roll back config change</div><div style="display:flex;gap:10px;margin-top:12px">${['facts', 'links', 'rules', 'order'].map(c => `<span class="mono cp" style="font-size:18px;padding:6px 14px;border-radius:20px;background-color:rgba(67,164,220,.14);color:#1f6fa3;font-weight:600">${c}</span>`).join('')}</div>`, 'lt', 'padding:20px 28px', {z: 6});
tl.fromTo(tg, {y: -120, opacity: 0, scale: .7}, {y: 0, opacity: 1, scale: 1, duration: .5, ease: 'back.out(1.6)'}, tGa); cue(tGa, 'pop', .6, .4);
const sv = gb.querySelector('.pth'), PN = [[60, 215], [150, 150], [215, 250], [300, 170], [335, 290]];
const es = PN.slice(1).map((p, i) => gedge(sv, `M${PN[i]} L${p}`, NAVY, 4));
es.forEach((e, i) => e.draw(tP + i * .16, .4));
const ds = PN.map(([x, y], i) => { const c = svgDot(sv, x, y, 13, '#fff'); c.setAttribute('stroke', NAVY); c.setAttribute('stroke-width', 4.5); tl.fromTo(c, {attr: {r: 0}}, {attr: {r: 13}, duration: .35, ease: 'back.out(2)'}, tP + i * .16); return c; });
cue(tP, 'whoosh_s', .35, .4);
const chips = [...tg.querySelectorAll('.cp')], hi = (k, t) => { tl.to(chips[k], {backgroundColor: BLUE, color: '#fff', duration: .25}, t); tl.fromTo(chips[k], {scale: 1}, {scale: 1.18, duration: .16, yoyo: true, repeat: 1}, t); cue(t, 'tink', .5, .4); };
const tF = at('facts') - .1, tC = at('connect') - .1, tR = at('rules') - .1, tO = at('order') - .15;
hi(0, tF); ds.forEach((c, i) => tl.to(c, {attr: {fill: BLUE, r: 16}, duration: .2, yoyo: true, repeat: 1, ease: 'power2.out'}, tF + i * .08));
hi(1, tC); es.forEach((e, i) => { tl.to(e.p, {attr: {stroke: BLUE, 'stroke-width': 6}, duration: .25}, tC + i * .1); e.flow(tC + .2 + i * .12, T + .5, 1.5, '#fff', 5); });
hi(2, tR); const sh = node(`<div style="position:absolute;left:187px;top:222px;width:56px;height:56px;border-radius:50%;background:${NAVY};display:flex;align-items:center;justify-content:center;box-shadow:0 0 24px rgba(10,38,71,.5)">${icon('shield', 34, '#fff', 2)}</div>`, gb.in.firstElementChild);
tl.fromTo(sh, {scale: 0, opacity: 0}, {scale: 1, opacity: 1, duration: .4, ease: 'back.out(2.2)'}, tR);
hi(3, tO); PN.forEach(([x, y], i) => { if (i === 2) return; const n = node(`<div class="mono" style="position:absolute;left:${x - 14}px;top:${y - 52}px;width:28px;height:28px;border-radius:50%;background:${ORANGE};color:#fff;font-size:16px;font-weight:700;display:flex;align-items:center;justify-content:center">${i > 2 ? i : i + 1}</div>`, gb.in.firstElementChild); tl.fromTo(n, {scale: 0, opacity: 0}, {scale: 1, opacity: 1, duration: .28, ease: 'back.out(2.4)'}, tO + (i > 2 ? i - 1 : i) * .14); });
// both boxes keep turning a little (nothing parks) [L 1.6]
[bb, gb].forEach((b, k) => tl.fromTo(b.in, {rotationY: k ? 12 : -12, rotationX: 3}, {rotationY: k ? -12 : 12, rotationX: -3, duration: 5.2, ease: 'sine.inOut', repeat: 3, yoyo: true}, 0));
// ---- v2 camera: a very slow push while the two boxes arrive, then into the glass box and slowly across it as each word lights
camPath([[0, 960, 540, 1], [tB, 960, 540, 1.02], [tP - .2, 960, 550, 1.08], [tF - .1, 1345, 610, 1.62], [tR + .5, 1450, 645, 1.7], [T - 1.05, 960, 540, 1, 'sine.inOut'], [T, 960, 540, 1]]);   // the pull back starts on "rules" so it is slow and finished before the hand-off
closeMove('rise');
finish();
