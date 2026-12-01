// KS act 0 - Cold open. Plates: creator_room (x2), studio, arena, ring (boxing beat), title.
for (const n of ['creator_room', 'studio', 'arena', 'ring', 'title']) K.load(n, PL + n + '.jpg');
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
// word anchor with a fallback estimated from the word's place in the VO text
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const card = (c, t, lt, o = {}) => K.card(c, t, lt, Object.assign({}, o, { px: Math.min(52, o.px ?? 42), until: o.until ?? (o.at ?? 0) + 3.6 }));
const dateTag = (c, s, x, y, lt, t0, px = 40, until = 99) => { const a = E.back(K.seg(lt, t0, t0 + .35)) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.rotate(-.03); c.font = `${px}px Anton`; const w = c.measureText(s).width + 36; c.fillStyle = '#f4ead2'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -px * .75, w, px * 1.5, 6); c.fill(); c.stroke(); txt(c, s, 0, 0, px, '#8a2a1a', 'center', 'Anton'); c.restore(); };
const ntag = (c, name, x, y, lt, t0, px = 36, until = 99) => { const a = pop(lt, t0, .4) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.font = `${px}px Anton`; const w = c.measureText(name).width + px * .9, h = px * 1.45; c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -w / 2 + 6, -h / 2 + 6, w, h, 10); c.fill(); c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -h / 2, w, h, 10); c.fill(); c.stroke(); txt(c, name, 0, 2, px, INK, 'center', 'Anton'); c.restore(); };
const dust = (c, lt, n, col, x0, w, y0, h) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * 14 * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.12 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
const unscale = cc => { const m = cc.getTransform(); cc.setTransform(Math.hypot(m.a, m.b), 0, 0, Math.hypot(m.c, m.d), m.e, m.f); };
const puff = (c, x, y, lt, t0, d = .8, s = 1, col = '210,195,170') => { const u = K.seg(lt, t0, t0 + d); if (u <= 0 || u >= 1) return; for (let k = 0; k < 6; k++) { const a = k * 1.05, r = (20 + 60 * u) * s; c.fillStyle = `rgba(${col},${.5 * (1 - u)})`; c.beginPath(); c.arc(x + Math.cos(a) * 40 * u * s, y - 20 * s - Math.abs(Math.sin(a)) * 30 * u * s, r, 0, 7); c.fill(); } };
const seat = (c, x, FL, s, f = 1, col = '#3a3a48') => TW.chair(c, x, FL, FL - 63 * s, f, col);
const ease = (lt, t0, a, b, d = .8) => a + (b - a) * E.io(K.seg(lt, t0, t0 + d));
// kit props: use KS.* when the kit has them, else a temporary local version (stubs are 0-arg no-ops)
const has = n => KS[n] && KS[n].length > 0;
const stampK = (c, x, y, s, which, t, crack = 0) => { if (has('stamp')) return KS.stamp(c, x, y, s, which, t, crack); if (t <= 0) return; c.save(); if (crack > 0) { c.globalAlpha = 1 - .6 * crack; c.translate(0, 30 * crack); } JD.stamp(c, x, y, s, which === 1 ? 'VERSION 1: NOTHING BAD HAPPENED' : 'VERSION 2: TOXIC', t); if (crack > 0) { c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.moveTo(x - 30, y - 90 * s); for (let k = 1; k < 7; k++) c.lineTo(x + (k % 2 ? 26 : -22), y - 90 * s + k * 30 * s * crack); c.stroke(); } c.restore(); };
const claimK = (c, x, y, s, text, t) => { if (has('claimTag')) return KS.claimTag(c, x, y, s, text, t); if (t <= 0) return; const a = E.back(K.clamp(t)); c.save(); c.translate(x, y); c.scale(s * a, s * a); c.font = '30px Anton'; const w = c.measureText(text).width + 40; c.fillStyle = '#2a2a30'; c.strokeStyle = '#fff'; c.lineWidth = 3; rr(c, -w / 2, -24, w, 48, 24); c.fill(); c.stroke(); txt(c, text, 0, 1, 30, '#fff', 'center', 'Anton'); c.restore(); };
const subK = (c, x, y, s, v, label = 'SUBSCRIBERS') => { if (has('subCounter')) return KS.subCounter(c, x, y, s, v, label); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(10,10,14,.85)'; c.strokeStyle = '#fff'; c.lineWidth = 4; rr(c, -260, -60, 520, 120, 60); c.fill(); c.stroke(); c.fillStyle = '#e2342e'; rr(c, -235, -34, 84, 68, 18); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-205, -18); c.lineTo(-205, 18); c.lineTo(-172, 0); c.fill();
  txt(c, Math.round(v).toLocaleString('en-GB'), 40, -12, 52, '#fff', 'center', 'Anton'); txt(c, label, 40, 34, 22, '#bbb', 'center', 'Oswald'); c.restore(); };
const RESC = { W: '#3ab05a', L: '#d8342e', D: '#8a8a90', NC: GOLD };
const hudK = (c, lt, rows, o = {}) => { if (has('recordHUD')) return KS.recordHUD(c, lt, rows, o); const big = o.big || 0, al = o.alpha ?? 1; if (al <= 0) return; c.save(); c.globalAlpha = al; const s = 1 + 1.3 * big, x = 1690 + (960 - 1690) * big - 190 * s, y = 40 + (180 - 40) * big;
  c.translate(x, y); c.scale(s, s); const vis = rows.filter(r => lt >= (r.t ?? 0)); c.fillStyle = 'rgba(12,12,18,.88)'; c.strokeStyle = GOLD; c.lineWidth = 4; rr(c, 0, 0, 380, 64 + vis.length * 46, 12); c.fill(); c.stroke(); txt(c, 'THE RECORD', 190, 32, 30, GOLD, 'center', 'Anton');
  vis.forEach((r, i) => { const a = E.out(K.seg(lt, r.t ?? -9, (r.t ?? -9) + .3)), yy = 86 + i * 46; c.save(); c.globalAlpha = al * a; txt(c, r.who, 20, yy, 26, '#fff', 'left', 'Anton'); let res = r.res; if (res === 'NC') res = lt < (r.t ?? 0) + 1.1 ? ['W', 'L', 'D', '?'][Math.floor(lt * 14) % 4] : 'NO CONTEST'; c.fillStyle = RESC[r.res] || '#888'; const w = res.length > 2 ? 150 : 50; rr(c, 360 - w, yy - 18, w, 36, 6); c.fill(); txt(c, res, 360 - w / 2, yy + 1, 24, '#fff', 'center', 'Anton'); c.restore(); }); c.restore(); };
const chairRowK = (c, x, y, s, n, t) => { if (has('chairRow')) return KS.chairRow(c, x, y, s, n, t); const cols = ['#c8302a', '#2f5ab0', '#3a3a48', '#2a6a4a', '#d89a2a', '#6a3a7a']; for (let k = 0; k < n; k++) { const cx = x + (k - (n - 1) / 2) * 250 * s; c.save(); c.translate(cx, y); c.scale(s, s); c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(0, 0, 90, 14, 0, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.fillStyle = cols[k % 6];
  rr(c, -70, -260, 140, 150, 20); c.fill(); c.stroke(); rr(c, -80, -120, 160, 34, 10); c.fill(); c.stroke(); c.fillStyle = '#202028'; c.fillRect(-60, -86, 12, 86); c.fillRect(48, -86, 12, 86); c.strokeStyle = '#202028'; c.lineWidth = 6; c.beginPath(); c.moveTo(110, 0); c.lineTo(110, -230); c.lineTo(80, -270); c.stroke(); c.fillStyle = '#333'; rr(c, 62, -300, 30, 46, 12); c.fill(); c.restore(); } };
const bottleK = (c, x, y, s, col) => has('bottle') ? KS.bottle(c, x, y, s, col) : PR.bottle(c, x, y, s, { col });
// silhouette figure drawn by hand (for walk-aways): f is a normal fig object
const silFig = (c, f, lt, u, S, b = .12) => { c.save(); c.filter = `brightness(${b})`; A.figure(c, f, lt, u, S); c.restore(); };
const MIC = { near: cc => { cc.save(); unscale(cc); cc.rotate(-.5); cc.fillStyle = '#222'; cc.strokeStyle = INK; cc.lineWidth = 3; rr(cc, -6, -6, 12, 44, 4); cc.fill(); cc.stroke(); cc.fillStyle = '#9a9aa4'; cc.beginPath(); cc.arc(0, -14, 13, 0, 7); cc.fill(); cc.stroke(); cc.restore(); } };
const KST = KS.KSI(), KSB = KS.KSI('box'), KSS = KS.KSI('suit');
const ringFloor = (c, x0, x1, y, lt) => { c.save(); c.fillStyle = '#1a1a24'; c.fillRect(x0 - 30, y, x1 - x0 + 60, 150); c.fillStyle = '#d8d4cc'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(x0, y - 50); c.lineTo(x1, y - 50); c.lineTo(x1 + 30, y); c.lineTo(x0 - 30, y); c.closePath(); c.fill(); c.stroke();
  for (const px of [x0, x1]) { c.fillStyle = '#c8302a'; c.fillRect(px - 10, y - 330, 20, 300); c.strokeRect(px - 10, y - 330, 20, 300); }
  ['#e8e4da', '#c8302a', '#e8e4da'].forEach((col, k) => { c.strokeStyle = col; c.lineWidth = 7; c.beginPath(); c.moveTo(x0, y - 300 + k * 80); c.quadraticCurveTo((x0 + x1) / 2, y - 290 + k * 80 + Math.sin(lt * 3 + k) * 4, x1, y - 300 + k * 80); c.stroke(); }); c.restore(); };
const house = (c, lt, s, warm) => { c.save(); c.translate(960, 470); c.scale(s, s); c.fillStyle = '#6a3a2a'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(-420, -120, 840, 420); c.strokeRect(-420, -120, 840, 420); for (let k = 0; k < 14; k++) for (let j = 0; j < 8; j++) { c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(-420 + (j * 110 + (k % 2) * 55) % 840, -120 + k * 30, 100, 3); }
  c.fillStyle = '#3a2a2a'; c.beginPath(); c.moveTo(-460, -120); c.lineTo(0, -300); c.lineTo(460, -120); c.closePath(); c.fill(); c.stroke();
  for (const [wx, wy, lit] of [[-250, 0, 0], [250, 0, 0], [0, -20, 1], [-250, 180, 0]]) { c.fillStyle = lit ? `rgba(255,${190 + 20 * Math.sin(lt * 3)},110,1)` : '#20283a'; c.fillRect(wx - 60, wy - 50, 120, 100); c.strokeStyle = '#f0ece0'; c.lineWidth = 8; c.strokeRect(wx - 60, wy - 50, 120, 100); c.beginPath(); c.moveTo(wx, wy - 50); c.lineTo(wx, wy + 50); c.stroke(); }
  c.fillStyle = '#1a2a4a'; c.fillRect(190, 140, 110, 160); c.restore(); if (warm > 0) { c.fillStyle = `rgba(255,200,120,${warm})`; c.fillRect(0, 0, SW, SH); } };

window.SHOTS = [
  // 0.00 creator room at night: KSI on a chair facing the camera + ring light; counter rolls to 18M; VERSION 1 stamp on 'nothing bad'
  { plate: 'creator_room', cam: { z: [1.6, 1.75], x: [1680, 1740], y: [930, 950] }, bed: [['night_loop', .08], ['hum_loop', .07]], light: { dir: 1, key: 'rgba(255,240,230,.15)' },
    init: S => { const tD = at(S, 'thirty-first'), tSa = at(S, 'sat'), tCa = at(S, 'camera'), tEi = at(S, 'eighteen'), tHa = at(S, 'hardest'), tTw = at(S, 'twelve'), tLe = at(S, 'leaving'), tPr = at(S, 'promised,'), tNo = at(S, 'nothing'), tHp = at(S, 'happened.');
      const FL = 1300, KX = 1560;
      S.D.figs = [{ x: KX, y: FL, s: 1.85, ...KST, pose: 'sit', facing: 1, mood: 'worried', talk: [tHa, tHp + .6], anim: (o, lt) => { o.lean = Math.sin(lt * 1.1) * 2 - (lt > tSa && lt < tSa + 1.2 ? 4 : 0); if (lt > tLe) o.mood = 'sad'; if (lt > tPr) { o.mood = 'happy'; o.arms = () => ({ shL: 60, elL: -40, shR: 60, elR: -40, handL: 'open', handR: 'open' }); } } }];
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(10,6,30,.3)'; c.fillRect(0, 0, 2560, 1440); seat(c, KX, FL, 1.85, 1, '#2a2a34'); const on = lt < tCa ? 0 : (lt < tCa + .5 ? (Math.sin(lt * 60) > 0 ? 1 : .2) : 1); TW.glow(c, 2420, 580, 420, '255,250,235', .35 * on + .03 * Math.sin(lt * 23)); TW.glow(c, 1800, 900, 600, '255,240,230', .12 * on);
          dust(c, lt, 26, '255,200,255', 1000, 1500, 300, 900); const rec = Math.sin(lt * 5) > 0 && lt > tCa; if (rec) TW.glow(c, 2060, 740, 30, '255,40,40', .9); } ];
      S.D.over = [(c, lt) => dateTag(c, '31 MAY 2026', 220, 90, lt, tD, 40),
        (c, lt) => ntag(c, 'KSI · OLAJIDE OLATUNJI', 330, 190, lt, tSa, 34, tTw),
        (c, lt) => { const a = E.out(K.seg(lt, tEi - .4, tEi)); if (a <= 0) return; c.save(); c.globalAlpha = a; subK(c, 1380, 110 - (1 - a) * 60, .85, 18e6 * E.io(K.seg(lt, tEi, tEi + 1.4))); c.restore(); },
        (c, lt) => card(c, '12 YEARS', lt, { at: tTw, x: 300, y: 300, px: 50, rot: -3, bg: GOLD, until: tNo }),
        (c, lt) => card(c, 'LEAVING THE SIDEMEN', lt, { at: tLe, x: 420, y: 400, px: 46, rot: 2, bg: '#e2342e', color: '#fff', until: tNo + .2 }),
        (c, lt) => stampK(c, 1300, 360, .8, 1, K.seg(lt, tNo, tNo + .5))];
      S.D.sfx = [[tD, 'pop', .25], [tSa, 'creak', .25], [tSa + .6, 'breath', .3], [tCa, 'tick', .3], [tEi, 'riser', .2], [tEi + 1.3, 'chime', .25], [tTw, 'pop', .25], [tLe, 'whoosh_soft', .3], [tNo, 'stamp', .45], [tNo + .05, 'thud', .3]]; } },

  // 0.01 same room, five months on: cold light, calendar flips to OCTOBER; on the sofa with a tablet; v1 cracks, VERSION 2 lands
  { plate: 'creator_room', cam: { z: [2.05, 2.2], x: [960, 1000], y: [1010, 1020] }, bed: [['hum_loop', .08], ['wind_loop', .05]], light: { dir: -1, key: 'rgba(150,190,255,.15)' },
    init: S => { const tFi = at(S, 'Five'), tDi = at(S, 'different'), tBe = at(S, 'Behind'), tTo = at(S, 'toxic.'), tPh = at(S, 'physical.');
      const FL = 1290, KX = 900;
      const TAB = { near: cc => { cc.save(); unscale(cc); cc.rotate(-.2); cc.fillStyle = '#1a1a22'; cc.strokeStyle = INK; cc.lineWidth = 3; rr(cc, -34, -50, 68, 92, 6); cc.fill(); cc.stroke(); cc.fillStyle = '#9ad8ff'; cc.fillRect(-28, -44, 56, 80); cc.fillStyle = '#fff'; for (let k = 0; k < 4; k++) cc.fillRect(-22, -36 + k * 18, 40, 6); cc.restore(); } };
      S.D.figs = [{ x: KX, y: FL, s: 1.3, ...KST, pose: 'sit', facing: 1, mood: 'neutral', hold: TAB, arms: () => ({ shR: 50, elR: -100 }), talk: [tBe, tPh + .5], anim: (o, lt) => { o.lean = -8 + Math.sin(lt * .9) * 2; if (lt > tTo) o.mood = 'angry'; if (lt > tPh) { o.lean = -2; o.mood = 'shocked'; } } }];
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(20,40,80,.32)'; c.fillRect(0, 0, 2560, 1440);
          // sofa (live) under KSI
          c.save(); c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(KX + 60, FL, 300, 22, 0, 0, 7); c.fill(); c.fillStyle = '#4a4a6a'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, KX - 300, FL - 330, 120, 300, 30); c.fill(); c.stroke(); rr(c, KX - 260, FL - 160, 560, 130, 24); c.fill(); c.stroke(); rr(c, KX + 260, FL - 210, 90, 180, 26); c.fill(); c.stroke(); c.fillStyle = '#20202a'; c.fillRect(KX - 240, FL - 32, 24, 32); c.fillRect(KX + 300, FL - 32, 24, 32); c.restore();
          TW.glow(c, KX + 80, FL - 330, 200, '150,210,255', .3 + .08 * Math.sin(lt * 7)); dust(c, lt, 22, '190,210,255', 200, 1500, 300, 900); } ];
      S.D.over = [(c, lt) => { // calendar flips MAY -> OCTOBER
          const u = K.seg(lt, tFi - .2, tFi + 1.4), m = ['MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT'][Math.min(5, Math.floor(u * 6))]; c.save(); c.translate(240, 210); c.rotate(-.03); c.fillStyle = '#f4f0e6'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -110, -110, 220, 220, 10); c.fill(); c.stroke(); c.fillStyle = '#c8302a'; c.fillRect(-110, -110, 220, 60); c.strokeRect(-110, -110, 220, 60); txt(c, '2026', 0, -80, 34, '#fff', 'center', 'Anton'); txt(c, m, 0, 30, 70, INK, 'center', 'Anton');
          if (u > 0 && u < 1) { const ph = (u * 6) % 1; c.save(); c.globalAlpha = 1 - ph; c.translate(60 * ph, -200 * ph); c.rotate(ph); c.fillStyle = '#fffaf0'; rr(c, -100, -40, 200, 140, 6); c.fill(); c.stroke(); c.restore(); } c.restore(); },
        (c, lt) => card(c, '5 MONTHS LATER', lt, { at: tFi, x: 600, y: 120, px: 44, rot: -2, bg: GOLD, until: tTo }),
        (c, lt) => stampK(c, 1420, 280, .7, 1, 1, K.seg(lt, tDi, tDi + .6)),
        (c, lt) => { if (lt < tTo) return; c.save(); if (lt > tPh && lt < tPh + .4) c.translate(Math.sin(lt * 90) * 10, Math.cos(lt * 70) * 8); stampK(c, 1420, 280, .85, 2, K.seg(lt, tTo, tTo + .5)); c.restore(); },
        (c, lt) => { if (lt < tPh) return; const a = E.back(K.seg(lt, tPh, tPh + .3)); c.save(); c.translate(1420, 470); c.scale(a, a); c.rotate(-.04); txt(c, 'PHYSICAL', 6, 6, 92, 'rgba(0,0,0,.5)', 'center', 'Anton'); txt(c, 'PHYSICAL', 0, 0, 92, '#e2342e', 'center', 'Anton'); c.restore(); },
        (c, lt) => claimK(c, 1420, 570, 1, 'HIS CLAIM', K.seg(lt, tTo + .3, tTo + .7)),
        (c, lt) => { if (lt > tPh && lt < tPh + .25) { c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(0, 0, SW, SH); } }];
      S.D.sfx = [[tFi - .2, 'paper', .35], [tFi + .5, 'paper', .25], [tFi + 1, 'paper', .2], [tDi, 'paper_tear', .4], [tBe, 'tension', .2], [tTo, 'stamp', .45], [tTo + .3, 'pop', .2], [tPh, 'hit', .5], [tPh + .05, 'thud', .35]]; } },

  // 0.02 studio set: six empty chairs with mics; question cards flip up; SIDEMEN: NO RESPONSE
  { plate: 'studio', cam: { z: [1.55, 1.55], x: [1000, 1560], y: [960, 960] }, bed: [['hum_loop', .08], ['office_loop', .03]], light: { dir: -1, key: 'rgba(255,220,180,.1)' },
    init: S => { const tWo = at(S, 'who.'), tWh = at(S, 'when.'), tSi = at(S, 'six'), tAn = at(S, 'answered.');
      S.D.live = [(c, lt) => { // blinds over the painted window + dim
          c.fillStyle = 'rgba(14,10,24,.35)'; c.fillRect(0, 0, 2560, 1440); c.fillStyle = 'rgba(30,26,40,.93)'; c.fillRect(620, 90, 1480, 760); c.fillStyle = 'rgba(255,200,140,.18)'; for (let k = 0; k < 24; k++) c.fillRect(620, 100 + k * 31, 1480, 6);
          for (const lx of [700, 1280, 1860]) { const g = c.createLinearGradient(lx, 0, lx, 1400); g.addColorStop(0, 'rgba(255,240,200,.25)'); g.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(lx - 40, 0); c.lineTo(lx + 40, 0); c.lineTo(lx + 260, 1400); c.lineTo(lx - 260, 1400); c.fill(); }
          chairRowK(c, 1280, 1350, 1.0, 6, 1); dust(c, lt, 50, '255,240,210', 300, 2000, 200, 1100); } ];
      const qcard = (c, lt, t0, x, word) => { if (lt < t0) return; const u = E.back(K.seg(lt, t0, t0 + .45)); c.save(); c.translate(x, 260); c.scale(1, Math.max(.02, u)); c.rotate(-.03 + (x % 3) * .02); c.fillStyle = '#f4ead2'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, -130, -120, 260, 240, 16); c.fill(); c.stroke(); txt(c, '?', 0, -25, 130, '#e2342e', 'center', 'Anton'); txt(c, word, 0, 80, 44, INK, 'center', 'Anton'); c.restore(); };
      S.D.over = [(c, lt) => qcard(c, lt, tWo, 560, 'WHO'), (c, lt) => qcard(c, lt, tWh, 960, 'WHEN'), (c, lt) => qcard(c, lt, tSi - .2, 1360, 'WHAT'),
        (c, lt) => claimK(c, 960, 470, 1.3, 'SIDEMEN: NO RESPONSE', K.seg(lt, tAn - .2, tAn + .4))];
      S.D.sfx = [[.1, 'creak', .15], [tWo, 'paper', .35], [tWo + .05, 'pop', .25], [tWh, 'paper', .35], [tWh + .05, 'pop', .25], [tSi - .2, 'paper', .35], [tSi, 'pop', .25], [tAn - .2, 'tension', .25], [tAn, 'thud', .3]]; } },

  // 0.03 montage on the arena: ring fight -> handshake; drink shelf + $1.2B; judges' desk buzzer. THE RECORD ticks W W W
  { plate: 'arena', cam: { z: [2.2, 2.3], x: [560, 1990], y: [1000, 1000] }, bed: [['crowd_loop', .15]], light: { dir: 1, key: 'rgba(255,250,230,.15)' },
    init: S => { const tDe = at(S, 'decade,'), tLo = at(S, 'loudest'), tFo = at(S, 'fought'), tBu = at(S, 'business'), tDr = at(S, 'drink'), tBi = at(S, 'billion'), tJu = at(S, 'judged'), tTa = at(S, 'Talent.');
      const L = S.end - S.start, w1 = (tDr - .35) / L, w2 = (tJu - .35) / L, wd = .3 / L;
      S.D.cam.ease = u => u < w1 ? 0 : u < w1 + wd ? .5 * E.io((u - w1) / wd) : u < w2 ? .5 : u < w2 + wd ? .5 + .5 * E.io((u - w2) / wd) : 1;
      const RF = 1139, DESK = 1300;
      const punch = (t0) => lt => Math.max(0, 1 - Math.abs(lt - t0 - .15) / .2);
      const GUARD = (lt, k, p) => ({ shL: 50 + Math.sin(lt * 6 + k) * 6, elL: -130, shR: 40 + 50 * p, elR: -125 + 120 * p, handL: 'fist', handR: 'fist' });
      S.D.figs = [{ x: 380, y: RF, s: .95, ...KSB, facing: 1, mood: 'angry', anim: (o, lt) => { const p = punch(tFo)(lt) + punch(tFo + .5)(lt); o.arms = () => lt > tBu ? { shR: 70, elR: -15, handR: 'open', shL: 10, elL: 20 } : GUARD(lt, 0, p); o.lean = 4 * p; if (lt > tBu) o.mood = 'smug'; } },
        { x: 640, y: RF, s: .95, ...KS.LOGAN('box'), facing: -1, mood: 'angry', anim: (o, lt) => { const p = punch(tFo + .9)(lt); o.arms = () => lt > tBu ? { shR: 70, elR: -15, handR: 'open', shL: 10, elL: 20 } : GUARD(lt, 2, p); if (lt > tFo + .3 && lt < tFo + .6) o.lean = -8; if (lt > tBu) o.mood = 'happy'; } },
        { x: 1660, y: 1300, s: 1.0, ...KST, facing: -1, mood: 'happy', hold: { near: cc => { cc.save(); unscale(cc); bottleK(cc, 0, 40, 1.9, 'blue'); cc.restore(); } }, anim: (o, lt) => { if (lt < tDr - .45 || lt > tJu - .2) o.x = -9999; o.arms = () => ({ shR: 70 + 10 * Math.sin(lt * 2), elR: -60 }); if (lt > tBi) o.mood = 'smug'; } },
        { x: 2010, y: DESK, s: 1.0, ...KSS, facing: 1, mood: 'smug', anim: (o, lt) => { const p = K.seg(lt, tJu, tJu + .2) * (1 - K.seg(lt, tJu + .5, tJu + .8)); o.arms = () => ({ shR: 40 + 30 * p, elR: -20 - 30 * p, handR: 'fist' }); o.lean = 4 + 6 * p; if (lt > tJu) o.mood = 'happy'; } }];
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(10,8,20,.3)'; c.fillRect(0, 0, 2560, 1440); // banner over the painted hoop
          c.save(); c.fillStyle = '#16161e'; c.strokeStyle = GOLD; c.lineWidth = 6; rr(c, 1000, 400, 560, 230, 10); c.fill(); c.stroke(); txt(c, 'FRIDAY NIGHT', 1280, 470, 60, GOLD, 'center', 'Anton'); txt(c, 'LIVE', 1280, 560, 80, '#fff', 'center', 'Anton'); c.restore();
          for (let k = 0; k < 3; k++) TW.glow(c, 400 + k * 900, 300, 260, '255,255,255', .2 + .1 * Math.sin(lt * 3 + k));
          for (let k = 0; k < 20; k++) { const ph = (lt * .6 + k * .37) % 1; if (ph < .15) TW.glow(c, (k * 397) % 2560, 200 + (k * 131) % 450, 40, '255,255,255', .6); }
          { const ra = 1 - K.seg(lt, tDr - .35, tDr - .1); if (ra > 0) { c.save(); c.globalAlpha = ra; c.drawImage(K.imgs.ring, 0, 600, 1200, 675); for (let k = 0; k < 16; k++) { const ph = (lt * .6 + k * .37) % 1; if (ph < .15) TW.glow(c, (k * 211) % 1200, 650 + (k * 97) % 250, 30, '255,255,255', .6); } c.restore(); } }
          // drinks shelf, region B
          c.save(); c.fillStyle = '#2a2018'; c.strokeStyle = INK; c.lineWidth = 6; for (const sy of [880, 1080, 1280]) { rr(c, 1020, sy, 520, 26, 4); c.fill(); c.stroke(); } c.fillRect(1030, 860, 22, 440); c.fillRect(1508, 860, 22, 440); c.restore();
          const cols = ['blue', 'red', 'ice', 'blue', 'red'], up = K.seg(lt, tDr - .4, tDr + .6);
          for (const sy of [880, 1080, 1280]) for (let k = 0; k < 4; k++) bottleK(c, 1110 + k * 115, sy - 2, 1.9 * Math.max(.01, Math.min(1, up * 3 - k * .2)), cols[(k + sy / 200) % 5 | 0]);
          TW.glow(c, 1280, 1050, 380, '120,200,255', .25 * up);
          // judges' desk back + chair, region C
          } ];
      S.D.front = [(c, lt) => { const p = K.seg(lt, tJu, tJu + .2) * (1 - K.seg(lt, tJu + .5, tJu + .8)); c.save(); c.fillStyle = '#20202c'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, 1840, 1190, 600, 170, 10); c.fill(); c.stroke(); c.fillStyle = GOLD; rr(c, 1840, 1190, 600, 22, 6); c.fill();
          c.fillStyle = '#8a6a1a'; rr(c, 2140, 1160 + 8 * p, 110, 34, 8); c.fill(); c.stroke(); c.fillStyle = '#ffd84a'; c.beginPath(); c.ellipse(2195, 1158 + 10 * p, 48, 18, 0, 0, 7); c.fill(); c.stroke(); c.restore(); if (lt > tJu) { const f = 1 - K.seg(lt, tJu, tJu + 1.5); TW.glow(c, 2175, 1100, 700, '255,210,80', .8 * f); for (let k = 0; k < 24; k++) { const ph = ((lt - tJu) * .5 + k / 24) % 1; c.fillStyle = GOLD; c.fillRect(1850 + (k * 97) % 650, 500 + ph * 800, 10, 16); } } }];
      S.D.over = [(c, lt) => card(c, 'THE LOUDEST MAN ON BRITISH YOUTUBE', lt, { at: tLo, x: 640, y: 110, px: 44, rot: -2, bg: GOLD, until: tFo + .8 }),
        (c, lt) => card(c, 'BOXER', lt, { at: tFo, x: 480, y: 220, px: 52, rot: 2, bg: '#e2342e', color: '#fff', until: tDr - .3 }),
        (c, lt) => card(c, 'BUSINESS PARTNERS', lt, { at: tBu, x: 560, y: 320, px: 44, rot: -2, until: tDr - .3 }),
        (c, lt) => { if (lt < tBi - .3 || lt > tJu - .3) return; c.fillStyle = 'rgba(10,10,16,.75)'; rr(c, 20, 330, 470, 150, 14); c.fill(); JD.counter(c, 255, 385, 58, 1.2e9 * E.io(K.seg(lt, tBi - .3, tBi + 1)), '$'); txt(c, 'A YEAR IN DRINK SALES', 255, 445, 30, '#fff', 'center', 'Anton'); },
        (c, lt) => card(c, "BRITAIN'S GOT TALENT JUDGE", lt, { at: tJu, x: 560, y: 160, px: 44, rot: -2, bg: GOLD }),
        (c, lt) => hudK(c, lt, [{ who: 'vs WELLER', res: 'W', t: tFo + .2 }, { who: 'vs LOGAN', res: 'W', t: tBu }, { who: 'PRIME', res: 'W', t: tBi }], { alpha: 1 })];
      S.D.sfx = [[.1, 'crowd_cheer', .2], [tLo, 'pop', .2], [tFo + .15, 'hit', .4], [tFo + .65, 'hit', .35], [tFo + 1.05, 'whoosh', .3], [tBu, 'chime', .3], [tDr - .35, 'whoosh', .4], [tDr, 'pop', .25], [tBi, 'coins_cascade', .3], [tBi + .1, 'chime', .25], [tJu - .35, 'whoosh', .4], [tJu, 'hit', .3], [tJu + .05, 'crowd_cheer', .3], [tTa, 'swell', .2]]; } },

  // 0.04 TITLE: KSI alone left, six silhouettes walk away right; title slams; dive into a Watford window
  { plate: 'title', cam: { z: [1.0, 1.12], x: [1280, 1280], y: [720, 760] }, bed: [['wind_loop', .08], ['hum_loop', .05]], light: {},
    init: S => { const tNe = at(S, 'never'), tLo = at(S, 'losing'), tFr = at(S, 'friends?'), tBa = at(S, 'back'), tBe = at(S, 'bedroom'), tWa = at(S, 'Watford.');
      const FL = 1240, six = [0, 1, 2, 3, 4, 5].map(k => ({ x: 1500 + k * 150, y: FL - k % 2 * 20, s: .9, ...KS.SIDEMAN(k), facing: 1, walk: { x0: 1450 + k * 150, x1: 2900 + k * 150, t0: tLo + k * .15, dur: 6 } }));
      S.D.figs = [{ x: 620, y: FL + 120, s: 2.2, ...KST, facing: 1, mood: 'sad', anim: (o, lt) => { o.lean = Math.sin(lt) * 2; o.arms = () => ({ shL: 8, elL: 10, shR: 8, elR: 10 }); } }];
      S.D.live = [(c, lt, u) => { c.save(); const g = c.createLinearGradient(0, FL - 40, 0, 1440); g.addColorStop(0, 'rgba(255,220,160,.35)'); g.addColorStop(1, 'rgba(0,0,0,.6)'); c.fillStyle = g; c.fillRect(0, FL - 40, 2560, 500); c.restore(); TW.glow(c, 2400, FL - 200, 700, '255,230,170', .35);
          dust(c, lt, 40, '255,220,255', 0, 2560, 0, 1440); for (const f of six) silFig(c, f, lt, u, S, .08); }];
      S.D.over = [(c, lt) => { const a = E.back(K.seg(lt, tFr - .3, tFr + .1)); if (a <= 0) return; const out = K.seg(lt, tBa, tBa + .5); c.save(); c.globalAlpha = 1 - out; c.translate(960, 300); c.scale(a, a); c.rotate(-.02);
          txt(c, 'WHY KSI REALLY LEFT', 8, -52, 120, 'rgba(0,0,0,.5)', 'center', 'Anton'); txt(c, 'WHY KSI REALLY LEFT', 0, -60, 120, '#fff', 'center', 'Anton'); txt(c, 'THE SIDEMEN', 8, 78, 100, 'rgba(0,0,0,.5)', 'center', 'Anton'); txt(c, 'THE SIDEMEN', 0, 70, 100, GOLD, 'center', 'Anton'); c.restore(); },
        (c, lt) => { const a = K.seg(lt, tBa, tBa + .6); if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = '#141a30'; c.fillRect(0, 0, SW, SH); for (let k = 0; k < 40; k++) { c.fillStyle = `rgba(255,255,255,${.3 + .3 * Math.sin(lt * 2 + k)})`; c.fillRect((k * 337) % SW, (k * 97) % 400, 3, 3); }
          const z = 1 + 7 * Math.pow(K.seg(lt, tBe, tWa + .9), 2.2); c.translate(960, 450); c.scale(z, z); c.translate(-960, -450); house(c, lt, 1, 0); c.restore(); const w = K.seg(lt, tWa + .3, tWa + 1); if (w > 0) { c.fillStyle = `rgba(255,200,120,${w})`; c.fillRect(0, 0, SW, SH); }
          if (lt > tBa + .3) dateTag(c, 'WATFORD', 960, 90, lt, tBe - .3, 44); }];
      S.D.sfx = [[tLo, 'footsteps', .25], [tFr - .3, 'hit', .45], [tFr, 'drum', .3], [tBa, 'whoosh', .35], [tBe, 'riser', .25], [tWa, 'whoosh_soft', .35]]; } },
];
