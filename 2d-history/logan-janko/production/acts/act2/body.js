// LJ act 2 - The Walk-off: Bobby Lee episode Nov 2022, George walks out; his account (grabbing, egged on, 'didn't care'); apology went to the guest;
// Bobby later apologises to George himself + offers a comedy slot; back on Impaulsive it stays a punchline.
// Plates: podcast (x4, reframed), stage_blue (dressed live as a comedy club: red curtain + stage deck).
for (const n of ['podcast', 'stage_blue']) K.load(n, PL + n + '.jpg');
// ---- shared helpers copied from jack-doherty/production/acts/_helpers/helpers.js ----
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const ease = (lt, t0, a, b, d = .8) => a + (b - a) * E.io(K.seg(lt, t0, t0 + d));
const card = (c, t, lt, o = {}) => K.card(c, t, lt, Object.assign({}, o, { px: Math.min(48, o.px ?? 42), until: o.until ?? (o.at ?? 0) + 3.6 }));
const dateTag = (c, s, x, y, lt, t0, px = 40, until = 99) => { const a = E.back(K.seg(lt, t0, t0 + .35)) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.rotate(-.03); c.font = `${px}px Anton`; const w = c.measureText(s).width + 36; c.fillStyle = '#f4ead2'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -px * .75, w, px * 1.5, 6); c.fill(); c.stroke(); txt(c, s, 0, 0, px, '#8a2a1a', 'center', 'Anton'); c.restore(); };
const ntag = (c, x, y, text, a = 1, o = {}) => { a = K.clamp(a); if (a <= 0) return; const px = o.px ?? 34; c.save(); c.globalAlpha = Math.min(1, a * 1.4); c.translate(x, y); c.scale(.7 + .3 * a, .7 + .3 * a);
  c.font = `${px}px Anton`; const w = c.measureText(text).width + px * .9, h = px * 1.45; c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, -w / 2 + 4, -h / 2 + 5, w, h, h / 2); c.fill();
  c.fillStyle = o.bg || GOLD; rr(c, -w / 2, -h / 2, w, h, h / 2); c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); txt(c, text, 0, 2, px, o.col || INK, 'center', 'Anton'); c.restore(); };
const nameOn = (lt, t0, d = 3.2) => pop(lt, t0, .4) * (1 - K.seg(lt, t0 + d, t0 + d + .4));
const dust = (c, lt, n, col, x0, w, y0, h) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * 14 * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.12 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
const unscale = cc => { const m = cc.getTransform(); cc.setTransform(Math.hypot(m.a, m.b), 0, 0, Math.hypot(m.c, m.d), m.e, m.f); };
const bubble = (c, s, x, y, lt, t0, until = 99, px = 38, tx = null, ty = null) => { const a = E.back(K.seg(lt, t0, t0 + .3)) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.font = `${px}px Anton`; const lines = s.split('\n'), w = Math.max(...lines.map(l => c.measureText(l).width)) + 50, h = lines.length * px * 1.2 + 30;
  c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -w / 2, -h / 2, w, h, 24); c.fill(); c.stroke(); if (tx != null) { c.beginPath(); c.moveTo(-18, h / 2 - 3); c.lineTo((tx - x) / a, (ty - y) / a); c.lineTo(18, h / 2 - 3); c.fill(); c.stroke(); c.fillRect(-16, h / 2 - 8, 32, 8); }
  lines.forEach((l, i) => txt(c, l, 0, -h / 2 + 15 + px * .6 + i * px * 1.2, px, INK, 'center', 'Anton')); c.restore(); };
// ---- LJ kit guards: THE BILL + claim tags (fallbacks until lj_kit has them) ----
const billFB = (c, lt, lines, o = {}) => { const al = o.alpha ?? 1; if (al <= 0) return; const vis = lines.filter(l => lt >= (l.t ?? -9)); const W = 340, x = 1700, y0 = 30, lh = 34, H = 70 + vis.length * lh + 20;
  c.save(); c.globalAlpha = al; c.translate(x, y0); c.rotate(.015); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(-W / 2 + 6, 6, W, H); c.fillStyle = '#fbf8ef'; c.fillRect(-W / 2, 0, W, H);
  c.beginPath(); for (let k = 0; k <= 17; k++) c.lineTo(-W / 2 + k * W / 17, H + (k % 2 ? 9 : 0)); c.lineTo(W / 2, H); c.fill(); txt(c, 'THE BILL', 0, 30, 30, INK, 'center', 'Anton'); c.fillStyle = '#bbb'; c.fillRect(-W / 2 + 18, 54, W - 36, 2);
  vis.forEach((l, i) => { const u = K.clamp((lt - (l.t ?? -9)) / .35), fl = l.flash != null ? Math.max(0, 1 - Math.abs(lt - l.flash - .4) / .8) : 0; c.save(); c.globalAlpha = al * u; if (fl > 0) { c.fillStyle = `rgba(226,52,46,${.35 * fl * (.6 + .4 * Math.sin(lt * 18))})`; c.fillRect(-W / 2 + 8, 70 + i * lh - 15, W - 16, 30); }
    txt(c, l.text, -W / 2 + 20, 72 + i * lh, 24, l.red || fl > .3 ? '#c0201a' : '#2a2a2a', 'left', 'Oswald'); c.restore(); }); c.restore(); };
const BILL = (lines, o = {}) => (c, lt) => (LJ.bill || billFB)(c, lt, lines, o);
const CLAIMS = { GEORGE: "GEORGE'S ACCOUNT", MARK: "MARK'S ACCOUNT", LOGAN: "LOGAN'S VERSION" };
const claim = (c, x, y, s, who, lt, t0) => { if (lt < t0) return; if (LJ.claim) return LJ.claim(c, x, y, s, who, lt - t0); KS.claimTag(c, x, y, s, CLAIMS[who] || who, K.clamp((lt - t0) / .4)); };
const ACT0_BILL = () => [{ text: 'GEORGE: $5,000/MONTH', t: -9 }, { text: 'FAITH: "SILLY"', t: -9 }, { text: 'WALK-OFF: PUNCHLINE', t: -9 }, { text: 'MARK: A CLOSET', t: -9 }, { text: 'BUYERS: ???', t: -9 }];
// podcast dressing: plain glowing IMPAULSIVE sign, LED strip, monitor flicker (plate px)
const podDress = (c, lt, o = {}) => { const sx = o.sx ?? 1280, sy = o.sy ?? 430; TW.glow(c, sx, sy, 420, '255,90,200', .22 + .05 * Math.sin(lt * 3)); c.save(); c.fillStyle = 'rgba(20,8,30,.75)'; rr(c, sx - 300, sy - 60, 600, 120, 18); c.fill(); c.strokeStyle = `rgba(255,120,220,${.8 + .2 * Math.sin(lt * 5)})`; c.lineWidth = 5; c.stroke();
  c.shadowColor = '#ff6ad8'; c.shadowBlur = 24; txt(c, 'IMPAULSIVE', sx, sy + 4, 74, '#ffe6fa', 'center', 'Anton'); c.restore();
  for (let k = 0; k < 24; k++) { c.fillStyle = `hsla(${(k * 15 + lt * 80) % 360},90%,60%,.55)`; c.fillRect(740 + k * 46, 1000, 30, 8); }
  TW.glow(c, 1280, 1000, 600, '180,80,255', .12); dust(c, lt, 26, '255,200,255', 0, 2560, 100, 1000); };
// podcast chair: seat top at y (fig y), floor at fl; spin turns the back
const chair = (c, x, y, fl, spin = 0, dim = 0) => { c.save(); c.fillStyle = '#26222c'; c.strokeStyle = INK; c.lineWidth = 5; const k = Math.cos(spin); c.save(); c.translate(x, y); c.scale(k || .02, 1); rr(c, -70, -230, 140, 200, 26); c.fill(); c.stroke(); c.restore();
  rr(c, x - 90, y - 10, 180, 34, 12); c.fill(); c.stroke(); c.fillRect(x - 9, y + 24, 18, fl - y - 34); c.strokeRect(x - 9, y + 24, 18, fl - y - 34); c.beginPath(); c.ellipse(x, fl - 6, 80, 14, 0, 0, 7); c.fill(); c.stroke();
  if (dim) { c.fillStyle = `rgba(0,0,0,${dim})`; c.fillRect(x - 100, y - 240, 200, fl - y + 260); } c.restore(); };
const mic = (c, x, y, lt, k = 0) => { c.save(); c.strokeStyle = '#18181c'; c.lineWidth = 9; c.beginPath(); c.moveTo(x, 1010); c.lineTo(x + 40, y + 70); c.lineTo(x + 10, y); c.stroke(); c.fillStyle = '#2a2a32'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, x - 18, y - 50, 40, 70, 18); c.fill(); c.stroke(); TW.glow(c, x + 2, y + 30, 14, '255,60,60', .5 + .4 * Math.sin(lt * 4 + k)); c.restore(); };
// laugh-track meter, screen space
const laughMeter = (c, x, y, v, lt, a = 1) => { if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(14,10,20,.85)'; c.strokeStyle = '#fff'; c.lineWidth = 4; rr(c, x - 40, y - 230, 80, 260, 14); c.fill(); c.stroke(); const n = 10; for (let k = 0; k < n; k++) { const on = k < v * n; c.fillStyle = on ? (k > 7 ? '#ff3a3a' : k > 4 ? '#f2c14a' : '#4ad86a') : 'rgba(255,255,255,.1)'; rr(c, x - 28, y - k * 24, 56, 18, 4); c.fill(); }
  txt(c, 'LAUGHS', x, y + 60, 26, '#fff', 'center', 'Anton'); if (v > .95) txt(c, 'MAX', x, y - 262 + Math.sin(lt * 14) * 3, 30, '#ff3a3a', 'center', 'Anton'); c.restore(); };

// ---- act 2 helpers ----
const FL2 = 1250, SEAT2 = 1100;
const gest2 = (lt, k = 0) => ({ shR: 95 + 35 * Math.sin(lt * 5.5 + k), elR: -40 + 30 * Math.sin(lt * 7 + k), shL: 60 + 25 * Math.sin(lt * 4.3 + k + 1), elL: -60 });
const clap2 = (lt, k = 0) => { const b = Math.abs(Math.sin(lt * 9 + k)); return { shL: 70, elL: -100 + 25 * b, shR: 70, elR: -100 + 25 * b }; };
// hand-shaped icon (no contact) + red warning badge
const handIcon2 = (c, x, y, s, lt) => { c.save(); c.translate(x, y + Math.sin(lt * 3) * 8); c.scale(s, s); c.fillStyle = 'rgba(255,255,255,.92)'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -40, -20, 80, 70, 20); c.fill(); c.stroke(); for (let k = 0; k < 4; k++) { rr(c, -38 + k * 20, -70, 17, 60, 8); c.fill(); c.stroke(); } rr(c, 30, -10, 40, 18, 9); c.fill(); c.stroke();
  const p = 1 + .15 * Math.sin(lt * 8); c.translate(55, -70); c.scale(p, p); c.fillStyle = '#e2342e'; c.beginPath(); c.moveTo(0, -38); c.lineTo(36, 26); c.lineTo(-36, 26); c.closePath(); c.fill(); c.stroke(); txt(c, '!', 0, 6, 40, '#fff', 'center', 'Anton'); c.restore(); };
// edit-suite timeline panel, screen space
const timeline2 = (c, x, y, a, lt, ph) => { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(.85 + .15 * a, .85 + .15 * a); const W = 900, H = 230; c.fillStyle = '#15151c'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, -W / 2, -H / 2, W, H, 14); c.fill(); c.stroke();
  txt(c, 'EDIT · EP. NOV 2022', -W / 2 + 24, -H / 2 + 26, 24, '#9a9ab0', 'left', 'Oswald'); const cl = [['INTRO', '#4a6aa8', 120], ['BOBBY BIT', '#6a4aa8', 210], ['GEORGE LEAVES', '#d8342e', 230], ['LAUGHS', '#4a8a5a', 170], ['ADS', '#6a6a72', 110]]; let cx = -W / 2 + 24;
  cl.forEach(([n, col, w]) => { c.fillStyle = col; rr(c, cx, -30, w - 8, 70, 8); c.fill(); if (n === 'GEORGE LEAVES') { c.strokeStyle = '#fff'; c.lineWidth = 3 + 2 * Math.sin(lt * 8); c.stroke(); } txt(c, n, cx + (w - 8) / 2, 6, 22, '#fff', 'center', 'Anton'); cx += w; });
  for (let k = 0; k < 60; k++) { c.fillStyle = '#3a8a6a'; const h = 6 + 18 * Math.abs(Math.sin(k * 1.7 + lt)); c.fillRect(-W / 2 + 24 + k * 14, 70 - h / 2, 8, h); }
  const px = -W / 2 + 24 + (W - 48) * ph; c.strokeStyle = '#ffd23a'; c.lineWidth = 4; c.beginPath(); c.moveTo(px, -H / 2 + 44); c.lineTo(px, H / 2 - 10); c.stroke(); c.fillStyle = '#ffd23a'; c.beginPath(); c.moveTo(px - 12, -H / 2 + 44); c.lineTo(px + 12, -H / 2 + 44); c.lineTo(px, -H / 2 + 60); c.fill(); c.restore(); };
// pink SORRY ribbon flying from (x0,y0) to (x1,y1) over u
const ribbon2 = (c, x0, y0, x1, y1, u, lt) => { if (u <= 0) return; const e = E.io(K.clamp(u)), x = x0 + (x1 - x0) * e, y = y0 + (y1 - y0) * e - Math.sin(e * Math.PI) * 160; c.save(); c.translate(x, y); c.rotate(Math.sin(lt * 6) * .08);
  c.fillStyle = '#ff7ab8'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); for (let k = 0; k <= 20; k++) c.lineTo(-170 + k * 17, Math.sin(lt * 9 + k * .6) * 10 - 28); for (let k = 20; k >= 0; k--) c.lineTo(-170 + k * 17, Math.sin(lt * 9 + k * .6) * 10 + 28); c.closePath(); c.fill(); c.stroke(); txt(c, 'SORRY', 0, Math.sin(lt * 9 + 6) * 10 + 2, 40, '#fff', 'center', 'Anton'); c.restore(); };
// flip ticket, screen space
const ticket2 = (c, x, y, s, u, lt) => { if (u <= 0) return; const f = Math.cos(Math.PI * (1 - E.io(K.clamp(u)))); c.save(); c.translate(x, y); c.rotate(-.04); c.scale(s * Math.abs(f) + .01, s); const back = f < 0; c.fillStyle = back ? '#c8a060' : '#fbe7b8'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -230, -90, 460, 180, 16); c.fill(); c.stroke();
  if (!back) { c.setLineDash([10, 8]); c.beginPath(); c.moveTo(120, -90); c.lineTo(120, 90); c.stroke(); c.setLineDash([]); txt(c, '✈ BOARDING PASS', -50, -54, 22, '#8a5a1a', 'center', 'Oswald'); txt(c, 'OPEN MY SHOW', -50, 4, 46, '#b0201a', 'center', 'Anton'); txt(c, 'FROM: BOBBY', -50, 54, 22, INK, 'center', 'Oswald'); txt(c, 'ADMIT', 175, -14, 24, INK, 'center', 'Anton'); txt(c, 'ONE', 175, 20, 24, INK, 'center', 'Anton'); } c.restore(); };

const tint = (c, col, a = .22) => { c.fillStyle = `rgba(${col},${a})`; c.fillRect(0, 0, 2560, 1440); };
const monitor = (c, x, y, lt, label, col) => { c.save(); c.fillStyle = '#111'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, x - 150, y - 90, 300, 180, 10); c.fill(); c.stroke(); c.fillStyle = `rgba(${col},.35)`; c.fillRect(x - 135, y - 75, 270, 150); for (let j = 0; j < 5; j++) { c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(x - 120, y - 60 + ((j * 30 + lt * 40) % 130), 70 + (j * 47) % 140, 8); } txt(c, label, x, y, 40, '#fff', 'center', 'Anton'); c.fillStyle = '#222'; c.fillRect(x - 10, y + 90, 20, 60); c.restore(); TW.glow(c, x, y, 200, col, .15); };
window.SHOTS = [
  // 2.00 podcast, wide: four chairs; Bobby gestures wildly; George stands, drops his headphones and walks out left; his empty chair spins
  { plate: 'podcast', cam: { z: [1.55, 1.75], x: [1420, 1360], y: [940, 955] }, bed: [['hum_loop', .1], ['crowd_loop', .03]], light: { dir: 1, key: 'rgba(255,140,230,.12)' },
    init: S => { const tNo = at(S, 'November'), tBo = at(S, 'Bobby'), tPa = at(S, 'Partway'), tSt = at(S, 'stood'), tWa = at(S, 'walked'), GX = 820;
      S.D.live = [(c, lt) => { podDress(c, lt); c.save(); c.translate(1640, 720); c.scale(.6, .6); monitor(c, 0, 0, lt, 'LIVE', '255,80,80'); c.restore(); mic(c, 1000, 905, lt); mic(c, 1350, 905, lt, 2); mic(c, 1700, 905, lt, 4);
          chair(c, GX, SEAT2, FL2, lt > tSt + .2 ? (lt - tSt - .2) * 7 * Math.max(0, 1 - (lt - tSt - .2) / 6) : 0); chair(c, 1170, SEAT2, FL2); chair(c, 1520, SEAT2, FL2); chair(c, 1870, SEAT2, FL2); }];
      S.D.figs = [
        { x: GX, y: FL2, s: 1.42, ...LJ.GEORGE(), pose: 'sit', facing: 1, mood: 'neutral', walk: { x0: GX, x1: -420, t0: tSt + .7, dur: 2.6 }, anim: (o, lt) => { if (lt < tSt) { o.pose = 'sit'; o.y = SEAT2; o.lean = Math.sin(lt * 1.2) * 2; o.mood = lt > tPa ? 'worried' : 'neutral'; } else if (lt < tSt + .7) { o.pose = 'stand'; o.y = SEAT2 + (FL2 - SEAT2) * E.io(K.seg(lt, tSt, tSt + .5)); o.mood = 'sad'; } else o.mood = 'sad'; } },
        { x: 1170, y: SEAT2, s: 1.36, ...LJ.BOBBY(), pose: 'sit', facing: -1, mood: 'happy', talk: [tBo, tSt], anim: (o, lt) => { o.arms = () => gest2(lt); o.lean = Math.sin(lt * 4) * 6; if (lt > tSt + .3) { o.arms = null; o.mood = 'shocked'; o.lean = 0; } } },
        { x: 1520, y: SEAT2, s: 1.42, ...LJ.LOGAN(), pose: 'sit', facing: -1, mood: 'happy', anim: (o, lt) => { o.lean = Math.sin(lt * 3) * 4; if (lt > tPa && lt < tSt) o.arms = () => clap2(lt); else o.arms = null; if (lt > tSt + .3) o.mood = 'smug'; } },
        { x: 1870, y: SEAT2, s: 1.44, ...LJ.MIKE(), pose: 'sit', facing: -1, mood: 'happy', anim: (o, lt) => { o.lean = Math.sin(lt * 3.4 + 1) * 4; if (lt > tSt + .3) o.mood = 'shocked'; } }];
      S.D.front = [(c, lt) => { // headphones: in George's lap, then dropped to the floor
          const u = K.seg(lt, tSt, tSt + .45), x = GX + 70 - 60 * u, y = SEAT2 - 20 + (FL2 - 22 - SEAT2 + 20) * E.inn(u); c.save(); c.translate(x, y); c.rotate(u * 2.4); c.strokeStyle = '#1a1a20'; c.lineWidth = 10; c.beginPath(); c.arc(0, 0, 34, Math.PI, 0); c.stroke(); c.fillStyle = '#2a2a34'; c.strokeStyle = INK; c.lineWidth = 3; rr(c, -46, -6, 22, 34, 8); c.fill(); c.stroke(); rr(c, 24, -6, 22, 34, 8); c.fill(); c.stroke(); c.restore(); },
        (c, lt) => ntag(c, 1170, 640, 'BOBBY LEE', nameOn(lt, tBo, 3.2), { px: 32 })];
      S.D.over = [BILL(ACT0_BILL(), { alpha: .5 }), (c, lt) => dateTag(c, 'NOV 2022', 220, 100, lt, tNo, 42), (c, lt) => card(c, 'THE WALK-OFF', lt, { at: tSt - .1, x: 600, y: 210, px: 48, rot: -2, bg: '#e2342e', color: '#fff', until: 99 })];
      S.D.sfx = [[.2, 'crowd_cheer', .08], [tNo, 'pop', .22], [tBo, 'drum', .2], [tBo + 1, 'crowd_cheer', .1], [tSt, 'creak', .35], [tSt + .45, 'thud', .35], [tSt + .1, 'whoosh', .25], [tSt + .7, 'footsteps', .4], [tSt + .3, 'scrape', .2]]; } },

  // 2.01 podcast, closer: hand icon + red '!' badge hovers near George (no contact); Logan and Mike laugh and clap; then the edit timeline + 'I DON'T CARE HOW YOU LOOK'
  { plate: 'podcast', cam: { z: [2.0, 2.2], x: [900, 1200], y: [970, 980] }, bed: [['hum_loop', .1]], light: { dir: -1, key: 'rgba(200,140,255,.12)' },
    init: S => { const tEx = at(S, 'explained'), tSa = at(S, 'says'), tGr = at(S, 'grabbing'), tWh = at(S, 'while'), tMi = at(S, 'Mike'), tEg = at(S, 'egged'), tWo = at(S, 'worried'), tEd = at(S, 'edit'), tTo = at(S, 'told'), tCa = at(S, 'care.');
      S.D.live = [(c, lt) => { podDress(c, lt, { sx: 1180, sy: 440 }); tint(c, '20,40,140'); monitor(c, 420, 720, lt, 'CHAT', '80,200,255'); mic(c, 900, 905, lt); mic(c, 1250, 905, lt, 2); mic(c, 1600, 905, lt, 4); chair(c, 760, SEAT2, FL2); chair(c, 1060, SEAT2, FL2); chair(c, 1420, SEAT2, FL2); chair(c, 1760, SEAT2, FL2); }];
      S.D.figs = [
        { x: 760, y: SEAT2, s: 1.42, ...LJ.GEORGE(), pose: 'sit', facing: 1, mood: 'neutral', anim: (o, lt) => { o.lean = -4 + Math.sin(lt * 1.3) * 2; if (lt > tGr) { o.mood = 'worried'; o.lean = -10 + Math.sin(lt * 2) * 2; } if (lt > tWo) o.mood = 'sad'; } },
        { x: 1060, y: SEAT2, s: 1.36, ...LJ.BOBBY(), pose: 'sit', facing: -1, mood: 'happy', anim: (o, lt) => { o.arms = () => gest2(lt, 2); o.lean = Math.sin(lt * 4) * 5; } },
        { x: 1420, y: SEAT2, s: 1.44, ...LJ.MIKE(), pose: 'sit', facing: -1, mood: 'neutral', anim: (o, lt) => { o.lean = Math.sin(lt * 2) * 3; if (lt > tWh) { o.mood = 'happy'; o.arms = () => clap2(lt, 1); o.lean = Math.sin(lt * 8) * 6; } } },
        { x: 1760, y: SEAT2, s: 1.42, ...LJ.LOGAN(), pose: 'sit', facing: -1, mood: 'neutral', talk: [tTo - .5, tCa + .3], anim: (o, lt) => { o.lean = Math.sin(lt * 2.4) * 3; if (lt > tWh) { o.mood = 'happy'; o.arms = () => clap2(lt); o.lean = Math.sin(lt * 9) * 6; } if (lt > tWo) { o.arms = null; o.mood = 'smug'; o.lean = 4; } } }];
      S.D.front = [(c, lt) => { const a = pop(lt, tGr - .3, .4) * (1 - K.seg(lt, tWo - .3, tWo)); if (a <= 0) return; c.save(); c.globalAlpha = a; handIcon2(c, 905, 880, .9, lt); c.restore(); },
        (c, lt) => ntag(c, 1420, 640, 'MIKE MAJLAK', nameOn(lt, tMi, 3), { px: 30 })];
      S.D.over = [BILL(ACT0_BILL(), { alpha: .8 }), (c, lt) => { if (lt < tWo - .3) claim(c, 300, 600, .9, 'GEORGE', lt, tSa); },
        (c, lt) => card(c, 'NO CONTACT SHOWN · RECREATION', lt, { at: tGr, x: 330, y: 680, px: 26, rot: 0, until: tWo - .3 }),
        (c, lt) => { const a = E.out(K.seg(lt, tEg, tEg + .3)) * (1 - K.seg(lt, tWo - .3, tWo)); laughMeter(c, 1820, 700, E.out(K.seg(lt, tEg, tEg + 1.6)), lt, a); },
        (c, lt) => timeline2(c, 820, 720, E.out(K.seg(lt, tWo - .2, tWo + .2)), lt, K.clamp(.2 + .5 * K.seg(lt, tWo, tCa))),
        (c, lt) => card(c, 'GEORGE: "HOW WILL THE EDIT MAKE ME LOOK?"', lt, { at: tWo, x: 760, y: 200, px: 30, rot: -1, until: tTo - .1 }),
        (c, lt) => { const a = pop(lt, tTo - .1, .35); if (a <= 0) return; PR.bubble(c, 1080, 230, a, "'I DON'T CARE HOW YOU LOOK'", { px: 40 }); claim(c, 1080, 380, .85, 'GEORGE', lt, tTo + .2); }];
      S.D.sfx = [[tEx, 'pop', .2], [tSa, 'pop', .2], [tGr - .3, 'alarm', .07], [tGr, 'tension', .25], [tEg, 'crowd_cheer', .25], [tEg + .4, 'crowd_cheer', .15], [tMi, 'pop', .15], [tWo - .2, 'whoosh', .3], [tWo + .2, 'typing', .2], [tEd, 'tick', .2], [tEd + .5, 'tick', .2], [tTo - .1, 'pop', .3], [tCa, 'thud', .3]]; } },

  // 2.02 podcast, right side: Logan stands, hand on heart, bows to a grinning Bobby; SORRY ribbon flies to Bobby; George's empty chair in shadow at the edge
  { plate: 'podcast', cam: { z: [2.1, 2.3], x: [1400, 1480], y: [980, 990] }, bed: [['hum_loop', .1]], light: { dir: 1, key: 'rgba(255,200,230,.12)' },
    init: S => { const tSh = at(S, 'show'), tAp = at(S, 'apology'), tGu = at(S, 'guest.');
      S.D.live = [(c, lt) => { podDress(c, lt, { sx: 1400, sy: 440 }); tint(c, '130,70,0', .2); monitor(c, 1960, 700, lt, 'SORRY', '255,200,90'); mic(c, 1500, 905, lt); chair(c, 920, SEAT2, FL2, 0, .55); chair(c, 1700, SEAT2, FL2); TW.glow(c, 1700, 860, 330, '255,240,200', .25 * K.seg(lt, tAp - .4, tAp) + .05); }];
      S.D.figs = [
        { x: 1150, y: FL2, s: 1.42, ...LJ.LOGAN(), pose: 'stand', facing: 1, mood: 'neutral', talk: [tSh, tGu], anim: (o, lt) => { const b = K.seg(lt, tAp - .3, tAp + .3); o.arms = () => ({ shR: 40, elR: -125, shL: 10, elL: -20 }); o.lean = 18 * E.io(b) + Math.sin(lt * 2) * 1.5; o.mood = b > .5 ? 'sad' : 'neutral'; } },
        { x: 1700, y: SEAT2, s: 1.36, ...LJ.BOBBY(), pose: 'sit', facing: -1, mood: 'happy', anim: (o, lt) => { o.lean = Math.sin(lt * 3) * 3; if (lt > tGu - .2) o.arms = () => ({ shR: 150, elR: -20, shL: 20, elL: -30 }); } }];
      S.D.front = [(c, lt) => ribbon2(c, 1220, 760, 1640, 600, K.seg(lt, tAp - .2, tGu + .2), lt)];
      S.D.over = [BILL(ACT0_BILL(), { alpha: .5 }), (c, lt) => card(c, 'SORRY... TO THE GUEST', lt, { at: tAp, x: 620, y: 220, px: 46, rot: -2, bg: '#ff7ab8', color: '#fff', until: 99 }), (c, lt) => { const a = pop(lt, .3, .4); if (a > 0) { c.save(); c.globalAlpha = a * .9; txt(c, "GEORGE'S CHAIR", 200, 560, 28, '#cfc8e0', 'center', 'Anton'); c.restore(); } }];
      S.D.sfx = [[.1, 'whoosh_soft', .2], [tAp - .2, 'whoosh', .3], [tAp, 'chime', .25], [tGu, 'crowd_cheer', .15]]; } },

  // 2.03 comedy club stage (stage_blue dressed with a red curtain + deck): George and Bobby walk in, sit and talk, then stand and shake hands; OPEN MY SHOW ticket flips
  { plate: 'stage_blue', cam: { z: [2.0, 2.2], x: [1250, 1300], y: [1000, 1010] }, bed: [['hum_loop', .08], ['crowd_loop', .05]], light: { dir: 1, key: 'rgba(255,200,150,.16)' },
    init: S => { const tMo = at(S, 'Months'), tSa = at(S, 'sat'), tRe = at(S, 'remember'), tAp = at(S, 'apologised'), tOf = at(S, 'offered'), tFl = at(S, 'fly'), tCo = at(S, 'comedy'), FL = 1240, SY = 1095;
      const sitT = tSa + .1, upT = tOf - .4;
      S.D.live = [(c, lt) => { // red curtain over the painted screen, stage deck, warm spotlight, mic stand
          c.fillStyle = '#4a0a10'; c.fillRect(0, 0, 2560, 1100); for (let k = 0; k < 34; k++) { const x = k * 78 + Math.sin(lt * .8 + k) * 4; const g = c.createLinearGradient(x, 0, x + 78, 0); g.addColorStop(0, '#6a0e16'); g.addColorStop(.5, '#b0202a'); g.addColorStop(1, '#5a0a12'); c.fillStyle = g; c.fillRect(x, 0, 80, 1100); }
          c.fillStyle = '#2a0606'; c.beginPath(); c.moveTo(0, 0); c.lineTo(2560, 0); c.lineTo(2560, 120); for (let k = 0; k <= 16; k++) c.quadraticCurveTo(2560 - k * 160 + 80, 230, 2560 - (k + 1) * 160 + 0, 120); c.fill();
          const g2 = c.createLinearGradient(0, 1100, 0, 1440); g2.addColorStop(0, '#5a3a22'); g2.addColorStop(1, '#2a180c'); c.fillStyle = g2; c.fillRect(0, 1100, 2560, 340); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 3; for (let k = 0; k < 30; k++) { c.beginPath(); c.moveTo(k * 90, 1100); c.lineTo(k * 90 - 200, 1440); c.stroke(); }
          c.save(); c.globalAlpha = .18 + .03 * Math.sin(lt * 1.5); c.fillStyle = '#ffe8b0'; c.beginPath(); c.moveTo(1180, 0); c.lineTo(1380, 0); c.lineTo(1700, FL + 20); c.lineTo(860, FL + 20); c.closePath(); c.fill(); c.restore(); TW.glow(c, 1280, FL, 520, '255,220,160', .3);
          c.save(); c.fillStyle = '#f2c14a'; rr(c, 1080, 230, 400, 90, 14); c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); txt(c, 'COMEDY NIGHT', 1280, 278, 54, '#4a0a10', 'center', 'Anton'); c.restore();
          for (let k = 0; k < 14; k++) TW.glow(c, 120 + k * 180, 160, 22, '255,220,140', .5 + .4 * Math.sin(lt * 3 + k));
          if (lt < upT + .3) for (const sx of [1110, 1450]) { c.fillStyle = '#1c1c22'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, sx - 70, SY - 4, 140, 24, 8); c.fill(); c.stroke(); c.fillRect(sx - 50, SY + 18, 12, FL - SY - 18); c.fillRect(sx + 38, SY + 18, 12, FL - SY - 18); }
          c.strokeStyle = '#18181c'; c.lineWidth = 8; c.beginPath(); c.moveTo(1890, FL); c.lineTo(1890, 830); c.stroke(); c.fillStyle = '#2a2a32'; c.beginPath(); c.ellipse(1890, FL - 4, 60, 12, 0, 0, 7); c.fill(); rr(c, 1872, 790, 36, 60, 16); c.fill(); }];
      const sitter = (x0, xs, xh, face, inT) => (o, lt) => { if (lt < inT) return; if (lt < upT) { const u = K.seg(lt, sitT - .5, sitT); o.pose = u > 0 ? 'sit' : 'stand'; o.x = xs; o.y = u > 0 ? FL - (FL - SY) * E.io(u) : FL; o.facing = face; o.lean = Math.sin(lt * 1.6) * 3; }
        else { const u = K.seg(lt, upT, upT + .5); o.y = SY + (FL - SY) * E.io(u); o.pose = 'stand'; o.x = xs + (xh - xs) * E.io(K.seg(lt, upT + .4, tOf + .5)); o.facing = face; if (lt > tOf + .4) { o.pose = 'reach'; } } };
      S.D.figs = [
        { x: -300, y: FL, s: 1.42, ...LJ.GEORGE(), facing: 1, mood: 'neutral', walk: { x0: -300, x1: 1110, t0: .1, dur: Math.max(1, sitT - .7) }, anim: (o, lt) => { sitter(-300, 1110, 1150, 1, sitT - .55)(o, lt); if (lt > tAp) o.mood = 'happy'; } },
        { x: 2800, y: FL, s: 1.34, ...LJ.BOBBY(), facing: -1, mood: 'worried', walk: { x0: 2800, x1: 1450, t0: .3, dur: Math.max(1, sitT - .9) }, talk: [tRe - .3, tCo + .4], anim: (o, lt) => { sitter(2800, 1450, 1390, -1, sitT - .55)(o, lt); if (lt > tAp && lt < tOf) o.lean = 14; if (lt > tOf) o.mood = 'happy'; } }];
      S.D.front = [(c, lt) => ntag(c, 1450, 1060, 'BOBBY LEE', nameOn(lt, tSa, 2.6), { px: 30 }), (c, lt) => { const u = K.seg(lt, tOf + .4, tOf + .7); if (u > 0 && u < 1) TW.sparkle(c, 1270, 900, lt * 3, 1); }];
      S.D.over = [BILL(ACT0_BILL(), { alpha: .8 }), (c, lt) => dateTag(c, 'MONTHS LATER', 240, 100, lt, tMo, 40),
        (c, lt) => bubble(c, "\"I DON'T REMEMBER IT...\nBUT I'M SORRY.\"", 960, 170, lt, tRe - .2, tOf, 34, 1230, 330),
        (c, lt) => { const u = K.seg(lt, tFl - .2, tFl + .5); ticket2(c, 380, 300, .9, u, lt); },
        (c, lt) => card(c, 'THE GUEST SAID SORRY', lt, { at: tAp, x: 400, y: 560, px: 40, rot: -2, bg: GOLD, until: tFl - .2 })];
      S.D.sfx = [[.1, 'footsteps', .35], [.3, 'footsteps', .25], [tMo, 'pop', .2], [sitT - .3, 'creak', .25], [tRe - .2, 'pop', .2], [tAp, 'chime', .25], [upT, 'creak', .25], [tOf + .5, 'hit', .2], [tFl - .2, 'whoosh', .35], [tFl + .2, 'paper', .3], [tCo, 'crowd_cheer', .2]]; } },

  // 2.04 back on the podcast: Logan and Mike point at George's empty chair and laugh; the laugh meter maxes out; THE BILL flashes WALK-OFF: PUNCHLINE; slow push on the empty chair
  { plate: 'podcast', cam: { z: [1.55, 1.7], x: [1260, 1330], y: [960, 980] }, bed: [['hum_loop', .1], ['crowd_loop', .05]], light: { dir: -1, key: 'rgba(255,120,220,.14)' },
    init: S => { const tFi = at(S, 'fixed'), tBa = at(S, 'Back'), tIm = at(S, 'Impaulsive'), tWa = at(S, 'walk-off'), tPu = at(S, 'punchline.');
      S.D.live = [(c, lt) => { podDress(c, lt); tint(c, '140,0,30', .2); mic(c, 1250, 905, lt); mic(c, 1550, 905, lt, 4); const sp = .2 + .25 * K.seg(lt, tBa, tWa); chair(c, 820, SEAT2, FL2, 0, .15); TW.glow(c, 820, 950, 260, '255,240,200', sp); chair(c, 1400, SEAT2, FL2); chair(c, 1700, SEAT2, FL2); }];
      const laugh = k => (o, lt) => { if (lt > tBa) { o.pose = 'sit'; o.arms = () => ({ shR: 95, elR: -5, shL: 40, elL: -110 + 20 * Math.abs(Math.sin(lt * 9 + k)) }); o.mood = 'happy'; o.lean = Math.sin(lt * 10 + k) * 7; } else { o.lean = Math.sin(lt * 2 + k) * 3; } };
      S.D.figs = [
        { x: 1400, y: SEAT2, s: 1.44, ...LJ.MIKE(), pose: 'sit', facing: -1, mood: 'neutral', anim: laugh(0) },
        { x: 1700, y: SEAT2, s: 1.42, ...LJ.LOGAN(), pose: 'sit', facing: -1, mood: 'neutral', anim: laugh(1.4) }];
      S.D.front = [(c, lt) => { const a = pop(lt, tWa - .3, .4); if (a <= 0) return; c.save(); c.globalAlpha = a; txt(c, '(EMPTY)', 820, 1040, 34, '#ffd0f0', 'center', 'Anton'); c.restore(); }];
      const L = ACT0_BILL(); L[2] = Object.assign({}, L[2], { flash: tWa, red: true });
      S.D.over = [BILL(L, { alpha: .9 }), (c, lt) => card(c, 'ONE CONVERSATION', lt, { at: tFi, x: 520, y: 200, px: 42, rot: -2, bg: GOLD, until: tBa + .3 }),
        (c, lt) => card(c, 'STILL A PUNCHLINE', lt, { at: tWa, x: 560, y: 220, px: 48, rot: 2, bg: '#e2342e', color: '#fff', until: 99 }),
        (c, lt) => laughMeter(c, 1820, 700, E.out(K.seg(lt, tBa, tPu)), lt, E.out(K.seg(lt, tBa - .3, tBa)))];
      S.D.sfx = [[tFi, 'chime', .2], [tBa, 'crowd_cheer', .3], [tIm, 'crowd_cheer', .2], [tWa, 'alarm', .06], [tWa + .1, 'paper', .3], [tPu, 'drum', .3], [tPu + .2, 'crowd_cheer', .3]]; } }
];
