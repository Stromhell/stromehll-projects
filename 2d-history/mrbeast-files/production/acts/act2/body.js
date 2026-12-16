// MB act 2 - The Room: no clock, no sun, lights always on + 'that's a war crime' (2.00); Jimmy drops by for his shots, cash through a hatch, THE NOTE (2.01);
// no sleep, the treadmill marathon, freeze on 'DAY 30?' (2.02). All of it labelled JAKE'S ACCOUNT. Counter held at 8,450.
// Plates: sec_room (x2, different framings, dressed live as a harsh white glass room), gym (windows boarded black, white light).
for (const n of ['sec_room', 'gym']) K.load(n, PL + n + '.jpg');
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
// red marker X drawn stroke by stroke, u 0..1
const redX = (c, x, y, r, u) => { if (u <= 0) return; c.save(); c.strokeStyle = '#d8262e'; c.lineWidth = 14; c.lineCap = 'round'; const a = Math.min(1, u * 2), b = K.clamp(u * 2 - 1); c.beginPath(); c.moveTo(x - r, y - r); c.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); c.stroke(); if (b > 0) { c.beginPath(); c.moveTo(x + r, y - r); c.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); c.stroke(); } c.restore(); };
const hatch = (c, x, y, open) => { c.save(); c.fillStyle = '#9aa2ae'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, x - 80, y - 50, 160, 100, 8); c.fill(); c.stroke(); c.fillStyle = '#16181e'; rr(c, x - 64, y - 36, 128, 72, 4); c.fill();
  c.fillStyle = '#b8c0cc'; const h = 72 * (1 - open); rr(c, x - 64, y - 36, 128, h, 4); c.fill(); c.stroke(); c.fillStyle = '#5a6270'; c.fillRect(x - 20, y - 36 + h - 14, 40, 6); txt(c, 'HATCH', x, y - 66, 24, '#3a4250', 'center', 'Oswald'); c.restore(); };
const cashBag = (c, x, y, s, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#c9b48a'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-34, -70); c.quadraticCurveTo(-70, -10, -56, 0); c.lineTo(56, 0); c.quadraticCurveTo(70, -10, 34, -70); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#a8905e'; rr(c, -26, -92, 52, 24, 8); c.fill(); c.stroke(); txt(c, '$', 0, -30, 50, '#2e7a3e', 'center', 'Anton'); c.restore(); };
const noteCard = (c, s) => { c.save(); c.scale(s, s); c.rotate(-.2); c.fillStyle = '#fbf7ea'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(-26, 4, 52, 36); c.strokeRect(-26, 4, 52, 36); c.fillStyle = '#8a8478'; for (let k = 0; k < 3; k++) c.fillRect(-18, 12 + k * 9, 36 - k * 8, 3); c.restore(); };
const camcorder = (c) => { c.save(); c.rotate(-1.4); c.fillStyle = '#22242c'; c.strokeStyle = INK; c.lineWidth = 3; rr(c, -22, -8, 64, 34, 6); c.fill(); c.stroke(); c.fillStyle = '#3a3e4a'; rr(c, 40, -2, 18, 22, 4); c.fill(); c.stroke(); c.fillStyle = '#ff3a3a'; c.beginPath(); c.arc(-12, -2, 3, 0, 7); c.fill(); c.restore(); };
const flash = (c, lt, ts) => { for (const t0 of ts) { const a = 1 - K.seg(lt, t0, t0 + .25); if (lt >= t0 && a > 0) { c.fillStyle = `rgba(255,255,255,${.55 * a})`; c.fillRect(0, 0, SW, SH); } } };

window.SHOTS = [
  // 2.00 sec_room wide: the white glass room at night. Crossed-out clock + boarded sun on the back wall; Jake points at the lights, 'NO' stamp; crew friend walks up outside the glass: THAT'S A WAR CRIME
  { plate: 'sec_room', cam: { z: [1.4, 1.56], x: [1330, 1500], y: [930, 950] }, bed: [['hum_loop', .09], ['night_loop', .03]], light: { dir: -1, key: 'rgba(200,220,255,.12)' },
    init: S => { const tAc = at(S, 'account'), tCl = at(S, 'clock'), tSu = at(S, 'sunlight.'), tLi = at(S, 'lights'), tNi = at(S, 'night'), tTo = at(S, 'told'), tCr = at(S, 'crew'), tWa = at(S, 'war'), RX = 1100, RY = 1330, RW = 1900, RH = 1000, FL = 1300, s = 1.35;
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(6,8,20,.62)'; c.fillRect(0, 0, 2560, 1440); MB.glassRoom(c, RX, RY, RW, RH, { t: lt, flicker: .5, n: 4 });
          // back-wall dressing: clock outline (crossed out) + a boarded-up 'window' with a sun (crossed out)
          c.save(); c.strokeStyle = 'rgba(60,70,90,.55)'; c.lineWidth = 6; c.setLineDash([16, 12]); c.beginPath(); c.arc(900, 790, 90, 0, 7); c.stroke(); c.setLineDash([]); c.lineWidth = 6; c.beginPath(); c.moveTo(900, 790); c.lineTo(900, 730); c.moveTo(900, 790); c.lineTo(945, 810); c.stroke(); c.restore();
          redX(c, 900, 790, 100, seg(lt, tCl, tCl + .5));
          c.save(); c.fillStyle = '#d8dde6'; c.strokeStyle = 'rgba(60,70,90,.6)'; c.lineWidth = 5; rr(c, 1170, 680, 260, 220, 8); c.fill(); c.stroke(); c.fillStyle = '#f2c14a'; c.beginPath(); c.arc(1300, 790, 46, 0, 7); c.fill(); c.strokeStyle = '#d89a2a'; c.lineWidth = 4;
          for (let k = 0; k < 8; k++) { const a = k * .785 + lt * .3; c.beginPath(); c.moveTo(1300 + Math.cos(a) * 58, 790 + Math.sin(a) * 58); c.lineTo(1300 + Math.cos(a) * 80, 790 + Math.sin(a) * 80); c.stroke(); } c.restore();
          redX(c, 1300, 790, 110, seg(lt, tSu, tSu + .5));
          // night indicator outside the glass: moon over the dark office
          const mn = seg(lt, tNi - .3, tNi + .4); if (mn > 0) { c.save(); c.globalAlpha = mn; TW.glow(c, 2300, 640, 160, '200,220,255', .3); c.fillStyle = '#eef2ff'; c.beginPath(); c.arc(2300, 640, 50, 0, 7); c.fill(); c.fillStyle = 'rgba(6,8,20,1)'; c.beginPath(); c.arc(2324, 624, 44, 0, 7); c.fill(); c.restore(); }
          // the panels are ALWAYS ON: lit glow pulses harder when he asks
          TW.glow(c, RX, 420, 700, '255,255,255', .12 + .08 * seg(lt, tLi, tLi + .4) * (.6 + .4 * Math.sin(lt * 30)));
          dust(c, lt, 26, '255,255,255', 200, 1800, 360, 800); }];
      S.D.figs = [{ x: 1700, y: FL, s, ...MB.JAKE(), pose: 'stand', facing: -1, mood: 'worried', talk: [tLi - .2, tNi + .4], anim: (o, lt) => { o.lean = Math.sin(lt * 1.2) * 2; if (lt > tCl - .3 && lt < tLi - .3) o.pose = 'think';
            if (lt > tLi - .3 && lt < tTo) o.arms = () => ({ shR: 150, elR: -15, handR: 'point', shL: 10, elL: -20 }); if (lt > tTo) o.mood = 'sad'; if (lt > tCr) { o.facing = 1; o.pose = 'stand'; } if (lt > tWa) o.mood = 'shocked'; } },
        { x: 2900, y: FL, s, ...MB.STAFF(1), pose: 'stand', facing: -1, mood: 'neutral', talk: [tWa - .3, tWa + 1.4], anim: (o, lt) => { path(o, lt, [[tCr - 1.6, 1.8, 2900, 2150]], s); if (lt > tWa - .3 && o.pose !== 'walk') { o.pose = 'shrug'; o.mood = 'angry'; } } }];
      S.D.front = [(c, lt) => { MB.glassFront(c, RX, RY, RW, RH, { t: lt }); const a = seg(lt, tTo, tTo + .3); if (a > 0) JD.stamp(c, 1560, 700, .9, 'NO', a); bubble(c, "THAT'S A\nWAR CRIME", 1990, 730, lt, tWa - .1, 99, 40, 2110, 840); }];
      S.D.over = [COUNT(.7), (c, lt) => claimAt(c, 240, 180, 1, "JAKE'S ACCOUNT", lt, tAc - .2), (c, lt) => card(c, 'NO CLOCK. NO SUN.', lt, { at: tSu - .2, x: 760, y: 110, px: 46, rot: -2, bg: GOLD, until: tCr }),
        (c, lt) => card(c, 'LIGHTS OFF AT NIGHT?', lt, { at: tLi, x: 760, y: 110, px: 42, rot: 2, bg: '#f6eedc', until: tTo + .1 }), (c, lt) => card(c, 'A CREW FRIEND', lt, { at: tCr, x: 700, y: 110, px: 40, rot: -2, bg: GOLD, until: 99 })];
      S.D.sfx = [[tAc, 'pop', .2], [tCl, 'tick', .3], [tCl + .3, 'scrape', .2], [tSu, 'scrape', .2], [tLi, 'creak', .15], [tLi + .1, 'drone', .12], [tNi, 'chime', .12], [tTo, 'stamp', .45], [tCr - 1.6, 'footsteps', .3], [tWa, 'hit', .3], [tWa + .2, 'pop', .2]]; } },

  // 2.01 sec_room, left framing: Jake on the bed; Jimmy + camera op walk in, pose, flash, walk out; cash bag through the hatch; THE NOTE; forced smile at the REC camera
  { plate: 'sec_room', cam: { z: [1.3, 1.48], x: [1300, 1080], y: [880, 900] }, bed: [['hum_loop', .08], ['office_loop', .02]], light: { dir: 1, key: 'rgba(220,230,255,.12)' },
    init: S => { const tJi = at(S, 'Jimmy'), tDa = at(S, 'days'), tSh = at(S, 'shots'), tLe = at(S, 'left.'), tCa = at(S, 'money'), tNo = at(S, 'note'), tCo = at(S, 'could'), tCam = at(S, 'camera'), tTh = at(S, 'thankful'), tLo = at(S, 'loans'), RX = 1500, RY = 1330, RW = 2700, RH = 1050, FL = 1300, BW = RY - 74, s = 1.15, BED = 690, HX = 1180, HY = 960;
      const bagX = lt => HX + 30 * seg(lt, tCa, tCa + .5), bagY = lt => { const u = seg(lt, tCa + .45, tCa + .9); return HY + 30 + (BW - HY - 30) * u * u; };
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(6,8,20,.6)'; c.fillRect(0, 0, 2560, 1440); MB.glassRoom(c, RX, RY, RW, RH, { t: lt, flicker: .4, n: 5, tint: 'cold' });
          // wall tally (day marks) + hatch on the back wall
          c.save(); c.strokeStyle = 'rgba(40,46,60,.7)'; c.lineWidth = 5; for (let k = 0; k < 12; k++) { const gx = 420 + Math.floor(k / 5) * 90 + (k % 5) * 14; c.beginPath(); if (k % 5 === 4) { c.moveTo(gx - 62, 660); c.lineTo(gx + 4, 610); } else { c.moveTo(gx, 600); c.lineTo(gx, 670); } c.stroke(); } c.restore();
          hatch(c, HX, HY, Math.max(seg(lt, tCa - .4, tCa) * (1 - seg(lt, tCa + .7, tCa + 1.1)), seg(lt, tNo - .3, tNo) * (1 - seg(lt, tNo + .8, tNo + 1.2))));
          if (lt > tCa - .1) cashBag(c, bagX(lt), bagY(lt), .9, lt < tCa + .9 ? Math.sin(lt * 9) * .15 : 0);
          MB.bed(c, BED, FL, s); MB.tripodCam(c, 1420, FL, 1.05, lt, -1);
          dust(c, lt, 24, '255,255,255', 200, 2000, 360, 800); }];
      const legsJ = [[tJi - .3, 2.2, 2750, 1680], [tLe - .1, 2.2, 1680, 2950]], legsC = [[tJi - .1, 2.3, 3050, 2080], [tLe + .1, 2.0, 2080, 3200]];
      S.D.figs = [{ x: BED + 150 * s, y: FL, s, ...MB.JAKE(), pose: 'sit', facing: 1, mood: 'neutral', talk: [tTh - .2, tLo + .5], anim: (o, lt) => { o.lean = 3 + Math.sin(lt * 1.1) * 2; if (lt > tSh - .3 && lt < tLe + .5) o.mood = 'worried';
            if (lt > tNo + .8) { o.arms = () => ({ shR: 60, elR: -70, handR: 'open', shL: 10, elL: -20 }); o.hold = { near: cc => noteCard(cc, 1.1) }; o.mood = 'worried'; }
            if (lt > tTh - .2) { o.mood = 'happy'; o.lean = 6 + Math.sin(lt * 7) * 1.5; } } },
        { x: 2750, y: FL, s, ...MB.JIMMY(), pose: 'stand', facing: -1, mood: 'happy', talk: [tSh - .4, tLe], anim: (o, lt) => { path(o, lt, legsJ, s); if (o.pose !== 'walk') { o.facing = -1; if (lt > tSh - .3 && lt < tLe - .1) o.pose = 'cheer'; } } },
        { x: 3050, y: FL, s, ...MB.STAFF(2), pose: 'stand', facing: -1, mood: 'focus', hold: { near: camcorder }, anim: (o, lt) => { path(o, lt, legsC, s); if (o.pose !== 'walk') { o.facing = -1; o.arms = () => ({ shR: 80, elR: -95, handR: 'fist', shL: 20, elL: -20 }); } } }];
      S.D.front = [(c, lt) => { MB.glassFront(c, RX, RY, RW, RH, { t: lt });
          // the note flutters out of the hatch to Jake's hand
          const u = seg(lt, tNo, tNo + .9); if (u > 0 && u < 1) { const x = HX + (BED + 150 * s + 70 - HX) * u, y = HY + 20 + (1080 - HY - 20) * u - Math.sin(u * Math.PI) * 60; c.save(); c.translate(x, y); c.rotate(Math.sin(lt * 10) * .5); noteCard(c, 1.6); c.restore(); } }];
      S.D.over = [COUNT(.7), (c, lt) => flash(c, lt, [tSh, tSh + .35, tSh + .7]), (c, lt) => claimAt(c, 240, 180, 1, "JAKE'S ACCOUNT", lt, .2),
        (c, lt) => card(c, 'EVERY COUPLE OF DAYS', lt, { at: tDa - .3, x: 640, y: 120, px: 40, rot: -2, bg: GOLD, until: tCa }),
        (c, lt) => card(c, 'THE CASH', lt, { at: tCa, x: 600, y: 120, px: 44, rot: 2, bg: '#7ad08a', until: tNo }),
        (c, lt) => EK.quote(c, 600, 330, 640, 'SAY HOW THANKFUL YOU ARE', seg(lt, tCo - .2, tCo + .4), { who: 'THE NOTE, AS JAKE TELLS IT' }),
        (c, lt) => card(c, 'NOW I CAN PAY OFF MY LOANS!', lt, { at: tLo - .2, x: 600, y: 520, px: 34, rot: -1, bg: '#f6eedc', until: 99 }),
        (c, lt) => card(c, 'THE NOTE', lt, { at: tNo, x: 600, y: 120, px: 46, rot: -2, bg: GOLD, until: 99 })];
      S.D.sfx = [[tJi - .3, 'footsteps', .35], [tDa, 'pop', .15], [tSh, 'camera_shutter', .4], [tSh + .35, 'camera_shutter', .35], [tSh + .7, 'camera_shutter', .35], [tLe, 'footsteps', .3], [tCa - .4, 'scrape', .3], [tCa + .9, 'thud', .35], [tCa + .95, 'coins', .2], [tNo, 'paper', .35], [tCo, 'whoosh_soft', .2], [tCam, 'tick', .15], [tTh, 'pop', .2], [tLo, 'paper', .25]]; } },

  // 2.02 gym boarded black, white light: Jake exhausted, tally on the blackout board; treadmill lights up, he runs; distance crawls 0.0 / 26.2 MI; freeze on DAY 30?
  { plate: 'gym', cam: { z: [1.15, 1.45], x: [1100, 1360], y: [800, 840] }, bed: [['hum_loop', .08]], light: { dir: 1, key: 'rgba(230,240,255,.14)' },
    init: S => { const tDa = at(S, 'Day'), tSl = at(S, 'slept.'), tTr = at(S, 'treadmill'), tCh = at(S, 'challenge'), tMa = at(S, 'marathon'), tMk = at(S, 'make'), tTh = at(S, 'thirty?'), tHo = at(S, 'Hold'), FL = 1330, s = 1.15, TX = 1330, DK = 62 * s;
      const run0 = tTr + 2.0, fz = lt => Math.min(lt, tTh), runU = lt => K.clamp((fz(lt) - run0) / 30);
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(232,238,250,.22)'; c.fillRect(0, 0, 2560, 1440);
          // blackout boards over the glass door (left) and the window (centre): no sunlight
          for (const [x, y, w, h] of [[70, 150, 700, 1090], [890, 160, 1020, 780]]) { c.fillStyle = '#16181e'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(x, y, w, h); c.strokeRect(x, y, w, h); c.fillStyle = 'rgba(200,190,150,.85)'; for (const [a, b] of [[x, y], [x + w, y], [x, y + h], [x + w, y + h]]) { c.save(); c.translate(a, b); c.rotate(.6); c.fillRect(-40, -12, 80, 24); c.restore(); } }
          // tally on the left board in white marker: grows 'day after day'
          const n = Math.floor(28 * seg(lt, tDa - .3, tSl + 1.2)); c.save(); c.strokeStyle = 'rgba(245,245,240,.9)'; c.lineWidth = 6; c.lineCap = 'round';
          for (let k = 0; k < n; k++) { const g = Math.floor(k / 5), gx = 1100 + (g % 4) * 190 + (k % 5) * 26, gy = 470 + Math.floor(g / 4) * 150; c.beginPath(); if (k % 5 === 4) { c.moveTo(gx - 112, gy + 90); c.lineTo(gx - 4, gy + 10); } else { c.moveTo(gx, gy); c.lineTo(gx, gy + 100); } c.stroke(); } c.restore();
          const dq = seg(lt, tMk, tMk + .5); if (dq > 0) { c.save(); c.globalAlpha = dq; txt(c, 'DAY ?', 1720, 830, 100, '#ffe27a', 'center', 'Caveat'); c.restore(); }
          MB.lightPanels(c, 1280, 20, 2100, 4, lt, { drop: 420 });
          MB.door(c, 2210, FL - 70, 1.0, { tag: 'EVERYTHING', t: lt });
          // treadmill (side view, console at the right end)
          const lit = seg(lt, tTr - .2, tTr + .4), bt = fz(lt);
          c.save(); c.lineJoin = 'round'; c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(TX, FL + 4, 330 * s, 16, 0, 0, 7); c.fill();
          c.fillStyle = '#3a3e48'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, TX - 280 * s, FL - DK, 560 * s, DK - 6, 14); c.fill(); c.stroke();
          c.fillStyle = '#16181c'; rr(c, TX - 272 * s, FL - DK - 8, 544 * s, 16, 8); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.35)'; for (let k = 0; k < 9; k++) { const xx = TX - 260 * s + ((k * 64 - bt * 260 * (lt > run0 ? 1 : 0)) % (520 * s) + 520 * s) % (520 * s); c.fillRect(xx, FL - DK - 4, 18, 4); }
          c.fillStyle = '#5a5e6a'; c.fillRect(TX - 270 * s, FL - 10, 30, 10); c.fillRect(TX + 240 * s, FL - 10, 30, 10);
          c.strokeStyle = INK; c.lineWidth = 16; c.beginPath(); c.moveTo(TX + 250 * s, FL - DK); c.lineTo(TX + 210 * s, FL - 340 * s); c.stroke(); c.strokeStyle = '#8a8e9a'; c.lineWidth = 9; c.stroke();
          c.save(); c.translate(TX + 210 * s, FL - 340 * s); c.rotate(-.25); c.fillStyle = '#26282e'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -90, -50, 170, 84, 10); c.fill(); c.stroke();
          c.fillStyle = lit > 0 ? `rgba(40,${120 + 80 * lit},90,1)` : '#0e1410'; rr(c, -76, -38, 142, 54, 6); c.fill(); if (lit > 0) { txt(c, (26.2 * runU(lt)).toFixed(1), -6, -18, 30, '#d8ffd8', 'center', 'Anton'); txt(c, '/ 26.2 MI', -6, 6, 16, '#bfe8bf', 'center', 'Oswald'); TW.glow(c, -6, -10, 120, '120,255,140', .25 * lit); } c.restore(); c.restore(); }];
      S.D.figs = [{ x: 820, y: FL, s, ...MB.JAKE(), pose: 'stand', facing: 1, mood: 'sad', anim: (o, lt) => { o.lean = 6 + Math.sin(lt * .9) * 3; if (lt < tTr) { o.pose = lt % 3.4 < 1.2 && lt > .6 ? 'think' : 'stand'; return; }
          if (path(o, lt, [[tTr + .1, 1.6, 820, TX - 40]], s)) return; const st = seg(lt, tTr + 1.7, run0); o.y = FL - DK * E.io(st) + 6 * st;
          if (lt > run0) { o.pose = 'run'; o.walkPhase = fz(lt) * 9; o.t = fz(lt); o.mood = lt > tMa ? 'worried' : 'focus'; o.facing = 1; if (lt > tTh) o.mood = 'shocked'; } } }];
      S.D.front = [(c, lt) => { c.save(); c.strokeStyle = INK; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(TX + 240 * s, FL - 250 * s); c.lineTo(TX + 60 * s, FL - 250 * s); c.stroke(); c.strokeStyle = '#a8acb8'; c.lineWidth = 8; c.stroke(); c.restore();
          // sweat drops while running
          if (lt > run0 + .5) for (let k = 0; k < 4; k++) { const ph = ((fz(lt) * 1.3 + k * .27) % 1); c.fillStyle = `rgba(160,210,255,${.9 * (1 - ph)})`; c.beginPath(); c.arc(TX - 70 - k * 18 - ph * 60, FL - DK - 400 + ph * 140, 7, 0, 7); c.fill(); } }];
      S.D.over = [COUNT(.7), (c, lt) => claimAt(c, 240, 180, 1, "JAKE'S ACCOUNT", lt, .2), (c, lt) => card(c, 'BARELY SLEPT', lt, { at: tSl - .4, x: 640, y: 120, px: 46, rot: -2, bg: GOLD, until: tTr }),
        (c, lt) => card(c, 'A TREADMILL', lt, { at: tTr, x: 620, y: 120, px: 44, rot: 2, bg: '#f6eedc', until: tMa - .1 }),
        (c, lt) => card(c, 'RUN A FULL MARATHON: 26.2 MILES', lt, { at: tMa - .1, x: 700, y: 120, px: 40, rot: -2, bg: GOLD, until: tTh }),
        (c, lt) => { const a = seg(lt, tTh, tTh + .2); if (a <= 0) return; c.save(); c.fillStyle = `rgba(20,30,60,${.35 * a})`; c.fillRect(0, 0, SW, SH); c.globalCompositeOperation = 'saturation'; c.fillStyle = `rgba(128,128,128,${.7 * a})`; c.fillRect(0, 0, SW, SH); c.restore();
          c.save(); c.strokeStyle = `rgba(255,255,255,${.6 * a})`; c.lineWidth = 8; c.strokeRect(30, 30, SW - 60, SH - 60); c.restore(); },
        (c, lt) => card(c, 'DAY 30?', lt, { at: tTh, x: 470, y: 330, px: 48, rot: -3, bg: '#e2342e', color: '#fff', until: 99 }),
        (c, lt) => { const a = pop(lt, tHo, .35); if (a <= 0) return; c.save(); c.translate(1150, 330); c.scale(a, a); c.fillStyle = 'rgba(14,12,20,.85)'; rr(c, -150, -80, 300, 160, 20); c.fill(); c.fillStyle = '#fff'; rr(c, -60, -50, 36, 100, 6); c.fill(); rr(c, 24, -50, 36, 100, 6); c.fill(); c.restore(); txt(c, 'HOLD THAT THOUGHT', 1150, 450, 30, '#fff', 'center', 'Anton'); }];
      S.D.sfx = [[tDa, 'tick', .2], [tDa + .6, 'scrape', .15], [tSl, 'breath', .3], [tTr - .2, 'chime', .2], [tTr + .1, 'footsteps', .3], [run0, 'run_steps', .35], [run0 + 2, 'heartbeat', .2], [tMa, 'pop', .2], [tMk, 'scrape', .2], [tTh, 'hit', .4], [tTh + .05, 'tension', .2], [tHo, 'drum', .3]]; } },
];
