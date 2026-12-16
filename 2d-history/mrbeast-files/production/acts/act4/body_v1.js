// MB act 4 - The Count: MLYP ticks 105 videos (Dec 2026), 54 stay-or-lose, 8,450 person-days = 4.7 a day (HIS COUNT, as reported by Wired),
// Jimmy's answer (they can leave, 20-40k a day ask to get in), the maths on Jake's room ($417 an hour), the flames stunt (tested by professionals).
// Plates: creator_room, chart (x2), studio, stage_blue.
for (const n of ['creator_room', 'chart', 'studio', 'stage_blue']) K.load(n, PL + n + '.jpg');
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
// word anchor with a fallback estimated from the word's place in the VO text
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const seg = K.seg, ease = (lt, t0, a, b, d = .8) => a + (b - a) * E.io(K.seg(lt, t0, t0 + d));
const dust = (c, lt, n, col, x0, w, y0, h) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * 14 * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.12 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
const unscale = cc => { const m = cc.getTransform(); cc.setTransform(Math.hypot(m.a, m.b), 0, 0, Math.hypot(m.c, m.d), m.e, m.f); };
const ctr = (lt, v, o = {}) => (c) => MB.counter(c, lt, v, Object.assign({ sub: 'PEOPLE INSIDE TODAY: 4.7' }, o));
// tile centre inside MB.tiles' grid (same layout maths as the kit)
const tileAt = (x, y, w, h, n, i) => { let cols = Math.max(1, Math.ceil(Math.sqrt(n * (w / h) / (16 / 9)))), rows = Math.ceil(n / cols); while (rows * (w / cols) * 9 / 16 > h && cols < n) { cols++; rows = Math.ceil(n / cols); } const cw = w / cols, chh = Math.min(h / rows, cw * 9 / 16); return [x + (i % cols + .5) * cw, y + (Math.floor(i / cols) + .5) * chh]; };
// small cream source line
const source = (c, s, x, y, a) => { if (a <= 0) return; c.save(); c.globalAlpha = a; c.font = '24px Oswald'; const w = c.measureText(s).width + 28; c.fillStyle = 'rgba(12,12,18,.75)'; rr(c, x - w / 2, y - 18, w, 36, 18); c.fill(); txt(c, s, x, y + 1, 24, '#e8e2d0', 'center', 'Oswald'); c.restore(); };
const chartDress = (c, lt) => { c.fillStyle = 'rgba(6,10,30,.25)'; c.fillRect(0, 0, 2560, 1440); for (let k = 0; k < 6; k++) { const y = 200 + k * 200 + 30 * Math.sin(lt * .4 + k); c.strokeStyle = `rgba(120,170,255,${.06 + .03 * Math.sin(lt + k)})`; c.lineWidth = 3; c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= 2560; x += 80) c.lineTo(x, y + 40 * Math.sin(x * .004 + lt * .6 + k)); c.stroke(); } dust(c, lt, 40, '160,200,255', 0, 2560, 0, 1440); };
// a little cream calendar page (screen space)
const calPage = (c, x, y, r, n, s = 1) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); c.fillStyle = '#f6eedc'; c.strokeStyle = INK; c.lineWidth = 3; rr(c, -26, -30, 52, 60, 5); c.fill(); c.stroke(); c.fillStyle = RED; c.fillRect(-26, -30, 52, 14); txt(c, String(n), 0, 8, 26, INK, 'center', 'Anton'); c.restore(); };
// tally marks: n strokes in gates of five inside a box (screen space)
const tally = (c, x, y, w, n) => { c.save(); c.strokeStyle = '#f6eedc'; c.lineWidth = 5; c.lineCap = 'round'; const per = Math.floor(w / 60); for (let g = 0; g * 5 < n; g++) { const gx = x + (g % per) * 60, gy = y + Math.floor(g / per) * 54, m = Math.min(5, n - g * 5); for (let k = 0; k < Math.min(4, m); k++) { c.beginPath(); c.moveTo(gx + k * 10, gy); c.lineTo(gx + k * 10 + 2, gy + 40); c.stroke(); } if (m === 5) { c.beginPath(); c.moveTo(gx - 6, gy + 32); c.lineTo(gx + 40, gy + 8); c.stroke(); } } c.restore(); };
// microphone on a floor stand (world), base on the floor at (x, FL), head at hy
const micStand = (c, x, FL, hx, hy, s = 1) => { c.save(); c.strokeStyle = '#22222a'; c.lineWidth = 8 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, FL - 6); c.lineTo(x, hy + 60 * s); c.lineTo(hx, hy + 10 * s); c.stroke(); c.fillStyle = '#2a2a32'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.ellipse(x, FL - 4, 60 * s, 12 * s, 0, 0, 7); c.fill(); c.stroke();
  c.save(); c.translate(hx, hy); c.rotate(-.5); rr(c, -16 * s, -34 * s, 32 * s, 56 * s, 14 * s); c.fillStyle = '#3a3a44'; c.fill(); c.stroke(); c.fillStyle = '#6a6a74'; for (let k = 0; k < 3; k++) c.fillRect(-11 * s, -24 * s + k * 12 * s, 22 * s, 3 * s); c.restore(); c.restore(); };
// wheeled stretcher (world), bottom-centre on the floor
const stretcher = (c, x, FL, s = 1) => { c.save(); c.translate(x, FL); c.scale(s, s); c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(0, 0, 210, 16, 0, 0, 7); c.fill(); c.strokeStyle = '#9aa0aa'; c.lineWidth = 8; for (const sx of [-150, 150]) { c.beginPath(); c.moveTo(sx, -20); c.lineTo(sx * .8, -110); c.stroke(); } c.fillStyle = '#222'; for (const sx of [-160, -120, 120, 160]) { c.beginPath(); c.arc(sx, -12, 12, 0, 7); c.fill(); }
  c.fillStyle = '#e83a3a'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -200, -140, 400, 34, 10); c.fill(); c.stroke(); c.fillStyle = '#f4f4f0'; rr(c, -196, -150, 90, 22, 8); c.fill(); c.stroke(); c.fillStyle = '#f0c040'; c.fillRect(-40, -140, 14, 34); c.fillRect(40, -140, 14, 34); c.restore(); };
const applicant = (k) => { const o = MB.CONTESTANT(k); delete o.look.mb.bib; return o; };

window.SHOTS = [
  // 4.1 creator room: MLYP (faceless) ticks a wall of 105 plain video tiles with a marker
  { plate: 'creator_room', cam: { z: [1.0, 1.16], x: [1380, 1560], y: [740, 760] }, bed: [['hum_loop', .06], ['night_loop', .03]], light: { dir: 1, key: 'rgba(200,170,255,.14)' },
    init: S => { const tMo = at(S, 'month'), tCa = at(S, 'MLYP'), tEv = at(S, 'every'), tSi = at(S, 'since'), tOne = at(S, 'One'), tTh = at(S, 'them');
      const BX = 1300, BY = 190, BW = 1000, BH = 620, FL = 1330, SX = 1820, SS = 1.75;
      const tick = (lt) => 105 * seg(lt, tEv, tTh + .2);
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(10,4,24,.22)'; c.fillRect(0, 0, 2560, 1440);
          // monitors on the plate desk flicker with tiles
          for (const [mx, my, mw, mh] of [[120, 640, 260, 150], [450, 620, 300, 170]]) { c.fillStyle = `rgba(90,140,255,${.18 + .06 * Math.sin(lt * 9 + mx)})`; c.fillRect(mx, my, mw, mh); MB.tiles(c, mx + 10, my + 10, mw - 20, mh - 20, 12, 12 * seg(lt, tEv, tTh), 0, { t: lt }); }
          // the tile wall over the shelves
          c.save(); c.fillStyle = '#14121c'; c.strokeStyle = INK; c.lineWidth = 8; rr(c, BX - 20, BY - 20, BW + 40, BH + 40, 14); c.fill(); c.stroke(); c.restore();
          MB.tiles(c, BX, BY, BW, BH, 105, tick(lt), 0, { t: lt });
          TW.glow(c, BX + BW / 2, BY + BH / 2, 700, '120,150,255', .12 + .03 * Math.sin(lt * 2));
          dust(c, lt, 26, '220,200,255', 900, 1600, 200, 1000); },
        // MLYP silhouette with a marker arm reaching to the tile being ticked
        (c, lt) => { const i = Math.min(104, Math.floor(tick(lt))), [tx0, ty0] = tileAt(BX, BY, BW, BH, 105, i), sx = SX + 46 * SS, sy = FL - 200 * SS;
          const reach = Math.min(1, 380 / Math.hypot(tx0 - sx, ty0 - sy)), hx = sx + (tx0 - sx) * reach, hy = sy + (ty0 - sy) * reach, on = seg(lt, tEv - .4, tEv) * (1 - seg(lt, tTh + .4, tTh + 1));
          EK.silhouette(c, SX, FL, SS, null);
          const ax = sx + (hx - sx) * on, ay = sy + (hy - sy) * on + (1 - on) * 160;
          c.save(); c.strokeStyle = '#24222c'; c.lineWidth = 42; c.lineCap = 'round'; c.beginPath(); c.moveTo(sx - 10, sy + 10); c.lineTo(ax, ay); c.stroke();
          c.translate(ax, ay); c.rotate(Math.atan2(ay - sy, ax - sx)); c.fillStyle = '#f4f4f0'; c.strokeStyle = INK; c.lineWidth = 3; rr(c, 0, -7, 52, 14, 5); c.fill(); c.stroke(); c.fillStyle = '#1f8a4a'; c.fillRect(44, -7, 12, 14); c.restore(); }];
      S.D.over = [(c, lt) => MB.dateTag(c, 960, 150, 'DEC 2026', seg(lt, tMo - .2, tMo + .3)),
        (c, lt) => EK.claim(c, 420, 250, 1.3, 'MLYP', seg(lt, tCa - .2, tCa + .2), 'grey'),
        (c, lt) => EK.claim(c, 420, 330, 1, 'NEW ZEALAND YOUTUBER', seg(lt, tCa, tCa + .4), 'blue'),
        (c, lt) => MB.card(c, 420, 470, 460, 'MAIN CHANNEL SINCE 2022', seg(lt, tSi - .2, tSi + .3), { px: 40, col: '#f6eedc' }),
        (c, lt) => MB.card(c, 420, 630, 420, Math.round(tick(lt)) + ' VIDEOS', seg(lt, tOne - .2, tOne + .2), { px: 64 }),
        (c, lt) => { const z = seg(lt, tTh + .6, tTh + 1.6); MB.counter(c, lt, 8450 * (1 - z), { sub: 'PEOPLE INSIDE TODAY: 4.7', alpha: .6 + .4 * z, spin: z * (1 - z) * 3 }); }];
      S.D.sfx = [[tMo - .1, 'pop', .25], [tCa, 'pop', .2], [tEv, 'scrape', .25], [tEv + 1, 'scrape', .2], [tEv + 2, 'scrape', .25], [tEv + 3, 'scrape', .2], [tSi, 'paper', .25], [tOne, 'tick', .3], [tOne + .6, 'tick', .3], [tTh, 'chime', .35], [tTh + .7, 'whoosh_soft', .3]]; } },

  // 4.2 chart: 54 tiles glow red, calendar pages pour into a tally, THE COUNTER rolls to 8,450 (HIS COUNT), 4.7 a day bar
  { plate: 'chart', cam: { z: [1.0, 1.2], x: [1180, 1400], y: [720, 700] }, bed: [['hum_loop', .06], ['tension', .04]], light: {},
    init: S => { const tFi = at(S, 'fifty-four'), tLo = at(S, 'lose'), tCo = at(S, 'counted'), tDa = at(S, 'day'), tEi = at(S, 'Eight'), tPd = at(S, 'person-days'), tSp = at(S, 'Spread'), tFp = at(S, 'point');
      const roll = (lt) => 8450 * E.out(seg(lt, tEi - .3, tPd + .4));
      S.D.live = [(c, lt) => chartDress(c, lt)];
      S.D.over = [
        // tile wall: 54 of 105 glow red
        (c, lt) => { const a = seg(lt, 0, .5); if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(10,12,22,.85)'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, 70, 250, 680, 470, 16); c.fill(); c.stroke();
          MB.tiles(c, 90, 270, 640, 380, 105, 105, Math.round(54 * E.out(seg(lt, tFi - .1, tFi + 1.4))), { t: lt });
          const n = Math.round(54 * E.out(seg(lt, tFi - .1, tFi + 1.4))); txt(c, n > 0 ? n + ' OF 105: STAY OR LOSE' : '105 VIDEOS', 410, 690, 34, n > 0 ? '#ff8a80' : '#e8e8ee', 'center', 'Anton'); c.restore(); },
        // calendar pages pour into the tally box
        (c, lt) => { const a = seg(lt, tCo - .4, tCo); if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(10,12,22,.85)'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, 860, 400, 560, 320, 16); c.fill(); c.stroke();
          txt(c, 'EVERY PERSON × EVERY DAY', 1140, 430, 26, '#f2c14a', 'center', 'Oswald'); tally(c, 890, 470, 510, Math.floor(60 * E.io(seg(lt, tCo, tPd + .6))));
          c.save(); c.beginPath(); c.rect(840, 260, 600, 200); c.clip(); for (let k = 0; k < 22; k++) { const t0 = tCo + k * .2, u = seg(lt, t0, t0 + .9); if (u <= 0 || u >= 1 || lt > tPd + 1.5) continue; calPage(c, 900 + (k * 137) % 480, 270 + 190 * u * u, Math.sin(k * 3) * .6 + u * 2, 1 + (k * 7) % 30, .9); } c.restore(); c.restore(); },
        // big rolling total in the middle
        (c, lt) => { const a = pop(lt, tEi - .3, .4); if (a <= 0) return; c.save(); c.translate(1140, 190); c.scale(a, a); c.fillStyle = 'rgba(10,12,22,.88)'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -300, -90, 600, 180, 18); c.fill(); c.stroke();
          txt(c, Math.round(roll(lt)).toLocaleString('en-US'), 0, -16, 96, GOLD, 'center', 'Anton'); txt(c, 'PERSON-DAYS', 0, 60, 32, '#e8e8ee', 'center', 'Oswald'); c.restore(); },
        // 4.7 a day bar
        (c, lt) => { if (lt < tSp - .3) return; c.save(); c.globalAlpha = seg(lt, tSp - .3, tSp); MB.bars(c, 1120, 780, .8, [{ label: '2022 → 2026', value: 4.7, max: 12, t: tSp, col: GOLD, suf: ' / DAY' }], lt);
          c.restore(); },
        (c, lt) => source(c, 'AS REPORTED BY WIRED, 8 DEC 2026', 410, 760, seg(lt, tEi, tEi + .5)),
        (c, lt) => MB.counter(c, lt, roll(lt), { sub: 'PEOPLE INSIDE TODAY: 4.7', spin: seg(lt, tEi - .3, tEi) * (1 - seg(lt, tPd, tPd + .4)), alpha: 1 }),
        (c, lt) => EK.claim(c, 1715, 180, 1, 'HIS COUNT', seg(lt, tEi, tEi + .4))];
      S.D.sfx = [[tFi, 'alarm', .12], [tFi + .1, 'pop', .2], [tLo, 'hit', .25], [tCo, 'paper', .3], [tCo + .8, 'paper', .25], [tCo + 1.6, 'paper', .25], [tDa, 'tick', .3], [tEi - .3, 'riser', .25], [tEi, 'coins_cascade', .2], [tPd + .4, 'drum', .35], [tSp, 'whoosh', .3], [tFp, 'pop', .3]]; } },

  // 4.3 studio: Jimmy at a mic, 'confinement? ridiculous', statement card, MRBEAST'S RESPONSE, queue of applicants walks in, 20,000-40,000 / DAY
  { plate: 'studio', cam: { z: [1.3, 1.5], x: [1240, 1520], y: [1000, 990] }, bed: [['office_loop', .05], ['hum_loop', .04]], light: { dir: 1, key: 'rgba(255,210,170,.16)' },
    init: S => { const tAn = at(S, 'answer'), tCf = at(S, 'confinement'), tRi = at(S, 'ridiculous'), tLe = at(S, 'They'), tTw = at(S, 'twenty'), tAs = at(S, 'ask'), tGe = at(S, 'get');
      const FL = 1310, JX = 1080, JS = 1.12, Q = [0, 1, 2, 3, 4, 5].map(k => ({ k, x1: 1640 + k * 160 }));
      S.D.figs = [{ x: JX, y: FL, s: JS, ...MB.JIMMY(), pose: 'stand', facing: 1, mood: 'neutral', talk: [tAn - .2, tAs + 1.4], anim: (o, lt) => { if (lt > tCf && lt < tRi + 1) { o.pose = 'shrug'; o.mood = 'smug'; } if (lt > tLe && lt < tTw) o.pose = 'present'; if (lt > tTw + .3) { o.pose = 'point'; o.mood = 'happy'; } } },
        ...Q.map(q => ({ x: q.x1, y: FL, s: 1.05, ...applicant(q.k + 2), pose: 'stand', facing: -1, mood: 'happy', seed: 40 + q.k, walk: { x0: q.x1 + 1100, x1: q.x1, t0: tTw - 2.6, dur: 3.2 }, anim: (o, lt) => { if (lt > tAs + .2 + q.k * .15) { o.pose = q.k % 2 ? 'wave' : 'cheer'; o.facing = -1; } } }))];
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(20,10,30,.12)'; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1300, 600, 700, '255,170,110', .1 + .03 * Math.sin(lt)); TW.glow(c, 2300, 418, 60, '255,60,60', .35 + .3 * (Math.sin(lt * 4) > 0)); dust(c, lt, 26, '255,220,180', 500, 1900, 300, 900);
        // doorway the queue comes from (right wall)
        c.save(); c.fillStyle = 'rgba(255,236,200,.85)'; c.fillRect(2430, 640, 160, 670); TW.glow(c, 2480, 1000, 380, '255,230,180', .35); c.strokeStyle = INK; c.lineWidth = 8; c.strokeRect(2430, 640, 160, 670); c.restore(); }];
      S.D.front = [(c, lt) => micStand(c, JX + 150, FL + 6, JX + 92, FL - 330 * JS, 1)];
      S.D.over = [(c, lt) => EK.claim(c, 470, 112, 1, "MRBEAST'S RESPONSE", seg(lt, tAn - .3, tAn + .1)),
        (c, lt) => { if (lt > tLe - .1) return; MB.card(c, 470, 245, 460, 'CONFINEMENT?', seg(lt, tCf - .2, tCf + .2), { px: 54, col: '#f6eedc' }); LJ.stamp(c, 520, 262, .8, 'RIDICULOUS', RED, seg(lt, tRi, tRi + .4)); },
        (c, lt) => EK.quote(c, 470, 270, 600, 'THEY CAN LEAVE WHENEVER THEY WANT', seg(lt, tLe - .1, tLe + .4), { who: 'MRBEAST' }),
        (c, lt) => MB.card(c, 1330, 250, 520, '20,000–40,000 / DAY', seg(lt, tTw, tTw + .4), { px: 54, sub: 'ASK TO GET IN (HIS FIGURE)' }),
        (c, lt) => MB.counter(c, lt, 8450, { sub: 'PEOPLE INSIDE TODAY: 4.7', alpha: .7 })];
      S.D.sfx = [[tAn - .3, 'pop', .25], [tCf, 'pop', .2], [tRi, 'stamp', .45], [tLe, 'paper', .3], [tTw - 2.6, 'footsteps', .3], [tTw - 1.4, 'footsteps', .3], [tTw, 'pop', .3], [tTw + .2, 'crowd_loop', .12], [tAs + .2, 'crowd_cheer', .2], [tGe, 'chime', .2]]; } },

  // 4.4 the maths: calculator types $10,000 ÷ 24 = $417 / HOUR; clock spins, a coin drops per tick; Jake on the bed in his glass room (eyes shut at 'sleep'); minimum-wage bar for scale
  { plate: 'chart', cam: { z: [1.02, 1.18], x: [1260, 1350], y: [720, 740] }, bed: [['hum_loop', .07]], light: { dir: -1, key: 'rgba(230,240,255,.16)' },
    init: S => { const tSee = at(S, 'see'), tMa = at(S, 'maths'), tRo = at(S, 'room'), tTe = at(S, 'Ten'), tFo = at(S, 'four'), tHo = at(S, 'hour'), tSl = at(S, 'sleep'), tNo = at(S, 'nothing'), tSt = at(S, 'staying');
      const RX = 1900, RY = 1160, RW = 760, RH = 640, FL = 1135, BS = .95;
      S.D.figs = [{ x: RX + 70, y: FL, s: BS, ...MB.JAKE(), pose: 'sit', facing: -1, mood: 'neutral', anim: (o, lt) => { if (lt > tSl - .2) { o.eyesClosed = Math.min(1, (lt - tSl + .2) * 3); o.mood = 'neutral'; } if (lt > tNo) o.mood = 'happy'; } }];
      S.D.live = [(c, lt) => { chartDress(c, lt); MB.glassRoom(c, RX, RY, RW, RH, { t: lt, flicker: .4 }); MB.bed(c, RX - 20, FL, BS); MB.tripodCam(c, RX - 290, FL + 8, .9, lt, 1); MB.cash(c, RX + 260, FL + 6, 1, 2 + 10 * seg(lt, tTe, tSt)); }];
      S.D.front = [(c, lt) => { MB.glassFront(c, RX, RY, RW, RH, { t: lt }); if (lt > tSl) for (let k = 0; k < 3; k++) { const u = ((lt - tSl) * .6 + k / 3) % 1; c.globalAlpha = Math.sin(u * Math.PI); txt(c, 'z', RX + 20 + u * 60 + k * 10, FL - 360 - u * 120, 40 + k * 8, '#e8f0ff', 'center', 'Anton'); c.globalAlpha = 1; } }];
      S.D.over = [(c, lt) => MB.card(c, 960, 92, 340, 'THE MATHS', seg(lt, tMa - .3, tMa + .1), { px: 44 }),
        (c, lt) => EK.claim(c, 1380, 330, .9, "JAKE'S ROOM", seg(lt, tRo - .2, tRo + .2)),
        // calculator
        (c, lt) => { const a = pop(lt, tMa - .1, .45); if (a <= 0) return; c.save(); c.translate(400, 330); c.scale(a, a); c.fillStyle = '#2a2e3a'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, -280, -150, 560, 300, 22); c.fill(); c.stroke();
          c.fillStyle = '#c8e0b0'; rr(c, -250, -125, 500, 120, 10); c.fill(); c.lineWidth = 3; c.stroke();
          const full = '$10,000 ÷ 24', n = Math.floor(full.length * seg(lt, tTe, tTe + 1.2)), line = full.slice(0, n) + (Math.sin(lt * 10) > 0 && n < full.length ? '|' : '');
          txt(c, line, 230, -88, 44, '#1a2a14', 'right', 'Anton'); if (lt > tFo - .1) { txt(c, '= $417 / HOUR', 230, -38, 44, '#8a1a10', 'right', 'Anton'); }
          for (let r = 0; r < 2; r++) for (let k = 0; k < 6; k++) { const hit = Math.floor(lt * 6) % 12 === r * 6 + k && lt > tTe && lt < tTe + 1.3; c.fillStyle = hit ? GOLD : (k === 5 ? '#c8462e' : '#4a5064'); rr(c, -250 + k * 84, 18 + r * 62, 72, 50, 10); c.fill(); c.strokeStyle = INK; c.stroke(); } c.restore(); },
        // clock + coin per tick
        (c, lt) => { const a = pop(lt, tFo - .3, .45); if (a <= 0) return; const cx = 250, cy = 680, r = 115; c.save(); c.translate(cx, cy); c.scale(a, a); c.fillStyle = '#f6eedc'; c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.stroke();
          for (let k = 0; k < 12; k++) { const an = k * Math.PI / 6; c.lineWidth = 4; c.beginPath(); c.moveTo(Math.sin(an) * r * .8, -Math.cos(an) * r * .8); c.lineTo(Math.sin(an) * r * .92, -Math.cos(an) * r * .92); c.stroke(); }
          const spin = (lt - tFo) * 2.4; c.lineWidth = 9; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(spin / 12) * r * .5, -Math.cos(spin / 12) * r * .5); c.stroke(); c.strokeStyle = RED; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(spin) * r * .82, -Math.cos(spin) * r * .82); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(0, 0, 9, 0, 7); c.fill(); c.restore();
          if (lt < tFo) return; const n = Math.floor((lt - tFo) * 1.6); c.save(); for (let k = 0; k <= n; k++) { const u = Math.min(1, (lt - tFo - k / 1.6) * 2.2), px = 470 + (k % 5) * 14 - 28, py = 640 + 190 * u * u - Math.floor(k / 1) * 9 * u; if (py > 830 - k * 9) { } c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.ellipse(px, Math.min(py, 830 - k * 9), 26, 10, 0, 0, 7); c.fill(); c.stroke(); } c.restore();
          txt(c, '$417 EVERY HOUR', 470, 590, 30, GOLD, 'center', 'Anton'); },
        // scale: minimum wage
        (c, lt) => { if (lt < tSl - .4) return; c.save(); c.globalAlpha = seg(lt, tSl - .4, tSl); MB.bars(c, 1240, 215, .6, [{ label: "JAKE'S ROOM", value: 417, max: 420, t: tSl - .2, col: GOLD, text: '$417 / HR' }, { label: 'UK MIN WAGE', value: 12.21, max: 420, t: tSl + .2, col: '#7ab0ff', text: '~£12 / HR' }], lt); c.restore(); },
        (c, lt) => MB.card(c, 730, 520, 440, 'FOR DOING NOTHING BUT STAYING', seg(lt, tNo - .2, tNo + .2), { px: 30, col: '#f6eedc', rot: .02 }),
        (c, lt) => MB.counter(c, lt, 8450, { sub: 'PEOPLE INSIDE TODAY: 4.7', alpha: .55 })];
      S.D.sfx = [[tMa - .2, 'pop', .25], [tRo, 'pop', .2], [tTe, 'typing', .3], [tFo - .1, 'chime', .3], [tFo + .4, 'tick', .3], [tFo + 1, 'coins', .25], [tFo + 1.6, 'tick', .3], [tFo + 2.2, 'coins', .25], [tSl - .2, 'whoosh_soft', .3], [tSl + .6, 'breath', .2], [tNo, 'pop', .25], [tSt, 'coins_cascade', .2]]; } },

  // 4.5 stage with flames: nobody is forced - the money persuades; title 'WOULD YOU RISK DYING FOR $500,000?' (SEP 2025); stuntman walks the flame line; medics + stretcher stand by
  { plate: 'stage_blue', cam: { z: [1.5, 1.7], x: [1150, 1300], y: [720, 730] }, bed: [['crowd_loop', .06], ['hum_loop', .04]], light: { dir: 1, key: 'rgba(255,190,120,.2)' },
    init: S => { const tFo = at(S, 'forced'), tPo = at(S, 'point'), tMo = at(S, 'money'), tTi = at(S, 'title'), tWo = at(S, 'Would'), tDy = at(S, 'dying'), tJi = at(S, 'Jimmy'), tPr = at(S, 'professionals'), tMe = at(S, 'medics');
      const FL = 912, SS = .9;
      S.D.figs = [{ x: 650, y: FL, s: SS, ...MB.STUNTMAN(), pose: 'stand', facing: 1, mood: 'neutral', walk: { x0: 650, x1: 1400, t0: tWo - .6, dur: 5.5 }, anim: (o, lt) => { if (lt > tWo + 5) o.pose = 'stand'; if (lt > tPr) { o.pose = 'wave'; o.mood = 'happy'; } } },
        { x: 1780, y: FL, s: SS, ...MB.MEDIC(), pose: 'stand', facing: -1, mood: 'neutral', anim: (o, lt) => { if (lt > tMe) { o.pose = 'wave'; o.mood = 'happy'; } } },
        { x: 1910, y: FL, s: SS, ...(() => { const m = MB.MEDIC(); m.look.hair = 'short'; m.look.bun = false; m.look.skin = '#8a5a3a'; m.look.hairCol = '#141010'; m.look.seed = 5241; return m; })(), pose: 'stand', facing: -1, mood: 'neutral', anim: (o, lt) => { if (lt > tMe + .3) o.pose = 'think'; } }];
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(4,6,24,.2)'; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1150, 860, 700, '255,140,60', .25 + .05 * Math.sin(lt * 7)); MB.flames(c, 1130, FL - 18, 900, lt, 150);
        // money pile on a little plinth with the price tag
        const m = seg(lt, tMo - .2, tMo + 1.2); c.save(); c.fillStyle = '#2a2e3a'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, 380, FL - 70, 220, 70, 6); c.fill(); c.stroke(); c.restore(); MB.cash(c, 490, FL - 70, .8, 4 + 20 * m); TW.glow(c, 490, FL - 140, 220, '255,230,120', .15 + .25 * m * (.7 + .3 * Math.sin(lt * 5)));
        stretcher(c, 2080, FL, .68); }];
      S.D.front = [(c, lt) => dust(c, lt, 30, '255,190,120', 400, 1700, 500, 420)];
      S.D.over = [(c, lt) => { if (lt > tTi - .2) return; MB.card(c, 960, 140, 640, 'NOBODY IS FORCED TO STAY', seg(lt, tFo - .3, tFo + .1), { px: 52, col: '#f6eedc' }); MB.card(c, 960, 260, 560, 'THE MONEY DOES THE PERSUADING', seg(lt, tMo - .2, tMo + .2), { px: 38 }); },
        // the video title card (plain, no logos)
        (c, lt) => { const a = pop(lt, tTi - .1, .45); if (a <= 0) return; c.save(); c.translate(960, 200); c.scale(a, a); c.rotate(-.015); c.fillStyle = 'rgba(14,14,20,.92)'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, -560, -110, 1120, 220, 18); c.fill(); c.stroke();
          c.fillStyle = '#2a3a5a'; rr(c, -540, -90, 260, 180, 10); c.fill(); MB.playBtn(c, -410, 0, 50, lt); const tt = lt > tWo - .1 ? 'WOULD YOU RISK DYING FOR $500,000?' : '...';
          c.font = '50px Anton'; const L = lt > tWo - .1 ? ['WOULD YOU RISK DYING', 'FOR $500,000?'] : ['...']; L.forEach((l, i) => txt(c, l, -240, -30 + i * 62, 50, i && lt > tDy ? '#ffd24a' : '#fff', 'left', 'Anton')); c.restore(); },
        (c, lt) => MB.dateTag(c, 1430, 92, 'SEP 2025', seg(lt, tWo, tWo + .4)),
        (c, lt) => EK.claim(c, 520, 365, 1.05, 'MRBEAST: TESTED BY PROFESSIONALS', seg(lt, tJi - .1, tJi + .3)),
        (c, lt) => EK.claim(c, 1680, 235, .9, 'MEDICS ON SET', seg(lt, tMe - .1, tMe + .3), 'grey'),
        (c, lt) => MB.counter(c, lt, 8450, { sub: 'PEOPLE INSIDE TODAY: 4.7', alpha: .6 })];
      S.D.sfx = [[0, 'whoosh_soft', .2], [tFo, 'pop', .25], [tMo, 'coins_cascade', .25], [tTi, 'paper', .3], [tWo, 'hit', .4], [tWo + .05, 'drum', .3], [tWo - .5, 'footsteps', .3], [tWo + 1.5, 'footsteps', .3], [tDy, 'tension', .25], [tJi, 'pop', .25], [tMe, 'chime', .2]]; } },
];
