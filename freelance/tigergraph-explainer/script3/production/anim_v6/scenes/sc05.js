// Station 5 (dark): the approval card sits on top; its evidence trail unfolds below it as a five-step list, a scan line passes, step 1 lights.
const T = window.TOTAL;
world('dark');
const lines = svgLayer($('#cam'));   // connector first in the DOM: always behind the cards [L 1.3]
const card = box(640, 150, 640, `<div class="lab" style="display:flex;gap:10px;align-items:center">${icon('bolt', 18, '#7cc4ee')} AI agent · proposed action</div>
  <div style="font-size:42px;font-weight:700;margin-top:14px;white-space:nowrap">Roll back config change</div>
  <div style="display:flex;gap:16px;margin-top:22px"><span class="btn o">Approve</span><span class="btn g">Reject</span></div>`, 'dk', 'padding:32px 38px', {z: 5});
tl.fromTo(card, {scale: .92}, {scale: 1, duration: 1.1, ease: EZO}, 0);
const tO = at('open') - .15, tT = at('trail') - .2;
const STEPS = ['Trace the alert', 'Find the change', 'Measure the impact', 'Check the policy', 'Flag the gap'];
const pan = box(560, 470, 800, `<div class="lab" style="display:flex;gap:10px;align-items:center">${icon('doc', 20, '#7cc4ee')} Evidence trail</div>
  ${STEPS.map((s, i) => `<div class="row" style="display:flex;align-items:center;gap:22px;margin-top:${i ? 16 : 24}px;padding:8px 14px;border-radius:14px;background-color:rgba(67,164,220,0)"><div class="no" style="width:46px;height:46px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:700;background-color:rgba(120,190,240,.18);color:#bfe6ff">${i + 1}</div><div style="font-size:30px;font-weight:600">${s}</div></div>`).join('')}`, 'dk', 'padding:30px 36px 28px', {z: 4});
gsap.set(pan, {transformOrigin: '50% 0%'});
tl.fromTo(pan, {scaleY: 0, opacity: 0}, {scaleY: 1, opacity: 1, duration: .7, ease: 'power3.out'}, tO); cue(tO, 'whoosh', .4);
const cn = gedge(lines, 'M960,300 L960,480', BLUE, 3); cn.draw(tO - .1, .4); cn.flow(tO + .6, T + .5, 1.2);
const rows = [...pan.querySelectorAll('.row')]; const rg = Math.min(.42, Math.max(.2, (at('with') - .4 - tT) / 5));   // v2: rows arrive one by one so the camera can pass over each
rows.forEach((r, i) => { rise(r, tT + i * rg, .5, 22); cue(tT + i * rg, 'tick', .35); });
// scan line down the panel, then step 1 lights
const scan = node(`<div style="position:absolute;left:0;right:0;top:0;height:5px;background:linear-gradient(90deg,transparent,#bfe6ff,transparent);box-shadow:0 0 22px #7cc4ee;opacity:0"></div>`, pan.in.firstElementChild);
const tS = at('with') - .2; tl.fromTo(scan, {y: 40, opacity: 0}, {y: 400, opacity: 1, duration: .9, ease: 'sine.inOut'}, tS); tl.to(scan, {opacity: 0, duration: .2}, tS + .85); cue(tS, 'whoosh_s', .35);
const tL = at('checklist') - .2;
tl.to(rows[0], {backgroundColor: 'rgba(67,164,220,.22)', duration: .3}, tL); tl.to(rows[0].querySelector('.no'), {backgroundColor: BLUE, color: '#fff', boxShadow: '0 0 26px rgba(67,164,220,.95)', duration: .3}, tL); cue(tL, 'chime1', .5);
tl.fromTo(rows[0].querySelector('.no'), {scale: 1}, {scale: 1.16, duration: .5, ease: 'sine.inOut', repeat: 3, yoyo: true}, tL + .3);
// ---- v2 camera: starts close on the approval card, follows the line down into the trail, passes over each new row, then eases back
// all the way so the whole slate is in view when step 1 lights
camPath([[0, 960, 280, 1.5], [tO - .3, 960, 285, 1.55], [tT, 960, 560, 1.5], [tT + rg * 4 + .5, 960, 800, 1.42], [tL + .15, 960, 540, 1], [T, 960, 540, 1]]);
closeMove('push');
finish();
