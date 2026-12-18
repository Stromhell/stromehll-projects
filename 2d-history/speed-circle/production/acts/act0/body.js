// SC act 0 - Cold open: Kai's 30 Sep stream 'done helping', Ray leaves with a suitcase, THE METER to $3.7M + 'SPEED WAS RIGHT', the cut-short clip, title card.
// Plates: creator_room, living_room, party_lawn, stage_blue.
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

// ring whose icons are hidden where they would cover a body/card: boxes [[x0,y0,x1,y1]] (world px)
const ringC = (c, x, y, r, o, boxes) => { c.save(); c.beginPath(); for (const [a, b, d, e] of boxes) c.rect(a, b, d - a, e - b); c.clip(); SC.circle(c, x, y, r, Object.assign({}, o, { n: 0, label: undefined })); c.restore(); c.save(); c.beginPath(); c.rect(-4000, -4000, 12000, 12000); for (const [a, b, d, e] of boxes) c.rect(a, b, d - a, e - b); c.clip('evenodd'); SC.circle(c, x, y, r, Object.assign({}, o, { label: undefined })); c.restore(); if (o.label) { c.save(); c.font = '30px Anton'; c.fillStyle = '#fff6d8'; c.textAlign = 'center'; c.fillText(o.label, x, y + r + 70); c.restore(); } };
const fbox = (x, fl, s, pad = 30) => [x - 75 * s - pad, fl - 410 * s - pad, x + 75 * s + pad, fl + 20];
window.SHOTS = [
  // 0.0 creator_room, 30 SEP: Kai is live and throws his arms up at frame 0 (action beat); stream overlay; 'DONE HELPING'; arm out, pulled back; thumb to chest: ME FIRST
  { plate: 'creator_room', cam: { z: [1.18, 1.36], x: [1330, 1420], y: [820, 840] }, bed: [['hum_loop', .06]], light: { dir: 1, key: 'rgba(255,120,220,.16)' }, inSfx: false,
    init: S => { const tTh = at(S, 'thirtieth'), tKa = at(S, 'Kai'), tLi = at(S, 'live'), tNo = at(S, 'nobody'), tDo = at(S, 'done'), tEx = at(S, 'extending'), tAr = at(S, 'arm.'), tPu = at(S, 'putting'), tFi = at(S, 'first.');
      const FL = 1250, KX = 1320, s = 1.6;
      S.D.figs = [{ x: KX, y: FL, s, ...SC.KAI('stream'), pose: 'cheer', facing: 1, mood: 'happy', talk: [tLi, 99], anim: (o, lt) => {
        o.lean = Math.sin(lt * 1.5) * 2;
        if (lt > .9) { o.pose = 'stand'; o.arms = gest(lt, [() => ({ shR: 50, elR: -60 }), () => ({ shR: 30, elR: -20, shL: 40, elL: -50 }), () => ({ shR: 70, elR: -90 })]); }
        if (lt > tNo - .3) { o.mood = 'neutral'; o.pose = 'shrug'; o.arms = undefined; }
        if (lt > tDo) { o.pose = 'stand'; o.mood = 'angry'; o.arms = () => ({ shR: 60, elR: -40, shL: 20, elL: -10 }); }
        if (lt > tEx - .2) o.arms = () => ({ shR: 92, elR: -2 });
        if (lt > tAr) { o.arms = () => ({ shR: 20, elR: -110 }); o.lean = -3; }
        if (lt > tPu) { o.mood = 'neutral'; o.arms = () => ({ shR: 45, elR: -130, shL: 25, elL: -30 }); o.lean = -2 + Math.sin(lt * 2) * 1.5; } } }];
      S.D.live = [(c, lt) => { night(c, .25); TW.glow(c, 700, 300, 380, '255,80,200', .22 + .06 * Math.sin(lt * 1.7)); TW.glow(c, 2400, 600, 300, '120,200,255', .18 + .05 * Math.sin(lt * 1.3 + 1));
        TW.glow(c, 2170, 330, 30, '255,40,40', .5 + .4 * Math.sin(lt * 5)); dust(c, lt, 26, '255,200,255', 300, 2100, 200, 900); }];
      S.D.over = [(c, lt) => { const a = K.clamp(lt / .25); SC.streamUI(c, 40, 30, 640, 300, { t: lt, viewers: 640000, title: lt > tDo ? 'DONE HELPING' : 'JUST CHATTING', alpha: a }); },
        (c, lt) => dtag(c, 360, 380, '30 SEP 2026', lt, tTh),
        (c, lt) => ntag(c, 'KAI CENAT', 1060, 230, lt, tKa, 40, tDo),
        (c, lt) => card(c, 'DONE HELPING', lt, { at: tDo, x: 1400, y: 120, px: 50, rot: -2, bg: '#e2342e', color: '#fff', until: tPu - .1 }),
        (c, lt) => card(c, 'ME FIRST', lt, { at: tFi - .2, x: 1420, y: 120, px: 52, rot: 2, bg: GOLD, until: 99 })];
      S.D.sfx = [[.02, 'crowd_cheer', .3], [.05, 'pop', .3], [.1, 'whoosh', .3], [tTh, 'stamp', .3], [tKa, 'pop', .25], [tLi, 'chime', .2], [tNo, 'tension', .25], [tDo, 'hit', .4], [tEx, 'whoosh_soft', .25], [tAr, 'thud', .3], [tPu, 'drum', .3], [tFi - .2, 'stamp', .35]]; } },

  // 0.1 living_room at night: Ray on the phone ('I'M LEAVING TOO'), house key on its hook, then he walks out right pulling a suitcase
  { plate: 'living_room', cam: { z: [1.05, 1.22], x: [1240, 1400], y: [800, 820] }, bed: [['night_loop', .05], ['hum_loop', .04]], light: { dir: 1, key: 'rgba(200,220,255,.16)' },
    init: S => { const tFe = at(S, 'few'), tRa = at(S, 'Ray'), tTa = at(S, 'Taiwan'), tPl = at(S, 'place'), tAn = at(S, 'announced'), tLe = at(S, 'leaving'), tTo = at(S, 'too.');
      const FL = 1290, s = 1.15, RX = 1050, wStart = tLe - .3, wDur = Math.max(2.4, S.end - S.start - wStart);
      const sx = o => o.x - 125 * (o.facing || 1), held = { lt: 0, x: RX };
      S.D.figs = [{ x: RX, y: FL, s, ...SC.RAY(), pose: 'stand', facing: 1, mood: 'neutral', anim: (o, lt) => {
        o.arms = gest(lt, [() => ({ shR: 30, elR: -125 }), () => ({ shR: 36, elR: -120, shL: 15, elL: -20 })]); o.lean = Math.sin(lt * 1.4) * 1.5;
        if (lt > tTa) o.mood = 'sad'; if (lt > tAn) { o.mood = 'worried'; o.arms = () => ({ shR: 30, elR: -125, shL: -10, elL: -10 }); }
        if (path(o, lt, [[wStart, wDur, RX, RX + 1900]], s)) o.arms = () => ({ shL: -25, elL: -5, shR: 10, elR: -10 }); held.x = o.x; held.f = o.facing; } }];
      S.D.live = [(c, lt) => { night(c, .35); TW.glow(c, 1950, 350, 260, '200,220,255', .2 + .04 * Math.sin(lt)); TW.glow(c, 1450, 720, 200, '120,180,255', .14 + .06 * Math.sin(lt * 3.1));
        SC.houseKey(c, 640, 560, 1.0, lt); dust(c, lt, 18, '220,220,255', 300, 2000, 250, 800); }];
      S.D.front = [(c, lt) => { const hx = held.x - 120 * (held.f || 1), dx = lt > wStart ? 1 : 0; SC.suitcase(c, hx, 1290, .72, { t: lt * (1 + 3 * dx), handle: K.clamp((lt - (tAn - .4)) / .5), sticker: 'TAIPEI' }); }];
      S.D.over = [(c, lt) => ntag(c, 'RAY', 940, 420, lt, tRa, 40, tLe),
        (c, lt) => card(c, 'A FEW HOURS LATER', lt, { at: Math.max(.05, tFe - .1), x: 960, y: 110, px: 40, rot: -2, bg: '#fff', until: tRa + 1 }),
        (c, lt) => card(c, 'FROM TAIWAN · FREE PLACE TO LIVE', lt, { at: tTa, x: 960, y: 110, px: 38, rot: 2, bg: GOLD, until: tAn }),
        (c, lt) => { if (lt > tAn - .2) SC.phone(c, 1500, 330, 1.25, { mode: 'chat', name: 'RAY', t: lt - tAn + .2, lines: [["i'm moving out", true], ['leaving too', true]] }); }];
      S.D.sfx = [[.05, 'whoosh_soft', .2], [tRa, 'pop', .25], [tTa, 'pop', .2], [tPl, 'chime', .2], [tAn - .2, 'typing', .3], [tAn + .4, 'pop', .2], [tLe - .3, 'scrape', .25], [tLe, 'footsteps', .3], [tTo, 'door_slam', .25]]; } },

  // 0.2 party_lawn (Clover house): Kai with four friends in the glowing circle; THE METER rolls to $3.7M (KAI'S OWN COUNT); comments flood: SPEED WAS RIGHT; Speed + cameraman walk in alone
  { plate: 'party_lawn', cam: { z: [1.0, 1.16], x: [1240, 1340], y: [800, 820] }, bed: [['crowd_loop', .05], ['night_loop', .03]], light: { dir: -1, key: 'rgba(255,220,160,.18)' },
    init: S => { const tCo = at(S, 'count'), tTh = at(S, 'three'), tMo = at(S, 'money'), tFr = at(S, 'friends.'), tIn = at(S, 'internet'), tVe = at(S, 'verdict'), tSp = at(S, 'Speed.'), tIs = at(S, 'IShowSpeed'), tCr = at(S, 'crew');
      const FL = 1250, s = .95, KX = 900, FX = [380, 560, 1240, 1420];
      const fr = FX.map((x, i) => ({ x, y: FL, s, ...SC.FRIEND(i, { clover: true }), pose: 'stand', facing: x < KX ? 1 : -1, mood: 'happy', anim: (o, lt) => { o.lean = Math.sin(lt * 1.3 + i) * 2; o.arms = gest(lt + i * .7, [undefined, () => ({ shR: 60, elR: -50 }), () => ({ shL: 50, elL: -60 })]); if (lt > tSp) o.mood = 'neutral'; } }));
      S.D.figs = [...fr, { x: KX, y: FL, s, ...SC.KAI(), pose: 'present', facing: 1, mood: 'happy', anim: (o, lt) => { o.lean = Math.sin(lt * 1.2) * 2; if (lt > tMo) o.pose = 'cheer'; if (lt > tIn) { o.pose = 'stand'; o.mood = 'worried'; o.arms = gest(lt, [() => ({ shR: 20, elR: -20 }), () => ({ shR: 40, elR: -100 })]); } if (lt > tSp) { o.mood = 'sad'; o.facing = 1; } } },
        { x: 2900, y: FL, s, ...SC.CAMERAMAN(), pose: 'stand', facing: -1, mood: 'neutral', anim: (o, lt) => { if (!path(o, lt, [[tSp - 1.2, 2.2, 2900, 2300]], s)) o.arms = () => ({ shR: 70, elR: -40 }); } },
        { x: 2700, y: FL, s, ...SC.SPEED(), pose: 'stand', facing: -1, mood: 'happy', anim: (o, lt) => { if (!path(o, lt, [[tSp - 1.4, 2.2, 2750, 2000]], s)) { o.pose = lt > tCr ? 'shrug' : 'wave'; } } }];
      S.D.live = [(c, lt) => { night(c, .2); SC.circle(c, KX, 1040, 240, { n: 8, t: lt, alpha: K.clamp(lt / .5), dim: K.seg(lt, tIn, tSp + 1) * .7 }); SC.cloverSign(c, 1800, FL + 20, .7, lt); dust(c, lt, 26, '255,230,180', 0, 2560, 200, 900); }];
      S.D.over = [(c, lt) => SC.meter(c, lt, 3700000 * E.io(K.seg(lt, tTh - .2, tFr)), { alpha: K.clamp((lt - tCo + .3) / .4) }),
        (c, lt) => claimAt(c, 1690, 190, .9, "KAI'S OWN COUNT", lt, tCo + .2),
        (c, lt) => { if (lt > tVe - .2) SC.comments(c, 40, 40, 500, [{ user: 'mo_tv', text: 'SPEED WAS RIGHT', likes: '41K' }, { user: 'jess', text: 'keep your circle small', likes: '12K' }, { user: 'deeno', text: 'speed called it', likes: '9.8K' }, { user: 'k.t', text: 'speed never needed a crew', likes: '7.1K' }], lt - tVe + .2, { gap: .55 }); },
        (c, lt) => ntag(c, 'IShowSpeed', 1460, 330, lt, tIs, 38),
        (c, lt) => card(c, 'NO CREW', lt, { at: tCr, x: 1460, y: 420, px: 40, rot: -3, bg: '#fff', until: 99 })];
      S.D.sfx = [[.05, 'whoosh_soft', .2], [tCo, 'pop', .25], [tTh, 'coins_cascade', .35], [tMo, 'coins', .3], [tFr, 'chime', .3], [tIn, 'pop', .2], [tVe, 'typing', .3], [tVe + .55, 'pop', .2], [tVe + 1.1, 'pop', .2], [tSp - 1.3, 'footsteps', .3], [tSp, 'hit', .4], [tIs, 'pop', .25], [tCr, 'stamp', .3]]; } },

  // 0.3 stage_blue: Kai's big circle vs Speed's tiny circle; on the big screen the viral clip plays and is snipped short (CLIP CUT SHORT); title card THE $3.7 MILLION CIRCLE
  { plate: 'stage_blue', noAF: 1, cam: { z: [1.0, 1.15], x: [1280, 1360], y: [700, 720] }, bed: [['crowd_loop', .05], ['hum_loop', .04]], light: { dir: 1, key: 'rgba(150,200,255,.2)' },
    init: S => { const tCl = at(S, 'clip'), tHe = at(S, 'hero'), tCu = at(S, 'cut'), tSh = at(S, 'short.'), tRe = at(S, 'real'), tSt = at(S, 'stranger'), tCo = at(S, 'comments.'), tTi = at(S, 'This');
      const FL = 885, s = .82, KX = 820, SX = 1800;
      S.D.figs = [{ x: KX, y: FL, s, ...SC.KAI(), pose: 'stand', facing: 1, mood: 'neutral', anim: (o, lt) => { o.lean = Math.sin(lt * 1.2) * 2; o.arms = gest(lt, [() => ({ shR: 40, elR: -60 }), () => ({ shL: 50, elL: -40 }), undefined]); if (lt > tRe) { o.pose = 'think'; o.arms = undefined; } } },
        { x: SX - 140, y: FL, s, ...SC.CAMERAMAN(), pose: 'stand', facing: 1, mood: 'neutral', arms: () => ({ shR: 70, elR: -40 }) },
        { x: SX, y: FL, s, ...SC.SPEED(), pose: 'cheer', facing: -1, mood: 'happy', anim: (o, lt) => { o.lean = Math.sin(lt * 3) * 3; if (lt > tCu) { o.pose = 'shrug'; o.mood = 'shocked'; } if (lt > tSt) { o.pose = 'stand'; o.mood = 'neutral'; o.arms = gest(lt, [() => ({ shR: 60, elR: -50 }), undefined]); } } }];
      const scr = (c, lt) => { const a = K.clamp((lt - tCl + .3) / .4); if (a <= 0) return; const cut = K.seg(lt, tCu, tSh + .3);
        c.save(); c.globalAlpha = a; c.beginPath(); c.rect(1220, 160, 780 * (1 - .45 * cut), 560); c.clip(); SC.streamUI(c, 1220, 160, 780, 560, { t: lt - tCl, viewers: 2100000, title: 'VIRAL CLIP' });
        txt(c, '"KEEP YOUR', 1520, 300, 58, '#fff', 'center', 'Anton'); txt(c, 'CIRCLE SMALL"', 1520, 370, 58, GOLD, 'center', 'Anton'); c.restore();
        if (cut > 0) { const x = 1220 + 780 * (1 - .45 * cut); c.save(); c.strokeStyle = '#ff3a3a'; c.lineWidth = 8; c.setLineDash([24, 16]); c.beginPath(); c.moveTo(x, 140); c.lineTo(x, 740); c.stroke(); c.restore(); } };
      const wall = (c, lt) => { const a = K.clamp(lt / .5); c.save(); c.globalAlpha = a * .9; txt(c, '30 SEP', 880, 250, 110, 'rgba(255,255,255,.16)', 'center', 'Anton');
        for (let k = 0; k < 7; k++) { const px = 620 + k * 82, py = 380 + 16 * Math.sin(lt * 1.2 + k); c.fillStyle = 'rgba(255,255,255,.1)'; rr(c, px - 34, py - 34, 68, 68, 10); c.fill(); } c.restore(); };
      S.D.live = [(c, lt) => { wall(c, lt); scr(c, lt); TW.glow(c, 1280, 300, 700, '80,140,255', .12 + .05 * Math.sin(lt * 1.1));
        ringC(c, KX, FL - 170, 330, { n: 10, t: lt, alpha: K.clamp(lt / .5), label: "KAI'S CIRCLE" }, [fbox(KX, FL, s, 60)]);
        ringC(c, SX - 70, FL - 160, 270, { n: 3, t: lt, glow: '120,200,255', alpha: K.clamp(lt / .5), label: "SPEED'S CIRCLE" }, [fbox(SX - 140, FL, s, 50), fbox(SX, FL, s, 50), [1220, 150, 1700, 450]]);
        for (let k = 0; k < 10; k++) TW.glow(c, 300 + k * 220, 1150 + 30 * Math.sin(k), 40, '255,255,255', .2 + .15 * Math.sin(lt * 2 + k)); }];
      S.D.over = [(c, lt) => claimAt(c, 1600, 150, 1, 'CLIP CUT SHORT', lt, tCu, tTi),
        (c, lt) => card(c, 'THE REAL STORY', lt, { at: tRe, x: 360, y: 110, px: 42, rot: -2, bg: GOLD, until: tTi }),
        (c, lt) => { const a = K.seg(lt, tTi - .25, tTi + .25); if (a <= 0) return; c.fillStyle = `rgba(4,6,16,${.86 * a})`; c.fillRect(0, 0, SW, SH);
          SC.circle(c, 960, 500, 330, { n: 12, t: lt, alpha: a }); const p = E.back(K.seg(lt, tTi, tTi + .45)); c.save(); c.translate(960, 470); c.scale(p, p);
          txt(c, 'THE $3.7 MILLION', 6, -54, 104, 'rgba(0,0,0,.6)', 'center', 'Anton'); txt(c, 'THE $3.7 MILLION', 0, -60, 104, GOLD, 'center', 'Anton');
          txt(c, 'CIRCLE', 6, 76, 140, 'rgba(0,0,0,.6)', 'center', 'Anton'); txt(c, 'CIRCLE', 0, 70, 140, '#fff', 'center', 'Anton'); c.restore(); }];
      S.D.sfx = [[.05, 'whoosh_soft', .2], [tCl, 'pop', .25], [tHe, 'crowd_cheer', .25], [tCu, 'paper_tear', .4], [tSh, 'scrape', .3], [tRe, 'tension', .25], [tCo, 'typing', .2], [tTi - .3, 'riser', .3], [tTi, 'hit', .45], [tTi + .1, 'swell', .3]]; } },
];

// auto-frame (framing sweep): push the cam in so the main people fill >= ~40% of frame height, centred on them; cam drift kept, kit clamps to the plate
(window.SHOTS || []).forEach(D => { if (!D || !D.init || D.noAF || (D.cam && D.cam.ease)) return; const f0 = D.init; D.init = S => { f0(S);
  const F = (S.D.figs || []).filter(o => o.x > 80 && o.x < 2480 && (o.s ?? 1) > .4 && !o.bg && o.pose !== 'lie'); if (!F.length) return;
  const s = Math.max(...F.map(o => o.s ?? 1)), FL = Math.max(...F.map(o => o.y)), x0 = Math.min(...F.map(o => o.x)), x1 = Math.max(...F.map(o => o.x));
  const c = D.cam || (D.cam = {}), zc = c.z ? Math.min(c.z[0], c.z[1]) : 1, need = (D.afZ || 2.1) / s; if (zc >= need * .97) return;
  const fit = 2560 * .92 / (x1 - x0 + 200 * s), z0 = Math.max(zc, Math.min(need, Math.max(fit, need * .8))), cx = (x0 + x1) / 2 + (D.afX || 0), cy = FL - 600 / z0;
  const dx = c.x && c.x[1] < c.x[0] ? -1 : 1; c.z = [z0, z0 + .16]; c.x = [cx - 40 * dx, cx + 40 * dx]; c.y = [cy, cy - 10]; }; });
