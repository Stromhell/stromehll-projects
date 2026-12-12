// Station 7 (dark): approve with evidence, then replay it later. Left: the reviewer's note and the full trail on one card; the cursor clicks
// Approve and a lock snaps shut ("signed 02:07"). Right: calendar pages flip NOV -> MAY, an audit window opens and replays the same trail.
const T = window.TOTAL;
world('dark');
const note = box(120, 120, 780, `<div class="lab" style="display:flex;gap:10px;align-items:center">${icon('user', 20, '#7cc4ee')} Reviewer note · before approving</div>
  <div style="font-size:25px;font-weight:400;line-height:1.38;margin-top:10px">Refunds schema: <b>not confirmed either way.</b> Refunds kept under watch and the open question logged on the trail.</div>`, 'dk', 'padding:24px 30px', {z: 5});
slideIn(note, .45, -1, .6, 300);
const trail = box(120, 350, 780, `<svg class="mt" width="720" height="330" style="position:relative;display:block"></svg>
  <div style="display:flex;align-items:center;gap:22px;margin-top:8px"><span class="btn o ap" style="background-color:${ORANGE}">Approve</span><span class="sg mono" style="display:flex;align-items:center;gap:10px;font-size:22px;color:#bfe6ff">${icon('lock', 28, '#bfe6ff')} signed 02:07</span></div>`, 'dk', 'padding:26px 30px 28px', {z: 4});
rise(trail, .25, .6, 40);
const m1 = miniTrail(trail.querySelector('.mt'), 20, 20, 680, 290, {labels: true});
Object.values(m1.labels).forEach((l, i) => tl.fromTo(l, {opacity: 0}, {opacity: 1, duration: .35}, .75 + i * .09)); tl.fromTo([m1.flag, m1.pill], {opacity: 0}, {opacity: 1, duration: .4, stagger: .15}, 1.5);
m1.edges.forEach((e, i) => { e.draw(.6 + i * .1, .45); e.flow(1.6 + i * .3, T + .5, 2.2, '#fff', 4); });
Object.values(m1.dots).forEach((c, i) => tl.fromTo(c, {attr: {r: 0}}, {attr: {r: 10}, duration: .3, ease: 'back.out(2)'}, .6 + i * .09));
const sg = trail.querySelector('.sg'), ap = trail.querySelector('.ap'); gsap.set(sg, {opacity: 0});
// the click
const tC = at('approving') - .1, cur = cursor(700, 1000);
tl.fromTo(cur, {opacity: 0, x: 0, y: 0}, {opacity: 1, x: -446, y: -260, duration: 1.1, ease: 'power2.inOut'}, tC - 1.2);
tl.to(cur, {scale: .82, duration: .08, yoyo: true, repeat: 1}, tC); tl.to(ap, {scale: .93, duration: .08, yoyo: true, repeat: 1}, tC);
shock(256, 742, tC + .05, ORANGE, 150); cue(tC, 'click', .8, -.5);
tl.to(ap, {backgroundColor: GREEN, boxShadow: '0 0 30px rgba(34,181,115,.6)', duration: .3}, tC + .1); tl.call(() => { ap.textContent = 'Rollback approved'; }, null, tC + .12); tl.call(() => { ap.textContent = 'Approve'; }, null, tC - .5);
tl.fromTo(sg, {opacity: 0, x: -16}, {opacity: 1, x: 0, duration: .3, ease: EZO}, tC + .35);
tl.fromTo(sg.querySelector('.shk'), {y: -5}, {y: 0, duration: .16, ease: 'power3.in', immediateRender: false}, tC + .45); cue(tC + .58, 'lock', .7, -.5);
fadeOut(cur, tC + .8, .4);
const sup = words('A decision you can|<em>read</em>', 0, 940, {size: 52, w: 780}); gsap.set(sup, {left: 120}); sup.ws.forEach((w, i) => rise(w, at('decision') - .2 + i * .6, .45, 24));
// six months later
const tS = at('six') - .25, MON = ['NOV', 'DEC', 'JAN', 'FEB', 'MAR', 'APR', 'MAY'];
const cal = W_(`<div class="dk" style="position:relative;width:170px;height:170px;border-radius:20px;overflow:hidden;text-align:center"><div style="height:44px;background:${ORANGE}"></div><div class="mo" style="font-size:54px;font-weight:700;line-height:126px;letter-spacing:1px">NOV</div></div>`, 1020, 120, {z: 6});
rise(cal, tS - .5, .45, 30); const mo = cal.querySelector('.mo'); gsap.set(mo, {transformOrigin: '50% 0%', transformPerspective: 500});
MON.slice(1).forEach((m, i) => { const t = tS + .1 + i * .2; tl.to(mo, {rotationX: -85, opacity: .2, duration: .09, ease: 'power2.in'}, t); tl.call(() => { mo.textContent = m; }, null, t + .09); tl.to(mo, {rotationX: 0, opacity: 1, duration: .1, ease: 'power2.out'}, t + .1); cue(t + .09, 'tick', .5, .5); });
tl.call(() => { mo.textContent = 'NOV'; }, null, tS);
const cap = node(`<div class="mono" style="position:absolute;left:1214px;top:176px;font-size:26px;color:#bfe6ff;font-weight:600">+ 6 months</div>`); rise(cap, tS + 1.35, .4, 16);
// the audit window
const aud = box(1020, 330, 780, `<div style="display:flex;align-items:center;gap:16px"><span class="lab" style="padding:7px 12px;border-radius:8px;background:rgba(67,164,220,.18)">Audit · replay</span><span class="mono" style="font-size:18px;color:#bfe6ff">May 14</span></div>
  <div style="font-size:36px;font-weight:700;margin-top:12px">Why did we roll back #4471?</div>
  <svg class="mt" width="720" height="290" style="position:relative;display:block;margin-top:6px"></svg>
  <div style="position:relative;height:6px;border-radius:3px;background:rgba(120,190,240,.22);margin-top:4px"><div class="pg" style="position:absolute;left:0;top:0;height:6px;width:100%;border-radius:3px;background:${BLUE};transform-origin:0 50%"></div></div>
  <div class="mono" style="display:flex;justify-content:space-between;font-size:18px;color:#bfe6ff;margin-top:14px"><span>trail unchanged · 5 steps · 7 facts · 1 policy</span><span style="display:flex;gap:8px;align-items:center">${icon('lock', 20, '#bfe6ff')} signed 02:07</span></div>`, 'dk', 'padding:26px 30px', {z: 5});
const tA = at('someone') - .35; gsap.set(aud, {transformPerspective: 1600, transformOrigin: '50% 50%'});
tl.fromTo(aud, {opacity: 0, z: -500, rotationY: -28, x: 200}, {opacity: 1, z: 0, rotationY: 0, x: 0, duration: .8, ease: EZO}, tA); cue(tA, 'whoosh', .4, .5);
const m2 = miniTrail(aud.querySelector('.mt'), 20, 16, 680, 250, {col: '#3a6a94', labels: true}); gsap.set([...Object.values(m2.labels), m2.flag, m2.pill], {opacity: .32});
// replay: the same trail re-lights in order while the scrubber runs
const tR = at('same') - .2, RD = (at('replay') + .5 - tR);
gsap.set(aud.querySelector('.pg'), {scaleX: 0}); tl.to(aud.querySelector('.pg'), {scaleX: 1, duration: RD, ease: 'none'}, tR);
m2.order.forEach(([k, e], i) => { const t = tR + i * RD / 7; if (e !== null) { tl.to(m2.edges[e].p, {attr: {stroke: e === 5 ? ORANGE : '#7cc4ee'}, duration: .25}, t - .15); }
  tl.to(m2.dots[k], {attr: {stroke: k === 'M' ? ORANGE : '#bfe6ff', fill: k === 'M' ? ORANGE : BLUE, r: 13}, duration: .2, ease: 'power2.out'}, t); tl.to(m2.dots[k], {attr: {r: 10}, duration: .3}, t + .2); tl.to(m2.labels[k], {opacity: 1, duration: .25}, t); if (k === 'R') tl.to(m2.flag, {opacity: 1, duration: .25}, t + .1); if (k === 'M') tl.to(m2.pill, {opacity: 1, duration: .3}, t + .25); cue(t, 'tink', .45, .5); });
m2.edges.forEach((e, i) => { if (i === 5) tl.set(e.p, {attr: {stroke: '#7a4a2a'}}, 0); });
const ply = W_(`<div style="position:relative;width:64px;height:64px;border-radius:50%;background:${BLUE};display:flex;align-items:center;justify-content:center;box-shadow:0 0 30px rgba(67,164,220,.8)">${icon('play', 30, '#fff', 2)}</div>`, 1700, 356, {z: 7});
tl.fromTo(ply, {opacity: 0, scale: .4}, {opacity: 1, scale: 1, duration: .35, ease: 'back.out(2)'}, tA + .5); tl.fromTo(ply.in, {scale: 1}, {scale: 1.12, duration: .5, ease: 'sine.inOut', repeat: 7, yoyo: true}, tA + .9);
// ---- v2 camera: the trail card sits in the middle of the frame first; it makes room when the calendar arrives, and the frame opens to the
// full layout when the audit window comes in
camPath([[0, 510, 560, 1.14], [tS - .75, 510, 558, 1.16], [tS + .5, 655, 545, 1.08], [tA - .15, 660, 545, 1.09], [tA + 1.25, 960, 540, 1], [T, 960, 540, 1]]);
closeMove('rise');
finish();
