// SC act 1 - Two Boys One Circle: AMP + Fanum bring Kai in, 'lift your friends up', the Twitch rise, Speed's ban (Dec 2021) and solo build, little brother + their show (2023).
// Plates: living_room, stage_blue, podcast, teen_room, chatshow.
for (const n of ['living_room', 'stage_blue', 'podcast', 'teen_room', 'chatshow']) K.load(n, PL + n + '.jpg');
for (const n of ['creator_room', 'living_room', 'party_lawn', 'stage_blue']) K.load(n, PL + n + '.jpg');
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const card = (c, t, lt, o = {}) => K.card(c, t, lt, Object.assign({}, o, { px: Math.min(52, o.px ?? 42), until: o.until ?? (o.at ?? 0) + 3.6 }));
const ntag = (c, name, x, y, lt, t0, px = 36, until = 99) => { const a = pop(lt, t0, .4) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.font = `${px}px Anton`; const w = c.measureText(name).width + px * .9, h = px * 1.45; c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -w / 2 + 6, -h / 2 + 6, w, h, 10); c.fill(); c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -h / 2, w, h, 10); c.fill(); c.stroke(); txt(c, name, 0, 2, px, INK, 'center', 'Anton'); c.restore(); };
const dust = (c, lt, n, col, x0, w, y0, h) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * 14 * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.12 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
const claimAt = (c, x, y, s, text, lt, t0, until = 99) => { if (lt >= t0 && lt < until) EK.claim(c, x, y, s, text, K.clamp((lt - t0) / .4) * (1 - K.seg(lt, until - .3, until))); };
const dtag = (c, x, y, s, lt, t0, until = 99) => { if (lt >= t0) MB.dateTag(c, x, y, s, K.clamp((lt - t0) / .35) * (1 - K.seg(lt, until - .3, until))); };
const path = (o, lt, legs, s) => { o.x = legs[0][2]; for (const [t0, d, x0, x1] of legs) { if (lt < t0) break; if (lt <= t0 + d) { const w = R.walkX(lt, x0, x1, t0, d, s); o.x = w.x; o.t = w.phase; o.walkPhase = w.phase; o.pose = 'walk'; o.facing = x1 >= x0 ? 1 : -1; return true; } o.x = x1; } return false; };
// gesture cycle: swaps arm shapes every ~2.6 s so nobody holds still
const gest = (lt, list, per = 2.6) => list[Math.floor(lt / per) % list.length];
const night = (c, a = .4) => { c.fillStyle = `rgba(6,8,18,${a})`; c.fillRect(0, 0, 2560, 1440); };
const PHONE = { near: cc => { const m = cc.getTransform(); cc.setTransform(Math.hypot(m.a, m.b), 0, 0, Math.hypot(m.c, m.d), m.e, m.f); cc.fillStyle = '#1a1a22'; cc.strokeStyle = INK; cc.lineWidth = 3; rr(cc, -16, -32, 32, 58, 6); cc.fill(); cc.stroke(); cc.fillStyle = '#9ad8ff'; cc.fillRect(-12, -27, 24, 44); } };

// ring whose icons are hidden where they would cover a body/card: boxes [[x0,y0,x1,y1]] (world px)
const ringC = (c, x, y, r, o, boxes) => { c.save(); c.beginPath(); for (const [a, b, d, e] of boxes) c.rect(a, b, d - a, e - b); c.clip(); SC.circle(c, x, y, r, Object.assign({}, o, { n: 0, label: undefined })); c.restore(); c.save(); c.beginPath(); c.rect(-4000, -4000, 12000, 12000); for (const [a, b, d, e] of boxes) c.rect(a, b, d - a, e - b); c.clip('evenodd'); SC.circle(c, x, y, r, Object.assign({}, o, { label: undefined })); c.restore(); if (o.label) { c.save(); c.font = '30px Anton'; c.fillStyle = '#fff6d8'; c.textAlign = 'center'; c.fillText(o.label, x, y + r + 70); c.restore(); } };
const fbox = (x, fl, s, pad = 30) => [x - 75 * s - pad, fl - 410 * s - pad, x + 75 * s + pad, fl + 20];
window.SHOTS = [
  // 1.0 living_room: the AMP mates hang out; Fanum shows a sketch on his phone; Kai walks in from the right and becomes member six
  { plate: 'living_room', afX: 140, cam: { z: [1.0, 1.16], x: [1300, 1400], y: [820, 840] }, bed: [['hum_loop', .05]], light: { dir: -1, key: 'rgba(255,220,170,.18)' },
    init: S => { const tAm = at(S, 'A'), tMa = at(S, 'mates'), tMo = at(S, 'money.'), tFa = at(S, 'Fanum'), tSk = at(S, 'sketches'), tBr = at(S, 'brought'), tSi = at(S, 'sixth');
      const FL = 1290, s = 1.0, FX = [560, 760, 1160, 1360];
      const fr = FX.map((x, i) => ({ x, y: FL, s, ...SC.FRIEND(i * 2 + 1), pose: 'stand', facing: i < 2 ? 1 : -1, mood: 'happy', anim: (o, lt) => { o.lean = Math.sin(lt * 1.4 + i) * 2; o.arms = gest(lt + i * .9, [undefined, () => ({ shR: 60, elR: -60 }), () => ({ shL: 40, elL: -80 })]); if (lt > tMa && lt < tMo + .5 && i % 2) o.pose = 'cheer'; else o.pose = 'stand'; if (lt > tSi) { o.pose = 'cheer'; o.facing = 1; } } }));
      S.D.figs = [...fr, { x: 960, y: FL, s: s, ...SC.FANUM(), pose: 'stand', facing: 1, mood: 'happy', hold: PHONE, anim: (o, lt) => { o.arms = () => ({ shR: 40, elR: -110 }); o.lean = Math.sin(lt) * 2; if (lt > tSk) { o.arms = () => ({ shR: 85, elR: -10 }); o.mood = 'happy'; } if (lt > tBr + .8) { o.pose = 'wave'; o.arms = undefined; } } },
        { x: 2800, y: FL, s, ...SC.KAI(), pose: 'stand', facing: -1, mood: 'happy', anim: (o, lt) => { if (!path(o, lt, [[tBr - 1.4, 2.2, 2800, 1560]], s)) { o.pose = lt > tSi ? 'cheer' : 'wave'; } } }];
      S.D.live = [(c, lt) => { night(c, .15); TW.glow(c, 1950, 350, 260, '200,220,255', .18 + .04 * Math.sin(lt)); TW.glow(c, 1450, 720, 200, '120,180,255', .12 + .06 * Math.sin(lt * 2.7)); dust(c, lt, 20, '255,230,190', 200, 2200, 200, 900); }];
      S.D.over = [(c, lt) => card(c, 'AMP', lt, { at: tAm, x: 520, y: 120, px: 52, rot: -3, bg: GOLD, until: 99 }),
        (c, lt) => card(c, 'MATES BEFORE MONEY', lt, { at: tMa, x: 960, y: 120, px: 42, rot: 2, bg: '#fff', until: tFa }),
        (c, lt) => ntag(c, 'FANUM', 950, 380, lt, tFa, 38, tSi + 1.5),
        (c, lt) => card(c, 'MEMBER No. 6', lt, { at: tSi, x: 1300, y: 160, px: 46, rot: -2, bg: '#e2342e', color: '#fff', until: 99 })];
      S.D.sfx = [[.05, 'whoosh_soft', .2], [tAm, 'stamp', .3], [tMa, 'crowd_cheer', .15], [tFa, 'pop', .25], [tSk, 'pop', .2], [tBr - 1.4, 'footsteps', .3], [tSi, 'hit', .35], [tSi + .1, 'crowd_cheer', .25]]; } },

  // 1.1 stage_blue: Kai on stage thanks Fanum; the circle lights up icon by icon: LIFT YOUR FRIENDS UP
  { plate: 'stage_blue', cam: { z: [1.78, 1.96], x: [1260, 1340], y: [640, 650] }, bed: [['crowd_loop', .05]], light: { dir: 1, key: 'rgba(150,200,255,.2)' },
    init: S => { const tSt = at(S, 'still'), tRe = at(S, 'reason'), tTo = at(S, 'today.'), tRu = at(S, 'rule'), tLf = at(S, 'lift'), tYo = at(S, 'you'), tUp = at(S, 'up.');
      const FL = 885, s = .85, KX = 1180, FX = 1420;
      const AMP = [860, 1000, 1600, 1750].map((x, i) => ({ x, y: FL, s: s * .96, ...SC.FRIEND(i * 2 + 3), pose: 'stand', facing: x < KX ? 1 : -1, mood: 'happy', anim: (o, lt) => { o.lean = Math.sin(lt * 1.3 + i) * 2; o.arms = gest(lt + i * .8, [undefined, () => ({ shR: 60, elR: -60 }), () => ({ shL: 50, elL: -70 })]); o.pose = lt > tLf + i * .15 ? 'cheer' : 'stand'; } }));
      S.D.figs = [...AMP, { x: FX, y: FL, s: s * 1.0, ...SC.FANUM(), pose: 'stand', facing: -1, mood: 'happy', anim: (o, lt) => { o.lean = Math.sin(lt * 1.3) * 2; o.arms = gest(lt, [undefined, () => ({ shR: 50, elR: -60 })]); if (lt > tLf) o.pose = 'cheer'; } },
        { x: KX, y: FL, s, ...SC.KAI(), pose: 'point', facing: 1, mood: 'happy', talk: [tSt, 99], anim: (o, lt) => { o.lean = Math.sin(lt * 1.5) * 2; if (lt > tTo) { o.pose = 'stand'; o.arms = gest(lt, [() => ({ shR: 60, elR: -70 }), () => ({ shR: 30, elR: -120 })]); } if (lt > tLf) { o.pose = 'cheer'; o.arms = undefined; } } }];
      S.D.live = [(c, lt) => { TW.glow(c, 1280, 400, 700, '80,140,255', .14 + .05 * Math.sin(lt * 1.1)); const n = 1 + Math.floor(9 * K.seg(lt, tRu, tUp + .5));
        SC.streamUI(c, 760, 250, 1080, 290, { t: lt, viewers: 410000, title: 'AMP · MATES BEFORE MONEY', alpha: .85 * K.clamp(lt / .5) * (1 - .6 * K.clamp((lt - tRu + .5) / .5)) });
        SC.circle(c, 1060, 375, 100, { n: Math.max(2, n), t: lt, alpha: K.clamp((lt - tRu + .5) / .5) });
        for (let k = 0; k < 10; k++) TW.glow(c, 300 + k * 220, 1150 + 30 * Math.sin(k), 40, '255,255,255', .2 + .15 * Math.sin(lt * 2 + k)); }];
      S.D.over = [(c, lt) => card(c, '"FANUM IS THE REASON"', lt, { at: tRe, x: 560, y: 130, px: 40, rot: -2, bg: '#fff', until: tRu }),
        (c, lt) => card(c, 'LIFT YOUR FRIENDS UP', lt, { at: tLf, x: 960, y: 110, px: 52, rot: -2, bg: GOLD, until: 99 })];
      S.D.sfx = [[.05, 'whoosh_soft', .2], [tSt, 'pop', .2], [tRe, 'pop', .25], [tRu, 'riser', .25], [tLf, 'chime', .3], [tYo, 'pop', .2], [tUp, 'crowd_cheer', .3]]; } },

  // 1.2 podcast studio: Kai live at the desk mic; SUBATHON overlay, subscriber count rockets; a famous guest (Adin) walks in; more friends lifted
  { plate: 'podcast', cam: { z: [1.05, 1.22], x: [1380, 1460], y: [860, 880] }, bed: [['hum_loop', .05]], light: { dir: 1, key: 'rgba(255,120,220,.16)' },
    init: S => { const tBi = at(S, 'biggest'), tTw = at(S, 'Twitch.'), tSu = at(S, 'Subathons'), tRe = at(S, 'record'), tGu = at(S, 'guests.'), tBg = at(S, 'bigger'), tLf = at(S, 'lift.');
      const FL = 1240, s = 1.0, KX = 1300;
      S.D.figs = [{ x: KX, y: FL, s, ...SC.KAI('stream'), pose: 'stand', facing: 1, mood: 'happy', talk: [0, 99], anim: (o, lt) => { o.lean = Math.sin(lt * 1.8) * 3; o.arms = gest(lt, [() => ({ shR: 80, elR: -40 }), () => ({ shR: 40, elR: -90, shL: 60, elL: -40 }), undefined]); if (lt > tTw && lt < tSu + 1) { o.pose = 'cheer'; o.arms = undefined; } else o.pose = 'stand'; if (lt > tBg) { o.pose = 'present'; o.arms = undefined; } } },
        { x: 2800, y: FL, s, ...SC.ADIN(), pose: 'stand', facing: -1, mood: 'happy', anim: (o, lt) => { if (!path(o, lt, [[tGu - 1.4, 2, 2800, 1650]], s)) o.pose = lt > tGu + .6 ? 'wave' : 'stand'; } }];
      S.D.live = [(c, lt) => { night(c, .15); TW.glow(c, 1650, 420, 260, '255,80,200', .2 + .06 * Math.sin(lt * 1.6)); dust(c, lt, 22, '255,200,255', 300, 2000, 200, 900); }];
      S.D.over = [(c, lt) => SC.streamUI(c, 40, 30, 600, 290, { t: lt, viewers: 1000000 * K.seg(lt, 0, tRe + 1), title: lt > tSu ? 'SUBATHON DAY 30' : 'LIVE', alpha: K.clamp(lt / .3) }),
        (c, lt) => card(c, 'No. 1 ON TWITCH', lt, { at: tBi, x: 1300, y: 110, px: 46, rot: -2, bg: GOLD, until: tRe }),
        (c, lt) => { if (lt < tRe) return; const v = Math.round(728000 * E.io(K.seg(lt, tRe, tRe + 1.4))); card(c, 'SUBS: ' + v.toLocaleString('en-US'), lt, { at: tRe, x: 1300, y: 110, px: 46, rot: 2, bg: '#e2342e', color: '#fff', until: tBg }); },
        (c, lt) => ntag(c, 'ADIN ROSS', 1520, 340, lt, tGu + .4, 34, tBg + 1.5),
        (c, lt) => card(c, 'BIGGER = MORE TO LIFT', lt, { at: tLf - .4, x: 1300, y: 110, px: 42, rot: -2, bg: '#fff', until: 99 })];
      S.D.sfx = [[.05, 'whoosh_soft', .2], [tBi, 'riser', .25], [tTw, 'crowd_cheer', .25], [tSu, 'pop', .25], [tRe, 'coins_cascade', .3], [tGu - 1.4, 'footsteps', .25], [tGu + .4, 'pop', .25], [tLf, 'chime', .3]]; } },

  // 1.3 teen_room: Speed's own room. BANNED stamp (DEC 2021); no content house, no crew: he sets up his own tripod camera and builds alone
  { plate: 'teen_room', afX: 220, cam: { z: [1.05, 1.22], x: [1300, 1400], y: [860, 880] }, bed: [['night_loop', .05], ['hum_loop', .04]], light: { dir: 1, key: 'rgba(170,200,255,.18)' },
    init: S => { const tCl = at(S, 'closest'), tOp = at(S, 'opposite'), tBa = at(S, 'banned'), tDe = at(S, 'December'), tCo = at(S, 'content'), tCr = at(S, 'crew.'), tHo = at(S, 'home'), tBu = at(S, 'built'), tAl = at(S, 'alone.');
      const FL = 1280, s = 1.05, SX = 1250;
      S.D.figs = [{ x: SX, y: FL, s, ...SC.SPEED(), pose: 'cheer', facing: 1, mood: 'happy', anim: (o, lt) => { o.lean = Math.sin(lt * 3) * 3; if (lt > tOp) { o.pose = 'stand'; o.arms = gest(lt, [() => ({ shR: 70, elR: -30 }), () => ({ shL: 70, elL: -30 })]); } if (lt > tBa) { o.mood = 'shocked'; o.pose = 'shrug'; o.arms = undefined; } if (lt > tCo) { o.mood = 'neutral'; o.pose = 'stand'; o.arms = gest(lt, [() => ({ shR: 30, elR: -20 }), () => ({ shR: 50, elR: -80 })]); }
        if (path(o, lt, [[tHo - .2, 1.6, SX, SX + 380]], s)) return; if (lt > tHo + 1.4) { o.pose = 'work'; o.mood = 'happy'; o.facing = 1; } if (lt > tAl) { o.pose = 'cheer'; o.facing = -1; } } }];
      S.D.live = [(c, lt) => { night(c, .25); TW.glow(c, 1960, 900, 260, '120,200,255', .2 + .07 * Math.sin(lt * 2.3)); MB.tripodCam(c, 2050, FL, 1.0, lt > tBu, -1); dust(c, lt, 18, '210,220,255', 300, 2000, 200, 900);
        SC.circle(c, 900, 420, 120, { n: 1, t: lt, glow: '120,200,255', alpha: K.clamp((lt - tCr) / .5) * (1 - K.seg(lt, tAl + 1.5, tAl + 2)), label: 'CREW: JUST HIM' }); }];
      S.D.over = [(c, lt) => card(c, 'THE OPPOSITE RULE', lt, { at: tOp - .2, x: 1300, y: 110, px: 44, rot: -2, bg: '#fff', until: tBa }),
        (c, lt) => { const a = K.seg(lt, tBa - .05, tBa + .12) * (1 - K.seg(lt, tCo - .45, tCo - .1)); if (a <= 0) return; const k = 1 + .7 * (1 - E.io(K.seg(lt, tBa - .05, tBa + .12))); c.save(); c.globalAlpha = a; c.translate(1300, 190); c.rotate(-.06); c.scale(k, k); c.font = '78px Anton'; const w = c.measureText('TWITCH: BANNED').width + 80; c.fillStyle = 'rgba(0,0,0,.4)'; rr(c, -w / 2 + 10, -62, w, 124, 12); c.fill(); c.fillStyle = '#d2222c'; c.strokeStyle = '#fff'; c.lineWidth = 8; rr(c, -w / 2, -72, w, 124, 12); c.fill(); c.stroke(); txt(c, 'TWITCH: BANNED', 0, -8, 78, '#fff', 'center', 'Anton'); c.restore(); },
        (c, lt) => dtag(c, 360, 330, 'DEC 2021', lt, tDe),
        (c, lt) => card(c, 'NO CONTENT HOUSE · NO CREW', lt, { at: tCo, x: 1300, y: 300, px: 38, rot: 2, bg: GOLD, until: tHo + .5 }),
        (c, lt) => card(c, 'BUILT ALONE', lt, { at: tBu, x: 1300, y: 300, px: 50, rot: -2, bg: '#e2342e', color: '#fff', until: 99 })];
      S.D.sfx = [[.05, 'whoosh_soft', .2], [tCl, 'pop', .2], [tOp, 'pop', .2], [tBa, 'stamp', .5], [tBa + .02, 'hit', .45], [tDe, 'thud', .3], [tCo, 'paper', .2], [tCr, 'pop', .2], [tHo - .2, 'footsteps', .25], [tBu, 'camera_shutter', .3], [tAl, 'chime', .3]]; } },

  // 1.4 chatshow 2023: Kai puts an arm round Speed: LITTLE BROTHER; a contract slides in and is signed: OUR OWN SHOW
  { plate: 'chatshow', cam: { z: [1.05, 1.22], x: [1360, 1460], y: [860, 880] }, bed: [['city_loop', .04], ['hum_loop', .04]], light: { dir: -1, key: 'rgba(255,220,180,.18)' },
    init: S => { const tMi = at(S, 'mind.'), tTw = at(S, 'twenty'), tLi = at(S, 'little'), tBr = at(S, 'brother'), tSi = at(S, 'signed'), tSh = at(S, 'show'), tTo = at(S, 'together.');
      const FL = 1235, s = 1.0, KX = 1420, SX = 1700;
      S.D.figs = [{ x: SX, y: FL, s, ...SC.SPEED(), pose: 'stand', facing: -1, mood: 'happy', anim: (o, lt) => { o.lean = Math.sin(lt * 2.4) * 3; o.arms = gest(lt, [() => ({ shR: 60, elR: -50 }), undefined, () => ({ shL: 70, elL: -30 })]); if (lt > tBr) o.pose = 'cheer'; if (lt > tSi) { o.pose = 'stand'; o.arms = () => ({ shR: 50, elR: -90 }); } if (lt > tTo) o.pose = 'cheer'; } },
        { x: KX, y: FL, s, ...SC.KAI(), pose: 'shrug', facing: 1, mood: 'happy', talk: [tTw, tBr + .5], anim: (o, lt) => { o.lean = Math.sin(lt * 1.5) * 2; if (lt > tMi + .3) { o.pose = 'stand'; o.arms = gest(lt, [() => ({ shR: 40, elR: -60 }), () => ({ shR: 70, elR: -30 })]); } if (lt > tLi) o.arms = () => ({ shR: 95, elR: -15 }); if (lt > tSi) o.arms = () => ({ shR: 50, elR: -90 }); if (lt > tTo) { o.pose = 'cheer'; o.arms = undefined; } } }];
      S.D.live = [(c, lt) => { night(c, .12); for (let k = 0; k < 8; k++) TW.glow(c, 1050 + k * 230, 70, 60, '255,240,200', .25 + .12 * Math.sin(lt * 1.5 + k)); TW.glow(c, 1560, 760, 380, '255,200,120', .1 + .04 * Math.sin(lt)); }];
      S.D.over = [(c, lt) => dtag(c, 360, 330, '2023', lt, tTw),
        (c, lt) => card(c, '"MY LITTLE BROTHER"', lt, { at: tLi, x: 960, y: 110, px: 50, rot: -2, bg: GOLD, until: tSi }),
        (c, lt) => { const a = E.back(K.seg(lt, tSi - .2, tSi + .2)); if (a <= 0) return; c.save(); c.translate(1500, 240); c.scale(a, a); c.rotate(.03); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(-176, -96, 360, 210); c.fillStyle = '#fbf8f0'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -180, -104, 360, 208, 8); c.fill(); c.stroke();
          txt(c, 'OUR OWN SHOW', 0, -66, 34, INK, 'center', 'Anton'); c.fillStyle = 'rgba(0,0,0,.25)'; for (let j = 0; j < 3; j++) c.fillRect(-140, -30 + j * 26, 280 - j * 50, 8); const u = K.seg(lt, tSh, tSh + .8); c.strokeStyle = '#2a4aa0'; c.lineWidth = 4; c.beginPath(); for (let k = 0; k <= 20 * u; k++) { const x = -140 + k * 6; const y = 72 + Math.sin(k * 1.3) * 8; k ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.restore(); if (lt > tTo) EK.stamp(c, 1560, 300, .7, 'SIGNED', '#2a8a3a', K.seg(lt, tTo, tTo + .3)); }];
      S.D.sfx = [[.05, 'whoosh_soft', .2], [tTw, 'stamp', .3], [tLi, 'pop', .25], [tBr, 'crowd_cheer', .2], [tSi - .2, 'paper', .3], [tSh, 'typing', .15], [tTo, 'stamp', .4], [tTo + .2, 'chime', .3]]; } },
];

// auto-frame (framing sweep): push the cam in so the main people fill >= ~40% of frame height, centred on them; cam drift kept, kit clamps to the plate
(window.SHOTS || []).forEach(D => { if (!D || !D.init || D.noAF || (D.cam && D.cam.ease)) return; const f0 = D.init; D.init = S => { f0(S);
  const F = (S.D.figs || []).filter(o => o.x > 80 && o.x < 2480 && (o.s ?? 1) > .4 && !o.bg && o.pose !== 'lie'); if (!F.length) return;
  const s = Math.max(...F.map(o => o.s ?? 1)), FL = Math.max(...F.map(o => o.y)), x0 = Math.min(...F.map(o => o.x)), x1 = Math.max(...F.map(o => o.x));
  const c = D.cam || (D.cam = {}), zc = c.z ? Math.min(c.z[0], c.z[1]) : 1, need = (D.afZ || 2.1) / s; if (zc >= need * .97) return;
  const fit = 2560 * .92 / (x1 - x0 + 200 * s), z0 = Math.max(zc, Math.min(need, Math.max(fit, need * .8))), cx = (x0 + x1) / 2 + (D.afX || 0), cy = FL - 600 / z0;
  const dx = c.x && c.x[1] < c.x[0] ? -1 : 1; c.z = [z0, z0 + .16]; c.x = [cx - 40 * dx, cx + 40 * dx]; c.y = [cy, cy - 10]; }; });
