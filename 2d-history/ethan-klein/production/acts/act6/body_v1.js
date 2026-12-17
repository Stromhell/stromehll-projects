// EK act 6 - Seven Stories. Plates: studio (x3), podcast (x3), title (end card). Ends with endTitle(5).
for (const n of ['studio', 'podcast', 'title']) K.load(n, PL + n + '.jpg');
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
// word anchor with a fallback estimated from the word's place in the VO text
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const card = (c, t, lt, o = {}) => K.card(c, t, lt, Object.assign({}, o, { px: Math.min(52, o.px ?? 42), until: o.until ?? (o.at ?? 0) + 3.6 }));
const dateTag = (c, s, x, y, lt, t0, px = 40, until = 99) => { const a = E.back(K.seg(lt, t0, t0 + .35)) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.rotate(-.03); c.font = `${px}px Anton`; const w = c.measureText(s).width + 36; c.fillStyle = '#f4ead2'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -px * .75, w, px * 1.5, 6); c.fill(); c.stroke(); txt(c, s, 0, 0, px, '#8a2a1a', 'center', 'Anton'); c.restore(); };
const ntag = (c, name, x, y, lt, t0, px = 36, until = 99) => { const a = pop(lt, t0, .4) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.font = `${px}px Anton`; const w = c.measureText(name).width + px * .9, h = px * 1.45; c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -w / 2 + 6, -h / 2 + 6, w, h, 10); c.fill(); c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -h / 2, w, h, 10); c.fill(); c.stroke(); txt(c, name, 0, 2, px, INK, 'center', 'Anton'); c.restore(); };
const dust = (c, lt, n, col, x0, w, y0, h) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * 14 * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.12 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
const unscale = cc => { const m = cc.getTransform(); cc.setTransform(Math.hypot(m.a, m.b), 0, 0, Math.hypot(m.c, m.d), m.e, m.f); };
const seat = (c, x, FL, s, f = 1, col = '#3a3a48') => TW.chair(c, x, FL, FL - 63 * s, f, col);
const ease = (lt, t0, a, b, d = .8) => a + (b - a) * E.io(K.seg(lt, t0, t0 + d));
const ledStrip = (c, x0, x1, y, lt, col = [255, 80, 200]) => { for (let x = x0; x < x1; x += 40) { const a = .35 + .35 * Math.sin(lt * 3 + x * .01); c.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${a})`; c.fillRect(x, y, 30, 6); } TW.glow(c, (x0 + x1) / 2, y, (x1 - x0) / 2, col.join(','), .12); };
const PHONE = (s = 1, col = '#9ad8ff') => ({ near: cc => { cc.save(); unscale(cc); cc.scale(s, s); cc.fillStyle = '#1a1a22'; cc.strokeStyle = INK; cc.lineWidth = 3; rr(cc, -16, -32, 32, 58, 6); cc.fill(); cc.stroke(); cc.fillStyle = col; cc.fillRect(-12, -27, 24, 44); cc.restore(); } });
// plain lit sign 'THE SHOW' (covers the plate neon)
const showSign = (c, x, y, s, lt, on = 1) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#141019'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -250, -62, 500, 124, 14); c.fill(); c.stroke(); const fl = on * (.88 + .12 * Math.sin(lt * 7) * Math.sin(lt * 2.1)); c.globalAlpha = Math.max(.12, fl); c.shadowColor = '#ffd27a'; c.shadowBlur = 26; txt(c, 'THE SHOW', 0, 3, 78, '#ffe2a0', 'center', 'Anton'); c.restore(); if (on > .2) TW.glow(c, x, y, 320 * s, '255,200,120', .16 * on); };
// my own studio desk (front panel), top at y, width w centred x
const desk = (c, x, y, w, lt, col = '#22202a') => { c.save(); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x - w / 2 + 10, y + 16, w, 230); c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 6; rr(c, x - w / 2, y + 14, w, 230, 6); c.fill(); c.stroke(); c.fillStyle = '#3a3644'; rr(c, x - w / 2 - 20, y, w + 40, 26, 6); c.fill(); c.stroke(); c.restore(); ledStrip(c, x - w / 2 + 20, x + w / 2 - 20, y + 60, lt, [255, 190, 90]); };
const micArm = (c, bx, by, hx, hy, s = 1) => { c.save(); c.strokeStyle = '#1a1a20'; c.lineWidth = 9 * s; c.lineCap = 'round'; const mx = (bx + hx) / 2 + 40 * s, my = Math.min(by, hy) - 90 * s; c.beginPath(); c.moveTo(bx, by); c.lineTo(mx, my); c.lineTo(hx, hy - 20 * s); c.stroke(); c.fillStyle = '#2a2a32'; c.strokeStyle = INK; c.lineWidth = 3; rr(c, hx - 22 * s, hy - 30 * s, 44 * s, 86 * s, 18 * s); c.fill(); c.stroke(); c.fillStyle = '#555'; for (let k = 0; k < 4; k++) c.fillRect(hx - 16 * s, hy - 18 * s + k * 14 * s, 32 * s, 4 * s); c.restore(); };
const gavelF = (c, x, y, s, a) => { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(a); c.fillStyle = '#7a4a22'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -6, -10, 12, 110, 4); c.fill(); c.stroke(); rr(c, -40, -34, 80, 34, 8); c.fill(); c.stroke(); c.restore(); };
const tv = (c, x, y, w, h, lt, draw) => { c.save(); c.fillStyle = '#0c0c12'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, x - 12, y - 12, w + 24, h + 24, 10); c.fill(); c.stroke(); c.beginPath(); c.rect(x, y, w, h); c.clip(); const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#1c2440'); g.addColorStop(1, '#2a1a34'); c.fillStyle = g; c.fillRect(x, y, w, h); if (draw) draw(c); c.fillStyle = `rgba(255,255,255,${.03 + .03 * Math.sin(lt * 23)})`; for (let yy = y; yy < y + h; yy += 6) c.fillRect(x, yy, w, 2); c.restore(); TW.glow(c, x + w / 2, y + h / 2, w * .7, '120,160,255', .1 + .03 * Math.sin(lt * 9)); };
const RULES = [{ n: '0', text: 'CRITICISING IT = FAIR USE' }, { n: '1', text: 'KIDS AT HOME = DESPICABLE' }, { n: '2', text: 'AN EMPLOYEE = EVEN WORSE' }, { n: '3', text: 'JUST GET A DIVORCE' }, { n: '4', text: 'FULLY ACCEPT IT. TALK OPENLY' }, { n: '5', text: 'A PERFECT APOLOGY GOES INTO DETAIL' }, { n: '6', text: '"PATHETIC" = PLAYING THE PART' }];
const rule = (i, o = {}) => Object.assign({}, RULES[i], { t: -9 }, o);
endTitle(5);
const ETH = EK.ETHAN(), HIL = EK.HILA();
const ALL = [0, 1, 2, 3, 4, 5, 6].map(i => rule(i));
const P4 = { text: 'PASSED', t: -9 }, B = { text: 'BROKEN', t: -9 };
const studioDress = (c, lt) => { c.fillStyle = 'rgba(20,10,30,.2)'; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1400, 500, 600, '255,170,110', .12 + .03 * Math.sin(lt)); dust(c, lt, 24, '255,220,180', 400, 1800, 300, 900); TW.glow(c, 2240, 210, 60, '255,60,60', .3 + .3 * (Math.sin(lt * 4) > 0)); };
const podDress = (c, lt, dim = 0) => { c.fillStyle = `rgba(10,6,30,${.25 + .45 * dim})`; c.fillRect(0, 0, 2560, 1440); showSign(c, 1300, 330, .9, lt, 1 - .8 * dim); ledStrip(c, 760, 1860, 1100, lt, [255, 80, 200]); dust(c, lt, 26, '255,200,255', 300, 2000, 200, 900); };
// seven story cards fanned in a row; lit card (idx) grows to the left
const fan = (c, lt, t0, lit = -1, litT = 99, lines = [], big = [430, 450, .85]) => { const a = E.out(K.seg(lt, t0, t0 + .7)); if (a <= 0) return; for (let i = 0; i < 7; i++) { if (i === lit && lt > litT) continue; const x = 960 + (i - 3) * 150 * a, r = (i - 3) * .05 * a; c.save(); c.translate(x, 200); c.rotate(r); EK.story(c, 0, 0, .34, i, [], .25); c.restore(); }
  if (lit >= 0 && lt > litT) { const u = E.out(K.seg(lt, litT, litT + .5)), x = 960 + (lit - 3) * 150, s = .34 + (big[2] - .34) * u; EK.story(c, x + (big[0] - x) * u, 200 + (big[1] - 200) * u, s, lit, lines.filter(l => lt > l[1]).map(l => l[0]), 1); } };
const BOX = { near: cc => { cc.save(); unscale(cc); cc.fillStyle = '#b08a5a'; cc.strokeStyle = INK; cc.lineWidth = 3; rr(cc, -10, -60, 90, 70, 4); cc.fill(); cc.stroke(); cc.fillStyle = '#8a6a3a'; cc.fillRect(-10, -40, 90, 6); cc.restore(); } };
const lamp = (c, x, y, on) => { c.save(); c.fillStyle = '#2a2a30'; c.strokeStyle = INK; c.lineWidth = 3; rr(c, x - 30, y - 10, 60, 12, 4); c.fill(); c.stroke(); c.lineWidth = 6; c.strokeStyle = '#2a2a30'; c.beginPath(); c.moveTo(x, y - 10); c.lineTo(x - 20, y - 120); c.lineTo(x + 40, y - 170); c.stroke(); c.fillStyle = '#3a3a44'; c.beginPath(); c.moveTo(x + 10, y - 190); c.lineTo(x + 80, y - 160); c.lineTo(x + 50, y - 120); c.closePath(); c.fill(); c.restore(); if (on > 0) { TW.glow(c, x + 60, y - 120, 380, '255,210,140', .55 * on); } };
const door = (c, x, y0, FL, open, lt, col = '160,200,255') => { c.save(); c.fillStyle = `rgba(${col},${.25 + .65 * open})`; c.fillRect(x, y0, 200, FL - y0); TW.glow(c, x + 100, (y0 + FL) / 2, 300, col, .25 + .3 * open); c.fillStyle = '#3a2e2a'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(x + 200 - 200 * (1 - open * .8), y0, 200 * (1 - open * .8), FL - y0); c.strokeRect(x, y0, 200, FL - y0); c.restore(); };

window.SHOTS = [
  // 6.1 seven plain story cards fan out; card 1 lights ENTIRELY MY FAULT; rulebook RULE 4 stamped PASSED
  { plate: 'studio', cam: { z: [1.55, 1.75], x: [1220, 1300], y: [880, 900] }, bed: [['hum_loop', .06], ['office_loop', .04]], light: { dir: -1, key: 'rgba(255,200,150,.12)' },
    init: S => { const tNe = at(S, 'next'), tSp = at(S, 'spoke'), tSe = at(S, 'seven'), tAf = at(S, 'affair'), tSh = at(S, 'show'), tHi = at(S, 'Hila'), tFo = at(S, 'four'), tPa = at(S, 'passes.');
      const FL = 1330, EX = 1420;
      S.D.figs = [{ x: EX, y: FL, s: 1.3, ...ETH, pose: 'stand', facing: -1, mood: 'sad', hold: PHONE(1.1, '#ffd0a0'), arms: () => ({ shR: 45, elR: -110, shL: 15, elL: -20 }), anim: (o, lt) => { o.lean = 3 + Math.sin(lt) * 2; } }];
      S.D.live = [(c, lt) => { studioDress(c, lt); TW.glow(c, EX - 60, FL - 430, 140, '255,200,150', .35); }];
      S.D.over = [(c, lt) => fan(c, lt, tSe - .3, 0, tAf, [['ENTIRELY MY FAULT', tAf], ['THE SHOW ENDING: MY FAULT', tSh], ['HILA: NO BLAME', tHi]]),
        (c, lt) => EK.rulebook(c, lt, ALL.map((r, i) => i === 4 ? Object.assign({}, r, { stamp: { text: 'PASSED', t: tPa } }) : r), { alpha: .9 }),
        (c, lt) => EK.claim(c, 430, 820, 1, "ETHAN'S STATEMENT", K.seg(lt, tAf, tAf + .4)),
        (c, lt) => dateTag(c, '24 NOV 2026', 260, 110, lt, tNe, 40),
        (c, lt) => card(c, 'RULE 4: PASSED', lt, { at: tFo, x: 560, y: 720, px: 44, rot: 2, bg: '#3aa05a', color: '#fff', until: 99 })];
      S.D.sfx = [[tNe, 'pop', .2], [tSp, 'chime', .2], [tSe - .3, 'whoosh', .35], ...[0, 1, 2, 3, 4, 5, 6].map(k => [tSe + k * .08, 'paper', .1]), [tAf, 'pop', .3], [tSh, 'pop', .2], [tHi, 'pop', .2], [tFo, 'paper', .3], [tPa, 'stamp', .5], [tPa + .1, 'chime', .3]]; } },

  // 6.2 card 2: I WAS THE BOSS AND THE ELDER, then blank lines EXPLANATION: COMING IN TIME; RULE 5 stamped BROKEN
  { plate: 'studio', cam: { z: [1.8, 2.0], x: [1260, 1340], y: [900, 910] }, bed: [['hum_loop', .06]], light: { dir: -1, key: 'rgba(255,200,150,.12)' },
    init: S => { const tRu = at(S, 'Rule'), tDe = at(S, 'detail.'), tLi = at(S, 'line.'), tBo = at(S, 'boss'), tRe = at(S, 'rest'), tCo = at(S, 'come'), tTi = at(S, 'time.');
      const FL = 1330, EX = 1420;
      S.D.figs = [{ x: EX, y: FL, s: 1.3, ...ETH, pose: 'stand', facing: -1, mood: 'neutral', hold: PHONE(1.1, '#ffd0a0'), arms: () => ({ shR: 45, elR: -110, shL: 15, elL: -20 }), anim: (o, lt) => { o.lean = 3 + Math.sin(lt) * 2; if (lt > tLi) o.pose = 'shrug', o.hold = undefined, o.arms = undefined; } }];
      S.D.live = [(c, lt) => studioDress(c, lt)];
      S.D.over = [(c, lt) => fan(c, lt, -1, 1, tLi - .3, [['I WAS THE BOSS AND THE ELDER', tBo - .3]], [400, 440, .85]),
        (c, lt) => { const u = E.out(K.seg(lt, tRe - .2, tRe + .5)); if (u <= 0) return; c.save(); c.globalAlpha = u; c.translate(860, 420); c.fillStyle = '#fbf7ee'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -180, -230, 360, 460, 10); c.fill(); c.stroke(); txt(c, 'THE DETAIL:', 0, -190, 34, INK, 'center', 'Anton'); const sc = ((lt - tRe) * 60) % 50; c.beginPath(); c.rect(-170, -160, 340, 300); c.clip(); c.strokeStyle = '#bbb'; c.lineWidth = 3; for (let y = -160 - sc; y < 160; y += 50) { c.beginPath(); c.moveTo(-150, y + 50); c.lineTo(150, y + 50); c.stroke(); } c.restore(); if (lt > tCo) { c.save(); c.translate(860, 600); c.rotate(-.05); txt(c, 'EXPLANATION:', 0, 0, 34, '#c8302a', 'center', 'Anton'); txt(c, 'COMING IN TIME', 0, 42, 38, '#c8302a', 'center', 'Anton'); c.restore(); } },
        (c, lt) => EK.rulebook(c, lt, ALL.map((r, i) => i === 4 ? Object.assign({}, r, { stamp: P4 }) : i === 5 ? Object.assign({}, r, { stamp: { text: 'BROKEN', t: tLi } }) : r), { alpha: .9 }),
        (c, lt) => card(c, 'RULE 5: GO INTO DETAIL', lt, { at: tRu, x: 1100, y: 110, px: 40, rot: -2, bg: GOLD, until: tLi }),
        (c, lt) => card(c, 'ONE LINE', lt, { at: tLi, x: 1100, y: 110, px: 50, rot: 2, bg: '#e2342e', color: '#fff', until: 99 })];
      S.D.sfx = [[tRu, 'pop', .2], [tDe, 'paper', .25], [tLi - .3, 'whoosh', .3], [tLi, 'stamp', .5], [tBo, 'typing', .2], [tRe - .2, 'paper', .3], [tCo, 'tick', .25], [tTi, 'thud', .25]]; } },

  // 6.3 card 3 with a crown: GAME OF THRONES; card 7 I WILL PROBABLY BE BACK; the May label slides back in
  { plate: 'studio', cam: { z: [1.6, 1.85], x: [1300, 1220], y: [890, 900] }, bed: [['hum_loop', .06]], light: { dir: -1, key: 'rgba(255,200,150,.12)' },
    init: S => { const tSa = at(S, 'same'), tSw = at(S, 'swipe'), tCr = at(S, 'crew'), tGa = at(S, 'Game'), tPr = at(S, 'probably'), tSi = at(S, 'Six'), tPa = at(S, 'pathetic'), tCo = at(S, 'come');
      const FL = 1330, EX = 1420;
      S.D.figs = [{ x: EX, y: FL, s: 1.3, ...ETH, pose: 'stand', facing: -1, mood: 'smug', hold: PHONE(1.1, '#ffd0a0'), arms: () => ({ shR: 45, elR: -110, shL: 15, elL: -20 }), anim: (o, lt) => { o.lean = Math.sin(lt) * 2; if (lt > tPr - .2 && lt < tSi) { o.pose = 'wave'; o.hold = undefined; o.arms = undefined; o.mood = 'happy'; } } }];
      S.D.live = [(c, lt) => studioDress(c, lt)];
      S.D.over = [(c, lt) => { fan(c, lt, -1, 2, tSw - .2, [['SOME OF MY CREW THOUGHT THEY WERE IN GAME OF THRONES', tGa - .4]], [330, 450, .78]); if (lt > tSw) { const a = E.back(K.seg(lt, tSw, tSw + .4)); c.save(); c.translate(330, 215); c.rotate(.15 * Math.sin(lt * 3)); c.scale(a, a); c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-50, 20); c.lineTo(-50, -20); c.lineTo(-25, 0); c.lineTo(0, -30); c.lineTo(25, 0); c.lineTo(50, -20); c.lineTo(50, 20); c.closePath(); c.fill(); c.stroke(); c.restore(); }
          if (lt > tPr - .3) { const u = E.out(K.seg(lt, tPr - .3, tPr + .3)); c.save(); c.globalAlpha = u; EK.story(c, 760, 450, .78, 6, ['I WILL PROBABLY BE BACK'], 1); c.restore(); } },
        (c, lt) => { const u = E.out(K.seg(lt, tSi - .2, tSi + .5)); if (u <= 0) return; c.save(); c.translate(560, 820 + 200 * (1 - u)); c.fillStyle = '#23232b'; c.strokeStyle = '#e2342e'; c.lineWidth = 4; rr(c, -260, -40, 520, 80, 12); c.fill(); c.stroke(); txt(c, '"MOST PATHETIC MAN ALIVE"', 0, 2, 38, '#fff', 'center', 'Anton'); c.restore(); dateTag(c, 'MAY 2026', 920, 780, lt, tSi + .2, 32); },
        (c, lt) => EK.rulebook(c, lt, ALL.map((r, i) => i === 4 ? Object.assign({}, r, { stamp: P4 }) : i === 5 ? Object.assign({}, r, { stamp: B }) : r), { alpha: .85 }),
        (c, lt) => EK.claim(c, 560, 720, 1, "ETHAN'S STATEMENT", K.seg(lt, tSa, tSa + .4)),
        (c, lt) => card(c, 'THE COMEBACK', lt, { at: tPr, x: 330, y: 110, px: 42, rot: -2, bg: GOLD, until: 99 })];
      S.D.sfx = [[tSa, 'pop', .2], [tSw - .2, 'whoosh', .35], [tSw, 'pop', .3], [tCr, 'chime', .2], [tGa, 'drum', .3], [tPr - .3, 'whoosh', .3], [tPr, 'pop', .25], [tSi - .2, 'scrape', .3], [tPa, 'thud', .3], [tCo, 'tension', .25]]; } },

  // 6.4 podcast: the word list rolls down; RULE 6 stamped BROKEN
  { plate: 'podcast', cam: { z: [2.2, 2.45], x: [1160, 1240], y: [1010, 1030] }, bed: [['hum_loop', .08], ['night_loop', .04]], light: { dir: 1, key: 'rgba(255,190,150,.1)' },
    init: S => { const tLi = at(S, 'list.'), W = [['SELFISH', at(S, 'Selfish.')], ['DISHONEST', at(S, 'Dishonest.')], ['HYPOCRITICAL', at(S, 'Hypocritical.')], ['PATHETIC', at(S, 'Pathetic.')]], tSe = at(S, 'seven'), tCh = at(S, 'cheater'), tPl = at(S, 'playing'), tPa = at(S, 'part.');
      const FL = 1290, EX = 1300;
      S.D.figs = [{ x: EX, y: FL, s: 1.3, ...ETH, pose: 'sit', facing: -1, mood: 'sad', anim: (o, lt) => { o.lean = 5 + Math.sin(lt) * 2; if (lt > tPl) o.pose = 'shrug'; } }];
      S.D.live = [(c, lt) => { podDress(c, lt, .3); seat(c, EX, FL, 1.3, -1, '#3a2a4a'); }];
      S.D.front = [(c, lt) => { desk(c, EX, FL - 105, 820, lt); micArm(c, EX - 330, FL - 105, EX - 150, FL - 230, 1); }];
      S.D.over = [(c, lt) => W.forEach(([w, t0], k) => { const u = E.out(K.seg(lt, t0 - .1, t0 + .4)); if (u <= 0) return; c.save(); c.translate(400, 180 + k * 120 - 140 * (1 - u)); c.globalAlpha = u; c.rotate(-.03); txt(c, w, 5, 5, 84, 'rgba(0,0,0,.55)', 'center', 'Anton'); txt(c, w, 0, 0, 84, k === 3 ? '#ff6a5a' : '#fff', 'center', 'Anton'); c.restore(); }),
        (c, lt) => EK.rulebook(c, lt, ALL.map((r, i) => i === 4 ? Object.assign({}, r, { stamp: P4 }) : i === 5 ? Object.assign({}, r, { stamp: B }) : i === 6 ? Object.assign({}, r, { stamp: { text: 'BROKEN', t: tPa } }) : r), { alpha: .9 }),
        (c, lt) => card(c, 'RULE 6: BROKEN', lt, { at: tPa, x: 400, y: 720, px: 46, rot: -2, bg: '#e2342e', color: '#fff', until: 99 }),
        (c, lt) => dateTag(c, 'SET 7 WEEKS EARLIER', 400, 700, lt, tSe, 32, tPa - .1)];
      S.D.sfx = [[tLi, 'paper', .3], ...W.map(([, t]) => [t, 'drum', .3]), [tSe, 'pop', .2], [tCh, 'tension', .25], [tPa, 'stamp', .55], [tPa + .02, 'thud', .3]]; } },

  // 6.5 the empty studio: Hila alone under one lamp, crew carry boxes out into cold blue light; THE RULEBOOK fills the screen
  { plate: 'podcast', cam: { z: [1.55, 1.75], x: [1080, 1160], y: [940, 960] }, bed: [['night_loop', .07], ['hum_loop', .04]], light: { dir: 1, key: 'rgba(160,190,255,.1)' },
    init: S => { const tKa = at(S, 'karma'), tWr = at(S, 'wrong'), tHi = at(S, 'Hila'), tSh = at(S, 'show.'), tCr = at(S, 'crew'), tHo = at(S, 'holidays.'), tEt = at(S, "Ethan's"), tSi = at(S, 'simple.'), tDi = at(S, 'divorce.');
      const FL = 1290, HX = 1300, DX = 300, big = lt => K.seg(lt, tEt - .2, tEt + .6);
      S.D.figs = [...[0, 1].map(k => ({ x: DX + 100, y: FL - 60, s: 1.1, ...EK.CREW(k * 2 + 1), facing: -1, mood: 'sad', hold: BOX, arms: CARRY, walk: { x0: 2300, x1: DX + 60, t0: tCr - 2.4 + k * 1.3, dur: 4.2 }, anim: (o, lt) => { if (lt > tCr + 1.9 + k * 1.3) o.x = -9999; } })), { x: HX, y: FL, s: 1.25, ...HIL, pose: 'sit', facing: -1, mood: 'sad', anim: (o, lt) => { o.lean = 6 + Math.sin(lt * .8) * 2; } }];
      S.D.live = [(c, lt) => { podDress(c, lt, .85); door(c, DX, 700, FL + 20, .8, lt); seat(c, HX, FL, 1.25, -1, '#3a2a4a'); }];
      S.D.front = [(c, lt) => { desk(c, HX, FL - 105, 820, lt, '#1a1820'); lamp(c, HX + 260, FL - 105, .9 + .1 * Math.sin(lt * 2)); }];
      S.D.over = [(c, lt) => card(c, 'KARMA HIT THE WRONG PEOPLE', lt, { at: tKa, x: 620, y: 110, px: 42, rot: -2, bg: GOLD, until: tEt - .3 }),
        (c, lt) => card(c, 'MARRIAGE + SHOW: GONE', lt, { at: tSh, x: 620, y: 220, px: 36, rot: 2, until: tEt - .3 }),
        (c, lt) => card(c, 'JOBS: GONE, BEFORE THE HOLIDAYS', lt, { at: tHo - .4, x: 620, y: 320, px: 34, rot: -1, until: tEt - .3 }),
        (c, lt) => EK.rulebook(c, lt, ALL.map((r, i) => { const st = i === 4 ? P4 : i >= 5 ? B : i >= 1 && i <= 3 ? { text: 'BROKEN', t: tSi + .1 + (i - 1) * .35 } : null; const o = Object.assign({}, r); if (st) o.stamp = st; if (i === 3) o.circle = tDi; return o; }), { alpha: .9, big: big(lt), total: { text: 'WRITTEN BY: ETHAN', t: tDi + .6 } })];
      S.D.sfx = [[tKa, 'pop', .2], [tWr, 'tension', .2], [tSh, 'pop', .2], [tCr - 2.4, 'footsteps', .25], [tCr - 1.1, 'footsteps', .25], [tCr + 1.8, 'door_slam', .2], [tHo - .4, 'pop', .2], [tEt - .2, 'whoosh', .4], [tSi + .1, 'stamp', .45], [tSi + .45, 'stamp', .45], [tSi + .8, 'stamp', .45], [tDi, 'scrape', .3], [tDi + .6, 'hit', .4], [tDi + .62, 'drum', .3]]; } },

  // 6.6 Hila switches off the lamp, stands and walks out into daylight
  { plate: 'podcast', cam: { z: [1.55, 1.7], x: [1100, 1020], y: [940, 950] }, bed: [['night_loop', .06], ['birds_loop', .03]], light: { dir: -1, key: 'rgba(255,230,190,.1)' },
    init: S => { const tSo = at(S, 'So'), tRi = at(S, 'right'), tTe = at(S, 'Tell'), tCo = at(S, 'comments'), tSu = at(S, 'subscribe');
      const FL = 1290, HX = 1300, DX = 300, off = tRi + .4, up = tTe - .2;
      S.D.figs = [{ x: HX, y: FL, s: 1.25, ...HIL, pose: 'sit', facing: 1, mood: 'neutral', walk: { x0: HX - 120, x1: DX + 100, t0: up + .5, dur: 3.2 }, anim: (o, lt) => { if (lt < off && lt > off - .8) { o.pose = 'reach'; } if (lt > up && lt < up + .5) { o.pose = 'stand'; o.x = HX - 120 * K.seg(lt, up, up + .5); } if (lt > up + 3.7) o.x = -9999; if (lt > tSo) o.mood = 'neutral'; } }];
      S.D.live = [(c, lt) => { podDress(c, lt, .85); const op = K.seg(lt, up + 1.5, up + 2.3); door(c, DX, 700, FL + 20, .3 + .7 * op, lt, op > .3 ? '255,240,200' : '160,200,255'); seat(c, HX, FL, 1.25, -1, '#3a2a4a'); }];
      S.D.front = [(c, lt) => { const on = 1 - K.seg(lt, off, off + .15); desk(c, HX, FL - 105, 820, lt, '#1a1820'); lamp(c, HX + 260, FL - 105, on); if (on < 1) { c.fillStyle = `rgba(0,0,10,${.3 * (1 - on)})`; c.fillRect(0, 0, 2560, 1440); } }];
      S.D.over = [(c, lt) => card(c, 'WAS HILA RIGHT?', lt, { at: tSo, x: 1300, y: 120, px: 52, rot: -2, bg: GOLD, until: 99 }),
        (c, lt) => card(c, 'YOUR VERDICT ↓ COMMENTS', lt, { at: tCo, x: 1300, y: 240, px: 38, rot: 2, until: 99 }),
        (c, lt) => { const a = E.back(K.seg(lt, tSu - .2, tSu + .2)); if (a <= 0) return; c.save(); c.translate(1300, 380); c.scale(a, a); c.fillStyle = '#c8302a'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, -200, -50, 400, 100, 20); c.fill(); c.stroke(); txt(c, '▶ SUBSCRIBE', 0, 2, 50, '#fff', 'center', 'Anton'); c.restore(); }];
      S.D.sfx = [[tSo, 'pop', .25], [off, 'tick', .4], [up, 'creak', .3], [up + .5, 'footsteps', .35], [up + 1.5, 'creak', .25], [up + 1.6, 'birds_loop', .2], [tCo, 'pop', .25], [tSu, 'chime', .3]]; } },

  // 6.7 end card: clean 5 s, no VO, no subtitles, slow drift; subscribe card
  { plate: 'title', cam: { z: [1.2, 1.26], x: [1300, 1260], y: [720, 710] }, bed: [['hum_loop', .05]], sub: 'off', light: {},
    init: S => { S.D.live = [(c, lt) => { for (let k = 0; k < 20; k++) TW.sparkle(c, (k * 331) % 2560, (k * 197) % 1440, lt * .3 + k, .4 + .2 * Math.sin(lt * .5 + k)); }];
      S.D.over = [(c, lt) => { const a = K.seg(lt, .2, 1.2); c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(12,12,18,.85)'; c.strokeStyle = GOLD; c.lineWidth = 4; rr(c, 610, 200, 700, 120, 12); c.fill(); c.stroke(); txt(c, 'THE RULEBOOK', 960, 232, 28, GOLD, 'center', 'Anton'); txt(c, 'WRITTEN BY: ETHAN', 960, 282, 40, '#fff', 'center', 'Anton');
        txt(c, 'STORMI EXPLAIN EVERYTHING', 960, 470, 84, '#f2d06a', 'center', 'Anton'); c.fillStyle = '#c8302a'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, 760, 550, 400, 100, 20); c.fill(); c.stroke(); txt(c, '▶ SUBSCRIBE', 960, 602, 52, '#fff', 'center', 'Anton'); c.restore(); }]; } },
];
