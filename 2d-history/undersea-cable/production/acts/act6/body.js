// UC act 6 - Running Out of Room: 1858 telegraph, speed ladder to a quadrillion, Shannon limit, more fibre pairs, hollow core + 19 cores, the internet shrugged (snips 22), the hose on the seabed. Ends with the 5 s end card.
// Plates: telegraph_office, chart, lecture, studio (darkened cutaway), lab_wb, seabed, space_globe, title.
const ink = (c, w = 3) => { c.strokeStyle = INK; c.lineWidth = w; c.lineJoin = 'round'; c.stroke(); };
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a', SNIPS = 22;
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const card = (c, t, lt, o = {}) => K.card(c, t, lt, Object.assign({}, o, { px: Math.min(48, o.px ?? 42), until: o.until ?? (o.at ?? 0) + 3.6 }));
const tag = (c, s, x, y, lt, t0, until = 99, px = 36) => { const a = E.back(K.seg(lt, t0, t0 + .35)) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.rotate(-.025); c.font = `${px}px Anton`; const w = c.measureText(s).width + 40, h = px * 1.5; c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, -w / 2 + 4, -h / 2 + 5, w, h, 10); c.fill(); c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -h / 2, w, h, 10); c.fill(); c.stroke(); txt(c, s, 0, 2, px, INK, 'center', 'Anton'); c.restore(); };
const panel = (c, x, y, w, h, a = 1, bg = 'rgba(8,16,26,.9)') => { c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, x + 6, y + 8, w, h, 18); c.fill(); c.fillStyle = bg; c.strokeStyle = '#fff'; c.lineWidth = 4; rr(c, x, y, w, h, 18); c.fill(); c.stroke(); };
const puff = (c, x, y, lt, t0, d = .9, s = 1, col = '120,120,120') => { const u = K.seg(lt, t0, t0 + d); if (u <= 0 || u >= 1) return; for (let k = 0; k < 6; k++) { const a = k * 1.05, r = (18 + 50 * u) * s; c.fillStyle = `rgba(${col},${.5 * (1 - u)})`; c.beginPath(); c.arc(x + Math.cos(a) * 50 * u * s, y - 10 - Math.abs(Math.sin(a)) * 60 * u * s, r, 0, 7); c.fill(); } };
const hourglass = (c, x, y, s, lt) => { const f = Math.floor(lt / 2.2), u = (lt % 2.2) / 2.2, rot = u > .8 ? (u - .8) / .2 * Math.PI : 0; c.save(); c.translate(x, y); c.scale(s, s); c.rotate(rot); c.fillStyle = '#8a5a2a'; c.fillRect(-34, -64, 68, 10); c.fillRect(-34, 54, 68, 10); c.fillStyle = 'rgba(220,240,255,.5)'; c.beginPath(); c.moveTo(-26, -54); c.lineTo(26, -54); c.lineTo(4, 0); c.lineTo(26, 54); c.lineTo(-26, 54); c.lineTo(-4, 0); c.closePath(); c.fill(); ink(c, 2.5);
  const k = Math.min(1, u / .8); c.fillStyle = '#e8c070'; c.beginPath(); c.moveTo(-20 * (1 - k), -46 + 40 * k); c.lineTo(20 * (1 - k), -46 + 40 * k); c.lineTo(2, -4); c.lineTo(-2, -4); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-24, 52); c.lineTo(24, 52); c.lineTo(10 * (1 - k) + 2, 52 - 40 * k); c.lineTo(-10 * (1 - k) - 2, 52 - 40 * k); c.closePath(); c.fill(); c.restore(); };
for (const n of ['telegraph_office', 'chart', 'lecture', 'studio', 'lab_wb', 'seabed', 'space_globe', 'title']) K.load(n, PL + n + '.jpg');
endTitle(5);

window.SHOTS = [
  // 6.0 1858 telegraph office: clerk taps the key slowly, hourglass flips, the cable fizzles out in smoke
  { plate: 'telegraph_office', cam: { z: [1.3, 1.5], x: [1280, 1300], y: [800, 860], ease: E.io }, bed: [['night_loop', .06], ['fire_loop', .04]], light: { dir: 1, key: 'rgba(255,200,120,.18)' },
    init: S => { const tSl = at(S, 'slower.'), tEi = at(S, 'eighteen'), tQu = at(S, 'Queen'), tNi = at(S, 'ninety-eight'), tSi = at(S, 'sixteen'), tWe = at(S, 'weeks'), tDe = at(S, 'dead.');
      S.D.figs = [{ x: 1180, y: 1250, s: 1.12, ...UC.CLERK(), facing: 1, mood: 'neutral', pose: 'reach', anim: (o, lt) => { o.lean = 6 + (lt > tQu && lt < tDe ? Math.max(0, Math.sin(lt * 4)) * 6 : 0); if (lt > tSi) o.mood = 'neutral'; if (lt > tDe) { o.pose = 'shrug'; o.mood = 'shock'; o.lean = 0; } } }];
      S.D.live = [(c, lt) => { for (const [x, y] of [[600, 430], [1960, 430]]) TW.glow(c, x, y, 220, '255,200,120', .4 + .06 * Math.sin(lt * 9 + x)); const a = lt * .5; c.strokeStyle = '#1a1a1a'; c.lineWidth = 5; c.beginPath(); c.moveTo(1280, 320); c.lineTo(1280 + Math.sin(a) * 50, 320 - Math.cos(a) * 50); c.moveTo(1280, 320); c.lineTo(1280 + Math.sin(a / 12) * 32, 320 - Math.cos(a / 12) * 32); c.stroke(); }];
      S.D.front = [(c, lt) => { // telegraph table in front with brass key, hourglass and the cable going out the floor
        c.fillStyle = '#5a3a22'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, 1290, 1060, 380, 26, 4); c.fill(); c.stroke(); c.fillRect(1310, 1086, 20, 164); c.fillRect(1630, 1086, 20, 164);
        const tap = lt > tQu && lt < tDe && Math.sin(lt * 4) > .4; c.fillStyle = '#b8862a'; rr(c, 1340, 1040, 120, 20, 4); c.fill(); ink(c, 2.5); c.save(); c.translate(1360, 1036); c.rotate(tap ? .08 : -.04); c.fillStyle = '#d8a83a'; rr(c, 0, -10, 110, 10, 4); c.fill(); ink(c, 2); c.fillStyle = '#1a1a1a'; c.beginPath(); c.arc(104, -14, 10, 0, 7); c.fill(); c.restore();
        hourglass(c, 1570, 990, .9, Math.max(0, lt - tSi + 3));
        const dead = K.seg(lt, tDe, tDe + .3); c.strokeStyle = dead > 0 ? '#3a3a3a' : `rgba(${200 + 55 * (tap ? 1 : 0)},180,90,1)`; c.lineWidth = 8; c.beginPath(); c.moveTo(1450, 1060); c.quadraticCurveTo(1700, 1200, 1900, 1290); c.lineTo(2600, 1300); c.stroke();
        if (lt > tWe) { const f = Math.sin(lt * 30) > 0 && lt < tDe; if (f) TW.glow(c, 1900, 1290, 80, '255,220,120', .8); } puff(c, 1900, 1290, lt, tDe, 1.8, 1.4, '90,90,90'); }];
      S.D.over = [(c, lt) => tag(c, '1858', 300, 90, lt, tEi, 99, 44),
        (c, lt) => card(c, '98 WORDS', lt, { at: tNi, x: 900, y: 90, px: 44, rot: -1, bg: '#fff', until: 99 }),
        (c, lt) => { if (lt < tSi) return; K.counter(c, 0, 16, lt, { at: tSi, dur: 1.6, x: 1420, y: 100, px: 70, pre: '~', post: ' HOURS' }); },
        (c, lt) => card(c, 'CABLE DEAD WITHIN WEEKS', lt, { at: tDe - .2, x: 960, y: 200, px: 40, rot: 2, bg: '#e2342e', color: '#fff', until: 99 })];
      S.D.sfx = [[tSl, 'tick', .2], [tEi, 'pop', .3], [tQu, 'tick', .3], [tQu + .8, 'tick', .3], [tQu + 1.6, 'tick', .3], [tNi, 'paper', .25], [tSi, 'creak', .2], [tWe, 'tension', .2], [tDe, 'thud', .35], [tDe + .1, 'whoosh_soft', .3]]; } },

  // 6.1 speed ladder: 16 hours -> 280 Mbps (1988) -> 1 quadrillion (2025); digits overflow and the camera tilts up
  { plate: 'chart', cam: { z: [1.15, 1.15], x: [1280, 1280], y: [820, 600], ease: E.io }, bed: [['hum_loop', .07]], light: { dir: 1, key: 'rgba(160,200,255,.14)' },
    init: S => { const tNi = at(S, 'nineteen'), tTw = at(S, 'two'), tMi = at(S, 'million'), tTf = at(S, 'twenty'), tEx = at(S, 'experimental'), tQu = at(S, 'quadrillion.');
      S.D.live = [(c, lt) => { for (let k = 0; k < 26; k++) TW.sparkle(c, (k * 331) % 2560, (k * 197) % 1440, lt * .4 + k, .3);
        UC.ladder(c, 280, 470, [{ label: '1858 TELEGRAPH', v: .1, txt: '~0.1 bit/s' }, { label: '1988 FIBRE', v: 2.8e8, txt: '280 MILLION/s', col: '#3a8aff' }, { label: '2025 EXPERIMENT', v: 1e15, txt: '1 QUADRILLION/s', col: '#f2c14a' }], Math.min(1, K.seg(lt, .3, tQu + 1)), { w: 1500, rowH: 150, log: true });
        if (lt > tQu) { const u = K.seg(lt, tQu, tQu + 2); c.save(); c.globalAlpha = Math.min(1, u * 2); txt(c, '1,000,000,000,000,000', 1280, 420 - u * 160, 130, '#fff', 'center', 'Anton'); c.restore(); } }];
      S.D.over = [(c, lt) => tag(c, '1988', 260, 120, lt, tNi, tTf, 44), (c, lt) => tag(c, '2025', 260, 120, lt, tTf, 99, 44),
        (c, lt) => { if (lt < tTw || lt > tEx) return; K.counter(c, 0, 280, lt, { at: tTw, dur: 1.4, x: 1300, y: 110, px: 70, post: ' MILLION BITS/SEC' }); },
        (c, lt) => card(c, '1 QUADRILLION BITS/SEC', lt, { at: tQu - .3, x: 1260, y: 110, px: 48, rot: -1, bg: GOLD, until: 99 })];
      S.D.sfx = [[.3, 'riser', .2], [tNi, 'pop', .3], [tTw, 'coins_cascade', .15], [tMi, 'chime', .25], [tTf, 'pop', .3], [tEx, 'riser', .25], [tQu, 'swell', .35], [tQu + .2, 'coins_cascade', .2]]; } },

  // 6.2 Shannon: 1940s mathematician writes a short formula; a glass ceiling appears and the top bar bonks it
  { plate: 'lecture', cam: { z: [1.3, 1.42], x: [1250, 1300], y: [700, 680], ease: E.io }, bed: [['office_loop', .05]], light: { dir: 1, key: 'rgba(255,240,210,.15)' },
    init: S => { const tCe = at(S, 'ceiling.'), tFo = at(S, 'forties,'), tMa = at(S, 'mathematician'), tWo = at(S, 'worked'), tNo = at(S, 'noise'), tEn = at(S, 'Engineers'), tLi = at(S, 'limit.');
      S.D.figs = [{ x: 1180, y: 1180, s: 1.15, ...UC.PROFESSOR(), facing: -1, mood: 'neutral', anim: (o, lt) => { o.lean = Math.sin(lt * 1.2) * 2; if (lt > tWo && lt < tNo + 1) { o.pose = 'reach'; o.lean = 4 + Math.sin(lt * 8) * 3; } else if (lt > tNo + 1) { o.pose = 'present'; o.facing = 1; o.mood = 'smug'; } } }];
      S.D.live = [(c, lt) => { const s = 'C = B log₂(1 + S/N)', n = Math.floor(s.length * K.seg(lt, tWo, tNo + .8)); c.save(); c.font = '84px Oswald'; c.fillStyle = '#2a3a8a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s.slice(0, n), 880, 470); c.restore(); if (lt > tNo + .8) { txt(c, 'MAX = BANDWIDTH × SIGNAL vs NOISE', 880, 600, 34, '#a02a2a', 'center', 'Oswald'); }
        // projector screen: bar vs glass ceiling
        const bx = 1730, by = 300, bw = 560, bh = 440, ga = K.seg(lt, tCe - .2, tCe + .4), bar = Math.min(.9, .2 + .7 * K.seg(lt, tEn, tLi)) + (lt > tLi ? -.03 * Math.abs(Math.sin((lt - tLi) * 10)) * Math.exp(-(lt - tLi) * 2) : 0);
        c.fillStyle = '#3a8aff'; c.strokeStyle = INK; c.lineWidth = 3; rr(c, bx + 200, by + bh - bar * (bh - 40), 160, bar * (bh - 40), 6); c.fill(); c.stroke();
        c.globalAlpha = ga; c.fillStyle = 'rgba(160,220,255,.45)'; c.fillRect(bx + 20, by + 40, bw - 40, 18); c.strokeStyle = '#4aa8d8'; c.lineWidth = 3; c.strokeRect(bx + 20, by + 40, bw - 40, 18); txt(c, 'THE LIMIT', bx + bw / 2, by + 90, 30, '#2a5a8a', 'center', 'Anton'); c.globalAlpha = 1; if (lt > tLi && lt < tLi + .6) txt(c, 'BONK', bx + 420, by + 140, 40, '#e2342e', 'center', 'Anton'); }];
      S.D.over = [(c, lt) => tag(c, '1940s', 260, 90, lt, tFo, 99, 40), (c, lt) => card(c, 'THE SHANNON LIMIT', lt, { at: tMa, x: 960, y: 90, px: 48, rot: -1, bg: GOLD, until: 99 }),
        (c, lt) => card(c, 'ONE STRAND: CLOSE TO THE LIMIT', lt, { at: tEn, x: 1000, y: 180, px: 34, rot: 1, bg: '#fff', until: 99 })];
      S.D.sfx = [[tCe, 'thud', .25], [tFo, 'pop', .3], [tWo, 'scrape', .25], [tWo + .8, 'scrape', .25], [tWo + 1.6, 'scrape', .2], [tNo, 'drone', .15], [tEn, 'riser', .2], [tLi, 'hit', .4]]; } },

  // 6.3 cutaway: fibre pairs inside the core multiply from 4 to 24 like seeds in a pod
  { plate: 'studio', cam: { z: [1.2, 1.32], x: [1280, 1280], y: [720, 700], ease: E.io }, bed: [['hum_loop', .07]], light: { dir: 1, key: 'rgba(140,200,255,.1)' },
    init: S => { const tCr = at(S, 'creative.'), tOl = at(S, 'Older'), tFo = at(S, 'four'), tNe = at(S, 'New'), tTw = at(S, 'twelve,'), tEi = at(S, 'eighteen,'), tTf = at(S, 'twenty-four.');
      const N = lt => lt < tFo ? 0 : lt < tNe ? 4 + 2 * K.seg(lt, tFo + .6, tFo + .9) : lt < tTw ? 6 : lt < tEi ? 12 : lt < tTf ? 18 : 24;
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(4,10,22,.82)'; c.fillRect(0, 0, 2560, 1440); for (let k = 0; k < 30; k++) TW.sparkle(c, (k * 331) % 2560, (k * 197) % 1440, lt * .4 + k, .3);
        const cx = 1560, cy = 700; c.fillStyle = '#1e2228'; c.beginPath(); c.arc(cx, cy, 420, 0, 7); c.fill(); ink(c, 6); c.fillStyle = '#7a7e88'; c.beginPath(); c.arc(cx, cy, 360, 0, 7); c.fill(); ink(c, 4); c.fillStyle = '#c87a3a'; c.beginPath(); c.arc(cx, cy, 300, 0, 7); c.fill(); ink(c, 4); c.fillStyle = '#0e1622'; c.beginPath(); c.arc(cx, cy, 250, 0, 7); c.fill(); ink(c, 3);
        const n = Math.floor(N(lt)), cols = ['#3a8aff', '#ff8a2a', '#3adc6a', '#a0522d', '#c8ccd2', '#fff', '#e2342e', '#1a1a1a', '#f2c14a', '#a050e0', '#ff7ac8', '#4ad8e8'];
        for (let i = 0; i < n; i++) { const ring = i < 6 ? 0 : i < 14 ? 1 : 2, idx = ring === 0 ? i : ring === 1 ? i - 6 : i - 14, cnt = ring === 0 ? 6 : ring === 1 ? 8 : 10, r = [70, 140, 205][ring], a = idx / cnt * Math.PI * 2 + ring * .3 + lt * .05;
          const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; c.fillStyle = cols[i % 12]; for (const d of [-13, 13]) { c.beginPath(); c.arc(x + d * Math.cos(a + 1.57), y + d * Math.sin(a + 1.57), 12, 0, 7); c.fill(); ink(c, 2); } TW.glow(c, x, y, 40, '200,240,255', .25); }
        c.save(); c.font = '120px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 16; c.strokeStyle = INK; const s = n ? `${Math.ceil(n)} PAIRS` : ''; c.strokeText(s, 640, 700); c.fillStyle = '#fff'; c.fillText(s, 640, 700); c.restore(); }];
      S.D.over = [(c, lt) => card(c, '4 TO 24 FIBRE PAIRS', lt, { at: tCr, x: 960, y: 80, px: 48, rot: -1, bg: GOLD, until: 99 }),
        (c, lt) => card(c, lt < tNe ? 'OLDER CABLES' : 'NEW CABLES', lt, { at: tOl, x: 420, y: 330, px: 36, rot: 1, bg: '#fff', until: 99 })];
      S.D.sfx = [[tCr, 'whoosh_soft', .3], [tFo, 'pop', .3], [tFo + .7, 'pop', .3], [tTw, 'pop', .35], [tEi, 'pop', .35], [tTf, 'pop', .4], [tTf + .2, 'chime', .3]]; } },

  // 6.4 hollow core vs glass: light races faster through air; then a 19-core honeycomb lights up one by one
  { plate: 'lab_wb', cam: { z: [1.2, 1.35], x: [1280, 1300], y: [720, 700], ease: E.io }, bed: [['hum_loop', .07]], light: { dir: 1, key: 'rgba(200,230,255,.12)' },
    init: S => { const tHo = at(S, 'hollow,'), tAi = at(S, 'air'), tFa = at(S, 'faster.'), tCr = at(S, 'cram'), tSt = at(S, 'strand.'), tRe = at(S, 'record'), tNi = at(S, 'nineteen');
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(6,12,24,.8)'; c.fillRect(0, 0, 2560, 1440); for (let k = 0; k < 30; k++) TW.sparkle(c, (k * 331) % 2560, (k * 197) % 1440, lt * .4 + k, .3);
        const a1 = 1 - K.seg(lt, tCr - .3, tCr + .3); if (a1 > 0) { c.save(); c.globalAlpha = a1; txt(c, 'GLASS CORE', 340, 430, 40, '#9ad8ff', 'left', 'Anton'); UC.fibre(c, 340, 2220, 540, 140, lt, { speed: .3 }); if (lt > tHo) { txt(c, 'HOLLOW CORE (AIR)', 340, 760, 40, GOLD, 'left', 'Anton'); UC.fibre(c, 340, 2220, 870, 140, lt, { hollow: true, speed: .45 }); } if (lt > tFa) txt(c, 'FASTER ➜', 2220, 760, 44, '#7aff9a', 'right', 'Anton'); c.restore(); }
        const a2 = K.seg(lt, tCr - .3, tCr + .3); if (a2 > 0) { c.save(); c.globalAlpha = a2; const cx = 1560, cy = 700; c.fillStyle = '#c8e8f8'; c.beginPath(); c.arc(cx, cy, 330, 0, 7); c.fill(); ink(c, 6); const P = [[0, 0]]; for (let k = 0; k < 6; k++) P.push([Math.cos(k * Math.PI / 3) * 110, Math.sin(k * Math.PI / 3) * 110]); for (let k = 0; k < 12; k++) { const r = k % 2 ? 190 : 220, a = k * Math.PI / 6; P.push([Math.cos(a) * r, Math.sin(a) * r]); }
          P.forEach(([x, y], i) => { const on = K.seg(lt, tRe + i * .12, tRe + i * .12 + .2); c.fillStyle = on > 0 ? `rgba(255,${200 + 55 * on},${80 + 100 * on},1)` : '#5a7a8a'; c.beginPath(); c.arc(cx + x, cy + y, 34, 0, 7); c.fill(); ink(c, 2.5); if (on > 0) TW.glow(c, cx + x, cy + y, 70, '255,230,140', .4 * on); });
          const n = P.filter((_, i) => lt > tRe + i * .12).length; c.save(); c.font = '110px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 14; c.strokeStyle = INK; c.strokeText(`${n} CORES`, 640, 700); c.fillStyle = '#fff'; c.fillText(`${n} CORES`, 640, 700); c.restore(); c.restore(); } }];
      S.D.over = [(c, lt) => card(c, 'HOLLOW CORE', lt, { at: tHo, x: 960, y: 80, px: 48, rot: -1, bg: GOLD, until: tCr }), (c, lt) => card(c, '19 CORES IN ONE HAIR', lt, { at: tCr, x: 960, y: 80, px: 48, rot: 1, bg: GOLD, until: 99 })];
      S.D.sfx = [[tHo, 'whoosh', .3], [tAi, 'whoosh_soft', .3], [tFa, 'chime', .3], [tCr, 'pop', .3], [tRe, 'tick', .3], [tNi, 'riser', .2], [tNi + 1.5, 'chime', .35]]; } },

  // 6.5 seabed: the frogman sits on a rock with bolt-cutters on his lap; the repair ship's hull slides over; ROV lifts the cut cable; SNIPS 22
  { plate: 'seabed', cam: { z: [1.7, 1.35], x: [1150, 1280], y: [980, 880], ease: E.io }, bed: [['ocean_loop', .1]], light: { dir: 1, key: 'rgba(120,220,255,.12)' },
    init: S => { const tYo = at(S, 'you,'), tFo = at(S, 'found'), tCu = at(S, 'cut'), tSh = at(S, 'shrugged.'), tRo = at(S, 'road,'), tSa = at(S, 'sail,'), tHa = at(S, 'hairnet'), tGl = at(S, 'glued');
      S.D.figs = [{ x: 1000, y: 1215, s: .95, ...UC.FROGMAN('dive'), pose: 'sit', facing: 1, mood: 'neutral', anim: (o, lt) => { o.lean = Math.sin(lt * 1.2) * 2; if (lt > tSh) { o.mood = 'neutral'; o.lean = 10 + Math.sin(lt * 1.2) * 2; } if (lt > tGl) o.mood = 'happy'; } }];
      S.D.live = [(c, lt) => { const lift = E.io(K.seg(lt, tSa, tHa + 1)); c.fillStyle = '#3a4a52'; c.beginPath(); c.ellipse(1000, 1215, 120, 70, 0, Math.PI, 0); c.fill(); ink(c, 3);
        UC.cable(c, -100, 1200, 1450, 1205 - lift * 60, lt, { w: 20, sag: -lift * 140 }); UC.cable(c, 1520, 1205 - lift * 60, 2700, 1200, lt, { w: 20, sag: -lift * 140, flow: lt > tRo ? 2 : 0 });
        if (lt > tRo - 1) { const x = 1460 + 40 * Math.sin(lt), y = 1120 - lift * 300 - 40 * (1 - K.seg(lt, tRo - 1, tRo)); UC.rov(c, x + 40, y - 60, .7, lt, lift > 0 ? .1 : .8); UC.bubbles(c, x - 40, y - 80, lt, 6); }
        const sx = -600 + K.seg(lt, tSa - 1, tSa + 6) * 3400; c.fillStyle = 'rgba(0,10,20,.35)'; c.beginPath(); c.ellipse(sx, 230, 700, 90, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(10,20,30,.85)'; c.beginPath(); c.moveTo(sx - 620, 150); c.lineTo(sx + 600, 150); c.quadraticCurveTo(sx + 650, 210, sx + 520, 250); c.lineTo(sx - 560, 250); c.closePath(); c.fill(); }];
      S.D.front = [(c, lt) => { UC.cutters(c, 1050, 1080, .22, .2 + .1 * Math.sin(lt), .1); UC.bubbles(c, 1080, 900, lt, lt > tSh && lt < tSh + 2 ? 10 : 3); }];
      S.D.over = [(c, lt) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); UC.godrays(c, lt, .5); UC.snow(c, lt, 50); UC.marine(c, lt, 6); c.restore(); }, (c, lt) => UC.snipHUD(c, SNIPS, lt),
        (c, lt) => card(c, 'FOUND IT · CUT IT', lt, { at: tFo, x: 760, y: 90, px: 40, rot: -1, bg: '#fff', until: tSh }), (c, lt) => card(c, 'THE INTERNET SHRUGGED', lt, { at: tSh - .3, x: 760, y: 90, px: 48, rot: 1, bg: GOLD, until: 99 }),
        (c, lt) => card(c, 'DATA REROUTED · SHIP SAILS · GLASS GLUED', lt, { at: tRo, x: 760, y: 180, px: 32, rot: -1, bg: '#fff', until: 99 })];
      S.D.sfx = [[tYo, 'breath', .3], [tFo, 'pop', .25], [tCu, 'scrape', .3], [tSh, 'whoosh_soft', .3], [tRo, 'chime', .25], [tSa, 'drone', .2], [tSa + .5, 'hum_loop', .05], [tHa, 'pop', .2], [tGl, 'chime', .3]]; } },

  // 6.6 pull back to the night globe, cables glowing like veins; a phone in the foreground plays a video
  { plate: 'space_globe', cam: { z: [1.9, 1.0], x: [1900, 1280], y: [800, 720], ease: E.io }, bed: [['hum_loop', .06], ['drone', .04]], light: { dir: 1, key: 'rgba(160,200,255,.1)' },
    init: S => { const tVi = at(S, 'video'), tIn = at(S, 'instantly'), tPl = at(S, 'planet,'), tRe = at(S, 'remember:'), tHo = at(S, 'hose'), tFl = at(S, 'floor,'), tHu = at(S, 'hundred'), tAl = at(S, 'alive.');
      const AR = [[1500, 600, 1900, 420, 2300, 700], [1450, 900, 1850, 1050, 2350, 880], [1600, 400, 2000, 300, 2350, 500], [1350, 760, 1800, 700, 2200, 1150], [1700, 1250, 2000, 1100, 2400, 1000]];
      S.D.live = [(c, lt) => { c.save(); c.beginPath(); c.arc(1900, 760, 620, 0, 7); c.clip(); AR.forEach(([a, b, d, e, f, g], i) => { c.strokeStyle = `rgba(120,230,255,${.5 + .3 * Math.sin(lt * 2 + i)})`; c.lineWidth = 6; c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo(d, e, f, g); c.stroke(); const u = (lt * .25 + i * .2) % 1, x = (1 - u) * (1 - u) * a + 2 * u * (1 - u) * d + u * u * f, y = (1 - u) * (1 - u) * b + 2 * u * (1 - u) * e + u * u * g; TW.glow(c, x, y, 50, '200,250,255', .9); }); c.restore(); for (let k = 0; k < 30; k++) TW.sparkle(c, (k * 331) % 2560, (k * 197) % 1440, lt * .4 + k, .35); }];
      S.D.over = [(c, lt) => { const a = E.out(K.seg(lt, .2, 1)); c.save(); c.translate(-300 * (1 - a), 0); c.fillStyle = '#16161c'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, 150, 260, 330, 620, 40); c.fill(); c.stroke(); c.fillStyle = '#0a2a44'; rr(c, 170, 300, 290, 540, 20); c.fill();
          const ld = K.seg(lt, tVi, tIn); c.fillStyle = '#e2342e'; rr(c, 190, 400, 250, 150, 10); c.fill(); if (ld < 1) { c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.arc(315, 475, 30, lt * 6, lt * 6 + 4.5); c.stroke(); } else { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(300, 450); c.lineTo(340, 475); c.lineTo(300, 500); c.fill(); for (let k = 0; k < 5; k++) { c.fillStyle = `hsl(${(lt * 80 + k * 50) % 360},70%,60%)`; c.fillRect(200 + k * 46, 580, 36, 36 + 20 * Math.sin(lt * 5 + k)); } }
          c.fillStyle = '#334'; c.fillRect(190, 560, 250, 6); c.fillStyle = '#e2342e'; c.fillRect(190, 560, 250 * ld, 6); txt(c, ld >= 1 ? 'LOADED' : 'LOADING…', 315, 700, 30, '#fff', 'center', 'Anton'); c.restore(); },
        (c, lt) => card(c, 'THROUGH A HOSE ON THE SEABED', lt, { at: tHo - .2, x: 1180, y: 90, px: 46, rot: -1, bg: GOLD, until: 99 }),
        (c, lt) => card(c, '+ A FEW HUNDRED PEOPLE WHO KEEP IT ALIVE', lt, { at: tHu - .3, x: 1180, y: 180, px: 34, rot: 1, bg: '#fff', until: 99 })];
      S.D.sfx = [[tVi, 'pop', .25], [tIn, 'chime', .35], [tPl, 'whoosh_soft', .3], [tRe, 'swell', .25], [tHo, 'chime', .25], [tFl, 'hum_loop', .04], [tHu, 'riser', .15], [tAl, 'swell', .3]]; } },

  // 6.7 end card: clean 5 s, no VO, no subtitles, slow drift; subscribe card
  { plate: 'title', cam: { z: [1.2, 1.26], x: [1300, 1260], y: [720, 710] }, bed: [['hum_loop', .05]], sub: 'off', light: {},
    init: S => { S.D.live = [(c, lt) => { for (let k = 0; k < 20; k++) TW.sparkle(c, (k * 331) % 2560, (k * 197) % 1440, lt * .3 + k, .4 + .2 * Math.sin(lt * .5 + k)); c.strokeStyle = `rgba(120,230,255,${.35 + .1 * Math.sin(lt)})`; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 1250); c.quadraticCurveTo(1280, 1150, 2560, 1270); c.stroke(); }];
      S.D.over = [(c, lt) => { const a = K.seg(lt, .2, 1.2); c.save(); c.globalAlpha = a; txt(c, 'STORMI EXPLAIN EVERYTHING', 960, 420, 84, '#f2d06a', 'center', 'Anton'); c.fillStyle = '#c8302a'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, 760, 500, 400, 100, 20); c.fill(); c.stroke(); txt(c, '▶ SUBSCRIBE', 960, 552, 52, '#fff', 'center', 'Anton'); c.restore(); }]; } },
];
