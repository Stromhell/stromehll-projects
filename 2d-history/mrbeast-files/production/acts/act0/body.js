// MB act 0 - Cold open: Jake's lights-always-on room, the pull-out to an arena of glass rooms + THE COUNTER (8,450), THE DOOR (leave = lose) + today's launch, title card.
// Plates: sec_room, stadium, stage_blue, title.
for (const n of ['sec_room', 'stadium', 'stage_blue', 'title']) K.load(n, PL + n + '.jpg');
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
// word anchor with a fallback estimated from the word's place in the VO text
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const ease = (lt, t0, a, b, d = .8) => a + (b - a) * E.io(K.seg(lt, t0, t0 + d));
const card = (c, t, lt, o = {}) => K.card(c, t, lt, Object.assign({}, o, { px: Math.min(52, o.px ?? 42), until: o.until ?? (o.at ?? 0) + 3.6 }));
const ntag = (c, name, x, y, lt, t0, px = 36, until = 99) => { const a = pop(lt, t0, .4) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.font = `${px}px Anton`; const w = c.measureText(name).width + px * .9, h = px * 1.45; c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -w / 2 + 6, -h / 2 + 6, w, h, 10); c.fill(); c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -h / 2, w, h, 10); c.fill(); c.stroke(); txt(c, name, 0, 2, px, INK, 'center', 'Anton'); c.restore(); };
const dust = (c, lt, n, col, x0, w, y0, h) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * 14 * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.12 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
const claimAt = (c, x, y, s, text, lt, t0, until = 99) => { if (lt >= t0 && lt < until) EK.claim(c, x, y, s, text, K.clamp((lt - t0) / .4) * (1 - K.seg(lt, until - .3, until))); };
const dtag = (c, x, y, s, lt, t0, until = 99) => { if (lt >= t0) MB.dateTag(c, x, y, s, K.clamp((lt - t0) / .35) * (1 - K.seg(lt, until - .3, until))); };
// room night wash: darken the plate, keep a cold white cast
const night = (c, a = .55) => { c.fillStyle = `rgba(6,8,18,${a})`; c.fillRect(0, 0, 2560, 1440); };
// crossed-out wall clock CENTRE r (hands spin fast)
const deadClock = (c, x, y, r, lt, x1 = 1) => { c.save(); c.fillStyle = '#f4f4f0'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; c.fillStyle = INK; c.fillRect(x + Math.cos(a) * r * .8 - 3, y + Math.sin(a) * r * .8 - 3, 6, 6); }
  for (const [len, sp, w] of [[.5, 1.3, 7], [.75, 9, 4]]) { const a = lt * sp - 1.5; c.strokeStyle = INK; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * r * len, y + Math.sin(a) * r * len); c.stroke(); }
  if (x1 > 0) { c.strokeStyle = '#d8262e'; c.lineWidth = 12; c.lineCap = 'round'; const d = r * 1.15 * x1; c.beginPath(); c.moveTo(x - d, y - d); c.lineTo(x + d, y + d); c.moveTo(x + d, y - d); c.lineTo(x - d, y + d); c.stroke(); } c.restore(); };
// light switch taped ON with a note
const tapedSwitch = (c, x, y, lt, no = 0) => { c.save(); c.fillStyle = '#f0f0ec'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, x - 30, y - 46, 60, 92, 8); c.fill(); c.stroke(); c.fillStyle = '#d8d8d2'; rr(c, x - 10, y - 26, 20, 26, 4); c.fill(); c.stroke();
  c.fillStyle = 'rgba(220,190,90,.85)'; c.save(); c.translate(x, y - 10); c.rotate(-.5); c.fillRect(-48, -11, 96, 22); c.rotate(1); c.fillRect(-48, -11, 96, 22); c.restore();
  c.save(); c.translate(x + 70, y + 10); c.rotate(.08 + .03 * Math.sin(lt * 2)); c.fillStyle = '#fff6a8'; c.fillRect(-46, -36, 92, 72); c.strokeRect(-46, -36, 92, 72); txt(c, 'LEAVE', 0, -12, 22, '#c8262e', 'center', 'Anton'); txt(c, 'ON!', 0, 16, 24, '#c8262e', 'center', 'Anton'); c.restore();
  if (no > 0) { c.save(); c.translate(x, y - 12); c.scale(no, no); c.strokeStyle = '#d8262e'; c.lineWidth = 9; c.beginPath(); c.arc(0, 0, 62, 0, 7); c.moveTo(-44, -44); c.lineTo(44, 44); c.stroke(); c.restore(); }
  c.restore(); };
// a lit/dark glass room with someone inside: draw before figs
const shade = (c, x, y, w, h, dark) => { if (dark <= 0) return; c.fillStyle = `rgba(4,6,14,${.82 * dark})`; c.fillRect(x - w / 2 - 4, y - h - 4, w + 8, h + 8); };
const COUNT = (v, o = {}) => (c, lt) => MB.counter(c, lt, typeof v === 'function' ? v(lt) : v, Object.assign({ sub: 'PEOPLE INSIDE TODAY: 4.7' }, o));
const SHIELD = () => ({ shR: 80, elR: -128, shL: 25, elL: -50 });

window.SHOTS = [
  // 0.0 Jake's room at night: harsh white panels buzz, he shields his eyes on the bed; switch taped ON; tripod time-lapse cam blinks REC; clock crossed out
  { plate: 'sec_room', cam: { z: [1.5, 1.78], x: [1250, 1160], y: [880, 900] }, bed: [['hum_loop', .1], ['night_loop', .03]], light: { dir: 1, key: 'rgba(230,240,255,.22)' },
    init: S => { const tLi = at(S, 'lights'), tJa = at(S, 'Jake'), tNe = at(S, 'never'), tTu = at(S, 'Turning'), tTo = at(S, 'told'), tRu = at(S, 'ruin'), tTl = at(S, 'time-lapse.');
      const RX = 1280, RY = 1210, RW = 2100, RH = 1040, FL = 1170, BX = 930;
      const fl = lt => (lt > tTu && lt < tTu + .5) ? 1 - .35 * Math.sin(Math.PI * (lt - tTu) / .5) : 1;
      S.D.figs = [{ x: BX + 190, y: FL, s: 1.45, ...MB.JAKE(), pose: 'sit', facing: 1, mood: 'worried', anim: (o, lt) => { o.lean = 3 + Math.sin(lt * 1.3) * 2; o.arms = SHIELD;
        if (lt > tTu - .2 && lt < tTo) { o.arms = () => ({ shR: 70, elR: -20, handR: 'point', shL: 25, elL: -50 }); o.mood = 'neutral'; } if (lt > tRu) { o.mood = 'sad'; o.lean = 6; } } }];
      S.D.live = [(c, lt) => { night(c, .6); MB.glassRoom(c, RX, RY, RW, RH, { t: lt, flicker: .5, n: 5, lit: fl(lt) });
          deadClock(c, 1600, 600, 80, lt, K.seg(lt, tNe, tNe + .4)); tapedSwitch(c, 640, 800, lt, E.back(K.seg(lt, tTu, tTu + .35)) * (1 - K.seg(lt, tTo + .6, tTo + 1)));
          MB.bed(c, BX, FL, 1.45); MB.tripodCam(c, 1800, FL, 1.5, lt, -1); dust(c, lt, 26, '235,240,255', 400, 1700, 400, 800); }];
      S.D.front = [(c, lt) => { MB.glassFront(c, RX, RY, RW, RH, { t: lt }); const r = K.seg(lt, tRu, tRu + .3) * (1 - K.seg(lt, tTl + 1.4, tTl + 1.8)); if (r > 0) { TW.glow(c, 1700, FL - 450, 120, '255,40,40', .7 * r * (Math.sin(lt * 8) > 0 ? 1 : .4)); } }];
      S.D.over = [(c, lt) => ntag(c, 'JAKE WEDDLE', 560, 250, lt, tJa, 38, tTu + 1.5), (c, lt) => claimAt(c, 560, 335, 1, "JAKE'S ACCOUNT", lt, tJa + .4),
        (c, lt) => card(c, 'LIGHTS ON. ALWAYS.', lt, { at: tNe, x: 960, y: 96, px: 52, rot: -2, bg: GOLD, until: 99 }),
        (c, lt) => card(c, "'IT'D RUIN THE TIME-LAPSE'", lt, { at: tRu, x: 1300, y: 210, px: 36, rot: 2, until: 99 })];
      S.D.sfx = [[.05, 'hum_loop', .1], [tJa, 'pop', .25], [tJa + .4, 'pop', .15], [tNe, 'stamp', .25], [tTu, 'tick', .3], [tTu + .1, 'hum_loop', .1], [tTo, 'breath', .25], [tRu, 'camera_shutter', .35], [tTl, 'camera_shutter', .3], [tTl + .4, 'tick', .2]]; } },

  // 0.1 pull out through the glass: his room is one of many glass rooms in a dark arena; THE COUNTER spins to 8,450; '23+ YEARS' stamp
  { plate: 'stadium', cam: { z: [2.5, 1.25], x: [1260, 1200], y: [1150, 560] }, bed: [['hum_loop', .08], ['crowd_loop', .03]], light: { dir: 1, key: 'rgba(230,240,255,.18)' },
    init: S => { const tTe = at(S, 'ten'), tCh = at(S, 'challenge.'), tWa = at(S, "wasn't"), tOn = at(S, 'one.'), tYo = at(S, 'YouTuber'), tCo = at(S, 'counted'), tEi = at(S, 'Eight'), tPd = at(S, 'person-days.'), tTw = at(S, 'twenty-three'), D = S.end - S.start;
      const tPull = tCh - .2, tPullE = tOn + 1.2;
      // pull-out happens on 'challenge' .. 'one', then a slow drift back in
      S.D.cam.ease = u => { const lt = u * D; if (lt < tPull) return .04 * lt / Math.max(.1, tPull); if (lt < tPullE) return .04 + .96 * E.io((lt - tPull) / (tPullE - tPull)); return 1 - .1 * E.io(K.seg(lt, tPullE, D)); };
      const FF = 1330, FB = 1010, FW = 520, FH = 340, BW = 360, BH = 236;
      const front = [80, 680, 1280, 1880, 2480], back = [240, 680, 1120, 1560, 2000, 2440];
      const litT = (i, row) => (row === 0 && i === 2) ? -1 : tWa - .2 + ((row ? 5 : 0) + [3, 1, 0, 2, 4, 5][i]) * .22;
      const figs = [{ x: 1280 + 90, y: FF - 8, s: .62, ...MB.JAKE(), pose: 'sit', facing: 1, mood: 'worried', anim: (o, lt) => { o.lean = 3 + Math.sin(lt) * 2; o.arms = SHIELD; } }];
      const POS = ['stand', 'think', 'sit', 'shrug', 'stand', 'wave'];
      front.forEach((x, i) => { if (i === 2) return; const p = POS[i % 6]; figs.push({ x: x + (p === 'sit' ? 90 : -40 + 60 * (i % 2)), y: FF - 8, s: .62, ...MB.CONTESTANT(i), pose: p === 'wave' ? 'stand' : p, facing: i < 2 ? 1 : -1, mood: ['neutral', 'worried', 'sad', 'neutral'][i % 4], seed: 20 + i, anim: (o, lt) => { o.lean = Math.sin(lt * 1.1 + i) * 3; } }); });
      back.forEach((x, i) => { const p = POS[(i + 2) % 6]; figs.push({ x: x + (p === 'sit' ? 60 : 0), y: FB - 6, s: .43, ...MB.CONTESTANT(6 + i), pose: p, facing: i % 2 ? -1 : 1, mood: 'neutral', seed: 40 + i }); });
      S.D.figs = figs;
      S.D.live = [(c, lt) => { night(c, .8); for (let k = 0; k < 4; k++) TW.glow(c, 400 + k * 590, 110, 260, '220,230,255', .22 + .03 * Math.sin(lt * 3 + k)); dust(c, lt, 30, '220,230,255', 0, 2560, 300, 900);
          back.forEach((x, i) => { MB.glassRoom(c, x, FB, BW, BH, { t: lt + i, n: 2, flicker: .3, lit: K.seg(lt, litT(i, 1), litT(i, 1) + .3) }); const p = POS[(i + 2) % 6]; if (p === 'sit') MB.bed(c, x, FB - 6, .43); });
          front.forEach((x, i) => { MB.glassRoom(c, x, FF, FW, FH, { t: lt + i * 1.7, n: 3, flicker: .4, lit: K.seg(lt, litT(i, 0), litT(i, 0) + .3) }); if (i === 2 || POS[i % 6] === 'sit') MB.bed(c, x, FF - 8, .62); });
          MB.tripodCam(c, 1280 - 180, FF - 8, .62, lt, 1); }];
      S.D.front = [(c, lt) => { back.forEach((x, i) => { shade(c, x, FB, BW, BH, 1 - K.seg(lt, litT(i, 1), litT(i, 1) + .3)); MB.glassFront(c, x, FB, BW, BH, { t: lt }); });
          front.forEach((x, i) => { shade(c, x, FF, FW, FH, 1 - K.seg(lt, litT(i, 0), litT(i, 0) + .3)); MB.glassFront(c, x, FF, FW, FH, { t: lt }); }); }];
      const val = lt => 8450 * E.io(K.seg(lt, tEi - .2, tPd + .3));
      S.D.over = [(c, lt) => card(c, '$10,000 A DAY', lt, { at: tTe, x: 520, y: 110, px: 50, rot: -3, bg: GOLD, until: tWa }),
        (c, lt) => claimAt(c, 520, 210, 1, "JAKE'S ACCOUNT", lt, tTe + .3, tWa),
        (c, lt) => { const a = E.out(K.seg(lt, tCo - .3, tCo + .3)); if (a <= 0) return; c.save(); c.translate(380 * (1 - a), 0); MB.counter(c, lt, val(lt), { spin: lt > tEi - .2 && lt < tPd + .3 ? .8 : 0, sub: lt > tPd + .3 ? 'PEOPLE INSIDE TODAY: 4.7' : 'COUNTING...' }); c.restore(); },
        (c, lt) => claimAt(c, 1715, 190, .9, 'HIS COUNT', lt, tCo + .3),
        (c, lt) => { const a = E.back(K.seg(lt, tYo - .1, tYo + .3)); if (a <= 0) return; c.save(); c.translate(250, 300); c.scale(a, a); c.fillStyle = 'rgba(14,14,22,.92)'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -170, -150, 340, 300, 18); c.fill(); c.stroke(); TW.glow(c, 0, 0, 160, '120,160,255', .18);
          EK.silhouette(c, -60, 120, .55, null, { col: '#0a0a10' }); c.fillStyle = '#cfd8ff'; for (let k = 0; k < Math.min(14, Math.floor((lt - tYo) * 5)); k++) { const gx = 30 + (k % 5) * 22, gy = -60 + Math.floor(k / 5) * 46; if (k % 5 === 4) { c.save(); c.strokeStyle = '#ff6a5a'; c.lineWidth = 5; c.beginPath(); c.moveTo(gx - 92, gy + 34); c.lineTo(gx + 4, gy); c.stroke(); c.restore(); } else c.fillRect(gx, gy, 6, 34); }
          c.restore(); EK.claim(c, 250, 480, .9, 'YOUTUBER: MLYP', a); },
        (c, lt) => { if (lt < tTw - .05) return; JD.stamp(c, 960, 300, 1.3, '23+ YEARS', K.seg(lt, tTw - .05, tTw + .3)); }];
      S.D.sfx = [[tTe, 'coins', .3], [tTe + .1, 'pop', .2], [tPull, 'whoosh', .45], ...front.map((_, i) => [litT(i, 0), 'pop', .12]).filter(x => x[0] > 0), ...back.map((_, i) => [litT(i, 1), 'pop', .1]), [tYo, 'pop', .25], [tCo, 'whoosh_soft', .3], [tEi - .4, 'riser', .3],
        ...[0, 1, 2, 3, 4, 5, 6, 7].map(k => [tEi + k * .35, 'tick', .18]), [tPd + .3, 'chime', .3], [tTw, 'stamp', .5], [tTw + .03, 'thud', .35]]; } },

  // 0.2 close on one room: THE DOOR with its $500,000 tag; a contestant reaches for it and pulls back; the count doubled; pull back: giant PLAY on the screen, OUT NOW
  { plate: 'stage_blue', cam: { z: [2.0, 1.02], x: [930, 1280], y: [700, 720] }, bed: [['hum_loop', .07], ['crowd_loop', .05]], light: { dir: 1, key: 'rgba(200,220,255,.2)' },
    init: S => { const tNo = at(S, 'Nobody'), tAn = at(S, 'Any'), tWk = at(S, 'walk'), tWa = at(S, 'Walking'), tLo = at(S, 'losing'), tDo = at(S, 'doubled.'), tTo = at(S, 'This'), tLi = at(S, 'live'), tPr = at(S, 'Prime'), D = S.end - S.start;
      S.D.cam.ease = u => { const lt = u * D; return lt < tTo - .3 ? .1 * lt / Math.max(.1, tTo - .3) : .1 + .9 * E.io(K.seg(lt, tTo - .3, tTo + 1.6)); };
      const RX = 800, RY = 935, RW = 920, RH = 540, BF = RY - Math.min(RW, RH) * .14 * .5, DX = 1060;
      S.D.figs = [{ x: 760, y: RY - 12, s: .74, ...MB.CONTESTANT(3), pose: 'stand', facing: 1, mood: 'worried', walk: { x0: 760, x1: 900, t0: tAn - .2, dur: 1.2 },
        anim: (o, lt) => { o.lean = Math.sin(lt * 1.2) * 2; if (lt > tWk - .1 && lt < tLo) { o.x = 900; o.pose = 'reach'; o.mood = 'neutral'; } if (lt >= tLo) { const u = K.seg(lt, tLo, tLo + .9); o.x = 900 - 130 * E.io(u); o.pose = u > 0 && u < 1 ? 'walk' : 'shrug'; o.facing = 1; o.mood = 'sad'; o.t = lt; } } }];
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(4,8,24,.35)'; c.fillRect(0, 0, 2560, 1440);
          const p = E.out(K.seg(lt, tTo, tTo + .6)); c.save(); c.globalAlpha = p; c.fillStyle = '#0c1430'; c.fillRect(1420, 140, 590, 580); c.restore(); if (p > 0) { MB.playBtn(c, 1715, 430, 150 * E.back(K.seg(lt, tTo, tTo + .5)), lt); TW.glow(c, 1715, 430, 420, '255,90,90', .25 * p); }
          const tt = E.out(K.seg(lt, tPr - .2, tPr + .3)); if (tt > 0) { c.save(); c.globalAlpha = tt; txt(c, 'PRIME VIDEO', 1715, 640, 54, '#eaf2ff', 'center', 'Anton'); c.restore(); }
          MB.glassRoom(c, RX, RY, RW, RH, { t: lt, n: 3, flicker: .4 }); MB.door(c, DX, BF, .74, { t: lt, tag: '$500,000', tagSwing: lt * 1.4 }); }];
      S.D.front = [(c, lt) => { MB.glassFront(c, RX, RY, RW, RH, { t: lt });
          for (let k = 0; k < 40; k++) { const x = (k * 197) % 2560, y = 1040 + (k * 71) % 380, ph = Math.sin(lt * 2 + k * 1.3); c.fillStyle = '#05070f'; c.beginPath(); c.arc(x, y, 34, 0, 7); c.fill(); c.fillRect(x - 50, y + 26, 100, 140); if (lt > tLi && k % 3 === 0) { c.fillStyle = `rgba(220,235,255,${.6 + .4 * ph})`; c.fillRect(x + 18, y - 40, 16, 26); TW.glow(c, x + 26, y - 28, 40, '200,220,255', .35); } } }];
      S.D.over = [(c, lt) => card(c, 'NOBODY LOCKED THEM IN', lt, { at: tNo, x: 640, y: 110, px: 44, rot: -2, bg: '#f6eedc', until: tWa }),
        (c, lt) => card(c, 'LEAVE = LOSE', lt, { at: tWa, x: 640, y: 110, px: 54, rot: -2, bg: '#e2342e', color: '#fff', until: tTo - .2 }),
        (c, lt) => card(c, 'THIS YEAR: MORE THAN DOUBLED', lt, { at: tDo - .4, x: 640, y: 230, px: 36, rot: 2, bg: GOLD, until: tTo - .2 }),
        COUNT(8450, { spin: 0 }), (c, lt) => { if (lt > tDo - .4 && lt < tTo) MB.counter(c, lt, 8450, { sub: 'THIS YEAR: x2', spin: .5 * (1 - K.seg(lt, tDo + .4, tDo + 1.2)) }); },
        (c, lt) => card(c, 'OUT NOW', lt, { at: tLi, x: 520, y: 120, px: 52, rot: -3, bg: GOLD, until: 99 }), (c, lt) => card(c, 'BEAST GAMES', lt, { at: tLi + .3, x: 520, y: 230, px: 40, rot: 2, until: 99 }),
        (c, lt) => dtag(c, 480, 330, '16 DEC 2026', lt, tLi + .6)];
      S.D.sfx = [[tNo, 'pop', .2], [tAn - .2, 'footsteps', .3], [tWk, 'creak', .3], [tWa, 'stamp', .4], [tLo, 'footsteps', .25], [tLo + .2, 'heartbeat', .3], [tDo - .4, 'riser', .25], [tDo, 'pop', .25], [tTo - .3, 'whoosh', .45], [tTo, 'crowd_cheer', .3], [tLi, 'pop', .25], [tLi + .3, 'pop', .2], [tLi + .6, 'stamp', .3], [tPr, 'chime', .25]]; } },

  // 0.3 TITLE: case folders slap down, top one stamped THE PEOPLE WHO STAYED; THE DOOR glows behind; THE MRBEAST FILES
  { plate: 'title', cam: { z: [1.0, 1.15], x: [1280, 1350], y: [720, 740] }, bed: [['wind_loop', .06], ['hum_loop', .05]], light: {}, inSfx: 'whoosh',
    init: S => { const tTh = at(S, 'These'), tMr = at(S, 'MrBeast'), tFi = at(S, 'files.');
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(0,0,10,.3)'; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1980, 820, 520, '255,60,60', .3 + .05 * Math.sin(lt * 4)); MB.door(c, 1980, 1180, 1.0, { t: lt, open: .18 + .04 * Math.sin(lt * 2), tag: 'EVERYTHING', tagSwing: lt * 1.5 }); dust(c, lt, 40, '255,230,200', 0, 2560, 0, 1440); for (let k = 0; k < 14; k++) TW.sparkle(c, (k * 331) % 2560, (k * 197) % 1440, lt * .4 + k, .35); }];
      S.D.over = [(c, lt) => { for (let k = 0; k < 3; k++) { const t0 = .05 + k * .18, u = K.seg(lt, t0, t0 + .22); if (u <= 0) continue; const y = 620 - k * 14, sc = 1 + 1.3 * (1 - E.out(u)); c.save(); c.translate(700 + k * 8, y); c.rotate([-.06, .04, -.02][k]); c.scale(sc, sc); c.globalAlpha = Math.min(1, u * 2);
            c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(-370, -225, 760, 470); c.fillStyle = ['#c9a668', '#d6b678', '#e2c48a'][k]; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -380, -250, 220, 60, 10); c.fill(); c.stroke(); rr(c, -380, -230, 760, 460, 10); c.fill(); c.stroke();
            if (k === 2) { txt(c, 'CASE FILE', -330, -170, 34, '#5a3a1a', 'left', 'Anton'); c.fillStyle = 'rgba(90,58,26,.35)'; for (let j = 0; j < 4; j++) c.fillRect(-330, -110 + j * 44, 380 - j * 60, 10); } c.restore(); }
          EK.stamp(c, 760, 720, 1.1, 'THE PEOPLE WHO STAYED', '#c8262e', K.seg(lt, tMr - .2, tMr + .15)); },
        (c, lt) => { const a = E.back(K.seg(lt, tTh - .1, tTh + .3)); if (a <= 0) return; c.save(); c.translate(720, 240); c.scale(a, a); c.rotate(-.02);
          for (const [s, y, col] of [['THE MRBEAST', -60, GOLD], ['FILES', 70, '#ff6a5a']]) { txt(c, s, 8, y + 8, 130, 'rgba(0,0,0,.6)', 'center', 'Anton'); txt(c, s, 0, y, 130, col, 'center', 'Anton'); } c.restore(); }];
      S.D.sfx = [[.05, 'paper', .35], [.23, 'thud', .3], [.41, 'thud', .3], [tTh, 'hit', .45], [tTh + .02, 'drum', .3], [tMr - .2, 'stamp', .5], [tFi, 'swell', .3]]; } },
];
