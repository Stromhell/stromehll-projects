// SC act 5 - The Twist: the viral clip (CLIP CUT SHORT) vs the full stream; Adin's first audience + Kai asking Twitch's boss to unban Speed;
// Speed lonely on a world tour; Kai calls Speed family; split: Kai's big cracked circle vs Speed's tiny circle + comment question; end card (endTitle(5)).
// Plates: teen_room, premiere, rain_street, podcast, stage_blue, title.
for (const n of ['arena', 'teen_room', 'premiere', 'rain_street', 'ny_night', 'podcast', 'stage_blue', 'title']) K.load(n, PL + n + '.jpg');
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a', seg = K.seg;
// word anchor with a fallback estimated from the word's place in the VO text
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const ntag = (c, name, x, y, lt, t0, px = 34, until = 99) => { const a = pop(lt, t0, .4) * (1 - seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.font = `${px}px Anton`; const w = c.measureText(name).width + px * .9, h = px * 1.45; c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -w / 2 + 6, -h / 2 + 6, w, h, 10); c.fill(); c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -h / 2, w, h, 10); c.fill(); c.stroke(); txt(c, name, 0, 2, px, INK, 'center', 'Anton'); c.restore(); };
const dust = (c, lt, n, col, x0, w, y0, h) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * 14 * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.12 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
// world -> screen for the shot camera at shot time lt
const w2s = (S, u, x, y) => { const m = K.camAt(S.D.cam, u); return [x * m.sc + m.tx, y * m.sc + m.ty]; };
const tagOver = (S, f, name, t0, until = 99) => (c, lt, u) => { const fx = f.walk ? R.walkX(lt, f.walk.x0, f.walk.x1, f.walk.t0, f.walk.dur, f.s).x : f.x; const [sx, sy] = w2s(S, u, fx, f.y - 440 * f.s); ntag(c, name, sx, sy, lt, t0, 30, until); };
const seat = (c, x, FL, s, f = 1, col = '#3a3a48') => TW.chair(c, x, FL, FL - 47.6 * s, f, col);
const unscale = cc => { const m = cc.getTransform(); cc.setTransform(Math.hypot(m.a, m.b), 0, 0, Math.hypot(m.c, m.d), m.e, m.f); };
const PHONE = { near: cc => { cc.save(); unscale(cc); cc.fillStyle = '#1a1a22'; cc.strokeStyle = INK; cc.lineWidth = 3; rr(cc, -16, -32, 32, 58, 6); cc.fill(); cc.stroke(); cc.fillStyle = '#9ad8ff'; cc.fillRect(-12, -27, 24, 44); cc.restore(); } };
const fadeOut = (lt, t1, d = .3) => 1 - seg(lt, t1 - d, t1);
const subBtn = (c, x, y, a) => { if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.fillStyle = '#c8302a'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, -200, -50, 400, 100, 20); c.fill(); c.stroke(); txt(c, '▶ SUBSCRIBE', 0, 2, 50, '#fff', 'center', 'Anton'); c.restore(); };
// viral clip player CENTRE-TOP-LEFT (x,y) 640x330: caption, progress bar cut short, then rewind to the full stream
const clipCard = (c, x, y, a, lt, tCut, tFull, tWish) => { if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,.4)'; rr(c, x + 8, y + 10, 640, 330, 14); c.fill(); c.fillStyle = '#14141c'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, x, y, 640, 330, 14); c.fill(); c.stroke();
  const full = lt > tFull, rew = lt > tFull - .2 && lt < tFull + 1.2; c.fillStyle = full ? '#203a5a' : '#3a1e2a'; c.fillRect(x + 14, y + 14, 612, 240);
  txt(c, full ? 'FULL STREAM' : 'VIRAL CLIP', x + 30, y + 40, 26, full ? '#9ad8ff' : '#ff8a8a', 'left', 'Oswald');
  if (rew) txt(c, '◀◀ REWIND', x + 320, y + 135, 60, `rgba(255,255,255,${.6 + .4 * Math.sin(lt * 10)})`, 'center', 'Anton');
  else txt(c, full ? (lt > tWish ? '"I WISH I DID MORE"' : '...') : '"REFUSED TO COLLAB"', x + 320, y + 135, 48, '#fff', 'center', 'Anton');
  const p = full ? Math.min(1, .3 + .7 * seg(lt, tFull, tFull + 1.2)) : .3; c.fillStyle = '#444'; c.fillRect(x + 30, y + 285, 580, 12); c.fillStyle = '#e02a2a'; c.fillRect(x + 30, y + 285, 580 * p, 12);
  if (!full && lt > tCut) { c.strokeStyle = '#ff4040'; c.lineWidth = 5; c.beginPath(); c.moveTo(x + 30 + 174, y + 270); c.lineTo(x + 30 + 174, y + 312); c.stroke(); } c.restore(); };
const rain = (c, lt) => { c.save(); c.strokeStyle = 'rgba(190,210,255,.35)'; c.lineWidth = 2; for (let k = 0; k < 140; k++) { const x = (k * 197 + lt * 300) % 2700 - 100, y = (k * 331 + lt * 1500) % 1500 - 60; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 12, y + 44); c.stroke(); } c.restore(); };
endTitle(5);

// ring whose icons are hidden where they would cover a body/card: boxes [[x0,y0,x1,y1]] (world px)
const ringC = (c, x, y, r, o, boxes) => { c.save(); c.beginPath(); for (const [a, b, d, e] of boxes) c.rect(a, b, d - a, e - b); c.clip(); SC.circle(c, x, y, r, Object.assign({}, o, { n: 0, label: undefined })); c.restore(); c.save(); c.beginPath(); c.rect(-4000, -4000, 12000, 12000); for (const [a, b, d, e] of boxes) c.rect(a, b, d - a, e - b); c.clip('evenodd'); SC.circle(c, x, y, r, Object.assign({}, o, { label: undefined })); c.restore(); if (o.label) { c.save(); c.font = '30px Anton'; c.fillStyle = '#fff6d8'; c.textAlign = 'center'; c.fillText(o.label, x, y + r + 70); c.restore(); } };
const fbox = (x, fl, s, pad = 30) => [x - 75 * s - pad, fl - 410 * s - pad, x + 75 * s + pad, fl + 20];
window.SHOTS = [
  // 5.1 Speed's room: comments; the viral clip (CLIP CUT SHORT) rewinds to the full stream; four days later he streams with another creator
  { plate: 'teen_room', cam: { z: [1.08, 1.24], x: [1380, 1500], y: [860, 900] }, bed: [['hum_loop', .06]], light: { dir: 1, key: 'rgba(160,170,255,.16)' },
    init: S => { const tRi = at(S, 'right'), tMi = at(S, 'missed'), tNe = at(S, 'never'), tVi = at(S, 'viral'), tRf = at(S, 'refused'), tFu = at(S, 'full'), tOp = at(S, 'opposite'), tWi = at(S, 'wished'), tFo = at(S, 'Four'), tSt = at(S, 'streamed'), tCr = at(S, 'creator');
      const FL = 1340;
      S.D.figs = [{ x: 1380, y: FL, s: 1.8, ...SC.SPEED(), seed: 5, pose: 'stand', facing: 1, mood: 'neutral', talk: [tNe - .2, tWi + 1],
          anim: (o, lt) => { if (lt > tRf && lt < tFu) { o.mood = 'worried'; o.pose = 'shrug'; } if (lt > tWi - .2 && lt < tFo) { o.mood = 'happy'; o.pose = 'present'; } if (lt > tCr) { o.pose = 'cheer'; o.mood = 'happy'; } else if (lt > tFo) o.pose = 'wave'; } },
        { x: 1900, y: FL, s: 1.8, ...SC.FRIEND(1), seed: 66, pose: 'stand', facing: -1, mood: 'happy', walk: { x0: 2800, x1: 1900, t0: tFo - .3, dur: 2.2 }, anim: (o, lt) => { if (lt > tCr + .2) o.pose = 'cheer'; } }];
      S.D.live = [(c, lt) => { for (let k = 0; k < 6; k++) TW.glow(c, 1700 + k * 120, 860, 70, k % 2 ? '255,80,200' : '80,200,255', .25 + .15 * Math.sin(lt * 2 + k)); dust(c, lt, 22, '200,200,255', 0, 2560, 200, 1000); }];
      S.D.over = [(c, lt) => { if (lt < tMi + .6) SC.comments(c, 40, 40, 520, [{ user: 'mo', text: 'SPEED WAS RIGHT', likes: '41K' }, { user: 'jess', text: 'keep your circle small', likes: '12K' }, { user: 'tt', text: 'speed called it', likes: '9.8K' }], lt, { alpha: fadeOut(lt, tMi + .6) }); },
        (c, lt) => MB.card(c, 1350, 110, 520, 'NEVER AGAINST OTHER CREATORS', seg(lt, tNe - .2, tNe + .2) * fadeOut(lt, tVi), { px: 34 }),
        (c, lt) => clipCard(c, 60, 60, seg(lt, tVi - .3, tVi) * fadeOut(lt, tFo), lt, tRf, tFu, tWi),
        (c, lt) => EK.claim(c, 380, 430, 1.05, 'CLIP CUT SHORT', seg(lt, tRf, tRf + .4) * fadeOut(lt, tFo)),
        (c, lt) => MB.dateTag(c, 330, 110, '4 DAYS LATER', seg(lt, tFo - .2, tFo + .2)),
        (c, lt) => SC.streamUI(c, 1080, 40, 780, 300, { t: lt - tSt, viewers: 480000, title: 'SPEED + GUEST', alpha: seg(lt, tSt - .3, tSt + .2) })];
      S.D.sfx = [[tRi, 'pop', .2], [.4, 'typing', .2], [tVi, 'whoosh', .3], [tRf, 'hit', .3], [tRf + .5, 'paper_tear', .25], [tFu - .2, 'scrape', .3], [tOp, 'pop', .25], [tWi, 'chime', .25], [tFo, 'footsteps', .3], [tSt, 'crowd_cheer', .15], [tCr, 'pop', .25]]; } },

  // 5.2 awards night: Adin + Speed (first big audience), BANNED; Kai asks Twitch's boss to let him back
  { plate: 'premiere', cam: { z: [1.06, 1.2], x: [1100, 1500], y: [860, 900] }, bed: [['crowd_loop', .06]], light: { dir: -1, key: 'rgba(255,230,200,.16)' },
    init: S => { const tAd = at(S, 'Adin'), tAu = at(S, 'audience'), tBa = at(S, 'banned'), tKa = at(S, 'Kai'), tAw = at(S, 'awards'), tAs = at(S, 'asked'), tBo = at(S, 'boss'), tBk = at(S, 'back');
      const FL = 1330;
      const ADIN = { x: 420, y: FL, s: 1.35, ...SC.ADIN(), seed: 21, pose: 'stand', facing: 1, mood: 'happy', anim: (o, lt) => { if (lt > tAd && lt < tBa) o.pose = 'present'; } };
      S.D.figs = [ADIN, { x: 680, y: FL, s: 1.35, ...SC.SPEED(), seed: 5, pose: 'stand', facing: -1, mood: 'happy', anim: (o, lt) => { if (lt > tAu - .2 && lt < tBa) o.pose = 'cheer'; if (lt > tBa) { o.mood = 'sad'; o.pose = 'stand'; } if (lt > tBk) { o.mood = 'happy'; o.pose = 'cheer'; } } },
        { x: 1620, y: FL, s: 1.4, ...SC.KAI(), seed: 7, pose: 'stand', facing: 1, mood: 'focus', talk: [tAs - .2, tBk + .5], anim: (o, lt) => { if (lt > tAs - .2) o.pose = (lt % 2.6) < 1.3 ? 'present' : 'point'; if (lt > tBk + .3) { o.pose = 'cheer'; o.mood = 'happy'; } } },
        { x: 1960, y: FL, s: 1.4, ...SC.FRIEND(3), seed: 77, pose: 'stand', facing: -1, mood: 'neutral', anim: (o, lt) => { o.pose = lt > tBo && lt < tBk ? 'think' : lt > tBk ? 'shrug' : 'stand'; } }];
      const BOSS = S.D.figs[3];
      S.D.live = [(c, lt) => { for (let k = 0; k < 6; k++) { const f = Math.max(0, Math.sin(lt * 2.1 + k * 1.7)); TW.glow(c, 200 + k * 440, 700, 180, '255,255,255', .4 * Math.pow(f, 8)); } dust(c, lt, 26, '255,230,180', 0, 2560, 200, 1000); }];
      S.D.over = [tagOver(S, ADIN, 'ADIN ROSS', tAd, tBa),
        (c, lt) => SC.streamUI(c, 40, 30, 560, 250, { t: lt - tAd, viewers: 300000, title: 'FIRST BIG AUDIENCE', alpha: seg(lt, tAd - .2, tAd + .2) * fadeOut(lt, tBa) }),
        (c, lt) => { const a = seg(lt, tBa - .2, tBa + .2) * fadeOut(lt, tBk + .4); if (a > 0) { MB.card(c, 330, 120, 360, 'TWITCH', a, { px: 44, col: '#b08aff' }); EK.stamp(c, 330, 250, .7, 'BANNED', RED, seg(lt, tBa, tBa + .3) * a); } },
        (c, lt) => MB.card(c, 1400, 110, 440, 'AWARDS SHOW', seg(lt, tAw - .2, tAw + .2), { px: 40, col: '#f6eedc' }),
        tagOver(S, BOSS, "TWITCH'S BOSS", tBo, 99),
        (c, lt) => EK.quote(c, 1400, 260, 500, 'LET HIM BACK', seg(lt, tAs, tAs + .4), { who: 'KAI (PARAPHRASED)' })];
      S.D.sfx = [[tAd, 'pop', .25], [tAu, 'crowd_cheer', .15], [tBa, 'stamp', .4], [tBa + .1, 'thud', .3], [tKa, 'whoosh', .25], [tAw, 'camera_shutter', .3], [tAs, 'pop', .25], [tBo, 'camera_shutter', .25], [tBk, 'chime', .3]]; } },

  // 5.3 rainy night abroad: Speed walks alone; tiny circle keeps the coins safe but dims around him
  { plate: 'ny_night', noAF: 1, cam: { z: [1.5, 1.66], x: [820, 1480], y: [910, 930] }, bed: [['rain_loop', .08], ['city_loop', .03]], light: { dir: 1, key: 'rgba(160,180,255,.12)' },
    init: S => { const tPr = at(S, 'price'), tTo = at(S, 'tour'), tAl = at(S, 'alone'), tTa = at(S, 'talk'), tSm = at(S, 'small'), tMo = at(S, 'money.'), tDo = at(S, "doesn't");
      const FL = 1310, SP = { x: 700, y: FL, s: 1.4, ...SC.SPEED(), seed: 5, pose: 'stand', facing: 1, mood: 'sad', walk: { x0: 700, x1: 1500, t0: 1, dur: 7 }, anim: (o, lt) => { if (lt > 8.2) { o.pose = lt > tDo ? 'stand' : 'think'; o.facing = -1; } } };
      S.D.figs = [SP];
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(6,8,30,.3)'; c.fillRect(0, 0, 2560, 1440); const x = R.walkX(lt, 700, 1500, 1, 7, 1.4).x, a = seg(lt, tSm - .3, tSm + .3);
          SC.suitcase(c, x - 120, FL, .9, { t: lt, handle: 1, sticker: 'WORLD TOUR' }); }];
      S.D.front = [(c, lt) => rain(c, lt)];
      S.D.over = [(c, lt) => { const a = seg(lt, tSm - .3, tSm + .3); if (a > 0) { c.save(); c.globalAlpha = a; SC.circle(c, 1660, 420, 150, { n: 4, t: lt * .3, glow: '120,200,255', label: 'SMALL CIRCLE', dim: .8 * seg(lt, tDo, tDo + 1) }); c.restore(); } },
        (c, lt) => { const a = seg(lt, tTo - .3, tTo + .2) * fadeOut(lt, tSm); if (a > 0) { c.save(); c.globalAlpha = a; MB.globe(c, 150, 170, 90, lt); c.restore(); MB.card(c, 460, 130, 360, 'WORLD TOUR', a, { px: 42 }); } },
        (c, lt) => MB.card(c, 1400, 130, 520, 'FELT ALONE', seg(lt, tAl - .2, tAl + .2) * fadeOut(lt, tSm), { px: 44, col: '#9ad8ff', sub: 'NEEDED SOMEONE TO TALK TO' }),
        (c, lt) => MB.card(c, 420, 130, 520, 'PROTECTS YOUR MONEY ✓', seg(lt, tMo - .4, tMo), { px: 36, col: '#8ee0a0' }),
        (c, lt) => MB.card(c, 1400, 130, 520, "DOESN'T ALWAYS PROTECT YOU", seg(lt, tDo - .2, tDo + .2), { px: 32, col: '#ff7a6a' })];
      S.D.sfx = [[tPr, 'hit', .2], [1.1, 'footsteps', .3], [3.5, 'footsteps', .3], [6, 'footsteps', .3], [tTo, 'whoosh', .25], [tAl, 'heartbeat', .3], [tSm, 'chime', .25], [tMo, 'coins', .3], [tDo, 'thud', .3]]; } },

  // 5.4 podcast studio: Kai calls Speed family; Speed motivates him; Kai now looks up to him
  { plate: 'podcast', cam: { z: [1.08, 1.24], x: [1200, 1320], y: [880, 900] }, bed: [['hum_loop', .06]], light: { dir: 1, key: 'rgba(255,170,230,.14)' },
    init: S => { const tFa = at(S, 'family'), tMo = at(S, 'motivates'), tBo = at(S, 'boy'), tAd = at(S, 'advice'), tUp = at(S, 'up');
      const FL = 1340;
      S.D.figs = [{ x: 1020, y: FL, s: 1.4, ...SC.KAI(), seed: 7, pose: 'stand', facing: 1, mood: 'happy', talk: [tFa - .3, tMo + 1], anim: (o, lt) => { if (lt > tFa - .2 && lt < tBo) o.pose = (lt % 2.6) < 1.3 ? 'present' : 'shrug'; if (lt > tUp - .2) o.pose = 'point'; } },
        { x: 1480, y: FL, s: 1.4, ...SC.SPEED(), seed: 5, pose: 'stand', facing: -1, mood: 'happy', anim: (o, lt) => { if (lt > tMo && lt < tBo) o.pose = 'cheer'; if (lt > tBo && lt < tUp) { o.pose = 'think'; } if (lt > tUp) o.pose = 'wave'; } }];
      S.D.live = [(c, lt) => { TW.glow(c, 1250, 900, 500, '255,190,120', .15 * seg(lt, tFa, tFa + .6) * (1 + .3 * Math.sin(lt * 2))); dust(c, lt, 24, '255,200,240', 0, 2560, 200, 1000); }];
      S.D.over = [(c, lt) => MB.card(c, 960, 110, 360, 'FAMILY', seg(lt, tFa - .2, tFa + .2), { px: 56 }),
        (c, lt) => MB.card(c, 420, 250, 460, 'SPEED MOTIVATES HIM NOW', seg(lt, tMo - .2, tMo + .2), { px: 32, col: '#f6eedc' }),
        (c, lt) => MB.card(c, 1500, 250, 460, 'THEN: ASKED KAI FOR ADVICE', seg(lt, tBo - .2, tBo + .2) * fadeOut(lt, tUp), { px: 30, col: '#f6eedc' }),
        (c, lt) => MB.card(c, 1500, 250, 460, 'NOW: KAI LOOKS UP TO HIM ↑', seg(lt, tUp - .3, tUp + .1), { px: 30, col: GOLD })];
      S.D.sfx = [[tFa, 'swell', .25], [tMo, 'pop', .25], [tBo, 'whoosh', .25], [tAd, 'paper', .2], [tUp, 'chime', .3]]; } },

  // 5.5 split: Kai's big cracked circle vs Speed's tiny circle (cameraman + 2 staff); the question
  { plate: 'arena', noAF: 1, cam: { z: [1.3, 1.44], x: [1420, 1440], y: [800, 790] }, bed: [['crowd_loop', .04], ['tension', .03]], light: {},
    init: S => { const tGe = at(S, 'generous'), tCr = at(S, 'cracked'), tSh = at(S, 'shoulders'), tSa = at(S, 'safe'), tLo = at(S, 'lonely'), tPi = at(S, 'pick'), tTe = at(S, 'Tell'), tCo = at(S, 'comments');
      const FL = 1180;
      S.D.figs = [{ x: 900, y: FL, s: 1.1, ...SC.KAI(), seed: 7, pose: 'stand', facing: 1, mood: 'neutral', anim: (o, lt) => { if (lt > tGe) o.pose = 'present'; if (lt > tCr) { o.pose = 'shrug'; o.mood = 'sad'; } if (lt > tPi) { o.pose = 'stand'; o.mood = 'neutral'; } } },
        { x: 1730, y: FL, s: 1.0, ...SC.SPEED(), seed: 5, pose: 'stand', facing: 1, mood: 'neutral', anim: (o, lt) => { if (lt > tSa) o.pose = 'cheer'; if (lt > tLo) { o.pose = 'stand'; o.mood = 'sad'; } } },
        { x: 1855, y: FL, s: 1.0, ...SC.CAMERAMAN(), seed: 9, pose: 'stand', facing: -1, mood: 'neutral', arms: () => ({ shR: 70, elR: -40 }) },
        { x: 1980, y: FL, s: .97, ...SC.FRIEND(2), seed: 91, pose: 'stand', facing: -1, mood: 'neutral' },
        { x: 2105, y: FL, s: .97, ...SC.FRIEND(5), seed: 92, pose: 'stand', facing: -1, mood: 'neutral' }];
      S.D.live = [(c, lt) => { const cr = .3 + .5 * seg(lt, tCr - .2, tSh + .5);
          for (let k = 0; k < 6; k++) TW.glow(c, 300 + k * 400, 160, 140, '255,255,230', .12 + .06 * Math.sin(lt * 1.4 + k));
          ringC(c, 900, FL - 300, 250, { n: 8, t: lt * .3, crack: cr, leave: [0, 0, 0, .5, 0, 0, .6, 0].map(v => v * seg(lt, tCr, tSh + 1)) }, [fbox(900, FL, 1.1, 70), [0, FL + 25, 1300, 1700]]);
          ringC(c, 1918, FL - 280, 270, { n: 4, t: lt * .3, glow: '120,200,255', dim: .5 * seg(lt, tLo, tLo + 1) }, [[1660, FL - 450, 2180, FL + 30]]);
          c.save(); c.font = '64px Anton'; c.textAlign = 'center'; c.fillStyle = '#fff6d8'; c.strokeStyle = INK; c.lineWidth = 8; c.lineJoin = 'round';
          c.strokeText("KAI'S WAY", 900, FL - 620); c.fillText("KAI'S WAY", 900, FL - 620); c.fillStyle = '#bfe6ff'; c.strokeText("SPEED'S WAY", 1918, FL - 620); c.fillText("SPEED'S WAY", 1918, FL - 620); c.restore(); }];
      S.D.over = [(c, lt) => MB.card(c, 960, 120, 720, "KAI'S WAY OR SPEED'S WAY?", seg(lt, tPi - .3, tPi + .2), { px: 50 }),
        (c, lt) => MB.card(c, 960, 250, 480, '↓ TELL ME IN THE COMMENTS', seg(lt, tTe - .2, tTe + .2), { px: 32, col: '#f6eedc' }),
        (c, lt) => subBtn(c, 960, 480, E.back(seg(lt, tCo, tCo + .4)) * .8),
        (c, lt) => MB.card(c, 1500, 120, 420, 'SAFE MONEY · LONELY', seg(lt, tSa - .2, tSa + .2) * fadeOut(lt, tPi - .3), { px: 32, col: '#9ad8ff' }),
        (c, lt) => MB.card(c, 420, 120, 420, 'TOO MUCH ON ONE PAIR OF SHOULDERS', seg(lt, tSh - .3, tSh + .1) * fadeOut(lt, tPi - .3), { px: 28, col: '#ff7a6a' })];
      S.D.sfx = [[tGe, 'coins', .25], [tCr, 'paper_tear', .3], [tCr + .2, 'thud', .3], [tSh, 'hit', .25], [tSa, 'chime', .25], [tLo, 'heartbeat', .25], [tPi, 'riser', .25], [tTe, 'pop', .25], [tCo, 'typing', .2]]; } },

  // 5.6 end card: clean 5 s, no VO, no subtitles; subscribe card for Stormi Explain Everything
  { plate: 'title', cam: { z: [1.2, 1.26], x: [1300, 1260], y: [720, 710] }, bed: [['hum_loop', .05]], sub: 'off', light: {},
    init: S => { S.D.live = [(c, lt) => { for (let k = 0; k < 20; k++) TW.sparkle(c, (k * 331) % 2560, (k * 197) % 1440, lt * .3 + k, .4 + .2 * Math.sin(lt * .5 + k)); }];
      S.D.over = [(c, lt) => { const a = seg(lt, .2, 1.2); c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(12,12,18,.85)'; c.strokeStyle = GOLD; c.lineWidth = 4; rr(c, 560, 200, 800, 120, 12); c.fill(); c.stroke(); txt(c, 'THE $3.7 MILLION CIRCLE', 960, 232, 28, GOLD, 'center', 'Anton'); txt(c, "KAI'S WAY OR SPEED'S WAY?", 960, 282, 40, '#fff', 'center', 'Anton');
        txt(c, 'STORMI EXPLAIN EVERYTHING', 960, 470, 84, '#f2d06a', 'center', 'Anton'); c.fillStyle = '#c8302a'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, 760, 550, 400, 100, 20); c.fill(); c.stroke(); txt(c, '▶ SUBSCRIBE', 960, 602, 52, '#fff', 'center', 'Anton'); c.restore(); }]; } },
];

// auto-frame (framing sweep): push the cam in so the main people fill >= ~40% of frame height, centred on them; cam drift kept, kit clamps to the plate
(window.SHOTS || []).forEach(D => { if (!D || !D.init || D.noAF || (D.cam && D.cam.ease)) return; const f0 = D.init; D.init = S => { f0(S);
  const F = (S.D.figs || []).filter(o => o.x > 80 && o.x < 2480 && (o.s ?? 1) > .4 && !o.bg && o.pose !== 'lie'); if (!F.length) return;
  const s = Math.max(...F.map(o => o.s ?? 1)), FL = Math.max(...F.map(o => o.y)), x0 = Math.min(...F.map(o => o.x)), x1 = Math.max(...F.map(o => o.x));
  const c = D.cam || (D.cam = {}), zc = c.z ? Math.min(c.z[0], c.z[1]) : 1, need = (D.afZ || 2.1) / s; if (zc >= need * .97) return;
  const fit = 2560 * .92 / (x1 - x0 + 200 * s), z0 = Math.max(zc, Math.min(need, Math.max(fit, need * .8))), cx = (x0 + x1) / 2 + (D.afX || 0), cy = FL - 600 / z0;
  const dx = c.x && c.x[1] < c.x[0] ? -1 : 1; c.z = [z0, z0 + .16]; c.x = [cx - 40 * dx, cx + 40 * dx]; c.y = [cy, cy - 10]; }; });
