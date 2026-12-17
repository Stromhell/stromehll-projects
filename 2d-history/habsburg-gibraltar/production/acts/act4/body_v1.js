// HB act 4 - The bill: 2009 study tree, 9 of 11 marriages, big blood meter king by king, child survival candles, Victoria + Albert, the stacked tower.
// Plates: library (x2), chart, old_palace, westminster, mansion.
for (const n of ['library', 'chart', 'old_palace', 'westminster', 'mansion']) K.load(n, PL + n + '.jpg');
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const ntag = (c, x, y, text, a = 1, o = {}) => { a = K.clamp(a); if (a <= 0) return; const px = o.px ?? 34; c.save(); c.globalAlpha = Math.min(1, a * 1.4); c.translate(x, y); c.scale(.7 + .3 * a, .7 + .3 * a);
  c.font = `${px}px Anton`; const w = c.measureText(text).width + px * .9, h = px * 1.45; c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, -w / 2 + 4, -h / 2 + 5, w, h, h / 2); c.fill();
  c.fillStyle = o.bg || GOLD; rr(c, -w / 2, -h / 2, w, h, h / 2); c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); txt(c, text, 0, 2, px, o.col || INK, 'center', 'Anton'); c.restore(); };
const nameOn = (lt, t0, d = 3.2) => pop(lt, t0, .4) * (1 - K.seg(lt, t0 + d, t0 + d + .4));
const tagOn = (lt, t0, t1 = 99) => K.seg(lt, t0, t0 + .35) * (1 - K.seg(lt, t1, t1 + .3));
const dust = (c, lt, n, col, x0, w, y0, h) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * 14 * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.12 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
const MC = (v, o = {}) => (c, lt) => HB.meterCorner(c, lt, typeof v === 'function' ? v(lt) : v, o);
// gallery dressing: cover the plate's 4 blob paintings + extra ancestors
const GAL = [[210, 240, 230, 300, HB.CHARLES5], [480, 240, 170, 230, HB.PHILIP2], [1490, 240, 170, 230, HB.JOANNA], [1790, 240, 230, 300, HB.PHILIP_H], [300, 560, 200, 250, HB.PHILIP4], [620, 560, 180, 230, HB.MARIANA], [1300, 560, 180, 230, HB.ANNA], [1640, 580, 200, 250, HB.PHILIP2], [2000, 580, 200, 250, HB.CHARLES5], [2340, 560, 180, 230, HB.JOANNA]];
const KINGS = [['PHILIP I', .025, HB.PHILIP_H], ['CHARLES V', .037, HB.CHARLES5], ['PHILIP II', .123, HB.PHILIP2], ['PHILIP III', .218, HB.PHILIP4], ['PHILIP IV', .115, HB.PHILIP4], ['CHARLES II', .254, HB.CHARLES]];
const screenBox = (c, x, y, w, h, lt, body) => { c.save(); c.fillStyle = '#0c0c12'; c.strokeStyle = INK; c.lineWidth = 8; rr(c, x - 14, y - 14, w + 28, h + 28, 10); c.fill(); c.stroke(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = '#122034'; c.fillRect(x, y, w, h); body(c); c.fillStyle = `rgba(255,255,255,${.04 + .03 * Math.sin(lt * 13)})`; c.fillRect(x, y + ((lt * 90) % h), w, 8); c.restore(); TW.glow(c, x + w / 2, y + h / 2, w * .7, '140,190,255', .14 + .03 * Math.sin(lt * 7)); };
const candleRow = (c, x0, y, n, dx, s, outT, lt) => { for (let i = 0; i < n; i++) HB.candle(c, x0 + i * dx, y, s, outT[i] == null ? 1 : 1 - K.seg(lt, outT[i], outT[i] + 1.2), null, lt + i); };

window.SHOTS = [
  // 4.00 library: two geneticists at a big screen, tree grows to 16 levels, counters roll, 2009 STUDY
  { plate: 'library', cam: { z: [1.28, 1.44], x: [1240, 1310], y: [860, 880] }, bed: [['office_loop', .05], ['hum_loop', .05]], light: { dir: 1, key: 'rgba(190,215,255,.12)' },
    init: S => { const tNi = at(S, 'nine,'), tGe = at(S, 'geneticists'), tTr = at(S, 'tree:'), tSi = at(S, 'sixteen'), tTh = at(S, 'three'), tPe = at(S, 'people.'), FL = 1250, X = 760, Y = 260, W = 1040, H = 600;
      const lev = lt => 16 * K.seg(lt, tTr - .3, tSi + .8);
      S.D.live = [(c, lt) => { screenBox(c, X, Y, W, H, lt, cc => { const L = lev(lt); for (let l = 0; l < Math.ceil(L); l++) { const y = Y + H - 40 - l * 34, n = Math.min(2 ** l, 64), a = K.clamp(L - l); cc.globalAlpha = a; for (let k = 0; k < n; k++) { const x = X + 40 + (W - 80) * (k + .5) / n; cc.fillStyle = l === 0 ? '#ff5050' : '#f2c14a'; cc.fillRect(x - Math.max(2, 14 - l), y - 6, Math.max(4, 28 - 2 * l), 12); if (l > 0) { cc.strokeStyle = 'rgba(242,193,74,.5)'; cc.lineWidth = 2; cc.beginPath(); cc.moveTo(x, y + 6); cc.lineTo(X + 40 + (W - 80) * (Math.floor(k / 2) + .5) / Math.min(2 ** (l - 1), 64), y + 28); cc.stroke(); } } } cc.globalAlpha = 1; }); }];
      S.D.figs = [{ x: -200, y: FL, s: 1.5, ...HB.SCIENTIST(0), facing: 1, mood: 'neutral', walk: { x0: -200, x1: 600, t0: 0, dur: 1.6 }, talk: [tTr, tSi + .5], anim: (o, lt) => { if (lt > tTr) o.arms = () => ({ shR: 120, elR: -10, handR: 'point' }); if (lt > tTh) o.mood = 'shock'; } },
        { x: 2700, y: FL, s: 1.45, ...HB.SCIENTIST(1), facing: -1, mood: 'neutral', walk: { x0: 2700, x1: 2060, t0: .2, dur: 1.6 }, anim: (o, lt) => { if (lt > 1.9) o.arms = () => ({ shR: 40 + 6 * Math.sin(lt * 5), elR: -110, shL: 30, elL: -100 }); if (lt > tPe) o.mood = 'happy'; } }];
      S.D.over = [MC(.254, { alpha: .7 }), (c, lt) => HB.tag(c, 230, 110, '2009 STUDY', K.seg(lt, tNi, tNi + .35), 'red'),
        (c, lt) => { const a = K.seg(lt, tSi - .3, tSi); if (a <= 0) return; c.save(); c.globalAlpha = a; JD.counter(c, 230, 230, 76, Math.round(lev(lt))); txt(c, 'GENERATIONS', 230, 290, 28, '#fff', 'center', 'Anton'); c.restore(); },
        (c, lt) => { const a = K.seg(lt, tTh - .6, tTh - .3); if (a <= 0) return; c.save(); c.globalAlpha = a; JD.counter(c, 230, 400, 76, Math.round(3000 * E.out(K.seg(lt, tTh - .6, tPe + .3)))); txt(c, '3,000+ PEOPLE', 230, 460, 28, '#fff', 'center', 'Anton'); c.restore(); }];
      S.D.sfx = [[.1, 'footsteps', .25], [tNi, 'pop', .2], [tGe, 'typing', .2], [tTr, 'riser', .15], [tSi, 'tick', .25], [tTh, 'coins_cascade', .15], [tPe, 'chime', .2]]; } },

  // 4.01 library (left framing): parchment board, 11 rings, 9 flip red, 9 OF 11
  { plate: 'library', cam: { z: [1.5, 1.66], x: [1000, 1080], y: [820, 840] }, bed: [['hum_loop', .05], ['office_loop', .03]], light: { dir: -1, key: 'rgba(255,220,170,.12)' },
    init: S => { const tEl = at(S, 'eleven'), tNi = at(S, 'nine'), tCl = at(S, 'close'), tTh = at(S, 'Third'), tCs = at(S, 'closer.'), FL = 1250;
      const F = [0, 1, 2, 3, 5, 6, 7, 8, 10], fT = i => tNi + F.indexOf(i) * .22;
      S.D.live = [(c, lt) => { c.save(); c.fillStyle = '#4a2e1a'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, 560, 360, 1000, 440, 14); c.fill(); c.stroke(); c.fillStyle = '#f2e4c0'; rr(c, 584, 384, 952, 392, 8); c.fill(); txt(c, 'SPANISH HABSBURG KING MARRIAGES', 1060, 430, 40, '#8a2a1a', 'center', 'Anton'); c.restore();
        for (let i = 0; i < 11; i++) { const a = E.back(K.seg(lt, tEl - .3 + i * .08, tEl + i * .08)); if (a <= 0) continue; const red = F.includes(i) && lt > fT(i), x = 640 + i * 84, y = 560; c.save(); c.translate(x, y); c.scale(a, a); HB.ring(c, 0, 0, 1.1, red ? '#c8262e' : '#e2b23a'); if (red) txt(c, '∞', 0, 64, 30, '#c8262e', 'center', 'Anton'); c.restore(); }
        if (lt > tCs) TW.glow(c, 1060, 560, 500, '255,60,60', .15 + .05 * Math.sin(lt * 4)); }];
      S.D.figs = [{ x: 2600, y: FL, s: 1.5, ...HB.SCIENTIST(0), facing: -1, mood: 'neutral', walk: { x0: 2600, x1: 1720, t0: 0, dur: 1.6 }, talk: [tTh, tCs + .4], anim: (o, lt) => { if (lt > tNi) o.arms = () => ({ shR: 120, elR: -10, handR: 'point' }); if (lt > tTh) o.mood = 'worried'; } }];
      S.D.over = [MC(.254, { alpha: .7 }), (c, lt) => ntag(c, 640, 640, '9 OF 11', pop(lt, tNi + 2, .4), { px: 70, bg: '#c8262e', col: '#fff' }), (c, lt) => ntag(c, 1100, 640, 'THIRD COUSINS OR CLOSER', tagOn(lt, tTh), { px: 40 })];
      S.D.sfx = [[.1, 'footsteps', .25], [tEl, 'pop', .2], ...F.map(i => [fT(i), 'tick', .25]), [tNi + 2, 'hit', .3], [tTh, 'paper', .2], [tCs, 'thud', .25]]; } },

  // 4.02 chart: BIG meter, king portraits along the bottom, needle steps per king, lands on Charles in red
  { plate: 'chart', cam: { z: [1.05, 1.22], x: [1280, 1340], y: [720, 700] }, bed: [['drone', .05], ['hum_loop', .04]], light: { dir: 1, key: 'rgba(120,170,255,.08)' },
    init: S => { const tEa = at(S, 'Each'), tFi = at(S, 'first'), tZe = at(S, 'zero'), tNe = at(S, 'needle'), tKi = at(S, 'king,'), tAf = at(S, 'after'), tWa = at(S, 'way'), tCh = at(S, 'Charles.');
      const T = [tZe, tNe, tKi, tAf, tWa, tCh];
      const val = lt => { let v = 0, prev = 0; T.forEach((t, i) => { if (lt > t) { v = HB.ease(lt, t, prev, KINGS[i][1], .5); } prev = KINGS[i][1]; }); return lt < tZe ? 0 : v; };
      S.D.live = [(c, lt) => dust(c, lt, 30, '160,200,255', 0, 2560, 0, 1440)];
      S.D.over = [(c, lt) => HB.meter(c, 960, 640, 2.4, val(lt), { big: 1, lt, kings: KINGS.filter((k, i) => lt > T[i]).map(([name, v]) => ({ name, v })), title: 'INBREEDING (2009 STUDY)' }),
        (c, lt) => KINGS.forEach(([n, v, f], i) => { const a = E.back(K.seg(lt, T[i] - .2, T[i] + .2)); if (a <= 0) return; const x = [170, 420, 670, 1250, 1500, 1750][i], on = lt > T[i] && (i === 5 || lt < T[i + 1]); c.save(); c.translate(x, 790); c.scale(a * .85, a * .85); HB.portrait(c, 0, 0, 170, 210, { look: (i === 5 ? f('boy') : f()).look, t: lt + i, glow: on ? .8 : 0 }); ntag(c, 0, 128, n + '  ' + v.toFixed(3), 1, { px: 22, bg: i === 5 ? '#c8262e' : GOLD, col: i === 5 ? '#fff' : INK }); c.restore(); }),
        (c, lt) => ntag(c, 960, 60, 'EACH KING GETS A NUMBER', tagOn(lt, tEa, tZe), { px: 36 })];
      S.D.sfx = [[tEa, 'whoosh_soft', .2], [tFi, 'pop', .2], ...T.map(t => [t, 'tick', .35]), [tCh, 'alarm', .15], [tCh + .1, 'hit', .3]]; } },

  // 4.03 old_palace split: palace nursery 10 candles, 5 go out; village panel 10 candles, 8 stay lit; RESEARCHERS' ESTIMATE
  { plate: 'old_palace', cam: { z: [1.3, 1.46], x: [1280, 1240], y: [880, 900] }, bed: [['night_loop', .04], ['hum_loop', .04]], light: { dir: -1, key: 'rgba(255,190,120,.12)' },
    init: S => { const tRe = at(S, 'researchers'), tBa = at(S, 'babies'), tHa = at(S, 'half'), tFi = at(S, 'first'), tOr = at(S, 'ordinary'), tVi = at(S, 'villages,'), tEi = at(S, 'eight'), tDi = at(S, 'did.'), FL = 1300;
      const outR = [null, tHa, null, tHa + .4, tHa + .8, null, tHa + 1.2, null, tHa + 1.6, null], outV = [null, null, tEi, null, null, null, null, tEi + .5, null, null];
      S.D.live = [(c, lt) => { TW.glow(c, 800, 1000, 500, '255,190,110', .2 + .04 * Math.sin(lt * 5)); HB.cradle(c, 720, FL, 1.2, .5 + .2 * Math.sin(lt * 2), lt); c.save(); c.fillStyle = '#4a2e1a'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, 520, 1060, 640, 30, 6); c.fill(); c.stroke(); c.fillRect(540, 1090, 24, FL - 1090); c.fillRect(1116, 1090, 24, FL - 1090); c.restore(); candleRow(c, 560, 1060, 10, 64, .8, outR, lt);
        const a = E.out(K.seg(lt, tOr - .5, tOr)); if (a > 0) { c.save(); c.globalAlpha = a; c.translate(1860, 860); c.scale(.8, .8); c.fillStyle = '#9ad0f0'; c.strokeStyle = INK; c.lineWidth = 8; rr(c, -420, -330, 840, 640, 16); c.fill(); c.stroke(); c.fillStyle = '#ffe070'; c.beginPath(); c.arc(260, -220, 60, 0, 7); c.fill(); c.fillStyle = '#7ab060'; c.fillRect(-412, 120, 824, 182);
          for (let i = 0; i < 4; i++) { const hx = -330 + i * 190; c.fillStyle = '#f0e0c0'; c.fillRect(hx, -20, 130, 140); c.strokeRect(hx, -20, 130, 140); c.fillStyle = '#b84a2a'; c.beginPath(); c.moveTo(hx - 15, -20); c.lineTo(hx + 65, -100); c.lineTo(hx + 145, -20); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#6a4a2a'; c.fillRect(hx + 50, 60, 30, 60); }
          c.fillStyle = '#5a3a24'; rr(c, -380, 230, 760, 24, 4); c.fill(); candleRow(c, -340, 230, 10, 76, .75, outV, lt); c.restore(); } }];
      S.D.figs = [{ x: 430, y: FL, s: 1.4, ...HB.NURSE(), facing: 1, mood: 'neutral', anim: (o, lt) => { o.lean = Math.sin(lt * 1.1) * 1.5; if (lt > tHa) o.mood = 'sad'; } }];
      S.D.over = [MC(.254, { alpha: .35 }), (c, lt) => HB.tag(c, 330, 110, "RESEARCHERS' ESTIMATE", K.seg(lt, tRe, tRe + .35), 'dark'), (c, lt) => ntag(c, 560, 230, 'ROYALS: ~5 IN 10 REACH AGE 1', tagOn(lt, tFi), { px: 34, bg: '#c8262e', col: '#fff' }), (c, lt) => ntag(c, 1360, 230, 'VILLAGES: ~8 IN 10', tagOn(lt, tEi), { px: 34, bg: '#7ab060', col: INK })];
      S.D.sfx = [[tRe, 'pop', .2], [tBa, 'heartbeat', .15], ...outR.filter(x => x != null).map(t => [t, 'breath', .12]), [tFi, 'tick', .2], [tOr - .4, 'whoosh_soft', .2], [tVi, 'birds_loop', .1], ...outV.filter(x => x != null).map(t => [t, 'breath', .1]), [tDi, 'chime', .2]]; } },

  // 4.04 westminster: Victoria + Albert walk in, name tiles, FIRST COUSINS 1840; big '?' cracks on 'break'
  { plate: 'westminster', cam: { z: [1.3, 1.46], x: [1280, 1340], y: [900, 920] }, bed: [['city_loop', .04], ['wind_loop', .03]], light: { dir: 1, key: 'rgba(220,230,255,.1)' },
    init: S => { const tPl = at(S, 'Plenty'), tVi = at(S, 'Victoria'), tFi = at(S, 'first'), tAl = at(S, 'Albert.'), tWh = at(S, 'why'), tBr = at(S, 'break?'), FL = 1330;
      S.D.live = [(c, lt) => { dust(c, lt, 24, '230,235,255', 300, 2000, 300, 900); }];
      S.D.figs = [{ x: -200, y: FL, s: 1.5, ...HB.VICTORIA(), facing: 1, mood: 'happy', walk: { x0: -200, x1: 1080, t0: tVi - 1.6, dur: 1.6 }, anim: (o, lt) => { if (lt > tWh) o.mood = 'worried'; } },
        { x: 2760, y: FL, s: 1.55, ...HB.ALBERT(), facing: -1, mood: 'happy', walk: { x0: 2760, x1: 1440, t0: tFi - 1.4, dur: 1.6 }, anim: (o, lt) => { if (lt > tAl + .3) o.pose = 'wave'; if (lt > tWh) { o.pose = 'shrug'; o.mood = 'worried'; } } }];
      S.D.over = [MC(.254, { alpha: .7 }), (c, lt) => ntag(c, 560, 260, 'QUEEN VICTORIA', nameOn(lt, tVi + .3), { px: 34 }), (c, lt) => ntag(c, 1300, 260, 'PRINCE ALBERT', nameOn(lt, tAl), { px: 34 }), (c, lt) => HB.tag(c, 930, 120, 'FIRST COUSINS, 1840', tagOn(lt, tFi, tWh), 'paper'), (c, lt) => ntag(c, 520, 120, 'PLENTY OF ROYALS MARRIED COUSINS', tagOn(lt, tPl, tVi), { px: 32 }),
        (c, lt) => { const a = E.back(K.seg(lt, tWh, tWh + .35)); if (a <= 0) return; const k = E.out(K.seg(lt, tBr, tBr + .5)); for (const sd of [-1, 1]) { c.save(); c.translate(940 + sd * 50 * k, 260 + 30 * k); c.rotate(sd * .2 * k); c.scale(a, a); c.beginPath(); c.rect(sd < 0 ? -200 : 0, -200, 200, 400); c.clip(); TW.txt(c, '?', 0, 0, 260, '#c8262e', 'center', 'Anton'); c.restore(); } }];
      S.D.sfx = [[tPl, 'pop', .15], [tVi - 1.5, 'footsteps', .25], [tFi - 1.3, 'footsteps', .2], [tFi, 'paper', .2], [tAl, 'chime', .2], [tWh, 'whoosh', .2], [tBr, 'paper_tear', .3], [tBr + .05, 'hit', .3]]; } },

  // 4.05 gallery: rings stack into a wobbly tower beside the big meter; needle swings to red and points at boy Charles; rock pulses
  { plate: 'mansion', cam: { z: [1.2, 1.38], x: [1240, 1300], y: [800, 840] }, bed: [['hum_loop', .06], ['tension', .04]], light: { dir: -1, key: 'rgba(255,170,140,.12)' },
    init: S => { const tRi = at(S, 'risk.'), tSt = at(S, 'stacked'), tTw = at(S, 'two'), tNe = at(S, 'needle'), tBo = at(S, 'boy'), tGi = at(S, 'Gibraltar.'), FL = 1250, TX = 760;
      const n = lt => Math.floor(14 * K.seg(lt, tSt - .3, tTw + .5)) + (lt > tRi - .5 ? 1 : 0);
      const GAL = [[210, 240, 230, 300, HB.CHARLES5], [480, 240, 170, 230, HB.PHILIP2], [1490, 240, 170, 230, HB.JOANNA], [1790, 240, 230, 300, HB.PHILIP_H], [2340, 560, 180, 230, HB.PHILIP4]];
      S.D.live = [(c, lt) => { TW.glow(c, 1280, 120, 900, '255,220,150', .15); GAL.forEach(([x, y, w, h, f], i) => HB.portrait(c, x, y, w, h, { look: f().look, t: lt + i })); dust(c, lt, 26, '255,220,190', 0, 2560, 100, 1000);
        const N = n(lt), wob = Math.sin(lt * 3) * .004 * N * (lt > tTw ? 1.6 : 1); for (let i = 0; i < N; i++) { const lean = wob * i * i * .8 + i * 1.5; HB.ring(c, TX + lean, FL - 30 - i * 30, 1.15, i === N - 1 ? '#f6d872' : '#e2b23a'); }
        const v = lt < tNe ? .123 : HB.ease(lt, tNe, .123, .28, .9) - .026 * K.seg(lt, tNe + .9, tNe + 1.4); HB.meter(c, 1280, 820, 1.25, v, { lt, title: 'CHARLES II' });
        const r = K.seg(lt, tGi - .4, tGi); if (r > 0) { c.save(); c.translate(2000, 1180); const p = r * (1 + .08 * Math.sin(lt * 6)); c.scale(.16 * p, .16 * p); HB.rock(c, 0, 0, 1, { era: 1704, flag: 0 }); c.restore(); TW.glow(c, 2000, 1140, 160, '255,200,80', .4 * r); } }];
      S.D.figs = [{ x: 2700, y: FL, s: 1.65, ...HB.CHARLES('boy'), facing: -1, mood: 'neutral', walk: { x0: 2700, x1: 1720, t0: tNe - 1.8, dur: 1.8 }, anim: (o, lt) => { if (lt > tBo) { o.mood = 'worried'; o.lean = -3 + Math.sin(lt * 1.3); } } }];
      S.D.over = [(c, lt) => ntag(c, 560, 170, 'ONE COUSIN MARRIAGE = A RISK', tagOn(lt, tRi - .6, tSt), { px: 36, bg: '#f4ead2' }), (c, lt) => ntag(c, 560, 170, 'STACKED FOR 200 YEARS', tagOn(lt, tSt, tBo), { px: 44, bg: '#c8262e', col: '#fff' }), (c, lt) => ntag(c, 1540, 500, 'WHO GETS GIBRALTAR?', tagOn(lt, tGi), { px: 36 })];
      S.D.sfx = [[tRi - .5, 'pop', .2], ...Array.from({ length: 14 }, (_, i) => [tSt - .3 + i * (tTw + .8 - tSt) / 14, 'tick', .18]), [tTw, 'creak', .25], [tNe, 'whoosh', .3], [tNe + .9, 'alarm', .15], [tBo - 1.8, 'footsteps', .25], [tGi, 'thud', .3], [tGi + .1, 'swell', .15]]; } },
];
