// LT act 2 - Trust Me, Bro: the $250 backpack (Aug 2022), 'we're not formalising anything', check-the-warranty hypocrisy, the Trust Me Bro Warranty T-shirt (meter .95 -> .82), the brush-off / pressure / quiet-fix pattern.
// Plates: warehouse (x2: wide conveyor, tight merch rail), podcast, tech_studio (x2: behind the bench, in front of the bench).
for (const n of ['warehouse', 'podcast', 'tech_studio']) K.load(n, PL + n + '.jpg');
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

// tech_studio: bench top y ~1072 x 700-1860, bench front to ~1290, floor 1250, rug in front of the bench.
const TS = 'tech_studio';
// stream chat column (screen space)
const CHAT = ['warranty?', "what's the warranty??", '$250 and no warranty?', 'is there a warranty', 'WARRANTY??', 'how long is the warranty', 'any warranty info?', 'warranty pls', 'so... warranty?', '??'];
const NAMES = ['pc_dan', 'mia_builds', 'tomtom', 'gpu_gary', 'lena.k', 'frame_rate', 'oli_v', 'bytebear', 'sam_s', 'koda'];
const chatCol = (c, lt, t0, x, y, w, h) => { panel(c, x, y, w, h, 'LIVE CHAT', '#1c1a26'); c.save(); c.beginPath(); c.rect(x + 6, y + 56, w - 12, h - 62); c.clip();
  const n = Math.max(0, Math.floor((lt - t0) * 2.4)); for (let i = 0; i < 9; i++) { const k = n - i; if (k < 0) break; const yy = y + h - 40 - i * 64 - ((lt - t0) * 2.4 % 1) * 0, m = CHAT[k % CHAT.length], hot = m.toLowerCase().includes('warranty');
    txt(c, NAMES[k % NAMES.length], x + 20, yy - 14, 22, ['#7ad0ff', '#ffb04a', '#9aff8a', '#ff8ad0'][k % 4], 'left', 'Oswald'); txt(c, m, x + 20, yy + 12, 26, hot ? '#fff' : '#ccd', 'left', 'Oswald'); } c.restore(); };
const shelfPacks = (c, x0, x1, ys, s) => { c.fillStyle = '#5a6068'; c.strokeStyle = INK; c.lineWidth = 4; for (const x of [x0, x1]) { c.fillRect(x - 8, ys[0] - 190, 16, ys[ys.length - 1] - ys[0] + 200); c.strokeRect(x - 8, ys[0] - 190, 16, ys[ys.length - 1] - ys[0] + 200); }
  for (const y of ys) { for (let x = x0 + 50; x < x1 - 30; x += 92) backpack(c, x, y, s, 0); c.fillStyle = '#7a8088'; c.fillRect(x0, y, x1 - x0, 12); c.strokeRect(x0, y, x1 - x0, 12); } };

window.SHOTS = [
  // 2.00 merch warehouse: shelves of identical grey backpacks; one rides the conveyor, a $250 tag swings, a staff member pats it; the store page pops up with the price
  { plate: 'warehouse', cam: { z: [1.38, 1.46], x: [1120, 1160], y: [860, 866] }, bed: [['hum_loop', .08], ['office_loop', .05]], light: { dir: -1, key: 'rgba(255,240,210,.14)' },
    init: S => { const tAu = at(S, 'August'), tLa = at(S, 'launched'), tPr = at(S, 'premium'), tBa = at(S, 'backpack'), tSt = at(S, 'store.'), tPi = at(S, 'Price'), tTw = at(S, 'two'), tDo = at(S, 'dollars.');
      const FL = 1180, BY = 892, arrive = tSt + .4, bx = lt => 560 + (1390 - 560) * E.io(K.seg(lt, .3, arrive));
      S.D.figs = [{ x: 1545, y: FL, s: 1.45, ...LT.STAFF(1), facing: -1, mood: 'happy', anim: (o, lt) => { o.lean = Math.sin(lt * 1.3) * 2; o.pose = lt > arrive && lt < arrive + 1.6 ? 'reach' : lt > tDo ? 'present' : 'stand';
          if (o.pose === 'reach') o.arms = () => ({ shR: 70 + 10 * Math.sin(lt * 14), elR: -20, shL: 10, elL: -20 }); else o.arms = null; } }];
      S.D.live = [(c, lt) => { TW.glow(c, 1280, 40, 500, '255,250,230', .25 + .03 * Math.sin(lt * 31) * (Math.sin(lt * 3) > .8 ? 1 : 0)); dust(c, lt, 30, '255,245,220', 400, 1800, 150, 900);
          shelfPacks(c, 560, 950, [620, 760, 900], .5); shelfPacks(c, 1620, 2010, [620, 760, 900], .5); },
        (c, lt) => { // conveyor: legs, belt with moving stripes, rollers
          c.strokeStyle = INK; c.lineWidth = 5; c.fillStyle = '#4a4e56'; for (const lx of [560, 900, 1240]) { c.fillRect(lx, BY + 30, 22, FL - 60 - BY - 30); c.strokeRect(lx, BY + 30, 22, FL - 60 - BY - 30); }
          c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(920, FL - 56, 520, 22, 0, 0, 7); c.fill(); c.fillStyle = '#2a2c32'; rr(c, 470, BY, 1000, 36, 18); c.fill(); c.stroke();
          c.save(); c.beginPath(); c.rect(486, BY + 2, 968, 14); c.clip(); c.fillStyle = '#4a4c54'; const off = (Math.min(lt, arrive) * 120) % 60; for (let x = 470 - 60 + off; x < 1480; x += 60) c.fillRect(x, BY + 2, 30, 14); c.restore();
          c.fillStyle = '#e8a83a'; c.fillRect(470, BY + 20, 1000, 6); TW.glow(c, 1470, BY + 10, 40, '255,120,60', lt < arrive ? .6 + .3 * Math.sin(lt * 10) : .1); },
        (c, lt) => { const x = bx(lt), wob = lt < arrive ? Math.sin(lt * 18) * .015 : 0; backpack(c, x, BY, 1.0, wob);
          // price tag on a string from the top handle, swinging
          const sw = Math.sin(lt * 3.1) * .5 * (lt < arrive ? 1 : Math.exp(-(lt - arrive) * .4) + .25), hx = x, hy = BY - 190; c.save(); c.translate(hx, hy); c.rotate(sw); c.strokeStyle = '#e8e0c8'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 60); c.stroke();
          c.translate(0, 60); c.fillStyle = '#f6eedb'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -46, 0, 92, 50, 8); c.fill(); c.stroke(); txt(c, lt > tPi ? '$250' : '$', 0, 26, 30, '#c8302a', 'center', 'Anton'); c.restore(); }];
      S.D.over = [(c, lt) => dateTag(c, 'AUGUST 2022', 220, 110, lt, tAu, 42),
        (c, lt) => card(c, 'A PREMIUM BACKPACK', lt, { at: tPr, x: 640, y: 210, px: 40, rot: -2, bg: GOLD, until: tSt }),
        (c, lt) => { const a = E.out(K.seg(lt, tSt - .3, tSt + .3)); if (a <= 0) return; c.save(); c.translate(-(1 - a) * 700, 0); browser(c, 70, 190, .62, 'our-store.example / backpack', (cc, w, h) => {
            cc.fillStyle = '#eef0f4'; cc.fillRect(0, 0, w, h); backpack(cc, 200, 400, 1.6, 0); txt(cc, 'PREMIUM BACKPACK', 400, 90, 46, INK, 'left', 'Anton'); txt(cc, 'Grey · 25 L · our own design', 400, 140, 28, '#556', 'left', 'Oswald');
            const v = 250 * E.io(K.seg(lt, tTw - .2, tDo)); txt(cc, '$' + Math.round(v), 400, 230, 96, '#c8302a', 'left', 'Anton');
            const pu = 1 + .05 * Math.sin(lt * 6); cc.save(); cc.translate(560, 360); cc.scale(pu, pu); cc.fillStyle = '#2a8a4a'; cc.strokeStyle = INK; cc.lineWidth = 4; rr(cc, -160, -36, 320, 72, 36); cc.fill(); cc.stroke(); txt(cc, 'ADD TO CART', 0, 2, 34, '#fff', 'center', 'Anton'); cc.restore(); }); c.restore(); },
        (c, lt) => card(c, 'AUG 2022 · $250 BACKPACK', lt, { at: tDo, x: 960, y: 110, px: 44, rot: -1, bg: '#e2342e', color: '#fff' }),
        (c, lt) => meterHUD(c, lt, .95, .95, 0, 1)];
      S.D.sfx = [[.1, 'scrape', .25], [tAu, 'pop', .3], [tLa, 'whoosh_soft', .2], [tPr, 'pop', .25], [tBa, 'tick', .2], [tSt - .3, 'whoosh', .3], [arrive, 'thud', .35], [arrive + .3, 'pop', .2], [tPi, 'tick', .25], [tTw, 'coins', .3], [tDo, 'chime', .3]]; } },

  // 2.01 podcast set, live show: chat column fills with WARRANTY? questions, question marks rain; Linus at the desk spreads his hands and shrugs; TRUST ME, BRO stamp
  { plate: 'podcast', cam: { z: [1.75, 1.84], x: [1270, 1290], y: [884, 884] }, bed: [['hum_loop', .08], ['typing', .05]], light: { dir: 1, key: 'rgba(255,160,230,.14)' },
    init: S => { const tFa = at(S, 'Fans'), tWh = at(S, "What's"), tLi = at(S, 'Linus'), tSh = at(S, 'show'), tFo = at(S, 'formalising'), tBa = at(S, 'Basically'), tTr = at(S, 'trust'), tRi = at(S, 'right');
      const LX = 1280, FL = 1072, SC = 1.5;
      S.D.figs = [{ x: LX, y: FL, s: SC, ...LT.LINUS(), pose: 'sit', facing: 1, mood: 'neutral', talk: [tLi + .2, S.end - S.start],
        anim: (o, lt) => { o.lean = 4 + Math.sin(lt * 1.2) * 2; if (lt > tFo - .2) { o.mood = 'smug'; o.arms = () => ({ shL: -12, elL: -96, shR: 22, elR: -82 }); } else o.arms = () => ({ shL: 30, elL: -70, shR: 34, elR: -74 });
          if (lt > tBa) o.arms = () => ({ shL: -20 + 6 * Math.sin(lt * 3), elL: -80, shR: 30 + 6 * Math.sin(lt * 3), elR: -70 }); if (lt > tRi) o.mood = 'happy'; } }];
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(20,6,40,.18)'; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1280, 320, 520, '255,80,200', .18 + .05 * Math.sin(lt * 4)); TW.glow(c, 1600, 300, 200, '80,220,255', .2 + .06 * Math.sin(lt * 3));
          TW.chair(c, LX, FL, FL - 63 * SC, 1, '#2a2a3a'); dust(c, lt, 24, '255,200,255', 400, 1800, 200, 800); },
        (c, lt) => { // ON AIR lamp
          const on = .6 + .4 * Math.sin(lt * 5); c.fillStyle = '#3a0a10'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, 1560, 600, 150, 54, 8); c.fill(); c.stroke(); TW.glow(c, 1635, 627, 90, '255,40,40', .45 * on); txt(c, 'LIVE', 1635, 629, 34, `rgba(255,${80 + 80 * on | 0},80,1)`, 'center', 'Anton'); }];
      S.D.front = [deskFront('podcast', 670, 958, 1220, 162), deskFront('podcast', 1176, 876, 208, 86), (c) => { c.fillStyle = 'rgba(20,6,40,.18)'; c.fillRect(670, 876, 1220, 244); },
        (c, lt) => { for (let k = 0; k < 6; k++) { const on = Math.sin(lt * (3 + k) + k) > 0; if (on) TW.glow(c, 1218 + k * 32, 905, 14, ['200,200,200', '255,190,60', '200,200,200', '200,200,200', '60,255,200', '255,190,60'][k], .9); } }];
      S.D.over = [(c, lt) => { const a = E.out(K.seg(lt, tFa - .4, tFa + .2)); if (a <= 0) return; c.save(); c.translate(-(1 - a) * 500, 0); chatCol(c, lt, tFa, 60, 150, 400, 700); c.restore(); },
        (c, lt) => { if (lt < tWh) return; for (let k = 0; k < 14; k++) { const ph = ((lt - tWh) * .55 + k / 14) % 1, x = 90 + (k * 97) % 360 + Math.sin(lt * 2 + k) * 12; c.save(); c.globalAlpha = Math.min(1, (1 - ph) * 2) * K.seg(lt, tWh, tWh + .5); c.translate(x, 160 + ph * 680); c.rotate(Math.sin(lt * 3 + k) * .3); txt(c, '?', 0, 0, 40 + (k % 3) * 12, '#ffd23a', 'center', 'Anton'); c.restore(); } },
        (c, lt) => bubble(c, "WHAT'S THE WARRANTY?", 520, 120, lt, tWh - .2, tLi + 1.6, 36),
        (c, lt) => card(c, "'WE'RE NOT FORMALISING ANYTHING'", lt, { at: tFo - .2, x: 1060, y: 120, px: 40, rot: -1, bg: '#fff' }),
        (c, lt) => bubble(c, 'BASICALLY, TRUST US', 1440, 300, lt, tBa, 99, 34),
        (c, lt) => { if (lt < tTr) return; LT.trustStamp(c, 1440, 620, .8, K.seg(lt, tTr, tTr + .5)); },
        (c, lt) => meterHUD(c, lt, .95, .95, 0, 1)];
      S.D.sfx = [[tFa - .4, 'whoosh_soft', .25], [tFa, 'typing', .2], [tWh - .2, 'pop', .3], [tWh + .3, 'pop', .2], [tLi, 'tick', .2], [tSh, 'tick', .15], [tFo - .2, 'paper', .3], [tBa, 'pop', .3], [tTr, 'stamp', .45], [tTr + .1, 'thud', .25], [tRi, 'tick', .2]]; } },

  // 2.02 'older clip' of Linus pointing at a WARRANTY sticker on a product box; then the backpack with a blank tag slides in on the right: CHECK THE WARRANTY... EXCEPT OURS?
  { plate: TS, cam: { z: [1.48, 1.56], x: [1560, 1590], y: [950, 945] }, bed: [['hum_loop', .08], ['office_loop', .04]], light: { dir: -1, key: 'rgba(255,220,180,.14)' },
    init: S => { const tTh = at(S, 'This'), tYe = at(S, 'years'), tCh = at(S, 'check'), tEv = at(S, 'everything.'), tNo = at(S, 'Now'), tPr = at(S, 'product'), tDi = at(S, "didn't"), tOn = at(S, 'one.');
      const FL = 1200, BX = 1545, BT = 1072;
      S.D.figs = [{ x: 1250, y: FL, s: 1.75, ...LT.LINUS(), facing: 1, mood: 'happy', talk: [tTh, tNo], anim: (o, lt) => { o.lean = Math.sin(lt * 1.4) * 2; o.pose = lt > tCh - .3 && lt < tNo ? 'point' : lt < tNo ? 'present' : 'stand'; if (lt > tNo) { o.mood = 'neutral'; o.facing = 1; } } }];
      S.D.live = [(c, lt) => { TW.glow(c, 1350, 300, 700, '255,170,120', .12); dust(c, lt, 24, '255,230,200', 700, 1700, 400, 800); }];
      // Linus stands behind the bench: repaint the bench front over his legs, then the box on the bench top in front of him
      S.D.front = [deskFront(TS, 690, 1066, 1190, 230), (c, lt) => {
          // product box on the desk, WARRANTY sticker glowing
          c.strokeStyle = INK; c.lineWidth = 5; c.fillStyle = '#2f5ab0'; rr(c, BX - 95, BT - 140, 190, 140, 6); c.fill(); c.stroke(); c.fillStyle = '#244a90'; c.fillRect(BX - 92, BT - 137, 30, 134); txt(c, 'GPU', BX + 10, BT - 100, 34, '#cfe0ff', 'center', 'Anton');
          const g = lt > tCh - .3 && lt < tNo + .5 ? .5 + .3 * Math.sin(lt * 8) : .15; TW.glow(c, BX + 20, BT - 40, 110, '255,220,80', g); c.save(); c.translate(BX + 20, BT - 40); c.rotate(-.12); c.fillStyle = '#ffd23a'; rr(c, -70, -20, 140, 40, 6); c.fill(); c.stroke(); txt(c, 'WARRANTY', 0, 2, 26, INK, 'center', 'Anton'); c.restore(); },
        (c, lt) => { for (let k = 0; k < 16; k++) { const on = Math.sin(lt * (2 + k % 5) + k) > .2; if (on) TW.glow(c, 1150 + k * 16, 1042, 9, ['80,255,120', '255,80,80', '255,200,60'][k % 3], .7); } }];
      S.D.over = [(c, lt) => { // old-clip treatment until 'Now': warm grade, scanlines, frame and tag
          const a = 1 - K.seg(lt, tNo, tNo + .6) * .55; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(120,80,30,.16)'; c.fillRect(0, 0, 1920, 1080); c.fillStyle = 'rgba(0,0,0,.08)'; for (let y = (lt * 60) % 6; y < 1080; y += 6) c.fillRect(0, y, 1920, 2);
          c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 6; rr(c, 30, 30, 1860, 1020, 20); c.stroke(); if (Math.sin(lt * 4) > 0) { c.fillStyle = '#e2342e'; c.beginPath(); c.arc(80, 860, 14, 0, 7); c.fill(); } txt(c, 'AN OLDER CLIP', 106, 862, 30, '#fff', 'left', 'Anton'); c.restore(); },
        (c, lt) => bubble(c, 'CHECK THE WARRANTY!', 470, 140, lt, tCh - .2, tNo + .2, 40),
        (c, lt) => dateTag(c, 'FOR YEARS', 860, 200, lt, tYe, 36, tNo + .2),
        (c, lt) => { const a = E.out(K.seg(lt, tNo - .2, tNo + .5)); if (a <= 0) return; c.save(); c.translate((1 - a) * 1000, 0); panel(c, 1040, 260, 800, 560, 'NOW: THE $250 BACKPACK', '#e8e4da');
          backpack(c, 1330, 740, 1.75, 0); // tag on the handle flips to show it is blank
          const fl = K.seg(lt, tDi - .3, tDi + .3), sx = Math.cos(fl * Math.PI * 3) || .01, sw = Math.sin(lt * 2.4) * .12; c.save(); c.translate(1330, 410); c.rotate(sw); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(120, 10, 210, 60); c.stroke();
          c.translate(270, 90); c.scale(Math.abs(sx), 1); c.fillStyle = '#f6eedb'; c.lineWidth = 4; rr(c, -70, -44, 140, 88, 10); c.fill(); c.stroke(); txt(c, fl < .5 ? 'WARRANTY:' : '', 0, -10, 24, '#556', 'center', 'Anton'); if (fl < .5) txt(c, '. . .', 0, 18, 26, '#556', 'center', 'Anton'); c.restore();
          const q = E.back(K.seg(lt, tDi + .2, tDi + .6)); if (q > 0) { c.save(); c.translate(1700, 640); c.scale(q, q); c.rotate(.12 + Math.sin(lt * 5) * .05); txt(c, '?', 6, 6, 190, 'rgba(0,0,0,.35)', 'center', 'Anton'); txt(c, '?', 0, 0, 190, '#e2342e', 'center', 'Anton'); c.restore(); } c.restore(); },
        (c, lt) => card(c, 'CHECK THE WARRANTY... EXCEPT OURS?', lt, { at: tDi, x: 960, y: 110, px: 42, rot: -1, bg: GOLD }),
        (c, lt) => { if (lt < tOn) return; tagPill(c, 1440, 790, .8, 'HYPOCRISY?', '#c8302a'); },
        (c, lt) => meterHUD(c, lt, .95, .95, 0, 1)];
      S.D.sfx = [[tTh, 'camera_shutter', .2], [tYe, 'pop', .2], [tCh - .2, 'pop', .3], [tCh, 'chime', .25], [tEv, 'tick', .2], [tNo - .2, 'whoosh', .35], [tPr, 'thud', .25], [tDi - .3, 'paper', .3], [tDi + .2, 'hit', .3], [tOn, 'pop', .3]]; } },

  // 2.03 merch rail: a written warranty arrives 'later' (flash-forward card); first, a grey T-shirt slides along the rail into the spotlight: TRUST ME BRO WARRANTY; stamp; the meter drops
  { plate: 'warehouse', cam: { z: [1.55, 1.68], x: [1560, 1520], y: [720, 700] }, bed: [['hum_loop', .08], ['tension', .04]], light: { dir: 1, key: 'rgba(255,220,170,.16)' },
    init: S => { const tWr = at(S, 'written'), tEn = at(S, 'end.'), tFi = at(S, 'first'), tSt = at(S, 'store'), tSo = at(S, 'sold'), tTs = at(S, 'T-shirt'), tTr = at(S, 'Trust'), tWa = at(S, 'Warranty.');
      const RY = 470, SX = 1520, slide = lt => 2500 - (2500 - SX) * E.out(K.seg(lt, tSt - .4, tTs + .3));
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(10,8,20,.42)'; c.fillRect(0, 0, 2560, 1440);
          // spotlight cone on the centre of the rail
          c.save(); c.globalCompositeOperation = 'screen'; const g = c.createLinearGradient(0, 200, 0, 1150); g.addColorStop(0, 'rgba(255,240,200,.38)'); g.addColorStop(1, 'rgba(255,240,200,.05)'); c.fillStyle = g; c.beginPath(); c.moveTo(SX - 60, 220); c.lineTo(SX + 60, 220); c.lineTo(SX + 330, 1150); c.lineTo(SX - 330, 1150); c.closePath(); c.fill(); c.restore();
          c.fillStyle = 'rgba(255,240,200,.18)'; c.beginPath(); c.ellipse(SX, 1110, 330, 40, 0, 0, 7); c.fill(); dust(c, lt, 36, '255,240,210', SX - 300, 600, 250, 850);
          // rail on two uprights standing on the floor
          c.strokeStyle = INK; c.lineWidth = 5; c.fillStyle = '#9aa0a8'; for (const px of [820, 2280]) { c.fillRect(px - 9, RY - 10, 18, 1110 - RY + 10); c.strokeRect(px - 9, RY - 10, 18, 1110 - RY + 10); rr(c, px - 70, 1100, 140, 16, 6); c.fill(); c.stroke(); }
          rr(c, 800, RY - 12, 1500, 22, 10); c.fill(); c.stroke();
          // plain shirts on the left of the rail, nudged when the featured one passes
          for (let k = 0; k < 4; k++) { const x = 920 + k * 120, nudge = Math.sin(lt * 5 + k) * .03 * Math.exp(-Math.max(0, lt - tTs) * 1.2); c.save(); c.translate(x, RY); c.rotate(nudge); tshirt(c, 0, 214 * .8, .8, ''); c.restore(); } },
        (c, lt) => { const x = slide(lt), sw = Math.sin(lt * 4) * .05 * (1 - K.seg(lt, tTs + .3, tTs + 2)); c.save(); c.translate(x, RY); c.rotate(sw); tshirt(c, 0, 214 * 1.05, 1.05, 'TRUST ME BRO\nWARRANTY'); c.restore();
          if (lt > tSo) { c.save(); c.translate(x + 150, RY + 120); c.rotate(.2 + Math.sin(lt * 3) * .1); tagPill(c, 0, 0, .6, 'ON SALE', '#2a8a4a'); c.restore(); } }];
      S.D.over = [(c, lt) => { // flash-forward: the written warranty came later
          const a = E.back(K.seg(lt, tWr - .2, tWr + .3)) * (1 - K.seg(lt, tFi, tFi + .4)); if (a <= 0) return; c.save(); c.translate(400, 420); c.scale(a, a); c.rotate(-.05); c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, -164, -194, 340, 400, 10); c.fill(); c.fillStyle = '#fbf8f0'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -170, -200, 340, 400, 10); c.fill(); c.stroke();
          txt(c, 'WRITTEN', 0, -150, 40, INK, 'center', 'Anton'); txt(c, 'WARRANTY', 0, -104, 40, INK, 'center', 'Anton'); c.fillStyle = '#c8ccd4'; for (let k = 0; k < 6; k++) c.fillRect(-120, -50 + k * 30, 240 - (k % 3) * 40, 10);
          c.strokeStyle = '#2a8a4a'; c.lineWidth = 14; c.lineCap = 'round'; const ck = K.seg(lt, tWr + .2, tWr + .7); c.beginPath(); c.moveTo(-40, 150); c.lineTo(-40 + 30 * Math.min(1, ck * 2), 150 + 30 * Math.min(1, ck * 2)); if (ck > .5) c.lineTo(-10 + 80 * (ck - .5) * 2, 180 - 80 * (ck - .5) * 2); c.stroke(); c.restore();
          tagPill(c, 400, 160, .7 * a, 'IN THE END', '#2f5ab0'); },
        (c, lt) => card(c, "THE 'TRUST ME BRO' T-SHIRT", lt, { at: tTs, x: 760, y: 110, px: 46, rot: -2, bg: '#fff' }),
        (c, lt) => { if (lt < tTr) return; LT.trustStamp(c, 980, 760, .7, K.seg(lt, tTr, tTr + .5)); },
        (c, lt) => meterHUD(c, lt, .95, .82, tTr + .2, 1.2)];
      S.D.sfx = [[tWr - .2, 'paper', .3], [tWr + .2, 'tick', .25], [tFi, 'whoosh_soft', .25], [tSt - .4, 'scrape', .35], [tSo, 'coins', .25], [tTs + .3, 'thud', .2], [tTr, 'stamp', .5], [tTr + .2, 'hit', .3], [tTr + .4, 'creak', .25], [tWa, 'tension', .2]]; } },

  // 2.04 studio floor: the three-step loop (BRUSH OFF -> PRESSURE -> QUIET FIX) spins; Linus waves it off, sweats at the pressure gauge, then tiptoes a warranty card onto the bench
  { plate: TS, cam: { z: [1.28, 1.34], x: [1180, 1220], y: [872, 876] }, bed: [['hum_loop', .08], ['office_loop', .04]], light: { dir: 1, key: 'rgba(200,220,255,.14)' },
    init: S => { const tSm = at(S, 'small'), tPa = at(S, 'pattern'), tAg = at(S, 'again'), tBr = at(S, 'Brush'), tWa = at(S, 'Wait'), tPe = at(S, 'pressure'), tHu = at(S, 'huge.'), tTh = at(S, 'Then'), tQu = at(S, 'quietly'), tFx = at(S, 'fix');
      const FL = 1322, SHX = 1700, SHY = 1072, wStart = Math.max(tHu, tTh - .6), wDur = Math.max(1.6, tFx + .3 - wStart), placed = wStart + wDur + .5;
      const CARDH = { near: cc => { cc.save(); unscale(cc); cc.scale(1.2, 1.2); cc.rotate(-.2); cc.fillStyle = '#fbf8f0'; cc.strokeStyle = INK; cc.lineWidth = 3; rr(cc, -26, -34, 52, 40, 4); cc.fill(); cc.stroke(); cc.fillStyle = '#2a8a4a'; cc.fillRect(-18, -26, 36, 6); cc.restore(); } };
      S.D.figs = [{ x: 1640, y: FL, s: 1.8, ...LT.LINUS(), facing: -1, mood: 'smug', walk: { x0: 1420, x1: 1640, t0: wStart, dur: wDur },
        anim: (o, lt) => { o.lean = Math.sin(lt * 1.3) * 2; if (lt < wStart) { o.x = 1420; o.facing = -1; o.pose = lt > tBr - .1 && lt < tWa ? 'wave' : lt > tPe ? 'shrug' : 'stand'; o.mood = lt > tPe ? 'worried' : 'smug'; o.hold = null; }
          else if (o.pose === 'walk') { o.mood = 'smug'; o.hold = lt < placed - .4 ? CARDH : null; o.lean = 10; }
          else { o.facing = 1; o.pose = lt < placed ? 'reach' : 'stand'; o.hold = lt < placed - .4 ? CARDH : null; o.mood = 'happy'; if (lt < placed) o.arms = () => ({ shR: 55, elR: -20, shL: 10, elL: -20 }); else o.arms = null; } } }];
      S.D.live = [(c, lt) => { TW.glow(c, 1300, 350, 700, '255,170,120', .1); TW.glow(c, 2300, 1280, 300, '120,180,255', .14 + .04 * Math.sin(lt * 2)); dust(c, lt, 26, '220,230,255', 900, 1600, 300, 900);
          // the warranty card lands quietly on the bench top
          if (lt > placed - .4) { c.save(); c.translate(SHX + 50, SHY); c.rotate(-.08); c.fillStyle = '#fbf8f0'; c.strokeStyle = INK; c.lineWidth = 3; rr(c, -30, -60, 60, 60, 4); c.fill(); c.stroke(); c.fillStyle = '#2a8a4a'; c.fillRect(-20, -50, 40, 7); c.fillStyle = '#c8ccd4'; c.fillRect(-20, -36, 40, 5); c.fillRect(-20, -26, 30, 5); c.restore(); TW.sparkle(c, SHX + 50, SHY - 80, lt * 2, .6 * (1 - K.seg(lt, placed, placed + 1.5))); } }];
      const NODES = [['BRUSH OFF', -90, tBr], ['PRESSURE', 30, tWa], ['QUIET FIX', 150, tTh]], CX = 470, CY = 470, R = 230;
      S.D.over = [(c, lt) => card(c, 'A SMALL ROW...', lt, { at: tSm, x: 560, y: 110, px: 42, rot: -2, bg: '#fff', until: tPa }),
        (c, lt) => card(c, 'BRUSH OFF · PRESSURE · QUIET FIX', lt, { at: tPa, x: 860, y: 110, px: 40, rot: -1, bg: GOLD }),
        (c, lt) => { const a = E.out(K.seg(lt, tPa - .2, tPa + .5)); if (a <= 0) return; c.save(); c.globalAlpha = a;
          // loop ring with arrows; a dot runs round it, faster on 'again and again'
          c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 10; c.beginPath(); c.arc(CX, CY, R, 0, 7); c.stroke();
          for (const ang of [-30, 90, 210]) { const r = ang * Math.PI / 180; c.save(); c.translate(CX + Math.cos(r) * R, CY + Math.sin(r) * R); c.rotate(r + Math.PI / 2); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(18, 0); c.lineTo(-14, -18); c.lineTo(-14, 18); c.closePath(); c.fill(); c.stroke(); c.restore(); }
          const sp = lt > tAg ? 2.2 : .6, ph = -Math.PI / 2 + (lt - tPa) * sp; TW.glow(c, CX + Math.cos(ph) * R, CY + Math.sin(ph) * R, 40, '255,210,80', .9); c.fillStyle = GOLD; c.beginPath(); c.arc(CX + Math.cos(ph) * R, CY + Math.sin(ph) * R, 14, 0, 7); c.fill();
          NODES.forEach(([lab, ang, t0], k) => { const r = ang * Math.PI / 180, x = CX + Math.cos(r) * R, y = CY + Math.sin(r) * R, hot = lt > t0 && (k === 2 || lt < NODES[k + 1][2]), fl = K.seg(lt, t0 - .2, t0 + .2), sc = hot ? 1.12 + .03 * Math.sin(lt * 8) : 1;
            c.save(); c.translate(x, y); c.scale(sc * (fl > 0 && fl < 1 ? Math.abs(Math.cos(fl * Math.PI)) + .05 : 1), sc); c.font = '38px Anton'; const w = c.measureText(lab).width + 50; c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -w / 2 + 5, -34, w, 74, 14); c.fill();
            c.fillStyle = hot ? ['#e2342e', '#f28a1a', '#2a8a4a'][k] : '#3a3a46'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -w / 2, -38, w, 74, 14); c.fill(); c.stroke(); txt(c, lab, 0, 0, 38, '#fff', 'center', 'Anton'); c.restore(); });
          // pressure gauge under the PRESSURE node goes into the red
          if (lt > tWa) { const gx = CX + Math.cos(Math.PI / 6) * R + 200, gy = CY + Math.sin(Math.PI / 6) * R + 20, v = .2 + .78 * E.io(K.seg(lt, tPe, tHu + .3)) + Math.sin(lt * 30) * .02 * K.seg(lt, tHu, tHu + .2); c.fillStyle = '#f2ead6'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.arc(gx, gy, 62, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
            c.strokeStyle = '#e2342e'; c.lineWidth = 12; c.beginPath(); c.arc(gx, gy, 46, Math.PI * 1.7, Math.PI * 2); c.stroke(); const na = Math.PI + v * Math.PI; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + Math.cos(na) * 52, gy + Math.sin(na) * 52); c.stroke();
            if (lt > tHu) for (let k = 0; k < 4; k++) { const p = ((lt - tHu) * 1.3 + k / 4) % 1; c.fillStyle = `rgba(240,240,250,${.6 * (1 - p)})`; c.beginPath(); c.arc(gx + 70 + p * 40, gy - 30 - p * 90 + k * 4, 12 + p * 26, 0, 7); c.fill(); } }
          c.restore(); },
        (c, lt) => { if (lt < tQu || lt > placed + 1) return; txt(c, 'shh...', 1180 + K.seg(lt, tQu, placed) * 300, 330, 60, 'rgba(255,255,255,.9)', 'center', 'Caveat'); },
        (c, lt) => meterHUD(c, lt, .82, .82, 0, 1)];
      S.D.sfx = [[tSm, 'pop', .25], [tPa, 'whoosh', .3], [tAg, 'riser', .2], [tBr, 'whoosh_soft', .35], [tBr + .2, 'pop', .2], [tWa, 'tension', .25], [tPe, 'tick', .25], [tHu, 'alarm', .15], [tHu + .1, 'hit', .25], [tTh, 'pop', .25], [wStart, 'footsteps', .1], [placed - .4, 'paper', .25], [placed, 'chime', .2]]; } },
];
// no ghosting: a shot's screen-space cards stop at its own end, so the cross-fade never shows the previous shot's cards
for (const D of window.SHOTS) { const _i = D.init; D.init = S => { _i(S); const d = S.end - S.start; S.D.over = S.D.over.map(f => (c, lt, u, s2) => { if (lt <= d) f(c, lt, u, s2); }); }; }
