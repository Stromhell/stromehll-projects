// LJ act 1 - The Seat. Plates: skyline (LA rooftop, live deck), podcast (x3, framed differently), chatshow (Qatar hotel + interview).
for (const n of ['skyline', 'podcast', 'chatshow']) K.load(n, PL + n + '.jpg');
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
const bubble = (c, s, x, y, lt, t0, until = 99, px = 38, tx = null, ty = null, bg = '#fff') => { const a = E.back(K.seg(lt, t0, t0 + .3)) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.font = `${px}px Anton`; const lines = s.split('\n'), w = Math.max(...lines.map(l => c.measureText(l).width)) + 50, h = lines.length * px * 1.2 + 30;
  c.fillStyle = bg; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -w / 2, -h / 2, w, h, 24); c.fill(); c.stroke(); if (tx != null) { c.beginPath(); c.moveTo(-18, h / 2 - 3); c.lineTo((tx - x) / a, (ty - y) / a); c.lineTo(18, h / 2 - 3); c.fill(); c.stroke(); c.fillRect(-16, h / 2 - 8, 32, 8); }
  lines.forEach((l, i) => txt(c, l, 0, -h / 2 + 15 + px * .6 + i * px * 1.2, px, INK, 'center', 'Anton')); c.restore(); };
const silFig = (c, f, lt, u, S, b = .12) => { c.save(); c.filter = `brightness(${b})`; A.figure(c, f, lt, u, S); c.restore(); };
// ---- kit props with local fallbacks (LJ.* is being painted in parallel) ----
const claimF = (c, x, y, s, who, t) => { if (LJ.claim) return LJ.claim(c, x, y, s, who, t); if (t <= 0) return; const text = who === 'GEORGE' ? "GEORGE'S ACCOUNT" : who === 'MARK' ? "MARK'S ACCOUNT" : who === 'LOGAN' ? "LOGAN'S VERSION" : who; const a = E.back(K.clamp(t)); c.save(); c.translate(x, y); c.scale(s * a, s * a); c.rotate(-.03); c.font = '30px Anton'; const w = c.measureText(text).width + 44; c.fillStyle = '#23232b'; c.strokeStyle = '#fff'; c.lineWidth = 3; rr(c, -w / 2, -25, w, 50, 25); c.fill(); c.stroke(); txt(c, text, 0, 1, 30, '#fff', 'center', 'Anton'); c.restore(); };
// THE BILL till receipt (screen space, top-right). lines [{text,t,red}], opts {alpha, big, tear, total:{text,t}, hide}
const billLocal = (c, lt, lines, o = {}) => { const al = o.alpha ?? 1; if (al <= 0) return; const big = K.clamp(o.big || 0), vis = lines.filter(l => lt >= (l.t ?? -9)), W0 = 340, LH = 38, s = 1.15 + 1.1 * big;
  const totA = o.total ? E.back(K.seg(lt, o.total.t, o.total.t + .4)) : 0, tearU = o.tear != null ? K.seg(lt, o.tear, o.tear + .5) : 0;
  let h = 78 + vis.length * LH + (totA > 0 ? 120 : 0) + 24; const maxH = big > .5 ? 760 / s : 9999, scroll = Math.max(0, h - maxH);
  const x = 1500 + (960 - W0 * s / 2 - 1500) * big, y = 26 + (60 - 26) * big;
  c.save(); c.globalAlpha = al; c.translate(x, y); c.scale(s, s); c.beginPath(); c.rect(-20, 0, W0 + 40, Math.min(h, maxH) + 30); c.clip(); c.translate(0, -scroll);
  const paper = (y0, y1) => { c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(8, y0 + 8, W0, y1 - y0); c.fillStyle = '#fbf8ef'; c.beginPath(); c.moveTo(0, y0); c.lineTo(W0, y0); c.lineTo(W0, y1); for (let k = 0; k <= 17; k++) c.lineTo(W0 - k * W0 / 17, y1 + (k % 2 ? 10 : 0)); c.closePath(); c.fill(); c.strokeStyle = '#c8c0ae'; c.lineWidth = 2; c.stroke(); };
  const cut = 78 + vis.length * LH + 8; paper(0, cut + (totA > 0 && !tearU ? 120 : 0));
  c.fillStyle = '#2a2622'; c.fillRect(0, 0, W0, 12); txt(c, 'THE BILL', W0 / 2, 44, 34, INK, 'center', 'Anton'); c.strokeStyle = '#aaa'; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(16, 70); c.lineTo(W0 - 16, 70); c.stroke(); c.setLineDash([]);
  vis.forEach((l, i) => { const u = K.seg(lt, l.t ?? -9, (l.t ?? -9) + .35), yy = 100 + i * LH, fl = l.flash != null && lt > l.flash && lt < l.flash + 1.2 ? .5 + .5 * Math.sin((lt - l.flash) * 20) : 0; if (fl > 0) { c.fillStyle = `rgba(255,210,60,${.6 * fl})`; c.fillRect(8, yy - 17, W0 - 16, 34); }
    c.save(); c.beginPath(); c.rect(0, yy - 20, 16 + (W0 - 16) * u, 40); c.clip(); c.font = '23px Anton'; const tw = c.measureText(l.text).width, sc = Math.min(1, (W0 - 34) / tw); c.translate(18, yy); c.scale(sc, 1); txt(c, l.text, 0, 0, 23, l.red ? '#c8302a' : '#2a2622', 'left', 'Anton'); c.restore(); if (l.strike) { c.strokeStyle = '#c8302a'; c.lineWidth = 3; c.beginPath(); c.moveTo(14, yy); c.lineTo(W0 - 14, yy); c.stroke(); } });
  if (totA > 0) { c.save(); const ty = cut + 30 + 140 * tearU; c.translate(0, ty); if (tearU) c.rotate(.04 * tearU); paper(0, 110); c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(16, 6); c.lineTo(W0 - 16, 6); c.stroke(); txt(c, 'TOTAL', W0 / 2, 34, 26, '#555', 'center', 'Anton'); c.save(); c.translate(W0 / 2, 78); c.scale(totA, totA); c.font = '34px Anton'; const tw = c.measureText(o.total.text).width, sc = Math.min(1, (W0 - 30) / tw); c.scale(sc, 1); txt(c, o.total.text, 0, 0, 34, '#c8302a', 'center', 'Anton'); c.restore(); c.restore(); }
  c.restore(); };
const bill = (c, lt, lines, o = {}) => LJ.bill ? LJ.bill(c, lt, lines, o) : billLocal(c, lt, lines, o);
const billSfx = (lines, g = .2) => lines.filter(l => l.t > 0).flatMap(l => [[l.t, 'typing', g], [l.t + .3, 'tick', g * .8]]);
// plain energy-drink can (no logo), hand-sized
const canLocal = (c, x, y, s = 1, col = '#e8e8ee') => { if (LJ.can) return LJ.can(c, x, y - 35 * s, s, ''); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 3; rr(c, -14, -50, 28, 50, 5); c.fill(); c.stroke(); c.fillStyle = '#c8302a'; c.fillRect(-14, -36, 28, 14); c.fillStyle = '#aaa'; c.fillRect(-11, -54, 22, 5); c.restore(); };
// little podcast set dressing: desk front panel w/ plain IMPAULSIVE sign, mic arms, LED strip
const impSign = (c, x, y, s, lt, on = 1) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#121018'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -230, -50, 460, 100, 12); c.fill(); c.stroke(); const fl = on * (.85 + .15 * Math.sin(lt * 9) * Math.sin(lt * 2.3)); c.globalAlpha = Math.max(.15, fl); c.shadowColor = '#ff4ab0'; c.shadowBlur = 30; txt(c, 'IMPAULSIVE', 0, 2, 64, '#ff8ad0', 'center', 'Anton'); c.restore(); if (on > .3) TW.glow(c, x, y, 300 * s, '255,80,180', .18 * on); };
const ledStrip = (c, x0, x1, y, lt, col = [255, 80, 200]) => { for (let x = x0; x < x1; x += 40) { const a = .35 + .35 * Math.sin(lt * 3 + x * .01); c.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${a})`; c.fillRect(x, y, 30, 6); } TW.glow(c, (x0 + x1) / 2, y, (x1 - x0) / 2, col.join(','), .12); };
const PHONE = (s = 1, col = '#9ad8ff') => ({ near: cc => { cc.save(); unscale(cc); cc.scale(s, s); cc.fillStyle = '#1a1a22'; cc.strokeStyle = INK; cc.lineWidth = 3; rr(cc, -16, -32, 32, 58, 6); cc.fill(); cc.stroke(); cc.fillStyle = col; cc.fillRect(-12, -27, 24, 44); cc.restore(); } });
const HEADPH = (s = 1) => ({ near: cc => { cc.save(); unscale(cc); cc.scale(s, s); cc.strokeStyle = '#222'; cc.lineWidth = 7; cc.beginPath(); cc.arc(0, -10, 26, Math.PI, 0); cc.stroke(); cc.fillStyle = '#333'; cc.strokeStyle = INK; cc.lineWidth = 3; rr(cc, -34, -14, 16, 28, 6); cc.fill(); cc.stroke(); rr(cc, 18, -14, 16, 28, 6); cc.fill(); cc.stroke(); cc.restore(); } });
// carried bill lines
const B0 = [{ text: 'GEORGE: $5,000/MONTH', t: -9 }, { text: 'FAITH: "SILLY"', t: -9 }, { text: 'WALK-OFF: PUNCHLINE', t: -9 }, { text: 'MARK: A CLOSET', t: -9 }, { text: 'BUYERS: ???', t: -9 }];
const GEO = LJ.GEORGE(), GEOY = LJ.GEORGE('young'), LOG = LJ.LOGAN(), LOGY = LJ.LOGAN('young');
const crossF = (c, x, y, s, a = 1) => { if (LJ.cross) return LJ.cross(c, x, y, s, a); c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(-9, -40, 18, 80); c.strokeRect(-9, -40, 18, 80); c.fillRect(-28, -22, 56, 16); c.strokeRect(-28, -22, 56, 16); c.restore(); };
const BIBLE = { near: cc => { cc.save(); unscale(cc); if (LJ.bible) LJ.bible(cc, 0, 0, 1); else { cc.fillStyle = '#3a2418'; cc.strokeStyle = INK; cc.lineWidth = 3; rr(cc, -26, -34, 52, 66, 4); cc.fill(); cc.stroke(); cc.fillStyle = GOLD; cc.fillRect(-3, -22, 6, 34); cc.fillRect(-12, -14, 24, 6); } cc.restore(); } };
const podDress = (c, lt, warm = 0) => { c.fillStyle = 'rgba(10,6,30,.3)'; c.fillRect(0, 0, 2560, 1440); impSign(c, 1280, 440, .8, lt); ledStrip(c, 720, 1840, 1085, lt); dust(c, lt, 26, '255,190,255', 300, 2000, 200, 900); };
const portrait = (c, x, y, lt, t0, label, draw, grey = 1e9) => { const a = E.out(K.seg(lt, t0, t0 + .4)); if (a <= 0) return; const fl = K.seg(lt, grey, grey + .5); c.save(); c.translate(x + (1 - a) * 900, y); c.scale(Math.max(.02, Math.abs(Math.cos(fl * Math.PI))), 1); c.fillStyle = fl > .5 ? '#55555c' : '#f4ead2'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, -170, -230, 340, 460, 16); c.fill(); c.stroke(); if (fl <= .5) { c.save(); c.beginPath(); rr(c, -150, -210, 300, 330, 10); c.clip(); draw(c); c.restore(); } c.globalAlpha = fl > .5 ? .6 : 1; txt(c, fl > .5 ? '. . .' : label, 0, 175, 52, fl > .5 ? '#ccc' : INK, 'center', 'Anton'); c.restore(); };

window.SHOTS = [
  // 1.00 LA rooftop at sunset: young George and Logan film each other; name tiles; IMPAULSIVE sign buzzes on; George touches his cross
  { plate: 'skyline', cam: { z: [1.35, 1.5], x: [1000, 1380], y: [880, 900] }, bed: [['city_loop', .08], ['wind_loop', .04]], light: { dir: 1, key: 'rgba(255,180,120,.15)' },
    init: S => { const tVi = at(S, 'Vine'), tLA = at(S, 'Los'), tFr = at(S, 'Friends'), tCo = at(S, 'co-hosts.'), tIm = at(S, 'Impaulsive,'), tWa = at(S, 'warm'), tBe = at(S, 'believer.'), tJe = at(S, 'Jesus.');
      const FL = 1250, GX = 1100, LX = 1450;
      S.D.figs = [{ x: GX, y: FL, s: 1.15, ...GEOY, facing: 1, mood: 'happy', hold: PHONE(1.1), anim: (o, lt) => { o.lean = Math.sin(lt * 1.5) * 3; o.arms = () => lt > tJe - .3 ? { shL: 40, elL: -130, handL: 'open', shR: 10, elR: 10 } : { shR: 70, elR: -90 }; if (lt > tWa) o.mood = 'happy'; } },
        { x: LX, y: FL, s: 1.15, ...LOGY, facing: -1, mood: 'happy', hold: PHONE(1.1), anim: (o, lt) => { o.lean = Math.sin(lt * 1.6 + 2) * 3 + (lt > tFr && lt < tCo ? 6 * Math.abs(Math.sin(lt * 7)) : 0); o.arms = () => ({ shR: 75, elR: -85 }); } }];
      S.D.live = [(c, lt) => { const g = c.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, 'rgba(255,120,60,.25)'); g.addColorStop(1, 'rgba(40,10,60,.2)'); c.fillStyle = g; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1900, 500, 700, '255,170,90', .25);
          c.fillStyle = '#3a2a2e'; c.fillRect(0, FL - 10, 2560, 450); c.fillStyle = '#4a3638'; for (let k = 0; k < 30; k++) c.fillRect(k * 90, FL - 10, 4, 450); c.strokeStyle = '#c8b8a8'; c.lineWidth = 7; c.beginPath(); c.moveTo(0, FL - 170); c.lineTo(2560, FL - 170); c.stroke(); for (let k = 0; k < 26; k++) { c.beginPath(); c.moveTo(k * 100, FL - 170); c.lineTo(k * 100, FL - 10); c.stroke(); }
          // billboard frame with the plain IMPAULSIVE sign
          c.fillStyle = '#20202a'; c.fillRect(1780, 720, 18, 360); c.fillRect(2160, 720, 18, 360); impSign(c, 1980, 690, .85, lt, K.seg(lt, tIm, tIm + .2) > 0 ? (lt < tIm + .5 ? (Math.sin(lt * 50) > 0 ? 1 : .2) : 1) : .1);
          for (const [x, t] of [[GX + 55, tFr], [LX - 55, tFr + .7], [GX + 55, tCo + .4]]) if (lt > t && lt < t + .15) TW.glow(c, x, FL - 330, 160, '255,255,255', .9);
          if (lt > tJe - .3) { TW.glow(c, GX + 10, FL - 300, 120, '255,220,120', .45 + .1 * Math.sin(lt * 3)); } dust(c, lt, 20, '255,220,180', 400, 1800, 300, 800); }];
      S.D.over = [(c, lt) => card(c, 'LOS ANGELES · THE VINE YEARS', lt, { at: tVi, x: 560, y: 110, px: 42, rot: -2, bg: GOLD, until: tIm }),
        (c, lt) => ntag(c, 'GEORGE JANKO', 640, 300, lt, tFr, 34, tIm + 2), (c, lt) => ntag(c, 'LOGAN PAUL', 1180, 300, lt, tFr + .4, 34, tIm + 2),
        (c, lt) => card(c, 'FRIENDS → CO-HOSTS', lt, { at: tCo, x: 560, y: 200, px: 36, rot: 2, until: tIm }),
        (c, lt) => { const w = [[tWa, 'THE WARM ONE'], [tBe, 'THE BELIEVER'], [tJe - .4, 'THE ONE WHO TALKED ABOUT JESUS']]; w.forEach(([t, s], k) => card(c, s, lt, { at: t, x: 520, y: 120 + k * 85, px: 34, rot: k % 2 ? 2 : -2, until: S.end - S.start })); },
        (c, lt) => { if (lt < tJe - .3) return; crossF(c, 820, 430, 1.1, K.seg(lt, tJe - .3, tJe)); }];
      S.D.sfx = [[.3, 'whoosh_soft', .2], [tVi, 'pop', .2], [tFr, 'camera_shutter', .35], [tFr + .7, 'camera_shutter', .35], [tCo + .4, 'camera_shutter', .3], [tIm, 'hum_loop', .2], [tIm + .1, 'pop', .3], [tWa, 'pop', .2], [tBe, 'pop', .2], [tJe - .3, 'chime', .3]]; } },

  // 1.01 Dec 2022, tense: George and Logan face off across the studio; the two speech cards stack up; camera ping-pongs
  { plate: 'podcast', cam: { z: [1.75, 1.75], x: [1100, 1450], y: [920, 920] }, bed: [['hum_loop', .08], ['tension', .03]], light: { dir: -1, key: 'rgba(255,140,200,.12)' },
    init: S => { const tDe = at(S, 'December'), tAr = at(S, 'argued'), tGe = at(S, 'George'), tTh = at(S, 'therapist'), tRe = at(S, 'reply:'), tNo = at(S, 'no,'), tDo = at(S, 'doing');
      const L = S.end - S.start, u1 = (tGe - .2) / L, u2 = (tRe - .2) / L, d = .35 / L; S.D.cam.ease = u => u < u1 ? .5 : u < u1 + d ? .5 - .5 * E.io((u - u1) / d) : u < u2 ? 0 : u < u2 + d ? E.io((u - u2) / d) : 1;
      const FL = 1250, GX = 1060, LX = 1520;
      S.D.figs = [{ x: GX, y: FL, s: 1.25, ...GEO, pose: 'sit', facing: 1, mood: 'worried', talk: [tGe, tRe - .3], anim: (o, lt) => { o.lean = lt > tDo ? -10 : Math.sin(lt) * 2; o.arms = () => lt > tGe && lt < tRe ? { shR: 70, elR: -60, handR: 'open' } : { shR: 20, elR: -60 }; if (lt > tRe) o.mood = 'sad'; } },
        { x: LX, y: FL, s: 1.25, ...LOG, pose: 'sit', facing: -1, mood: 'smug', talk: [tRe, S.end - S.start], anim: (o, lt) => { o.lean = 4 + Math.sin(lt * 1.3) * 2; o.arms = () => lt > tNo ? { shR: 85, elR: -10, handR: 'point' } : { shR: 20, elR: -60 }; if (lt > tNo) o.mood = 'angry'; } }];
      S.D.live = [(c, lt) => { podDress(c, lt); seat(c, GX, FL, 1.25, 1, '#4a3a6a'); seat(c, LX, FL, 1.25, -1, '#4a3a6a'); if (Math.sin(lt * 4) > 0) TW.glow(c, 1290, 560, 26, '255,40,40', .9); txt(c, 'ON AIR', 1290, 610, 34, '#ff6060', 'center', 'Anton'); }];
      S.D.over = [(c, lt) => dateTag(c, 'DEC 2022', 200, 90, lt, tDe, 42),
        (c, lt) => { const a = E.out(K.seg(lt, tTh - .3, tTh + .2)); if (a <= 0) return; c.save(); c.translate(-600 * (1 - a), 0); card(c, '“YOU NEED A THERAPIST\nBECAUSE I BELIEVE IN JESUS”', lt, { at: tTh - .3, x: 520, y: 200, px: 36, rot: -2, until: 99 }); claimF(c, 520, 320, .9, 'GEORGE', a); c.restore(); },
        (c, lt) => { const a = E.out(K.seg(lt, tDo - .5, tDo)); if (a <= 0) return; c.save(); c.translate(600 * (1 - a), 0); card(c, '“JESUS ISN\'T QUITE\nDOING IT FOR YOU”', lt, { at: tDo - .5, x: 1280, y: 430, px: 36, rot: 2, bg: '#fde2d8', until: 99 }); claimF(c, 1280, 545, .9, 'LOGAN', a); c.restore(); },
        (c, lt) => bill(c, lt, B0, { alpha: .8 * (1 - .4 * K.seg(lt, tDo - .5, tDo)) })];
      S.D.sfx = [[tDe, 'pop', .25], [tAr, 'tension', .25], [tGe - .2, 'whoosh', .35], [tTh - .3, 'paper', .35], [tTh, 'pop', .2], [tRe - .2, 'whoosh', .35], [tNo, 'hit', .25], [tDo - .5, 'paper', .35], [tDo, 'heartbeat', .3], [tDo + .1, 'creak', .25]]; } },

  // 1.02 'a silly practice': jester hat bounces over SATIRE; George quietly holds a small Bible, warm glow breathing behind him
  { plate: 'podcast', cam: { z: [1.45, 1.6], x: [1340, 1240], y: [900, 900] }, bed: [['hum_loop', .08]], light: { dir: 1, key: 'rgba(255,200,150,.12)' },
    init: S => { const tSi = at(S, 'silly'), tSa = at(S, 'satire.'), tGe = at(S, 'George'), tOn = at(S, 'only'), tTw = at(S, 'two'), tLi = at(S, 'life.');
      const FL = 1250, GX = 1060, LX = 1520;
      S.D.figs = [{ x: GX, y: FL, s: 1.25, ...GEO, pose: 'sit', facing: 1, mood: 'sad', hold: BIBLE, talk: [tGe, tLi], arms: () => ({ shR: 45, elR: -95 }), anim: (o, lt) => { o.lean = -4 + Math.sin(lt * .8) * 2; if (lt > tOn) o.mood = 'neutral'; } },
        { x: LX, y: FL, s: 1.25, ...LOG, pose: 'sit', facing: -1, mood: 'smug', talk: [0, tGe - .2], anim: (o, lt) => { const sh = lt > tSi && lt < tGe ? Math.abs(Math.sin((lt - tSi) * 3)) : 0; o.arms = () => ({ shL: 30 + 50 * sh, elL: -60 - 40 * sh, handL: 'open', shR: 30 + 50 * sh, elR: -60 - 40 * sh, handR: 'open' }); o.lean = Math.sin(lt * 1.3) * 2; if (lt > tSa) o.mood = 'happy'; } }];
      S.D.live = [(c, lt) => { podDress(c, lt); const w = K.seg(lt, tGe, tGe + 1.5); TW.glow(c, GX, FL - 330, 380, '255,200,120', (.15 + .08 * Math.sin(lt * 1.6)) * (.4 + .6 * w)); seat(c, GX, FL, 1.25, 1, '#4a3a6a'); seat(c, LX, FL, 1.25, -1, '#4a3a6a'); }];
      S.D.over = [(c, lt) => card(c, "'A SILLY PRACTICE'", lt, { at: tSi, x: 1260, y: 120, px: 44, rot: 2, bg: GOLD, until: tGe }),
        (c, lt) => { if (lt < tSa - .2 || lt > tGe + .5) return; const a = E.back(K.seg(lt, tSa - .2, tSa + .2)), b = Math.abs(Math.sin(lt * 5)) * 18; c.save(); c.translate(1260, 330 - b); c.scale(a, a); txt(c, 'SATIRE?', 0, 70, 56, '#fff', 'center', 'Anton'); c.fillStyle = '#c8302a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-70, 20); c.lineTo(-90, -60); c.lineTo(-20, 0); c.lineTo(0, -80); c.lineTo(20, 0); c.lineTo(90, -60); c.lineTo(70, 20); c.closePath(); c.fill(); c.stroke(); c.fillStyle = GOLD; for (const [x, y] of [[-90, -60], [0, -80], [90, -60]]) { c.beginPath(); c.arc(x, y, 12, 0, 7); c.fill(); c.stroke(); } c.restore(); },
        (c, lt) => card(c, '“THE ONLY THING THAT GOT ME\nTHROUGH THE TWO HARDEST YEARS”', lt, { at: tOn, x: 560, y: 160, px: 34, rot: -2, until: 99 }),
        (c, lt) => claimF(c, 560, 270, .9, 'GEORGE', K.seg(lt, tOn + .2, tOn + .6)),
        (c, lt) => bill(c, lt, B0.map((l, i) => i === 1 ? { ...l, flash: tSa } : l), { alpha: .85 })];
      S.D.sfx = [[tSi, 'pop', .3], [tSa - .2, 'drum', .3], [tSa, 'crowd_cheer', .1], [tSa + .2, 'typing', .2], [tGe, 'swell', .2], [tOn, 'paper', .3], [tTw, 'heartbeat', .2]]; } },

  // 1.03 Qatar hotel at night: Logan doubled over on a bed, storm cloud + lightning; then the interview chair, hand up: OUT OF LINE
  { plate: 'chatshow', cam: { z: [1.5, 1.65], x: [1700, 1250], y: [880, 900] }, bed: [['night_loop', .08], ['hum_loop', .05]], light: { dir: -1, key: 'rgba(140,160,255,.12)' },
    init: S => { const tLa = at(S, 'Later,'), tLs = at(S, 'Logan'), tWr = at(S, 'wrath'), tVi = at(S, 'Violent'), tQa = at(S, 'Qatar.'), tHa = at(S, 'hardest'), tAp = at(S, 'apologised,'), tOu = at(S, 'out');
      const L = S.end - S.start, u1 = (tAp - .4) / L, d = .4 / L; S.D.cam.ease = u => u < u1 ? .1 * u / u1 : u < u1 + d ? .1 + .9 * E.io((u - u1) / d) : 1;
      const FL = 1190, BX = 1800, CX = 1100, cut = tAp - .3;
      S.D.figs = [{ x: BX - 20, y: FL - 190, s: 1.05, ...LOG, pose: 'lie', facing: 1, mood: 'sad', anim: (o, lt) => { if (lt > cut) { o.x = -9999; return; } o.y = FL - 190 - Math.abs(Math.sin(lt * 2)) * 6; if (lt > tVi) o.mood = 'worried'; } },
        { x: CX, y: FL, s: 1.2, ...LOG, pose: 'sit', facing: 1, mood: 'sad', talk: [tAp, L], anim: (o, lt) => { if (lt < cut) { o.x = -9999; return; } o.arms = () => lt > tOu - .3 ? { shR: 140, elR: -10, handR: 'open' } : { shR: 20, elR: -60 }; o.lean = Math.sin(lt) * 2; } }];
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(10,14,40,.4)'; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1400, 300, 500, '255,190,110', .12);
          if (lt < cut) { c.save(); c.fillStyle = '#e8e4f0'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, BX - 300, FL - 190, 620, 120, 14); c.fill(); c.stroke(); c.fillStyle = '#4a3a6a'; rr(c, BX - 330, FL - 340, 60, 340, 10); c.fill(); c.stroke(); c.fillStyle = '#3a2a4a'; c.fillRect(BX - 280, FL - 70, 30, 70); c.fillRect(BX + 280, FL - 70, 30, 70); c.restore(); }
          else { c.save(); c.fillStyle = '#7a2a3a'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, CX - 130, FL - 330, 70, 260, 18); c.fill(); c.stroke(); rr(c, CX - 120, FL - 110, 240, 50, 14); c.fill(); c.stroke(); c.fillStyle = '#20202a'; c.fillRect(CX - 100, FL - 60, 20, 60); c.fillRect(CX + 80, FL - 60, 20, 60); c.restore(); TW.glow(c, CX, FL - 300, 300, '255,230,200', .2); }
          dust(c, lt, 20, '200,210,255', 400, 1800, 200, 800); }];
      S.D.front = [(c, lt) => { if (lt < tWr - .2 || lt > cut) return; const a = K.seg(lt, tWr - .2, tWr + .2), x = BX, y = FL - 600 + Math.sin(lt * 2) * 10; c.save(); c.globalAlpha = a; c.fillStyle = '#3a3a48'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); for (const [dx, dy, r] of [[-90, 10, 60], [0, -20, 80], [90, 10, 60]]) { c.moveTo(x + dx + r, y + dy); c.arc(x + dx, y + dy, r, 0, 7); } c.fill(); c.stroke();
          const fl = [tWr, tVi, tHa].some(t => lt > t && lt < t + .2); if (fl) { c.fillStyle = '#ffe84a'; c.beginPath(); c.moveTo(x, y + 50); c.lineTo(x - 40, y + 160); c.lineTo(x - 5, y + 160); c.lineTo(x - 30, y + 280); c.lineTo(x + 40, y + 130); c.lineTo(x + 5, y + 130); c.closePath(); c.fill(); c.stroke(); TW.glow(c, x, y + 200, 500, '255,255,200', .5); } c.restore(); }];
      S.D.over = [(c, lt) => card(c, 'LATER, THE STORY CHANGED', lt, { at: tLa, x: 520, y: 110, px: 42, rot: -2, bg: GOLD, until: tWr }),
        (c, lt) => { if (lt > cut) return; card(c, "'THE WRATH OF GOD'", lt, { at: tWr, x: 520, y: 110, px: 46, rot: -2, bg: '#e2342e', color: '#fff', until: cut }); },
        (c, lt) => dateTag(c, 'QATAR', 420, 230, lt, tQa, 44, cut), (c, lt) => { if (lt > cut) return; card(c, 'THE HARDEST WEEKS OF HIS LIFE', lt, { at: tHa, x: 560, y: 330, px: 34, rot: 2, until: cut }); },
        (c, lt) => claimF(c, 560, lt > cut ? 400 : 420, 1, 'LOGAN', K.seg(lt, tLs, tLs + .4)),
        (c, lt) => card(c, "'OUT OF LINE'", lt, { at: tOu, x: 1240, y: 220, px: 60, rot: 2, bg: GOLD, until: 99 }),
        (c, lt) => card(c, 'HE APOLOGISED', lt, { at: tAp, x: 560, y: 110, px: 42, rot: -2, until: 99 }),
        (c, lt) => bill(c, lt, B0, { alpha: .7 })];
      S.D.sfx = [[tLa, 'whoosh_soft', .3], [tLs, 'pop', .2], [tWr, 'thud', .4], [tWr + .02, 'hit', .3], [tVi, 'thud', .35], [tVi + .3, 'drone', .2], [tQa, 'pop', .2], [tHa, 'thud', .3], [tHa + .1, 'rain_loop', .1], [cut, 'whoosh', .4], [tOu, 'stamp', .35], [tOu + .05, 'pop', .25]]; } },

  // 1.04 three portrait cards: LOGAN (lit), GOD (glowing cloud), GEORGE flips face-down, grey; slow push
  { plate: 'podcast', cam: { z: [1.2, 1.4], x: [1200, 1300], y: [760, 780] }, bed: [['hum_loop', .06]], light: {},
    init: S => { const tLi = at(S, 'listen'), tLo = at(S, 'Logan.'), tGo = at(S, 'God.'), tNo = at(S, 'not'), tGe = at(S, 'George.');
      const lf = { x: 0, y: 330, s: 1.5, ...LOG, facing: 1, mood: 'smug' }, gf = { x: 0, y: 330, s: 1.5, ...GEO, facing: -1, mood: 'sad' };
      S.D.live = [(c, lt) => { podDress(c, lt); c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(0, 0, 2560, 1440); }];
      S.D.over = [(c, lt) => card(c, "WHO'S IN THAT STORY?", lt, { at: tLi, x: 960, y: 95, px: 44, rot: -1, bg: GOLD, until: 99 }),
        (c, lt, u) => portrait(c, 520, 470, lt, tLo - .3, 'LOGAN', cc => { TW.glow(cc, 0, -40, 220, '255,230,150', .4); A.figure(cc, lf, lt, u, S); }),
        (c, lt) => portrait(c, 960, 470, lt, tGo - .3, 'GOD', cc => { TW.glow(cc, 0, -40, 260, '255,240,180', .7 + .1 * Math.sin(lt * 2)); cc.fillStyle = '#fff'; cc.beginPath(); for (const [dx, dy, r] of [[-60, 0, 50], [0, -30, 70], [60, 0, 50]]) { cc.moveTo(dx + r, dy); cc.arc(dx, dy, r, 0, 7); } cc.fill(); for (let k = 0; k < 8; k++) { cc.strokeStyle = 'rgba(255,220,120,.6)'; cc.lineWidth = 6; const a = k * .8 + lt * .3; cc.beginPath(); cc.moveTo(Math.cos(a) * 90, -30 + Math.sin(a) * 90); cc.lineTo(Math.cos(a) * 150, -30 + Math.sin(a) * 150); cc.stroke(); } }),
        (c, lt, u) => portrait(c, 1400, 470, lt, tNo - .2, 'GEORGE', cc => A.figure(cc, gf, lt, u, S), tGe + .2),
        (c, lt) => bill(c, lt, B0, { alpha: .6 })];
      S.D.sfx = [[tLi, 'tension', .2], [tLo - .3, 'whoosh', .3], [tLo, 'chime', .3], [tGo - .3, 'whoosh', .3], [tGo, 'swell', .3], [tNo - .2, 'whoosh', .3], [tGe + .2, 'paper', .35], [tGe + .4, 'heartbeat', .4], [tGe + 1.2, 'heartbeat', .3]]; } },
];
