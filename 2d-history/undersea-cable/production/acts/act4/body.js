// QA fix v2: Finnish judges wear no wig (Helsinki District Court).
const FIJUDGE = () => { const o = UC.JUDGE(); o.look = Object.assign({}, o.look, { uc: Object.assign({}, o.look.uc, { wig: false }) }); return o; };
// UC act 4 - You Cut It: OTDR finds you, rerouting, Red Sea 2025, 1929 avalanche, Tonga 2022 (x2), Shetland 2022, Eagle S 2024, Fitburg verdict 2026, Perth 2026, ~200 faults a year.
// Plates: control_room, worldmap (x3: SW England tight, Red Sea push/pull, full world), seabed, ocean_day, tonga_street, harbour (stand-in: landing_station), ocean_night (x2: wide tanker, tight on the city for fireworks), courtroom, perth_coast.
const HB = 'harbour';
for (const n of ['control_room', 'worldmap', 'seabed', 'ocean_day', 'tonga_street', HB, 'landing_station', 'ocean_night', 'courtroom', 'perth_coast']) K.load(n, PL + n + '.jpg');
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/), i = Math.max(0, T.indexOf(w.split(' ')[0])), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const ntag = (c, name, x, y, lt, t0, opts = {}) => { const a = pop(lt, t0, .4), o = 1 - K.seg(lt, (opts.until ?? 999) - .3, opts.until ?? 999); if (a <= 0 || o <= 0) return; const px = opts.px ?? 38; c.save(); c.globalAlpha = o; c.translate(x, y); c.scale(a, a); c.rotate(opts.rot ?? -.02); c.font = `${px}px Anton`;
  const w = c.measureText(name).width + px * .9, h = px * 1.45; c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -w / 2 + 6, -h / 2 + 6, w, h, 10); c.fill(); c.fillStyle = opts.bg || GOLD; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -h / 2, w, h, 10); c.fill(); c.stroke(); txt(c, name, 0, 2, px, opts.col || INK, 'center', 'Anton'); c.restore(); };
const warn = (c, s, x, y, lt, t0, until) => ntag(c, s, x, y, lt, t0, { bg: '#e2342e', col: '#fff', px: 30, rot: .03, until });
const dust = (c, lt, n, col, x0, w, y0, h, sp = 14) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * sp * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.14 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
const fall = (c, lt, n, col, x0, w, y0, h, v = 60, r = 4) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 211.7 + Math.sin(lt * .8 + k) * 30) % w, y = y0 + (k * 97.3 + lt * v * (.7 + (k % 4) * .15)) % h; c.fillStyle = `rgba(${col},${.35 + .25 * (k % 3) / 2})`; c.beginPath(); c.arc(x, y, r * (.6 + (k % 3) * .3), 0, 7); c.fill(); } };
const unscale = cc => { const m = cc.getTransform(); cc.setTransform(Math.hypot(m.a, m.b), 0, 0, Math.hypot(m.c, m.d), m.e, m.f); };
const HPHONE = (s = 1, col = '#9ad8ff') => ({ near: cc => { cc.save(); unscale(cc); cc.scale(s, s); cc.fillStyle = '#1a1a22'; cc.strokeStyle = INK; cc.lineWidth = 3; rr(cc, -14, -30, 28, 52, 6); cc.fill(); cc.stroke(); cc.fillStyle = col; cc.fillRect(-10, -25, 20, 40); cc.restore(); } });
// snip HUD rolling from a -> b starting at t0 (slides in from the right first)
const hud = (c, lt, a, b, t0, dur = .6, clock) => { const sl = E.out(K.seg(lt, t0 - 1.2, t0 - .6)); c.save(); c.translate((1 - sl) * 420, 0); UC.snipHUD(c, a + (b - a) * E.io(K.seg(lt, t0, t0 + dur)), lt, clock ? { clock } : {}); c.restore(); };
// polyline helpers (map cables)
const plen = P => { let L = 0; for (let i = 1; i < P.length; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return L; };
const ppt = (P, u) => { let L = plen(P) * K.clamp(u), i = 1; for (; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (L <= d) { const f = L / d; return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * f, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f]; } L -= d; } return P[P.length - 1]; };
const mline = (c, P, lt, o = {}) => { const draw = o.draw ?? 1; if (draw <= 0) return; c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; const n = Math.max(2, Math.ceil(40 * draw)); c.beginPath(); for (let k = 0; k <= n; k++) { const p = ppt(P, draw * k / n); k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }
  if (o.dash) c.setLineDash(o.dash); c.strokeStyle = 'rgba(20,14,8,.55)'; c.lineWidth = (o.w ?? 7) + 5; c.stroke(); c.strokeStyle = o.col || '#2a6cd6'; c.lineWidth = o.w ?? 7; c.stroke(); c.setLineDash([]);
  if (o.flow) { const L = plen(P), nd = o.nd ?? Math.max(3, Math.round(L / 60)); for (let k = 0; k < nd; k++) { const u = ((lt * o.flow * 60 / L) + k / nd) % 1; if (u > draw || (o.stop != null && u > o.stop)) continue; const p = ppt(P, u); TW.glow(c, p[0], p[1], 16, '255,240,160', .7); c.fillStyle = o.dot || '#fff6b0'; c.beginPath(); c.arc(p[0], p[1], o.dr ?? 5, 0, 7); c.fill(); } } c.restore(); };
const snapFx = (c, x, y, lt, t0, s = 1) => { const p = lt - t0; if (p < 0 || p > 1.2) return; c.save(); c.globalAlpha = 1 - p / 1.2; TW.glow(c, x, y, 90 * s, '255,120,60', .9); c.strokeStyle = '#fff2a0'; c.lineWidth = 4 * s; for (let k = 0; k < 8; k++) { const a = k * .785 + .3, r0 = 14 * s + p * 40 * s, r1 = r0 + 26 * s; c.beginPath(); c.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); c.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); c.stroke(); } c.restore(); };
const xMark = (c, x, y, r, u) => { if (u <= 0) return; c.save(); c.strokeStyle = '#e2342e'; c.lineCap = 'round'; c.lineWidth = r * .32; const a = Math.min(1, u * 2), b = K.clamp(u * 2 - 1); c.beginPath(); c.moveTo(x - r, y - r); c.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); if (b > 0) { c.moveTo(x + r, y - r); c.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); } c.stroke(); c.restore(); };
const pin = (c, x, y, s, col = '#e2342e', a = 1) => { if (a <= 0) return; c.save(); c.translate(x, y); c.scale(s * a, s * a); c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(4, 2, 10, 4, 0, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -30); c.stroke(); c.fillStyle = col; c.beginPath(); c.arc(0, -36, 13, 0, 7); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.arc(-4, -40, 4, 0, 7); c.fill(); c.restore(); };
const shipL = (c, x, y, s, t, kind, o) => { c.save(); c.translate(x, 0); c.scale(-1, 1); UC.ship(c, 0, y, s, t, kind, o); c.restore(); };
const waves = (c, lt, y0, y1, n, col = '255,255,255', a = .25) => { c.save(); c.strokeStyle = `rgba(${col},${a})`; c.lineWidth = 3; for (let k = 0; k < n; k++) { const y = y0 + (y1 - y0) * (k / n), x = (k * 331 + lt * (30 + k % 5 * 8)) % 2800 - 120, w = 60 + (k % 4) * 30; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y - 8 - 4 * Math.sin(lt * 2 + k), x + w, y); c.stroke(); } c.restore(); };
// inset circle (screen space) with a custom scene inside
const inset = (c, x, y, r, a, fn) => { if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.arc(8, 10, r, 0, 7); c.fill(); c.save(); c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip(); fn(c); c.restore(); c.strokeStyle = '#fff'; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, r + 5, 0, 7); c.stroke(); c.restore(); };
const seaBox = (c, w, h, lt, top = '#0e5a6a', bot = '#03161e') => { const g = c.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(-w / 2, -h / 2, w, h); for (let k = 0; k < 14; k++) { c.fillStyle = 'rgba(220,240,255,.25)'; c.fillRect(-w / 2 + (k * 97 + lt * 8) % w, -h / 2 + (k * 61 + lt * 14) % h, 3, 3); } };
const gauge = (c, x, y, r, v, label) => { c.save(); c.translate(x, y); c.fillStyle = 'rgba(12,14,20,.85)'; c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, r, Math.PI, 0); c.lineTo(r, 16); c.lineTo(-r, 16); c.closePath(); c.fill(); c.stroke();
  [['#4ad86a', 1, .62], ['#f2c14a', .62, .3], ['#e2342e', .3, 0]].forEach(([col, a, b]) => { c.strokeStyle = col; c.lineWidth = 12; c.beginPath(); c.arc(0, 0, r - 14, Math.PI + (1 - a) * Math.PI, Math.PI + (1 - b) * Math.PI); c.stroke(); });
  const ang = Math.PI + (1 - v) * Math.PI; c.strokeStyle = '#fff'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(ang) * (r - 22), Math.sin(ang) * (r - 22)); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 7, 0, 7); c.fill();
  txt(c, label, 0, 42, 26, '#fff', 'center', 'Anton'); c.restore(); };
const cloudIcon = (c, x, y, s, lt, sweat) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#dfe6f0'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.arc(-40, 0, 36, 0, 7); c.arc(0, -22, 46, 0, 7); c.arc(44, 0, 34, 0, 7); c.fill(); c.stroke();
  c.fillStyle = INK; c.beginPath(); c.arc(-16, -8, 5, 0, 7); c.arc(16, -8, 5, 0, 7); c.fill(); c.lineWidth = 4; c.beginPath(); c.arc(0, 16, 12, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
  if (sweat > 0) for (let k = 0; k < 3; k++) { const ph = (lt * 1.2 + k / 3) % 1; c.globalAlpha = sweat * (1 - ph); c.fillStyle = '#6ac0ff'; c.beginPath(); c.ellipse(52 + k * 10, -30 + ph * 60, 6, 9, 0, 0, 7); c.fill(); } c.restore(); };
const fireworks = (c, lt, x0, w, y0, h, rate = .8) => { for (let k = 0; k < 7; k++) { const ph = (lt * rate * (.8 + (k % 3) * .15) + k * .37) % 1; const x = x0 + (k * 397) % w, y = y0 + (k * 151) % h, col = ['255,90,90', '255,220,90', '120,200,255', '200,120,255', '120,255,160'][k % 5];
  if (ph < .25) { c.fillStyle = `rgba(${col},.9)`; c.beginPath(); c.arc(x, y + (1 - ph / .25) * 300, 4, 0, 7); c.fill(); continue; } const p = (ph - .25) / .75, r = 30 + 150 * E.out(p); TW.glow(c, x, y, r * 1.4, col, .35 * (1 - p)); c.fillStyle = `rgba(${col},${1 - p})`; for (let j = 0; j < 16; j++) { const a = j * .3927; c.beginPath(); c.arc(x + Math.cos(a) * r, y + Math.sin(a) * r + p * p * 40, 4, 0, 7); c.fill(); } } };

// map anchor points on the worldmap plate
const UKC = [1168, 458], JED = [1466, 650];

window.SHOTS = [
  // 4.00 landing-station control room: operator at the desk; OTDR pulse runs out to the break and echoes back; distance rolls; pin drops on the frogman; alarm beacon
  { plate: 'control_room', cam: { z: [1.12, 1.24], x: [1180, 1230], y: [800, 780] }, bed: [['hum_loop', .14], ['office_loop', .05]], light: { dir: 1, key: 'rgba(120,180,255,.12)' },
    init: S => { const tBa = at(S, 'Bad'), tKn = at(S, 'know'), tGl = at(S, 'glass'), tBo = at(S, 'bounces'), tTi = at(S, 'Time'), tRe = at(S, 'return,'), tEx = at(S, 'exactly'), tBr = at(S, 'break'), FL = 1250;
      const echoU = lt => { if (lt < tBo - .8) return null; const p = ((lt - (tBo - .8)) / 2.4) % 1; return p; };
      S.D.figs = [{ x: 620, y: FL, s: 1.5, ...UC.OPERATOR(0), pose: 'sit', facing: 1, mood: 'neutral', anim: (o, lt) => { o.lean = 6 + Math.sin(lt * 1.3) * 2; if (lt > tEx) { o.pose = 'point'; o.mood = 'happy'; o.lean = 0; } } },
        { x: 1900, y: FL, s: 1.5, ...UC.OPERATOR(1), facing: -1, mood: 'neutral', walk: { x0: 2700, x1: 1900, t0: tKn, dur: 2.6 }, anim: (o, lt) => { if (o.pose === 'walk') return; o.lean = Math.sin(lt * 1.2) * 2; o.pose = lt > tBr ? 'point' : 'think'; if (lt > tBr) o.mood = 'shocked'; } }];
      S.D.live = [(c, lt) => { // chair under the seated operator
          c.fillStyle = '#20242c'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, 470, 940, 60, 190, 14); c.fill(); c.stroke(); rr(c, 500, 1090, 230, 34, 10); c.fill(); c.stroke(); c.fillRect(605, 1124, 16, 100); rr(c, 520, 1220, 190, 14, 6); c.fill();
          // screen B: OTDR trace
          const X0 = 930, X1 = 1630, Y = 400; c.save(); c.fillStyle = '#04121c'; c.fillRect(905, 185, 750, 410); c.strokeStyle = 'rgba(80,200,255,.18)'; c.lineWidth = 1; for (let k = 0; k < 15; k++) { c.beginPath(); c.moveTo(905 + k * 50, 185); c.lineTo(905 + k * 50, 595); c.stroke(); }
          txt(c, 'SHORE', X0, 230, 24, '#9fe0ff', 'left', 'Oswald'); txt(c, 'CABLE  >>>', X1, 230, 24, '#9fe0ff', 'right', 'Oswald'); c.strokeStyle = '#3ad0ff'; c.lineWidth = 4; c.beginPath(); c.moveTo(X0, Y); const brk = X0 + (X1 - X0) * .72; c.lineTo(brk, Y + 40); c.stroke();
          if (lt > tGl) { c.strokeStyle = '#ff5a4a'; c.lineWidth = 4; c.beginPath(); c.moveTo(brk, Y + 40); c.lineTo(brk + 6, Y - 110); c.lineTo(brk + 14, Y + 140); c.stroke(); }
          const p = echoU(lt); if (p != null) { const x = p < .5 ? X0 + (brk - X0) * p * 2 : brk - (brk - X0) * (p - .5) * 2, col = p < .5 ? '255,255,255' : '255,120,90'; TW.glow(c, x, Y + 40 * (x - X0) / (brk - X0), 40, col, .9); c.fillStyle = `rgb(${col})`; c.beginPath(); c.arc(x, Y + 40 * (x - X0) / (brk - X0), 9, 0, 7); c.fill(); }
          if (lt > tTi) { c.strokeStyle = '#f2c14a'; c.setLineDash([10, 8]); c.lineWidth = 3; c.beginPath(); c.moveTo(X0, 540); c.lineTo(brk, 540); c.stroke(); c.setLineDash([]); const km = Math.round(1240 * E.out(K.seg(lt, tTi, tEx))); txt(c, km.toLocaleString('en-GB') + ' KM TO BREAK', (X0 + brk) / 2, 568, 30, '#f2c14a', 'center', 'Anton'); }
          c.restore(); TW.glow(c, 1280, 400, 500, '60,170,255', .16 + .04 * Math.sin(lt * 5));
          // screen A: chart with a pin on the frogman
          c.save(); c.fillStyle = '#071a26'; c.fillRect(245, 225, 590, 330); c.strokeStyle = 'rgba(120,220,255,.25)'; for (let k = 0; k < 8; k++) { c.beginPath(); c.moveTo(245, 225 + k * 45); c.lineTo(835, 225 + k * 45); c.stroke(); } c.fillStyle = '#2a6040'; c.beginPath(); c.moveTo(245, 225); c.lineTo(360, 225); c.quadraticCurveTo(330, 400, 245, 555); c.fill();
          c.strokeStyle = '#3ad0ff'; c.lineWidth = 4; c.beginPath(); c.moveTo(330, 380); c.lineTo(820, 400); c.stroke(); if (lt > tBr) { const a = E.back(K.seg(lt, tBr, tBr + .4)); c.fillStyle = '#e2342e'; c.beginPath(); c.arc(684, 394, 20 * a, 0, 7); c.fill(); TW.glow(c, 684, 394, 90, '255,60,50', .5 + .3 * Math.sin(lt * 8)); }
          c.restore(); if (lt > tBr) pin(c, 684, 390, 1.6, '#e2342e', E.back(K.seg(lt, tBr - .2, tBr + .3)));
          // screen C: scrolling log
          c.save(); c.beginPath(); c.rect(1725, 225, 590, 330); c.clip(); c.fillStyle = '#06100a'; c.fillRect(1725, 225, 590, 330); for (let k = 0; k < 9; k++) { const y = 240 + ((k * 40 - lt * 30) % 360 + 360) % 360; c.fillStyle = lt > tGl && k % 3 === 0 ? '#ff6a5a' : '#5aff9a'; c.fillRect(1745, y, 120 + (k * 97) % 380, 10); } c.restore();
          // alarm beacon
          if (lt > tGl) { const f = .5 + .5 * Math.sin(lt * 9); TW.glow(c, 130, 300, 420, '255,40,30', .45 * f); c.fillStyle = `rgba(255,${60 + 80 * f},50,1)`; c.beginPath(); c.arc(130, 300, 26, 0, 7); c.fill(); c.fillStyle = `rgba(255,20,20,${.07 * f})`; c.fillRect(0, 0, 2560, 1440); }
          dust(c, lt, 22, '170,210,255', 0, 2560, 150, 1100); }];
      S.D.over = [(c, lt) => K.card(c, 'THEY KNOW WHERE YOU ARE', lt, { at: tKn - .2, x: 700, y: 110, px: 50, rot: -2, bg: '#e2342e', color: '#fff' }),
        (c, lt) => K.card(c, 'LIGHT BOUNCES BACK', lt, { at: tBo, x: 1100, y: 225, px: 36, rot: 2, bg: GOLD, until: tTi + .2 }),
        (c, lt) => K.card(c, 'ECHO TIME = DISTANCE', lt, { at: tTi + .3, x: 1100, y: 225, px: 36, rot: 2, bg: '#fff' })];
      S.D.sfx = [[tBa, 'tension', .25], [tKn - .2, 'pop', .3], [tGl, 'alarm', .18], [tBo - .8, 'chime', .3], [tBo + 1.6, 'chime', .2], [tTi, 'tick', .3], [tTi + 1.2, 'chime', .25], [tRe, 'tick', .25], [tEx, 'chime', .3], [tBr, 'thud', .45], [tBr + .1, 'pop', .35]]; } },

  // 4.01 worldmap, tight on SW England: many cables fan out; ours is cut (grey, red X); traffic swerves onto the neighbours; inset frogman shrugs
  { plate: 'worldmap', cam: { z: [2.5, 2.7], x: [1110, 1090], y: [500, 490] }, bed: [['office_loop', .06], ['hum_loop', .06]], light: { dir: -1, key: 'rgba(255,220,160,.1)' },
    init: S => { const tWo = at(S, 'Worse,'), tAc = at(S, 'achieved'), tBu = at(S, 'Busy'), tDo = at(S, 'dozens'), tRe = at(S, 'reroutes'), tSt = at(S, "strength"), tHi = at(S, 'hiding.'), tSp = at(S, 'spares.');
      const ends = [[700, 330], [690, 400], [700, 470], [690, 540], [700, 610], [720, 680], [760, 740], [860, 300]];
      const paths = ends.map(([x, y], k) => [UKC, [UKC[0] - 120, UKC[1] + (y - UKC[1]) * .25 + (k - 4) * 6], [x, y]]);
      S.D.live = [(c, lt) => { paths.forEach((P, k) => { const dr = E.io(K.seg(lt, .1 + k * .12, 1 + k * .12)), dead = k === 3; const extra = lt > tRe && !dead && (k === 2 || k === 4) ? 2 : 1;
            mline(c, P, lt, { draw: dr, col: dead ? '#8a8a8a' : ['#2a6cd6', '#1c9a8a', '#d0742a', '#2a6cd6', '#8a3ad0', '#c0304a', '#2a9a3a', '#3a5ad6'][k], w: 6, flow: dead ? 0 : 1.6 * extra, nd: dead ? 0 : 6 * extra, dr: 4.5 }); });
          const P = paths[3], m = ppt(P, .55); xMark(c, m[0], m[1], 16, K.seg(lt, .4, .9)); if (lt > tRe) for (const [j, s] of [[2, -1], [4, 1]]) { const u = ((lt - tRe) * .7) % 1, a = ppt(P, .2 - u * .1), b = ppt(paths[j], .2); c.strokeStyle = `rgba(255,240,150,${1 - u})`; c.lineWidth = 3; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo((a[0] + b[0]) / 2 + 20, (a[1] + b[1]) / 2 + s * 10, b[0], b[1]); c.stroke(); c.setLineDash([]); }
          TW.glow(c, UKC[0], UKC[1], 60, '255,230,120', .4 + .15 * Math.sin(lt * 4)); pin(c, UKC[0], UKC[1], .55, '#f2c14a'); dust(c, lt, 14, '255,240,210', 600, 1000, 200, 600, 6); }];
      S.D.over = [(c, lt) => K.card(c, 'DOZENS OF CABLES', lt, { at: tDo - .2, x: 480, y: 110, px: 42, rot: -2, bg: '#fff', until: tRe + .2 }),
        (c, lt) => K.card(c, 'REROUTED IN SECONDS', lt, { at: tRe, x: 520, y: 110, px: 50, rot: -2, bg: GOLD }),
        (c, lt) => K.card(c, "STRENGTH = LOTS OF SPARES", lt, { at: tSp - .6, x: 620, y: 230, px: 36, rot: 2, bg: '#fff' }),
        (c, lt, u, S2) => inset(c, 1620, 600, 190, E.back(K.seg(lt, tWo - .2, tWo + .3)), cc => { seaBox(cc, 400, 400, lt); cc.fillStyle = '#1c3a3a'; cc.fillRect(-200, 110, 400, 100); UC.cable(cc, -200, 112, 200, 116, lt, { w: 12, sag: 4, cut: 1 }); UC.bubbles(cc, 40, 20, lt, 5);
          A.figure(cc, { x: -40, y: 118, s: .62, ...UC.FROGMAN('dive'), facing: 1, mood: lt > tAc ? 'sad' : 'happy', pose: lt > tAc ? 'shrug' : 'cheer', lean: Math.sin(lt * 1.4) * 2 }, lt, 0, S2); })];
      S.D.sfx = [[.3, 'whoosh_soft', .2], [.5, 'scrape', .3], [tAc, 'drone', .25], [tAc + .2, 'thud', .3], [tDo, 'pop', .25], [tRe, 'whoosh', .35], [tRe + .4, 'chime', .25], [tHi, 'tick', .2], [tSp, 'pop', .25]]; } },

  // 4.02 Red Sea: cables near Jeddah snap (x3, snips 1->4); traffic detours round Africa; dials in India/Pakistan/UAE sag; the cloud sweats
  { plate: 'worldmap', cam: { z: [2.6, 1.55], x: [1480, 1440], y: [650, 760], ease: E.io }, bed: [['office_loop', .06], ['ocean_loop', .05]], light: { dir: 1, key: 'rgba(255,200,140,.1)' },
    init: S => { const tRo = at(S, 'Rerouting'), tSe = at(S, 'September'), tCu = at(S, 'cut'), tRS = at(S, 'Red'), tJe = at(S, 'Jeddah,'), tLi = at(S, 'likely'), tAn = at(S, 'anchor.'), tNo = at(S, 'Nothing'), tSl = at(S, 'slowed'), tIn = at(S, 'India'), tGu = at(S, 'Gulf,'), tMi = at(S, 'Microsoft'), tLo = at(S, 'long');
      const SUEZ = [1430, 575], BAB = [1514, 710];
      const reds = [[SUEZ, [1452, 620], [1475, 665], BAB, [1600, 700], [1720, 690]], [[1420, 572], [1446, 622], [1468, 668], [1508, 712], [1580, 640]], [[1440, 578], [1458, 618], [1482, 664], [1520, 706], [1650, 610]]];
      const det = [[1350, 585], [1180, 562], [1060, 640], [1060, 760], [1180, 880], [1290, 1030], [1380, 1030], [1470, 900], [1540, 760], [1640, 740], [1720, 700]];
      const land = [[1300, 560], [1420, 520], [1500, 520], [1580, 560], [1650, 600], [1720, 690]];
      S.D.live = [(c, lt) => { reds.forEach((P, k) => { const ct = tCu + k * .35, cut = lt > ct; const a = P.slice(0, 3), b = P.slice(2);
            if (!cut) mline(c, P, lt, { col: ['#2a6cd6', '#1c9a8a', '#8a3ad0'][k], w: 4, flow: 1.2, nd: 10, dr: 3.5 });
            else { mline(c, a, lt, { col: '#8a8a8a', w: 4 }); mline(c, b.map((p, j) => j ? p : [p[0] + 6, p[1] + 10]), lt, { col: '#8a8a8a', w: 4 }); }
            snapFx(c, P[2][0], P[2][1], lt, ct, .6); });
          if (lt > tCu) xMark(c, JED[0] + 10, JED[1] + 15, 12, K.seg(lt, tCu + .8, tCu + 1.3));
          // anchor icon dragging toward the cables
          { const u = E.io(K.seg(lt, tLi - 2.5, tAn)), ax = 1500 - 40 * u, ay = 640 + 4 * Math.sin(lt * 3); if (lt > tSe) { c.save(); c.translate(ax, ay); c.scale(.4, .4); c.strokeStyle = INK; c.lineWidth = 8; c.fillStyle = '#5a5e66'; c.beginPath(); c.moveTo(0, -40); c.lineTo(0, 30); c.stroke(); c.beginPath(); c.arc(0, 0, 36, .3, Math.PI - .3); c.stroke(); c.beginPath(); c.arc(0, -48, 10, 0, 7); c.stroke(); c.restore(); } }
          mline(c, det, lt, { draw: E.io(K.seg(lt, tNo, tLo)), col: '#f2a01a', w: 5, dash: [14, 10], flow: .9, nd: 12, dr: 4 });
          mline(c, land, lt, { draw: E.io(K.seg(lt, tSl, tSl + 2)), col: '#f2c14a', w: 4, dash: [8, 8], flow: .7, nd: 6, dr: 3 });
          TW.glow(c, JED[0], JED[1], 70, '255,120,60', lt > tCu ? .3 + .2 * Math.sin(lt * 5) : 0); dust(c, lt, 14, '255,240,210', 1000, 900, 450, 650, 6); }];
      S.D.over = [(c, lt) => ntag(c, 'RED SEA · SEPT 2025', 420, 100, lt, tSe),
        (c, lt) => K.card(c, "REROUTING ISN'T FREE", lt, { at: tRo - .1, x: 420, y: 210, px: 38, rot: 2, bg: '#fff', until: tJe }),
        (c, lt) => ntag(c, 'NEAR JEDDAH', 960, 330, lt, tJe, { px: 28, until: tNo }),
        (c, lt) => warn(c, 'MOST LIKELY: DRAGGED ANCHOR', 420, 210, lt, tLi, tMi),
        (c, lt) => hud(c, lt, 1, 4, tCu, 1.1),
        (c, lt) => { const d = E.io(K.seg(lt, tSl, tSl + 1.5)); const a = E.back(K.seg(lt, tSl - .4, tSl)); if (a <= 0) return; c.save(); c.translate(0, (1 - a) * 300); [['INDIA', 360], ['PAKISTAN', 600], ['UAE', 840]].forEach(([l, x], k) => gauge(c, x, 790, 90, .9 - .5 * K.seg(lt, tSl + k * .3, tSl + k * .3 + 1.2) + .02 * Math.sin(lt * 9 + k), l)); c.restore(); },
        (c, lt) => { const a = E.back(K.seg(lt, tMi - .3, tMi + .1)); if (a <= 0) return; c.save(); c.translate(1600, 380); c.scale(a, a); cloudIcon(c, 0, 0, 1.1, lt, K.seg(lt, tMi + .5, tMi + 1)); txt(c, 'MICROSOFT CLOUD', 0, 90, 30, '#fff', 'center', 'Anton'); txt(c, 'SLOWER', 0, 128, 30, '#f2c14a', 'center', 'Anton'); c.restore(); },
        (c, lt) => K.card(c, 'THE LONG WAY ROUND', lt, { at: tLo - .2, x: 760, y: 330, px: 40, rot: -2, bg: '#f2a01a' })];
      S.D.sfx = [[tRo, 'tick', .2], [tSe, 'pop', .3], [tCu, 'scrape', .4], [tCu + .02, 'hit', .4], [tCu + .35, 'hit', .4], [tCu + .7, 'hit', .4], [tCu + .1, 'pop', .3], [tLi, 'pop', .2], [tAn, 'scrape', .3], [tNo, 'whoosh_soft', .3], [tSl, 'drone', .25], [tIn, 'tick', .25], [tGu, 'tick', .25], [tMi - .3, 'pop', .3], [tLo, 'whoosh', .3]]; } },

  // 4.03 seabed: a trawl net and a dragging anchor scrape the cable; then 1929: a mud avalanche rolls left to right snapping 12 cables (snips 4->16), 13 hours
  { plate: 'seabed', cam: { z: [1.2, 1.25], x: [1080, 1480], y: [930, 930] }, bed: [['ocean_loop', .14], ['drone', .06]], light: { dir: 1, key: 'rgba(120,220,255,.12)' },
    init: S => { const tMo = at(S, 'Most'), tBi = at(S, 'big'), tFi = at(S, 'fishing'), tAn = at(S, 'anchors,'), tNa = at(S, 'nature.'), t19 = at(S, 'nineteen'), tEq = at(S, 'earthquake'), tNf = at(S, 'Newfoundland'), tAv = at(S, 'avalanche'), tSn = at(S, 'snapped'), tOn = at(S, 'one'), tTh = at(S, 'thirteen'), tHr = at(S, 'hours.'), FL = 1200;
      const tA = tAv - .3, tZ = Math.max(tA + 4, tHr), NX = k => 760 + k * 140, tK = k => tA + (tZ - tA) * (NX(k) - 600) / 1950, mudX = lt => 400 + 2200 * K.seg(lt, tA, tZ);
      S.D.live = [(c, lt) => { UC.godrays(c, lt, .4); const old = lt > t19 - .3;
          if (!old) { UC.cable(c, 0, FL - 4, 2560, FL + 6, lt, { flow: 1, sag: 10 }); // trawl net dragging along the seabed
            const nx = -300 + 1200 * K.seg(lt, tFi - 1.5, t19); c.strokeStyle = 'rgba(220,230,220,.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(nx + 260, 0); c.lineTo(nx + 300, FL - 60); c.moveTo(nx + 120, 0); c.lineTo(nx + 200, FL - 140); c.stroke();
            c.save(); c.translate(nx, FL - 20); c.fillStyle = 'rgba(150,170,150,.35)'; c.beginPath(); c.moveTo(300, -40); c.quadraticCurveTo(100, -180, -260, -60); c.lineTo(-260, 10); c.quadraticCurveTo(100, 20, 300, 10); c.fill(); c.strokeStyle = 'rgba(220,230,220,.6)'; c.lineWidth = 2; for (let k = -260; k < 300; k += 26) { c.beginPath(); c.moveTo(k, -80 - (k + 260) * .05); c.lineTo(k + 10, 10); c.stroke(); } c.fillStyle = '#5a4a3a'; rr(c, 280, -60, 40, 80, 6); c.fill(); c.restore(); UC.bubbles(c, nx + 300, FL - 40, lt, 5);
            // anchor chain from the top dragging on the seabed
            const ax = 2600 - 900 * K.seg(lt, tAn - 1.5, t19); c.strokeStyle = '#3a3e46'; c.lineWidth = 8; c.setLineDash([14, 6]); c.beginPath(); c.moveTo(ax + 500, 0); c.quadraticCurveTo(ax + 300, FL - 400, ax + 30, FL - 50); c.stroke(); c.setLineDash([]);
            c.save(); c.translate(ax, FL - 8); c.rotate(-.4); c.fillStyle = '#4a4e56'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-8, -70); c.lineTo(8, -70); c.lineTo(8, 0); c.quadraticCurveTo(40, 0, 60, -30); c.lineTo(70, -22); c.quadraticCurveTo(46, 16, 0, 16); c.quadraticCurveTo(-46, 16, -70, -22); c.lineTo(-60, -30); c.quadraticCurveTo(-40, 0, -8, 0); c.closePath(); c.fill(); c.stroke(); c.restore();
            for (let k = 0; k < 8; k++) { const ph = (lt * 2 + k / 8) % 1; c.fillStyle = `rgba(160,140,110,${.4 * (1 - ph)})`; c.beginPath(); c.arc(ax + 40 + ph * 120, FL - ph * 60, 10 + ph * 30, 0, 7); c.fill(); } }
          else { // 1929: sepia, twelve cables in cross-section along the slope, mud wall rolls across
            c.fillStyle = `rgba(90,60,20,${.35 * K.seg(lt, t19 - .3, t19 + .4)})`; c.fillRect(0, 0, 2560, 1440); const mx = mudX(lt);
            for (let k = 0; k < 12; k++) { const x = NX(k), y = FL - 6, br = lt > tK(k); c.fillStyle = '#1e2228'; c.strokeStyle = INK; c.lineWidth = 4; if (!br) { c.beginPath(); c.arc(x, y - 22, 24, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#bfe8ff'; c.beginPath(); c.arc(x, y - 22, 7, 0, 7); c.fill(); TW.glow(c, x, y - 22, 30, '180,230,255', .5); }
              else { const p = Math.min(1, (lt - tK(k)) * 2); for (const s of [-1, 1]) { c.save(); c.translate(x + s * 18 * p + 40 * p, y - 20 + 10 * p); c.rotate(s * .8 * p); c.fillStyle = '#1e2228'; c.beginPath(); c.arc(0, 0, 22, s > 0 ? -1.6 : 1.6, s > 0 ? 1.6 : 4.7); c.fill(); c.stroke(); c.restore(); } }
              snapFx(c, x, y - 22, lt, tK(k), 1.2); txt(c, String(k + 1), x, y + 40, 26, 'rgba(255,240,200,.85)', 'center', 'Anton'); }
            if (lt > tA) { c.save(); const g = c.createLinearGradient(mx - 900, 0, mx + 60, 0); g.addColorStop(0, 'rgba(70,50,30,.95)'); g.addColorStop(.8, 'rgba(110,80,45,.9)'); g.addColorStop(1, 'rgba(110,80,45,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(-100, FL + 80); c.lineTo(-100, FL - 560);
              for (let k = 0; k <= 12; k++) { const yy = FL - 560 + k * 53, bulge = Math.sin(k * .9 + lt * 4) * 30 + Math.sin(k * 2.1 - lt * 3) * 18; c.quadraticCurveTo(mx - 60 + bulge, yy - 26, mx - 20 + bulge * .5 + (k > 8 ? 40 : 0), yy); } c.lineTo(mx, FL + 80); c.closePath(); c.fill();
              for (let k = 0; k < 14; k++) { const ph = (lt * 1.3 + k / 14) % 1; c.fillStyle = `rgba(140,110,70,${.5 * (1 - ph)})`; c.beginPath(); c.arc(mx - 40 + ph * 160, FL - 40 - (k * 37) % 480 - ph * 60, 30 + ph * 50, 0, 7); c.fill(); } c.restore(); } }
          UC.snow(c, lt, 40); UC.marine(c, lt, lt < t19 ? 6 : 0); }];
      S.D.over = [(c, lt) => K.card(c, 'NOT SABOTEURS:', lt, { at: tMo, x: 380, y: 110, px: 40, rot: -2, bg: '#fff', until: t19 - .2 }),
        (c, lt) => K.card(c, '1. FISHING GEAR', lt, { at: tFi - .1, x: 380, y: 210, px: 36, rot: 2, bg: GOLD, until: t19 - .2 }), (c, lt) => K.card(c, '2. ANCHORS', lt, { at: tAn - .2, x: 380, y: 300, px: 36, rot: -2, bg: GOLD, until: t19 - .2 }), (c, lt) => K.card(c, '3. NATURE', lt, { at: tNa - .2, x: 380, y: 390, px: 36, rot: 2, bg: GOLD, until: t19 - .2 }),
        (c, lt) => ntag(c, '1929 · NEWFOUNDLAND', 380, 100, lt, t19), (c, lt) => K.card(c, 'EARTHQUAKE + UNDERWATER AVALANCHE', lt, { at: tEq, x: 560, y: 210, px: 34, rot: 2, bg: '#fff', until: tTh - .3 }),
        (c, lt) => K.card(c, '12 CABLES', lt, { at: tSn, x: 320, y: 210, px: 44, rot: -2, bg: '#e2342e', color: '#fff' }),
        (c, lt) => { if (lt < tTh - .3) return; const a = E.back(K.seg(lt, tTh - .3, tTh)); c.save(); c.translate(760, 220); c.scale(a, a); c.fillStyle = 'rgba(10,14,20,.85)'; c.strokeStyle = '#fff'; c.lineWidth = 4; rr(c, -150, -46, 300, 92, 14); c.fill(); c.stroke(); JD.counter(c, -20, 2, 60, Math.round(13 * K.seg(lt, tA, tZ)), ''); txt(c, 'HOURS', 50, 4, 32, '#f2c14a', 'left', 'Anton'); c.restore(); },
        (c, lt) => { if (lt < tA - 1.4) return; const n = 4 + 12 * K.seg(lt, tK(0), tK(11) + .4); const sl = E.out(K.seg(lt, tA - 1.4, tA - .8)); c.save(); c.translate((1 - sl) * 420, 0); UC.snipHUD(c, n, lt); c.restore(); }];
      const sn = []; for (let k = 0; k < 12; k++) sn.push([tK(k), k % 2 ? 'pop' : 'hit', .35]);
      S.D.sfx = [[tMo, 'tick', .2], [tFi, 'scrape', .3], [tAn, 'scrape', .45], [tNa, 'drone', .2], [t19, 'swell', .3], [tEq, 'thud', .5], [tEq + .3, 'tension', .3], [tAv, 'whoosh', .4], ...sn, [tTh, 'tick', .3]]; } },

  // 4.04 Pacific at dawn: Hunga Tonga eruption column + shock ring; inset: seabed cable rips (snips 16->17); OFFLINE clock starts
  { plate: 'ocean_day', cam: { z: [1.45, 1.12], x: [1380, 1300], y: [620, 700] }, bed: [['ocean_loop', .2], ['wind_loop', .08]], light: { dir: -1, key: 'rgba(255,180,120,.14)' },
    init: S => { const tJa = at(S, 'January'), tVo = at(S, 'volcano'), tEr = at(S, 'erupted'), tBl = at(S, 'blast'), tAl = at(S, 'Alaska.'), tTo = at(S, 'tore'), tOn = at(S, 'only'), tWo = at(S, 'world.'), VX = 1350, HY = 620;
      S.D.live = [(c, lt) => { const e = K.seg(lt, tEr - .4, tEr + 3.5); waves(c, lt, HY + 20, 1440, 40, '255,255,255', .25);
          if (lt > tEr - .4) { if (lt < tEr + .6) { c.fillStyle = `rgba(255,240,200,${.6 * (1 - (lt - tEr + .4))})`; c.fillRect(0, 0, 2560, 1440); }
            const H = 100 + 420 * E.out(e); const g = c.createLinearGradient(0, HY, 0, HY - H); g.addColorStop(0, '#5a4e48'); g.addColorStop(1, '#8a807a'); c.fillStyle = g; c.beginPath(); c.moveTo(VX - 90, HY + 10); c.quadraticCurveTo(VX - 60, HY - H * .5, VX - 70 - 40 * E.out(e), HY - H); c.lineTo(VX + 70 + 40 * E.out(e), HY - H); c.quadraticCurveTo(VX + 60, HY - H * .5, VX + 90, HY + 10); c.fill();
            for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, r = (90 + 260 * E.out(e)) * (1 + .08 * Math.sin(lt * 2 + k)); c.fillStyle = k % 2 ? '#7a706a' : '#9a908a'; c.strokeStyle = 'rgba(30,20,20,.5)'; c.lineWidth = 3; c.beginPath(); c.arc(VX + Math.cos(a) * r * 1.5, HY - H + Math.sin(a) * r * .45, 60 + 70 * E.out(e), 0, 7); c.fill(); c.stroke(); }
            TW.glow(c, VX, HY - 40, 260, '255,110,40', .5 + .2 * Math.sin(lt * 7)); for (let k = 0; k < 10; k++) { const ph = (lt * .8 + k / 10) % 1; c.fillStyle = `rgba(255,${120 + k * 10},40,${1 - ph})`; c.beginPath(); c.arc(VX + Math.sin(k * 2.7) * 220 * ph, HY - 60 - 300 * ph + 400 * ph * ph, 7, 0, 7); c.fill(); } }
          for (let j = 0; j < 3; j++) { const p = K.seg(lt, tBl + j * 1.2, tBl + j * 1.2 + 3); if (p <= 0 || p >= 1) continue; c.strokeStyle = `rgba(255,255,255,${.7 * (1 - p)})`; c.lineWidth = 8; c.beginPath(); c.ellipse(VX, HY, 200 + 1600 * p, 50 + 400 * p, 0, 0, 7); c.stroke(); }
          dust(c, lt, 20, '200,190,180', 0, 2560, 0, 620, 30); }];
      S.D.over = [(c, lt) => ntag(c, 'TONGA · JAN 2022', 380, 100, lt, tJa),
        (c, lt) => K.card(c, 'UNDERWATER VOLCANO', lt, { at: tVo, x: 380, y: 210, px: 36, rot: 2, bg: '#fff', until: tTo }),
        (c, lt) => K.card(c, 'HEARD IN ALASKA', lt, { at: tAl - .3, x: 900, y: 120, px: 40, rot: -2, bg: GOLD }),
        (c, lt) => inset(c, 330, 640, 200, E.back(K.seg(lt, tTo - .9, tTo - .4)), cc => { seaBox(cc, 420, 420, lt, '#0c3a4a', '#020c12'); cc.fillStyle = '#2a2420'; cc.beginPath(); cc.moveTo(-210, 120); for (let x = -210; x <= 210; x += 30) cc.lineTo(x, 110 + Math.sin(x * .05 + (lt > tTo ? lt * 20 : 0)) * (lt > tTo ? 10 * Math.max(0, 1 - (lt - tTo) / 2) : 2)); cc.lineTo(210, 210); cc.lineTo(-210, 210); cc.fill();
          UC.cable(cc, -210, 100, 210, 100, lt, { w: 14, sag: 6, cut: E.out(K.seg(lt, tTo, tTo + .6)), flow: lt > tTo ? 0 : 1.5 }); txt(cc, 'SEABED', 0, 170, 26, '#f2c14a', 'center', 'Anton'); }),
        (c, lt) => K.card(c, "TONGA'S ONLY CABLE", lt, { at: tOn - .2, x: 330, y: 390, px: 34, rot: -2, bg: '#e2342e', color: '#fff' }),
        (c, lt) => hud(c, lt, 16, 17, tTo, .6, { label: 'TONGA', text: 'DAY ' + (1 + Math.floor(Math.max(0, lt - tTo) * .6)), on: K.seg(lt, tTo + .4, tTo + .8) })];
      S.D.sfx = [[tJa, 'pop', .25], [tEr - .4, 'thud', .7], [tEr - .3, 'swell', .5], [tBl, 'hit', .5], [tBl + 1.2, 'thud', .3], [tAl, 'pop', .25], [tTo, 'scrape', .5], [tTo + .1, 'hit', .45], [tTo + .5, 'alarm', .12], [tOn, 'tick', .3], [tWo, 'tick', .2]]; } },

  // 4.05 Tongan street under ashfall: phones dead, bank CLOSED, a woman stares at a blank screen, messages undelivered; a rooftop dish gets a dribble of data
  { plate: 'tonga_street', cam: { z: [1.18, 1.3], x: [1280, 1220], y: [860, 880] }, bed: [['wind_loop', .12], ['city_loop', .03]], light: { dir: 1, key: 'rgba(220,210,200,.1)' },
    init: S => { const tPh = at(S, 'Phones'), tBa = at(S, 'Banks'), tFa = at(S, 'Families'), tSu = at(S, 'survived'), tWe = at(S, 'weeks,'), tSa = at(S, 'satellite'), FL = 1250;
      S.D.figs = [{ x: 960, y: FL, s: 1.45, ...UC.LOCAL(1), facing: 1, mood: 'worried', hold: HPHONE(1.2, '#2a2a30'), arms: () => ({ shR: 60, elR: -60 }), anim: (o, lt) => { o.lean = Math.sin(lt * 1.3) * 2; if (lt > tPh) { o.arms = () => ({ shR: 80 + Math.sin(lt * 14) * 14, elR: -40 }); } if (lt > tWe) o.mood = 'sad'; } },
        { x: 1260, y: FL, s: 1.45, ...UC.LOCAL(3), facing: -1, mood: 'neutral', hold: HPHONE(1.2, '#2a2a30'), anim: (o, lt) => { o.lean = Math.sin(lt * 1.1 + 1) * 2; o.pose = lt > tPh + .6 ? 'reach' : 'stand'; if (lt > tPh) o.mood = 'shocked'; } },
        { x: 1760, y: FL, s: 1.45, ...UC.LOCAL(4), facing: 1, mood: 'neutral', walk: { x0: 1300, x1: 1760, t0: .2, dur: tBa - .4 }, anim: (o, lt) => { if (o.pose === 'walk') return; o.pose = lt > tBa + .4 ? 'shrug' : 'stand'; o.mood = 'worried'; } },
        { x: 620, y: FL, s: 1.4, ...UC.LOCAL(2), facing: 1, mood: 'sad', hold: HPHONE(1.2, '#2a2a30'), arms: () => ({ shR: 55, elR: -95 }), anim: (o, lt) => { o.lean = 8 + Math.sin(lt * .9) * 1.5; if (lt > tSu) o.mood = 'worried'; } }];
      S.D.live = [(c, lt) => { // bank sign + CLOSED notice, shop sign
          c.fillStyle = '#1e3a6a'; c.fillRect(1940, 600, 420, 80); txt(c, 'BANK', 2150, 642, 56, '#fff', 'center', 'Anton'); txt(c, 'SHOP', 380, 672, 44, '#fff', 'center', 'Anton');
          if (lt > tBa) { const a = E.back(K.seg(lt, tBa, tBa + .4)); c.save(); c.translate(2150, 1010); c.rotate(-.06); c.scale(a, a); c.fillStyle = '#e2342e'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -110, -40, 220, 80, 8); c.fill(); c.stroke(); txt(c, 'CLOSED', 0, 2, 46, '#fff', 'center', 'Anton'); c.restore(); }
          // satellite dish on the shop roof with a thin trickle of data
          const dx = 520, dy = 600; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(dx, dy + 100); c.lineTo(dx, dy); c.stroke(); c.save(); c.translate(dx, dy); c.rotate(-.6); c.fillStyle = '#e8e8ec'; c.beginPath(); c.ellipse(0, 0, 60, 22, 0, 0, 7); c.fill(); c.stroke(); c.restore();
          if (lt > tSa - .5) for (let k = 0; k < 4; k++) { const ph = ((lt - tSa) * .35 + k / 4) % 1; c.fillStyle = '#7ad0ff'; TW.glow(c, dx + 300 - 280 * ph, -40 + (dy + 20) * ph, 20, '120,210,255', .6); c.beginPath(); c.arc(dx + 300 - 280 * ph, -40 + (dy + 20) * ph, 6, 0, 7); c.fill(); }
          fall(c, lt, 90, '120,115,110', 0, 2560, 0, 1300, 50, 4); }];
      const noSig = (c, w, h) => { c.fillStyle = '#101218'; c.fillRect(0, 0, w, h); txt(c, 'NO SERVICE', w / 2, h * .42, 54, '#ff5a4a', 'center', 'Anton'); c.strokeStyle = '#ff5a4a'; c.lineWidth = 8; for (let k = 0; k < 4; k++) { c.strokeRect(w / 2 - 80 + k * 44, h * .62 - k * 26, 26, 30 + k * 26); } };
      S.D.over = [(c, lt) => { const a = E.out(K.seg(lt, tPh - .3, tPh + .2)), o = 1 - K.seg(lt, tFa - .3, tFa); if (a <= 0 || o <= 0) return; c.save(); c.globalAlpha = o; c.translate(0, (1 - a) * 500); WN.phone(c, 300, 440, .5, noSig); c.restore(); },
        (c, lt) => K.card(c, 'PHONES DEAD', lt, { at: tPh, x: 760, y: 110, px: 42, rot: -2, bg: '#e2342e', color: '#fff', until: tFa }), (c, lt) => K.card(c, 'BANKS DOWN', lt, { at: tBa, x: 760, y: 210, px: 38, rot: 2, bg: GOLD, until: tFa }),
        (c, lt) => { if (lt < tFa - .2 || lt > tWe) return; const msgs = ['Are you safe?', 'Please reply', 'Is everyone OK?']; msgs.forEach((m, k) => { const a = E.back(K.seg(lt, tFa + k * .6, tFa + k * .6 + .3)); if (a <= 0) return; c.save(); c.translate(420 + k * 40, 160 + k * 110); c.scale(a, a); c.fillStyle = '#3a8aff'; c.strokeStyle = INK; c.lineWidth = 3; rr(c, -170, -38, 340, 76, 30); c.fill(); c.stroke(); txt(c, m, -10, 0, 34, '#fff', 'center', 'Oswald'); c.fillStyle = '#e2342e'; c.beginPath(); c.arc(150, 0, 20, 0, 7); c.fill(); txt(c, '!', 150, 2, 30, '#fff', 'center', 'Anton'); c.restore(); }); },
        (c, lt) => K.card(c, 'NOT DELIVERED', lt, { at: tSu, x: 860, y: 420, px: 32, rot: -3, bg: '#fff', until: tWe }),
        (c, lt) => K.card(c, 'A TRICKLE OF SATELLITE DATA', lt, { at: tSa - .2, x: 700, y: 110, px: 38, rot: -2, bg: '#7ad0ff' }),
        (c, lt) => { const sl = E.out(K.seg(lt, .2, .8)); c.save(); c.translate((1 - sl) * 420, 0); UC.snipHUD(c, 17, lt, { clock: { label: 'TONGA', text: lt < tWe ? 'DAY ' + (3 + Math.floor(lt * .5)) : 'WEEK ' + Math.min(5, 1 + Math.floor((lt - tWe) * 1.2)), on: 1 } }); c.restore(); }];
      S.D.sfx = [[tPh, 'phone_ring', .2], [tPh + .4, 'thud', .3], [tBa, 'door_slam', .35], [tBa + .1, 'pop', .25], [tFa, 'pop', .25], [tFa + .6, 'pop', .25], [tFa + 1.2, 'pop', .25], [tSu, 'heartbeat', .25], [tWe, 'tick', .3], [tSa, 'chime', .2], [tSa + 1.5, 'tick', .15]]; } },

  // 4.06 Shetland harbour, grey and windy: a trawler chugs away; card machine ERROR in the café; a local holds a phone to the sky; 22,000 islanders; patched later that day (snips 17->18)
  { plate: HB, cam: { z: [1.2, 1.28], x: [1460, 1180], y: [860, 860] }, bed: [['wind_loop', .2], ['ocean_loop', .12]], light: { dir: -1, key: 'rgba(200,220,240,.1)' },
    init: S => { const tCl = at(S, 'Closer'), tOc = at(S, 'October'), tSh = at(S, 'Shetland'), tSc = at(S, 'Scotland'), tDa = at(S, 'damaged,'), tRe = at(S, 'reportedly'), tFi = at(S, 'fishing'), tPh = at(S, 'Phones,'), tCa = at(S, 'card'), tTw = at(S, 'twenty-two'), tEn = at(S, 'engineers'), tPa = at(S, 'patched'), FL = 1250;
      S.D.figs = [{ x: 1120, y: FL, s: 1.5, ...UC.LOCAL(5), facing: 1, mood: 'neutral', hold: HPHONE(1.2), anim: (o, lt) => { o.lean = Math.sin(lt * 1.5) * 3; if (lt > tPh - .2) { o.pose = 'reach'; o.mood = 'worried'; } if (lt > tPa + .3) { o.pose = 'cheer'; o.mood = 'happy'; } } },
        { x: 640, y: FL, s: 1.45, ...UC.LOCAL(0), facing: 1, mood: 'neutral', walk: { x0: 300, x1: 640, t0: tPh - 2.2, dur: 2 }, anim: (o, lt) => { if (o.pose === 'walk') return; o.pose = lt > tCa ? 'shrug' : 'stand'; o.mood = lt > tPa + .3 ? 'happy' : 'worried'; } }];
      S.D.live = [(c, lt) => { c.fillStyle = '#2a3a4a'; c.fillRect(40, 300, 480, 80); txt(c, 'CAFÉ', 280, 342, 54, '#f2e8d0', 'center', 'Anton');
          // trawler chugging off (bows right) from among the moored boats
          const tx = 1700 + 900 * K.seg(lt, tCl, tPh); UC.ship(c, tx, 1050, .55, lt, 'trawler'); for (let k = 0; k < 6; k++) { const ph = (lt * .8 + k / 6) % 1; c.fillStyle = `rgba(80,80,80,${.35 * (1 - ph)})`; c.beginPath(); c.arc(tx - 40 - ph * 80, 1050 - 150 - ph * 160, 14 + ph * 30, 0, 7); c.fill(); }
          waves(c, lt, 880, 1170, 26, '255,255,255', .3); // flag flapping on a pole at a bollard
          c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(1500, 1250); c.lineTo(1500, 820); c.stroke(); c.fillStyle = '#2a5ab0'; c.beginPath(); c.moveTo(1500, 830); for (let x = 0; x <= 160; x += 20) c.lineTo(1500 + x, 830 + Math.sin(x * .05 - lt * 9) * 10); for (let x = 160; x >= 0; x -= 20) c.lineTo(1500 + x, 920 + Math.sin(x * .05 - lt * 9) * 10); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 12; c.beginPath(); c.moveTo(1500, 830); c.lineTo(1660, 920 + Math.sin(8 - lt * 9) * 10); c.moveTo(1500, 920); c.lineTo(1660, 830 + Math.sin(8 - lt * 9) * 10); c.stroke();
          fall(c, lt, 70, '220,230,240', 0, 2560, 0, 1300, 380, 2.5); dust(c, lt, 14, '255,255,255', 0, 2560, 200, 900, 60); }];
      S.D.over = [(c, lt) => ntag(c, 'SHETLAND · OCT 2022', 380, 100, lt, tOc),
        (c, lt) => { const a = E.back(K.seg(lt, tSh, tSh + .4)); if (a <= 0 || lt > tPh + 1) return; c.save(); c.translate(760, 300); c.scale(a, a); c.fillStyle = 'rgba(10,20,30,.85)'; c.strokeStyle = '#fff'; c.lineWidth = 4; rr(c, -260, -100, 520, 200, 16); c.fill(); c.stroke(); txt(c, 'SHETLAND', -150, -50, 30, '#fff', 'center', 'Anton'); txt(c, 'MAINLAND SCOTLAND', 120, 60, 30, '#fff', 'center', 'Anton');
          const cut = E.out(K.seg(lt, tDa, tDa + .6)); c.strokeStyle = '#3ad0ff'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(-150, -24); c.lineTo(-20 - 10 * cut, 4 - 4 * cut); c.moveTo(-0 + 10 * cut, 10 + 4 * cut); c.lineTo(120, 32); c.stroke(); if (cut > 0) xMark(c, -10, 7, 16, cut); c.restore(); },
        (c, lt) => warn(c, 'REPORTEDLY: A FISHING VESSEL', 520, 210, lt, tRe, tPa),
        (c, lt) => { const a = E.back(K.seg(lt, tCa - .3, tCa + .1)); if (a <= 0) return; c.save(); c.translate(260, 560); c.scale(a, a); c.rotate(-.05); c.fillStyle = '#2a2c34'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -110, -150, 220, 300, 22); c.fill(); c.stroke(); const ok = lt > tPa + .3; c.fillStyle = ok ? '#1a4a2a' : (Math.sin(lt * 10) > 0 ? '#5a1010' : '#2a0a0a'); rr(c, -86, -126, 172, 100, 8); c.fill(); txt(c, ok ? 'APPROVED' : 'ERROR', 0, -76, ok ? 34 : 44, ok ? '#7aff9a' : '#ff5a4a', 'center', 'Anton');
          for (let k = 0; k < 9; k++) { c.fillStyle = '#4a4c56'; rr(c, -72 + (k % 3) * 52, 0 + Math.floor(k / 3) * 44, 40, 34, 6); c.fill(); } c.restore(); },
        (c, lt) => { if (lt < tTw - .3) return; const a = E.back(K.seg(lt, tTw - .3, tTw)); c.save(); c.translate(1250, 330); c.scale(a, a); c.fillStyle = 'rgba(10,14,20,.85)'; c.strokeStyle = '#fff'; c.lineWidth = 4; rr(c, -240, -48, 480, 96, 14); c.fill(); c.stroke(); JD.counter(c, -60, 2, 60, Math.round(22000 * E.out(K.seg(lt, tTw, tTw + 1.4))), ''); txt(c, 'ISLANDERS', 70, 4, 34, '#f2c14a', 'left', 'Anton'); c.restore(); },
        (c, lt) => K.card(c, 'PATCHED LATER THAT DAY', lt, { at: tPa, x: 820, y: 330, px: 38, rot: 2, bg: '#4ad86a' }),
        (c, lt) => hud(c, lt, 17, 18, tDa, .6)];
      S.D.sfx = [[tCl, 'whoosh_soft', .25], [tOc, 'pop', .25], [tSh, 'pop', .25], [tDa, 'scrape', .4], [tDa + .1, 'hit', .35], [tRe, 'tick', .25], [tFi, 'drone', .15], [tPh, 'phone_ring', .15], [tCa - .3, 'pop', .25], [tCa + .2, 'alarm', .12], [tTw, 'coins', .2], [tEn, 'footsteps', .2], [tPa, 'chime', .35]]; } },

  // 4.07 Baltic at night in snow: a tanker steams along dragging its anchor; patrol boat lights; schematic: ~100 km anchor scar across the cables (snips 18->19)
  { plate: 'ocean_night', cam: { z: [1.25, 1.3], x: [960, 1420], y: [700, 720] }, bed: [['wind_loop', .14], ['ocean_loop', .14]], light: { dir: 1, key: 'rgba(140,170,255,.12)' },
    init: S => { const tAc = at(S, 'accident.'), tCh = at(S, 'Christmas'), tPo = at(S, 'power'), tDa = at(S, 'damaged.'), tIn = at(S, 'Investigators'), tSc = at(S, 'scar'), tHu = at(S, 'hundred'), tPt = at(S, 'pointed'), tTa = at(S, 'tanker'), tSu = at(S, 'suspect'), tFl = at(S, 'fleet.');
      S.D.live = [(c, lt) => { waves(c, lt, 660, 1440, 50, '200,220,255', .22); const tx = 560 + 1250 * K.seg(lt, 0, S.end - S.start);
          // furrow/wake behind the tanker
          c.strokeStyle = 'rgba(220,235,255,.25)'; c.lineWidth = 6; c.beginPath(); c.moveTo(tx - 300, 905); c.lineTo(tx - 1400, 930); c.stroke();
          UC.ship(c, tx, 900, .8, lt, 'tanker', { anchor: E.out(K.seg(lt, tPo - 1, tDa)), seabedY: 1600 });
          for (let k = 0; k < 4; k++) TW.glow(c, tx - 200 + k * 130, 830, 40, '255,230,150', .4);
          // patrol boat with blue lights from the right
          if (lt > tIn - 1) { const px = 2800 - 700 * E.out(K.seg(lt, tIn - 1, tIn + 3)); shipL(c, px, 960, .32, lt, 'trawler'); const f = Math.sin(lt * 12) > 0; TW.glow(c, px + 10, 840, 160, f ? '60,110,255' : '255,60,60', .6); }
          fall(c, lt, 120, '240,245,255', 0, 2560, 0, 1440, 90, 3); }];
      S.D.over = [(c, lt) => K.card(c, 'NOT AN ACCIDENT?', lt, { at: tAc - .4, x: 420, y: 110, px: 42, rot: -2, bg: '#fff', until: tCh + .3 }),
        (c, lt) => ntag(c, 'BALTIC · DEC 2024', 420, 100, lt, tCh + .3), (c, lt) => K.card(c, 'FINLAND – ESTONIA', lt, { at: tPo, x: 420, y: 210, px: 34, rot: 2, bg: '#fff', until: tIn }),
        (c, lt) => hud(c, lt, 18, 19, tDa, .6),
        (c, lt) => { const a = E.back(K.seg(lt, tSc - .4, tSc)); if (a <= 0) return; c.save(); c.translate(560, 420); c.scale(a, a); c.rotate(-.02); c.fillStyle = '#f4ead2'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -330, -170, 660, 340, 10); c.fill(); c.stroke();
          c.fillStyle = '#cfd8c0'; c.fillRect(-310, -150, 620, 70); c.fillRect(-310, 80, 620, 70); txt(c, 'FINLAND', -200, -115, 28, INK, 'center', 'Anton'); txt(c, 'ESTONIA', 200, 115, 28, INK, 'center', 'Anton');
          for (let k = 0; k < 4; k++) { c.strokeStyle = ['#2a6cd6', '#1c9a8a', '#8a3ad0', '#d0742a'][k]; c.lineWidth = 5; c.beginPath(); c.moveTo(-140 + k * 90, -80); c.lineTo(-100 + k * 90, 80); c.stroke(); }
          const d = E.io(K.seg(lt, tSc, tHu + 1)); c.strokeStyle = '#e2342e'; c.lineWidth = 7; c.setLineDash([16, 10]); c.beginPath(); c.moveTo(310, -10); c.lineTo(310 - 620 * d, -10 + 30 * d); c.stroke(); c.setLineDash([]);
          c.fillStyle = 'rgba(244,234,210,.92)'; c.fillRect(-200, 14, 400, 54); JD.counter(c, -110, 42, 44, Math.round(100 * d), ''); txt(c, 'KM ANCHOR SCAR', -50, 42, 30, INK, 'left', 'Anton'); c.restore(); },
        (c, lt) => warn(c, 'SUSPECTED: SHADOW-FLEET TANKER', 1100, 230, lt, tSu, 99)];
      S.D.sfx = [[tAc, 'tension', .25], [tCh, 'pop', .25], [tPo - 1, 'creak', .3], [tPo, 'scrape', .4], [tDa, 'hit', .4], [tDa + .1, 'pop', .3], [tIn, 'alarm', .1], [tSc - .4, 'paper', .35], [tSc, 'scrape', .5], [tHu, 'tick', .3], [tTa, 'drone', .15], [tSu, 'stamp', .35]]; } },

  // 4.08 New Year's Eve: fireworks over the city while a cargo ship's anchor chain rattles down (snips 19->20); cut to the Helsinki courtroom: gavel, two led out, APPEALING stamp
  { plate: 'courtroom', cam: { z: [1.15, 1.25], x: [1280, 1280], y: [900, 920] }, bed: [['wind_loop', .08], ['office_loop', .04]], light: { dir: -1, key: 'rgba(255,220,180,.1)' },
    init: S => { const tYe = at(S, 'year'), tNe = at(S, 'New'), tGu = at(S, 'Gulf'), tFi = at(S, 'Fitburg.'), tNo = at(S, 'November'), tHe = at(S, 'Helsinki'), tNw = at(S, 'new.'), tCo = at(S, 'convicted'), tAg = at(S, 'aggravated'), tJa = at(S, 'jailed'), tAp = at(S, 'appeal.'), FL = 1400;
      const tCt = tNo - .3; const sea = (c, lt) => { // ocean_night sub-region painted into the visible world rect, plus fireworks + ship
          const X0 = 0, Y0 = 0; c.drawImage(K.imgs.ocean_night, 1100, 100, 1400, 820, 0, 0, 2560, 1500); const hy = (640 - 100) * 1.83;
          fireworks(c, lt, 1300, 1100, 380, 300, .7); waves(c, lt, hy + 20, 1500, 40, '200,220,255', .2);
          const sx = 700 + 120 * K.seg(lt, 0, tCt); UC.ship(c, sx, 1180, 1.1, lt, 'cargo'); const d = E.out(K.seg(lt, tGu, tFi + .3)); c.strokeStyle = '#3a3e46'; c.lineWidth = 9; c.setLineDash([16, 7]); c.lineDashOffset = -lt * 60; c.beginPath(); c.moveTo(sx + 240, 1140); c.lineTo(sx + 250 - 120 * d, 1140 + 500 * d); c.stroke(); c.setLineDash([]); c.lineDashOffset = 0;
          txt(c, 'FITBURG', sx - 40, 1100, 30, '#fff', 'center', 'Anton'); fall(c, lt, 60, '240,245,255', 0, 2560, 0, 1440, 90, 3); };
      S.D.figs = [{ x: 1000, y: FL, s: 1.55, ...UC.CAPTAIN2(), facing: 1, mood: 'neutral', walk: { x0: -400, x1: 1000, t0: tCt + .2, dur: 2.6 }, anim: (o, lt) => { if (o.pose === 'walk') return; o.lean = Math.sin(lt * 1.2) * 2; if (lt > tCo) o.mood = 'sad'; if (lt > tAp - .3) { o.pose = 'point'; o.mood = 'angry'; } } },
        { x: 1560, y: FL, s: 1.5, ...UC.LOCAL(4), facing: -1, mood: 'neutral', walk: { x0: 2900, x1: 1560, t0: tCt + .4, dur: 2.8 }, anim: (o, lt) => { if (o.pose === 'walk') return; o.lean = Math.sin(lt * 1.1 + 1) * 2; if (lt > tCo) { o.mood = 'sad'; o.pose = 'shrug'; } } },
        { x: 1280, y: 770, s: .85, ...FIJUDGE(), facing: 1, mood: 'neutral', anim: (o, lt) => { o.lean = Math.sin(lt * .9) * 1.5; if (lt > tCo - .2 && lt < tCo + 1.2) o.pose = 'point'; } }];
      S.D.live = [(c, lt) => { // neutral court: cover flags with Finnish flags, seal with a plain scales disc
          for (const fx of [1020, 1540]) { c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(fx, 335, 128, 150); c.strokeRect(fx, 335, 128, 150); c.fillStyle = '#1e4aa0'; c.fillRect(fx, 395, 128, 26); c.fillRect(fx + 36, 335, 26, 150); }
          c.fillStyle = '#c8a040'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.arc(1280, 212, 64, 0, 7); c.fill(); c.stroke(); c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(1280, 170); c.lineTo(1280, 250); c.moveTo(1240, 190); c.lineTo(1320, 190); c.stroke(); for (const s of [-1, 1]) { c.beginPath(); c.arc(1280 + s * 40, 210, 16, 0, Math.PI); c.stroke(); }
          TW.glow(c, 1280, 400, 700, '255,230,190', .12); dust(c, lt, 20, '255,240,210', 300, 2000, 300, 1000); }];
      S.D.front = [(c, lt) => { // bench front panel hides the judge's lower body, gavel on it
          c.fillStyle = '#5e3f26'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(1080, 650, 400, 270); c.strokeRect(1080, 650, 400, 270); c.fillStyle = '#4a3220'; for (let k = 0; k < 3; k++) c.fillRect(1100 + k * 125, 680, 110, 210);
          const hit = lt > tCo - .3 && lt < tCo + .2 ? -0.9 * (1 - K.seg(lt, tCo - .3, tCo)) : (lt > tJa - .3 && lt < tJa + .2 ? -0.9 * (1 - K.seg(lt, tJa - .3, tJa)) : 0); WN.gavel(c, 1400, 650, .7, hit);
          if (lt < tCt + .25) { sea(c, lt); } const f = 1 - K.seg(lt, tCt, tCt + .5); if (lt > tCt - .1 && f > 0) { c.fillStyle = `rgba(255,255,255,${f})`; c.fillRect(0, 0, 2560, 1500); } }];
      S.D.over = [(c, lt) => ntag(c, "GULF OF FINLAND · NEW YEAR'S EVE", 560, 100, lt, tNe, { until: tCt }),
        (c, lt) => hud(c, lt, 19, 20, tFi, .6),
        (c, lt) => ntag(c, 'HELSINKI · NOV 2026', 380, 100, lt, tHe),
        (c, lt) => K.card(c, 'A FIRST', lt, { at: tNw - .2, x: 380, y: 210, px: 38, rot: 2, bg: '#fff', until: tAg }),
        (c, lt) => K.card(c, 'AGGRAVATED SABOTAGE', lt, { at: tAg - .2, x: 420, y: 210, px: 40, rot: -2, bg: '#e2342e', color: '#fff' }),
        (c, lt) => K.card(c, 'BOTH JAILED', lt, { at: tJa, x: 1500, y: 140, px: 44, rot: 2, bg: GOLD }),
        (c, lt) => { const a = E.out(K.seg(lt, tAp - 1, tAp - .5)); if (a <= 0) return; c.save(); c.translate((1 - a) * -500, 0); c.translate(330, 420); c.rotate(-.04); c.fillStyle = '#e8d8a8'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -190, -120, 380, 240, 8); c.fill(); c.stroke(); txt(c, 'CASE FILE', 0, -80, 34, INK, 'center', 'Anton'); txt(c, 'THE CAPTAIN', 0, -30, 30, INK, 'center', 'Oswald'); c.restore(); JD.stamp(c, 330, 460, .55, 'APPEALING', K.seg(lt, tAp, tAp + .5)); }];
      S.D.sfx = [[tYe, 'tick', .2], [tNe, 'pop', .35], [tNe + .6, 'pop', .3], [tNe + 1.3, 'pop', .3], [tGu, 'creak', .35], [tGu + .3, 'scrape', .45], [tFi, 'hit', .4], [tCt, 'whoosh', .4], [tHe, 'footsteps', .3], [tCo, 'hit', .6], [tAg, 'drum', .3], [tJa, 'hit', .6], [tJa + .1, 'door_slam', .3], [tAp - 1, 'paper', .3], [tAp, 'stamp', .5]]; } },

  // 4.09 Perth coast at dusk: a ship crosses the cable protection zone; two cables flash red back to back (snips 20->22); police magnifier; nobody charged
  { plate: 'perth_coast', cam: { z: [1.2, 1.3], x: [1560, 1240], y: [820, 820] }, bed: [['ocean_loop', .18], ['wind_loop', .06]], light: { dir: -1, key: 'rgba(255,170,120,.14)' },
    init: S => { const tEu = at(S, 'Europe.'), tAu = at(S, 'August'), tTw = at(S, 'two'), tFa = at(S, 'faults'), tBa = at(S, 'back'), tSh = at(S, 'ship'), tPo = at(S, 'police'), tAs = at(S, 'assessing'), tNo = at(S, 'Nobody');
      const C1 = [[1380, 1010], [1250, 800], [1120, 610]], C2 = [[1640, 960], [1620, 790], [1600, 610]], f1 = tFa, f2 = Math.max(tFa + .8, tBa);
      S.D.live = [(c, lt) => { waves(c, lt, 620, 1100, 40, '255,220,190', .25);
          c.fillStyle = `rgba(242,193,74,${.1 + .04 * Math.sin(lt * 2)})`; c.beginPath(); c.moveTo(1330, 1010); c.lineTo(1100, 610); c.lineTo(1620, 610); c.lineTo(1700, 960); c.closePath(); c.fill();
          [[C1, f1], [C2, f2]].forEach(([P, tf]) => { const bad = lt > tf; mline(c, P, lt, { col: bad ? (Math.sin(lt * 10) > 0 ? '#ff3a2a' : '#7a1a10') : '#3ad0ff', w: 5, dash: [16, 10], flow: bad ? 0 : 1, nd: 6, dr: 4 }); snapFx(c, P[1][0], P[1][1], lt, tf, 1); if (bad) TW.glow(c, P[1][0], P[1][1], 120, '255,50,40', .3 + .2 * Math.sin(lt * 10)); });
          const sx = 2500 - 1700 * K.seg(lt, .2, tNo); shipL(c, sx, 790, .42, lt, 'cargo'); for (let k = 0; k < 4; k++) TW.glow(c, 1950 + k * 140, 560, 40, '255,220,150', .35 + .15 * Math.sin(lt * 3 + k)); dust(c, lt, 14, '255,220,190', 0, 2560, 200, 800); }];
      S.D.over = [(c, lt) => K.card(c, "NOT JUST EUROPE", lt, { at: tEu - .4, x: 420, y: 110, px: 40, rot: -2, bg: '#fff', until: tAu + .3 }),
        (c, lt) => ntag(c, 'PERTH · AUG 2026', 420, 100, lt, tAu + .3), (c, lt) => K.card(c, 'PROTECTION ZONE', lt, { at: tTw, x: 420, y: 210, px: 32, rot: 2, bg: GOLD, until: tPo }),
        (c, lt) => K.card(c, 'FAULT 1', lt, { at: f1, x: 700, y: 330, px: 34, rot: -3, bg: '#e2342e', color: '#fff' }), (c, lt) => K.card(c, 'FAULT 2', lt, { at: f2, x: 1050, y: 330, px: 34, rot: 3, bg: '#e2342e', color: '#fff' }),
        (c, lt) => hud(c, lt, 20, 22, f1, f2 - f1 + .6),
        (c, lt) => { const a = E.back(K.seg(lt, tPo - .3, tPo + .1)); if (a <= 0) return; c.save(); c.translate(400, 420); c.scale(a, a); c.fillStyle = '#1e3a7a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 60 : 90, an = k * Math.PI / 5 - Math.PI / 2; c.lineTo(Math.cos(an) * r, Math.sin(an) * r); } c.closePath(); c.fill(); c.stroke(); txt(c, 'POLICE', 0, 4, 26, '#fff', 'center', 'Anton');
          const sw = Math.sin(lt * 2) * 40; c.translate(170 + sw, 20); c.strokeStyle = INK; c.lineWidth = 10; c.beginPath(); c.moveTo(30, 30); c.lineTo(80, 80); c.stroke(); c.fillStyle = 'rgba(200,230,255,.4)'; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 44, 0, 7); c.fill(); c.stroke(); c.restore(); },
        (c, lt) => warn(c, 'UNDER INVESTIGATION', 400, 560, lt, tAs, 99), (c, lt) => K.card(c, 'NOBODY CHARGED', lt, { at: tNo, x: 860, y: 210, px: 40, rot: -2, bg: '#fff' })];
      S.D.sfx = [[tEu, 'whoosh_soft', .25], [tAu, 'pop', .25], [tTw, 'tick', .2], [f1, 'hit', .45], [f1 + .05, 'alarm', .12], [f2, 'hit', .45], [tSh, 'drone', .2], [tPo - .3, 'pop', .3], [tAs, 'tick', .25], [tNo, 'thud', .3]]; } },

  // 4.10 worldmap, whole world: ~200 fault pins pop like popcorn; one pulses 'right now'; then a red cable-repair ship token sails in from the right with a horn
  { plate: 'worldmap', cam: { z: [1.3, 1.02], x: [1300, 1280], y: [700, 720] }, bed: [['office_loop', .06], ['ocean_loop', .05]], light: { dir: 1, key: 'rgba(255,220,170,.1)' },
    init: S => { const tAd = at(S, 'Add'), tTw = at(S, 'two'), tYe = at(S, 'year.'), tSo = at(S, 'Somewhere,'), tNo = at(S, 'now,'), tNe = at(S, 'never'), tFl = at(S, 'fleet'), tFi = at(S, 'fix');
      const hubs = [UKC, [872, 487], [755, 540], [505, 570], [1250, 565], JED, [1600, 700], [1900, 750], [1975, 645], [2090, 575], [1933, 967], [2282, 922], [1100, 780], [1400, 1000], [780, 850], [620, 700], [1720, 820]];
      const P = []; for (let k = 0; k < 200; k++) { const h = hubs[k % hubs.length]; P.push([h[0] + Math.sin(k * 12.9898) * 90, h[1] + Math.cos(k * 78.233) * 60, k]); }
      const tP = k => tAd + (tYe - tAd + .5) * (k / 200) ** .7;
      S.D.live = [(c, lt) => { for (const [x, y, k] of P) { const a = E.back(K.seg(lt, tP(k), tP(k) + .25)); if (a <= 0) continue; pin(c, x, y, .35, k % 7 ? '#e2342e' : '#f2a01a', a * (lt > tNe ? .75 : 1)); }
          if (lt > tSo) { const x = JED[0] + 40, y = JED[1] + 60; const p = (lt * 1.2) % 1; c.strokeStyle = `rgba(255,60,40,${1 - p})`; c.lineWidth = 6; c.beginPath(); c.arc(x, y - 12, 20 + 80 * p, 0, 7); c.stroke(); pin(c, x, y, .8, '#ff2a1a', E.back(K.seg(lt, tSo, tSo + .3))); }
          if (lt > tFl - 1.5) { const sx = 2700 - 840 * E.out(K.seg(lt, tFl - 1.5, tFi + 1)); for (let k = 0; k < 5; k++) { c.strokeStyle = `rgba(60,90,140,${.4 - k * .07})`; c.lineWidth = 3; c.beginPath(); c.moveTo(sx + 130 + k * 40, 880 + k * 6); c.lineTo(sx + 170 + k * 40, 880 + k * 6); c.stroke(); } shipL(c, sx, 870, .32, lt, 'cable'); }
          dust(c, lt, 20, '255,240,210', 0, 2560, 100, 1200, 8); }];
      S.D.over = [(c, lt) => { if (lt < tTw - .3) return; const a = E.back(K.seg(lt, tTw - .3, tTw)); c.save(); c.translate(560, 120); c.scale(a, a); c.fillStyle = 'rgba(10,14,20,.88)'; c.strokeStyle = '#fff'; c.lineWidth = 4; rr(c, -330, -56, 660, 112, 16); c.fill(); c.stroke(); txt(c, '~', -270, 2, 60, '#fff', 'center', 'Anton'); JD.counter(c, -170, 2, 72, Math.round(200 * E.out(K.seg(lt, tAd, tYe + .5))), ''); txt(c, 'FAULTS A YEAR', -80, 4, 44, '#f2c14a', 'left', 'Anton'); c.restore(); },
        (c, lt) => K.card(c, 'ONE IS BROKEN RIGHT NOW', lt, { at: tSo, x: 560, y: 250, px: 36, rot: 2, bg: '#e2342e', color: '#fff', until: tFl - .3 }),
        (c, lt) => K.card(c, "YOU ALMOST NEVER NOTICE", lt, { at: tNe - .2, x: 560, y: 350, px: 34, rot: -2, bg: '#fff', until: tFl - .3 }),
        (c, lt) => K.card(c, 'THE REPAIR FLEET', lt, { at: tFl, x: 1300, y: 250, px: 48, rot: -2, bg: GOLD })];
      const pops = []; for (let k = 0; k < 200; k += 9) pops.push([tP(k), 'pop', .18]);
      S.D.sfx = [[tAd, 'whoosh_soft', .25], ...pops, [tSo, 'alarm', .1], [tNo, 'chime', .25], [tNe, 'tick', .2], [tFl - 1.5, 'swell', .45], [tFl, 'riser', .3], [tFi, 'chime', .3]]; } },
];
