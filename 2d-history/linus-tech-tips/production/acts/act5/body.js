// LT act 5 - The Honey Problem: MegaLag's video (Dec 2024), the alleged affiliate-tag swap (HIS CLAIM), ~160 segments + sponsor dropped in 2022, 'wouldn't have gone well for me' (meter .42 -> .32), Rossman's reply, views down + 'poisoned' (meter -> .25).
// Plates: creator_room, chart, tech_studio, podcast (x2: tight cold, wide night), repair_shop.
for (const n of ['creator_room', 'chart', 'tech_studio', 'podcast', 'repair_shop']) K.load(n, PL + n + '.jpg');
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
// word anchor with a fallback estimated from the word's place in the VO text (copied from jack-doherty helpers)
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const ease = (lt, t0, a, b, d = .8) => a + (b - a) * E.io(K.seg(lt, t0, t0 + d));
const card = (c, t, lt, o = {}) => K.card(c, t, lt, Object.assign({}, o, { px: Math.min(48, o.px ?? 42), until: o.until ?? 99 }));
const dateTag = (c, s, x, y, lt, t0, px = 40, until = 99) => { const a = E.back(K.seg(lt, t0, t0 + .35)) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.rotate(-.03); c.font = `${px}px Anton`; const w = c.measureText(s).width + 36; c.fillStyle = '#f4ead2'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -px * .75, w, px * 1.5, 6); c.fill(); c.stroke(); txt(c, s, 0, 0, px, '#8a2a1a', 'center', 'Anton'); c.restore(); };
const ntag = (c, x, y, text, a = 1, o = {}) => { a = K.clamp(a); if (a <= 0) return; const px = o.px ?? 34; c.save(); c.globalAlpha = Math.min(1, a * 1.4); c.translate(x, y); c.scale(.7 + .3 * a, .7 + .3 * a);
  c.font = `${px}px Anton`; const w = c.measureText(text).width + px * .9, h = px * 1.45; c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, -w / 2 + 4, -h / 2 + 5, w, h, h / 2); c.fill();
  c.fillStyle = o.bg || GOLD; rr(c, -w / 2, -h / 2, w, h, h / 2); c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); txt(c, text, 0, 2, px, o.col || INK, 'center', 'Anton'); c.restore(); };
const nameOn = (lt, t0, d = 3.2) => pop(lt, t0, .4) * (1 - K.seg(lt, t0 + d, t0 + d + .4));
const dust = (c, lt, n, col, x0, w, y0, h) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * 14 * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.12 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
const unscale = cc => { const m = cc.getTransform(); cc.setTransform(Math.hypot(m.a, m.b), 0, 0, Math.hypot(m.c, m.d), m.e, m.f); };
const bubble = (c, s, x, y, lt, t0, until = 99, px = 38) => { const a = E.back(K.seg(lt, t0, t0 + .3)) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.font = `${px}px Anton`; const w = c.measureText(s).width + 44, h = px * 1.6;
  c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -h / 2, w, h, 20); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-14, h / 2 - 2); c.lineTo(-26, h / 2 + 22); c.lineTo(8, h / 2 - 2); c.fill(); c.stroke(); c.fillRect(-12, h / 2 - 6, 18, 6); txt(c, s, 0, 2, px, INK, 'center', 'Anton'); c.restore(); };
// wrap text into lines of max width (font must be set)
const wrap = (c, s, maxW) => { const out = []; let cur = ''; for (const w of s.split(' ')) { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; } if (cur) out.push(cur); return out; };
// ---- LT kit props: use the kit's version once it exists, else a temporary local one (kit stubs take no params) ----
const has = n => typeof LT[n] === 'function' && LT[n].length > 0;
const meterHUD = has('meterHUD') ? LT.meterHUD : (c, lt, v0, v1, t0, d) => { const u = E.io(K.seg(lt, t0, t0 + d)), dropping = v1 < v0 && lt > t0 && lt < t0 + d + .6;
  let v = v0 + (v1 - v0) * u; if (lt > t0 && v1 !== v0 && lt < t0 + d + 2) v += Math.sin((lt - t0) * 15) * .035 * Math.exp(-Math.max(0, lt - t0 - d) * 2.5); v += Math.sin(lt * 7.3) * .004;
  c.save(); c.translate(1720, 150); c.scale(.8, .8); if (dropping) TW.glow(c, 0, 0, 230, '255,40,30', .35 * (.6 + .4 * Math.sin(lt * 20)));
  c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -124, -90, 260, 200, 22); c.fill(); c.fillStyle = '#2a2a32'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, -130, -98, 260, 196, 22); c.fill(); c.stroke();
  c.fillStyle = '#f2ead6'; c.beginPath(); c.arc(0, 40, 108, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
  for (let k = 0; k < 20; k++) { const a0 = Math.PI + k * Math.PI / 20, a1 = a0 + Math.PI / 20 + .01; c.strokeStyle = `hsl(${k * 6},75%,48%)`; c.lineWidth = 18; c.beginPath(); c.arc(0, 40, 86, a0, a1); c.stroke(); }
  c.strokeStyle = INK; c.lineWidth = 3; for (let k = 0; k <= 10; k++) { const a = Math.PI + k * Math.PI / 10; c.beginPath(); c.moveTo(Math.cos(a) * 64, 40 + Math.sin(a) * 64); c.lineTo(Math.cos(a) * 74, 40 + Math.sin(a) * 74); c.stroke(); }
  const na = Math.PI + K.clamp(v) * Math.PI; c.strokeStyle = '#c81e1e'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 40); c.lineTo(Math.cos(na) * 92, 40 + Math.sin(na) * 92); c.stroke();
  c.fillStyle = INK; c.beginPath(); c.arc(0, 40, 13, 0, 7); c.fill(); txt(c, 'TRUST', 0, 76, 34, '#f2ead6', 'center', 'Anton'); txt(c, Math.round(K.clamp(v) * 100) + '%', 0, 8, 26, INK, 'center', 'Anton');
  for (const bx of [-112, 112]) { c.fillStyle = '#8a8a94'; c.beginPath(); c.arc(bx, -80, 6, 0, 7); c.fill(); } c.restore(); };
const backpack = has('backpack') ? LT.backpack : (c, x, y, s, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 5; c.lineJoin = 'round';
  c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(0, 0, 80, 12, 0, 0, 7); c.fill();
  c.fillStyle = '#4a4e56'; rr(c, -84, -150, 22, 110, 10); c.fill(); c.stroke(); rr(c, 62, -150, 22, 110, 10); c.fill(); c.stroke();
  c.fillStyle = '#6e737c'; rr(c, -70, -190, 140, 190, 34); c.fill(); c.stroke(); c.fillStyle = '#5f646d'; rr(c, -52, -92, 104, 80, 18); c.fill(); c.stroke();
  c.strokeStyle = '#2a2c32'; c.lineWidth = 3; c.beginPath(); c.moveTo(-44, -84); c.lineTo(44, -84); c.stroke(); c.beginPath(); c.arc(0, -160, 50, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
  c.fillStyle = '#c8ccd4'; c.fillRect(38, -88, 8, 10); c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.arc(0, -190, 18, Math.PI, 0); c.stroke();
  c.fillStyle = 'rgba(255,255,255,.12)'; rr(c, -60, -180, 30, 90, 14); c.fill(); c.restore(); };
const tshirt = has('tshirt') ? LT.tshirt : (c, x, y, s, text = '') => { c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round';
  c.strokeStyle = '#8a8e96'; c.lineWidth = 6; c.beginPath(); c.moveTo(-110, -150); c.lineTo(0, -196); c.lineTo(110, -150); c.stroke(); c.beginPath(); c.moveTo(0, -196); c.lineTo(0, -214); c.arc(10, -214, 10, Math.PI, Math.PI * 1.9); c.stroke();
  c.strokeStyle = INK; c.lineWidth = 5; c.fillStyle = '#7d828b'; c.beginPath(); c.moveTo(-50, -170); c.quadraticCurveTo(0, -140, 50, -170); c.lineTo(150, -120); c.lineTo(120, -40); c.lineTo(90, -60); c.lineTo(95, 160); c.lineTo(-95, 160); c.lineTo(-90, -60); c.lineTo(-120, -40); c.lineTo(-150, -120); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#6a6f78'; c.beginPath(); c.moveTo(-50, -170); c.quadraticCurveTo(0, -140, 50, -170); c.quadraticCurveTo(0, -128, -50, -170); c.fill();
  if (text) { const L = text.split('\n'); L.forEach((l, i) => txt(c, l, 0, -40 + i * 46 - (L.length - 1) * 12, 40, '#f4f0e6', 'center', 'Anton')); } c.restore(); };
const tagPill0 = (c, x, y, s, text, col = '#2fa8c8') => { c.save(); c.translate(x, y); c.scale(s, s); c.font = '40px Anton'; const w = c.measureText(text).width + 70; c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 5;
  c.beginPath(); c.moveTo(-w / 2, 0); c.lineTo(-w / 2 + 28, -34); c.lineTo(w / 2, -34); c.lineTo(w / 2, 34); c.lineTo(-w / 2 + 28, 34); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#f4f0e6'; c.beginPath(); c.arc(-w / 2 + 26, 0, 8, 0, 7); c.fill(); c.stroke(); txt(c, text, 16, 2, 40, '#fff', 'center', 'Anton'); c.restore(); };
const quote0 = (c, x, y, s, text, who, t = 1) => { const a = E.back(K.clamp(t)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(s * a, s * a); c.rotate(-.015); c.font = '46px Anton'; const L = wrap(c, text, 620), h = L.length * 56 + 110;
  c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, -374, -h / 2 + 8, 760, h, 16); c.fill(); c.fillStyle = '#f6eedb'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, -380, -h / 2, 760, h, 16); c.fill(); c.stroke();
  txt(c, '“', -335, -h / 2 + 52, 110, '#c8302a', 'center', 'Anton'); L.forEach((l, i) => txt(c, l, 0, -h / 2 + 60 + i * 56, 46, INK, 'center', 'Anton'));
  if (who) txt(c, '— ' + who, 340, h / 2 - 30, 28, '#6a4a2a', 'right', 'Oswald'); c.restore(); };
const browser = has('browser') ? LT.browser : (c, x, y, s, title, body) => { const w = 900, h = 560; c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, 10, 14, w, h, 18); c.fill();
  c.fillStyle = '#f4f5f8'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, 0, 0, w, h, 18); c.fill(); c.stroke(); c.fillStyle = '#dde0e8'; rr(c, 3, 3, w - 6, 64, 16); c.fill();
  ['#e2584a', '#f2b84a', '#5ac85a'].forEach((col, k) => { c.fillStyle = col; c.beginPath(); c.arc(32 + k * 30, 34, 10, 0, 7); c.fill(); }); c.fillStyle = '#fff'; rr(c, 140, 16, w - 170, 36, 18); c.fill(); txt(c, title || '', 164, 35, 24, '#4a4e5a', 'left', 'Oswald');
  c.save(); c.beginPath(); c.rect(4, 70, w - 8, h - 74); c.clip(); c.translate(4, 70); if (body) body(c, w - 8, h - 74); c.restore(); c.restore(); };
// screen-space panel with a title strip
const panel = (c, x, y, w, h, title, col = '#2a2a34') => { c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, x + 8, y + 10, w, h, 16); c.fill(); c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 5; rr(c, x, y, w, h, 16); c.fill(); c.stroke(); if (title) { c.fillStyle = '#16161c'; rr(c, x + 3, y + 3, w - 6, 48, 13); c.fill(); txt(c, title, x + 22, y + 28, 26, '#e8eef8', 'left', 'Anton'); } };
const coin = (c, x, y, r = 22) => { c.fillStyle = '#f2c14a'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); txt(c, '$', x, y + 1, r * 1.2, '#8a5a10', 'center', 'Anton'); };
const cursor = (c, x, y, s = 1, down = 0) => { c.save(); c.translate(x, y); c.scale(s * (1 - down * .15), s * (1 - down * .15)); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 44); c.lineTo(11, 33); c.lineTo(20, 52); c.lineTo(28, 48); c.lineTo(19, 30); c.lineTo(34, 30); c.closePath(); c.fill(); c.stroke(); c.restore(); };
// a seated figure hidden behind the podcast desk: repaint the plate's desk front over the legs (world coords)
const deskFront = (name, x, y, w, h) => (c) => c.drawImage(K.imgs[name], x, y, w, h, x, y, w, h);
// kit tag/quote are drawn smaller than the local versions: scale them up to the same on-screen size
const tagPill = (c, x, y, s, text, col) => has('tag') ? LT.tag(c, x, y, s * 1.5, text, col) : tagPill0(c, x, y, s, text, col);
const quote = (c, x, y, s, text, who, t = 1) => has('quote') ? LT.quote(c, x, y, s * 1.2, text, who, t) : quote0(c, x, y, s, text, who, t);

// tech_studio: bench top y ~1072 x 700-1860, floor 1250. repair_shop: counter top y ~1050 x 500-2100, person behind the centre. (RS = 'lab' re-enables the old drawn pegboard + counter stand-in.)
const TS = 'tech_studio', RS = 'repair_shop';
const fairy = (c, lt, x0, x1, y, sag, n) => { c.strokeStyle = '#1a1a22'; c.lineWidth = 3; c.beginPath(); for (let k = 0; k <= 40; k++) { const u = k / 40, x = x0 + (x1 - x0) * u, yy = y + Math.sin(u * Math.PI * 3) ** 2 * sag; k ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.stroke();
  for (let k = 0; k < n; k++) { const u = (k + .5) / n, x = x0 + (x1 - x0) * u, yy = y + Math.sin(u * Math.PI * 3) ** 2 * sag + 10, col = ['255,80,80', '255,210,80', '80,220,120', '90,170,255'][k % 4], on = .55 + .45 * Math.sin(lt * 2.2 + k * 1.3);
    TW.glow(c, x, yy, 34, col, .55 * on); c.fillStyle = `rgba(${col},1)`; c.beginPath(); c.ellipse(x, yy, 7, 10, 0, 0, 7); c.fill(); } };
const smoke = (c, lt, x, y, s = 1) => { for (let k = 0; k < 7; k++) { const p = (lt * .35 + k / 7) % 1; c.fillStyle = `rgba(230,230,235,${.35 * (1 - p)})`; c.beginPath(); c.arc(x + Math.sin(p * 6 + k) * 18 * s + p * 30 * s, y - p * 220 * s, (6 + p * 26) * s, 0, 7); c.fill(); } };
const laptop = (c, x, y, s, lt, col = '120,200,255') => { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 4; c.fillStyle = '#3a3e46'; c.beginPath(); c.moveTo(-90, 0); c.lineTo(90, 0); c.lineTo(110, 16); c.lineTo(-110, 16); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#2a2c32'; rr(c, -86, -120, 172, 118, 6); c.fill(); c.stroke(); c.fillStyle = `rgba(${col},${.75 + .1 * Math.sin(lt * 9)})`; c.fillRect(-76, -110, 152, 98); c.fillStyle = 'rgba(255,255,255,.5)'; for (let k = 0; k < 4; k++) c.fillRect(-64, -98 + k * 20, 60 + (k * 37) % 60, 6); c.restore(); };
const bottle = (c, x, y, s, rot) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 5; c.fillStyle = '#5a2a8a'; c.beginPath(); c.moveTo(-14, -110); c.lineTo(14, -110); c.lineTo(14, -70); c.quadraticCurveTo(56, -50, 56, 0); c.lineTo(56, 40); c.quadraticCurveTo(56, 60, 36, 60); c.lineTo(-36, 60); c.quadraticCurveTo(-56, 60, -56, 40); c.lineTo(-56, 0); c.quadraticCurveTo(-56, -50, -14, -70); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#8a5a2a'; rr(c, -18, -132, 36, 26, 4); c.fill(); c.stroke(); c.fillStyle = '#f4ead2'; rr(c, -40, -10, 80, 50, 6); c.fill(); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(-10, 8, 8, 0, 7); c.arc(10, 8, 8, 0, 7); c.fill(); c.fillRect(-12, 16, 24, 10); c.restore(); };

window.SHOTS = [
  // 5.00 cosy creator room with fairy lights: MegaLag types at his desk; a big browser window slides in: his video, then a coupon extension (plain text HONEY) with fluttering coupon tags
  { plate: 'creator_room', cam: { z: [1.45, 1.52], x: [1500, 1520], y: [915, 920] }, bed: [['hum_loop', .08], ['typing', .05]], light: { dir: 1, key: 'rgba(255,200,240,.14)' },
    init: S => { const tJu = at(S, 'Just'), tCh = at(S, 'Christmas'), tYo = at(S, 'YouTuber'), tMe = at(S, 'MegaLag'), tPo = at(S, 'posted'), tVi = at(S, 'video'), tHo = at(S, 'Honey'), tFr = at(S, 'free'), tPr = at(S, 'promised'), tCo = at(S, 'coupon');
      const FL = 1240, MX = 1050, SC = 1.6, DY = FL - 205;
      S.D.figs = [{ x: MX, y: FL, s: SC, ...LT.MEGALAG(), pose: 'sit', facing: 1, mood: 'neutral', arms: TW.TYPE(1.2), anim: (o, lt) => { o.lean = 8 + Math.sin(lt * 1.3) * 2; if (lt > tPo && lt < tPo + 1.2) o.arms = () => ({ shR: 75, elR: -15, shL: 40, elL: -60 }); else o.arms = TW.TYPE(1.2); if (lt > tHo) o.mood = 'worried'; } }];
      S.D.live = [(c, lt) => { fairy(c, lt, 650, 2400, 470, 60, 30); fairy(c, lt, 1350, 2300, 600, 30, 16); dust(c, lt, 26, '255,200,255', 300, 2000, 200, 900); TW.glow(c, 1440, 850, 260, '140,200,255', .28 + .06 * Math.sin(lt * 6));
          TW.chair(c, MX, FL, FL - 63 * SC, 1, '#2a3a2e');
          // his desk with a monitor (right of him)
          c.strokeStyle = INK; c.lineWidth = 5; c.fillStyle = '#2a2230'; c.fillRect(1250, DY + 18, 20, FL - DY - 18); c.strokeRect(1250, DY + 18, 20, FL - DY - 18); c.fillRect(1640, DY + 18, 20, FL - DY - 18); c.strokeRect(1640, DY + 18, 20, FL - DY - 18); rr(c, 1220, DY, 470, 26, 6); c.fill(); c.stroke();
          c.fillStyle = '#16161c'; c.fillRect(1440, DY - 60, 20, 60); rr(c, 1300, DY - 260, 300, 200, 8); c.fill(); c.stroke(); c.fillStyle = `rgba(140,200,255,${.8 + .1 * Math.sin(lt * 7)})`; c.fillRect(1314, DY - 246, 272, 172); c.fillStyle = '#e2342e'; c.beginPath(); c.moveTo(1430, DY - 190); c.lineTo(1470, DY - 160); c.lineTo(1430, DY - 130); c.fill();
          c.fillStyle = '#3a3a46'; rr(c, 1280, DY - 14, 150, 14, 4); c.fill(); c.stroke(); // keyboard
          c.fillStyle = '#f4f0e6'; rr(c, 1590, DY - 50, 44, 50, 6); c.fill(); c.stroke(); for (let k = 0; k < 3; k++) { const p = (lt * .5 + k / 3) % 1; c.fillStyle = `rgba(255,255,255,${.3 * (1 - p)})`; c.beginPath(); c.arc(1612 + Math.sin(p * 6) * 6, DY - 60 - p * 70, 6 + p * 8, 0, 7); c.fill(); } }];
      const TAGS = ['SAVE10', 'FREESHIP', '15% OFF', 'XMAS20'];
      S.D.over = [(c, lt) => dateTag(c, 'DECEMBER 2024', 240, 110, lt, tCh, 40),
        (c, lt) => ntag(c, 520, 250, 'MEGALAG', nameOn(lt, tMe, 3.4)),
        (c, lt) => { const a = E.out(K.seg(lt, tVi - .4, tVi + .3)); if (a <= 0) return; c.save(); c.translate((1 - a) * 1100, 0); browser(c, 930, 250, 1, 'video.example / watch', (cc, w, h) => {
            cc.fillStyle = '#16161c'; cc.fillRect(0, 0, w, h); cc.fillStyle = '#2a2c36'; cc.fillRect(30, 24, 560, 316); txt(cc, 'THE HONEY VIDEO', 310, 170, 50, '#fff', 'center', 'Anton'); cc.fillStyle = '#e2342e'; cc.fillRect(30, 336, 560 * K.seg(lt, tVi, tVi + 30), 6);
            txt(cc, 'MegaLag', 30, 380, 30, '#ccd', 'left', 'Oswald'); txt(cc, 'Dec 2024', 30, 420, 24, '#889', 'left', 'Oswald');
            const pa = E.back(K.seg(lt, tHo - .2, tHo + .3)); if (pa > 0) { cc.save(); cc.translate(745, 200); cc.scale(pa, pa); cc.fillStyle = '#f6eedb'; cc.strokeStyle = INK; cc.lineWidth = 4; rr(cc, -130, -170, 260, 340, 12); cc.fill(); cc.stroke(); cc.fillStyle = '#f28a1a'; rr(cc, -128, -168, 256, 60, 10); cc.fill(); txt(cc, 'HONEY', 0, -137, 36, '#fff', 'center', 'Anton');
              txt(cc, 'coupon finder', 0, -80, 26, '#556', 'center', 'Oswald'); if (lt > tFr) { cc.fillStyle = '#2a8a4a'; rr(cc, -60, -54, 120, 40, 20); cc.fill(); txt(cc, 'FREE', 0, -33, 28, '#fff', 'center', 'Anton'); } if (lt > tPr) txt(cc, 'finding codes' + '...'.slice(0, 1 + Math.floor(lt * 3) % 3), 0, 10, 24, '#334', 'center', 'Oswald'); cc.restore(); } }); c.restore();
          if (lt > tCo) TAGS.forEach((t, k) => { const p = K.seg(lt, tCo + k * .2, tCo + k * .2 + .5); if (p <= 0) return; c.save(); c.translate(1010 + k * 150 + Math.sin(lt * 3 + k) * 10, 735 + (k % 2) * 20 + Math.sin(lt * 4 + k) * 8); c.rotate(Math.sin(lt * 5 + k * 2) * .25); tagPill(c, 0, 0, .55 * E.back(p), t, '#f28a1a'); c.restore(); }); },
        (c, lt) => card(c, 'DEC 2024 · THE HONEY VIDEO', lt, { at: tVi, x: 1000, y: 110, px: 40, rot: -1, bg: GOLD }),
        (c, lt) => meterHUD(c, lt, .42, .42, 0, 1)];
      S.D.sfx = [[tJu, 'typing', .25], [tCh, 'chime', .25], [tYo, 'tick', .2], [tMe, 'pop', .3], [tPo, 'pop', .25], [tVi - .4, 'whoosh', .35], [tHo - .2, 'pop', .3], [tFr, 'tick', .25], [tPr, 'typing', .2], [tCo, 'paper', .3], [tCo + .4, 'pop', .2]]; } },

  // 5.01 UI: a creator's link is clicked; at checkout a cartoon hand tugs the CREATOR tag off and swaps in HONEY; the coin flies the wrong way
  { plate: 'chart', cam: { z: [1.0, 1.08], x: [1280, 1300], y: [720, 730] }, bed: [['hum_loop', .08]], light: {},
    init: S => { const tHi = at(S, 'His'), tWh = at(S, 'when'), tCl = at(S, 'clicked'), tAf = at(S, 'affiliate'), tLi = at(S, 'link'), tHo = at(S, 'Honey'), tQu = at(S, 'quietly'), tSw = at(S, 'swap'), tTa = at(S, 'tag'), tCk = at(S, 'checkout'), tCo = at(S, 'commission'), tCr = at(S, 'creator.');
      S.D.live = [(c, lt) => { dust(c, lt, 36, '140,190,255', 0, 2560, 100, 1200); for (let k = 0; k < 8; k++) TW.glow(c, 300 + k * 290, 200 + (k * 173) % 900, 60, '120,180,255', .2 + .15 * Math.sin(lt * 2 + k)); }];
      const CHK = { x: 640, y: 230, s: .95 }, slotX = CHK.x + 4 * CHK.s + 450 * CHK.s, slotY = CHK.y + 70 * CHK.s + 300 * CHK.s;
      S.D.over = [(c, lt) => { if (lt < tHi) return; tagPill(c, 200, 110, .8 * E.back(K.seg(lt, tHi, tHi + .3)), 'HIS CLAIM', '#c8302a'); },
        (c, lt) => { // the creator's video description with the link
          const a = E.out(K.seg(lt, tWh - .3, tWh + .3)); if (a <= 0) return; c.save(); c.translate(-(1 - a) * 700, 0); panel(c, 60, 200, 520, 220, 'VIDEO DESCRIPTION', '#f4f5f8'); txt(c, 'Get the deal here:', 90, 300, 28, '#445', 'left', 'Oswald');
          const hot = lt > tCl - .2 && lt < tCl + .5; c.fillStyle = hot ? '#d8e8ff' : 'rgba(0,0,0,0)'; c.fillRect(84, 330, 470, 46); txt(c, 'shop.example/?ref=CREATOR', 90, 354, 30, '#2a5ad0', 'left', 'Oswald'); c.fillStyle = '#2a5ad0'; c.fillRect(90, 372, 360, 3);
          if (lt < tLi + .6) { const u = E.io(K.seg(lt, tWh, tCl)); cursor(c, 500 - 220 * u, 470 - 110 * u, 1.1, lt > tCl && lt < tCl + .25 ? 1 : 0); } c.restore(); },
        (c, lt) => { // checkout page
          const a = E.out(K.seg(lt, tAf - .2, tAf + .4)); if (a <= 0) return; c.save(); c.translate(CHK.x + 405, CHK.y + 250); c.scale(.3 + .7 * a, .3 + .7 * a); c.translate(-CHK.x - 405, -CHK.y - 250); c.globalAlpha = a; browser(c, CHK.x, CHK.y, CHK.s, 'shop.example / checkout', (cc, w, h) => {
            cc.fillStyle = '#fff'; cc.fillRect(0, 0, w, h); txt(cc, 'CHECKOUT', 40, 50, 48, INK, 'left', 'Anton'); cc.fillStyle = '#eef0f4'; rr(cc, 40, 90, 500, 110, 10); cc.fill(); cc.fillStyle = '#3a3e46'; rr(cc, 60, 105, 80, 80, 8); cc.fill(); txt(cc, 'Headphones', 160, 130, 32, INK, 'left', 'Oswald'); txt(cc, '$99.00', 160, 170, 30, '#556', 'left', 'Oswald');
            txt(cc, 'REFERRAL TAG:', 40, 300, 32, '#556', 'left', 'Anton'); cc.strokeStyle = '#c8ccd4'; cc.setLineDash([10, 8]); cc.lineWidth = 3; rr(cc, 300, 260, 300, 80, 12); cc.stroke(); cc.setLineDash([]);
            cc.fillStyle = '#2a8a4a'; rr(cc, 40, 380, 300, 70, 35); cc.fill(); txt(cc, 'PLACE ORDER', 190, 416, 34, '#fff', 'center', 'Anton');
            const hp = E.back(K.seg(lt, tHo - .2, tHo + .3)); if (hp > 0) { cc.save(); cc.translate(730, 110); cc.scale(hp, hp); cc.fillStyle = '#f6eedb'; cc.strokeStyle = INK; cc.lineWidth = 4; rr(cc, -110, -70, 220, 140, 12); cc.fill(); cc.stroke(); cc.fillStyle = '#f28a1a'; rr(cc, -108, -68, 216, 44, 10); cc.fill(); txt(cc, 'HONEY', 0, -45, 30, '#fff', 'center', 'Anton'); txt(cc, 'applying...', 0, 20, 26, '#556', 'center', 'Oswald'); cc.restore(); } });
          // the tag in the referral slot: CREATOR yanked out by a cartoon hand, HONEY dropped in
          const yank = E.io(K.seg(lt, tSw, tSw + .7)), drop = E.out(K.seg(lt, tTa - .1, tTa + .5)), sx = slotX, sy = slotY;
          if (yank < 1) { c.save(); c.translate(sx + yank * 520, sy - Math.sin(yank * Math.PI) * 160); c.rotate(yank * .8); tagPill(c, 0, 0, .7, 'CREATOR', '#2f5ab0'); c.restore(); }
          const hx = lt < tSw ? sx + 560 - 300 * E.out(K.seg(lt, tQu, tSw)) : sx + 260 + yank * 520, hy = sy - (lt < tSw ? 0 : Math.sin(yank * Math.PI) * 160);
          if (lt > tQu && yank < 1) { c.save(); c.translate(hx + 40, hy); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.ellipse(0, 0, 44, 34, 0, 0, 7); c.fill(); c.stroke(); for (let k = 0; k < 3; k++) { rr(c, -70, -26 + k * 18, 40, 16, 8); c.fill(); c.stroke(); } c.fillRect(40, -20, 60, 40); c.strokeRect(40, -20, 60, 40); c.restore(); }
          if (drop > 0) { c.save(); c.translate(sx, sy - (1 - drop) * 300); tagPill(c, 0, 0, .7, 'HONEY', '#f28a1a'); c.restore(); if (drop >= 1 && lt < tTa + 1.5) TW.sparkle(c, sx + 80, sy - 40, lt * 3, .8); } c.restore(); },
        (c, lt) => { // the creator vs the HONEY pot; the coin flies the wrong way
          const a = E.out(K.seg(lt, tAf, tAf + .5)); if (a <= 0) return; c.save(); c.globalAlpha = a; const CX = 1700, CY = 450, HX = 1700, HY = 720; const sad = lt > tCr;
          c.fillStyle = '#2f5ab0'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.arc(CX, CY, 70, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#f0c6a4'; c.beginPath(); c.arc(CX, CY - 10, 34, 0, 7); c.fill(); c.stroke(); c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.arc(CX, CY + (sad ? 8 : -4), 14, sad ? Math.PI * 1.15 : .15 * Math.PI, sad ? Math.PI * 1.85 : .85 * Math.PI); c.stroke(); txt(c, 'CREATOR', CX, CY + 100, 30, '#fff', 'center', 'Anton');
          if (sad) { c.strokeStyle = '#e2342e'; c.lineWidth = 12; c.lineCap = 'round'; const u = K.seg(lt, tCr, tCr + .4); c.beginPath(); c.moveTo(CX - 60, CY - 60); c.lineTo(CX - 60 + 120 * u, CY - 60 + 120 * u); c.stroke(); }
          c.fillStyle = '#f28a1a'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, HX - 80, HY - 60, 160, 120, 20); c.fill(); c.stroke(); txt(c, 'HONEY', HX, HY, 36, '#fff', 'center', 'Anton');
          const p = K.seg(lt, tCo - .2, tCo + 1.4); if (p > 0 && p < 1) { const x0 = 1480, y0 = 560, mid = Math.min(1, p * 1.7); let x = x0 + (CX - 90 - x0) * mid, y = y0 - Math.sin(mid * Math.PI) * 160 + (CY - y0) * mid; if (p > .55) { const q = (p - .55) / .45; x = CX - 90 + (HX - CX + 90) * q; y = CY + (HY - 40 - CY) * q * q; } c.save(); c.translate(x, y); c.rotate(lt * 8); coin(c, 0, 0, 26); c.restore(); }
          if (lt > tCo + 1.2) { for (let k = 0; k < 4; k++) coin(c, HX - 50 + k * 30, HY - 70 - (k % 2) * 10, 16); } c.restore(); },
        (c, lt) => card(c, 'TAG SWAPPED', lt, { at: tSw + .2, x: 1060, y: 820, px: 44, rot: 2, bg: '#e2342e', color: '#fff', until: tCo }),
        (c, lt) => card(c, "THE CREATOR'S CUT · SWAPPED", lt, { at: tCo, x: 960, y: 110, px: 44, rot: -1, bg: GOLD }),
        (c, lt) => meterHUD(c, lt, .42, .42, 0, 1)];
      S.D.sfx = [[tHi, 'pop', .3], [tWh - .3, 'whoosh_soft', .25], [tCl, 'tick', .4], [tAf - .2, 'whoosh', .3], [tHo - .2, 'pop', .3], [tQu, 'tension', .2], [tSw, 'scrape', .35], [tSw + .3, 'whoosh_soft', .3], [tTa, 'thud', .3], [tCk, 'tick', .2], [tCo - .2, 'coins', .35], [tCo + .9, 'coins', .3], [tCr, 'hit', .3]]; } },

  // 5.02 studio LED wall of ~160 ad-segment tiles lights up; a staff member tiptoes in and quietly pulls the SPONSOR plug (2022); the tiles go dark
  { plate: TS, cam: { z: [1.25, 1.3], x: [1380, 1400], y: [860, 864] }, bed: [['office_loop', .06], ['hum_loop', .08]], light: { dir: 1, key: 'rgba(255,220,180,.14)' },
    init: S => { const tLi = at(S, "Linus's"), tBi = at(S, 'biggest'), tAr = at(S, 'around'), tHu = at(S, 'hundred'), tSe = at(S, 'segments.'), tAn = at(S, 'And'), tQu = at(S, 'quietly'), tDr = at(S, 'dropped'), tTw = at(S, 'twenty-two'), tEx = at(S, 'exactly'), tPr = at(S, 'problem.');
      const FL = 1340, PX = 1750, wT0 = Math.max(tSe - .2, tDr - 2.8), wDur = Math.max(1.8, tDr - .3 - wT0), pull = tDr;
      const lit = lt => lt < pull + .2 ? 160 * E.io(K.seg(lt, tLi, tSe + .3)) : 160 * (1 - K.seg(lt, pull + .2, pull + 1.4));
      const PLUG = { near: cc => { cc.save(); unscale(cc); cc.scale(1.3, 1.3); cc.fillStyle = '#16161c'; cc.strokeStyle = INK; cc.lineWidth = 3; rr(cc, -16, -14, 32, 28, 4); cc.fill(); cc.stroke(); cc.fillStyle = '#c8ccd4'; cc.fillRect(-10, 14, 5, 10); cc.fillRect(5, 14, 5, 10); cc.restore(); } };
      S.D.figs = [{ x: 1860, y: FL, s: 1.8, ...LT.STAFF(0), facing: -1, mood: 'neutral', walk: { x0: 2780, x1: 1860, t0: wT0, dur: wDur }, anim: (o, lt) => { if (o.pose === 'walk') { o.lean = 14; o.mood = 'worried'; return; } o.lean = Math.sin(lt * 1.3) * 2; o.facing = -1;
          if (lt > pull - .3 && lt < pull + .5) { o.pose = 'reach'; o.arms = () => ({ shR: 30, elR: -10, shL: 10, elL: -20 }); } else if (lt > pull) { o.pose = 'stand'; o.arms = () => ({ shR: 40, elR: -80, shL: 10, elL: -20 }); o.hold = PLUG; o.mood = 'happy'; } } }];
      S.D.live = [(c, lt) => { // LED wall over the windows: 20 x 8 = 160 tiles
          const n = lit(lt), X0 = 690, Y0 = 300, CW = 41, CH = 60; c.fillStyle = '#0c0c12'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, X0 - 14, Y0 - 14, 20 * CW + 28, 8 * CH + 28, 10); c.fill(); c.stroke();
          for (let i = 0; i < 160; i++) { const r = Math.floor(i / 20), q = i % 20, x = X0 + q * CW, y = Y0 + r * CH, on = i < n; c.fillStyle = on ? `hsl(${(i * 47) % 360},45%,${32 + 6 * Math.sin(lt * 3 + i)}%)` : '#16161e'; c.fillRect(x + 3, y + 3, CW - 6, CH - 6); if (on) { c.fillStyle = '#f28a1a'; c.fillRect(x + 6, y + CH - 18, 26, 10); c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.moveTo(x + CW / 2 - 6, y + 16); c.lineTo(x + CW / 2 + 8, y + 26); c.lineTo(x + CW / 2 - 6, y + 36); c.fill(); } }
          TW.glow(c, X0 + 410, Y0 + 240, 600, '255,170,80', .16 * n / 160); dust(c, lt, 24, '255,230,200', 300, 2000, 300, 900);
          // cable from the wall down to a floor socket with the SPONSOR plug
          const out = K.seg(lt, pull, pull + .4); c.strokeStyle = '#16161c'; c.lineWidth = 10; c.beginPath(); c.moveTo(1880, 1000); c.quadraticCurveTo(1800, 1200, PX + 40, FL - 30); c.stroke();
          c.fillStyle = '#d8d4c8'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, PX - 50, FL - 50, 100, 46, 6); c.fill(); c.stroke(); c.fillStyle = INK; c.fillRect(PX - 14, FL - 36, 6, 14); c.fillRect(PX + 8, FL - 36, 6, 14);
          if (lt < pull) { c.fillStyle = '#16161c'; rr(c, PX - 22, FL - 78, 44, 36, 5); c.fill(); c.stroke(); }
          if (lt < pull + .3) { c.save(); c.translate(PX - 190, FL - 160 - out * 60); c.rotate(-.12 + Math.sin(lt * 3) * .05); tagPill(c, 0, 0, 1.1, 'SPONSOR', '#f28a1a'); c.restore(); }
          if (lt > pull && lt < pull + .6) TW.glow(c, PX, FL - 40, 80, '120,200,255', .8 * (1 - K.seg(lt, pull, pull + .6))); }];
      S.D.over = [(c, lt) => card(c, "ONE OF HONEY'S BIGGEST PROMOTERS", lt, { at: tBi, x: 900, y: 110, px: 40, rot: -1, bg: '#fff', until: tAn }),
        (c, lt) => { if (lt < tAr) return; const v = 160 * E.io(K.seg(lt, tAr, tSe + .3)), a = E.back(K.seg(lt, tAr, tAr + .4)); c.save(); c.translate(330, 560); c.scale(a, a); panel(c, -220, -140, 440, 260, '', '#1c1a26'); txt(c, '~' + Math.round(v), 6, -26, 120, 'rgba(0,0,0,.5)', 'center', 'Anton'); txt(c, '~' + Math.round(v), 0, -32, 120, GOLD, 'center', 'Anton'); txt(c, 'SPONSORED SEGMENTS', 0, 70, 34, '#fff', 'center', 'Anton'); c.restore(); },
        (c, lt) => { if (lt < tQu || lt > pull + 1.5) return; txt(c, 'shh...', 1500 - (lt - tQu) * 40, 380, 60, 'rgba(255,255,255,.9)', 'center', 'Caveat'); },
        (c, lt) => dateTag(c, 'DROPPED IN 2022', 1420, 250, lt, tTw - .3, 42),
        (c, lt) => card(c, '~160 SEGMENTS · DROPPED IN 2022', lt, { at: tEx, x: 900, y: 110, px: 40, rot: -1, bg: GOLD }),
        (c, lt) => meterHUD(c, lt, .42, .42, 0, 1)];
      S.D.sfx = [[tLi, 'riser', .2], [tBi, 'pop', .25], [tAr, 'tick', .25], [tHu, 'coins_cascade', .2], [tSe, 'chime', .25], [wT0, 'footsteps', .1], [tQu, 'breath', .2], [pull, 'scrape', .3], [pull + .1, 'thud', .3], [pull + .3, 'drone', .2], [tTw - .3, 'pop', .3], [tEx, 'pop', .25], [tPr, 'tick', .2]]; } },

  // 5.03 podcast, tight and cold: WARN VIEWERS? card never sent; Linus spreads his hands; UNINSTALL? button greys out; quote card; TRUST ME, BRO stamp; the meter drops
  { plate: 'podcast', cam: { z: [2.05, 2.15], x: [1320, 1300], y: [840, 844] }, bed: [['hum_loop', .08], ['tension', .04]], light: { dir: -1, key: 'rgba(160,200,255,.14)' },
    init: S => { const tTh = at(S, 'They'), tNe = at(S, 'never'), tVi = at(S, 'viewers.'), tAs = at(S, 'Asked'), tLi = at(S, 'Linus'), tSa = at(S, 'said'), tUn = at(S, 'uninstall'), tWo = at(S, "wouldn't"), tGo = at(S, 'gone'), tHi = at(S, 'him.');
      const LX = 1280, FL = 1072, SC = 1.5;
      S.D.figs = [{ x: LX, y: FL, s: SC, ...LT.LINUS(), pose: 'sit', facing: -1, mood: 'neutral', talk: [tSa, S.end - S.start], anim: (o, lt) => { o.lean = 4 + Math.sin(lt * 1.2) * 2; o.arms = lt > tSa ? () => ({ shL: -14 + 5 * Math.sin(lt * 3), elL: -94, shR: 24, elR: -80 }) : () => ({ shL: 30, elL: -70, shR: 34, elR: -74 }); if (lt > tWo) o.mood = 'smug'; } }];
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(10,20,50,.25)'; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1300, 420, 460, '120,170,255', .18 + .04 * Math.sin(lt * 3)); TW.chair(c, LX, FL, FL - 63 * SC, -1, '#2a2a3a'); dust(c, lt, 20, '200,220,255', 800, 1000, 400, 600); }];
      S.D.front = [deskFront('podcast', 670, 958, 1220, 162), deskFront('podcast', 1176, 876, 208, 86), (c) => { c.fillStyle = 'rgba(10,20,50,.25)'; c.fillRect(670, 876, 1220, 244); }, (c, lt) => { for (let k = 0; k < 6; k++) if (Math.sin(lt * (2 + k) + k) > 0) TW.glow(c, 1218 + k * 32, 905, 14, '120,200,255', .8); }];
      S.D.over = [(c, lt) => { const a = E.out(K.seg(lt, tTh - .3, tTh + .3)); if (a <= 0) return; c.save(); c.translate(-(1 - a) * 700, 0); panel(c, 60, 200, 560, 230, 'MESSAGE TO VIEWERS', '#f4f5f8');
          txt(c, 'Heads up about the', 90, 290, 32, '#334', 'left', 'Oswald'); txt(c, 'browser extension...', 90, 330, 32, '#334', 'left', 'Oswald'); c.fillStyle = lt > tNe ? '#9a9aa4' : '#2a5ad0'; rr(c, 400, 362, 190, 50, 25); c.fill(); txt(c, 'SEND', 495, 388, 30, '#fff', 'center', 'Anton'); c.restore();
          if (lt > tNe) JD.stamp(c, 340, 330, .55, 'NEVER SENT', K.seg(lt, tNe, tNe + .5)); },
        (c, lt) => { if (lt < tUn - .5) return; const a = E.back(K.seg(lt, tUn - .5, tUn)), grey = K.seg(lt, tWo, tWo + .6); c.save(); c.translate(340, 600); c.scale(a, a); c.fillStyle = grey > .5 ? '#8a8a92' : '#e2342e'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -200, -44, 400, 88, 44); c.fill(); c.stroke(); c.globalAlpha = 1 - grey * .5; txt(c, 'UNINSTALL?', 0, 2, 46, '#fff', 'center', 'Anton'); c.restore();
          if (lt < tWo + 1) cursor(c, 420 + 60 * Math.sin(lt * 2), 640 + 20 * Math.cos(lt * 3), 1.1, 0); },
        (c, lt) => quote(c, 1390, 330, .6, "WOULDN'T HAVE GONE WELL FOR ME", 'LINUS, ASKED WHY', K.seg(lt, tWo - .1, tWo + .4)),
        (c, lt) => { if (lt < tGo + .3) return; LT.trustStamp(c, 1430, 640, .75, K.seg(lt, tGo + .3, tGo + .8)); },
        (c, lt) => meterHUD(c, lt, .42, .32, tGo + .5, 1.1)];
      S.D.sfx = [[tTh - .3, 'whoosh_soft', .25], [tNe, 'stamp', .35], [tVi, 'tick', .2], [tAs, 'pop', .2], [tUn - .5, 'pop', .3], [tWo, 'paper', .3], [tWo + .3, 'tick', .25], [tGo + .3, 'stamp', .5], [tGo + .5, 'hit', .3], [tHi, 'creak', .25]]; } },

  // 5.04 repair shop counter: the bearded campaigner points; quote cards slam; solder smoke curls
  { plate: RS, cam: { z: [1.3, 1.4], x: [1280, 1300], y: [800, 790] }, bed: [['city_loop', .06], ['hum_loop', .07]], light: { dir: -1, key: 'rgba(255,210,150,.16)' },
    init: S => { const tRi = at(S, 'Right-to-repair'), tCa = at(S, 'campaigner'), tLo = at(S, 'Louis'), tTo = at(S, 'tore'), tAn = at(S, 'answer.'), tIt = at(S, 'isn\'t'), tSa = at(S, 'said.'), tGa = at(S, 'gave'), tTk = at(S, 'took'), tMo = at(S, 'money.');
      const FL = RS === 'lab' ? 1105 : 1250, CT = RS === 'lab' ? 1010 : 1050;
      S.D.figs = [{ x: 1300, y: FL, s: 1.8, ...LT.ROSSMAN(), facing: 1, mood: 'neutral', talk: [tIt, tMo + .4], anim: (o, lt) => { o.lean = Math.sin(lt * 1.3) * 2; o.pose = lt > tIt - .1 && lt < tGa ? 'point' : lt > tGa ? 'shrug' : lt > tTo ? 'think' : 'stand'; if (lt > tTo) o.mood = 'angry'; } }];
      S.D.live = [(c, lt) => { if (RS === 'lab') { // pegboard over the whiteboard, shelves of parts
            c.fillStyle = '#b08a5a'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, 500, 190, 1560, 720, 8); c.fill(); c.stroke(); c.fillStyle = 'rgba(60,40,20,.5)'; for (let y = 220; y < 890; y += 34) for (let x = 530; x < 2040; x += 34) c.fillRect(x, y, 6, 6);
            const tool = (x, y, h, col, r = 0) => { c.save(); c.translate(x, y); c.rotate(r); c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -10, 0, 20, h * .45, 6); c.fill(); c.stroke(); c.fillStyle = '#c8ccd4'; c.fillRect(-4, h * .45, 8, h * .55); c.strokeRect(-4, h * .45, 8, h * .55); c.restore(); };
            [[600, 260, 200, '#e2342e'], [660, 260, 170, '#2f5ab0'], [720, 260, 190, '#f2c14a'], [1900, 260, 200, '#2a8a4a'], [1960, 260, 170, '#e2342e']].forEach(t => tool(...t));
            for (let k = 0; k < 4; k++) { c.fillStyle = ['#d8402a', '#3a6a8a', '#e8b84a', '#4a8a4a'][k]; rr(c, 560 + k * 80, 600, 64, 48, 6); c.fill(); c.stroke(); rr(c, 1780 + k * 60, 600, 50, 48, 6); c.fill(); c.stroke(); }
            c.strokeStyle = '#2a2a30'; c.lineWidth = 8; c.beginPath(); c.arc(1600, 430, 70, 0, 7); c.stroke(); c.beginPath(); c.arc(900, 430, 50, 0, 7); c.stroke(); }
          TW.glow(c, 800, 700, 260, '255,200,120', .3 + .03 * Math.sin(lt * 5)); TW.glow(c, 1900, 700, 260, '255,200,120', .26); dust(c, lt, 26, '255,230,200', 400, 1800, 300, 800); }];
      S.D.front = RS !== 'lab' ? [deskFront(RS, 490, 1048, 1620, 240), deskFront(RS, 1140, 1026, 320, 24), (c, lt) => { smoke(c, lt, 860, 960, .8); smoke(c, lt, 1880, 960, .8); TW.glow(c, 720, 840, 200, '255,200,120', .18 + .03 * Math.sin(lt * 5)); }] : [(c, lt) => { if (RS === 'lab') { c.fillStyle = '#5a3a24'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, 280, CT + 20, 2000, 480, 6); c.fill(); c.stroke(); c.fillStyle = '#7a5434'; rr(c, 260, CT, 2040, 34, 6); c.fill(); c.stroke(); c.fillStyle = 'rgba(0,0,0,.2)'; for (let x = 400; x < 2200; x += 300) c.fillRect(x, CT + 60, 8, 400); }
          laptop(c, 700, CT, 1, lt); laptop(c, 1850, CT, .9, lt, '160,255,180');
          c.fillStyle = '#2a7a3a'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, 1420, CT - 18, 200, 18, 3); c.fill(); c.stroke(); for (let k = 0; k < 6; k++) { c.fillStyle = '#16161c'; c.fillRect(1436 + k * 30, CT - 30, 18, 12); }
          // soldering station + iron + smoke
          c.fillStyle = '#2a2c32'; rr(c, 920, CT - 60, 120, 60, 6); c.fill(); c.stroke(); c.fillStyle = '#e2342e'; c.fillRect(940, CT - 46, 40, 16); c.strokeStyle = '#c8ccd4'; c.lineWidth = 6; c.beginPath(); c.moveTo(1050, CT - 10); c.lineTo(1120, CT - 70); c.stroke(); TW.glow(c, 1120, CT - 70, 20, '255,140,60', .8); smoke(c, lt, 1120, CT - 76, 1);
          // microscope
          c.fillStyle = '#d8d8dc'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, 2000, CT - 20, 110, 20, 4); c.fill(); c.stroke(); c.fillRect(2070, CT - 160, 18, 140); c.strokeRect(2070, CT - 160, 18, 140); c.save(); c.translate(2050, CT - 150); c.rotate(-.5); rr(c, -14, -50, 28, 90, 6); c.fill(); c.stroke(); c.restore();
          // task lamp
          c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(440, CT); c.lineTo(470, CT - 200); c.lineTo(600, CT - 260); c.stroke(); c.fillStyle = '#2a2c32'; c.beginPath(); c.moveTo(580, CT - 280); c.lineTo(660, CT - 230); c.lineTo(620, CT - 200); c.closePath(); c.fill(); TW.glow(c, 640, CT - 180, 160, '255,220,150', .35); }];
      S.D.over = [(c, lt) => ntag(c, 560, 230, 'LOUIS ROSSMAN', nameOn(lt, tLo - .2, 3.6)),
        (c, lt) => { if (lt < tCa || lt > tLo + 3.8) return; tagPill(c, 560, 310, .55 * E.back(K.seg(lt, tCa, tCa + .3)), 'RIGHT-TO-REPAIR CAMPAIGNER', '#2a8a4a'); },
        (c, lt) => card(c, 'TORE INTO THAT ANSWER', lt, { at: tTo, x: 960, y: 110, px: 40, rot: -1, bg: '#e2342e', color: '#fff', until: tIt + 1 }),
        (c, lt) => quote(c, 500, 480, .62, "IT'S NOT ABOUT YOU", 'LOUIS ROSSMAN', K.seg(lt, tIt - .1, tIt + .3)),
        (c, lt) => quote(c, 1450, 500, .58, 'YOU GAVE THAT UP WHEN YOU TOOK THE MONEY', '', K.seg(lt, tGa - .1, tGa + .3)),
        (c, lt) => { if (lt < tTk) return; for (let k = 0; k < 5; k++) { const p = ((lt - tTk) * .7 + k / 5) % 1; c.globalAlpha = 1 - p; coin(c, 1300 + k * 70 + Math.sin(p * 6 + k) * 20, 700 - p * 120, 18); c.globalAlpha = 1; } },
        (c, lt) => meterHUD(c, lt, .32, .32, 0, 1)];
      S.D.sfx = [[tRi, 'pop', .2], [tLo - .2, 'pop', .3], [tCa, 'tick', .2], [tTo, 'hit', .35], [tAn, 'tick', .2], [tIt - .1, 'thud', .4], [tIt, 'paper', .25], [tSa, 'tick', .2], [tGa - .1, 'thud', .4], [tTk, 'coins', .3], [tMo, 'stamp', .25]]; } },

  // 5.05 podcast at night: Linus looks tired; a view chart on the wall slides down; a POISONED? bottle wobbles; the meter drops again
  { plate: 'podcast', cam: { z: [1.78, 1.85], x: [1300, 1320], y: [830, 832] }, bed: [['night_loop', .08], ['hum_loop', .06]], light: { dir: 1, key: 'rgba(120,140,255,.12)' },
    init: S => { const tBy = at(S, 'By'), tAu = at(S, 'autumn'), tVi = at(S, 'views'), tDo = at(S, 'down'), tSh = at(S, 'sharply.'), tOn = at(S, 'On'), tLi = at(S, 'Linus'), tBl = at(S, 'blamed'), tWo = at(S, 'words'), tPo = at(S, 'poisoned'), tTh = at(S, 'them.');
      const LX = 1280, FL = 1072, SC = 1.5;
      S.D.figs = [{ x: LX, y: FL, s: SC, ...LT.LINUS(), pose: 'sit', facing: -1, mood: 'sad', talk: [tLi, S.end - S.start], anim: (o, lt) => { o.lean = -2 + Math.sin(lt * .9) * 2; o.arms = lt > tBl ? () => ({ shL: 60, elL: -30, shR: 30, elR: -70 }) : () => ({ shL: 30, elL: -70, shR: 34, elR: -74 }); if (lt > tBl) o.pose = 'sit'; if (lt > tBl) o.mood = 'angry'; if (lt > tTh) o.mood = 'sad'; } }];
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(6,8,30,.45)'; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1280, 700, 420, '255,190,140', .12); TW.chair(c, LX, FL, FL - 63 * SC, -1, '#2a2a3a');
          // wall screen with the view chart
          const X = 720, Y = 500, W = 370, H = 210, u = E.io(K.seg(lt, tVi - .2, tSh + .6)); c.fillStyle = '#0c0e18'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, X, Y, W, H, 10); c.fill(); c.stroke(); TW.glow(c, X + W / 2, Y + H / 2, 260, '255,80,80', .12 + .1 * u);
          c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 2; for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(X + 10, Y + k * H / 4); c.lineTo(X + W - 10, Y + k * H / 4); c.stroke(); }
          c.strokeStyle = '#ff5a4a'; c.lineWidth = 7; c.lineJoin = 'round'; c.beginPath(); const pts = [.25, .22, .3, .28, .35, .45, .55, .7, .85]; const m = Math.max(2, Math.ceil(pts.length * Math.max(.25, u))); for (let k = 0; k < m; k++) { const x = X + 20 + k * (W - 40) / (pts.length - 1), y = Y + 20 + (H - 40) * (k / (pts.length - 1) < .4 ? pts[k] : pts[k] * u + .3 * (1 - u)); k ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
          txt(c, 'VIEWS', X + 24, Y + 28, 26, '#fff', 'left', 'Anton'); if (u > .6) txt(c, '↓', X + W - 40, Y + H - 50, 60, '#ff5a4a', 'center', 'Anton'); dust(c, lt, 20, '200,210,255', 700, 1200, 300, 700); }];
      S.D.front = [deskFront('podcast', 670, 958, 1220, 162), deskFront('podcast', 1176, 876, 208, 86), (c, lt) => { c.fillStyle = 'rgba(6,8,30,.45)'; c.fillRect(670, 876, 1220, 244); }];
      S.D.over = [(c, lt) => dateTag(c, 'AUTUMN 2025', 1350, 285, lt, tAu, 42),
        (c, lt) => card(c, 'OUR VIEWS ARE DOWN', lt, { at: tDo, x: 1100, y: 140, px: 46, rot: -2, bg: '#e2342e', color: '#fff' }),
        (c, lt) => { if (lt < tPo - .3) return; const a = E.back(K.seg(lt, tPo - .3, tPo + .2)); c.save(); c.translate(430, 680); c.scale(a, a); bottle(c, 0, 0, 1.2, Math.sin(lt * 4) * .18); const q = Math.sin(lt * 6) * .1; c.save(); c.translate(110, -110); c.rotate(q); txt(c, '?', 4, 4, 110, 'rgba(0,0,0,.4)', 'center', 'Anton'); txt(c, '?', 0, 0, 110, GOLD, 'center', 'Anton'); c.restore(); txt(c, 'POISONED?', 0, 130, 42, '#fff', 'center', 'Anton'); c.restore(); },
        (c, lt) => { if (lt < tWo) return; tagPill(c, 430, 430, .7 * E.back(K.seg(lt, tWo, tWo + .3)), 'IN HIS WORDS', '#c8302a'); },
        (c, lt) => meterHUD(c, lt, .32, .25, tBl + .2, 1.2)];
      S.D.sfx = [[tBy, 'whoosh_soft', .2], [tAu, 'pop', .3], [tVi, 'tick', .2], [tDo, 'tension', .25], [tSh, 'thud', .3], [tOn, 'tick', .2], [tBl, 'hit', .3], [tWo, 'pop', .25], [tPo - .3, 'pop', .3], [tPo + .2, 'creak', .25], [tTh, 'drone', .2]]; } },
];
// no ghosting: a shot's screen-space cards stop at its own end, so the cross-fade never shows the previous shot's cards
for (const D of window.SHOTS) { const _i = D.init; D.init = S => { _i(S); const d = S.end - S.start; S.D.over = S.D.over.map(f => (c, lt, u, s2) => { if (lt <= d) f(c, lt, u, s2); }); }; }
