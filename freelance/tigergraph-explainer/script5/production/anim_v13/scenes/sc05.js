// Scene 5 (dark): the camera pushes into the real TigerGraph schema (relevant area large), pulls out to the two Reyes records.
// Each side grows a DIFFERENT network, node by node, each node lighting as its line reaches it. On "completely different
// transactions" the networks slide together, a temporary link tests them, mismatches flag, the link breaks, they move apart.
const T = window.TOTAL;
world('dark', {particles: 36});
gsap.set('#cam', {scale: .84, transformOrigin: '960px 600px'});   // v5: networks smaller so the type has room
const demo = demoWin(260, 110, 1400, 'schema.png', 'TigerGraph · Entity_Resolution schema');
gsap.set(demo.in, {rotationY: 0, rotationX: 0, transformPerspective: 1800});
// v5: continues the dive through the Graph lens: the schema is already close, still settling, then the camera eases back to frame the Party hub
tl.fromTo(demo, {scale: 1.98, x: -80, y: 120}, {scale: 1.9, x: -80, y: 120, duration: 2.4, ease: 'sine.out', immediateRender: true}, -1);   // v12: flat and almost still while the iris opens

const sweepG = node('<div style="position:absolute;top:-10%;bottom:-10%;width:22%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);transform:skewX(-18deg)"></div>', demo.in.firstElementChild);
gsap.set(demo.in.firstElementChild, {overflow: 'hidden'});
tl.fromTo(sweepG, {left: '-30%'}, {left: '120%', duration: 1.2, ease: 'power2.inOut'}, .8);
// zoom toward the Party hub so the identifiers read
const lbl = pill(960, 900, 'Party → Phone · Device · Email · DOB', 'o', {z: 4, parent: $('#front')});
gsap.set(lbl.in.firstElementChild, {fontSize: 28});
rise(lbl, .9, .5);
const tOut = at('records') + .1;
tl.to(demo, {scale: 2.15, opacity: 0, filter: 'blur(4px)', duration: .8, ease: 'sine.inOut'}, tOut - .6);
tl.to(lbl, {y: 60, opacity: 0, duration: .3, ease: 'power2.in'}, tOut - .4);
cue(tOut - .4, 'whoosh', .6);
// different structures on each side
const TA = [[-300, -200, 'phone', '+1 415 ··· 2210'], [-340, 90, 'device', 'iPhone · A71F'], [40, -290, 'home', 'Harbor View, Apt 4'], [-180, 280, 'work', 'Northwind Logistics'], [110, 290, 'tx', 'Payroll, rent']];
const TB = [[-260, -250, 'phone', '+1 628 ··· 9034'], [-360, 20, 'device', 'Android · 9C2E'], [60, -300, 'mail', 'dreyes@mailbox.io'], [-250, 270, 'work', 'Bayline Dental'], [90, 300, 'tx', 'Crypto, cash-outs']];
const tm = [at('devices') - .9, at('devices'), at('phones'), at('employers'), at('transactions')];
tm[0] = tOut + .6;
const nA = network(560, 540, 'Daniel Reyes', TA, 1, [tm[2], tm[1], tm[0], tm[3], tm[4]]), nB = network(1360, 540, 'Dan Reyes', TB, -1, [tm[2], tm[1], tm[0], tm[3], tm[4]].map(t => t + .15));
slideIn(nA.name, tOut - .1, -1, .7, 400); slideIn(nB.name, tOut + .05, 1, .7, 400);
// slow camera push on the whole network
tl.fromTo([nA.g, nB.g], {scale: .94, transformOrigin: '960px 540px'}, {scale: 1, duration: 7, ease: 'sine.inOut'}, tOut);
// the test: networks drift together, a temporary link forms between the names
const tC = at('completely') - .1;
tl.to(nA.g, {x: 120, duration: 1.0, ease: 'power2.inOut'}, tC); tl.to(nB.g, {x: -120, duration: 1.0, ease: 'power2.inOut'}, tC);
const ls = svgLayer($('#cam'));
const link = svgPath(ls, 'M830,540 L1090,540', '#fff', 4, .9); link.setAttribute('stroke-dasharray', '10 10');
gsap.set(ls, {opacity: 0}); tl.set(ls, {opacity: 1}, tC + .6);
tl.fromTo(link, {attr: {d: 'M830,540 L830,540'}}, {attr: {d: 'M830,540 L1090,540'}, duration: .6, ease: 'power2.inOut'}, tC + .6);
cue(tC + .6, 'shimmer', .4);
// mismatches flag on each attribute pair
[0, 1, 3, 4].forEach((k, i) => {
  const t = tC + 1.1 + i * .22;
  [nA, nB].forEach(n => { const x = n.tiles[k]; const b = W_(`<div style="position:relative;width:38px;height:38px;border-radius:50%;background:${ORANGE};color:#fff;font-size:24px;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 0 18px rgba(236,100,8,.8)">✕</div>`, 84, -12, {parent: x.in.firstElementChild}); pop(b, t, .35); tl.to(b, {opacity: 0, duration: .3}, at('separate') - .2); });
  cue(t, 'tick2', .35);
});
// the link breaks: two halves fall away
const tBk = at('graph') - .2;
tl.to(link, {attr: {d: 'M830,540 L930,575'}, opacity: 0, duration: .45, ease: 'power2.in'}, tBk);
const link2 = svgPath(ls, 'M990,540 L1090,540', '#fff', 4, 0); link2.setAttribute('stroke-dasharray', '10 10');
tl.fromTo(link2, {opacity: .9}, {attr: {d: 'M1000,505 L1090,540'}, opacity: 0, duration: .45, ease: 'power2.in'}, tBk);
cue(tBk, 'crack', .45);
// they move apart
const tK = at('keep') - .1;
tl.to(nA.g, {x: -10, duration: .9, ease: 'power3.inOut'}, tK); tl.to(nB.g, {x: 10, duration: .9, ease: 'power3.inOut'}, tK);
cue(tK, 'whoosh_s', .5);
const sup = words('Similar names.|<em>Separate lives.</em>', 0, 60, {size: 72});
sup.ws.forEach((w, i) => rise(w, at('graph') + .1 + i * .35, .5));
const ks = pill(960, 560, `${checkSvg(30, NAVY)} Keep separate`, 'w', {z: 6});
gsap.set(ks.in.firstElementChild, {display: 'flex', alignItems: 'center', gap: '10px'});
rise(ks, at('separate') - .15, .5, 30); drawCheck(ks, at('separate') + .2, .4);
cue(at('separate'), 'lock', .6);
// tail: every attribute collapses into its name label, which carries into the next scene's risk cards
const tE = T - .65;
[nA, nB].forEach((n, k) => {
  n.tiles.forEach(x => tl.to(x, {x: (k ? 1360 : 560) - (x.offsetLeft + 59) + (k ? 40 : -40) - (k ? 40 : -40), y: 540 - (x.offsetTop + 59), scale: .2, opacity: 0, duration: .5, ease: 'power3.in'}, tE));
  tl.to(n.svg, {opacity: 0, duration: .4}, tE);
});
tl.to([sup, ks, ls], {opacity: 0, y: -20, duration: .35, ease: 'power2.in'}, tE);
tl.to([nA.name, nB.name], {opacity: 0, scale: .9, duration: .4, ease: 'power2.in'}, tE + .15);   // v12: the labels leave with their networks
cue(tE, 'whoosh_s', .4);
// v6 carry out: each name label stretches into its risk card (the cards of the next scene)
if (0) [[nA.name, pose(470, 495, 640, 190), 'Daniel Reyes'], [nB.name, pose(1450, 495, 640, 190), 'Dan Reyes']].forEach(([nm, P, tx], k) => {
  const ch = chip('display:flex;align-items:flex-start;padding:26px 34px;font-size:22px;letter-spacing:3px;text-transform:uppercase;font-weight:600;color:#fff;white-space:nowrap;border-radius:40px;background:linear-gradient(150deg,rgba(255,255,255,.16),rgba(67,164,220,.12));border:1.5px solid rgba(190,230,255,.6);box-shadow:0 40px 90px rgba(0,0,0,.45)', tx);
  morph(ch, nm, P, tE + .05 + k * .05, .6, 'power3.inOut', 30);
  tl.fromTo(ch, {opacity: 0}, {opacity: 1, duration: .06, immediateRender: true}, tE + .05 + k * .05);
  tl.set(nm, {opacity: 0}, tE + .08 + k * .05);
  tl.to(ch, {borderRadius: '30px', duration: .5}, tE + .1);
});
closeMove('pull');
finish();
