// SC act 3 - The Clover House: MAR 2025 house for the Clover Boys (Ray among them); THE METER itemises HOUSE/SECURITY/TRIPS/CHANCES to $3.7M (KAI'S OWN COUNT)
// with internet praise; the catch: AMP before the money vs Clover Boys through one person; Kai worn down by Streamer University criticism; Speed phones Kai about Jamal.
// Plates: party_lawn, living_room, creator_room, podcast (+ teen_room as the left half of the phone-call split).
for (const n of ['party_lawn', 'living_room', 'creator_room', 'podcast', 'teen_room']) K.load(n, PL + n + '.jpg');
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
const splitPlate = (c, name, xs, lt, off = 0) => { const img = K.imgs[name]; if (!img) return; c.save(); c.beginPath(); c.rect(-2000, -200, xs + 2000, 2000); c.clip(); c.drawImage(img, off, 0, 2560, 1440); c.restore();
  c.save(); c.fillStyle = INK; c.fillRect(xs - 7, -200, 14, 2000); c.fillStyle = `rgba(255,220,120,${.6 + .2 * Math.sin(lt * 2)})`; c.fillRect(xs - 2, -200, 4, 2000); c.restore(); };
const unscale = cc => { const m = cc.getTransform(); cc.setTransform(Math.hypot(m.a, m.b), 0, 0, Math.hypot(m.c, m.d), m.e, m.f); };
const PHONE = (s = 1, col = '#9ad8ff') => ({ near: cc => { cc.save(); unscale(cc); cc.scale(s, s); cc.fillStyle = '#1a1a22'; cc.strokeStyle = INK; cc.lineWidth = 3; rr(cc, -16, -32, 32, 58, 6); cc.fill(); cc.stroke(); cc.fillStyle = col; cc.fillRect(-12, -27, 24, 44); cc.restore(); } });
// falling bill sheets (world), from t0
const bills = (c, lt, t0, x0, w, n = 14) => { if (lt < t0) return; for (let k = 0; k < n; k++) { const tt = lt - t0 - k * .7; if (tt < 0) continue; const y = 200 + ((tt * 140) % 1100), x = x0 + (k * 397) % w + Math.sin(tt * .8 + k) * 30; c.save(); c.translate(x, y); c.rotate(Math.sin(tt * .9 + k) * .35); c.fillStyle = '#fbf8f0'; c.strokeStyle = INK; c.lineWidth = 3; rr(c, -34, -44, 68, 88, 4); c.fill(); c.stroke(); c.fillStyle = '#c8262e'; c.fillRect(-24, -32, 48, 10); c.fillStyle = '#999'; for (let j = 0; j < 4; j++) c.fillRect(-24, -12 + j * 12, 40 - j * 6, 4); c.restore(); } };
// signal waves between two screen points
const waves = (c, x0, y0, x1, y1, lt, a) => { if (a <= 0) return; c.save(); c.globalAlpha = a; for (let k = 0; k < 5; k++) { const f = ((lt * .8 + k / 5) % 1), x = x0 + (x1 - x0) * f, y = y0 + (y1 - y0) * f - Math.sin(f * Math.PI) * 60; c.strokeStyle = `rgba(120,220,255,${1 - Math.abs(f - .5) * 1.6})`; c.lineWidth = 5; c.beginPath(); c.arc(x, y, 18, -.9, .9); c.stroke(); c.beginPath(); c.arc(x, y, 30, -.9, .9); c.stroke(); } c.restore(); };

window.SHOTS = [
  // 3.0 the Clover house lawn, MAR 2025: Kai in the middle, the Clover Boys walk in from both sides; Ray last; the circle grows
  { plate: 'party_lawn', cam: { z: [1.05, 1.2], x: [1250, 1320], y: [820, 840] }, bed: [['night_loop', .04], ['crowd_loop', .03]],
    init: S => { const tMa = at(S, 'March'), tHo = at(S, 'house'), tFr = at(S, 'friends.'), tCl = at(S, 'Clover'), tCo = at(S, 'college,'), tSt = at(S, 'streams,'), tPo = at(S, 'points'), tRa = at(S, 'Ray'), tOn = at(S, 'one');
      const FL = 1240, S1 = 1.22, F = (k, x, x0, t0) => ({ x: x0, y: FL, s: S1, ...SC.FRIEND(k, { clover: true }), pose: 'stand', facing: Math.sign(x - x0), mood: 'happy', walk: { x0, x1: x, t0, dur: 1.6 }, anim: (o, lt) => { if (lt > t0 + 1.6) { o.facing = x < 1270 ? 1 : -1; gest(o, lt, k * .7, ['stand', 'wave', 'cheer', 'stand']); } } });
      S.D.figs = [F(0, 620, -300, tCo - .4), F(2, 880, -300, tSt - .4), F(1, 1660, 2900, tCo), F(4, 1920, 2900, tPo - .4),
        { x: 2900, y: FL, s: S1 * .97, ...SC.RAY({ pack: false }), look: Object.assign({}, SC.RAY({ pack: false }).look, { sc: Object.assign({}, SC.RAY({ pack: false }).look.sc, { clover: true }) }), pose: 'stand', facing: -1, mood: 'happy', walk: { x0: 2900, x1: 2180, t0: tRa - 1.2, dur: 1.5 }, anim: (o, lt) => { if (lt > tRa + .3) { o.facing = -1; o.pose = lt < tRa + 2 ? 'wave' : 'cheer'; } } },
        { x: 1270, y: FL, s: S1 * 1.04, ...SC.KAI(), pose: 'stand', facing: 1, mood: 'happy', talk: [tHo - .4, tFr + .4], anim: (o, lt) => { gest(o, lt, 0, ['present', 'stand', 'wave', 'cheer']); if (lt > tHo && lt < tHo + 1.5) o.pose = 'present'; } }];
      S.D.live = [(c, lt) => { c.save(); c.globalAlpha = fadeIn(lt); for (let k = 0; k < 18; k++) TW.glow(c, 300 + k * 115, 380 + Math.sin(k * .7) * 30, 30, '255,220,140', .3 + .2 * Math.sin(lt * 1.8 + k)); c.restore();
          if (lt > tHo - .2) { c.save(); c.globalAlpha = K.seg(lt, tHo - .2, tHo + .3); SC.cloverSign(c, 2260, 1200, .85, lt); c.restore(); } dust(c, lt, 20, '255,230,170', 200, 2200, 200, 700); }];
      S.D.over = [(c, lt) => dtag(c, 300, 300, 'MAR 2025', lt, tMa),
        (c, lt) => card(c, 'A HOUSE FOR HIS FRIENDS', lt, { at: tHo, x: 960, y: 100, px: 46, rot: -2, bg: GOLD, until: tCl - .1 }),
        (c, lt) => card(c, 'THE CLOVER BOYS', lt, { at: tCl, x: 960, y: 100, px: 50, rot: 2, bg: '#2fa04a', color: '#fff', until: tCo - .1 }),
        (c, lt) => { const s = ['COLLEGE', ' · STREAMS', ' · LIFE'].filter((p, i) => lt > [tCo, tSt, tPo][i] - .1).join(''); if (s) card(c, s, lt, { at: tCo - .1, x: 960, y: 100, px: 46, rot: -2, bg: '#fff', until: tRa - .1 }); },
        (c, lt) => ntag(c, 'RAY', 1580, 330, lt, tRa + .3, 36),
        (c, lt) => { const a = K.seg(lt, tCl - .3, tCl + .2); if (a <= 0) return; const n = 4 + Math.round(6 * K.seg(lt, tCo, tRa + .5)); SC.circle(c, 1700, 200, 110, { n, t: lt, label: "KAI'S CIRCLE", alpha: a }); }];
      S.D.sfx = [[tMa, 'stamp', .3], [tHo, 'pop', .25], [tHo, 'creak', .15], [tCl, 'chime', .3], [tCo - .4, 'footsteps', .2], [tCo, 'pop', .2], [tSt, 'pop', .2], [tPo, 'pop', .2], [tRa - 1.2, 'footsteps', .2], [tRa + .3, 'crowd_cheer', .2], [tOn, 'swell', .2]]; } },

  // 3.1 living room: bills rain down; THE METER itemises and rolls to $3,700,000 (KAI'S OWN COUNT); the internet cheers and turns on Speed
  { plate: 'living_room', cam: { z: [1.15, 1.3], x: [1460, 1540], y: [880, 870] }, bed: [['hum_loop', .05]],
    init: S => { const tBi = at(S, 'bills'), tHo = at(S, 'house.'), tSe = at(S, 'security.'), tTr = at(S, 'trips.'), tCh = at(S, 'chances.'), tCo = at(S, 'count,'), tTh = at(S, 'three'), tMi = at(S, 'million'), tBa = at(S, 'bank'), tWh = at(S, 'while,'), tIn = at(S, 'internet'), tAt = at(S, 'attack'), tSp = at(S, 'Speed'), tSa = at(S, 'same.');
      const FL = 1330, S1 = 1.4, items = [['HOUSE', tHo], ['SECURITY', tSe], ['TRIPS', tTr], ['CHANCES', tCh]];
      const CB = (k, x0, x1, t0, list) => ({ x: x0, y: FL, s: S1, ...SC.FRIEND(k, { clover: true }), pose: 'stand', facing: Math.sign(x1 - x0) || 1, mood: 'happy', walk: { x0, x1, t0, dur: Math.abs(x1 - x0) / 260 }, anim: (o, lt) => { if (lt > t0 + Math.abs(x1 - x0) / 260) { o.facing = x1 < 1600 ? 1 : -1; gest(o, lt, k * .9, list); } } });
      const REACT = [[tHo, 'present'], [tSe, 'point'], [tTr, 'shrug'], [tCh, 'present']];
      S.D.figs = [CB(0, 860, 860, 0, ['stand', 'cheer', 'wave']), CB(2, 1120, 1120, 0, ['wave', 'stand', 'present']), CB(1, 2700, 2160, tSe - .8, ['stand', 'cheer', 'shrug']), CB(4, -300, 1360, tTr + .4, ['wave', 'stand']),
        { x: 1600, y: FL, s: S1, ...SC.KAI(), pose: 'stand', facing: -1, mood: 'neutral', anim: (o, lt) => { gest(o, lt, 0, ['stand', 'shrug', 'think']); if (lt > tBi) o.mood = 'worried'; for (const [t0, p] of REACT) if (lt > t0 && lt < t0 + 1.1) { o.pose = p; o.mood = 'shocked'; } if (lt > tTh && lt < tWh) { o.mood = 'shocked'; o.pose = 'shrug'; } if (lt > tWh) { o.mood = 'happy'; gest(o, lt, 0, ['cheer', 'wave', 'stand']); } if (lt > tAt) { o.mood = 'worried'; o.pose = 'think'; } } }];
      S.D.live = [(c, lt) => { c.save(); c.globalAlpha = fadeIn(lt); for (let k = 0; k < 26; k++) TW.glow(c, 40 + k * 96, 545 + (k % 2) * 6, 26, '255,170,80', .35 + .25 * Math.sin(lt * 2 + k)); TW.glow(c, 2150, 720, 260, '255,240,200', .18); c.restore(); }];
      S.D.front = [(c, lt) => bills(c, lt, tBi, 700, 1800, lt > tWh + .6 ? 0 : 7)];
      S.D.over = [(c, lt) => card(c, 'THE BILLS', lt, { at: tBi, x: 520, y: 110, px: 48, rot: -2, bg: '#fff', until: tCo - .1 }),
        (c, lt) => { const its = items.map(([l, t0]) => ({ label: l, u: K.seg(lt, t0 - .1, t0 + .5) })); const v = 3600000 * E.io(K.seg(lt, tHo, tCh + .4)) + 100000 * K.seg(lt, tTh, tMi); SC.meter(c, lt, v, { items: its, alpha: K.seg(lt, tBi - .3, tBi) }); },
        (c, lt) => { if (lt > tCo) EK.claim(c, 1690, 380, 1, "KAI'S OWN COUNT", K.seg(lt, tCo, tCo + .4)); },
        (c, lt) => card(c, '$3.6M - $3.7M · ONE BANK ACCOUNT', lt, { at: tBa - .2, x: 620, y: 110, px: 38, rot: 2, bg: GOLD, until: tWh }),
        (c, lt) => { if (lt > tIn - .2) SC.comments(c, 40, 40, 500, [{ user: 'ny_ty', text: 'KAI IS THE GOAT', likes: '88K' }, { user: 'dee', text: 'real friend energy', likes: '31K' }, { user: 'mars', text: 'speed could never', likes: '40K' }, { user: 'jojo', text: 'why won\'t speed do this??', likes: '22K' }], lt - tIn + .2, { gap: Math.max(.4, (tSa - tIn) / 4.5) }); },
        (c, lt) => card(c, 'USED AGAINST SPEED', lt, { at: tAt, x: 1560, y: 500, px: 40, rot: -2, bg: '#e2342e', color: '#fff', until: 99 })];
      S.D.sfx = [[tBi, 'paper', .3], ...items.map(([, t]) => [t, 'coins', .3]), [tCo, 'stamp', .3], [tTh, 'coins_cascade', .35], [tBa, 'hit', .3], [tIn, 'crowd_cheer', .25], [tIn + .5, 'pop', .15], [tIn + 1.2, 'pop', .15], [tAt, 'thud', .3], [tSa, 'pop', .2]]; } },

  // 3.2 creator room: THE CATCH: AMP's ring (before the money) vs the Clover ring (after it); red lines from every Clover icon run into one person: Kai
  { plate: 'creator_room', cam: { z: [1.12, 1.28], x: [1260, 1320], y: [860, 870] }, bed: [['hum_loop', .05], ['tension', .04]],
    init: S => { const tCa = at(S, 'catch.'), tA = at(S, 'A'), tBe = at(S, 'before'), tCl = at(S, 'Clover'), tAf = at(S, 'after'), tHo = at(S, 'house,'), tCh = at(S, 'chances'), tAu = at(S, 'audience'), tRa = at(S, 'ran'), tPe = at(S, 'person.'), tKa = at(S, 'Kai.');
      const FL = 1250, S1 = 1.4, KX = 930, KY = 770;
      S.D.figs = [{ x: 1290, y: FL, s: S1, ...SC.KAI(), pose: 'stand', facing: 1, mood: 'neutral', anim: (o, lt) => { gest(o, lt, 0, ['think', 'stand', 'shrug']); if (lt > tRa) { o.mood = 'worried'; o.pose = 'stand'; o.lean = Math.sin(lt * 3) * 2; } if (lt > tKa) o.pose = 'shrug'; } }];
      S.D.live = [(c, lt) => { c.save(); c.globalAlpha = fadeIn(lt); for (const [x, y, col] of [[960, 440, '255,80,200'], [1800, 600, '120,180,255']]) TW.glow(c, x, y, 260, col, .16 + .08 * Math.sin(lt * 1.6 + x)); c.restore(); dust(c, lt, 18, '220,200,255', 200, 2100, 250, 800);
          if (lt > tRa) { const a = K.seg(lt, tRa, tRa + .5); TW.glow(c, 1290, 900, 420, '255,60,60', .25 * a * (.7 + .3 * Math.sin(lt * 5))); } }];
      S.D.over = [(c, lt) => card(c, 'THE CATCH', lt, { at: tCa, x: 960, y: 90, px: 50, rot: -2, bg: '#e2342e', color: '#fff', until: 99 }),
        (c, lt) => { const a = K.seg(lt, tA - .2, tA + .3); if (a > 0) SC.circle(c, 400, 500, 230, { n: 6, t: lt * .3, label: 'AMP: FRIENDS FIRST', alpha: a }); },
        (c, lt) => { const a = K.seg(lt, tCl - .2, tCl + .3); if (a <= 0) return; const cx = 1520, cy = 500, r = 230, n = 9; SC.circle(c, cx, cy, r, { n, t: lt * .3, glow: '90,220,120', label: 'CLOVER BOYS: MONEY FIRST', alpha: a });
          const u = K.seg(lt, tRa - .2, tPe); if (u > 0) { c.save(); c.strokeStyle = 'rgba(255,60,60,.85)'; c.lineWidth = 5; c.setLineDash([14, 8]); c.lineDashOffset = -lt * 40; for (let k = 0; k < n; k++) { const an = k / n * Math.PI * 2 + lt * .03, x = cx + Math.cos(an) * r, y = cy + Math.sin(an) * r; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (KX - x) * u, y + (KY - y) * u); c.stroke(); } c.restore(); } },
        (c, lt) => { const s = ['HOUSE', ' · CHANCES', ' · AUDIENCE'].filter((p, i) => lt > [tHo, tCh, tAu][i] - .1).join(''); if (s) card(c, s, lt, { at: tHo - .1, x: 960, y: 190, px: 36, rot: 1, bg: '#fff', until: tKa - .1 }); },
        (c, lt) => ntag(c, 'ONE PERSON: KAI', 960, 190, lt, tKa - .1, 38)];
      S.D.sfx = [[tCa, 'hit', .35], [tA, 'chime', .25], [tBe, 'pop', .2], [tCl, 'chime', .25], [tAf, 'pop', .2], [tHo, 'pop', .2], [tCh, 'pop', .2], [tAu, 'pop', .2], [tRa, 'riser', .3], [tKa, 'heartbeat', .4], [tKa + .1, 'drum', .3]]; } },

  // 3.3 podcast room: Streamer University; Kai says he'll never do it again; attacks scroll in; it all comes out of his own pocket
  { plate: 'podcast', cam: { z: [1.12, 1.28], x: [1200, 1140], y: [860, 870] }, bed: [['hum_loop', .05], ['tension', .03]],
    init: S => { const tWe = at(S, 'wearing'), tSt = at(S, 'Streamer'), tNe = at(S, 'never'), tWh = at(S, 'whatever'), tAt = at(S, 'attacked'), tPo = at(S, 'pocket,'), tSa = at(S, 'said.');
      const FL = 1335, S1 = 1.4;
      S.D.figs = [{ x: 470, y: FL, s: S1, ...SC.KAI(), pose: 'stand', facing: 1, mood: 'sad', talk: [tNe - .3, tAt + .4], anim: (o, lt) => { gest(o, lt, 0, ['stand', 'think', 'shrug']); o.lean = 4 + Math.sin(lt * 1.2) * 2; if (lt > tNe && lt < tNe + 1.6) o.pose = 'shrug'; if (lt > tAt) { o.mood = 'worried'; o.lean = 8; } if (lt > tPo) o.pose = 'present'; } }];
      S.D.live = [(c, lt) => { c.save(); c.globalAlpha = fadeIn(lt); TW.glow(c, 1280, 500, 420, '220,90,255', .16 + .06 * Math.sin(lt * 1.3)); TW.glow(c, 1650, 230, 40, '80,220,255', .5 + .2 * Math.sin(lt * 2)); c.restore(); dust(c, lt, 18, '230,200,255', 200, 2100, 250, 800); }];
      S.D.over = [(c, lt) => card(c, 'WEARING HIM DOWN', lt, { at: tWe, x: 760, y: 100, px: 44, rot: -2, bg: '#fff', until: tSt - .1 }),
        (c, lt) => card(c, 'STREAMER UNIVERSITY', lt, { at: tSt, x: 760, y: 100, px: 46, rot: 2, bg: GOLD, until: 99 }),
        (c, lt) => EK.quote(c, 760, 290, 560, 'I\'D NEVER DO IT AGAIN', K.seg(lt, tNe, tNe + .5), { who: 'KAI, PARAPHRASED' }),
        (c, lt) => { if (lt > tWh - .2) SC.comments(c, 1340, 200, 520, [{ user: 'kp', text: 'too many people', likes: '12K' }, { user: 'lo', text: 'why didn\'t I get picked', likes: '9K' }, { user: 'fz', text: 'it\'s all for content', likes: '15K' }, { user: 'ar', text: 'not enough tbh', likes: '7K' }], lt - tWh + .2, { gap: .45 }); },
        (c, lt) => card(c, 'ALL FROM HIS OWN POCKET', lt, { at: tPo, x: 760, y: 470, px: 40, rot: -2, bg: '#e2342e', color: '#fff', until: 99 }),
        (c, lt) => SC.meter(c, lt, 3700000, { alpha: .5 * K.seg(lt, tPo - .3, tPo + .2), x: 1880, y: 28 })];
      S.D.sfx = [[tWe, 'heartbeat', .25], [tSt, 'stamp', .3], [tNe, 'paper_tear', .3], [tWh, 'pop', .2], [tWh + .45, 'pop', .2], [tAt, 'thud', .3], [tAt + .4, 'pop', .2], [tPo, 'coins', .3], [tSa, 'tick', .2]]; } },

  // 3.4 split phone call: LEFT Speed in his bedroom with JAMAL's message on his phone; he phones Kai; RIGHT Kai answers in his stream room and promises to look
  { plate: 'creator_room', cam: { z: [1.06, 1.22], x: [1280, 1340], y: [820, 840] }, bed: [['hum_loop', .05], ['night_loop', .02]],
    init: S => { const tEv = at(S, 'Even'), tGe = at(S, 'generosity.'), tJa = at(S, 'Jamal'), tSt = at(S, 'Streamer'), tBu = at(S, 'build'), tCo = at(S, 'company.'), tPh = at(S, 'phoned'), tPr = at(S, 'promised'), tSw = at(S, 'straight');
      const XS = 1290, FL = 1300, FR = 1250, S1 = 1.35, HOLD = { shR: 45, elR: -115 };
      S.D.figs = [{ x: 620, y: FL, s: S1, ...SC.SPEED(), pose: 'stand', facing: 1, mood: 'neutral', hold: PHONE(1.3), arms: () => HOLD, talk: [tPh, tPr - .2], anim: (o, lt) => { o.lean = Math.sin(lt * 1.4) * 2; if (lt > tJa && lt < tPh) o.mood = 'worried'; if (lt > tPh) o.mood = 'happy'; if (lt > tSw) { o.arms = undefined; o.pose = 'cheer'; } } },
        { x: 1900, y: FR, s: S1, ...SC.KAI(), pose: 'stand', facing: -1, mood: 'neutral', anim: (o, lt) => { gest(o, lt, .5, ['think', 'stand']); if (lt > tPh + .4) { o.hold = PHONE(1.3); o.arms = () => HOLD; o.pose = 'stand'; o.mood = 'happy'; } if (lt > tPr + .2) o.talk = [tPr, tSw + 1]; } }];
      S.D.live = [(c, lt) => { splitPlate(c, 'teen_room', XS, lt, -1100); c.save(); c.globalAlpha = fadeIn(lt); TW.glow(c, 900, 560, 220, '120,140,255', .16 + .06 * Math.sin(lt)); TW.glow(c, 1900, 760, 360, '200,90,255', .14 + .06 * Math.sin(lt * 1.4)); c.restore(); }];
      S.D.over = [(c, lt) => card(c, "EVEN SPEED LEANED ON KAI", lt, { at: tEv, x: 960, y: 100, px: 44, rot: -2, bg: GOLD, until: tJa - .1 }),
        (c, lt) => { if (lt < tJa - .2) return; const a = E.back(K.seg(lt, tJa - .2, tJa + .2)); if (lt < tPh) SC.phone(c, 330, 380, 1.25 * a, { mode: 'chat', name: 'JAMAL', t: lt - tJa, lines: [['can I get a spot at STREAMER UNIVERSITY?', false]] });
          else SC.phone(c, 330, 380, 1.25, { mode: 'call', name: 'KAI', t: lt - tPh }); },
        (c, lt) => card(c, 'NO COMPANY. JUST A CALL.', lt, { at: tBu, x: 960, y: 100, px: 44, rot: 2, bg: '#fff', until: tPr - .1 }),
        (c, lt) => { if (lt > tPh) SC.phone(c, 1590, 380, 1.25 * E.back(K.seg(lt, tPh, tPh + .35)), { mode: 'call', name: 'SPEED', t: lt - tPh }); },
        (c, lt) => waves(c, 440, 330, 1480, 330, lt, K.seg(lt, tPh + .3, tPh + .7)),
        (c, lt) => card(c, 'KAI PROMISED TO LOOK, STRAIGHT AWAY', lt, { at: tPr, x: 960, y: 100, px: 40, rot: -2, bg: '#e2342e', color: '#fff', until: 99 })];
      S.D.sfx = [[tEv, 'pop', .2], [tJa, 'chime', .3], [tSt, 'typing', .2], [tCo, 'pop', .2], [tPh, 'phone_ring', .35], [tPh + 1.2, 'phone_ring', .25], [tPr, 'chime', .3], [tSw, 'swell', .25]]; } },
];

// auto-frame (framing sweep): push the cam in so the main people fill >= ~40% of frame height, centred on them; cam drift kept, kit clamps to the plate
(window.SHOTS || []).forEach(D => { if (!D || !D.init || D.noAF || (D.cam && D.cam.ease)) return; const f0 = D.init; D.init = S => { f0(S);
  const F = (S.D.figs || []).filter(o => o.x > 80 && o.x < 2480 && (o.s ?? 1) > .4 && !o.bg && o.pose !== 'lie'); if (!F.length) return;
  const s = Math.max(...F.map(o => o.s ?? 1)), FL = Math.max(...F.map(o => o.y)), x0 = Math.min(...F.map(o => o.x)), x1 = Math.max(...F.map(o => o.x));
  const c = D.cam || (D.cam = {}), zc = c.z ? Math.min(c.z[0], c.z[1]) : 1, need = (D.afZ || 2.1) / s; if (zc >= need * .97) return;
  const fit = 2560 * .92 / (x1 - x0 + 200 * s), z0 = Math.max(zc, Math.min(need, Math.max(fit, need * .8))), cx = (x0 + x1) / 2 + (D.afX || 0), cy = FL - 600 / z0;
  const dx = c.x && c.x[1] < c.x[0] ? -1 : 1; c.z = [z0, z0 + .16]; c.x = [cx - 40 * dx, cx + 40 * dx]; c.y = [cy, cy - 10]; }; });
