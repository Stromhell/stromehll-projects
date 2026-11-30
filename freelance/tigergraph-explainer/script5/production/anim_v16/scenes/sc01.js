// Scene 1 (light) v11: rebuilt to match Pushpam's reference clip frame by frame (positions/timings measured from it).
// A dot drops in, rises and spreads into a brace; two record cards land on its ends and type in; a dashed link joins them,
// NAME and ADDRESS scores pop on it; the camera eases out, the layout lifts, a second brace grows from the card bottoms into
// the 93% fuzzy-match ring; the score and both braces fade, the cards close in; MERGE? rises out of the link and is pressed.
// Everything below is one pure function of scene time (draw(t)), so every frame is seek-exact.
const T = window.TOTAL;
world('light', {particles: 0});
// v15 (Pushpam): a neural network background in the first scene too; it sits in the ground layer and grows in stages
neuralNet(SC.bg, [{t: .15, n: 18}, {t: 2.2, n: 34}, {t: 5, n: 50}, {t: 8, n: 60}], {op: .3, col: BLUE, gap: .05, box: [20, 20, 1880, 1040], rnd: (q => () => (q = (q * 16807) % 2147483647) / 2147483647)(1234)});   // own random stream, so later scenes keep their layout
const ns = 'http://www.w3.org/2000/svg';
const G = node('<div style="position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:960px 540px"></div>', SC.fg);
const sv = document.createElementNS(ns, 'svg'); sv.setAttribute('width', 1920); sv.setAttribute('height', 1080); sv.style.cssText = 'position:absolute;left:0;top:0;overflow:visible'; G.appendChild(sv);
const mk = (tag, at, par = sv) => { const e = document.createElementNS(ns, tag); Object.entries(at).forEach(([k, v]) => e.setAttribute(k, v)); par.appendChild(e); return e; };
const BR = '#4c9fe0';
const gTop = mk('g', {style: 'filter:drop-shadow(0 5px 5px rgba(10,38,71,.16))'}), gLow = mk('g', {style: 'filter:drop-shadow(0 5px 5px rgba(10,38,71,.16))'});
const topL = mk('path', {fill: BR}, gTop), topR = mk('path', {fill: BR}, gTop);
const lowL = mk('path', {fill: '#5596cf'}, gLow), lowR = mk('path', {fill: '#5596cf'}, gLow);
const dot = mk('circle', {cx: 960, cy: 456, r: 0, fill: '#5aa6e2', style: 'filter:drop-shadow(0 0 10px rgba(90,170,235,.55))'});
const dash = mk('line', {x1: 648, y1: 532, x2: 648, y2: 532, stroke: '#4c9fe0', 'stroke-width': 4, 'stroke-dasharray': '20 12'});
// score ring + number (layout space)
const RC = [960, 895], RR = 236;
const disc = mk('circle', {cx: RC[0], cy: RC[1], r: RR - 4, fill: '#0a2647', opacity: 0, style: 'filter:drop-shadow(0 18px 30px rgba(10,38,71,.28))'});
const ring = mk('circle', {cx: RC[0], cy: RC[1], r: RR, fill: 'none', stroke: '#f47216', 'stroke-width': 12, 'stroke-linecap': 'round', transform: `rotate(-90 ${RC[0]} ${RC[1]})`, style: 'filter:drop-shadow(0 6px 10px rgba(236,100,8,.25))'});
const RL = 2 * Math.PI * RR; ring.setAttribute('stroke-dasharray', `0 ${RL}`);
const num = node(`<div style="position:absolute;left:0;top:${RC[1] - 92}px;width:1920px;text-align:center;font-size:150px;font-weight:800;color:#ff7d1f;letter-spacing:-3px;line-height:184px;text-shadow:0 6px 22px rgba(236,100,8,.35)">0%</div>`, G);
const lab = node(`<div style="position:absolute;left:0;top:${RC[1] - 96}px;width:1920px;text-align:center;font-size:14px;font-weight:700;letter-spacing:3px;color:rgba(160,214,248,.95)">FUZZY-MATCH-SCORE</div>`, G);
// record cards (measured: left 254..630, right 1275..1677, top 420, height 202)
const card = (x, w, k, n, hlN, hlA) => node(`<div style="position:absolute;left:${x}px;top:420px;width:${w}px;height:202px;border-radius:22px;background:linear-gradient(160deg,rgba(255,255,255,.96),rgba(238,246,252,.92));box-shadow:0 22px 40px rgba(10,38,71,.13),0 2px 6px rgba(10,38,71,.06);transform-origin:50% 0">
  <div style="position:absolute;left:26px;top:36px;width:76px;height:76px;border-radius:18px;background:radial-gradient(circle at 32% 28%,#ffffff 0%,#bfe2f8 40%,#7fbde9 100%);box-shadow:inset 0 -6px 12px rgba(10,38,71,.12)"></div>
  <div class="hn" style="position:absolute;left:${hlN[0]}px;top:72px;width:${hlN[1]}px;height:30px;background:rgba(206,233,250,.9);transform-origin:0 50%"></div>
  <div class="ha" style="position:absolute;left:${hlA[0]}px;top:117px;width:${hlA[1]}px;height:34px;background:rgba(206,233,250,.9);transform-origin:0 50%"></div>
  <div class="k" style="position:absolute;left:121px;top:46px;font-size:18px;font-weight:700;letter-spacing:3px;color:#3a8fd8;white-space:nowrap" data-t="${k}"></div>
  <div class="n" style="position:absolute;left:121px;top:68px;font-size:31px;font-weight:800;color:${NAVY};white-space:nowrap" data-t="${n}"></div>
  <div class="a" style="position:absolute;left:26px;top:118px;font-size:23px;font-weight:400;color:${NAVY};white-space:nowrap" data-t="14 Harbor View Apts"></div></div>`, G);
const A = card(254, 376, 'RECORD A', 'Daniel Reyes', [116, 220], [21, 293]), Bc = card(1275, 402, 'RECORD B', 'Dan Reyes', [135, 190], [40, 293]);
const pillN = node(`<div style="position:absolute;left:862px;top:452px;width:196px;height:38px;border-radius:19px;background:${NAVY};color:#fff;font-size:17px;font-weight:700;letter-spacing:2px;display:flex;align-items:center;justify-content:center">NAME = 0.91</div>`, G);
const pillA = node(`<div style="position:absolute;left:831px;top:578px;width:258px;height:38px;border-radius:19px;background:#4aa3e3;color:#fff;font-size:17px;font-weight:700;letter-spacing:2px;display:flex;align-items:center;justify-content:center">ADDRESS = 0.95</div>`, G);
// ---- timing helpers (all measured from the reference) ----
const cl = x => Math.max(0, Math.min(1, x));
const seg = (t, a, b) => cl((t - a) / (b - a));
const e3o = u => 1 - Math.pow(1 - u, 3), e2o = u => 1 - (1 - u) * (1 - u), sio = u => -(Math.cos(Math.PI * u) - 1) / 2, bko = u => { const c = 1.7, c3 = c + 1; return 1 + c3 * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); };
const lerp = (a, b, u) => a + (b - a) * u;
// camera (scale about the frame centre + vertical shift)
function cam(t) {
  let s, dy;
  if (t <= 1) { s = 1.365; dy = 74; }
  else if (t <= 2.4) { const u = e3o(seg(t, 1, 2.4)); s = lerp(1.365, 1.10, u); dy = lerp(74, 0, u); }
  else if (t <= 4.8) { s = lerp(1.10, 1.075, sio(seg(t, 2.4, 4.8))); dy = 0; }
  else { s = lerp(1.075, 1.0, sio(seg(t, 4.8, 5.6))); dy = lerp(0, -159, e3o(seg(t, 5.6, 7.4))); }
  if (t > 9.8) { const u = sio(seg(t, 9.6, 10.7)); s = lerp(1.0, .907, u); dy = lerp(-159, -142.5, u); }
  return [s, dy];
}
// one tapered half-brace from (cx,cy) to (ex,ey); progress p draws it from the centre (dir=1) or from the end (dir=-1)
function brace(cx, cy, ex, ey, W0, p = 1, dir = 1) {
  const w = cx - ex, h = ey - cy;
  const P = [[cx, cy], [cx, cy + .45 * h], [cx - .10 * w, cy + .62 * h], [cx - .38 * w, cy + .70 * h], [cx - .75 * w, cy + .79 * h], [cx - .97 * w, cy + .82 * h], [ex, ey]];
  const bz = (a, b, c, d, u) => { const v = 1 - u; return [v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * c[0] + u * u * u * d[0], v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * c[1] + u * u * u * d[1]]; };
  const N = 48, pts = [];
  for (let i = 0; i <= N; i++) { const u = i / N; pts.push(u < .5 ? bz(P[0], P[1], P[2], P[3], u * 2) : bz(P[3], P[4], P[5], P[6], u * 2 - 1)); }
  const u0 = dir > 0 ? 0 : 1 - p, u1 = dir > 0 ? p : 1;
  if (u1 - u0 < .005) return '';
  const L = [], Rr = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N; if (u < u0 - 1e-6 || u > u1 + 1e-6) continue;
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
    const wd = W0 * (.62 + .38 * (1 - u)) * Math.min(1, (1 - u) / .07 + .12) * Math.min(1, (u1 - u) / .05 + .35) / 2;
    L.push([pts[i][0] - dy / l * wd, pts[i][1] + dx / l * wd]); Rr.push([pts[i][0] + dy / l * wd, pts[i][1] - dx / l * wd]);
  }
  const all = L.concat(Rr.reverse());
  return 'M' + all.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join('L') + 'Z';
}
function typeIn(el, t, a, b) { const s = el.dataset.t, n = Math.round(s.length * cl((t - a) / (b - a))); el.textContent = s.slice(0, n); }
// v12 (client: pauses too long): the same choreography on a shorter clock. WARP maps new scene time -> the original (reference) time;
// only the two holds (after NAME, after 93%) and the fade-out are compressed.
const WARP = [[0, 0], [2.6, 2.6], [3.9, 4.95], [6.4, 7.45], [7.2, 9.6], [8.5, 11.25]];
const piece = (K, t, a, b) => { for (let i = 1; i < K.length; i++) if (t <= K[i][a]) return K[i - 1][b] + (t - K[i - 1][a]) * (K[i][b] - K[i - 1][b]) / (K[i][a] - K[i - 1][a]); const L = K[K.length - 1]; return L[b] + (t - L[a]); };
const warp = t => piece(WARP, t, 0, 1), unwarp = t => piece(WARP, t, 1, 0);
function draw(tn) { drawRef(warp(tn)); }
function drawRef(t) {
  const [s, dy] = cam(t);
  G.style.transform = `translate(0px,${dy.toFixed(2)}px) scale(${s.toFixed(5)})`;
  // dot: drops in at frame centre, rises to the top of the brace
  const dIn = bko(seg(t, .02, .17)), dUp = e3o(seg(t, .28, 1.0));
  const dyDot = lerp(456.5, 270, dUp), dr = t < .28 ? 32 * dIn : lerp(32, 19, dUp);
  dot.setAttribute('cy', dyDot.toFixed(2)); dot.setAttribute('r', Math.max(0, dr).toFixed(2));
  // cards slide inward at the end (10.55 -> 11.25)
  const mv = sio(seg(t, 10.55, 11.25)), shL = 220 * mv, shR = 203 * mv;
  A.style.left = (254 + shL) + 'px'; Bc.style.left = (1275 - shR) + 'px';
  const cxL = 442 + shL, cxR = 1476 - shR;
  // top brace: grows out of the dot, overshoots wide, then lands on the card tops
  let wL, wR, hh, tp = 1;
  if (t < 1) {
    const g = seg(t, .28, .66), b2 = sio(seg(t, .72, 1));
    const w = t < .72 ? 652 * e3o(g) : lerp(652, 518, b2);
    hh = t < .5 ? lerp(40, 190, e2o(seg(t, .3, .5))) : t < .72 ? lerp(190, 183, seg(t, .5, .72)) : lerp(183, 154, b2);
    wL = wR = w; tp = t < .3 ? 0 : 1;
  } else { wL = 960 - cxL; wR = cxR - 960; hh = 424 - 270; }
  const wTop = t < 1 ? lerp(13, 8, seg(t, .45, 1)) : 8;
  topL.setAttribute('d', tp ? brace(960, dyDot, 960 - wL, dyDot + hh, wTop) : ''); topR.setAttribute('d', tp ? brace(960, dyDot, 960 + wR, dyDot + hh, wTop) : '');
  const fTop = 1 - sio(seg(t, 10.45, 11.1)); gTop.style.opacity = fTop; dot.style.opacity = fTop;
  // cards land on the brace ends and type in
  [A, Bc].forEach((c, k) => {
    const u = e3o(seg(t, .86 + k * .02, 1.12 + k * .02));
    c.style.opacity = u; c.style.transform = `scale(${lerp(.72, 1, u).toFixed(4)})`;
    typeIn(c.querySelector('.k'), t, .95, 1.25); typeIn(c.querySelector('.n'), t, 1.3, 1.62); typeIn(c.querySelector('.a'), t, 1.6, 2.35);
    c.querySelector('.hn').style.transform = `scaleX(${e2o(seg(t, 2.3, 2.65)).toFixed(4)})`;
    c.querySelector('.ha').style.transform = `scaleX(${e2o(seg(t, 4.95, 5.35)).toFixed(4)})`;
  });
  // dashed link between the cards
  const dl = e2o(seg(t, 1.35, 1.72)), x0 = 630 + shL, x1 = 1275 - shR;
  dash.setAttribute('x1', x0.toFixed(1)); dash.setAttribute('x2', lerp(x0, x1, dl).toFixed(1)); dash.style.visibility = dl > 0 ? 'visible' : 'hidden';
  // score pills pop on the link, leave as the layout lifts
  const pN = bko(seg(t, 2.15, 2.5)), pA = bko(seg(t, 4.98, 5.33)), pOut = sio(seg(t, 5.55, 5.9));
  pillN.style.opacity = cl(seg(t, 2.15, 2.3)) * (1 - pOut); pillN.style.transform = `scale(${(lerp(.15, 1, pN) * lerp(1, .85, pOut)).toFixed(4)})`;
  pillA.style.opacity = cl(seg(t, 4.98, 5.12)) * (1 - pOut); pillA.style.transform = `scale(${(lerp(.15, 1, pA) * lerp(1, .85, pOut)).toFixed(4)})`;
  // lower brace grows from the card bottoms down to the ring
  const lp = e2o(seg(t, 5.85, 6.3)), fLow = 1 - sio(seg(t, 9.7, 10.65));
  lowL.setAttribute('d', lp > 0 ? brace(960, 740, cxL, 622, 7, lp, -1) : ''); lowR.setAttribute('d', lp > 0 ? brace(960, 740, cxR, 622, 7, lp, -1) : '');
  gLow.style.opacity = fLow;
  // 93%: counts while the ring draws round it
  const nv = Math.round(93 * seg(t, 5.95, 7.28));
  num.textContent = nv + '%'; num.style.opacity = cl(seg(t, 5.9, 6.05)) * fLow; lab.style.opacity = cl(seg(t, 6.1, 6.4)) * fLow;
  const rp = sio(seg(t, 6.28, 7.45)); ring.setAttribute('stroke-dasharray', `${(RL * rp).toFixed(1)} ${RL}`); ring.style.opacity = (rp > 0 ? 1 : 0) * fLow;
  const dp = e3o(seg(t, 5.9, 6.5)); disc.setAttribute('opacity', (dp * fLow).toFixed(3)); disc.setAttribute('r', ((RR - 4) * lerp(.55, 1, dp)).toFixed(1));
}
// driven straight from film time on every seek (seek-exact)
const t0s = window.T0 || 0, tEnd1 = T + 1.2;
LIVE.push(() => { const t = MASTER.time() - t0s; if (t >= -.01 && t <= tEnd1) draw(Math.max(0, t)); });
draw(0);
// sound (film time; cue() takes timeline time, which runs 1 s behind film time in this engine)
const cueF = (t, s, g = 1, pan = 0) => cue(unwarp(t), s, g, pan);   // v14: scene time = film time (measured), no offset
cueF(.05, 'tink', .5); cueF(.32, 'whoosh_s', .3); cueF(.88, 'pop', .35, -.5); cueF(.9, 'pop', .35, .5);
for (let i = 0; i < 6; i++) cueF(1.3 + i * .2, 'tick', .14, i % 2 ? .4 : -.4);
cueF(2.15, 'pop', .35); cueF(4.98, 'pop', .35); cueF(5.85, 'whoosh_s', .3);
for (let i = 0; i < 8; i++) cueF(5.95 + i * .166, 'tick', .22);
cueF(7.3, 'chime', .5); cueF(10.55, 'whoosh_s', .25);
// MERGE? rises out of the middle of the link and is pressed
const tB = 7.6, tPress = T - .55;   // timeline time: on screen 1 s later
const btn = W_(`<div class="mb" style="position:relative;overflow:hidden;padding:34px 84px;border-radius:70px;font-size:64px;font-weight:700;letter-spacing:3px;color:#fff;background:linear-gradient(180deg,#7cc8f2,${BLUE} 55%,#2a7fb5);box-shadow:0 26px 60px rgba(10,38,71,.35),inset 0 3px 0 rgba(255,255,255,.55)"><div class="og" style="position:absolute;inset:0;background:linear-gradient(180deg,#ff9a4d,${ORANGE} 55%,#c85000);-webkit-mask-image:radial-gradient(circle at 50% 50%,#000 calc(var(--r,0) * 1%),transparent calc(var(--r,0) * 1% + 14%));--r:-20"></div><div class="sw" style="position:absolute;top:-20%;bottom:-20%;width:26%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-20deg)"></div><span style="position:relative">MERGE?</span></div>`, 960, 640, {z: 5, parent: $('#front')});
gsap.set(btn, {xPercent: -50, yPercent: -50});
tl.fromTo(btn, {y: -250, scale: .25, opacity: 0}, {y: 0, scale: 1, opacity: 1, duration: .7, ease: EZO}, tB);
tl.fromTo(btn.querySelector('.sw'), {xPercent: -150, left: '0%'}, {left: '100%', xPercent: 50, duration: .9, ease: 'power2.inOut'}, tB + .5);
cue(tB, 'pop', .6);
const cur = W_(`<svg style="position:static" width="58" height="72" viewBox="0 0 24 30"><path d="M2 2v22l6-6 4 9 4-2-4-9h8z" fill="#fff" stroke="${NAVY}" stroke-width="1.6" stroke-linejoin="round"/></svg>`, 1010, 650, {z: 9, parent: $('#front')});
tl.fromTo(cur, {x: 640, y: 360, scale: 3, opacity: 0}, {x: 0, y: 0, scale: 1, opacity: 1, duration: .8, ease: EZO}, tPress - 1.0);
tl.to(cur, {scale: .85, duration: .07, ease: 'power2.in'}, tPress).to(cur, {scale: 1, duration: .12}, tPress + .07);
tl.to(btn.querySelector('span'), {letterSpacing: '9px', duration: .6, ease: 'power2.out'}, tPress - .55);
tl.fromTo(btn.querySelector('.og'), {'--r': -20}, {'--r': 120, duration: 1.15, ease: 'sine.inOut', immediateRender: true}, tPress - .9);
tl.to(btn.querySelector('.mb'), {boxShadow: '0 26px 70px rgba(236,100,8,.5)', duration: .5}, tPress - .4);
tl.to(btn.in, {scale: .96, duration: .08, ease: 'power2.in'}, tPress + .03).to(btn.in, {scale: 1.04, duration: .14, ease: 'power2.out'}, tPress + .11).to(btn.in, {scale: 1, duration: .25, ease: 'power2.inOut'}, tPress + .25);
cue(tPress - .45, 'shimmer', .35);
const rip = node(`<div class="ring" style="left:${960 - 260}px;top:${640 - 260}px;width:520px;height:520px;border:3px solid rgba(236,100,8,.7);opacity:0"></div>`, $('#front'));
tl.fromTo(rip, {scale: .3, opacity: .8}, {scale: 1.1, opacity: 0, duration: .6, ease: EZO, immediateRender: false}, tPress + .05);
cue(tPress, 'click', 1);
tl.to(cur, {opacity: 0, y: 30, duration: .45, ease: 'power2.in'}, tPress + .15);
tl.to(sv, {opacity: 0, duration: .3}, tPress + .05);
tl.set([A, Bc], {visibility: 'hidden'}, tPress + .14);
// carry: each record card folds into a glowing identity disc; the discs become the two people's heads in the next scene
const headBg = c => c === 'blue' ? 'radial-gradient(circle at 35% 30%,#ffffff 0%,#8fd0f5 45%,#2a7fb5 100%)' : 'radial-gradient(circle at 35% 30%,#ffe1c9 0%,#ff9c55 45%,#b84a00 100%)';
drawRef(13.5);   // clone the cards in their finished state
[[A, 'blue', 760], [Bc, 'orange', 1160]].forEach(([c, col, x]) => {
  const ch = chipOf(c, 'border-radius:22px'); ch.style.overflow = 'hidden'; ch.keepClip = true;
  const hg = document.createElement('div'); hg.className = 'hg'; hg.style.cssText = `position:absolute;inset:0;background:${headBg(col)};opacity:0`; ch.appendChild(hg);
  // v13 (Pushpam 0:11): leave from a fixed pose. Following the live card through the fly-through made the discs swap sides and jump.
  const r0 = c.getBoundingClientRect(), P0 = pose(r0.left + r0.width / 2, r0.top + r0.height / 2, r0.width, r0.height);
  morph(ch, P0, pose(x, 330, 150, 150), tPress + .1, .62, 'power3.inOut', 0);
  tl.fromTo(ch, {opacity: 0}, {opacity: 1, duration: .08, immediateRender: true}, tPress + .1);
  tl.to(ch, {borderRadius: '90px', duration: .6, ease: 'sine.inOut'}, tPress + .15);
  tl.to(hg, {opacity: 1, duration: 1.1, ease: 'sine.inOut'}, tPress + .45);
  tl.to(ch, {boxShadow: `0 0 46px ${col === 'blue' ? 'rgba(143,208,245,.85)' : 'rgba(255,156,85,.85)'}`, duration: .8}, tPress + .8);
});
// v14 (Pushpam 0:10): no fly-through. The navy opens from the button in the same shot; this button hands over to the cracking one of scene 2.
tl.set(btn, {opacity: 0}, T + .19);
draw(0);
closeMove('push', .32, 960, 640);
finish();
