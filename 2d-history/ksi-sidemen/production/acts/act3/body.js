// KS act 3 - The Year of Losses: offensive term (BLEEP, video deleted, 'completely unacceptable', apology), senator + caffeine, Fury loss + appeal rejected,
// burnt out on the ring apron, Thick of It No.6 + meme + lunch-kit row, Prime sales crash + removed as Misfits boss.
// Plates: chatshow, press_room, arena, ring, chart, boardroom.
for (const n of ['chatshow', 'press_room', 'arena', 'ring', 'chart', 'boardroom']) K.load(n, PL + n + '.jpg');
// ---- shared helpers copied from jack-doherty/production/acts/_helpers/helpers.js ----
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
// word anchor with a fallback estimated from the word's place in the VO text
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const ease = (lt, t0, a, b, d = .8) => a + (b - a) * E.io(K.seg(lt, t0, t0 + d));
const card = (c, t, lt, o = {}) => K.card(c, t, lt, Object.assign({}, o, { px: Math.min(48, o.px ?? 42), until: o.until ?? (o.at ?? 0) + 3.6 }));
const dateTag = (c, s, x, y, lt, t0, px = 40, until = 99) => { const a = E.back(K.seg(lt, t0, t0 + .35)) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.rotate(-.03); c.font = `${px}px Anton`; const w = c.measureText(s).width + 36; c.fillStyle = '#f4ead2'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -px * .75, w, px * 1.5, 6); c.fill(); c.stroke(); txt(c, s, 0, 0, px, '#8a2a1a', 'center', 'Anton'); c.restore(); };
const ntag = (c, x, y, text, a = 1, o = {}) => { a = K.clamp(a); if (a <= 0) return; const px = o.px ?? 34; c.save(); c.globalAlpha = Math.min(1, a * 1.4); c.translate(x, y); c.scale(.7 + .3 * a, .7 + .3 * a);
  c.font = `${px}px Anton`; const w = c.measureText(text).width + px * .9, h = px * 1.45; c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, -w / 2 + 4, -h / 2 + 5, w, h, h / 2); c.fill();
  c.fillStyle = o.bg || GOLD; rr(c, -w / 2, -h / 2, w, h, h / 2); c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); txt(c, text, 0, 2, px, o.col || INK, 'center', 'Anton'); c.restore(); };
const nameOn = (lt, t0, d = 3.2) => pop(lt, t0, .4) * (1 - K.seg(lt, t0 + d, t0 + d + .4));
const tag = (c, label, x, y, lt, t0, s = .75) => PR.tag(c, x, y, s, label, t0, lt);
const dust = (c, lt, n, col, x0, w, y0, h) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * 14 * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.12 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
const unscale = cc => { const m = cc.getTransform(); cc.setTransform(Math.hypot(m.a, m.b), 0, 0, Math.hypot(m.c, m.d), m.e, m.f); };
const HPHONE = (s = 1, col = '#9ad8ff') => ({ near: cc => { cc.save(); unscale(cc); cc.scale(s, s); cc.fillStyle = '#1a1a22'; cc.strokeStyle = INK; cc.lineWidth = 3; rr(cc, -16, -32, 32, 58, 6); cc.fill(); cc.stroke(); cc.fillStyle = col; cc.fillRect(-12, -27, 24, 44); cc.restore(); } });
const NOTE = (s = 1) => ({ near: cc => { cc.save(); unscale(cc); cc.scale(s, s); cc.rotate(-.3); cc.fillStyle = '#7ab86a'; cc.strokeStyle = '#1e4a1e'; cc.lineWidth = 2.5; rr(cc, -30, -16, 60, 30, 3); cc.fill(); cc.stroke(); txt(cc, '100', 0, 0, 16, '#1e4a1e', 'center', 'Anton'); cc.restore(); } });
// speech bubble, screen space; tail points down to (tx,ty)
const bubble = (c, s, x, y, lt, t0, until = 99, px = 38, tx = null, ty = null) => { const a = E.back(K.seg(lt, t0, t0 + .3)) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.font = `${px}px Anton`; const lines = s.split('\n'), w = Math.max(...lines.map(l => c.measureText(l).width)) + 50, h = lines.length * px * 1.2 + 30;
  c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -w / 2, -h / 2, w, h, 24); c.fill(); c.stroke(); if (tx != null) { c.beginPath(); c.moveTo(-18, h / 2 - 3); c.lineTo((tx - x) / a, (ty - y) / a); c.lineTo(18, h / 2 - 3); c.fill(); c.stroke(); c.fillRect(-16, h / 2 - 8, 32, 8); }
  lines.forEach((l, i) => txt(c, l, 0, -h / 2 + 15 + px * .6 + i * px * 1.2, px, INK, 'center', 'Anton')); c.restore(); };
const puff = (c, x, y, lt, t0, d = .8, s = 1) => { const u = K.seg(lt, t0, t0 + d); if (u <= 0 || u >= 1) return; for (let k = 0; k < 6; k++) { const a = k * 1.05, r = (20 + 60 * u) * s; c.fillStyle = `rgba(210,195,170,${.5 * (1 - u)})`; c.beginPath(); c.arc(x + Math.cos(a) * 40 * u * s, y - 20 * s - Math.abs(Math.sin(a)) * 30 * u * s, r, 0, 7); c.fill(); } };
const crowdHeads = (c, lt, y, n, s = 1, col = '20,16,24') => { for (let k = 0; k < n; k++) { const x = -40 + k * (2000 / (n - 1)), b = Math.sin(lt * 2.2 + k * 1.7) * 4 * s, r = (38 + (k * 7) % 14) * s; c.fillStyle = `rgba(${col},.92)`; c.beginPath(); c.arc(x, y - r * 1.6 + b, r, 0, 7); c.fill(); c.beginPath(); c.ellipse(x, y + b + r * .5, r * 1.7, r * 1.4, 0, Math.PI, 0); c.fill(); } };
// ---- act helpers (functions only: foot.tmpl defines rr/txt/at/card/ntag/dust...) ----
const A3_ROWS = () => [{ who: 'WELLER', res: 'W', t: -9 }, { who: 'LOGAN', res: 'D', t: -9 }, { who: 'LOGAN', res: 'W', t: -9 }, { who: 'PRIME', res: 'W', t: -9 }];
const hud3 = (rows, o = {}) => (c, lt) => KS.recordHUD(c, lt, rows, o);
const guard3 = (lt, k = 0) => { const b = Math.sin(lt * 6 + k) * 6; return { shL: 50 + b, elL: -130, shR: 40 - b, elR: -125, handL: 'fist', handR: 'fist' }; };
const flash3 = (c, lt, n = 30, y0 = 200, h = 500) => { for (let k = 0; k < n; k++) { const ph = (lt * .5 + k * .37) % 1; if (ph < .25) TW.glow(c, (k * 397) % 2560, y0 + (k * 131) % h, 70, '255,255,255', .45 * Math.sin(ph / .25 * Math.PI)); } };
// plain screen/monitor frame in world space
const tv3 = (c, x, y, w, h, body) => { c.save(); c.fillStyle = '#121218'; c.strokeStyle = INK; c.lineWidth = 6; TW.rr(c, x - 14, y - 14, w + 28, h + 28, 12); c.fill(); c.stroke(); c.beginPath(); c.rect(x, y, w, h); c.clip(); body(c, x, y, w, h); c.restore(); };
const scoreCard3 = (c, x, y, s, judge, a, b, hi) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#fbf6e8'; c.strokeStyle = INK; c.lineWidth = 4; TW.rr(c, -150, -95, 300, 190, 8); c.fill(); c.stroke();
  TW.txt(c, judge, 0, -62, 26, '#555', 'center', 'Oswald'); TW.txt(c, 'FURY', -70, -12, 34, hi ? '#b0201a' : INK, 'center', 'Anton'); TW.txt(c, 'KSI', 70, -12, 34, INK, 'center', 'Anton'); TW.txt(c, '' + a, -70, 46, 50, hi ? '#b0201a' : INK, 'center', 'Anton'); TW.txt(c, '' + b, 70, 46, 50, INK, 'center', 'Anton');
  if (hi) { c.strokeStyle = '#d8262a'; c.lineWidth = 5; c.beginPath(); c.ellipse(-70, 20, 62, 70, 0, 0, 7); c.stroke(); } c.restore(); };
const can3 = (c, x, y, s, lt) => { c.save(); c.translate(x, y); c.scale(s, s); const g = c.createLinearGradient(-60, 0, 60, 0); g.addColorStop(0, '#2a3a8a'); g.addColorStop(.5, '#5a8aff'); g.addColorStop(1, '#22306a'); c.fillStyle = g; c.strokeStyle = INK; c.lineWidth = 5; TW.rr(c, -60, -190, 120, 190, 14); c.fill(); c.stroke();
  c.fillStyle = '#c8ccd8'; TW.rr(c, -56, -200, 112, 18, 6); c.fill(); c.stroke(); TW.txt(c, 'PRIME', 0, -120, 30, '#fff', 'center', 'Anton'); TW.txt(c, 'ENERGY', 0, -86, 22, '#ffe04a', 'center', 'Anton'); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(-40, -180, 12, 170); c.restore(); };
const meme3 = (c, x, y, s, k, rot) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 4; TW.rr(c, -110, -70, 220, 140, 10); c.fill(); c.stroke(); c.fillStyle = '#ffd23a'; c.beginPath(); c.arc(-60, 0, 36, 0, 7); c.fill(); c.stroke();
  c.fillStyle = INK; c.beginPath(); c.arc(-72, -10, 5, 0, 7); c.arc(-48, -10, 5, 0, 7); c.fill(); c.beginPath(); c.arc(-60, 6, 18, 0, Math.PI); c.fill(); c.fillStyle = '#4ab0ff'; c.beginPath(); c.arc(-84, 2, 6, 0, 7); c.arc(-36, 2, 6, 0, 7); c.fill();
  TW.txt(c, ['LOL', 'IN THE', 'MEME', 'HAHA'][k % 4], 40, -12, 30, INK, 'center', 'Anton'); TW.txt(c, ['x2.1M', 'THICK', 'OF IT', '#1 RN'][k % 4], 40, 28, 24, '#d8262a', 'center', 'Anton'); c.restore(); };
const lunch3 = (c, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#f2c14a'; c.strokeStyle = INK; c.lineWidth = 5; TW.rr(c, -120, -80, 240, 160, 16); c.fill(); c.stroke(); c.fillStyle = '#fff6dc'; TW.rr(c, -105, -64, 100, 60, 6); c.fill(); TW.rr(c, 5, -64, 100, 60, 6); c.fill(); TW.rr(c, -105, 6, 210, 60, 6); c.fill();
  c.fillStyle = '#e8a060'; c.beginPath(); c.arc(-55, -34, 20, 0, 7); c.fill(); c.fillStyle = '#c84a3a'; for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(25 + k * 18, -34, 8, 0, 7); c.fill(); } TW.txt(c, "KIDS' LUNCH KIT", 0, 36, 26, INK, 'center', 'Anton'); c.restore(); };
const comment3 = (c, x, y, s, text, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.font = '26px Oswald'; const w = c.measureText(text).width + 90; c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 3; TW.rr(c, -w / 2, -34, w, 68, 12); c.fill(); c.stroke(); c.fillStyle = '#8a8ab0'; c.beginPath(); c.arc(-w / 2 + 34, 0, 18, 0, 7); c.fill(); TW.txt(c, text, -w / 2 + 62, 0, 26, INK, 'left', 'Oswald'); c.restore(); };
const battery3 = (c, x, y, s, v, lt) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(10,10,14,.7)'; c.strokeStyle = '#fff'; c.lineWidth = 7; TW.rr(c, -110, -50, 210, 100, 14); c.fill(); c.stroke(); c.fillStyle = '#fff'; TW.rr(c, 102, -20, 18, 40, 4); c.fill();
  const col = v > .5 ? '#4ad86a' : v > .2 ? '#f2c14a' : '#e2342e'; const bl = v < .2 ? .5 + .5 * Math.sin(lt * 10) : 1; c.globalAlpha = bl; c.fillStyle = col; TW.rr(c, -98, -38, 186 * Math.max(.03, v), 76, 8); c.fill(); c.globalAlpha = 1; TW.txt(c, Math.round(v * 100) + '%', 0, 82, 34, '#fff', 'center', 'Anton'); c.restore(); };
const plate3 = (c, x, y, s, text) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#2a1a10'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-150, 30); c.lineTo(150, 30); c.lineTo(130, -30); c.lineTo(-130, -30); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#d8b060'; TW.rr(c, -120, -22, 240, 40, 4); c.fill(); TW.txt(c, text, 0, -2, 28, INK, 'center', 'Anton'); c.restore(); };
const bleep3 = (c, x, y, s, u, lt) => { if (u <= 0) return; c.save(); c.translate(x, y); const k = E.back(K.clamp(u)); c.scale(s * k, s * k); c.rotate(-.04); c.fillStyle = '#060606'; c.strokeStyle = '#fff'; c.lineWidth = 5; TW.rr(c, -170, -50, 340, 100, 8); c.fill(); c.stroke(); TW.txt(c, 'BLEEP', 0, 2, 54, '#fff', 'center', 'Anton'); c.restore(); };

window.SHOTS = [
  // 3.00 chat-show set: KSI on the sofa, a video frame on the back screen; a word card gets a black BLEEP block; the video shrinks and is deleted; 'COMPLETELY UNACCEPTABLE'; he stands, head bowed, reads an apology
  { plate: 'chatshow', cam: { z: [1.22, 1.32], x: [900, 960], y: [880, 890] }, bed: [['hum_loop', .1], ['tension', .06]], light: { dir: 1, key: 'rgba(180,160,255,.14)' },
    init: S => { const tLo = at(S, 'losses'), tAp = at(S, 'April'), tSi = at(S, 'Sidemen'), tUs = at(S, 'used'), tTe = at(S, 'term.'), tDo = at(S, 'down.'), tGr = at(S, 'group'), tUn = at(S, 'unacceptable,'), tSo = at(S, 'apologised.');
      const del = u => 1 - E.io(K.seg(u, 0, 1));
      S.D.live = [(c, lt) => { TW.glow(c, 1280, 300, 900, '150,120,255', .1 + .03 * Math.sin(lt * 2)); dust(c, lt, 24, '210,200,255', 0, 2560, 150, 1050);
          // big back screen over the window: the Sidemen video, then it shrinks to nothing and a DELETED notice
          const sh = del((lt - tDo + .2) / .8); tv3(c, 860, 380, 640, 360, (cc, x, y, w, h) => { cc.fillStyle = '#0a0a12'; cc.fillRect(x, y, w, h);
            if (sh > 0) { cc.save(); cc.translate(x + w / 2, y + h / 2); cc.scale(sh, sh); cc.fillStyle = '#2a2a3a'; cc.fillRect(-w / 2, -h / 2, w, h); for (let k = 0; k < 6; k++) { cc.fillStyle = ['#3a5a8a', '#d84a3a', '#2a6a4a', '#e8e4da', '#6a3a7a', '#4a4a50'][k]; cc.beginPath(); cc.arc(-300 + k * 120, 40 + Math.sin(lt * 3 + k) * 6, 44, 0, 7); cc.fill(); cc.fillStyle = '#e8b890'; cc.beginPath(); cc.arc(-300 + k * 120, -40 + Math.sin(lt * 3 + k) * 6, 32, 0, 7); cc.fill(); }
              cc.fillStyle = '#e2342e'; TW.rr(cc, -w / 2 + 20, -h / 2 + 20, 90, 34, 6); cc.fill(); TW.txt(cc, 'VIDEO', -w / 2 + 65, -h / 2 + 37, 22, '#fff', 'center', 'Anton'); cc.fillStyle = 'rgba(255,255,255,.3)'; cc.fillRect(-w / 2, h / 2 - 12, w * K.clamp(lt / tDo), 12); cc.restore(); }
            else { TW.txt(cc, 'VIDEO REMOVED', x + w / 2, y + h / 2 - 10, 60, '#e8e8f0', 'center', 'Anton'); TW.txt(cc, 'This video is no longer available', x + w / 2, y + h / 2 + 50, 28, '#9a9ab0', 'center', 'Oswald'); } });
          // sofa-side lamp flicker
          TW.glow(c, 330, 1000, 200, '255,220,160', .2 + .03 * Math.sin(lt * 7)); }];
      S.D.figs = [{ x: 700, y: 1050, s: 1.5, ...KS.KSI('hoodie'), pose: 'sit', facing: 1, mood: 'neutral', anim: (o, lt) => { o.lean = Math.sin(lt * 1.3) * 1.5; if (lt > tUs) o.mood = 'worried'; if (lt > tGr) { o.mood = 'sad'; o.lean = 8; }
          if (lt > tSo - 1.4) { o.pose = 'stand'; o.y = 1050 + 210 * E.io(K.seg(lt, tSo - 1.4, tSo - .8)); o.x = 700 + 200 * E.io(K.seg(lt, tSo - 1.2, tSo - .2)); o.lean = 14; o.mood = 'sad'; o.hold = { near: cc => { cc.save(); unscale(cc); cc.rotate(-.2); cc.fillStyle = '#fbf6e8'; cc.strokeStyle = INK; cc.lineWidth = 3; TW.rr(cc, -28, -40, 56, 72, 4); cc.fill(); cc.stroke(); cc.strokeStyle = '#999'; for (let k = 0; k < 5; k++) { cc.beginPath(); cc.moveTo(-18, -26 + k * 12); cc.lineTo(18, -26 + k * 12); cc.stroke(); } cc.restore(); } }; o.arms = () => ({ shR: 60, elR: -70 }); } } }];
      S.D.front = [(c, lt) => ntag(c, 950, 640, 'KSI · OLAJIDE OLATUNJI', nameOn(lt, .5, 3), { px: 30 })];
      S.D.over = [hud3(A3_ROWS()), (c, lt) => dateTag(c, 'APRIL 2023', 260, 100, lt, tAp, 42),
        (c, lt) => { // word card with the bleep block over the term (never written)
          const a = pop(lt, tUs - .3, .35) * (1 - K.seg(lt, tDo - .1, tDo + .2)); if (a <= 0) return; c.save(); c.translate(560, 270); c.scale(a, a); c.fillStyle = '#fbf6e8'; c.strokeStyle = INK; c.lineWidth = 5; TW.rr(c, -260, -90, 520, 180, 12); c.fill(); c.stroke(); TW.txt(c, 'IN A SIDEMEN VIDEO:', 0, -50, 30, '#555', 'center', 'Oswald'); c.restore();
          bleep3(c, 560, 290, a, K.seg(lt, tTe - .3, tTe), lt); },
        (c, lt) => card(c, 'AN OFFENSIVE RACIAL TERM', lt, { at: tTe, x: 560, y: 430, px: 34, rot: 2, until: tDo + .4 }),
        (c, lt) => card(c, 'VIDEO DELETED', lt, { at: tDo, x: 520, y: 230, px: 44, rot: -2, bg: '#e2342e', color: '#fff', until: tUn - .2 }),
        (c, lt) => { const a = E.out(K.seg(lt, tUn - .5, tUn)); if (a <= 0 || lt > tSo - .3) return; c.save(); c.globalAlpha = a; c.translate((1 - a) * -300, 0); LT.quote(c, 540, 300, .8, 'COMPLETELY UNACCEPTABLE', 'THE SIDEMEN'); c.restore(); },
        (c, lt) => card(c, 'HE APOLOGISED', lt, { at: tSo - .2, x: 500, y: 230, px: 44, rot: 2, bg: GOLD })];
      S.D.sfx = [[tLo, 'tension', .3], [tAp, 'pop', .25], [tUs - .3, 'pop', .2], [tTe - .3, 'alarm', .1], [tTe - .1, 'stamp', .5], [tDo - .2, 'whoosh', .4], [tDo + .5, 'thud', .3], [tGr, 'paper', .3], [tUn - .3, 'stamp', .4], [tSo - 1.4, 'creak', .3], [tSo, 'paper', .3]]; } },

  // 3.01 press room: a stylised senator at a podium points at a giant can graphic; a caffeine bar fills to 200mg; a stack of legal papers thuds onto the desk
  { plate: 'press_room', cam: { z: [1.2, 1.3], x: [1280, 1220], y: [860, 880] }, bed: [['office_loop', .08], ['hum_loop', .06]], light: { dir: -1, key: 'rgba(255,230,190,.14)' },
    init: S => { const tSu = at(S, 'summer,'), tSe = at(S, 'senator'), tRe = at(S, 'regulators'), tPr = at(S, 'Prime'), tTw = at(S, 'two'), tCa = at(S, 'caffeine'), tLa = at(S, 'Lawsuits'), FL = 1330;
      S.D.live = [(c, lt) => { flash3(c, lt, lt > tSe ? 22 : 8, 500, 600); for (const lx of [770, 1280, 1790]) TW.glow(c, lx, 240, 220, '255,230,170', .25 + .04 * Math.sin(lt * 5 + lx));
          // cover the painted wheel screen with our own big caffeine screen
          tv3(c, 860, 520, 840, 540, (cc, x, y, w, h) => { const g = cc.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#0e1630'); g.addColorStop(1, '#060a18'); cc.fillStyle = g; cc.fillRect(x, y, w, h); for (let k = 0; k < 10; k++) { cc.fillStyle = `rgba(90,140,255,${.05 + .04 * Math.sin(lt * 2 + k)})`; cc.fillRect(x + k * 84, y, 40, h); }
            const ca = pop(lt, tPr - .4, .45); if (ca > 0) { cc.save(); cc.translate(x + 180, y + h - 30); cc.scale(ca, ca); can3(cc, 0, 0, 1.6, lt); cc.restore(); }
            const v = 200 * E.out(K.seg(lt, tTw - .2, tCa + .6)); TW.txt(cc, 'CAFFEINE PER CAN', x + 560, y + 70, 36, '#cfd8ff', 'center', 'Anton'); cc.fillStyle = '#1a2240'; cc.strokeStyle = '#8aa0ff'; cc.lineWidth = 3; TW.rr(cc, x + 360, y + 130, 400, 70, 12); cc.fill(); cc.stroke();
            cc.fillStyle = v > 150 ? '#e2342e' : '#f2c14a'; TW.rr(cc, x + 366, y + 136, 388 * v / 200, 58, 9); cc.fill(); TW.txt(cc, Math.round(v) + 'mg', x + 560, y + 270, 80, v > 150 ? '#ff6a5a' : '#fff', 'center', 'Anton'); });
          dust(c, lt, 20, '255,230,200', 0, 2560, 200, 1100); }];
      // podium
      S.D.figs = [{ x: 500, y: FL, s: 1.55, ...KS.SENATOR(), facing: 1, mood: 'neutral', walk: { x0: -250, x1: 500, t0: .1, dur: Math.max(.8, tSe - .4) }, anim: (o, lt) => { if (o.pose === 'walk') return; o.pose = lt > tRe ? 'point' : 'present'; o.lean = Math.sin(lt * 1.4) * 2; if (lt > tCa) o.mood = 'worried'; } }];
      S.D.front = [(c, lt) => { // the desk the papers land on, front right
          c.fillStyle = '#4a2e1c'; c.strokeStyle = INK; c.lineWidth = 6; TW.rr(c, 1880, 1080, 560, 50, 6); c.fill(); c.stroke(); c.fillRect(1920, 1130, 30, 230); c.strokeRect(1920, 1130, 30, 230); c.fillRect(2370, 1130, 30, 230); c.strokeRect(2370, 1130, 30, 230);
          const u = K.seg(lt, tLa - .5, tLa); for (let k = 0; k < 7; k++) { const tk = K.seg(lt, tLa - .5 + k * .12, tLa + k * .12); if (tk <= 0) continue; const y = 1080 - 16 * k - 10 - (1 - E.inn(tk)) * 900; c.save(); c.translate(2160 + Math.sin(k * 3) * 14, y); c.rotate(Math.sin(k * 5) * .05); c.fillStyle = '#fbf6e8'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(-150, -8, 300, 16); c.strokeRect(-150, -8, 300, 16); c.restore(); }
          if (lt > tLa + .9) { c.save(); c.translate(2160, 1080 - 16 * 7 - 30); c.rotate(-.04); c.fillStyle = '#fbf6e8'; c.strokeStyle = INK; c.lineWidth = 3; TW.rr(c, -150, -30, 300, 50, 4); c.fill(); c.stroke(); TW.txt(c, 'LAWSUIT', 0, -4, 30, '#b0201a', 'center', 'Anton'); c.restore(); }
          // podium in front of the senator
          c.fillStyle = '#3a2416'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(420, 1080); c.lineTo(700, 1080); c.lineTo(680, 1340); c.lineTo(440, 1340); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#1e2a5a'; TW.rr(c, 470, 1140, 180, 90, 8); c.fill(); TW.txt(c, 'HEARING', 560, 1185, 30, '#f2c14a', 'center', 'Anton');
          c.strokeStyle = '#222'; c.lineWidth = 6; c.beginPath(); c.moveTo(560, 1080); c.lineTo(600, 990); c.stroke(); c.fillStyle = '#222'; c.beginPath(); c.arc(604, 984, 12, 0, 7); c.fill(); }];
      S.D.over = [hud3(A3_ROWS()), (c, lt) => dateTag(c, 'JULY 2023', 260, 100, lt, tSu, 42), (c, lt) => ntag(c, 420, 220, 'A US SENATOR', nameOn(lt, tSe, 3), { px: 32 }),
        (c, lt) => card(c, 'ASKED REGULATORS TO LOOK AT PRIME ENERGY', lt, { at: tRe, x: 820, y: 230, px: 32, rot: -1, until: tCa }),
        (c, lt) => card(c, '200mg CAFFEINE', lt, { at: tCa, x: 700, y: 230, px: 48, rot: 2, bg: '#e2342e', color: '#fff' }),
        (c, lt) => card(c, 'LAWSUITS FOLLOWED', lt, { at: tLa + .3, x: 1250, y: 380, px: 40, rot: -2, bg: GOLD, until: 99 })];
      S.D.sfx = [[.1, 'footsteps', .25], [tSu, 'pop', .2], [tSe, 'camera_shutter', .3], [tRe, 'pop', .2], [tPr - .4, 'whoosh_soft', .3], [tTw, 'riser', .2], [tCa, 'alarm', .12], [tCa + .2, 'stamp', .35], [tLa - .3, 'paper', .4], [tLa, 'thud', .5], [tLa + .4, 'thud', .3], [tSe + .7, 'camera_shutter', .2]]; } },

  // 3.02 arena: KSI vs a stylised Fury, punches traded; three scorecards slide in, all FURY; KSI shakes his head; APPEAL: REJECTED stamp; HUD ticks a red L; 'I WON'
  { plate: 'arena', cam: { z: [1.35, 1.45], x: [1280, 1300], y: [960, 980] }, bed: [['crowd_loop', .2]], light: { dir: 1, key: 'rgba(255,240,220,.18)' },
    init: S => { const tOc = at(S, 'October,'), tTo = at(S, 'Tommy'), tRe = at(S, 'reality'), tJa = at(S, 'Jake'), tLo = at(S, 'lost'), tPo = at(S, 'points.'), tAp = at(S, 'appealed.'), tRj = at(S, 'rejected.'), tYe = at(S, 'Years'), tWo = at(S, 'won.'), FL = 1300;
      const hits = [tTo + .2, tRe + .3, tJa + .2, tLo - .6];
      const pk = (lt, ts) => ts.reduce((m, t) => Math.max(m, 1 - Math.abs(lt - t - .15) / .2), 0);
      S.D.live = [(c, lt) => { flash3(c, lt, lt > tLo ? 50 : 30, 100, 500); TW.glow(c, 1280, 900, 900, '255,250,220', .1);
          // ring ropes + corner posts on the court (covers the painted hoop area with crowd lights)
          c.fillStyle = 'rgba(20,16,24,.55)'; c.fillRect(1100, 300, 480, 300); for (let k = 0; k < 40; k++) { c.fillStyle = `rgba(255,255,255,${.05 + .05 * Math.sin(lt * 3 + k)})`; c.fillRect(1110 + (k * 37) % 460, 320 + (k * 53) % 260, 6, 6); }
          c.fillStyle = '#c8c4bc'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(560, 1360); c.lineTo(2000, 1360); c.lineTo(1880, 1120); c.lineTo(680, 1120); c.closePath(); c.fill(); c.stroke();
          for (const px of [680, 1880]) { c.fillStyle = '#ddd'; c.fillRect(px - 10, 820, 20, 300); c.strokeRect(px - 10, 820, 20, 300); }
          c.lineWidth = 7; for (const [k, col] of [[0, '#e2342e'], [1, '#fff'], [2, '#2f5ab0']]) { c.strokeStyle = col; c.beginPath(); c.moveTo(680, 860 + k * 70); c.lineTo(1880, 860 + k * 70); c.stroke(); } }];
      S.D.figs = [{ x: 1080, y: FL, s: 1.55, ...KS.KSI('box'), facing: 1, mood: 'neutral', anim: (o, lt) => { const g = guard3(lt); const p = pk(lt, [hits[1], hits[3]]); g.shR = 40 + 50 * p; g.elR = -125 + 120 * p; o.arms = () => g; o.lean = 4 * p - 6 * pk(lt, [hits[0] + .2, hits[2] + .2]);
          if (lt > tPo) { o.arms = null; o.pose = 'shrug'; o.mood = 'shocked'; o.lean = Math.sin(lt * 9) * 6 * (lt < tPo + 1.2 ? 1 : 0); } if (lt > tAp) { o.pose = 'point'; o.mood = 'worried'; o.lean = 0; } if (lt > tRj) { o.pose = 'stand'; o.mood = 'sad'; } if (lt > tWo - .4) { o.pose = 'cheer'; o.mood = 'smug'; } } },
        { x: 1500, y: FL, s: 1.55, ...KS.FURY(), facing: -1, mood: 'neutral', anim: (o, lt) => { const g = guard3(lt, 2); const p = pk(lt, [hits[0], hits[2]]); g.shR = 40 + 50 * p; g.elR = -125 + 120 * p; o.arms = () => g; o.lean = 4 * p - 6 * pk(lt, [hits[1] + .2, hits[3] + .2]); if (lt > tPo) { o.arms = null; o.pose = 'cheer'; o.mood = 'happy'; } if (lt > tAp + .5) { o.pose = 'stand'; o.mood = 'smug'; } } }];
      S.D.front = [(c, lt) => { for (const t of hits) { const u = K.seg(lt, t, t + .3); if (u > 0 && u < 1) TW.sparkle(c, 1290, 860, lt * 3, 1); } },
        (c, lt) => ntag(c, 1540, 560, 'TOMMY FURY', nameOn(lt, tTo, 3.5), { px: 32 }), (c, lt) => ntag(c, 1060, 600, 'KSI', nameOn(lt, tTo + .3, 3.2), { px: 32 })];
      S.D.over = [(c, lt) => KS.recordHUD(c, lt, A3_ROWS().concat([{ who: 'FURY', res: 'L', t: tPo }]), {}), (c, lt) => dateTag(c, 'OCT 2023 · MANCHESTER', 300, 100, lt, tOc, 38),
        (c, lt) => card(c, 'ALREADY BEAT JAKE PAUL', lt, { at: tJa - .2, x: 330, y: 200, px: 32, rot: -2, until: tLo }),
        (c, lt) => { for (let k = 0; k < 3; k++) { const u = E.out(K.seg(lt, tLo + k * .25, tLo + k * .25 + .4)); if (u <= 0 || lt > tYe) continue; scoreCard3(c, 370 + k * 330, 270 - (1 - u) * 400, .95, 'JUDGE ' + (k + 1), [57, 57, 56][k], [56, 56, 56][k], lt > tPo + .3); } },
        (c, lt) => card(c, 'LOST ON POINTS', lt, { at: tPo, x: 700, y: 480, px: 40, rot: 2, bg: '#e2342e', color: '#fff', until: tRj }),
        (c, lt) => card(c, 'APPEAL', lt, { at: tAp, x: 620, y: 200, px: 44, rot: -2, until: tYe }), (c, lt) => { if (lt > tYe + .3) return; JD.stamp(c, 680, 300, .7, 'REJECTED', K.seg(lt, tRj - .1, tRj + .4)); },
        (c, lt) => { const a = pop(lt, tWo - .4, .35); if (a > 0) PR.bubble(c, 820, 330, a, "'I WON.'", { px: 54 }); }, (c, lt) => dateTag(c, 'YEARS LATER', 420, 200, lt, tYe, 36)];
      S.D.sfx = [[.2, 'crowd_cheer', .2], [tOc, 'pop', .2], [tTo, 'drum', .3], ...hits.map(t => [t + .1, 'hit', .45]), [tLo, 'paper', .3], [tLo + .25, 'paper', .3], [tLo + .5, 'paper', .3], [tPo, 'crowd_cheer', .35], [tPo + .1, 'chime', .25], [tAp, 'pop', .25], [tRj, 'stamp', .55], [tYe, 'whoosh_soft', .25], [tWo - .4, 'pop', .3]]; } },

  // 3.03 empty ring after the crowd has gone: KSI alone on a stool in the corner, towel over his head, a battery draining to red above him; then he stands and walks out anyway
  { plate: 'ring', cam: { z: [1.5, 1.6], x: [1280, 1240], y: [980, 990] }, bed: [['hum_loop', .12], ['drone', .06]], light: { dir: -1, key: 'rgba(120,140,200,.22)' },
    init: S => { const tWe = at(S, 'Weeks'), tAd = at(S, 'admitted'), tBu = at(S, 'burnt'), tKe = at(S, 'kept'), tAn = at(S, 'anyway.'), SY = 1090, FL = 1240;
      const tUp = tKe - .3;
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(8,10,24,.45)'; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1280, 760, 520, '200,210,255', .22 + .03 * Math.sin(lt * 1.3)); dust(c, lt, 40, '220,230,255', 300, 2000, 300, 1000);
          // stool in the corner
          c.fillStyle = '#2a2a30'; c.strokeStyle = INK; c.lineWidth = 5; TW.rr(c, 1170, SY - 4, 190, 26, 8); c.fill(); c.stroke(); for (const lx of [1190, 1330]) { c.fillRect(lx - 8, SY + 20, 16, FL - SY - 20); c.strokeRect(lx - 8, SY + 20, 16, FL - SY - 20); } }];
      S.D.figs = [{ x: 1265, y: SY, s: 1.4, ...KS.KSI('box'), pose: 'sit', facing: 1, mood: 'sad', anim: (o, lt) => { o.lean = 16 + Math.sin(lt * 1.1) * 3; o.arms = () => ({ shL: 20, elL: -100, shR: 25, elR: -100 });
          if (lt > tUp) { o.arms = null; const u = K.seg(lt, tUp, tUp + .6); o.pose = u < 1 ? 'stand' : 'walk'; o.y = SY + (FL - SY) * E.io(u); o.lean = 10 * (1 - u); o.mood = 'neutral'; o.facing = 1; o.x = 1265 + Math.max(0, lt - tUp - .6) * 380; } } }];
      S.D.front = [(c, lt) => { // towel draped over his head while seated
          if (lt > tKe + .1) return; c.save(); c.fillStyle = '#e8e8ee'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(1205, 840); c.quadraticCurveTo(1290, 720, 1360, 830); c.lineTo(1370, 960); c.quadraticCurveTo(1290, 930, 1200, 960); c.closePath(); c.fill(); c.stroke(); c.restore(); }];
      S.D.over = [hud3(A3_ROWS().concat([{ who: 'FURY', res: 'L', t: -9 }]), { alpha: .7 }), (c, lt) => dateTag(c, 'WEEKS AFTER THE FIGHT', 340, 100, lt, tWe, 38),
        (c, lt) => { const a = pop(lt, tWe + .3, .4); if (a <= 0) return; const v = 1 - .97 * E.io(K.seg(lt, tAd - .3, tBu + .6)); c.save(); c.globalAlpha = a; battery3(c, 420, 270, .9, v, lt); c.restore(); },
        (c, lt) => { const a = E.out(K.seg(lt, tBu - .3, tBu + .2)); if (a <= 0 || lt > tKe + .8) return; c.save(); c.globalAlpha = a; LT.quote(c, 480, 470, .7, 'OFFICIALLY BURNT OUT', 'KSI'); c.restore(); },
        (c, lt) => card(c, 'HE KEPT GOING ANYWAY', lt, { at: tKe + .2, x: 620, y: 260, px: 42, rot: -2, bg: GOLD, until: 99 })];
      S.D.sfx = [[.3, 'heartbeat', .2], [tWe, 'pop', .2], [tAd, 'tick', .2], [tBu, 'alarm', .08], [tBu + .3, 'breath', .3], [tUp, 'creak', .3], [tUp + .5, 'footsteps', .35], [tAn, 'whoosh_soft', .2]]; } },

  // 3.04 chart wall: a music note climbs to No.6; laughing meme cards swirl round it; a plain lunch box slides in, critic comments hit it, KSI swats them back
  { plate: 'chart', cam: { z: [1.08, 1.16], x: [1280, 1300], y: [740, 760] }, bed: [['hum_loop', .1]], light: { dir: 1, key: 'rgba(120,180,255,.12)' },
    init: S => { const tSo = at(S, 'song,'), tTh = at(S, 'Thick'), tRe = at(S, 'reached'), tSi = at(S, 'six'), tMe = at(S, 'meme.'), tLu = at(S, 'lunch'), tLo = at(S, 'Logan'), tCr = at(S, 'criticism'), tFi = at(S, 'fired'), FL = 1155;
      const noteY = lt => 1100 - 600 * E.out(K.seg(lt, tRe - .2, tSi + .2));
      S.D.live = [(c, lt) => { dust(c, lt, 40, '140,200,255', 0, 2560, 100, 1200); TW.glow(c, 1300, 700, 1100, '90,150,255', .18);
          c.save(); c.globalAlpha = .16 + .03 * Math.sin(lt * 2); c.fillStyle = '#cfe4ff'; c.beginPath(); c.moveTo(1650, 0); c.lineTo(1790, 0); c.lineTo(2020, FL); c.lineTo(1420, FL); c.closePath(); c.fill(); c.restore(); TW.glow(c, 1720, FL, 380, '200,225,255', .35);
          c.fillStyle = '#16244a'; c.strokeStyle = '#7ab0ff'; c.lineWidth = 4; c.fillRect(1150, FL, 1410, 120); c.beginPath(); c.moveTo(1150, FL); c.lineTo(2560, FL); c.stroke();
          // chart ladder 1..10 on the left half
          for (let k = 1; k <= 10; k++) { const y = 380 + (k - 1) * 80, hi = k === 6 && lt > tSi; c.fillStyle = hi ? 'rgba(242,193,74,.9)' : 'rgba(20,40,90,.75)'; c.strokeStyle = 'rgba(140,190,255,.6)'; c.lineWidth = 2; TW.rr(c, 200, y - 32, 820, 64, 8); c.fill(); c.stroke(); TW.txt(c, 'No.' + k, 270, y, 32, hi ? INK : '#cfe0ff', 'center', 'Anton'); if (hi) TW.txt(c, 'THICK OF IT · KSI', 650, y, 32, INK, 'center', 'Anton'); }
          TW.txt(c, 'UK CHART', 610, 300, 48, '#fff', 'center', 'Anton');
          // the note climbing
          const ny = Math.max(780, noteY(lt)); if (lt > tSo - .3) { c.save(); c.translate(1000, ny); c.fillStyle = '#f2c14a'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.ellipse(0, 0, 36, 26, -.4, 0, 7); c.fill(); c.stroke(); c.fillRect(28, -150, 12, 150); c.strokeRect(28, -150, 12, 150); c.beginPath(); c.moveTo(40, -150); c.quadraticCurveTo(90, -120, 70, -70); c.lineWidth = 10; c.stroke(); c.restore(); TW.glow(c, 1000, ny, 160, '242,193,74', .3); }
          // memes orbit the note
          if (lt > tMe - .4) { const u = K.seg(lt, tMe - .4, tMe + .2); for (let k = 0; k < 4; k++) { const a = lt * 1.2 + k * Math.PI / 2, r = 260 * E.out(u); if (lt > tLu + .5) continue; meme3(c, 1150 + Math.cos(a) * r * 1.35, 720 + Math.sin(a) * r * 1.1, 1.05 * u, k, Math.sin(a) * .2); } } }];
      S.D.figs = [{ x: 1720, y: FL, s: 2.2, ...KS.KSI('hoodie'), facing: -1, mood: 'happy', walk: { x0: 2900, x1: 1720, t0: .2, dur: Math.max(1, tTh - .6) }, anim: (o, lt) => { if (o.pose === 'walk') return; o.lean = Math.sin(lt * 1.5) * 2; o.pose = lt > tSi ? 'cheer' : 'present'; if (lt > tMe) { o.pose = 'shrug'; o.mood = 'smug'; }
          if (lt > tCr) { o.mood = 'shocked'; o.pose = 'stand'; } if (lt > tFi - .2) { const sw = Math.sin((lt - tFi) * 9) > 0; o.pose = 'point'; o.mood = 'smug'; o.lean = sw ? -6 : 4; } } }];
      S.D.front = [(c, lt) => crowdHeads(c, lt, 1480, 9, 1, '6,10,24'), (c, lt) => { // lunch box on a crate in front of KSI, comments fly in then get swatted back
          const a = E.out(K.seg(lt, tLu - .3, tLu + .3)); if (a <= 0) return; const bx = 1200 + (1 - a) * 1100; c.fillStyle = '#5a3a20'; c.strokeStyle = INK; c.lineWidth = 5; TW.rr(c, bx - 140, FL - 170, 280, 170, 6); c.fill(); c.stroke(); lunch3(c, bx, FL - 250, .85);
          if (lt > tLo) { TW.txt(c, '+ LOGAN + MrBEAST', bx, FL - 360, 30, '#fff', 'center', 'Anton'); }
          const T = ['this is not ok for kids', 'way too much caffeine vibes', 'cash grab'], tc = tCr - .2; T.forEach((s, k) => { const ti = tc + k * .35; if (lt < ti) return; const u = K.seg(lt, ti, ti + .5); let x = 200 + 1100 * E.out(u) - 600 * (1 - u), y = 520 + k * 110;
            if (lt > tFi + k * .25) { const b = K.seg(lt, tFi + k * .25, tFi + k * .25 + .6); x = 1300 - 1700 * E.inn(b); y -= 300 * b; if (b >= 1) return; } comment3(c, x, y, .95, s, (k - 1) * .05); }); }];
      S.D.over = [hud3(A3_ROWS().concat([{ who: 'FURY', res: 'L', t: -9 }])), (c, lt) => card(c, "'THICK OF IT'", lt, { at: tTh, x: 380, y: 100, px: 42, rot: -2, until: tLu }),
        (c, lt) => card(c, 'UK No.6 · AND A MEME', lt, { at: tMe - .2, x: 900, y: 100, px: 40, rot: 2, bg: GOLD, until: tLu + .4 }),
        (c, lt) => card(c, 'CRITICISM FROM OTHER CREATORS', lt, { at: tCr, x: 600, y: 100, px: 34, rot: -1, until: tFi }), (c, lt) => card(c, 'KSI FIRED BACK', lt, { at: tFi, x: 560, y: 100, px: 44, rot: 2, bg: '#e2342e', color: '#fff', until: 99 })];
      S.D.sfx = [[.2, 'footsteps', .25], [tSo, 'chime', .25], [tRe, 'riser', .25], [tSi, 'swell', .3], [tSi + .1, 'pop', .3], [tMe, 'pop', .25], [tMe + .3, 'pop', .2], [tLu - .3, 'whoosh', .35], [tCr - .2, 'pop', .25], [tCr + .15, 'pop', .25], [tCr + .5, 'pop', .25], [tFi, 'whoosh', .4], [tFi + .25, 'hit', .3], [tFi + .5, 'whoosh', .3]]; } },

  // 3.05 boardroom at night: a sales line crashes from $1.2BN to $300M; nameplate 'BOSS: KSI' slides off the table; KSI stands stunned; HUD ticks two more Ls
  { plate: 'boardroom', cam: { z: [1.15, 1.25], x: [1400, 1440], y: [900, 920] }, bed: [['hum_loop', .1], ['city_loop', .05]], light: { dir: -1, key: 'rgba(160,190,255,.14)' },
    init: S => { const tMo = at(S, 'money'), tFo = at(S, 'Forbes'), tTh = at(S, 'three'), tDo = at(S, 'down'), tOn = at(S, 'one'), tOc = at(S, 'October'), tMi = at(S, 'Misfits,'), tRe = at(S, 'removed'), tBo = at(S, 'boss.'), FL = 1360;
      const crash = lt => E.inn(K.seg(lt, tTh - .5, tTh + .3));
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(255,215,160,.10)'; c.fillRect(0, 0, 2560, 1440); for (const lx of [500, 1000, 1500, 2000, 2400]) { TW.glow(c, lx, 120, 260, '255,220,160', .45); TW.glow(c, lx, 1250, 420, '255,210,150', .12); } TW.glow(c, 1900, 650, 900, '200,190,255', .18); for (let k = 0; k < 18; k++) TW.glow(c, 1450 + (k * 173) % 1000, 500 + (k * 97) % 300, 30, '255,220,150', .15 + .1 * Math.sin(lt * 1.5 + k));
          // big wall screen on the left with the sales line
          tv3(c, 520, 340, 760, 500, (cc, x, y, w, h) => { cc.fillStyle = '#06101e'; cc.fillRect(x, y, w, h); cc.strokeStyle = 'rgba(120,170,255,.18)'; cc.lineWidth = 2; for (let k = 1; k < 6; k++) { cc.beginPath(); cc.moveTo(x, y + k * h / 6); cc.lineTo(x + w, y + k * h / 6); cc.stroke(); }
            TW.txt(cc, 'PRIME SALES (EST.)', x + 30, y + 40, 32, '#cfe0ff', 'left', 'Anton'); const pts = [[0, .55], [.2, .3], [.45, .12], [.6, .14]]; const cr = crash(lt); pts.push([.6 + .35 * cr, .14 + .7 * cr]);
            cc.strokeStyle = cr > 0 ? '#ff5a4a' : '#4ad86a'; cc.lineWidth = 9; cc.lineJoin = 'round'; cc.beginPath(); pts.forEach(([u, v], i) => (i ? cc.lineTo : cc.moveTo).call(cc, x + 60 + u * (w - 120), y + 60 + v * (h - 100))); cc.stroke();
            if (lt > tTh - .5) TW.txt(cc, '$1.2BN', x + 60 + .6 * (w - 120), y + 60 + .14 * (h - 100) - 40, 40, '#4ad86a', 'center', 'Anton'); if (cr >= 1) TW.txt(cc, '~$300M', x + w - 140, y + h - 70, 46, '#ff6a5a', 'center', 'Anton'); });
          TW.glow(c, 620, 580, 600, cr0(lt) ? '255,80,60' : '90,150,255', .12 + .04 * Math.sin(lt * 3)); }];
      const cr0 = lt => lt > tTh;
      S.D.figs = [{ x: 1640, y: 1410, s: 2.2, ...KS.KSI('hoodie'), facing: -1, mood: 'neutral', anim: (o, lt) => { o.lean = Math.sin(lt * 1.3) * 2; o.pose = lt > tFo ? 'think' : 'stand'; if (lt > tTh) { o.mood = 'shocked'; o.pose = 'shrug'; } if (lt > tOc) { o.pose = 'stand'; o.mood = 'worried'; } if (lt > tRe) { o.mood = 'shocked'; o.lean = -8; } if (lt > tBo + .6) { o.mood = 'sad'; o.lean = 6; } } }];
      S.D.front = [(c, lt) => { // nameplate on the table edge, pushed off by an unseen hand (a sliding shadow + arm sleeve from frame right)
          const u = K.seg(lt, tRe - .1, tRe + .6), x = 1300 - 420 * E.io(u), fall = Math.max(0, lt - tRe - .6), y = 1040 + fall * fall * 900; if (y > 1600) return;
          if (u > 0 && u < 1) { c.fillStyle = '#20202a'; c.strokeStyle = INK; c.lineWidth = 4; TW.rr(c, x + 140, 1015, 800, 46, 20); c.fill(); c.stroke(); c.fillStyle = '#e8b890'; c.beginPath(); c.arc(x + 150, 1038, 26, 0, 7); c.fill(); c.stroke(); }
          c.save(); c.translate(x, y); c.rotate(fall * 3); plate3(c, 0, 0, 1, 'BOSS: KSI'); c.restore(); }];
      S.D.over = [(c, lt) => KS.recordHUD(c, lt, A3_ROWS().concat([{ who: 'FURY', res: 'L', t: -9 }, { who: 'PRIME SALES', res: 'L', t: tTh + .4 }, { who: 'MISFITS', res: 'L', t: tRe + .5 }]), {}),
        (c, lt) => dateTag(c, '2025', 200, 100, lt, tFo - .6, 42), (c, lt) => K.card(c, 'FORBES ESTIMATE', lt, { at: tFo, x: 420, y: 170, px: 26, fam: 'Oswald' }),
        (c, lt) => card(c, '$1.2BN → $300M', lt, { at: tDo, x: 700, y: 100, px: 48, rot: -2, bg: '#e2342e', color: '#fff', until: tOc }),
        (c, lt) => dateTag(c, 'OCT 2025', 220, 100, lt, tOc, 40), (c, lt) => card(c, 'MISFITS BOXING', lt, { at: tMi, x: 620, y: 100, px: 40, rot: 2, until: 99 }),
        (c, lt) => card(c, 'REMOVED AS BOSS', lt, { at: tRe + .3, x: 640, y: 200, px: 46, rot: -2, bg: '#e2342e', color: '#fff', until: 99 })];
      S.D.sfx = [[tMo, 'tension', .25], [tFo, 'paper', .25], [tTh - .5, 'whoosh', .45], [tTh + .3, 'thud', .5], [tDo, 'pop', .25], [tOn, 'coins', .15], [tOc, 'pop', .2], [tMi, 'tick', .2], [tRe, 'scrape', .4], [tRe + .9, 'thud', .45], [tBo, 'stamp', .3]]; } },
];
