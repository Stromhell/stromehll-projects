// Scene 10 (light): the 92% card sits centre; a magnifier enters from the right and scans it, each stop revealing what the
// score is made of (text similarity only). The score fades back; "A score" then "isn't a reason" come forward.
// Then three evidence cards arrive around the score, linked to it by thin lines; the real graph interface grows from a thumbnail,
// zooms into the matching nodes, and the "kept in the graph" panel lands line by line.
const T = window.TOTAL, B2 = window.BEATS[1];
world('light', {particles: 28});
// v5: a living neural network around the scene (grows in stages, drifts slower than the cards = depth)
const nn = neuralNet($('#cam'), [{t: .1, n: 16}, {t: 3, n: 32}, {t: 7, n: 48}, {t: 11, n: 60}], {op: .32, col: BLUE, gap: .05, box: [20, 20, 1880, 1040]});
tl.fromTo(nn, {x: -50, y: 10, scale: 1.04, transformOrigin: '960px 540px'}, {x: 50, y: -10, scale: 1, duration: T + .6, ease: 'sine.inOut'}, 0);
const sc = glass(730, 260, 460, `<div style="height:400px;display:flex;flex-direction:column;align-items:center;justify-content:center">
  <div style="font-size:24px;letter-spacing:3px;text-transform:uppercase;font-weight:600;opacity:.6">Match score</div>
  <div class="sv" style="font-size:150px;font-weight:700;color:${BLUE}">92%</div><div class="bc" style="font-size:28px;opacity:.7">…because?</div></div>`);
// v11: no carry; the card is already in place and the left-to-right sweep reveals it (with four other match scores)
const dec = [[110, 330, '64%'], [400, 600, '71%'], [1330, 250, '58%'], [1560, 560, '77%']].map(([x, y, v]) => glass(x, y, 250, `<div style="height:170px;display:flex;flex-direction:column;align-items:center;justify-content:center"><div style="font-size:15px;letter-spacing:3px;text-transform:uppercase;font-weight:600;opacity:.6">Match score</div><div class="dv" style="font-size:72px;font-weight:700;color:#9fb4c6">${v}</div></div>`));
float(sc, .9, T, 3, 6);
// v11 magnifier (Pushpam 1:35-1:38): it comes in from the left over the dark, turns navy as the light sweeps past it, looks at the
// other match scores on the way, stops on 92%, scans three spots, then glides out of frame on one slow eased move.
// Driven from film time on every seek (scene timeline positions show 1 s later on screen; film time = position + 1).
const mag = W_(`<div class="mr" style="position:relative;width:190px;height:190px;border-radius:50%;border:10px solid ${NAVY};background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.7),rgba(191,226,246,.35));box-shadow:0 34px 60px rgba(10,38,71,.34), 0 6px 14px rgba(10,38,71,.25)"><div class="mh" style="position:absolute;left:160px;top:160px;width:110px;height:24px;border-radius:12px;background:${NAVY};transform:rotate(45deg);transform-origin:0 50%"></div></div>`, 870, 380, {z: 6, parent: document.getElementById('CARRY')});
const mr = mag.querySelector('.mr'), mh = mag.querySelector('.mh');
const tR = at('regulator'), tM = Math.max(tR - .3, 1.3), tS0 = at('score');
const stops = [[-150, -110, 'Name ≈ 0.94', 430, 250], [150, -40, 'Address ≈ 0.90', 1230, 330], [-60, 150, 'DOB · not checked', 470, 640]];
const st0 = Math.max(tR + .8, tM + .5);
// keyframes in film time (scene-relative): [time, centreX, centreY]
// v15 (Pushpam 1:19): no stops on the way in. One Catmull-Rom curve through the other scores, joining the scan loop at speed.
const PH = .55, scan0 = s => [965 - 150 * Math.cos(s * 1.55) + 46 * Math.cos(s * 3.3), 475 - 110 * Math.cos(s * 2.25) + 26 * Math.sin(s * .8) + 40 * Math.sin(s * 3.3)];   // the small circle keeps it from ever pausing at a turn
const KF = [[-1.45, -170, 520], [-.88, 90, 455], [-.57, 235, 430], [.26, 525, 690], [1.15, ...scan0(PH)]]   /* times follow distance: even speed */, KN = [1.85, ...scan0(PH + .7)];
// v13 (Pushpam 1:23): after it arrives the glass never parks; it keeps travelling across the card in one smooth looping path, checking it
const tArr = KF[KF.length - 1][0], xS = Math.max(tS0 + .2, st0 + 2 * .75 + 1.9);
const scan = tau => scan0(tau - tArr + PH);
const xEnd = scan(xS);
const sm = u => -(Math.cos(Math.PI * u) - 1) / 2, mixc = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
const WH = [223, 241, 251], NV = [10, 38, 71];
const sw = () => { const m = FILM.scenes.find(q => q.n === SC_N); return m && m.sweep; }, SC_N = SC.n, T0s = window.T0;
LIVE.push(() => {
  const tau = MASTER.time() - T0s;
  if (tau < KF[0][0] || tau > xS + 1.35) { mag.style.display = 'none'; return; }
  mag.style.display = 'block';
  let k = 0; while (k < KF.length - 2 && tau > KF[k + 1][0]) k++;
  const P0 = KF[Math.max(0, k - 1)], P1 = KF[k], P2 = KF[k + 1], P3 = KF[k + 2] || KN, u = Math.max(0, Math.min(1, (tau - P1[0]) / (P2[0] - P1[0])));
  const cr = i => .5 * (2 * P1[i] + (P2[i] - P0[i]) * u + (2 * P0[i] - 5 * P1[i] + 4 * P2[i] - P3[i]) * u * u + (3 * P1[i] - P0[i] - 3 * P2[i] + P3[i]) * u * u * u);
  let gx = cr(1), gy = cr(2);
  if (tau > tArr) { [gx, gy] = scan(Math.min(tau, xS)); if (tau > xS) { const e = sm(Math.min(1, (tau - xS) / 1.3)); gx += (2260 - xEnd[0]) * e; gy += (330 - xEnd[1]) * e; } }
  const exitU = Math.max(0, Math.min(1, (tau - xS) / 1.3));
  // v12 (client): the glass never sits still; a small continuous searching loop rides on top of the path
  const am = (1 - exitU) * (tau > tArr ? .35 : 1), wx = (Math.sin(tau * 2.9) * 17 + Math.sin(tau * 1.3 + 1) * 9) * am, wy = (Math.cos(tau * 2.3) * 13 + Math.sin(tau * 1.7) * 7) * am;
  gsap.set(mag, {x: gx - 965 + wx, y: gy - 475 + wy, rotation: Math.sin(tau * 1.9) * 5 * am, scale: 1 - .1 * exitU});
  // colour: white while it is over the dark, navy once the light has passed it
  const w = sw(); let c = 1;
  if (w) { const q = Math.max(0, Math.min(1, (tau + T0s - w.t0) / w.du)), sx = -60 + 2400 * sm(q); c = Math.max(0, Math.min(1, (sx - 200 - gx) / 220)); }
  const col = mixc(WH, NV, c); mr.style.borderColor = col; mh.style.background = col;
  // the score under the lens lights up
  dec.forEach(d => { const r = d.in.firstElementChild.getBoundingClientRect(), dd = Math.hypot(gx - (r.left + r.width / 2), gy - (r.top + r.height / 2)), h = Math.max(0, 1 - dd / 230);
    d.querySelector('.dv').style.color = mixc([159, 180, 198], [67, 164, 220], h); d.in.style.transform = `scale(${(1 + .05 * h).toFixed(4)})`; });
});
// the other scores leave once 92% is found
dec.forEach((d, i) => tl.to(d, {opacity: 0, y: 40, scale: .92, filter: 'blur(6px)', duration: .7, ease: 'sine.inOut'}, 1.0 + i * .08));
cue(-1.4, 'whoosh_s', .5, -.6); cue(-.57, 'tink', .3); cue(.26, 'tink', .3);   // v15: on the picture (the glass passes 64% and 71%)
stops.forEach(([dx, dy, lab, cx, cy], i) => {
  const t = st0 + i * .75;
  const ch = W_(`<div class="tag" style="position:relative;background:#fff;color:${NAVY};font-size:22px;box-shadow:0 10px 30px rgba(10,38,71,.18)">${lab}</div>`, cx, cy, {z: 5});
  rise(ch, t + .45, .45, 16); cue(t + .45, 'tick2', .35, (cx - 960) / 1000);
  tl.to(ch, {opacity: 0, y: -10, duration: .35}, at('score') + .4 + i * .05);
});
cue(xS, 'whoosh_s', .3, .6);
// the score steps back
const tS = tS0;
tl.to(sc.querySelector('.sv'), {color: '#a9bccb', duration: .6}, tS); tl.to(sc, {scale: .86, duration: .9, ease: 'power2.inOut'}, tS);
tl.to(sc.querySelector('.bc'), {color: ORANGE, opacity: 1, duration: .4}, tS + .3);
// "A score" first, pushed back; "isn't a reason" forward, "reason" orange
const s1 = words('A score', 0, 760, {size: 64}), s2 = words("isn't a <em>reason.</em>", 0, 840, {size: 84});
rise(s1, tS - .05, .5); tl.to(s1, {opacity: .45, scale: .85, y: -14, duration: .5, ease: 'power2.inOut'}, at('isn') + .2);
tl.fromTo(s2, {opacity: 0, scale: 1.25, filter: 'blur(10px)'}, {opacity: 1, scale: 1, filter: 'blur(0px)', duration: .55, ease: EZO}, at('isn') + .1);
cue(at('isn') + .1, 'thump', .5);
// part 2: evidence cards around the score, linked by thin lines
const tE = B2 - .05;
tl.to([s1, s2], {opacity: 0, y: 30, filter: 'blur(8px)', duration: .35, ease: 'power2.in'}, tE);
// v17 (client 1:27-1:32): the 92% stays faded and steps further back as the evidence appears; the two records it is about come
// forward, and every evidence card links straight to BOTH records.
tl.to(sc, {y: -250, scale: .5, opacity: .5, duration: .7, ease: 'power2.inOut'}, tE + .05);
tl.to(sc.querySelector('.bc'), {opacity: 0, duration: .3}, tE + .05);
const RX = 750, RW = 420, RY = [400, 560], RH = 118;
const recs = [['Record C', 'Lena Novak'], ['Record D', 'L. Novakova']].map(([k, nm], n) => {
  const c = glass(RX, RY[n], RW, `<div style="height:${RH - 44}px;display:flex;flex-direction:column;justify-content:center"><div style="font-size:18px;letter-spacing:3px;text-transform:uppercase;font-weight:600;opacity:.6">${k}</div><div style="font-size:38px;font-weight:700;margin-top:4px;white-space:nowrap">${nm}</div></div>`, 'padding:22px 30px', {z: 3});
  tl.fromTo(c, {opacity: 0, y: 40, scale: .92}, {opacity: 1, y: 0, scale: 1, duration: .5, ease: 'power3.out'}, tE + .3 + n * .12);
  return c;
});
const ev = [['phone', 'Verified phone number', 'matches on both records', 150, 230, Math.min(at('evidence'), at('graph') + .3)], ['device', 'Same device fingerprint', 'seen on both accounts', 1320, 300, at('identifiers')], ['director', 'Shared relationships', 'same director · 2 hops', 150, 720, at('relationships')]];
const ls = svgLayer($('#cam'));
const evc = ev.map(([ic, h, sub, x, y, t]) => {
  const c = glass(x, y, 450, `<div style="display:flex;gap:18px;align-items:center"><div class="tile ${ic === 'director' ? 'o' : ''}" style="position:relative;width:70px;height:70px;border-radius:20px;flex:none">${icon(ic, 34)}</div><div><div style="font-size:24px;font-weight:700;white-space:nowrap">${h}</div><div style="font-size:20px;opacity:.65;margin-top:4px">${sub}</div></div></div>`, 'padding:22px 26px');
  slideIn(c, t - .35, x < 900 ? -1 : 1, .6, 360);
  const L = x < 900, ex = L ? x + 450 : x, ey = y + 57, tx = L ? RX : RX + RW, mx = (ex + tx) / 2;
  RY.forEach((ry, n) => {
    const ty = ry + RH / 2 + (L ? (y < 500 ? -14 : 14) : 0);
    trim(svgPath(ls, `M${ex},${ey} C${mx},${ey} ${mx},${ty} ${tx},${ty}`, ic === 'director' ? ORANGE : BLUE, 3, .95), ic === 'director' ? t - .1 : t + .05 + n * .12, ic === 'director' ? .3 : .5);   // the last pair draws fast so it is read before the fade
    svg_dot(tx, ty, ic === 'director' ? ORANGE : BLUE, ic === 'director' ? t + .2 : t + .5 + n * .12);
  });
  cue(t + .2, 'chime1', .35, (x - 960) / 1000);
  return c;
});
function svg_dot(x, y, col, t) { ls.insertAdjacentHTML('beforeend', `<circle cx="${x}" cy="${y}" r="7" fill="${col}" opacity="0"/>`); tl.to(ls.lastElementChild, {opacity: 1, duration: .2}, t); }
// the real graph interface grows from a thumbnail and zooms into the matching nodes
const tG = at('confirmed') - .2;
tl.to([sc, ls, ...evc, ...recs], {opacity: 0, scale: .9, filter: 'blur(10px)', duration: .45, ease: 'power2.in'}, tG);
const dm = demoWin(140, 150, 1080, 'party.png', 'TigerGraph · Party attributes');
tl.fromTo(dm, {scale: .22, x: 600, y: 360, opacity: 0}, {scale: 1, x: 0, y: 0, opacity: 1, duration: .8, ease: 'power3.inOut'}, tG + .1);
cue(tG + .1, 'whoosh', .5);
tl.to(dm, {scale: 1.1, x: 40, y: 20, duration: T - tG - .9, ease: 'sine.inOut'}, tG + .9);
const hl = node(`<div class="ring" style="left:520px;top:300px;width:300px;height:300px;border:5px solid ${ORANGE};opacity:0;box-shadow:0 0 30px rgba(236,100,8,.6)"></div>`, dm.in.firstElementChild);
tl.fromTo(hl, {scale: .5, opacity: 0}, {scale: 1, opacity: 1, duration: .45, ease: EZO}, tG + 1.0);
const kc = glass(1270, 330, 520, `<div style="font-size:22px;letter-spacing:3px;font-weight:600;color:${BLUE}">KEPT IN THE GRAPH</div><div style="font-size:34px;font-weight:600;margin-top:16px;line-height:1.45"><span class="kw">Every identifier.</span><br><span class="kw">Every relationship.</span><br><span class="kw">Every merge decision.</span></div>`, 'padding:34px 38px', {z: 5});
slideIn(kc, tG + .6, 1, .6, 400);
kc.querySelectorAll('.kw').forEach((k, i) => { rise(k, tG + .9 + i * .3, .4, 14); });
// v6 carry out: the three "kept in the graph" lines lift out and stretch into the three empty workflow slots
const tX = T - .75;
if (0) tl.to([dm, kc.in.firstElementChild], {opacity: .2, duration: .5}, tX + .1);
[...kc.querySelectorAll('.kw')].forEach((k, i) => {
  const P = [pose(960, 255, 1200, 170), pose(960, 505, 900, 170), pose(960, 755, 640, 170)][i];
  const ch = chip('border-radius:10px;background:rgba(67,164,220,.2);border:3px dashed rgba(67,164,220,1)');
  morph(ch, k, P, tX + i * .05, .7, 'power3.inOut', 30);
  tl.fromTo(ch, {opacity: 0}, {opacity: 1, duration: .06, immediateRender: true}, tX + i * .05); tl.to(k, {opacity: 0, duration: .1}, tX + i * .05 + .03);
  tl.to(ch, {borderRadius: '85px', background: 'rgba(67,164,220,.2)', borderColor: 'rgba(67,164,220,.9)', duration: .55}, tX + .15);
});
closeMove('rise');
finish();
