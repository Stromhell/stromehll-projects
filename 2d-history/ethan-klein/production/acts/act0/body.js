// EK act 0 - Cold open. Plates: podcast (x2), studio, title.
for (const n of ['podcast', 'studio', 'title']) K.load(n, PL + n + '.jpg');
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
// word anchor with a fallback estimated from the word's place in the VO text
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const card = (c, t, lt, o = {}) => K.card(c, t, lt, Object.assign({}, o, { px: Math.min(52, o.px ?? 42), until: o.until ?? (o.at ?? 0) + 3.6 }));
const dateTag = (c, s, x, y, lt, t0, px = 40, until = 99) => { const a = E.back(K.seg(lt, t0, t0 + .35)) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.rotate(-.03); c.font = `${px}px Anton`; const w = c.measureText(s).width + 36; c.fillStyle = '#f4ead2'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -px * .75, w, px * 1.5, 6); c.fill(); c.stroke(); txt(c, s, 0, 0, px, '#8a2a1a', 'center', 'Anton'); c.restore(); };
const ntag = (c, name, x, y, lt, t0, px = 36, until = 99) => { const a = pop(lt, t0, .4) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.font = `${px}px Anton`; const w = c.measureText(name).width + px * .9, h = px * 1.45; c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -w / 2 + 6, -h / 2 + 6, w, h, 10); c.fill(); c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -h / 2, w, h, 10); c.fill(); c.stroke(); txt(c, name, 0, 2, px, INK, 'center', 'Anton'); c.restore(); };
const dust = (c, lt, n, col, x0, w, y0, h) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * 14 * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.12 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
const unscale = cc => { const m = cc.getTransform(); cc.setTransform(Math.hypot(m.a, m.b), 0, 0, Math.hypot(m.c, m.d), m.e, m.f); };
const seat = (c, x, FL, s, f = 1, col = '#3a3a48') => TW.chair(c, x, FL, FL - 47.6 * s, f, col); // seat top = rig hip line for a figure whose y = FL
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
const ETH = EK.ETHAN();
const WIG = (c, hx, hy, r) => EK.wig(c, hx, hy - r * .15, r * 1.05);
// podcast dressing: night tint, THE SHOW sign over the neon, LED strip, dust
const podDress = (c, lt, dim = 0) => { c.fillStyle = `rgba(10,6,30,${.25 + .45 * dim})`; c.fillRect(0, 0, 2560, 1440); showSign(c, 1300, 330, .9, lt, 1 - .7 * dim); ledStrip(c, 760, 1860, 1100, lt, [255, 80, 200]); dust(c, lt, 26, '255,200,255', 300, 2000, 200, 900); };
const caseCard = (c, x, y, label, lt, t0) => { if (lt < t0) return; const a = E.back(K.seg(lt, t0, t0 + .3)); c.save(); c.translate(x, y); c.scale(a, a); c.fillStyle = '#f4ead2'; c.strokeStyle = INK; c.lineWidth = 3; rr(c, -95, -34, 190, 68, 6); c.fill(); c.stroke(); txt(c, label, 0, 0, 30, INK, 'center', 'Anton'); c.restore(); EK.stamp(c, x + 40, y + 26, .55, 'GUILTY', '#c8262e', K.seg(lt, t0 + .25, t0 + .5)); };

window.SHOTS = [
  // 0.1 podcast at night: Ethan in a judge's wig behind his desk, bangs a gavel at frauds / fake apologies / cheaters; lights dim to a phone glow
  { plate: 'podcast', cam: { z: [2.25, 2.55], x: [1180, 1260], y: [1010, 1030] }, bed: [['hum_loop', .08], ['night_loop', .04]], light: { dir: 1, key: 'rgba(255,190,150,.12)' },
    init: S => { const tEt = at(S, 'Ethan'), tCo = at(S, 'courtroom.'), tFr = at(S, 'frauds'), tAp = at(S, 'apologies'), tCh = at(S, 'cheaters.'), tNo = at(S, 'November'), tWr = at(S, 'wrote'), tOw = at(S, 'own.');
      const FL = 1290, EX = 1300, hits = [tFr, tAp, tCh], hit = lt => Math.max(0, ...hits.map(h => 1 - Math.abs(lt - h) / .2));
      const GAV = { near: cc => { cc.save(); unscale(cc); cc.rotate(-1.4); gavelF(cc, 0, 0, .75, 0); cc.restore(); } };
      S.D.figs = [{ x: EX, y: FL, s: 1.3, ...ETH, pose: 'sit', facing: -1, mood: 'smug', hat: WIG, hold: GAV, talk: [tEt, tCh + .5],
        anim: (o, lt) => { o.lean = Math.sin(lt * 1.2) * 2; const h = hit(lt); if (lt < tNo - .3) { o.arms = () => ({ shR: 120 - 70 * h, elR: -70 + 30 * h, handR: 'fist', shL: 20, elL: -60 }); if (h > .5) o.mood = 'angry'; }
          else { o.hold = PHONE(1.1, '#ffd0a0'); o.mood = lt > tWr ? 'worried' : 'neutral'; o.arms = () => ({ shR: 45, elR: -110, shL: 20, elL: -60 }); o.lean = 4; } } }];
      S.D.live = [(c, lt) => { const dim = K.seg(lt, tNo - .4, tNo + .6); podDress(c, lt, dim); seat(c, EX, FL, 1.3, -1, '#3a2a4a');
        tv(c, 820, 760, 330, 210, lt, cc => { if (lt < tFr - .2) { txt(cc, 'CASE FILES', 985, 865, 44, GOLD, 'center', 'Anton'); return; } caseCard(cc, 985, 800, 'FRAUD', lt, tFr); caseCard(cc, 985, 865, 'FAKE APOLOGY', lt, tAp); caseCard(cc, 985, 930, 'CHEATER', lt, tCh); }); }];
      S.D.front = [(c, lt) => { const dim = K.seg(lt, tNo - .4, tNo + .6); desk(c, EX, FL - 105, 820, lt); micArm(c, EX - 330, FL - 105, EX - 150, FL - 230, 1); c.fillStyle = '#4a2a14'; c.strokeStyle = INK; c.lineWidth = 3; rr(c, EX - 140, FL - 121, 90, 18, 6); c.fill(); c.stroke();
          const h = hit(lt); if (h > .6) for (let k = 0; k < 6; k++) { const a = k * 1.05; c.strokeStyle = 'rgba(255,240,200,.8)'; c.lineWidth = 4; c.beginPath(); c.moveTo(EX - 95 + Math.cos(a) * 40, FL - 80 + Math.sin(a) * 20); c.lineTo(EX - 95 + Math.cos(a) * 80, FL - 80 + Math.sin(a) * 40); c.stroke(); }
          if (dim > 0) { c.fillStyle = `rgba(4,2,12,${.45 * dim})`; c.fillRect(0, 0, 2560, 1440); TW.glow(c, EX - 60, FL - 330, 260, '255,200,150', .45 * dim * (.9 + .1 * Math.sin(lt * 5))); } }];
      S.D.over = [(c, lt) => card(c, "THE INTERNET'S JUDGE", lt, { at: tCo, x: 1300, y: 110, px: 48, rot: -2, bg: GOLD, until: tNo }),
        (c, lt) => ntag(c, 'ETHAN KLEIN', 1380, 250, lt, tEt + .2, 36, tCo + 2.5),
        (c, lt) => dateTag(c, 'NOVEMBER 2026', 1150, 230, lt, tNo, 44),
        (c, lt) => { const a = E.back(K.seg(lt, tWr, tWr + .4)); if (a <= 0) return; c.save(); c.translate(1500, 230); c.scale(a, a); c.fillStyle = 'rgba(16,14,22,.9)'; c.strokeStyle = '#ffd0a0'; c.lineWidth = 3; rr(c, -170, -44, 340, 88, 16); c.fill(); c.stroke(); for (let i = 0; i < 7; i++) { c.fillStyle = i === 0 ? '#fff' : 'rgba(255,255,255,.3)'; c.fillRect(-150 + i * 43, -30, 37, 6); } txt(c, 'STORY 1/7', 0, 12, 38, '#fff', 'center', 'Anton'); c.restore(); }];
      S.D.sfx = [[tEt + .2, 'pop', .2], [tCo, 'pop', .2], ...hits.flatMap(h => [[h, 'hit', .45], [h + .02, 'thud', .3], [h + .3, 'stamp', .25]]), [tNo - .3, 'whoosh_soft', .3], [tNo, 'pop', .2], [tWr, 'chime', .25], [tOw, 'tension', .25]]; } },

  // 0.2 the phone fills the frame: story card lists the four words; each word peels off onto an old clip from his own show
  { plate: 'podcast', cam: { z: [1.4, 1.6], x: [1240, 1320], y: [700, 720] }, bed: [['hum_loop', .07]], light: {},
    init: S => { const tIn = at(S, 'In'), tSe = at(S, 'selfish'), tHy = at(S, 'hypocritical'), tCa = at(S, 'callous'), tPa = at(S, 'pathetic.'), tEv = at(S, 'Every'), tUs = at(S, 'used'), tFi = at(S, 'first.');
      const W = [['SELFISH', tSe], ['HYPOCRITICAL', tHy], ['CALLOUS', tCa], ['PATHETIC', tPa]], fly = k => tEv + k * .45;
      const CL = [[300, 250], [300, 610], [1620, 250], [1620, 610]];
      S.D.live = [(c, lt) => { c.save(); c.filter = 'blur(6px)'; podDress(c, lt, .6); c.restore(); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, 0, 2560, 1440); }];
      S.D.over = [(c, lt) => { // old clip frames behind
          CL.forEach(([x, y], k) => { const a = E.out(K.seg(lt, tEv - .6 + k * .1, tEv - .2 + k * .1)); if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x + (x < 960 ? -1 : 1) * 60 * (1 - a), y); c.rotate((k % 2 ? 1 : -1) * .04); c.fillStyle = '#0c0c12'; c.strokeStyle = '#eee'; c.lineWidth = 4; rr(c, -230, -140, 460, 280, 10); c.fill(); c.stroke(); const g = c.createLinearGradient(0, -130, 0, 130); g.addColorStop(0, '#3a2a5a'); g.addColorStop(1, '#1a1a2a'); c.fillStyle = g; rr(c, -220, -130, 440, 230, 6); c.fill();
            EK.silhouette(c, 0, 90, .5, null, { alpha: .9 }); c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.moveTo(-180, -100); c.lineTo(-150, -84); c.lineTo(-180, -68); c.fill(); txt(c, 'HIS SHOW · ABOUT SOMEONE ELSE', 0, 118, 22, '#ccc', 'center', 'Oswald'); c.restore(); }); },
        (c, lt) => { const a = E.out(K.seg(lt, tIn - .4, tIn + .2)); c.save(); c.translate(960, 470 + 500 * (1 - a)); c.rotate(.02 * Math.sin(lt * .8)); EK.story(c, 0, 0, 1.35, 0, [], 1); c.restore();
          W.forEach(([w, t0], k) => { if (lt < t0) return; const pu = E.back(K.seg(lt, t0, t0 + .3)), fu = E.io(K.seg(lt, fly(k), fly(k) + .6)); const sx = 960, sy = 330 + k * 120, [ex, ey] = CL[k]; const x = sx + (ex - sx) * fu, y = sy + (ey - 40 - sy) * fu - Math.sin(fu * Math.PI) * 120; c.save(); c.translate(x, y); c.scale(pu * (1 - .25 * fu), pu * (1 - .25 * fu)); c.rotate(fu * (k % 2 ? .1 : -.1)); txt(c, w, 4, 4, 66, 'rgba(0,0,0,.5)', 'center', 'Anton'); txt(c, w, 0, 0, 66, fu > .9 ? '#ff6a5a' : '#fff', 'center', 'Anton'); c.restore(); }); },
        (c, lt) => EK.claim(c, 960, 860, 1, "ETHAN'S STATEMENT, 24 NOV 2026", K.seg(lt, tIn + .3, tIn + .7)),
        (c, lt) => card(c, 'HIS OWN WORDS', lt, { at: tUs, x: 960, y: 70, px: 44, rot: -1, bg: GOLD, until: 99 })];
      S.D.sfx = [[tIn - .4, 'whoosh', .35], [tIn + .3, 'pop', .2], ...W.map(([, t]) => [t, 'pop', .3]), ...W.map((_, k) => [fly(k), 'whoosh', .3]), ...W.map((_, k) => [fly(k) + .6, 'hit', .2]), [tUs, 'pop', .2], [tFi, 'drum', .25]]; } },

  // 0.3 studio: Ethan lays down the law; THE RULEBOOK slides in and handwrites rules 1..6, a big BROKEN stamp slams, pen rolls away
  { plate: 'studio', cam: { z: [1.55, 1.8], x: [1180, 1260], y: [920, 940] }, bed: [['office_loop', .05], ['hum_loop', .05]], light: { dir: 1, key: 'rgba(255,200,150,.12)' },
    init: S => { const tEt = at(S, 'Ethan'), tJu = at(S, 'judge'), tWr = at(S, 'wrote'), tRu = at(S, 'rules'), tCa = at(S, 'camera'), tYe = at(S, 'years.'), tBr = at(S, 'broke'), tAl = at(S, 'all');
      const FL = 1330, EX = 900, w0 = tWr - .1, gap = Math.max(.35, (tBr - .6 - w0) / 6);
      const rs = [1, 2, 3, 4, 5, 6].map((i, k) => rule(i, { t: w0 + k * gap }));
      S.D.cam.shake = lt => lt > tBr && lt < tBr + .4 ? 1 : 0;
      S.D.figs = [{ x: EX, y: FL, s: 1.3, ...ETH, pose: 'stand', facing: 1, mood: 'smug', talk: [tEt, tYe], anim: (o, lt) => { o.lean = Math.sin(lt * 1.1) * 2; if (lt > tJu - .2 && lt < tWr) o.pose = 'point'; else if (lt >= tWr && lt < tBr) { o.pose = 'present'; o.mood = 'happy'; } else if (lt >= tBr) { o.pose = 'shrug'; o.mood = 'shocked'; } } }];
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(20,10,30,.15)'; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1400, 500, 600, '255,170,110', .15 + .03 * Math.sin(lt)); dust(c, lt, 24, '255,220,180', 400, 1800, 300, 900); TW.glow(c, 2240, 210, 60, '255,60,60', .3 + .3 * (Math.sin(lt * 4) > 0)); }];
      S.D.over = [(c, lt) => { const sl = E.out(K.seg(lt, tWr - .8, tWr - .2)); if (sl <= 0) return; c.save(); c.translate(460 * (1 - sl), 0); EK.rulebook(c, lt, rs); c.restore();
          const bu = K.seg(lt, tBr, tBr + .35); EK.stamp(c, 1690, 330, 2.1, 'BROKEN', '#c8262e', bu);
          if (lt > w0) { const pu = K.seg(lt, tBr + .3, tBr + 1.6), px = 1560 + 260 * E.out(pu) + 40 * (lt < tBr ? Math.sin(lt * 14) : 0), py = lt < tBr ? 120 + Math.min(5, Math.floor((lt - w0) / gap)) * 62 : 560 + 30 * E.out(pu); c.save(); c.translate(px, py); c.rotate(lt < tBr ? -.6 : pu * 6); c.fillStyle = '#2a3a8a'; c.strokeStyle = INK; c.lineWidth = 2; rr(c, -8, -60, 16, 90, 4); c.fill(); c.stroke(); c.fillStyle = '#ddd'; c.beginPath(); c.moveTo(-8, 30); c.lineTo(0, 46); c.lineTo(8, 30); c.fill(); c.restore(); } },
        (c, lt) => card(c, 'THE RULEBOOK', lt, { at: tRu, x: 560, y: 110, px: 50, rot: -2, bg: GOLD, until: tBr }),
        (c, lt) => card(c, 'ON CAMERA. FOR YEARS.', lt, { at: tCa, x: 560, y: 220, px: 38, rot: 2, until: tBr + .3 }),
        (c, lt) => card(c, 'NEARLY ALL OF THEM', lt, { at: tAl - .2, x: 560, y: 120, px: 46, rot: -2, bg: '#e2342e', color: '#fff', until: 99 })];
      S.D.sfx = [[tJu - .2, 'whoosh_soft', .25], [tWr - .8, 'whoosh', .35], [tWr - .5, 'paper', .3], ...rs.map(r => [r.t, 'paper', .18]), ...rs.map(r => [r.t + .2, 'tick', .12]), [tRu, 'pop', .2], [tCa, 'pop', .2], [tBr, 'stamp', .55], [tBr + .02, 'thud', .4], [tBr + .4, 'scrape', .2], [tAl, 'tension', .25]]; } },

  // 0.4 TITLE: ETHAN KLEIN WROTE HIS OWN RULES slams in beside an open rulebook with one red BROKEN stamp
  { plate: 'title', cam: { z: [1.0, 1.14], x: [1280, 1300], y: [720, 740] }, bed: [['wind_loop', .06], ['hum_loop', .05]], light: {},
    init: S => { const tTh = at(S, 'This'), tHy = at(S, 'hypocrite'), tBe = at(S, 'became'), tCl = at(S, 'clown.');
      S.D.live = [(c, lt) => { for (let k = 0; k < 24; k++) TW.sparkle(c, (k * 331) % 2560, (k * 197) % 1440, lt * .3 + k, .4); dust(c, lt, 30, '255,230,190', 0, 2560, 0, 1440); }];
      S.D.over = [(c, lt) => { // open book, left
          const a = E.out(K.seg(lt, .1, .7)); c.save(); c.globalAlpha = a; c.translate(470, 470 + 40 * (1 - a)); c.rotate(-.05 + .01 * Math.sin(lt)); c.fillStyle = 'rgba(0,0,0,.4)'; rr(c, -300, -230, 620, 470, 16); c.fill(); c.fillStyle = '#2a3a5a'; rr(c, -310, -240, 620, 470, 16); c.fill();
          for (const sd of [-1, 1]) { c.fillStyle = '#f7f1e2'; rr(c, sd < 0 ? -295 : 5, -225, 290, 440, 8); c.fill(); c.strokeStyle = 'rgba(80,120,190,.3)'; c.lineWidth = 2; for (let y = -170; y < 200; y += 36) { c.beginPath(); c.moveTo(sd < 0 ? -280 : 20, y); c.lineTo(sd < 0 ? -20 : 280, y); c.stroke(); } }
          c.font = '28px Caveat'; c.fillStyle = '#1d2a6a'; c.textAlign = 'left'; c.font = '25px Caveat'; RULES.slice(1).forEach((r, i) => { const ws = `${r.n}. ${r.text}`.split(' '), ls = ['']; for (const w of ws) { const tr = ls[ls.length - 1] ? ls[ls.length - 1] + ' ' + w : w; if (c.measureText(tr).width > 245 && ls[ls.length - 1]) ls.push(w); else ls[ls.length - 1] = tr; } ls.slice(0, 3).forEach((l, j) => c.fillText(l, i < 3 ? -275 : 25, -160 + (i % 3) * 125 + j * 30)); }); c.restore();
          EK.stamp(c, 470, 470, 1.7, 'BROKEN', '#c8262e', K.seg(lt, tHy, tHy + .3)); },
        (c, lt) => { const a = E.back(K.seg(lt, tTh - .1, tTh + .3)); if (a <= 0) return; c.save(); c.translate(1300, 380); c.scale(a, a); c.rotate(-.02);
          for (const [s, y] of [['ETHAN KLEIN', -120], ['WROTE HIS', 0], ['OWN RULES', 120]]) { txt(c, s, 8, y + 8, 120, 'rgba(0,0,0,.6)', 'center', 'Anton'); txt(c, s, 0, y, 120, s === 'OWN RULES' ? '#ff6a5a' : GOLD, 'center', 'Anton'); } c.restore(); },
        (c, lt) => card(c, 'THE HYPOCRITE HUNTER', lt, { at: tBe, x: 1300, y: 720, px: 40, rot: 1, until: 99 })];
      S.D.sfx = [[.1, 'paper', .3], [tTh - .1, 'whoosh', .4], [tTh + .1, 'hit', .5], [tTh + .12, 'drum', .3], [tHy, 'stamp', .5], [tBe, 'pop', .2], [tCl, 'swell', .25]]; } },
];
