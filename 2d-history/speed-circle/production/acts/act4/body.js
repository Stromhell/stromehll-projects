// SC act 4 - The Fall: Reggie walks away (REGGIE'S ACCOUNT), further claims (KAI DENIES IT, says he will sue), the 30 Sep stream
// ('I'm done... putting myself first', meter cracks red), Ray leaves with his suitcase, the pattern (Team 10 + FaZe: I GAVE YOU EVERYTHING),
// the Sidemen (friends who grew up together) vs a crew held up by one wallet.
// Plates: party_lawn, press_room, creator_room, tampa_street (+ living_room inset), studio.
for (const n of ['party_lawn', 'press_room', 'creator_room', 'tampa_street', 'living_room', 'studio']) K.load(n, PL + n + '.jpg');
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
const night = (c, a = .4) => { c.fillStyle = `rgba(6,8,24,${a})`; c.fillRect(0, 0, 2560, 1440); };
const fadeOut = (lt, t1, d = .3) => 1 - seg(lt, t1 - d, t1);
// mic stand bottom-centre on the floor
const micStand = (c, x, FL, h = 330) => { c.save(); c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.moveTo(x - 50, FL); c.lineTo(x, FL - 30); c.lineTo(x + 50, FL); c.moveTo(x, FL - 30); c.lineTo(x, FL - h); c.stroke(); c.fillStyle = '#2a2a30'; rr(c, x - 16, FL - h - 46, 32, 52, 14); c.fill(); c.stroke(); c.restore(); };
// redacted document card CENTRE (screen): header + black bars (no detail of the claims)
const redacted = (c, x, y, a, title) => { if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -230, -150, 470, 310, 10); c.fill(); c.fillStyle = '#f6eedc'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -240, -160, 470, 310, 10); c.fill(); c.stroke();
  txt(c, title, -5, -118, 38, RED, 'center', 'Anton'); c.fillStyle = '#18161a'; [[-200, 380], [-200, 300], [-200, 350], [-200, 220], [-200, 330]].forEach(([bx, bw], i) => { rr(c, bx, -72 + i * 44, bw, 26, 4); c.fill(); }); c.restore(); };
// little $ coin
const coin = (c, x, y, r) => { c.save(); c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); txt(c, '$', x, y + 1, r * 1.2, '#8a5a10', 'center', 'Anton'); c.restore(); };
// wallet (world or screen) CENTRE
const wallet = (c, x, y, s, open = 0) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#5a3a22'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -70, -45, 140, 90, 12); c.fill(); c.stroke(); c.fillStyle = '#6e4a2c'; rr(c, 10, -22, 66, 44, 10); c.fill(); c.stroke(); c.fillStyle = GOLD; c.beginPath(); c.arc(54, 0, 8, 0, 7); c.fill();
  if (open > 0) { c.fillStyle = '#7ac07a'; for (let k = 0; k < 3; k++) { c.save(); c.rotate(-.1 + k * .1); rr(c, -60 + k * 8, -45 - 40 * open, 90, 40, 4); c.fill(); c.stroke(); c.restore(); } } c.restore(); };

window.SHOTS = [
  // 4.1 Clover house at night: Reggie walks away down the lawn, turns back to thank Kai; REGGIE tile, REGGIE'S ACCOUNT; meter starts to crack
  { plate: 'party_lawn', cam: { z: [1.06, 1.22], x: [1420, 1120], y: [780, 790] }, bed: [['night_loop', .07], ['crowd_loop', .03]], light: { dir: -1, key: 'rgba(255,210,150,.16)' },
    init: S => { const tCr = at(S, 'crack'), tRe = at(S, 'Reggie'), tCl = at(S, 'Clover'), tWa = at(S, 'walked'), tSa = at(S, 'said'), tLe = at(S, 'left'), tTh = at(S, 'thanking'), tCh = at(S, 'chances');
      const FL = 1250, w0 = tWa - .2, wd = 3.2;
      const REG = { x: 1260, y: FL, s: 1.4, ...SC.REGGIE(), seed: 41, pose: 'stand', facing: 1, mood: 'sad', walk: { x0: 1260, x1: 640, t0: w0, dur: wd }, talk: [tSa - .1, tLe + .6],
        anim: (o, lt) => { if (lt > w0 + wd) { o.facing = 1; o.pose = lt > tTh - .1 && lt < tCh + .8 ? 'wave' : 'stand'; o.mood = lt > tTh ? 'neutral' : 'sad'; } if (lt < w0) { o.pose = lt > tRe ? 'shrug' : 'stand'; } } };
      const KAI = { x: 1620, y: FL, s: 1.4, ...SC.KAI(), seed: 7, pose: 'stand', facing: -1, mood: 'worried', anim: (o, lt) => { if (lt > w0 + .6 && lt < tTh) o.pose = 'reach'; if (lt > tTh + .2) { o.pose = lt > tCh ? 'stand' : 'think'; o.mood = 'sad'; } } };
      S.D.figs = [REG, KAI,
        { x: 1960, y: FL, s: 1.36, ...SC.FRIEND(0, { clover: true }), seed: 12, pose: 'stand', facing: -1, mood: 'worried', anim: (o, lt) => { if (lt > tWa + .4) o.pose = lt % 5.2 < 2.6 ? 'shrug' : 'stand'; } },
        { x: 2200, y: FL, s: 1.36, ...SC.FRIEND(2, { clover: true }), seed: 13, pose: 'stand', facing: -1, mood: 'worried', anim: (o, lt) => { if (lt > tLe) o.pose = 'think'; } }];
      S.D.live = [(c, lt) => { night(c, .18); SC.cloverSign(c, 300, FL + 20, .8, lt);
        for (let k = 0; k < 9; k++) TW.glow(c, 380 + k * 230, 330 + 20 * Math.sin(k), 60, '255,200,120', .25 + .12 * Math.sin(lt * 1.6 + k)); dust(c, lt, 24, '255,220,160', 0, 2560, 300, 900); }];
      S.D.over = [(c, lt) => SC.meter(c, lt, 3700000, { crack: .4 * seg(lt, tCr - .2, tCr + 1.2), alpha: .75 }),
        tagOver(S, REG, 'REGGIE', tRe, tSa + 1.5),
        (c, lt) => MB.card(c, 330, 120, 420, 'CLOVER BOYS', seg(lt, tCl - .2, tCl + .2) * fadeOut(lt, tSa), { px: 40, col: '#7ad08a' }),
        (c, lt) => EK.claim(c, 300, 100, 1.05, "REGGIE'S ACCOUNT", seg(lt, tSa - .3, tSa + .1)),
        (c, lt) => MB.card(c, 330, 220, 400, 'FELT LEFT OUT', seg(lt, tLe - .2, tLe + .2), { px: 40, col: '#f6eedc' }),
        (c, lt) => EK.quote(c, 760, 400, 560, 'THANKS FOR THE CHANCES', seg(lt, tTh - .1, tTh + .4), { who: 'REGGIE (PARAPHRASED)', col: '#2fa04a' })];
      S.D.sfx = [[tCr - .1, 'paper_tear', .3], [tCr + .1, 'thud', .25], [tRe, 'pop', .25], [tCl, 'pop', .2], [w0 + .2, 'footsteps', .35], [w0 + 1.8, 'footsteps', .3], [tSa, 'pop', .25], [tLe, 'heartbeat', .2], [tTh, 'chime', .2]]; } },

  // 4.2 press room: Reggie at the mic (claims redacted), Kai shakes his head: KAI DENIES IT, SAYS HE WILL SUE; date 30 SEP 2026
  { plate: 'press_room', cam: { z: [1.04, 1.2], x: [1100, 1460], y: [800, 800] }, bed: [['office_loop', .05], ['tension', .04]], light: { dir: 1, key: 'rgba(255,240,220,.14)' },
    init: S => { const tDa = at(S, 'Days'), tCl = at(S, 'claims'), tDe = at(S, 'denied'), tSu = at(S, 'sue'), tTh = at(S, 'Then'), tLi = at(S, 'live'), tTi = at(S, 'thirtieth');
      const FL = 1270;
      S.D.figs = [{ x: 800, y: FL, s: 1.4, ...SC.REGGIE(), seed: 41, pose: 'stand', facing: 1, mood: 'shocked', talk: [tDa, tCl + 1], anim: (o, lt) => { o.pose = lt > tDa + .3 && lt < tDe ? ((lt % 2.6) < 1.3 ? 'point' : 'shrug') : 'stand'; if (lt > tDe) o.mood = 'neutral'; } },
        { x: 1800, y: FL, s: 1.4, ...SC.KAI(), seed: 7, pose: 'stand', facing: -1, mood: 'worried', talk: [tDe - .2, tSu + .6], anim: (o, lt) => { if (lt > tDe - .2) { o.mood = 'angry'; o.pose = lt < tSu - .2 ? 'shrug' : lt < tTh ? 'point' : 'stand'; } if (lt > tTh) { o.mood = 'sad'; o.facing = 1; } } }];
      S.D.live = [(c, lt) => { micStand(c, 1000, FL, 470);
        for (let k = 0; k < 5; k++) { const f = Math.max(0, Math.sin(lt * 2.3 + k * 1.9)); TW.glow(c, 300 + k * 480, 760, 160, '255,255,255', .35 * Math.pow(f, 8)); }
        c.save(); c.fillStyle = 'rgba(30,30,36,.85)'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, 1260, FL - 180, 260, 180, 8); c.fill(); c.stroke(); txt(c, 'PRESS', 1390, FL - 90, 44, 'rgba(255,255,255,.5)', 'center', 'Anton'); c.restore();
        dust(c, lt, 20, '255,240,210', 0, 2560, 200, 1000); }];
      S.D.over = [(c, lt) => SC.meter(c, lt, 3700000, { crack: .4 + .25 * seg(lt, tDe, tSu + .5), alpha: .75 }),
        (c, lt) => EK.claim(c, 300, 100, 1.05, "REGGIE'S ACCOUNT", seg(lt, tDa - .3, tDa)),
        (c, lt) => redacted(c, 420, 330, E.back(seg(lt, tCl - .3, tCl + .1)) * fadeOut(lt, tTi + .2), 'FURTHER CLAIMS'),
        (c, lt) => EK.claim(c, 1120, 150, 1.15, 'KAI DENIES IT', seg(lt, tDe - .2, tDe + .2), 'blue'),
        (c, lt) => MB.card(c, 1120, 260, 420, 'SAYS HE WILL SUE', seg(lt, tSu - .2, tSu + .2), { px: 40, col: '#f6eedc' }),
        (c, lt) => MB.dateTag(c, 420, 330, '30 SEP 2026', seg(lt, tTi - .2, tTi + .2)),
        (c, lt) => { const a = seg(lt, tLi - .2, tLi + .3); if (a > 0) { c.save(); c.globalAlpha = a; c.fillStyle = '#d8262e'; rr(c, 340, 400, 160, 50, 25); c.fill(); txt(c, '● LIVE', 420, 426, 30, '#fff', 'center', 'Anton'); c.restore(); } }];
      S.D.sfx = [[tDa, 'camera_shutter', .3], [tDa + 1.1, 'camera_shutter', .25], [tCl, 'paper', .3], [tDe, 'hit', .3], [tSu, 'stamp', .35], [tSu + .3, 'paper', .2], [tTh, 'whoosh', .25], [tTi, 'pop', .3], [tLi, 'tick', .25]]; } },

  // 4.3 Kai's stream: seated on camera, LIVE overlay; quote cards; THE METER cracks red; Ray picks up his suitcase and walks out
  { plate: 'creator_room', cam: { z: [1.1, 1.26], x: [1480, 1150], y: [820, 840] }, bed: [['hum_loop', .07], ['heartbeat', .03]], light: { dir: 1, key: 'rgba(180,120,255,.14)' },
    init: S => { const tDo = at(S, 'done'), tPu = at(S, 'putting'), tEv = at(S, 'Even'), tFr = at(S, 'friends'), tHo = at(S, 'Hours'), tRa = at(S, 'Ray'), tJa = at(S, 'Japan'), tGo = at(S, 'gone');
      const FL = 1270, KS = 1.3, KX = 1500, RX0 = 860, w0 = tRa - .1, wd = 3.4;
      S.D.figs = [{ x: KX, y: FL, s: KS, ...SC.KAI('stream'), seed: 7, pose: 'sit', facing: 1, mood: 'sad', talk: [tDo - .3, tFr + .5],
        anim: (o, lt) => { o.eyesClosed = lt > tEv && lt < tFr + .5 ? .45 : 0; if (lt > tHo) { o.facing = -1; o.mood = 'worried'; } } }];
      const RAY = { x: RX0, y: FL, s: 1.25, ...SC.RAY(), seed: 23, pose: 'stand', facing: 1, mood: 'sad', walk: { x0: RX0, x1: -260, t0: w0, dur: wd } };
      S.D.live = [(c, lt) => { seat(c, KX, FL, KS, 1, '#3a2a5a'); MB.tripodCam(c, 2040, FL + 10, 1.05, Math.sin(lt * 4) > 0, -1);
          for (let k = 0; k < 6; k++) TW.glow(c, 200 + k * 440, 220, 90, `${180 + 40 * (k % 2)},90,255`, .2 + .1 * Math.sin(lt * 1.3 + k));
          const rx = R.walkX(lt, RX0, -260, w0, wd, 1.25).x; SC.suitcase(c, rx + 140, FL + 6, 1.05, { t: lt, handle: seg(lt, tHo, tRa), sticker: 'TOKYO' }); A.figure(c, RAY, lt, 0, S);
          dust(c, lt, 26, '210,170,255', 0, 2560, 200, 1000); }];
      S.D.over = [(c, lt) => SC.streamUI(c, 40, 30, 640, 280, { t: lt, viewers: 690000, title: 'KAI · 30 SEP', alpha: fadeOut(lt, tHo + .2) }),
        (c, lt) => SC.meter(c, lt, 3700000, { crack: .65 + .35 * seg(lt, tDo, tFr) }),
        (c, lt) => EK.quote(c, 1010, 120, 520, "I'M DONE", seg(lt, tDo - .2, tDo + .2) * fadeOut(lt, tHo + .3), { who: 'KAI, ON STREAM' }),
        (c, lt) => EK.quote(c, 1010, 260, 560, "I'M PUTTING MYSELF FIRST", seg(lt, tPu - .2, tPu + .2) * fadeOut(lt, tHo + .3)),
        (c, lt) => EK.quote(c, 1010, 430, 620, 'EVEN IF IT MEANS FEELING LIKE I HAVE NO FRIENDS', seg(lt, tEv - .2, tEv + .2) * fadeOut(lt, tHo + .3)),
        (c, lt) => MB.dateTag(c, 330, 120, 'HOURS LATER', seg(lt, tHo - .2, tHo + .2)),
        (c, lt) => MB.card(c, 360, 240, 440, 'RAY LEAVES TOO', seg(lt, tGo - .3, tGo + .1), { px: 42, col: '#ff7a6a', sub: 'THE FAN FROM JAPAN' })];
      S.D.sfx = [[tDo - .2, 'hit', .3], [tDo, 'paper_tear', .2], [tPu, 'pop', .25], [tEv, 'heartbeat', .3], [tFr, 'thud', .3], [tFr + .2, 'alarm', .08], [tHo, 'whoosh', .25], [tRa - .3, 'scrape', .25], [w0 + .3, 'footsteps', .3], [w0 + 1.6, 'scrape', .2], [tJa, 'footsteps', .3], [tGo, 'door_slam', .3]]; } },

  // 4.4 the pattern: Team 10 house (Jake + crew walk off), FaZe house inset (Banks, Christmas Day walkout), both: I GAVE YOU EVERYTHING
  { plate: 'tampa_street', cam: { z: [1.08, 1.2], x: [900, 1100], y: [780, 780] }, bed: [['birds_loop', .06], ['city_loop', .04]], light: { dir: 1, key: 'rgba(255,240,200,.14)' },
    init: S => { const tFa = at(S, 'familiar'), tJk = at(S, 'Jake'), tTe = at(S, 'Team'), tHo = at(S, 'house'), tMa = at(S, 'managers'), tBr = at(S, 'brand'), tLv = at(S, 'leave'), tFz = at(S, 'FaZe'), tRb = at(S, 'rebuilt'), tYo = at(S, 'young'),
        tWo = at(S, 'walked'), tXm = at(S, 'Christmas'), tBo = at(S, 'Both'), tEv = at(S, 'everything');
      const FL = 1165, JX = 560, l0 = tLv - .3, ld = 3.4;
      const JAKE = { x: JX, y: FL, s: 1.3, ...SC.JAKEPAUL(), seed: 31, pose: 'stand', facing: 1, mood: 'happy', talk: [tTe - .2, tBr + .6],
        anim: (o, lt) => { if (lt > tHo - .2 && lt < tLv) o.pose = (lt % 2.4) < 1.2 ? 'present' : 'point'; if (lt > tLv) { o.pose = lt > tBo - .1 ? 'shrug' : 'stand'; o.mood = 'sad'; } } };
      const crew = [0, 1, 3].map((k, i) => ({ x: 920 + i * 240, y: FL, s: 1.25, ...SC.FRIEND(k), seed: 50 + i, pose: 'stand', facing: -1, mood: 'happy', walk: { x0: 920 + i * 240, x1: 3100 + i * 240, t0: l0 + i * .25, dur: ld },
        anim: (o, lt) => { if (lt < l0 && lt > tHo) o.pose = i % 2 ? 'cheer' : 'wave'; } }));
      S.D.figs = [JAKE, ...crew];
      S.D.live = [(c, lt) => { // Team 10 house sign on the lawn
          c.save(); c.strokeStyle = INK; c.lineWidth = 6; c.fillStyle = '#6a4a2a'; c.fillRect(2090, FL - 220, 14, 220); c.fillRect(2330, FL - 220, 14, 220); c.strokeRect(2090, FL - 220, 14, 220); c.strokeRect(2330, FL - 220, 14, 220);
          c.fillStyle = '#f4efe2'; rr(c, 2060, FL - 330, 320, 130, 10); c.fill(); c.stroke(); txt(c, 'TEAM 10', 2220, FL - 264, 64, '#1a1a22', 'center', 'Anton'); c.restore();
          dust(c, lt, 18, '255,250,220', 0, 2560, 300, 800); }];
      S.D.over = [(c, lt) => MB.card(c, 330, 110, 460, 'SOUND FAMILIAR?', seg(lt, tFa - .2, tFa + .2) * fadeOut(lt, tTe + .2), { px: 42 }),
        tagOver(S, JAKE, 'JAKE PAUL', tJk, tFz),
        (c, lt) => { const items = [['A HOUSE', tHo], ['MANAGERS', tMa], ['BRAND DEALS', tBr]]; const out = fadeOut(lt, tFz + .2); items.forEach(([s, t0], i) => MB.card(c, 300, 90 + i * 92, 380, s, seg(lt, t0 - .2, t0 + .2) * out, { px: 36, col: i === 0 ? GOLD : '#f6eedc' })); },
        (c, lt) => { const out = fadeOut(lt, tFz + .2); EK.claim(c, 760, 150, .95, "FORMER MEMBERS' CLAIMS", seg(lt, tLv - .2, tLv + .2) * out); EK.claim(c, 760, 210, .95, 'JAKE APOLOGISED', seg(lt, tLv + .4, tLv + .8) * out, 'blue'); },
        // FaZe house inset (living room): Banks + young streamers, they walk out together
        (c, lt) => { const a = pop(lt, tFz - .3, .45); if (a <= 0) return; const X0 = 1020, Y0 = 70, W = 860, H = 460, sx = 600, sy = 780, sw = 1100, sc = W / sw, IF = 1300;
          c.save(); c.translate(X0 + W / 2, Y0 + H / 2); c.scale(a, a); c.translate(-X0 - W / 2, -Y0 - H / 2); c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(X0 + 10, Y0 + 12, W, H); c.beginPath(); c.rect(X0, Y0, W, H); c.save(); c.clip();
          c.translate(X0, Y0); c.scale(sc, sc); c.translate(-sx, -sy); c.drawImage(K.imgs.living_room, 0, 0, 2560, 1440);
          // Christmas lights + small tree
          for (let k = 0; k < 16; k++) TW.glow(c, 420 + k * 100, 640 + 14 * Math.sin(k), 30, k % 2 ? '255,80,80' : '120,255,140', .5 + .3 * Math.sin(lt * 2 + k));
          c.fillStyle = '#2f7a3a'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(720, IF - 360); c.lineTo(610, IF - 30); c.lineTo(830, IF - 30); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#6a4a2a'; c.fillRect(705, IF - 30, 30, 30);
          A.figure(c, { x: 900, y: IF, s: 1.0, ...SC.BANKS(), seed: 61, pose: lt > tEv - .2 ? 'shrug' : lt > tWo ? 'reach' : 'present', facing: 1, mood: lt > tWo ? 'sad' : 'happy' }, lt, 0, S);
          [0, 1, 2].forEach(i => { const x0 = 1160 + i * 190; A.figure(c, { x: x0, y: IF, s: .95, ...SC.FRIEND(i + 4), seed: 70 + i, pose: 'stand', facing: -1, mood: 'neutral', walk: { x0, x1: x0 + 1500, t0: tWo + i * .2, dur: 3 } }, lt, 0, S); });
          c.restore(); c.strokeStyle = INK; c.lineWidth = 8; c.strokeRect(X0, Y0, W, H);
          txt(c, 'FAZE', X0 + 70, Y0 + 40, 40, '#fff', 'center', 'Anton'); c.restore();
          ntag(c, 'FAZE BANKS', X0 + 234, Y0 + 150, lt, tFz, 28, tXm);
          MB.dateTag(c, X0 + W - 130, Y0 + H - 30, 'CHRISTMAS DAY', seg(lt, tXm - .2, tXm + .2)); },
        (c, lt) => { const a = seg(lt, tBo - .2, tEv + .1); EK.quote(c, 420, 300, 520, 'I GAVE YOU EVERYTHING', a, { who: 'JAKE PAUL' }); EK.quote(c, 1450, 650, 520, 'I GAVE YOU EVERYTHING', seg(lt, tEv - .4, tEv), { who: 'FAZE BANKS' }); }];
      S.D.sfx = [[tFa, 'pop', .25], [tJk, 'pop', .2], [tTe, 'pop', .25], [tHo, 'coins', .25], [tMa, 'pop', .2], [tBr, 'coins', .25], [l0 + .2, 'footsteps', .35], [l0 + 1.6, 'footsteps', .3], [tLv, 'door_slam', .25],
        [tFz - .3, 'whoosh', .3], [tRb, 'typing', .15], [tYo, 'crowd_cheer', .1], [tWo, 'footsteps', .3], [tXm, 'chime', .3], [tBo, 'hit', .25], [tEv, 'stamp', .3]]; } },

  // 4.5 the Sidemen studio: five friends who grew up together, 10+ YEARS; vs Kai alone in a circle held up by one wallet, which cracks: FRAGILE
  { plate: 'studio', cam: { z: [1.02, 1.16], x: [1180, 1420], y: [860, 900] }, bed: [['hum_loop', .06]], light: { dir: 1, key: 'rgba(255,200,160,.14)' },
    init: S => { const tSi = at(S, 'Sidemen'), tTe = at(S, 'ten'), tFr = at(S, 'friends'), tGr = at(S, 'grew'), tNo = at(S, 'not'), tMo = at(S, "money."), tCr = at(S, 'crew'), tWa = at(S, 'wallet'), tFg = at(S, 'fragile');
      const FL = 1330, GX = [350, 530, 710, 890, 1070], CX = 1720, CY = FL - 300;
      S.D.figs = [...GX.map((x, i) => ({ x, y: FL, s: 1.3, ...SC.FRIEND(i * 2 + (i > 2 ? 1 : 0)), seed: 80 + i, pose: 'stand', facing: i < 2 ? 1 : -1, mood: 'happy',
          anim: (o, lt) => { if (lt > tFr - .2 && lt < tNo) o.pose = (i + Math.floor(lt / 1.3)) % 3 === 0 ? 'cheer' : (i % 2 ? 'wave' : 'shrug'); if (lt > tNo + .3) { o.pose = i === 2 ? 'point' : 'stand'; o.facing = 1; } } })),
        { x: CX, y: FL, s: 1.4, ...SC.KAI(), seed: 7, pose: 'stand', facing: -1, mood: 'neutral', anim: (o, lt) => { if (lt > tWa - .2) { o.pose = 'present'; o.mood = 'worried'; } if (lt > tFg) { o.pose = 'shrug'; o.mood = 'sad'; } } }];
      S.D.live = [(c, lt) => { const on = seg(lt, tNo - .3, tNo + .4);
          if (on > 0) { c.save(); c.globalAlpha = on; SC.circle(c, 1400, FL - 450, 150, { n: 9, t: lt, crack: seg(lt, tFg - .3, tFg + 1), leave: [0, 0, seg(lt, tFg, tFg + 1), 0, 0, seg(lt, tFg + .2, tFg + 1.2), 0, 0, 0], glow: '255,200,80' }); c.restore(); }
          for (let k = 0; k < 5; k++) TW.glow(c, 300 + k * 200, FL - 500, 140, '255,190,120', .12 + .05 * Math.sin(lt * 1.4 + k)); dust(c, lt, 22, '255,230,190', 0, 2560, 200, 1000); }];
      S.D.front = [(c, lt) => { const a = seg(lt, tWa - .3, tWa + .2); if (a > 0) { const y = FL - 450 - 10 * Math.sin(lt * 2) + 40 * seg(lt, tFg, tFg + .6); wallet(c, 1400, y, .7 * a, seg(lt, tWa, tWa + .6)); for (let k = 0; k < 3; k++) coin(c, 1340 + k * 60, y - 80 - 20 * Math.sin(lt * 2 + k), 22 * a); } }];
      S.D.over = [(c, lt) => MB.card(c, 360, 110, 440, 'SIDEMEN', seg(lt, tSi - .2, tSi + .2), { px: 48, sub: '10+ YEARS' }),
        (c, lt) => MB.card(c, 420, 270, 560, 'FRIENDS WHO GREW UP TOGETHER', seg(lt, tGr - .3, tGr + .1), { px: 34, col: '#f6eedc' }),
        (c, lt) => MB.card(c, 1350, 120, 520, 'NOT HELD UP BY ONE WALLET', seg(lt, tNo - .2, tNo + .2) * fadeOut(lt, tCr), { px: 34, col: '#f6eedc' }),
        (c, lt) => MB.card(c, 1350, 120, 520, 'ONE WALLET = FRAGILE', seg(lt, tCr - .1, tCr + .3), { px: 40, col: '#ff7a6a' })];
      S.D.sfx = [[tSi, 'pop', .3], [tTe, 'tick', .25], [tFr, 'crowd_cheer', .1], [tGr, 'pop', .25], [tNo, 'whoosh', .25], [tMo, 'coins', .3], [tCr, 'pop', .25], [tWa, 'coins_cascade', .2], [tFg, 'paper_tear', .3], [tFg + .15, 'thud', .35]]; } },
];

// auto-frame (framing sweep): push the cam in so the main people fill >= ~40% of frame height, centred on them; cam drift kept, kit clamps to the plate
(window.SHOTS || []).forEach(D => { if (!D || !D.init || D.noAF || (D.cam && D.cam.ease)) return; const f0 = D.init; D.init = S => { f0(S);
  const F = (S.D.figs || []).filter(o => o.x > 80 && o.x < 2480 && (o.s ?? 1) > .4 && !o.bg && o.pose !== 'lie'); if (!F.length) return;
  const s = Math.max(...F.map(o => o.s ?? 1)), FL = Math.max(...F.map(o => o.y)), x0 = Math.min(...F.map(o => o.x)), x1 = Math.max(...F.map(o => o.x));
  const c = D.cam || (D.cam = {}), zc = c.z ? Math.min(c.z[0], c.z[1]) : 1, need = (D.afZ || 2.1) / s; if (zc >= need * .97) return;
  const fit = 2560 * .92 / (x1 - x0 + 200 * s), z0 = Math.max(zc, Math.min(need, Math.max(fit, need * .8))), cx = (x0 + x1) / 2 + (D.afX || 0), cy = FL - 600 / z0;
  const dx = c.x && c.x[1] < c.x[0] ? -1 : 1; c.z = [z0, z0 + .16]; c.x = [cx - 40 * dx, cx + 40 * dx]; c.y = [cy, cy - 10]; }; });
