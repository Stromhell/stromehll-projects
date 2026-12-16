// EK act 4 - Suing the Reactors: Jun 2025 suits vs three streamers ('I don't care'); Jun 2026 fair-use ruling leaning on his own 2017 case;
// the tally (lost / dropped / settled, 0 won on the merits); the divorce prediction about an old friend, and the divorce that came instead.
// Plates: office, courtroom, chart, podcast.
for (const n of ['office', 'courtroom', 'chart', 'podcast']) K.load(n, PL + n + '.jpg');
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
// word anchor with a fallback estimated from the word's place in the VO text
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const ease = (lt, t0, a, b, d = .8) => a + (b - a) * E.io(K.seg(lt, t0, t0 + d));
const card = (c, t, lt, o = {}) => K.card(c, t, lt, Object.assign({}, o, { px: Math.min(52, o.px ?? 42), until: o.until ?? (o.at ?? 0) + 3.6 }));
const dateTag = (c, s, x, y, lt, t0, px = 40, until = 99) => { const a = E.back(K.seg(lt, t0, t0 + .35)) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.rotate(-.03); c.font = `${px}px Anton`; const w = c.measureText(s).width + 36; c.fillStyle = '#f4ead2'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -px * .75, w, px * 1.5, 6); c.fill(); c.stroke(); txt(c, s, 0, 0, px, '#8a2a1a', 'center', 'Anton'); c.restore(); };
const dust = (c, lt, n, col, x0, w, y0, h) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * 14 * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.12 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
const unscale = cc => { const m = cc.getTransform(); cc.setTransform(Math.hypot(m.a, m.b), 0, 0, Math.hypot(m.c, m.d), m.e, m.f); };
const seat = (c, x, FL, s, f = 1, col = '#3a3a48') => TW.chair(c, x, FL, FL - 63 * s, f, col);
const SY = (FL, s) => FL - 63 * s; // seated figure y for seat()
const bubble = (c, s, x, y, lt, t0, until = 99, px = 38, tx = null, ty = null) => { const a = E.back(K.seg(lt, t0, t0 + .3)) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.font = `${px}px Anton`; const lines = s.split('\n'), w = Math.max(...lines.map(l => c.measureText(l).width)) + 50, h = lines.length * px * 1.2 + 30;
  c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -w / 2, -h / 2, w, h, 24); c.fill(); c.stroke(); if (tx != null) { c.beginPath(); c.moveTo(-18, h / 2 - 3); c.lineTo((tx - x) / a, (ty - y) / a); c.lineTo(18, h / 2 - 3); c.fill(); c.stroke(); c.fillRect(-16, h / 2 - 8, 32, 8); }
  lines.forEach((l, i) => txt(c, l, 0, -h / 2 + 15 + px * .6 + i * px * 1.2, px, INK, 'center', 'Anton')); c.restore(); };
// THE RULEBOOK rule texts
const RT = { 0: 'CRITICISING IT = FAIR USE', 1: 'KIDS AT HOME = DESPICABLE', 2: 'AN EMPLOYEE = EVEN WORSE', 3: 'JUST GET A DIVORCE', 4: 'FULLY ACCEPT IT. TALK OPENLY', 5: 'A PERFECT APOLOGY GOES INTO DETAIL', 6: '"PATHETIC" = PLAYING THE PART' };
const RL = (n, t = -1, extra = {}) => Object.assign({ n: String(n), text: RT[n], t }, extra);
const BOOK = (rules, o = {}) => (c, lt) => EK.rulebook(c, lt, rules, Object.assign({ alpha: .85 }, o));
const claim = (c, x, y, s, text, lt, t0, kind) => { if (lt < t0) return; EK.claim(c, x, y, s, text, K.clamp((lt - t0) / .4), kind); };
// podcast-studio dressing (plate px): plain lit THE SHOW sign over the neon, LED strip, dust
const showSign = (c, lt, sx = 1300, sy = 300, on = 1) => { c.save(); if (on > 0) TW.glow(c, sx, sy, 460, '255,120,200', (.22 + .05 * Math.sin(lt * 3)) * on); c.fillStyle = 'rgba(22,10,30,.94)'; rr(c, sx - 380, sy - 85, 760, 170, 20); c.fill(); c.strokeStyle = `rgba(255,140,220,${(.3 + .6 * on) * (.85 + .15 * Math.sin(lt * 5))})`; c.lineWidth = 6; c.stroke();
  if (on > 0) { c.shadowColor = '#ff6ad8'; c.shadowBlur = 28 * on; } txt(c, 'THE SHOW', sx, sy + 6, 104, on > 0 ? `rgba(255,232,250,${.25 + .75 * on})` : 'rgba(120,100,120,.6)', 'center', 'Anton'); c.restore(); };
const ledStrip = (c, lt, x0, y, n, on = 1) => { for (let k = 0; k < n; k++) { c.fillStyle = `hsla(${(k * 15 + lt * 80) % 360},90%,60%,${.55 * on})`; c.fillRect(x0 + k * 46, y, 30, 8); } };
// a desk front panel (covers seated legs), plate px
const deskFront = (c, x0, x1, top, fl, col = '#2a2430') => { c.save(); c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 6; rr(c, x0 - 20, top - 20, x1 - x0 + 40, 30, 6); c.fill(); c.stroke(); c.fillStyle = '#1e1a24'; c.fillRect(x0, top + 10, x1 - x0, fl - top - 10); c.strokeRect(x0, top + 10, x1 - x0, fl - top - 10); c.restore(); };
const mic = (c, x, y, lt, k = 0, base = 1010) => { c.save(); c.strokeStyle = '#18181c'; c.lineWidth = 9; c.beginPath(); c.moveTo(x + 60, base); c.lineTo(x + 70, y - 60); c.lineTo(x + 10, y); c.stroke(); c.fillStyle = '#2a2a32'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, x - 18, y - 30, 40, 70, 18); c.fill(); c.stroke(); TW.glow(c, x + 2, y + 50, 14, '255,60,60', .5 + .4 * Math.sin(lt * 4 + k)); c.restore(); };
// a folder / document (centre), with a label
const folder = (c, x, y, w, h, rot, label, col = '#e8c878', px = 26) => { c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(-w / 2 + 6, -h / 2 + 8, w, h); c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -h / 2 - 16, w * .4, 24, 5); c.fill(); c.stroke(); rr(c, -w / 2, -h / 2, w, h, 6); c.fill(); c.stroke();
  c.fillStyle = '#fbf6e8'; c.fillRect(-w / 2 + 16, -h / 2 + 16, w - 32, 44); c.strokeRect(-w / 2 + 16, -h / 2 + 16, w - 32, 44); txt(c, label, 0, -h / 2 + 39, px, INK, 'center', 'Anton'); c.fillStyle = 'rgba(0,0,0,.18)'; for (let k = 0; k < 3; k++) c.fillRect(-w / 2 + 24, -h / 2 + 80 + k * 18, w - 48, 4); c.restore(); };
const PHONE = (s = 1, lit = 1) => ({ near: cc => { cc.save(); unscale(cc); cc.scale(s, s); cc.fillStyle = '#16161c'; cc.strokeStyle = INK; cc.lineWidth = 2.5; rr(cc, -11, -40, 22, 42, 4); cc.fill(); cc.stroke(); cc.fillStyle = `rgba(150,200,255,${.4 + .5 * lit})`; cc.fillRect(-8, -36, 16, 32); cc.restore(); } });
const FOLD = () => ({ shL: 70, elL: -125, shR: 70, elR: -125 }); // arms folded across chest
const B4 = (extra = {}) => [0, 1, 2, 3, 4, 5].map(n => RL(n, -1, extra[n] || {}));
const GAVEL = (s = 1) => ({ near: cc => { cc.save(); unscale(cc); cc.scale(s, s); cc.fillStyle = '#6a3a1a'; cc.strokeStyle = INK; cc.lineWidth = 2; cc.fillRect(-4, -40, 8, 46); cc.strokeRect(-4, -40, 8, 46); rr(cc, -24, -58, 48, 24, 5); cc.fill(); cc.stroke(); cc.restore(); } });
// streamer desk with monitor + LIVE light; a faceless headset silhouette sits at it (plate px, floor FL)
const streamDesk = (c, x, FL, lt, k, live = 1) => { const s = 1.25; c.save(); c.fillStyle = '#2a2a34'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(x - 12, FL - 150, 24, 150); c.beginPath(); c.ellipse(x, FL - 4, 60, 12, 0, 0, 7); c.fill(); c.stroke(); rr(c, x - 70, FL - 175, 140, 28, 8); c.fill(); c.stroke(); c.restore();
  EK.silhouette(c, x - 60, FL - 150, s, null, { sit: true, col: ['#2a2638', '#26303a', '#382a2e'][k] }); c.save(); c.strokeStyle = '#d8d8e0'; c.lineWidth = 6; c.beginPath(); c.arc(x - 60, FL - 150 - 202 * s, 50 * s, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); c.fillStyle = '#d8d8e0'; c.fillRect(x - 60 - 58 * s, FL - 150 - 210 * s, 14, 34); c.restore();
  c.save(); c.fillStyle = '#4a3a2a'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, x - 190, FL - 260, 380, 26, 5); c.fill(); c.stroke(); c.fillRect(x - 175, FL - 234, 18, 234); c.fillRect(x + 157, FL - 234, 18, 234);
  c.fillStyle = '#101018'; rr(c, x + 40, FL - 380, 150, 110, 8); c.fill(); c.stroke(); c.fillRect(x + 107, FL - 272, 16, 14); const fl = .5 + .5 * Math.sin(lt * 6 + k * 2); c.fillStyle = `rgba(${120 + k * 40},${160 - k * 20},255,${.25 + .1 * fl})`; c.fillRect(x + 48, FL - 372, 134, 94);
  const on = live * (Math.sin(lt * 5 + k) > -.3 ? 1 : .35); c.fillStyle = `rgba(230,40,40,${on})`; rr(c, x - 50, FL - 470, 100, 40, 8); c.fill(); TW.glow(c, x, FL - 450, 70, '255,60,60', .35 * on); txt(c, 'LIVE', x, FL - 449, 28, '#fff', 'center', 'Anton'); c.restore(); };
// crystal ball on a stand (centre bottom at x,y)
const crystal = (c, x, y, lt, glow = 1) => { c.save(); c.fillStyle = '#4a3020'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 50, y); c.lineTo(x + 50, y); c.lineTo(x + 30, y - 30); c.lineTo(x - 30, y - 30); c.closePath(); c.fill(); c.stroke();
  const g = c.createRadialGradient(x - 20, y - 100, 10, x, y - 80, 70); g.addColorStop(0, '#e8d8ff'); g.addColorStop(.5, '#8a5ad8'); g.addColorStop(1, '#3a1a6a'); c.fillStyle = g; c.beginPath(); c.arc(x, y - 80, 62, 0, 7); c.fill(); c.stroke();
  c.save(); c.beginPath(); c.arc(x, y - 80, 60, 0, 7); c.clip(); c.strokeStyle = 'rgba(255,230,255,.5)'; c.lineWidth = 6; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(x, y - 80, 18 + k * 14, lt * (2 + k) + k, lt * (2 + k) + k + 2.2); c.stroke(); } c.restore();
  TW.glow(c, x, y - 80, 220, '190,130,255', (.3 + .15 * Math.sin(lt * 4)) * glow); c.restore(); };

window.SHOTS = [
  // 4.00 office: three streamer desks (faceless, LIVE lights); three lawsuit folders slide across to them; Ethan at his desk, arms folded: 'I DON'T CARE'. JUN 2025
  { plate: 'office', cam: { z: [1.38, 1.54], x: [1100, 1180], y: [930, 940] }, bed: [['office_loop', .1], ['hum_loop', .04]], light: { dir: 1, key: 'rgba(200,215,255,.12)' },
    init: S => { const tFa = at(S, 'Fair'), tSu = at(S, 'suing'), tJu = at(S, 'June'), tCo = at(S, 'company'), tSd = at(S, 'sued'), tTh = at(S, 'three'), tRe = at(S, 'reactions'), tCr = at(S, 'critics'), tHy = at(S, 'hypocritical'), tDo = at(S, "don't"), FL = 1300, ES = 1.42, DX = [1180, 1480, 1780];
      const fT = [tSd, tTh, tTh + .7];
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(10,14,30,.28)'; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1700, 860, 760, '120,150,255', .12); DX.forEach((x, k) => streamDesk(c, x, FL, lt, k, 1)); dust(c, lt, 26, '220,230,255', 0, 2560, 300, 1000);
          seat(c, 560, FL, ES, 1, '#2e2a36'); }];
      S.D.figs = [{ x: 560, y: SY(FL, ES), s: ES, ...EK.ETHAN(), pose: 'sit', facing: 1, mood: 'smug', talk: [tDo - .4, tDo + .8], anim: (o, lt) => { o.lean = -4 + Math.sin(lt * 1.3) * 2; if (lt > tSd) o.arms = () => ({ shR: 80, elR: -10, handR: 'point' }); if (lt > tCr) { o.arms = FOLD; o.mood = 'neutral'; } if (lt > tDo - .3) { o.mood = 'smug'; o.lean = -8; } } }];
      S.D.front = [(c, lt) => { deskFront(c, 330, 860, 1090, FL, '#3a2c22'); c.fillStyle = '#18181e'; rr(c, 380, 1020, 150, 70, 6); c.fill(); TW.glow(c, 455, 1050, 50, '120,200,255', .35);
          fT.forEach((t, k) => { const u = E.out(K.seg(lt, t - .2, t + .6)); if (u <= 0) return; const x = 760 + (DX[k] + 110 - 760) * u, y = FL - 300 - Math.sin(u * Math.PI) * 140; folder(c, x, y, 190, 130, -.08 + .06 * k, 'LAWSUIT', '#e8c878', 30); }); }];
      S.D.over = [BOOK(B4()), (c, lt) => dateTag(c, 'JUN 2025', 230, 110, lt, tJu, 44),
        (c, lt) => card(c, 'MR FAIR USE, SUING', lt, { at: tFa, x: 600, y: 230, px: 44, rot: -2, bg: GOLD, until: tCo }),
        (c, lt) => card(c, '3 STREAMERS SUED', lt, { at: tTh, x: 600, y: 230, px: 44, rot: 2, until: tCr }),
        (c, lt) => card(c, "FOR REACTING TO HIS VIDEO", lt, { at: tRe, x: 600, y: 330, px: 32, rot: -1, until: tCr }),
        (c, lt) => card(c, '"HYPOCRITICAL"', lt, { at: tHy - .3, x: 1000, y: 230, px: 44, rot: -2, bg: '#e2342e', color: '#fff', until: tDo }),
        (c, lt) => bubble(c, "I DON'T CARE", 480, 260, lt, tDo - .2, 99, 52, 300, 400), (c, lt) => claim(c, 480, 175, .9, "HIS WORDS", lt, tDo)];
      S.D.sfx = [[tFa, 'pop', .2], [tSu, 'paper', .25], [tJu, 'tick', .2], [tSd - .2, 'whoosh', .3], [tSd + .5, 'paper', .3], [tTh - .2, 'whoosh', .3], [tTh + .5, 'paper', .3], [tTh + .5, 'whoosh', .3], [tTh + 1.2, 'paper', .3], [tRe, 'typing', .15], [tHy, 'drum', .2], [tDo - .2, 'pop', .35], [tDo + .6, 'thud', .25]]; } },

  // 4.01 courtroom: the judge holds up the 2017 ruling; it glows; RULE 0 circled red on 'own'; FAIR USE stamp on the streamer's folder; gavel. JUN 2026
  { plate: 'courtroom', cam: { z: [1.3, 1.48], x: [1210, 1290], y: [880, 890] }, bed: [['hum_loop', .08], ['crowd_loop', .04]], light: { dir: -1, key: 'rgba(255,230,190,.14)' },
    init: S => { const tWa = at(S, 'way.'), tJn = at(S, 'June'), tJu = at(S, 'judge'), tRu = at(S, 'ruled'), tFa = at(S, 'fair'), tLe = at(S, 'leaned'), tOw = at(S, 'own'), tSe = at(S, 'seventeen.'), tAp = at(S, 'appeal.'), BY = 900, FL = 1300;
      const bang = lt => [tRu, tFa + .2, tAp].reduce((m, t) => Math.max(m, 1 - Math.abs(lt - t) / .2), 0), docU = lt => E.out(K.seg(lt, tLe - .5, tLe + .2));
      S.D.live = [(c, lt) => { TW.glow(c, 1280, 500, 700, '255,230,190', .12 + .03 * Math.sin(lt)); dust(c, lt, 30, '255,230,200', 300, 2000, 200, 1000); }];
      S.D.figs = [{ x: 1280, y: BY + 10, s: 1.7, ...EK.JUDGE(), pose: 'sit', facing: 1, mood: 'neutral', anim: (o, lt) => { const b = bang(lt); o.hold = GAVEL(1.5); o.arms = () => ({ shR: 40 + 60 * (1 - b), elR: -90 + 50 * b, shL: 20 + 100 * docU(lt), elL: -60 + 40 * docU(lt) }); if (lt > tOw) o.mood = 'smug'; } }];
      S.D.front = [(c, lt) => { c.fillStyle = '#6a4226'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, 1020, BY - 140, 520, 200, 8); c.fill(); c.stroke(); c.fillStyle = '#7a5030'; c.fillRect(1030, BY - 140, 500, 26); txt(c, 'FEDERAL COURT', 1280, BY - 40, 32, '#f2d890', 'center', 'Anton'); if (bang(lt) > .6) TW.sparkle(c, 1360, BY - 150, lt * 3, .8);
          // the 2017 ruling, raised in the judge's left hand
          const d = docU(lt); if (d > 0) { const x = 1090, y = BY - 330 - 40 * d; TW.glow(c, x, y, 260, '255,230,140', .45 * d * (.8 + .2 * Math.sin(lt * 5))); c.save(); c.globalAlpha = d; c.translate(x, y); c.rotate(-.06); c.fillStyle = '#fffaf0'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(-100, -130, 200, 260); c.strokeRect(-100, -130, 200, 260); txt(c, '2017 RULING', 0, -95, 30, INK, 'center', 'Anton'); txt(c, "ETHAN'S OWN CASE", 0, -55, 20, '#8a2a1a', 'center', 'Oswald'); c.fillStyle = '#bbb'; for (let k = 0; k < 6; k++) c.fillRect(-80, -20 + k * 22, 160, 4); txt(c, 'FAIR USE', 0, 110, 28, '#1f8a4a', 'center', 'Anton'); c.restore(); }
          // the streamer's folder on the ledge with a FAIR USE stamp
          const fu = E.out(K.seg(lt, tJu - .4, tJu + .2)); if (fu > 0) { folder(c, 1460 + (1 - fu) * 600, BY - 175, 230, 150, .06, 'STREAMER CASE', '#e8c878', 26); LJ.stamp(c, 1460, BY - 150, .55, 'FAIR USE', '#1f8a4a', K.seg(lt, tFa, tFa + .3)); } }];
      S.D.over = [BOOK(B4({ 0: { circle: tOw } }), { alpha: .9 }), (c, lt) => dateTag(c, 'JUN 2026', 230, 110, lt, tJn, 44),
        (c, lt) => card(c, "IT DIDN'T GO HIS WAY", lt, { at: .3, x: 560, y: 230, px: 44, rot: -2, bg: GOLD, until: tFa }),
        (c, lt) => card(c, 'RULING: FAIR USE', lt, { at: tFa, x: 330, y: 230, px: 46, rot: 2, bg: '#1f8a4a', color: '#fff', until: tOw }),
        (c, lt) => card(c, 'HIS OWN CASE,\nUSED AGAINST HIM', lt, { at: tOw, x: 330, y: 250, px: 44, rot: -2, bg: '#e2342e', color: '#fff', until: tAp }),
        (c, lt) => card(c, "HE SAID HE'D APPEAL", lt, { at: tAp - .3, x: 330, y: 230, px: 44, rot: 1.5, until: 99 })];
      S.D.sfx = [[tWa, 'drum', .2], [tJn, 'tick', .2], [tRu, 'hit', .4], [tFa - .4, 'whoosh_soft', .25], [tFa + .2, 'stamp', .45], [tLe - .4, 'paper', .3], [tLe, 'chime', .25], [tOw, 'scrape', .3], [tSe, 'swell', .2], [tAp, 'hit', .4]]; } },

  // 4.02 the tally on the chart plate: scoreboard flips row by row; WON ON THE MERITS: 0 thuds
  { plate: 'chart', cam: { z: [1.0, 1.16], x: [1240, 1320], y: [720, 730] }, bed: [['hum_loop', .1], ['drone', .04]], light: { dir: 1, key: 'rgba(150,190,255,.1)' },
    init: S => { const tOt = at(S, 'other'), tDr = at(S, 'dropped'), tSt = at(S, 'settled.'), tNo = at(S, 'Not'), tWo = at(S, 'won'), tMe = at(S, 'merits.');
      S.D.live = [(c, lt) => { for (let k = 0; k < 14; k++) { const x = (k * 197 + lt * 30) % 2560, y = 200 + (k * 131) % 1000; TW.glow(c, x, y, 60, '120,180,255', .2 + .1 * Math.sin(lt * 2 + k)); } dust(c, lt, 30, '160,200,255', 0, 2560, 100, 1200); }];
      S.D.over = [BOOK(B4(), { alpha: .7 }), (c, lt) => card(c, 'THE TALLY', lt, { at: .2, x: 720, y: 110, px: 48, rot: -2, bg: GOLD, until: 99 }),
        (c, lt) => { const a = E.out(K.seg(lt, 0, .5)); c.save(); c.globalAlpha = a; c.translate(0, (1 - a) * 80); EK.scoreboard(c, 720, 420, .95, [{ l: 'STREAMER 1', r: 'LOST (FAIR USE)', t: -1, col: '#e2342e' }, { l: 'STREAMER 2', r: 'DROPPED', t: tDr, col: '#c8c8d0' }, { l: 'STREAMER 3', r: 'SETTLED', t: tSt, col: '#f2c14a' }], lt); c.restore(); },
        (c, lt) => { const a = E.back(K.seg(lt, tWo - .2, tWo + .2)); if (a <= 0) return; const sh = Math.max(0, 1 - (lt - tMe) / .3) * (lt > tMe ? 10 : 0); c.save(); c.translate(720 + Math.sin(lt * 60) * sh, 740); c.scale(a, a); c.fillStyle = 'rgba(14,12,20,.9)'; rr(c, -360, -64, 720, 128, 16); c.fill(); c.strokeStyle = '#e2342e'; c.lineWidth = 5; c.stroke(); txt(c, 'WON ON THE MERITS:', -40, 2, 48, '#fff', 'center', 'Anton'); JD.counter(c, 260, 2, 92, 0, ''); c.restore(); }];
      S.D.sfx = [[.2, 'pop', .2], [.3, 'tick', .2], [tOt, 'whoosh_soft', .2], [tDr, 'tick', .3], [tDr + .1, 'paper', .2], [tSt, 'tick', .3], [tSt + .1, 'coins', .2], [tNo, 'tension', .2], [tWo - .2, 'whoosh', .3], [tMe, 'thud', .55], [tMe + .1, 'drum', .2]]; } },

  // 4.03 podcast: Ethan at the mic with a glowing crystal ball; faceless old friend on the wall screen; 'WITHIN A YEAR, SHE'LL DIVORCE HIM'; calendar flips; card cracks; KLEIN v. KLEIN folder slaps down. JUL 2025
  { plate: 'podcast', cam: { z: [1.5, 1.7], x: [1300, 1220], y: [780, 800] }, bed: [['hum_loop', .1], ['crowd_loop', .03]], light: { dir: 1, key: 'rgba(255,180,240,.12)' },
    init: S => { const tFe = at(S, 'feuding'), tOl = at(S, 'old'), tPr = at(S, 'prediction'), tWi = at(S, 'Within'), tDv = at(S, 'divorce'), tCo = at(S, 'couple'), tTo = at(S, 'together.'), tCa = at(S, 'came'), tEt = at(S, "Ethan's."), FL = 1140, ES = 1.5, TOP = 990;
      S.D.live = [(c, lt) => { showSign(c, lt, 1300, 270); ledStrip(c, lt, 760, 940, 24); dust(c, lt, 26, '255,200,255', 300, 2000, 200, 900);
          // wall screen: faceless old friend (left of the sign, clear of the rulebook)
          const a = E.out(K.seg(lt, tOl - .5, tOl)); if (a > 0) { c.save(); c.globalAlpha = a; c.fillStyle = '#101016'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, 760, 430, 330, 220, 10); c.fill(); c.stroke(); c.fillStyle = '#2a3a5a'; c.fillRect(772, 442, 306, 196); c.save(); c.beginPath(); c.rect(772, 442, 306, 196); c.clip(); EK.silhouette(c, 925, 700, .9, null, { col: '#141822' }); c.restore(); txt(c, 'OLD FRIEND', 925, 620, 24, '#fff', 'center', 'Anton'); if (lt > tTo - .3) { c.fillStyle = 'rgba(40,200,90,.85)'; rr(c, 790, 452, 270, 40, 8); c.fill(); txt(c, 'STILL TOGETHER', 925, 473, 26, '#fff', 'center', 'Anton'); } c.restore(); }
          seat(c, 1300, FL, ES, 1, '#26222c'); }];
      S.D.figs = [{ x: 1300, y: SY(FL, ES), s: ES, ...EK.ETHAN(), pose: 'sit', facing: -1, mood: 'smug', talk: [tPr - .3, tDv + .6], anim: (o, lt) => { o.lean = Math.sin(lt * 1.4) * 3; if (lt > tFe && lt < tPr) { o.mood = 'angry'; } if (lt > tPr) { o.arms = () => ({ shR: 60 + 6 * Math.sin(lt * 3), elR: -50, handR: 'open', shL: 30, elL: -70 }); o.mood = 'smug'; } if (lt > tCo) { o.arms = null; o.mood = 'neutral'; } if (lt > tCa) o.mood = 'shocked'; } }];
      S.D.front = [(c, lt) => { deskFront(c, 900, 1720, TOP, FL + 10); mic(c, 1010, 880, lt, 0, TOP); mic(c, 1660, 880, lt, 1, TOP); crystal(c, 1470, TOP - 10, lt, lt > tPr - .5 ? 1 : .3); }];
      S.D.over = [BOOK(B4(), { alpha: .8 }), (c, lt) => dateTag(c, 'JUL 2025', 230, 110, lt, tFe, 44),
        (c, lt) => card(c, 'THE PREDICTION', lt, { at: tPr - .3, x: 560, y: 230, px: 46, rot: -2, bg: GOLD, until: tWi }),
        (c, lt) => { const a = E.back(K.seg(lt, tWi - .2, tWi + .2)), cr = K.seg(lt, tTo - .2, tTo + .3); if (a <= 0 || lt > tCa + .3) return; c.save(); c.translate(560, 250); c.scale(a, a); c.rotate(-.03); c.globalAlpha = 1 - K.seg(lt, tCa, tCa + .3);
          for (const sd of [-1, 1]) { c.save(); c.translate(sd * cr * 30, cr * 20 * Math.abs(sd)); c.rotate(sd * cr * .06); c.beginPath(); c.rect(sd < 0 ? -330 : 0, -90, 330, 180); c.clip(); c.fillStyle = '#f6eedc'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(-320, -80, 640, 160); c.strokeRect(-320, -80, 640, 160); txt(c, '"WITHIN A YEAR,', 0, -30, 44, INK, 'center', 'Anton'); txt(c, "SHE'LL DIVORCE HIM\"", 0, 28, 44, '#8a2a1a', 'center', 'Anton'); c.restore(); }
          if (cr > 0) { c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -80); c.lineTo(14, -30); c.lineTo(-10, 10); c.lineTo(12, 80); c.stroke(); } c.restore(); claim(c, 560, 370, .8, 'HIS WORDS, ON AIR', lt, tWi + .3); },
        (c, lt) => { const a = E.out(K.seg(lt, tCo - .6, tCo)); if (a <= 0 || lt > tCa) return; const m = Math.min(12, Math.floor(K.seg(lt, tCo, tTo) * 12)); c.save(); c.globalAlpha = a; c.translate(560, 560); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -110, -90, 220, 180, 12); c.fill(); c.stroke(); c.fillStyle = '#e2342e'; c.fillRect(-110, -90, 220, 50); txt(c, 'MONTHS', 0, -64, 30, '#fff', 'center', 'Anton'); txt(c, String(m), 0, 28, 90, INK, 'center', 'Anton'); c.restore(); },
        (c, lt) => { const u = K.seg(lt, tCa - .3, tCa + .1); if (u <= 0) return; const y = 260 - (1 - E.out(u)) * 500; folder(c, 560, y, 420, 260, -.04, 'KLEIN v. KLEIN', '#e8c878', 44); if (lt > tEt) txt(c, 'THE DIVORCE THAT CAME', 560, 440, 34, '#fff', 'center', 'Anton'); }];
      S.D.sfx = [[tFe, 'tension', .2], [tOl - .4, 'whoosh_soft', .25], [tPr - .5, 'swell', .25], [tPr, 'chime', .2], [tWi - .2, 'pop', .3], [tDv, 'drum', .2], [tCo - .5, 'paper', .2], ...[0, 1, 2, 3, 4, 5].map(k => [tCo + k * .25, 'tick', .15]), [tTo - .1, 'paper_tear', .4], [tCa - .2, 'whoosh', .35], [tCa + .1, 'thud', .55], [tEt, 'hit', .25]]; } },
];
