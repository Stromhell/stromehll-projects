// MB act 3 - Beast Games: the format goes to Amazon, 2,000 players in Las Vegas chasing $5,000,000 (3.00); the claims: missed meals, medication, injuries,
// 20 hours without food vs MRBEAST: MEALS WERE OFFERED (3.01); five anonymous contestants, proposed class action, still not resolved (3.02); his reply: unions, 1,950 of 2,000 phoned, no broken bones (3.03).
// Plates: stadium, warehouse, courtroom, office. Counter held at 8,450.
for (const n of ['stadium', 'warehouse', 'courtroom', 'office']) K.load(n, PL + n + '.jpg');
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a', seg = K.seg;
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const card = (c, t, lt, o = {}) => K.card(c, t, lt, Object.assign({}, o, { px: Math.min(48, o.px ?? 42), until: o.until ?? (o.at ?? 0) + 3.6 }));
const claimAt = (c, x, y, s, text, lt, t0, kind) => { if (lt >= t0) EK.claim(c, x, y, s, text, K.clamp((lt - t0) / .4), kind); };
const COUNT = (alpha = .7) => (c, lt) => MB.counter(c, lt, 8450, { sub: 'PEOPLE INSIDE TODAY: 4.7', alpha });
const dust = (c, lt, n, col, x0, w, y0, h) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * 14 * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.12 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
// piecewise walking: legs [[t0, dur, x0, x1], ...]; between legs the figure stands at the last x
const path = (o, lt, legs, s) => { o.x = legs[0][2]; for (const [t0, d, x0, x1] of legs) { if (lt < t0) break; if (lt <= t0 + d) { const w = R.walkX(lt, x0, x1, t0, d, s); o.x = w.x; o.t = w.phase; o.walkPhase = w.phase; o.pose = 'walk'; o.facing = x1 >= x0 ? 1 : -1; return true; } o.x = x1; } return false; };
const bubble = (c, s, x, y, lt, t0, until = 99, px = 38, tx = null, ty = null) => { const a = E.back(K.seg(lt, t0, t0 + .3)) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.font = `${px}px Anton`; const lines = s.split('\n'), w = Math.max(...lines.map(l => c.measureText(l).width)) + 50, h = lines.length * px * 1.2 + 30;
  c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -w / 2, -h / 2, w, h, 24); c.fill(); c.stroke(); if (tx != null) { c.beginPath(); c.moveTo(-18, h / 2 - 3); c.lineTo((tx - x) / a, (ty - y) / a); c.lineTo(18, h / 2 - 3); c.fill(); c.stroke(); c.fillRect(-16, h / 2 - 8, 32, 8); }
  lines.forEach((l, i) => txt(c, l, 0, -h / 2 + 15 + px * .6 + i * px * 1.2, px, INK, 'center', 'Anton')); c.restore(); };
const megaphone = (c) => { c.save(); c.translate(0, 8); c.fillStyle = '#f2f2f4'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(-7, 0); c.lineTo(7, 0); c.lineTo(22, 62); c.lineTo(-22, 62); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#e2342e'; c.fillRect(-20, 50, 40, 8); c.fillStyle = '#2a2a30'; c.fillRect(-4, -10, 8, 12); c.restore(); };
const tray = (c) => { c.save(); c.rotate(1.2); c.fillStyle = '#b8bcc6'; c.strokeStyle = INK; c.lineWidth = 3; rr(c, -10, -60, 22, 120, 5); c.fill(); c.stroke(); for (const yy of [-34, 6, 40]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(-14, yy, 13, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#e8a040'; c.beginPath(); c.arc(-16, yy, 7, 0, 7); c.fill(); } c.restore(); };
const cot = (c, x, fl, s, len = 420) => { const top = fl - 47.6 * s, L = len * s; c.save(); c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(x, fl + 2, L * .55, 12 * s, 0, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 5 * s; c.fillStyle = '#4a5a3a';
  for (const k of [-1, 1]) { c.beginPath(); c.moveTo(x + k * L * .45, top + 6 * s); c.lineTo(x + k * L * .38, fl); c.moveTo(x + k * L * .38, top + 6 * s); c.lineTo(x + k * L * .45, fl); c.strokeStyle = '#2a2a2e'; c.stroke(); }
  rr(c, x - L / 2, top - 2 * s, L, 12 * s, 5 * s); c.fill(); c.strokeStyle = INK; c.stroke(); c.fillStyle = '#d8d4c4'; rr(c, x - L / 2 + 6, top - 10 * s, 70 * s, 12 * s, 5 * s); c.fill(); c.stroke(); c.restore(); };
const chairS = (c, x, fl, s, f = 1) => { const top = fl - 47.6 * s; c.save(); c.fillStyle = '#26282e'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, x - 44 * s, top, 88 * s, 12 * s, 4); c.fill(); c.stroke(); rr(c, x - f * 52 * s - 8 * s, top - 120 * s, 16 * s, 126 * s, 6); c.fill(); c.stroke();
  c.fillRect(x - 4 * s, top + 12 * s, 8 * s, fl - top - 20 * s); c.beginPath(); c.ellipse(x, fl - 4, 40 * s, 7 * s, 0, 0, 7); c.fill(); c.stroke(); c.restore(); };
const tickList = (c, items, x, y, lt) => items.forEach(([s, t0], i) => { const a = pop(lt, t0, .35); if (a <= 0) return; c.save(); c.translate(x, y + i * 72); c.scale(a, a); c.font = '36px Anton'; const w = c.measureText(s).width + 90; c.fillStyle = 'rgba(16,14,22,.88)'; rr(c, 0, -28, w, 56, 12); c.fill(); c.strokeStyle = '#f2c14a'; c.lineWidth = 3; c.stroke();
  c.fillStyle = '#f2c14a'; rr(c, 12, -16, 32, 32, 6); c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(19, 0); c.lineTo(27, 9); c.lineTo(39, -10); c.stroke(); txt(c, s, 58, 2, 36, '#fff', 'left', 'Anton'); c.restore(); });

window.SHOTS = [
  // 3.00 stadium by day: a river of numbered contestants streams across the pitch; BEAST GAMES board flips to $5,000,000; Jimmy on a podium with a megaphone
  { plate: 'stadium', cam: { z: [1.15, 1.32], x: [1120, 1340], y: [780, 810] }, bed: [['crowd_loop', .1], ['wind_loop', .02]], light: { dir: 1, key: 'rgba(255,236,190,.14)' },
    init: S => { const tWh = at(S, 'While'), tAm = at(S, 'Amazon.'), tJu = at(S, 'July'), tTh = at(S, 'thousand'), tLa = at(S, 'Las'), tBe = at(S, 'Beast'), tCh = at(S, 'chasing'), tFi = at(S, 'five'), PX = 1960, PY = 1120, PH = 150;
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(255,240,205,.12)'; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1300, 120, 900, '255,240,200', .25);
          // big board in the stands
          c.save(); c.translate(1500, 520); c.scale(.7, .7); c.fillStyle = '#121218'; c.strokeStyle = INK; c.lineWidth = 8; rr(c, -480, -150, 960, 300, 18); c.fill(); c.stroke(); c.fillStyle = '#2a2a34'; c.fillRect(-470, -140, 940, 90);
          txt(c, 'BEAST GAMES', 0, -94, 70, '#ffd24a', 'center', 'Anton'); const v = Math.round(5000000 * E.out(seg(lt, tCh - .2, tFi + 1.2))); const sv = '$' + v.toLocaleString('en-US');
          c.save(); c.shadowColor = '#7aff9a'; c.shadowBlur = 20 * seg(lt, tFi, tFi + 1); txt(c, sv, 0, 50, 120, '#9aff9a', 'center', 'Anton'); c.restore(); txt(c, 'PRIZE', -440, 50, 30, 'rgba(255,255,255,.6)', 'left', 'Oswald');
          for (let k = 0; k < 18; k++) { c.fillStyle = `rgba(255,220,120,${.4 + .4 * Math.sin(lt * 6 + k)})`; c.beginPath(); c.arc(-460 + k * 54, 140, 6, 0, 7); c.fill(); } c.restore(); TW.glow(c, 1500, 540, 450, '160,255,160', .1 * seg(lt, tFi, tFi + 1));
          // podium
          c.save(); c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(PX, PY + 4, 190, 20, 0, 0, 7); c.fill(); c.fillStyle = '#2f7ae0'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, PX - 160, PY - PH, 320, PH, 10); c.fill(); c.stroke(); c.fillStyle = '#1e5ab0'; c.fillRect(PX - 160, PY - PH, 320, 24); c.strokeRect(PX - 160, PY - PH, 320, 24); txt(c, 'HOST', PX, PY - 62, 50, '#fff', 'center', 'Anton'); c.restore(); }];
      const ROW = [[1200, .8], [1290, .88], [1380, .96]], N = 15, sp = 250;
      S.D.figs = [{ x: PX, y: PY - PH, s: .88, ...MB.JIMMY(), pose: 'stand', facing: -1, mood: 'happy', hold: { near: megaphone }, talk: [tBe - .3, tFi + 1.5], anim: (o, lt) => { o.lean = Math.sin(lt * 1.3) * 2; if (lt > tLa - .4) o.arms = () => ({ shR: 72 + Math.sin(lt * 3) * 4, elR: -88, handR: 'fist', shL: lt > tFi ? 140 : 10, elL: -20, handL: lt > tFi ? 'open' : 'relaxed' }); } },
        ...Array.from({ length: N }, (_, i) => { const r = i % 3, [y, s] = ROW[r], col = Math.floor(i / 3), x1 = 1640 - col * 270 - r * 110, x0 = x1 - 1500, t0 = i * .45; return { x: x0, y, s, ...MB.CONTESTANT(i), facing: 1, mood: i % 4 === 0 ? 'happy' : 'neutral', seed: 40 + i, walk: { x0, x1, t0, dur: 1500 / 240 }, anim: (o, lt) => { if (lt > t0 + 1500 / 240) { o.facing = 1; o.pose = lt > tFi + i * .05 ? 'cheer' : 'stand'; o.mood = lt > tFi ? 'happy' : o.mood; } } }; })];
      S.D.over = [COUNT(.7), (c, lt) => card(c, 'THE FORMAT GOES TO AMAZON', lt, { at: tAm - .4, x: 400, y: 110, px: 40, rot: -2, bg: GOLD, until: tTh }),
        (c, lt) => MB.dateTag(c, 190, 280, 'JUL 2024', seg(lt, tJu, tJu + .4)),
        (c, lt) => { const a = pop(lt, tTh - .2, .35); if (a <= 0) return; c.save(); c.translate(290, 120); c.scale(a * .8, a * .8); c.fillStyle = 'rgba(16,14,22,.9)'; rr(c, -230, -70, 460, 140, 18); c.fill(); c.strokeStyle = GOLD; c.lineWidth = 4; c.stroke(); JD.counter(c, 0, -12, 76, 2000 * E.out(seg(lt, tTh - .2, tTh + 1.4))); txt(c, 'PLAYERS', 0, 46, 28, '#ffd24a', 'center', 'Oswald'); c.restore(); },
        (c, lt) => card(c, 'LAS VEGAS', lt, { at: tLa, x: 470, y: 285, px: 40, rot: 2, bg: '#f6eedc', until: 99 })];
      S.D.sfx = [[tWh, 'footsteps', .3], [tAm, 'whoosh', .25], [tJu, 'pop', .2], [tTh, 'crowd_cheer', .25], [tLa, 'pop', .2], [tBe, 'drum', .3], [tCh, 'coins', .2], [tFi, 'coins_cascade', .3], [tFi + .5, 'crowd_cheer', .3]]; } },

  // 3.01 warehouse holding area at night: contestants on cots, empty plate, pill bottle '?', wall clock racing to 20 HRS; claims tags; a crew member brings a tray (MRBEAST: MEALS WERE OFFERED)
  { plate: 'warehouse', cam: { z: [1.2, 1.36], x: [1260, 1380], y: [890, 900] }, bed: [['hum_loop', .08], ['night_loop', .03]], light: { dir: -1, key: 'rgba(150,170,255,.12)' },
    init: S => { const tWr = at(S, 'wrong'), tCo = at(S, 'Contestants'), tMe = at(S, 'meals,'), tMd = at(S, 'medication,'), tIn = at(S, 'injuries.'), tTw = at(S, 'twenty'), tFo = at(S, 'food.'), tSi = at(S, 'side'), tOf = at(S, 'offered.'), FL = 1330, BF = 1070, s = 1.1, bs = .75;
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(8,12,36,.55)'; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1280, 40, 900, '255,240,200', .22 + .03 * Math.sin(lt * 20));
          // wall clock racing to 20 HRS
          const h = 20 * seg(lt, tTw - 1.5, tFo), cx = 760, cy = 540; c.save(); c.fillStyle = '#f4f2ea'; c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.arc(cx, cy, 86, 0, 7); c.fill(); c.stroke(); for (let k = 0; k < 12; k++) { const a = k * .5236; c.fillStyle = INK; c.fillRect(cx + Math.cos(a) * 70 - 3, cy + Math.sin(a) * 70 - 3, 6, 6); }
          const hm = lt * .4 + h * Math.PI * 2; c.lineWidth = 7; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.sin(hm) * 62, cy - Math.cos(hm) * 62); c.stroke(); c.lineWidth = 9; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.sin(hm / 12) * 40, cy - Math.cos(hm / 12) * 40); c.stroke();
          c.fillStyle = '#16181e'; rr(c, cx - 90, cy + 110, 180, 60, 8); c.fill(); c.stroke(); txt(c, Math.floor(h) + ' HRS', cx, cy + 142, 40, h >= 20 ? '#ff5a4a' : '#ffd24a', 'center', 'Anton'); c.restore();
          dust(c, lt, 22, '200,210,255', 300, 2000, 200, 900);
          for (const [x, k] of [[620, 0], [1500, 0], [2000, 0]]) cot(c, x, BF, bs);
          cot(c, 1050, FL, s); cot(c, 1760, FL, s); }];
      S.D.figs = [{ x: 620, y: BF, s: bs, ...MB.CONTESTANT(4), pose: 'sit', facing: 1, mood: 'sad', anim: (o, lt) => { o.lean = 10 + Math.sin(lt) * 2; } },
        { x: 1500, y: BF, s: bs, ...MB.CONTESTANT(7), pose: 'sit', facing: -1, mood: 'worried', anim: (o, lt) => { o.lean = 6 + Math.sin(lt * 1.2) * 2; o.pose = lt > tIn - .3 ? 'think' : 'sit'; if (o.pose === 'think') o.pose = 'sit', o.arms = () => ({ shL: 20, elL: -100, shR: 10, elR: -20 }); } },
        { x: 2000, y: BF, s: bs, ...MB.CONTESTANT(6), pose: 'sit', facing: -1, mood: 'sad', anim: (o, lt) => { o.lean = 8 + Math.sin(lt * .8) * 3; } },
        { x: 1050, y: FL, s, ...MB.CONTESTANT(1), pose: 'sit', facing: 1, mood: 'sad', talk: [tTw - .2, tFo + .3], anim: (o, lt) => { o.lean = 8 + Math.sin(lt * 1.1) * 2; if (lt > tMe - .3) o.arms = () => ({ shR: 25, elR: -95, handR: 'open', shL: 25, elL: -95, handL: 'open' }); if (lt > tSi) o.facing = 1; } },
        { x: 1760, y: FL, s, ...MB.CONTESTANT(2), pose: 'sit', facing: -1, mood: 'worried', anim: (o, lt) => { o.lean = 5 + Math.sin(lt * 1.3) * 2; if (lt > tIn - .3) o.arms = () => ({ shL: 40, elL: -60, shR: 20, elR: -70, handR: 'open' }); } },
        { x: 2850, y: FL, s, ...MB.STAFF(3), pose: 'stand', facing: -1, mood: 'neutral', hold: { near: tray }, anim: (o, lt) => { path(o, lt, [[tSi - .4, 2.0, 2850, 2150]], s); o.arms = CARRY; if (o.pose !== 'walk') o.facing = -1; } }];
      S.D.front = [(c, lt) => { // empty plate (spins a little) + pill bottle with a '?'
          c.save(); c.translate(1330, FL + 8); c.scale(1, .35); c.rotate(lt * .6); c.fillStyle = '#f4f4f0'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 60, 0, 7); c.fill(); c.stroke(); c.strokeStyle = '#c8c8c0'; c.beginPath(); c.arc(0, 0, 40, 0, 7); c.stroke(); c.restore();
          c.save(); c.translate(1960, FL + 4); c.fillStyle = '#e88a2a'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -24, -70, 48, 70, 6); c.fill(); c.stroke(); c.fillStyle = '#fff'; rr(c, -28, -84, 56, 18, 4); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.fillRect(-18, -54, 36, 30); txt(c, '?', 0, -38, 30, '#c8262e', 'center', 'Anton'); c.restore();
          const q = pop(lt, tMd, .35); if (q > 0) { c.save(); c.translate(1960, FL - 130); c.scale(q, q); txt(c, '?', 0, 0, 90, '#ffd24a', 'center', 'Anton'); c.restore(); } }];
      S.D.over = [COUNT(.7), (c, lt) => card(c, 'IT WENT WRONG FAST?', lt, { at: tWr - .3, x: 700, y: 120, px: 40, rot: -2, bg: GOLD, until: tTw - .1 }),
        (c, lt) => claimAt(c, 260, 200, 1, "CONTESTANTS' CLAIMS", lt, tCo - .2), (c, lt) => tickList(c, [['MISSED MEALS', tMe], ['MISSING MEDICATION', tMd], ['INJURIES', tIn]], 1380, 250, lt),
        (c, lt) => card(c, "'20+ HOURS WITHOUT FOOD'", lt, { at: tTw, x: 700, y: 120, px: 42, rot: 2, bg: '#e2342e', color: '#fff', until: 99 }),
        (c, lt) => claimAt(c, 1440, 500, 1, 'MRBEAST: MEALS WERE OFFERED', lt, tSi, 'blue')];
      S.D.sfx = [[tWr, 'tension', .15], [tCo, 'pop', .2], [tMe, 'tick', .25], [tMd, 'tick', .25], [tIn, 'tick', .25], [tTw - 1.4, 'tick', .2], [tTw, 'hit', .3], [tFo, 'alarm', .1], [tSi - .4, 'footsteps', .3], [tSi, 'pop', .2], [tOf, 'chime', .2]]; } },

  // 3.02 courtroom: five faceless contestants on a bench; folder PROPOSED CLASS ACTION slaps the desk; allegations tick; gavel hovers, never falls: NOT RESOLVED
  { plate: 'courtroom', cam: { z: [1.25, 1.42], x: [1150, 1260], y: [830, 850] }, bed: [['hum_loop', .06], ['office_loop', .02]], light: { dir: 1, key: 'rgba(255,220,170,.1)' },
    init: S => { const tSe = at(S, 'September'), tFi = at(S, 'five'), tCl = at(S, 'class'), tTh = at(S, 'They'), tWa = at(S, 'wages,'), tUn = at(S, 'unsafe'), tSx = at(S, 'sexual'), tSt = at(S, 'still'), tRe = at(S, 'resolved.'), FL = 1340;
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(20,12,6,.18)'; c.fillRect(0, 0, 2560, 1440); dust(c, lt, 24, '255,230,190', 300, 2000, 200, 900);
          // bench for the five
          c.save(); c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(760, FL + 4, 500, 18, 0, 0, 7); c.fill(); c.fillStyle = '#6a4224'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, 300, FL - 60, 920, 22, 6); c.fill(); c.stroke(); for (const x of [330, 1170]) { c.fillRect(x, FL - 40, 22, 40); c.strokeRect(x, FL - 40, 22, 40); } c.restore();
          const sp = seg(lt, tFi - .2, tFi + .6); TW.glow(c, 760, FL - 200, 600, '255,240,200', .25 * sp);
          [420, 590, 760, 930, 1100].forEach((x, i) => EK.silhouette(c, x, FL - 20, 1.0 + .02 * Math.sin(lt * 1.5 + i), null, { sit: true, col: '#22202a' }));
          [420, 590, 760, 930, 1100].forEach((x, i) => { const a = pop(lt, tFi + i * .12, .3); if (a <= 0) return; c.save(); c.translate(x, FL - 330); c.scale(a, a); c.fillStyle = 'rgba(20,18,24,.88)'; rr(c, -50, -20, 100, 40, 20); c.fill(); txt(c, 'ANON', 0, 2, 24, '#fff', 'center', 'Oswald'); c.restore(); }); }];
      S.D.figs = [{ x: 1280, y: 700, s: .9, ...LJ.JUDGE(), pose: 'sit', facing: 1, mood: 'neutral', anim: (o, lt) => { o.lean = Math.sin(lt * .8) * 2; if (lt > tSt - .3) o.mood = 'worried'; } }];
      S.D.front = [(c, lt) => { // judge's bench front redrawn so the judge sits behind it; gavel hovers
          c.save(); c.fillStyle = '#5a361c'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(850, 640, 860, 300); c.strokeRect(850, 640, 860, 300); c.fillStyle = '#7a4a26'; rr(c, 830, 620, 900, 26, 6); c.fill(); c.stroke(); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 4; for (let k = 0; k < 4; k++) c.strokeRect(890 + k * 205, 680, 170, 220); c.restore();
          LJ.gavel(c, 1520, 624, .9, .25 + .12 * Math.sin(lt * 2.2));
          // folder slaps onto the right desk
          const u = seg(lt, tCl - .3, tCl + .15); if (u > 0) { const y = 880 - 400 * (1 - u) * (1 - u); c.save(); c.translate(1900, y); c.rotate(-.05 + (1 - u) * .3); const sc = 1 + .3 * (1 - u); c.scale(sc, sc); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(-240, -10, 490, 30); c.fillStyle = '#e8c27a'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -250, -150, 480, 160, 10); c.fill(); c.stroke(); c.fillStyle = '#d8ae60'; rr(c, -250, -172, 150, 30, 8); c.fill(); c.stroke();
            txt(c, 'PROPOSED CLASS ACTION', -10, -96, 40, INK, 'center', 'Anton'); txt(c, 'SEP 2024', -10, -42, 32, '#8a2a1a', 'center', 'Anton'); c.restore(); if (u >= 1) JD.stamp(c, 1900, 650, .6, 'NOT RESOLVED', seg(lt, tRe - .2, tRe + .3)); } }];
      S.D.over = [COUNT(.6), (c, lt) => MB.dateTag(c, 230, 110, 'SEP 2024', seg(lt, tSe, tSe + .4)), (c, lt) => card(c, 'FIVE ANONYMOUS CONTESTANTS', lt, { at: tFi, x: 760, y: 110, px: 38, rot: -2, bg: GOLD, until: tTh }),
        (c, lt) => claimAt(c, 260, 200, 1, 'LAWSUIT CLAIMS', lt, tTh - .2), (c, lt) => tickList(c, [['UNPAID WAGES', tWa], ['UNSAFE CONDITIONS', tUn], ['SEXUAL HARASSMENT', tSx]], 90, 290, lt),
        (c, lt) => card(c, 'STILL OPEN', lt, { at: tSt, x: 760, y: 110, px: 44, rot: 2, bg: '#e2342e', color: '#fff', until: 99 })];
      S.D.sfx = [[tSe, 'pop', .2], [tFi, 'swell', .12], [tCl - .3, 'whoosh', .25], [tCl + .15, 'thud', .45], [tCl + .2, 'paper', .25], [tTh, 'pop', .2], [tWa, 'tick', .25], [tUn, 'tick', .25], [tSx, 'tick', .25], [tSt, 'tension', .15], [tRe, 'stamp', .45]]; } },

  // 3.03 office: callers on headsets at desks; wall board rolls 1,950 / 2,000 CALLED; X-ray card BROKEN BONES: 0 (HIS COUNT); Jimmy shrugs: WE USED UNIONS
  { plate: 'office', cam: { z: [1.2, 1.38], x: [1180, 1340], y: [830, 850] }, bed: [['office_loop', .09]], light: { dir: 1, key: 'rgba(180,200,255,.12)' },
    init: S => { const tRp = at(S, 'reply?'), tUn = at(S, 'unions.'), tPh = at(S, 'phoned'), tPl = at(S, 'players,'), tSi = at(S, 'single'), tBo = at(S, 'bone.'), FL = 1300, s = 1.0;
      const hs = k => { const o = MB.STAFF(k); o.look = Object.assign({}, o.look, { pr: Object.assign({}, o.look.pr || {}, { headset: '#2a2a30' }) }); return o; }, CX = [1260, 1700, 2140];
      const called = lt => 1950 * E.out(seg(lt, tPh - .2, tPl + .4));
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(10,14,30,.3)'; c.fillRect(0, 0, 2560, 1440); dust(c, lt, 18, '200,220,255', 300, 2000, 200, 800);
          // wall board
          c.save(); c.translate(1250, 560); c.scale(.8, .8); c.fillStyle = '#121218'; c.strokeStyle = INK; c.lineWidth = 7; rr(c, -360, -120, 720, 240, 16); c.fill(); c.stroke(); txt(c, 'PLAYERS PHONED', 0, -80, 34, 'rgba(255,255,255,.75)', 'center', 'Oswald');
          JD.counter(c, -40, -6, 84, called(lt)); txt(c, '/ 2,000', 200, 4, 50, '#ffd24a', 'center', 'Anton'); c.fillStyle = '#2a2a34'; rr(c, -320, 64, 640, 26, 13); c.fill(); c.fillStyle = '#5ad07a'; rr(c, -320, 64, Math.max(26, 640 * called(lt) / 2000), 26, 13); c.fill(); c.restore();
          CX.forEach(x => chairS(c, x - 10, FL, s, 1)); }];
      S.D.figs = [{ x: 640, y: FL + 60, s: 1.15, ...MB.JIMMY(), pose: 'stand', facing: 1, mood: 'neutral', talk: [tRp - .3, tUn + .6], anim: (o, lt) => { o.lean = Math.sin(lt * 1.2) * 2; if (lt > tRp - .2 && lt < tPh) { o.pose = 'shrug'; o.mood = 'smug'; } else if (lt > tSi - .2) { o.pose = 'present'; o.mood = 'happy'; } } },
        ...CX.map((x, i) => ({ x, y: FL, s, ...hs(i * 2), pose: 'sit', facing: 1, mood: 'focus', seed: 60 + i, talk: [0, 99], anim: (o, lt) => { o.talk = Math.sin(lt * 1.7 + i * 2) > -.2; o.lean = 6 + Math.sin(lt * 2 + i) * 2; o.arms = () => ({ shR: 55, elR: -60, handR: 'open', shL: 30 + Math.sin(lt * 9 + i) * 6, elL: -110, handL: 'fist' }); } }))];
      S.D.front = [(c, lt) => CX.forEach((x, i) => { const top = FL - 160; c.save(); c.fillStyle = '#3a3e4a'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, x + 40, top, 300, 20, 4); c.fill(); c.stroke(); c.fillRect(x + 60, top + 20, 20, 140); c.strokeRect(x + 60, top + 20, 20, 140); c.fillRect(x + 300, top + 20, 20, 140); c.strokeRect(x + 300, top + 20, 20, 140);
          c.fillStyle = '#1a1c22'; rr(c, x + 180, top - 130, 140, 100, 6); c.fill(); c.stroke(); c.fillStyle = `rgba(90,140,220,${.7 + .2 * Math.sin(lt * 5 + i)})`; c.fillRect(x + 188, top - 122, 124, 84); c.fillStyle = '#2a2a30'; c.fillRect(x + 240, top - 30, 20, 30); c.restore();
          if (Math.floor(lt * 1.3 + i * .7) % 3 === 0 && lt > tPh) { c.save(); c.globalAlpha = .9; txt(c, '✓', x + 250, top - 160, 40, '#5ad07a', 'center', 'Anton'); c.restore(); } })];
      S.D.front.push((c, lt) => bubble(c, 'WE USED\nUNIONS', 880, 800, lt, tUn - .3, tPh + .5, 40, 760, 920));
      S.D.over = [COUNT(.6), (c, lt) => claimAt(c, 280, 110, 1, "MRBEAST'S RESPONSE", lt, .2, 'blue'), (c, lt) => card(c, "JIMMY'S REPLY", lt, { at: tRp - .3, x: 620, y: 200, px: 40, rot: -2, bg: GOLD, until: tPh }),
        (c, lt) => { const a = pop(lt, tSi - .3, .4); if (a <= 0) return; c.save(); c.translate(1540, 430); c.scale(a, a); c.rotate(-.03); c.fillStyle = '#0e1a2e'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, -230, -130, 460, 260, 14); c.fill(); c.stroke(); TW.glow(c, 0, -30, 200, '160,200,255', .25);
          c.save(); c.translate(0, -36); c.rotate(.5); c.fillStyle = 'rgba(230,240,255,.9)'; c.fillRect(-90, -12, 180, 24); for (const [bx, by] of [[-92, -12], [-92, 12], [92, -12], [92, 12]]) { c.beginPath(); c.arc(bx, by, 18, 0, 7); c.fill(); } c.restore();
          txt(c, 'BROKEN BONES: 0', 0, 84, 46, '#fff', 'center', 'Anton'); c.restore(); },
        (c, lt) => claimAt(c, 1540, 610, 1, 'HIS COUNT', lt, tSi)];
      S.D.sfx = [[tRp, 'whoosh_soft', .2], [tUn - .3, 'pop', .2], [tPh - .4, 'phone_ring', .2], [tPh, 'typing', .2], [tPh + 1.2, 'phone_ring', .15], [tPl, 'tick', .25], [tSi - .3, 'whoosh', .25], [tSi, 'pop', .25], [tBo, 'drum', .3]]; } },
];
