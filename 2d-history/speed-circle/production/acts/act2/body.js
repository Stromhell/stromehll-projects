// SC act 2 - The Japan Test: 2023 flight to Japan; Ray tracks them down and joins Kai's stream; Ray's journey (projects, graduation trip, move to America into Kai's house);
// Speed packs his suitcase and flies home with his small paid team; split ending: Speed's 1M+ live viewers in Indonesia vs Kai about to make his biggest bet.
// Plates: jet_cabin, tokyo_room, living_room, market (+ creator_room as the right half of the split).
for (const n of ['jet_cabin', 'tokyo_room', 'living_room', 'market', 'creator_room']) K.load(n, PL + n + '.jpg');
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const card = (c, t, lt, o = {}) => K.card(c, t, lt, Object.assign({}, o, { px: Math.min(52, o.px ?? 42), until: o.until ?? (o.at ?? 0) + 3.6 }));
const ntag = (c, name, x, y, lt, t0, px = 36, until = 99) => { const a = pop(lt, t0, .4) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.font = `${px}px Anton`; const w = c.measureText(name).width + px * .9, h = px * 1.45; c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -w / 2 + 6, -h / 2 + 6, w, h, 10); c.fill(); c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -h / 2, w, h, 10); c.fill(); c.stroke(); txt(c, name, 0, 2, px, INK, 'center', 'Anton'); c.restore(); };
const dust = (c, lt, n, col, x0, w, y0, h) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * 14 * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.12 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
const dtag = (c, x, y, s, lt, t0, until = 99) => { if (lt >= t0) MB.dateTag(c, x, y, s, K.clamp((lt - t0) / .35) * (1 - K.seg(lt, until - .3, until))); };
const fadeIn = (lt) => K.clamp(lt / .5);
// gesture cycle: changes pose about every 2.6 s (ph = phase offset)
const GEST = ['stand', 'present', 'stand', 'shrug', 'point'];
const gest = (o, lt, ph = 0, list = GEST) => { o.pose = list[Math.floor((lt + ph) / 2.6) % list.length]; };
// dotted flight arc, screen space, plane rides it with u 0..1
const flight = (c, x0, y0, x1, y1, u, a, from, to) => { if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(10,12,24,.82)'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, Math.min(x0, x1) - 60, Math.min(y0, y1) - 120, Math.abs(x1 - x0) + 120, Math.abs(y1 - y0) + 190, 16); c.fill(); c.stroke();
  const mx = (x0 + x1) / 2, my = Math.min(y0, y1) - 90, P = f => [(1 - f) * (1 - f) * x0 + 2 * (1 - f) * f * mx + f * f * x1, (1 - f) * (1 - f) * y0 + 2 * (1 - f) * f * my + f * f * y1];
  c.setLineDash([10, 12]); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 4; c.beginPath(); for (let k = 0; k <= 30; k++) { const [px, py] = P(k / 30); k ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); c.setLineDash([]);
  for (const [x, y, l] of [[x0, y0, from], [x1, y1, to]]) { c.fillStyle = GOLD; c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); txt(c, l, x, y + 34, 26, '#fff', 'center', 'Anton'); }
  const [px, py] = P(u), [qx, qy] = P(Math.min(1, u + .01)); c.translate(px, py); c.rotate(Math.atan2(qy - py, qx - px)); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(22, 0); c.lineTo(-16, -7); c.lineTo(-20, 0); c.lineTo(-16, 7); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(2, 0); c.lineTo(-8, -18); c.lineTo(-12, -18); c.lineTo(-6, 0); c.lineTo(-12, 18); c.lineTo(-8, 18); c.closePath(); c.fill(); c.stroke(); c.restore(); };
// strike-through card: draws a card then a red line across it from t1
const strike = (c, x, y, w, lt, t1) => { const u = K.seg(lt, t1, t1 + .3); if (u <= 0) return; c.save(); c.strokeStyle = '#e2342e'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - w / 2, y + 8); c.lineTo(x - w / 2 + w * u, y - 8); c.stroke(); c.restore(); };
// right half of the frame shows another plate (world space, call first in live)
const splitPlate = (c, name, xs, lt) => { const img = K.imgs[name]; if (!img) return; c.save(); c.beginPath(); c.rect(xs, -200, 4000, 2000); c.clip(); c.drawImage(img, 0, 0, 2560, 1440); c.restore();
  c.save(); c.fillStyle = INK; c.fillRect(xs - 7, -200, 14, 2000); c.fillStyle = `rgba(255,220,120,${.6 + .2 * Math.sin(lt * 2)})`; c.fillRect(xs - 2, -200, 4, 2000); c.restore(); };
const heart = (c, x, y, s, a) => { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); c.fillStyle = '#e2342e'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 22); c.bezierCurveTo(-40, -6, -24, -40, 0, -18); c.bezierCurveTo(24, -40, 40, -6, 0, 22); c.fill(); c.stroke(); c.restore(); };
// world-space mortarboard (graduation) icon CENTRE
const gradCap = (c, x, y, s, lt) => { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(Math.sin(lt * 2) * .06); c.fillStyle = '#1c1c28'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(-50, 0); c.lineTo(0, -22); c.lineTo(50, 0); c.lineTo(0, 22); c.closePath(); c.fill(); c.stroke(); rr(c, -26, 8, 52, 22, 4); c.fill(); c.stroke(); c.strokeStyle = GOLD; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(36, 10); c.lineTo(38, 34); c.stroke(); c.restore(); };

window.SHOTS = [
  // 2.0 private jet cabin, 2023: Kai and Speed in the aisle; flight arc NYC -> TOKYO; Speed cheers on 'Japan'
  { plate: 'jet_cabin', cam: { z: [1.12, 1.3], x: [1240, 1320], y: [880, 900] }, bed: [['hum_loop', .07], ['wind_loop', .03]],
    init: S => { const tTr = at(S, 'trip'), tBe = at(S, 'bet'), tSi = at(S, 'single'), tTw = at(S, 'twenty-three.'), tKa = at(S, 'Kai', 0), tJa = at(S, 'Japan'), tSh = at(S, 'show.');
      const FL = 1330, S1 = 1.45;
      S.D.figs = [{ x: 1080, y: FL, s: S1, ...SC.KAI(), pose: 'stand', facing: 1, mood: 'happy', talk: [tTr, tBe + .6], anim: (o, lt) => { gest(o, lt, 0); if (lt > tJa) o.pose = lt > tJa + 1.4 ? 'present' : 'wave'; } },
        { x: 1500, y: FL, s: S1, ...SC.SPEED(), pose: 'stand', facing: -1, mood: 'happy', anim: (o, lt) => { gest(o, lt, 1.3, ['stand', 'shrug', 'point', 'stand']); if (lt > tJa && lt < tJa + 2.2) { o.pose = 'cheer'; o.mood = 'shocked'; o.y = FL - Math.abs(Math.sin((lt - tJa) * 6)) * 26; } } }];
      S.D.live = [(c, lt) => { c.save(); c.globalAlpha = fadeIn(lt); for (const wx of [330, 2230]) TW.glow(c, wx, 520, 260, '200,225,255', .22 + .06 * Math.sin(lt * 1.3 + wx)); c.restore(); dust(c, lt, 18, '255,255,255', 300, 1900, 300, 800); }];
      S.D.over = [(c, lt) => card(c, "KAI'S WHOLE BET, IN ONE MOMENT", lt, { at: tBe - .3, x: 960, y: 110, px: 44, rot: -2, bg: GOLD, until: tTw - .2 }),
        (c, lt) => dtag(c, 300, 200, '2023', lt, tTw),
        (c, lt) => flight(c, 1440, 330, 1800, 300, K.seg(lt, tJa - .4, tSh + 1.2), K.seg(lt, tKa - .2, tKa + .3), 'NEW YORK', 'TOKYO'),
        (c, lt) => card(c, 'KAI + SPEED: JAPAN', lt, { at: tJa, x: 960, y: 110, px: 46, rot: 2, bg: '#e2342e', color: '#fff', until: 99 })];
      S.D.sfx = [[0, 'whoosh_soft', .2], [tBe, 'pop', .2], [tTw, 'stamp', .3], [tKa, 'whoosh', .25], [tJa, 'crowd_cheer', .15], [tJa + .1, 'drum', .25], [tSh, 'chime', .2]]; } },

  // 2.1 Tokyo hotel room: Kai streams; Ray walks in; 'shout-out and move on' gets struck out; Kai takes him in
  { plate: 'tokyo_room', noAF: 1, cam: { z: [1.42, 1.58], x: [980, 1060], y: [880, 870] }, bed: [['city_loop', .05], ['hum_loop', .04]],
    init: S => { const tYo = at(S, 'young'), tTa = at(S, 'Taiwan'), tRa = at(S, 'Ray'), tTu = at(S, 'turned'), tSt = at(S, 'stream.'), tMo = at(S, 'Most'), tSo = at(S, 'shout-out'), tMv = at(S, 'moved'), tTo = at(S, 'took'), tIn = at(S, 'in.');
      const FL = 1300, S1 = 1.4;
      S.D.figs = [{ x: 760, y: FL, s: S1, ...SC.KAI('stream'), pose: 'stand', facing: 1, mood: 'happy', talk: [tYo - .2, tTu], anim: (o, lt) => { gest(o, lt, .4); if (lt > tTu) { o.pose = 'cheer'; o.mood = 'shocked'; } if (lt > tMo) { gest(o, lt, 0, ['stand', 'shrug']); o.mood = 'neutral'; } if (lt > tTo) { o.pose = 'present'; o.mood = 'happy'; o.x = 760 + 220 * E.io(K.seg(lt, tTo, tTo + 1.0)); o.facing = 1; } } },
        { x: 1250, y: FL, s: S1 * .97, ...SC.RAY(), pose: 'stand', facing: -1, mood: 'happy', walk: { x0: 2100, x1: 1250, t0: tTu - .9, dur: 1.6 }, anim: (o, lt) => { if (lt > tRa + 1.7) { gest(o, lt, 1, ['wave', 'stand', 'shrug']); o.facing = -1; } if (lt > tTo) { o.pose = 'cheer'; } } }];
      S.D.live = [(c, lt) => { c.save(); c.globalAlpha = fadeIn(lt); MB.tripodCam(c, 380, 1300, 1.3, lt, 1); for (const [x, col] of [[660, '255,80,120'], [1330, '80,220,255'], [1880, '255,220,80']]) TW.glow(c, x, 560, 120, col, .18 + .1 * Math.sin(lt * 1.7 + x)); c.restore(); dust(c, lt, 16, '200,220,255', 300, 1900, 250, 700); }];
      S.D.front = [(c, lt) => { heart(c, 1560, 820 - 60 * K.seg(lt, tTo + .6, tIn + 1.5), 1.6, K.seg(lt, tTo + .6, tTo + .9)); }];
      S.D.over = [(c, lt) => SC.streamUI(c, 40, 30, 640, 280, { t: lt, viewers: 248000, title: 'KAI LIVE: TOKYO', alpha: fadeIn(lt), chat: lt > tTu ? ['WHO IS THAT??', 'RAY FOUND THEM', 'from TAIWAN?!', 'W fan', 'let him in'] : undefined }),
        (c, lt) => card(c, 'A FAN FROM TAIWAN', lt, { at: tTa, x: 1440, y: 110, px: 44, rot: 2, bg: GOLD, until: tMo - .2 }),
        (c, lt) => { const a = K.seg(lt, tTu, tTu + .3); if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(10,12,24,.9)'; c.strokeStyle = '#fff'; c.lineWidth = 3; rr(c, 700, 30, 230, 180, 12); c.fill(); c.stroke(); c.fillStyle = '#c99a72'; c.beginPath(); c.arc(815, 125, 46, 0, 7); c.fill(); c.fillStyle = '#1c1c28'; c.beginPath(); c.arc(815, 108, 48, Math.PI, 0); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; for (const ex of [797, 833]) { c.beginPath(); c.arc(ex, 128, 12, 0, 7); c.stroke(); } c.beginPath(); c.arc(815, 148, 12, .2, Math.PI - .2); c.stroke(); c.fillStyle = '#e2342e'; rr(c, 710, 40, 70, 26, 6); c.fill(); txt(c, 'GUEST', 745, 54, 18, '#fff', 'center', 'Anton'); txt(c, 'RAY', 815, 192, 22, '#fff', 'center', 'Anton'); c.restore(); },
        (c, lt) => ntag(c, 'RAY', 1500, 240, lt, tRa + .9, 36, tMo),
        (c, lt) => { card(c, 'SHOUT-OUT. MOVE ON.', lt, { at: tSo, x: 1300, y: 110, px: 44, rot: -2, bg: '#fff', until: tTo - .1 }); if (lt > tMv && lt < tTo - .1) strike(c, 1300, 110, 520, lt, tMv); },
        (c, lt) => card(c, 'KAI TOOK HIM IN', lt, { at: tTo, x: 1300, y: 110, px: 50, rot: -2, bg: '#e2342e', color: '#fff', until: 99 })];
      S.D.sfx = [[tYo, 'pop', .2], [tTa, 'pop', .2], [tRa - .6, 'footsteps', .25], [tTu, 'crowd_cheer', .15], [tTu + .1, 'chime', .2], [tSo, 'pop', .2], [tMv, 'scrape', .3], [tTo, 'swell', .3], [tTo + .6, 'pop', .2]]; } },

  // 2.2 living room in America: Ray's journey ticks off; graduation cap; suitcase; house key; STRANGER -> FAMILY
  { plate: 'living_room', cam: { z: [1.12, 1.28], x: [1440, 1520], y: [880, 860] }, bed: [['hum_loop', .05], ['night_loop', .02]],
    init: S => { const tPa = at(S, 'parts'), tPr = at(S, 'projects.'), tGr = at(S, 'graduation.'), tLa = at(S, 'Later,'), tAm = at(S, 'America,'), tHo = at(S, 'houses.'), tSt = at(S, 'stranger'), tFa = at(S, 'family.');
      const FL = 1330, S1 = 1.4, list = [['PARTS IN KAI\'S PROJECTS', tPa], ['A TRIP HOME FOR GRADUATION', tGr - .3], ['A MOVE TO AMERICA', tAm - .3], ['A ROOM IN KAI\'S HOUSE', tHo - .2]];
      S.D.figs = [{ x: 1700, y: FL, s: S1 * 1.0, ...SC.KAI(), pose: 'stand', facing: 1, mood: 'happy', anim: (o, lt) => { gest(o, lt, .8, ['present', 'stand', 'point', 'shrug']); if (lt > tHo && lt < tHo + 1.6) o.pose = 'present'; if (lt > tFa) o.pose = 'cheer'; } },
        { x: 2120, y: FL, s: S1 * .97, ...SC.RAY(), pose: 'stand', facing: -1, mood: 'happy', talk: [tGr - .4, tGr + .8], anim: (o, lt) => { gest(o, lt, 0, ['stand', 'wave', 'shrug']); if (lt > tGr - .2 && lt < tGr + 1.6) o.pose = 'cheer'; if (lt > tFa) { o.pose = 'cheer'; o.mood = 'happy'; } } }];
      S.D.live = [(c, lt) => { c.save(); c.globalAlpha = fadeIn(lt); TW.glow(c, 2150, 720, 260, '255,240,200', .2 + .05 * Math.sin(lt)); for (let k = 0; k < 26; k++) TW.glow(c, 40 + k * 96, 545 + (k % 2) * 6, 26, '255,170,80', .35 + .25 * Math.sin(lt * 2 + k)); c.restore();
          if (lt > tAm - .3) SC.suitcase(c, 2380, FL, 1.0, { t: lt, handle: K.seg(lt, tAm - .3, tAm + .3), sticker: 'TAIPEI' }); }];
      S.D.front = [(c, lt) => { if (lt > tGr - .3 && lt < tAm) { const u = E.back(K.seg(lt, tGr - .3, tGr + .1)); gradCap(c, 2120, 760 - 40 * Math.sin(K.seg(lt, tGr, tGr + 1.2) * Math.PI), 1.3 * u, lt); } }];
      S.D.over = [(c, lt) => { list.forEach(([s, t0], i) => { const a = E.back(K.seg(lt, t0, t0 + .35)); if (a <= 0) return; c.save(); c.translate(60, 120 + i * 92); c.scale(a, a); c.fillStyle = 'rgba(14,14,22,.88)'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, 0, -34, 560, 68, 12); c.fill(); c.stroke(); c.fillStyle = '#4ae08a'; c.beginPath(); c.arc(36, 0, 18, 0, 7); c.fill(); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.moveTo(27, 1); c.lineTo(34, 9); c.lineTo(46, -8); c.stroke(); txt(c, s, 68, 2, 30, '#fff', 'left', 'Anton'); c.restore(); }); },
        (c, lt) => flight(c, 860, 200, 1180, 230, K.seg(lt, tLa, tAm + .8), K.seg(lt, tLa - .3, tLa) * (1 - K.seg(lt, tHo - .2, tHo + .1)), 'TAIWAN', 'USA'),
        (c, lt) => { if (lt > tHo - .2) SC.houseKey(c, 1010, 170, 1.1 * E.back(K.seg(lt, tHo - .2, tHo + .2)), lt); },
        (c, lt) => { const s = lt < tFa - .2 ? 'A STRANGER FROM A STREAM' : 'A STRANGER FROM A STREAM = FAMILY'; card(c, s, lt, { at: tSt, x: 1330, y: 330, px: 44, rot: -2, bg: lt < tFa - .2 ? '#fff' : GOLD, until: 99 }); }];
      S.D.sfx = [[tPa, 'pop', .25], [tGr - .3, 'pop', .25], [tGr, 'crowd_cheer', .12], [tLa, 'whoosh', .25], [tAm - .3, 'pop', .25], [tAm, 'creak', .2], [tHo - .2, 'chime', .3], [tSt, 'paper', .2], [tFa, 'swell', .35]]; } },

  // 2.3 Tokyo hotel room, end of trip: Speed packs, handle up, walks to the door; cameraman films; Speed's tiny paid circle
  { plate: 'tokyo_room', cam: { z: [1.2, 1.36], x: [1380, 1300], y: [880, 870] }, bed: [['city_loop', .05], ['hum_loop', .03]],
    init: S => { const tSa = at(S, 'exact'), tEn = at(S, 'ended,'), tPk = at(S, 'packed'), tFl = at(S, 'flew'), tNo = at(S, 'No'), tTe = at(S, 'team'), tPd = at(S, 'paid:'), tCa = at(S, 'cameraman'), tYe = at(S, 'years,'), tSf = at(S, 'staff'), tFr = at(S, 'friends'), tOf = at(S, 'off');
      const FL = 1300, S1 = 1.4, wk = lt => R.walkX(lt, 1950, 1820, tFl - .2, 1.8, S1);
      S.D.figs = [{ x: 1950, y: FL, s: S1, ...SC.SPEED(), pose: 'stand', facing: 1, mood: 'neutral', walk: { x0: 1950, x1: 1820, t0: tFl - .2, dur: 1.8 }, anim: (o, lt) => { if (lt < tPk) gest(o, lt, .3, ['stand', 'point', 'shrug']); else if (lt < tFl - .2) { o.pose = 'reach'; o.facing = 1; } if (lt > tFl + 1.6) { o.facing = 1; gest(o, lt, 0, ['wave', 'stand', 'present']); o.mood = 'happy'; } } },
        { x: 640, y: FL, s: S1, ...SC.CAMERAMAN(), pose: 'stand', facing: 1, mood: 'neutral', arms: () => ({ shR: 70, elR: -40 }), anim: (o, lt) => { o.lean = Math.sin(lt * 1.3) * 2; o.x = 640 + 120 * E.io(K.seg(lt, tFl, tFl + 2)); } }];
      S.D.live = [(c, lt) => { c.save(); c.globalAlpha = fadeIn(lt); for (const [x, col] of [[660, '255,80,120'], [1330, '80,220,255'], [1880, '255,220,80']]) TW.glow(c, x, 560, 120, col, .18 + .1 * Math.sin(lt * 1.7 + x)); c.restore();
          const p = wk(lt), sx = lt < tFl - .2 ? 2110 : p.x + 160; SC.suitcase(c, sx, FL, 1.05, { t: lt, handle: K.seg(lt, tPk, tPk + .5), sticker: 'TOKYO' }); dust(c, lt, 14, '200,220,255', 300, 1900, 250, 700); }];
      S.D.over = [(c, lt) => card(c, 'SAME TRIP', lt, { at: tSa, x: 960, y: 110, px: 44, rot: -2, bg: '#fff', until: tPk - .1 }),
        (c, lt) => card(c, 'PACKED. FLEW HOME.', lt, { at: tPk, x: 960, y: 110, px: 46, rot: 2, bg: GOLD, until: tNo - .1 }),
        (c, lt) => card(c, 'NO NEW HOUSEMATE', lt, { at: tNo, x: 960, y: 110, px: 46, rot: -2, bg: '#e2342e', color: '#fff', until: tTe - .1 }),
        (c, lt) => { const a = K.seg(lt, tTe - .3, tTe + .2); if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(10,14,24,.8)'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, 40, 40, 400, 410, 18); c.fill(); c.stroke(); c.restore(); SC.circle(c, 240, 230, 120, { n: 4, t: lt, glow: '120,200,255', label: "SPEED'S TEAM", alpha: a }); },
        (c, lt) => card(c, 'SMALL + PAID', lt, { at: tPd, x: 960, y: 110, px: 46, rot: 2, bg: GOLD, until: tCa - .1 }),
        (c, lt) => card(c, 'A CAMERAMAN FOR YEARS', lt, { at: tCa, x: 960, y: 110, px: 44, rot: -2, bg: '#fff', until: tSf - .1 }),
        (c, lt) => card(c, 'STAFF, NOT FRIENDS LIVING OFF HIM', lt, { at: tSf, x: 1000, y: 110, px: 40, rot: 2, bg: '#e2342e', color: '#fff', until: 99 })];
      S.D.sfx = [[tSa, 'pop', .2], [tEn, 'tick', .2], [tPk, 'scrape', .3], [tPk + .4, 'thud', .25], [tFl - .2, 'footsteps', .25], [tFl + 1.6, 'door_slam', .12], [tNo, 'stamp', .3], [tTe, 'whoosh_soft', .2], [tPd, 'coins', .25], [tCa, 'camera_shutter', .3], [tSf, 'pop', .2], [tFr, 'paper', .15], [tOf, 'hit', .2]]; } },

  // 2.4 split: LEFT Speed in an Indonesian street market, 1M+ live; RIGHT Kai in his stream room, about to make his biggest bet
  { plate: 'market', cam: { z: [1.06, 1.22], x: [1280, 1350], y: [820, 840] }, bed: [['crowd_loop', .07], ['hum_loop', .03]],
    init: S => { const tBo = at(S, 'Both'), tWo = at(S, 'working.'), tPu = at(S, 'pulled'), tMi = at(S, 'million'), tIn = at(S, 'Indonesia,'), tAl = at(S, 'alone.'), tKa = at(S, 'Kai', 0), tBi = at(S, 'biggest'), tYe = at(S, 'yet.');
      const XS = 1290, FL = 1300, FR = 1250, S1 = 1.35;
      S.D.figs = [{ x: 640, y: FL, s: S1, ...SC.SPEED(), pose: 'stand', facing: 1, mood: 'happy', talk: [tPu - .2, tAl], anim: (o, lt) => { gest(o, lt, 0, ['cheer', 'stand', 'point', 'cheer']); if (lt > tMi && lt < tAl + .5) { o.pose = 'cheer'; o.mood = 'shocked'; o.y = FL - Math.abs(Math.sin((lt - tMi) * 5)) * 22; } } },
        { x: 1000, y: FL, s: S1, ...SC.CAMERAMAN(), pose: 'stand', facing: -1, mood: 'neutral', arms: () => ({ shR: 70, elR: -40 }), anim: (o, lt) => { o.lean = Math.sin(lt * 1.5) * 2; } },
        { x: 1900, y: FR, s: S1, ...SC.KAI('stream'), pose: 'stand', facing: -1, mood: 'neutral', anim: (o, lt) => { gest(o, lt, 1.1, ['think', 'stand', 'shrug']); if (lt > tKa) { o.pose = lt > tBi ? 'present' : 'think'; o.mood = lt > tBi ? 'happy' : 'neutral'; } } }];
      S.D.live = [(c, lt) => { splitPlate(c, 'creator_room', XS, lt); c.save(); c.globalAlpha = fadeIn(lt);
          for (let k = 0; k < 14; k++) { const x = 80 + k * 88, y = 520 + Math.sin(lt * 3 + k) * 8; c.fillStyle = ['#e2342e', '#f2c14a', '#4ae08a', '#fff'][k % 4]; c.fillRect(x, y, 22, 30); }
          TW.glow(c, 1900, 760, 380, '200,90,255', .14 + .06 * Math.sin(lt * 1.4)); c.restore(); dust(c, lt, 22, '255,240,200', 40, 1200, 300, 800); }];
      S.D.over = [(c, lt) => card(c, lt < tKa ? "KAI'S WAY: WORKING" : "KAI'S BIGGEST BET", lt, { at: tBo, x: 1480, y: 110, px: 42, rot: -2, bg: lt < tKa ? '#fff' : '#e2342e', color: lt < tKa ? INK : '#fff', until: 99 }),
        (c, lt) => { const a = K.seg(lt, tPu - .3, tPu + .1); if (a > 0) SC.streamUI(c, 40, 30, 600, 270, { t: Math.max(0, lt - tPu + .3) * (2.4 / Math.max(.6, tIn - tPu)), viewers: 1000000, title: 'SPEED LIVE: INDONESIA', alpha: a, chat: ['SPEED!!!', 'INDONESIA LOVES YOU', 'W SPEED', '1 MILLION', 'jakarta here'] }); },
        (c, lt) => card(c, lt < tMi ? "SPEED'S WAY: WORKING" : '1,000,000+ LIVE · INDONESIA', lt, { at: tBo, x: 500, y: 365, px: 32, rot: 2, bg: GOLD, until: 99 })];
      S.D.sfx = [[tBo, 'pop', .2], [tPu, 'riser', .25], [tMi, 'crowd_cheer', .35], [tIn, 'stamp', .3], [tAl, 'drum', .25], [tKa, 'whoosh', .25], [tBi, 'heartbeat', .35], [tYe, 'hit', .3]]; } },
];

// auto-frame (framing sweep): push the cam in so the main people fill >= ~40% of frame height, centred on them; cam drift kept, kit clamps to the plate
(window.SHOTS || []).forEach(D => { if (!D || !D.init || D.noAF || (D.cam && D.cam.ease)) return; const f0 = D.init; D.init = S => { f0(S);
  const F = (S.D.figs || []).filter(o => o.x > 80 && o.x < 2480 && (o.s ?? 1) > .4 && !o.bg && o.pose !== 'lie'); if (!F.length) return;
  const s = Math.max(...F.map(o => o.s ?? 1)), FL = Math.max(...F.map(o => o.y)), x0 = Math.min(...F.map(o => o.x)), x1 = Math.max(...F.map(o => o.x));
  const c = D.cam || (D.cam = {}), zc = c.z ? Math.min(c.z[0], c.z[1]) : 1, need = (D.afZ || 2.1) / s; if (zc >= need * .97) return;
  const fit = 2560 * .92 / (x1 - x0 + 200 * s), z0 = Math.max(zc, Math.min(need, Math.max(fit, need * .8))), cx = (x0 + x1) / 2 + (D.afX || 0), cy = FL - 600 / z0;
  const dx = c.x && c.x[1] < c.x[0] ? -1 : 1; c.z = [z0, z0 + .16]; c.x = [cx - 40 * dx, cx + 40 * dx]; c.y = [cy, cy - 10]; }; });
