// BE act 4 - Why his name matters: media business lost ~$80M in 2024 (Bloomberg report), Feastables ~$250M sales + profit,
// the videos are the advert, the real product is his name; the corner badge flips from the gavel to the BEAST box, CRACK 1/4.
// Plates: newsroom, factory, studio.
for (const n of ['newsroom', 'factory', 'studio']) K.load(n, PL + n + '.jpg');
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const ease = (lt, t0, a, b, d = .8) => a + (b - a) * E.io(K.seg(lt, t0, t0 + d));
const card = (c, t, lt, o = {}) => K.card(c, t, lt, Object.assign({}, o, { px: Math.min(48, o.px ?? 42), until: o.until ?? (o.at ?? 0) + 3.6 }));
const dateTag = (c, s, x, y, lt, t0, px = 40, until = 99) => { const a = E.back(K.seg(lt, t0, t0 + .35)) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.rotate(-.03); c.font = `${px}px Anton`; const w = c.measureText(s).width + 36; c.fillStyle = '#f4ead2'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -px * .75, w, px * 1.5, 6); c.fill(); c.stroke(); txt(c, s, 0, 0, px, '#8a2a1a', 'center', 'Anton'); c.restore(); };
const dust = (c, lt, n, col, x0, w, y0, h) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * 14 * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.12 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
const tagAt = (c, x, y, text, lt, t0, col, until = 99) => { if (lt < t0 || lt > until) return; BE.tag(c, x, y, 1.4 * TW.pop(lt, t0) * (1 - K.seg(lt, until - .25, until)), text, col); };
// camera beats inside one shot: cam.beats = [[t0, {z,x,y}], ...] (t0 = seconds into the shot); each beat drifts on its own
const _camAt = K.camAt; K.camAt = (cam, u) => { const B = cam && cam.beats; if (!B) return _camAt(cam, u); const lt = u * cam.dur; let i = 0; while (i + 1 < B.length && lt >= B[i + 1][0]) i++; const t0 = B[i][0], t1 = i + 1 < B.length ? B[i + 1][0] : cam.dur; return _camAt(B[i][1], K.clamp((lt - t0) / Math.max(.1, t1 - t0))); };
const beats = (S, list) => { S.D.cam.beats = list; S.D.cam.dur = S.end - S.start; };
const swapPlate = (name, t0, t1 = 1e9) => (c, lt) => { if (lt >= t0 && lt < t1) c.drawImage(K.imgs[name], 0, 0, 2560, 1440); };
const hideOut = (o, lt, a, b = 1e9) => { if (lt < a || lt >= b) o.x = -9999; };
const badge = (al = 1) => (c, lt) => BE.badge(c, lt, { mode: 'gavel', alpha: al });
const bill = (c, x, y, r, s = 1, burn = 0) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); c.fillStyle = '#7ac07a'; c.strokeStyle = '#1e4a1e'; c.lineWidth = 3; rr(c, -40, -18, 80, 36, 4); c.fill(); c.stroke(); c.strokeStyle = 'rgba(30,74,30,.6)'; c.beginPath(); c.arc(0, 0, 10, 0, 7); c.stroke(); txt(c, '$', 0, 1, 20, '#1e4a1e', 'center', 'Anton');
  if (burn > 0) { c.fillStyle = '#2a1a10'; c.beginPath(); c.moveTo(40, -18); c.lineTo(40 - 50 * burn, -18); for (let k = 0; k <= 6; k++) c.lineTo(40 - 50 * burn + (k % 2 ? 8 : -4), -18 + k * 6); c.lineTo(40, 18); c.closePath(); c.fill(); } c.restore(); };
const flame = (c, x, y, s, lt, k = 0) => { c.save(); c.translate(x, y); c.scale(s, s * (1 + .15 * Math.sin(lt * 14 + k))); c.globalCompositeOperation = 'lighter'; for (const [col, w, h] of [['rgba(255,120,30,.8)', 18, 46], ['rgba(255,220,80,.9)', 10, 28]]) { c.fillStyle = col; c.beginPath(); c.moveTo(-w, 0); c.quadraticCurveTo(-w, -h * .6, Math.sin(lt * 9 + k) * 4, -h); c.quadraticCurveTo(w, -h * .6, w, 0); c.closePath(); c.fill(); } c.restore(); };
const bar = (c, x, y, s, k) => { c.save(); c.translate(x, y); c.scale(s, s); const col = ['#2f7ae0', '#e8484a', '#f2a63a', '#3ab07a'][k % 4]; c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 3; rr(c, -46, -24, 92, 24, 4); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(-42, -21, 84, 5); txt(c, 'FEASTABLES', 0, -11, 13, '#fff', 'center', 'Anton'); c.restore(); };

window.SHOTS = [
  // 4.00 newsroom: a burger on the desk, a trail of cash leads to the laptop; red graph, BLOOMBERG REPORT, -$80M; a film camera burns cash
  { plate: 'newsroom', cam: { z: [1.4, 1.55], x: [1000, 1080], y: [1000, 1010] }, bed: [['office_loop', .05], ['trading_loop', .04]], light: { dir: 1, key: 'rgba(255,120,120,.14)' },
    init: S => { const tBu = at(S, 'burgers'), tFo = at(S, 'Follow'), tMo = at(S, 'money.'), tAc = at(S, 'According'), tBl = at(S, 'Bloomberg'), tMe = at(S, 'media'), tLo = at(S, 'lost'), tEi = at(S, 'eighty'), t24 = at(S, 'twenty-four.'), FL = 1360, DT = 1150;
      beats(S, [[0, { z: [1.4, 1.56], x: [1000, 1090], y: [1000, 1010] }], [tAc - .1, { z: [1.75, 1.9], x: [1480, 1560], y: [930, 940] }]]);
      const trail = []; for (let k = 0; k < 7; k++) trail.push([980 + k * 48, DT - 4 - (k % 2) * 6, ((k * 1.7) % 1 - .5) * .5, tFo + k * .12]);
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(30,8,10,.25)'; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1280, 520, 900, '255,60,60', .16 + .05 * Math.sin(lt * 3)); dust(c, lt, 22, '255,200,200', 300, 2000, 300, 800);
          KS.camera(c, 1980, FL, 1.3, lt > tLo ? 1 : 0); }];
      S.D.front = [(c, lt) => { c.save(); c.fillStyle = '#d8dce2'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, 700, DT, 1150, 34, 6); c.fill(); c.stroke(); c.fillStyle = '#9aa0aa'; c.fillRect(730, DT + 34, 1090, FL - DT - 34); c.strokeRect(730, DT + 34, 1090, FL - DT - 34); c.restore();
          BE.burger(c, 860, DT, 2.6, 0); trail.forEach(([x, y, r, t0]) => { const a = E.back(K.seg(lt, t0, t0 + .3)); if (a > 0) bill(c, x, y - 30 * (1 - a), r, a * .8); });
          WN.laptop(c, 1450, DT, 1.15, (cc, w, h) => { cc.fillStyle = '#fff'; cc.fillRect(0, 0, w, h); cc.fillStyle = '#1a1a22'; cc.fillRect(0, 0, w, 30); txt(cc, 'INVESTOR DOCS', 12, 16, 18, '#fff', 'left', 'Anton'); const g = K.seg(lt, tMe - .3, tEi + .6);
            cc.strokeStyle = '#ddd'; cc.lineWidth = 1; for (let k = 1; k < 5; k++) { cc.beginPath(); cc.moveTo(10, 30 + k * 34); cc.lineTo(w - 10, 30 + k * 34); cc.stroke(); }
            cc.strokeStyle = '#d8302a'; cc.lineWidth = 6; cc.beginPath(); for (let k = 0; k <= 20 * g; k++) { const x = 20 + k * (w - 40) / 20, y = 60 + k * 6 + Math.sin(k * 1.7) * 10; k ? cc.lineTo(x, y) : cc.moveTo(x, y); } cc.stroke(); });
          if (lt > tLo - .2) { for (let k = 0; k < 6; k++) { const ph = ((lt - tLo) * .7 + k / 6) % 1, x = 1980 + Math.sin(k * 2.3 + lt) * 50 + (k - 2.5) * 18, y = FL - 400 - ph * 150; c.save(); c.globalAlpha = 1 - ph; bill(c, x, y, Math.sin(lt * 3 + k) * .6, .9, ph); c.restore(); flame(c, x + 30, y + 10, 1.2, lt, k); }
            TW.glow(c, 1980, FL - 440, 220, '255,140,40', .3 + .1 * Math.sin(lt * 12)); } }];
      S.D.over = [badge(), (c, lt) => card(c, 'WHY FIGHT THIS HARD?', lt, { at: tBu - .4, x: 560, y: 220, px: 44, rot: -2, bg: GOLD, until: tFo }), (c, lt) => card(c, 'FOLLOW THE MONEY', lt, { at: tFo, x: 560, y: 220, px: 48, rot: 2, bg: '#7ac07a', until: tAc }),
        (c, lt) => tagAt(c, 470, 150, 'BLOOMBERG REPORT', lt, tBl - .1, 'blue'), (c, lt) => card(c, 'MEDIA BUSINESS', lt, { at: tMe - .1, x: 470, y: 260, px: 40, rot: -2, bg: '#f6eedc', until: 99 }),
        (c, lt) => { if (lt < tLo - .2) return; const a = E.out(K.seg(lt, tLo - .2, tLo + .2)); c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(30,6,6,.78)'; rr(c, 150, 330, 640, 150, 20); c.fill(); c.strokeStyle = '#ff5a4a'; c.lineWidth = 4; c.stroke();
          const v = 8e7 * E.out(K.seg(lt, tEi - .2, tEi + 1.1)); JD.counter(c, 470, 405, 92, Math.round(v / 1e5) * 1e5, '$'); txt(c, '−', 192, 400, 92, '#ff5a4a', 'center', 'Anton'); c.restore(); },
        (c, lt) => dateTag(c, 'IN 2024', 470, 540, lt, t24, 40)];
      S.D.sfx = [[tBu, 'pop', .2], [tFo, 'coins', .35], [tFo + .6, 'coins', .25], [tAc - .1, 'whoosh', .25], [tBl, 'paper', .3], [tMe, 'typing', .25], [tLo, 'hit', .3], [tLo + .1, 'tension', .2], [tEi, 'coins_cascade', .35], [tEi + .5, 'tick', .2], [t24, 'pop', .25]]; } },

  // 4.01 factory: plain FEASTABLES bars race along the line; $250M sales, REAL PROFIT; the videos are the advert; he stamps BEAST on a plain box and it glows gold
  { plate: 'factory', cam: { z: [1.35, 1.5], x: [1100, 1180], y: [960, 970] }, bed: [['hum_loop', .08], ['drone', .03]], light: { dir: -1, key: 'rgba(200,230,255,.16)' },
    init: S => { const tCh = at(S, 'chocolate'), tFe = at(S, 'Feastables'), tTw = at(S, 'two'), tSa = at(S, 'sales'), tPr = at(S, 'profit.'), tVi = at(S, 'videos'), tAd = at(S, 'advert.'), tRe = at(S, 'real product'), tNa = at(S, 'name.'), FL = 1300, TB = 1060;
      beats(S, [[0, { z: [1.35, 1.5], x: [1100, 1180], y: [960, 970] }], [tVi - .1, { z: [1.6, 1.75], x: [800, 880], y: [900, 910] }], [tRe - .1, { z: [1.85, 2.0], x: [1400, 1460], y: [1000, 1005] }]]);
      const stampT = tNa - .15;
      S.D.live = [(c, lt) => { TW.glow(c, 1280, 300, 900, '200,230,255', .12); dust(c, lt, 26, '220,235,255', 200, 2200, 200, 700);
          const sp = 240 * (1 + K.seg(lt, tFe, tFe + 1)); for (let k = 0; k < 20; k++) { const x = ((k * 150 + lt * sp) % 3000) - 220; bar(c, x, 838, 1.15, k); }
          // monitor on a pole showing a video
          const mo = E.back(K.seg(lt, tVi - .3, tVi + .2)); if (mo > 0) { c.save(); c.translate(560, 980); c.scale(mo, mo); c.fillStyle = '#3a3e46'; c.fillRect(-8, 0, 16, FL - 980); TW.monitor(c, -170, -230, 340, 200, (cc, w, h) => { cc.fillStyle = '#1e2a44'; cc.fillRect(0, 0, w, h); cc.fillStyle = '#d8302a'; rr(cc, w / 2 - 45, h / 2 - 32, 90, 64, 16); cc.fill(); cc.fillStyle = '#fff'; cc.beginPath(); cc.moveTo(w / 2 - 12, h / 2 - 18); cc.lineTo(w / 2 + 20, h / 2); cc.lineTo(w / 2 - 12, h / 2 + 18); cc.fill(); txt(cc, 'NEW VIDEO', w / 2, 22, 22, '#fff', 'center', 'Anton'); cc.fillStyle = '#d8302a'; cc.fillRect(0, h - 8, w * ((lt * .2) % 1), 8); }, { stand: false }); c.restore(); }
          // steel table + plain box
          c.save(); c.fillStyle = '#aeb4bc'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, 1330, TB, 380, 28, 4); c.fill(); c.stroke(); c.fillStyle = '#7a8088'; for (const x of [1350, 1670]) { c.fillRect(x, TB + 28, 20, FL - TB - 28); c.strokeRect(x, TB + 28, 20, FL - TB - 28); } c.restore();
          const g = K.seg(lt, stampT, stampT + .6); if (g > 0) TW.glow(c, 1520, TB - 80, 260, '255,210,90', .55 * g + .1 * Math.sin(lt * 6) * g);
          c.save(); c.translate(1520, TB); c.fillStyle = g > 0 ? `rgb(${201 + 40 * g},${154 + 40 * g},${94 - 20 * g})` : '#c99a5e'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(-100, -150, 200, 150); c.strokeRect(-100, -150, 200, 150); c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(-100, -150, 200, 22); c.strokeStyle = '#a07040'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -150); c.lineTo(0, -128); c.stroke();
          if (lt > stampT) { const k = E.back(K.seg(lt, stampT, stampT + .25)), sc = 1 + 1.5 * (1 - k); c.save(); c.translate(0, -70); c.rotate(-.06); c.scale(sc, sc); c.globalAlpha = Math.min(1, k * 2); c.fillStyle = '#fff4c8'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -80, -34, 160, 68, 10); c.fill(); c.stroke(); txt(c, 'BEAST', 0, 3, 52, '#1d1712', 'center', 'Anton'); c.restore(); } c.restore(); }];
      S.D.figs = [{ x: 1200, y: FL, s: 1.3, ...BE.JIMMY(), pose: 'stand', facing: 1, mood: 'happy', talk: [99, 99], anim: (o, lt) => { o.lean = Math.sin(lt * 1.4) * 2;
          if (lt < tVi) { o.facing = -1; o.pose = lt > tSa ? 'cheer' : 'present'; if (lt > tPr) o.pose = 'present'; }
          else if (lt < tRe - .3) { o.facing = -1; o.pose = 'point'; o.mood = 'smug'; }
          else { o.facing = 1; o.mood = 'smug'; o.arms = lt < stampT ? () => ({ shR: 135, elR: -40, shL: 10, elL: -20 }) : () => ({ shR: 75, elR: -10, handR: 'open', shL: 10, elL: -20 }); } } }];
      S.D.over = [badge(), (c, lt) => { if (lt > tTw - .2 && lt < tVi) { const a = E.out(K.seg(lt, tTw - .2, tTw + .2)); c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(10,14,24,.78)'; rr(c, 150, 320, 640, 150, 20); c.fill(); c.strokeStyle = '#7ac07a'; c.lineWidth = 4; c.stroke(); JD.counter(c, 470, 395, 92, Math.round(2.5e8 * E.out(K.seg(lt, tTw, tSa)) / 1e6) * 1e6, '$'); c.restore(); } },
        (c, lt) => card(c, 'FEASTABLES', lt, { at: tFe - .1, x: 470, y: 220, px: 48, rot: -2, bg: '#f6eedc', until: tVi }), (c, lt) => tagAt(c, 470, 520, 'IN SALES', lt, tSa, 'blue', tVi), (c, lt) => tagAt(c, 470, 590, 'A REAL PROFIT', lt, tPr - .1, 'green', tVi),
        (c, lt) => card(c, 'THE VIDEOS = THE ADVERT', lt, { at: tVi, x: 1240, y: 220, px: 44, rot: 2, bg: GOLD, until: tRe - .1 }),
        (c, lt) => card(c, 'THE PRODUCT IS HIS NAME', lt, { at: tNa - .1, x: 560, y: 200, px: 48, rot: -2, bg: '#e2342e', color: '#fff', until: 99 })];
      S.D.sfx = [[tCh, 'hum_loop', .1], [tFe, 'whoosh', .3], [tTw, 'riser', .2], [tSa, 'coins_cascade', .35], [tPr, 'chime', .3], [tVi - .1, 'whoosh', .25], [tVi + .2, 'pop', .25], [tRe - .1, 'whoosh_soft', .25], [stampT, 'stamp', .5], [stampT + .1, 'swell', .2]]; } },

  // 4.02 studio: a burger box with the BEAST type opens on a raw burger; the badge grows big, flips from the gavel to the box: CRACK 1/4
  { plate: 'studio', cam: { z: [1.45, 1.6], x: [1000, 1080], y: [930, 940] }, bed: [['hum_loop', .06], ['tension', .04]], light: { dir: 1, key: 'rgba(255,190,160,.18)' },
    init: S => { const tBu = at(S, 'burgers'), tOn = at(S, 'only'), tBo = at(S, 'box'), tNa = at(S, 'name'), tWr = at(S, 'wrong.'), tLe = at(S, "Let's"), tCo = at(S, 'count'), tCr = at(S, 'cracks.'), FL = 1330, DT = 928;
      S.D.live = [(c, lt) => { TW.glow(c, 1100, 500, 700, '255,170,120', .14 + .03 * Math.sin(lt * 2)); dust(c, lt, 22, '255,220,200', 300, 1800, 300, 700); TW.glow(c, 1080, 820, 120, '120,200,255', .2 + .1 * Math.sin(lt * 8)); }];
      S.D.figs = [{ x: 640, y: FL, s: 1.3, ...BE.JIMMY(), pose: 'stand', facing: 1, mood: 'neutral', talk: [99, 99], anim: (o, lt) => { o.lean = Math.sin(lt * 1.3) * 2; if (lt > tBo - .2) { o.pose = 'point'; o.mood = 'worried'; } if (lt > tWr) { o.pose = 'shrug'; o.mood = 'sad'; } } }];
      S.D.front = [(c, lt) => { BE.burgerBox(c, 1250, DT, 2.6, E.out(K.seg(lt, tBo - .2, tBo + .5)), K.seg(lt, tBo + .2, tNa + .6)); BE.burger(c, 1000, DT, 1.8, 0);
          if (lt > tWr - .1) { const k = E.back(K.seg(lt, tWr - .1, tWr + .2)); c.save(); c.translate(1250, DT - 80); c.scale(k, k); c.strokeStyle = '#d8302a'; c.lineWidth = 16; c.beginPath(); c.moveTo(-90, -70); c.lineTo(90, 70); c.moveTo(90, -70); c.lineTo(-90, 70); c.stroke(); c.restore(); } }];
      S.D.over = [(c, lt) => card(c, 'NOT THE ONLY TIME', lt, { at: tOn - .1, x: 560, y: 200, px: 46, rot: -2, bg: GOLD, until: tLe - .2 }), (c, lt) => card(c, 'SOMETHING WENT WRONG', lt, { at: tWr - .1, x: 1180, y: 330, px: 40, rot: 2, bg: '#e2342e', color: '#fff', until: tLe - .2 }),
        (c, lt) => BE.badge(c, lt, { flipAt: tCo, cracks: 1, crackAt: tCr, dotted: true, big: E.io(K.seg(lt, tLe - .6, tLe + .1)) })];
      S.D.sfx = [[tBu, 'pop', .2], [tBo - .2, 'creak', .3], [tBo + .3, 'pop', .2], [tWr - .1, 'hit', .35], [tLe - .5, 'whoosh', .3], [tCo, 'paper', .35], [tCr, 'stamp', .55], [tCr + .05, 'thud', .3]]; } },
];
