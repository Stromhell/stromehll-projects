// LT (Linus Tech Tips story) A-set background plates: hangar, jet_cabin, workshop, spare_room. Paint (one or two at a time):
//   node shared/p2/paint.js linus-tech-tips/production/plates_a.js linus-tech-tips/production/plates hangar
// Plates are 2560x1440. Helper header copied from prime/production/plates.js.
(function () {
const gl = (c, x, y, rad, col, a, comp = 'screen') => { c.save(); c.globalCompositeOperation = comp; const g = c.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(.4, `rgba(${col},${a * .4})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x - rad, y - rad, rad * 2, rad * 2); c.restore(); };
const vg = (c, x, y, w, h, stops) => { const g = c.createLinearGradient(0, y, 0, y + h); stops.forEach(([t, col]) => g.addColorStop(t, col)); c.fillStyle = g; c.fillRect(x, y, w, h); };
const hg = (c, x, y, w, h, stops) => { const g = c.createLinearGradient(x, 0, x + w, 0); stops.forEach(([t, col]) => g.addColorStop(t, col)); c.fillStyle = g; c.fillRect(x, y, w, h); };
const rr = (c, x, y, w, h, rad) => { c.beginPath(); c.roundRect(x, y, w, h, rad); };
const poly = (c, pts) => { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) c.lineTo(p[0], p[1]); c.closePath(); };
// soft downward light cone from (x,y)
const cone = (c, x, y, w0, w1, len, col, a) => { c.save(); c.globalCompositeOperation = 'screen'; const g = c.createLinearGradient(0, y, 0, y + len); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; poly(c, [[x - w0 / 2, y], [x + w0 / 2, y], [x + w1 / 2, y + len], [x - w1 / 2, y + len]]); c.fill(); c.restore(); };
// mirror the band just above y0 into the floor below it, blurred and fading out
const reflect = (c, y0, h, a, blur = 4) => { const W = c.canvas.width, t = document.createElement('canvas'); t.width = W; t.height = h; const tc = t.getContext('2d'); tc.filter = `blur(${blur}px)`; tc.translate(0, h); tc.scale(1, -1); tc.drawImage(c.canvas, 0, y0 - h, W, h, 0, 0, W, h); tc.setTransform(1, 0, 0, 1, 0, 0); tc.filter = 'none';
  tc.globalCompositeOperation = 'destination-in'; const g = tc.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); tc.fillStyle = g; tc.fillRect(0, 0, W, h); c.save(); c.globalAlpha = a; c.drawImage(t, 0, y0); c.restore(); };
const shadow = (c, x, y, rx, ry, a = .45) => { c.save(); c.translate(x, y); c.scale(1, ry / rx); const g = c.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, `rgba(10,6,4,${a})`); g.addColorStop(1, 'rgba(10,6,4,0)'); c.fillStyle = g; c.fillRect(-rx, -rx, rx * 2, rx * 2); c.restore(); };
// abstract CJK-looking glyph made of strokes (not real characters)
const glyph = (c, r, x, y, s, col, lw) => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'square'; c.beginPath(); const n = r.int(4, 6);
  for (let i = 0; i < n; i++) { const k = r(); if (k < .45) { const yy = y + s * (.1 + r() * .8), x0 = x + s * r() * .3; c.moveTo(x0, yy); c.lineTo(x0 + s * (.4 + r() * .5), yy); } else if (k < .85) { const xx = x + s * (.1 + r() * .8), y0 = y + s * r() * .3; c.moveTo(xx, y0); c.lineTo(xx, y0 + s * (.4 + r() * .6)); } else { const xx = x + s * r() * .5; c.moveTo(xx, y + s * .2); c.lineTo(xx + s * .4, y + s * .9); } } c.stroke(); };
const neon = (c, r, x, y, s, n, col, vert = true) => { const w = vert ? s * 1.35 : s * 1.3 * n + s * .2, h = vert ? s * 1.3 * n + s * .2 : s * 1.35; gl(c, x + w / 2, y + h / 2, Math.max(w, h) * .9, col, .32);
  c.fillStyle = 'rgba(12,8,16,.88)'; c.fillRect(x, y, w, h); c.strokeStyle = `rgba(${col},.85)`; c.lineWidth = Math.max(2, s * .06); c.strokeRect(x + 3, y + 3, w - 6, h - 6);
  const seed = r.int(1, 1e6); for (let pass = 0; pass < 2; pass++) { const rg = P2.RNG(seed); for (let i = 0; i < n; i++) { const gx = vert ? x + s * .18 : x + s * .2 + i * s * 1.3, gy = vert ? y + s * .2 + i * s * 1.3 : y + s * .18; glyph(c, rg, gx, gy, s, pass ? 'rgba(255,250,245,.85)' : `rgba(${col},.9)`, pass ? s * .05 : s * .14); } } };
// a night city painted inside a box, layered far to near with lit windows, haze, roof beacons and optional neon
const city = (c, r, x, y, w, h, o = {}) => { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  vg(c, x, y, w, h, o.sky || [[0, '#070b1e'], [.55, '#1b2048'], [1, '#4a2c52']]);
  for (let i = 0; i < (o.stars ?? 140); i++) { c.fillStyle = `rgba(255,255,255,${r.range(.15, .6)})`; c.fillRect(x + r() * w, y + r() * h * .45, 2, 2); }
  if (o.moon) { gl(c, o.moon[0], o.moon[1], 160, '220,225,255', .35); c.fillStyle = '#eef0fa'; c.beginPath(); c.arc(o.moon[0], o.moon[1], 34, 0, 7); c.fill(); }
  const base = y + h, layers = o.layers || [{ h: [.18, .42], col: '#1c2040', win: '255,200,150', p: .22, ws: 4 }, { h: [.22, .58], col: '#151732', win: '255,212,150', p: .32, ws: 6 }, { h: [.12, .38], col: '#0d0e20', win: '255,222,165', p: .42, ws: 8 }];
  layers.forEach((L, li) => { if (o.landmark && li === (o.landmarkLayer ?? 1)) o.landmark(c, r, base);
    let bx = x - 40; while (bx < x + w) { const bw = r.range(60, 170) * (1 + li * .35), bh = h * r.range(L.h[0], L.h[1]), top = base - bh;
      c.fillStyle = L.col; c.fillRect(bx, top, bw, bh); c.fillStyle = 'rgba(130,150,210,.09)'; c.fillRect(bx, top, 3, bh); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(bx + bw - 6, top, 6, bh);
      if (r() < .3) { c.fillStyle = L.col; c.fillRect(bx + bw * .3, top - 30, bw * .4, 30); }
      const ws = L.ws, wc = L.win.split(',').map(Number); for (let wy = top + ws * 2; wy < base - ws; wy += ws * 2.3) for (let wx = bx + ws; wx < bx + bw - ws * 1.5; wx += ws * 1.9) if (r() < L.p) { const k = r.range(.4, .95), cool = r() < (o.cool ?? .15); c.fillStyle = cool ? `rgba(180,215,255,${k})` : `rgba(${wc[0]},${wc[1]},${wc[2]},${k})`; c.fillRect(wx, wy, ws, ws * 1.15); }
      if (r() < .22) { c.fillStyle = '#ff4a38'; c.fillRect(bx + bw / 2 - 3, top - 6, 6, 6); gl(c, bx + bw / 2, top - 3, 20, '255,70,50', .55); }
      if (o.neon && li === layers.length - 1 && r() < o.neon) { const s = r.range(20, 34); neon(c, r, bx + r.range(6, Math.max(8, bw - s * 1.5)), top + r.range(10, Math.max(12, bh * .45)), s, r.int(3, 5), r.pick(['255,70,160', '60,230,255', '255,150,40', '120,255,140', '255,60,60'])); }
      bx += bw + r.range(-12, 18); }
    vg(c, x, base - h * .45, w, h * .45, [[0, 'rgba(0,0,0,0)'], [1, o.haze || 'rgba(130,70,120,.28)']]); });
  if (o.fg) o.fg(c, r, base); c.restore(); };
const bottle = (c, r, x, base, s, col) => { const h = r.range(70, 118) * s, w = r.range(22, 36) * s, neck = h * r.range(.28, .42), sq = r() < .5;
  c.fillStyle = `rgba(${col},.88)`; rr(c, x - w / 2, base - h + neck, w, h - neck, sq ? 3 : w * .35); c.fill(); c.fillRect(x - w * .17, base - h, w * .34, neck + 6);
  c.fillStyle = r() < .5 ? '#2a1a10' : '#c9a24a'; c.fillRect(x - w * .2, base - h - 6, w * .4, 10); c.fillStyle = r.pick(['#efe6d0', '#1a1a1a', '#c9b080', '#7a2a20']); c.fillRect(x - w * .4, base - h * .45, w * .8, h * .22);
  c.fillStyle = 'rgba(255,245,220,.45)'; c.fillRect(x - w * .32, base - h + neck + 6, w * .12, h - neck - 14); };
const tumbler = (c, x, base, s, fill = '255,160,60') => { c.fillStyle = 'rgba(220,230,240,.25)'; c.fillRect(x - 18 * s, base - 40 * s, 36 * s, 40 * s); c.fillStyle = `rgba(${fill},.75)`; c.fillRect(x - 16 * s, base - 20 * s, 32 * s, 18 * s); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(x - 15 * s, base - 38 * s, 4 * s, 34 * s); };
// tufted leather armchair seen from the front
const armchair = (c, x, fy, s, col, lite = '255,190,120') => { shadow(c, x, fy, 170 * s, 26 * s, .55); const dk = P2.rgb(P2.shade(col, -.4)), lt = P2.rgb(P2.shade(col, .2));
  c.fillStyle = dk; c.fillRect(x - 110 * s, fy - 22 * s, 12 * s, 22 * s); c.fillRect(x + 98 * s, fy - 22 * s, 12 * s, 22 * s);
  let g = c.createLinearGradient(0, fy - 290 * s, 0, fy - 120 * s); g.addColorStop(0, lt); g.addColorStop(1, dk); c.fillStyle = g; rr(c, x - 115 * s, fy - 290 * s, 230 * s, 190 * s, 36 * s); c.fill();
  c.fillStyle = 'rgba(0,0,0,.35)'; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { c.beginPath(); c.arc(x + (i - 1) * 60 * s + (j ? 30 * s : 0), fy - 250 * s + j * 50 * s, 5 * s, 0, 7); c.fill(); }
  g = c.createLinearGradient(0, fy - 140 * s, 0, fy - 20 * s); g.addColorStop(0, lt); g.addColorStop(1, dk); c.fillStyle = g; rr(c, x - 125 * s, fy - 135 * s, 250 * s, 115 * s, 24 * s); c.fill();
  for (const sx of [-1, 1]) { g = c.createLinearGradient(x + sx * 140 * s, 0, x + sx * 90 * s, 0); g.addColorStop(0, dk); g.addColorStop(1, lt); c.fillStyle = g; rr(c, x + sx * 115 * s - 32 * s, fy - 190 * s, 64 * s, 170 * s, 26 * s); c.fill(); }
  c.fillStyle = `rgba(${lite},.22)`; rr(c, x - 100 * s, fy - 284 * s, 140 * s, 18 * s, 9 * s); c.fill(); };
const sofa = (c, x, fy, w, s, col, o = {}) => { shadow(c, x + w / 2, fy, w * .62, 30 * s, .55); const dk = P2.rgb(P2.shade(col, -.38)), lt = P2.rgb(P2.shade(col, .18)), h = o.h ?? 1;
  c.fillStyle = o.leg || '#1a1410'; c.fillRect(x + 20 * s, fy - 20 * s, 12 * s, 20 * s); c.fillRect(x + w - 32 * s, fy - 20 * s, 12 * s, 20 * s);
  let g = c.createLinearGradient(0, fy - 260 * s * h, 0, fy - 110 * s); g.addColorStop(0, lt); g.addColorStop(1, dk); c.fillStyle = g; rr(c, x + 30 * s, fy - 260 * s * h, w - 60 * s, 170 * s * h, (o.rad ?? 24) * s); c.fill();
  const nc = o.cushions ?? 3, cw = (w - 120 * s) / nc; for (let i = 0; i < nc; i++) { g = c.createLinearGradient(0, fy - 240 * s * h, 0, fy - 120 * s); g.addColorStop(0, P2.rgb(P2.shade(col, .26))); g.addColorStop(1, P2.rgb(P2.shade(col, -.15))); c.fillStyle = g; rr(c, x + 60 * s + i * cw + 6, fy - 240 * s * h, cw - 12, 120 * s * h, 18 * s); c.fill(); }
  g = c.createLinearGradient(0, fy - 130 * s, 0, fy - 20 * s); g.addColorStop(0, lt); g.addColorStop(1, dk); c.fillStyle = g; rr(c, x + 20 * s, fy - 130 * s, w - 40 * s, 110 * s, 18 * s); c.fill();
  c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 3; for (let i = 1; i < nc; i++) { c.beginPath(); c.moveTo(x + 60 * s + i * cw, fy - 125 * s); c.lineTo(x + 60 * s + i * cw, fy - 80 * s); c.stroke(); }
  for (const sx of [0, 1]) { const ax = sx ? x + w - 70 * s : x; g = c.createLinearGradient(ax, 0, ax + 70 * s, 0); g.addColorStop(sx ? 1 : 0, dk); g.addColorStop(sx ? 0 : 1, lt); c.fillStyle = g; rr(c, ax, fy - 190 * s, 70 * s, 170 * s, 22 * s); c.fill(); }
  if (o.pillow) { c.fillStyle = o.pillow; rr(c, x + 80 * s, fy - 210 * s, 110 * s, 95 * s, 20 * s); c.fill(); rr(c, x + w - 190 * s, fy - 210 * s, 110 * s, 95 * s, 20 * s); c.fill(); } };
const pendant = (c, x, y0, y1, col = '255,180,90', s = 1) => { c.strokeStyle = '#111'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y1); c.stroke();
  cone(c, x, y1 + 40 * s, 80 * s, 640 * s, 900 * s, col, .1); gl(c, x, y1 + 40 * s, 360 * s, col, .4);
  const g = c.createLinearGradient(x - 50 * s, 0, x + 50 * s, 0); g.addColorStop(0, '#5a3a1a'); g.addColorStop(.5, '#c88a3a'); g.addColorStop(1, '#4a2a10'); c.fillStyle = g; poly(c, [[x - 18 * s, y1], [x + 18 * s, y1], [x + 52 * s, y1 + 44 * s], [x - 52 * s, y1 + 44 * s]]); c.fill();
  c.fillStyle = '#fff2c8'; c.beginPath(); c.ellipse(x, y1 + 44 * s, 46 * s, 8 * s, 0, 0, 7); c.fill(); gl(c, x, y1 + 50 * s, 90 * s, '255,230,170', .8); };
const lampPost = (c, x, base, h, col = '255,215,150', s = 1) => { c.fillStyle = '#16161a'; c.fillRect(x - 6 * s, base - h, 12 * s, h); c.fillRect(x - 16 * s, base - 30 * s, 32 * s, 30 * s); c.fillRect(x - 22 * s, base - h - 8 * s, 44 * s, 10 * s);
  c.fillStyle = `rgb(${col})`; poly(c, [[x - 18 * s, base - h - 8 * s], [x + 18 * s, base - h - 8 * s], [x + 12 * s, base - h - 56 * s], [x - 12 * s, base - h - 56 * s]]); c.fill(); c.fillStyle = '#16161a'; c.fillRect(x - 16 * s, base - h - 64 * s, 32 * s, 8 * s); gl(c, x, base - h - 32 * s, 260 * s, col, .45); gl(c, x, base, 200 * s, col, .14); };
const palm = (c, r, x, base, h, lean, lit = '255,190,120') => { const tx = x + lean, ty = base - h; c.lineCap = 'round';
  for (let i = 0; i <= 60; i++) { const t = i / 60, px = x + lean * t * t, py = base - h * t, w = 34 - 16 * t; c.strokeStyle = i % 3 ? '#3a2c22' : '#22180f'; c.lineWidth = h / 60 + 3; c.beginPath(); c.moveTo(px - w / 2, py); c.lineTo(px + w / 2, py); c.stroke(); }
  c.fillStyle = `rgba(${lit},.12)`; c.beginPath(); c.moveTo(x - 17, base); c.quadraticCurveTo(x + lean * .25 - 10, base - h * .5, tx - 9, ty); c.lineTo(tx - 3, ty); c.quadraticCurveTo(x + lean * .25, base - h * .5, x - 6, base); c.fill();
  for (let f = 0; f < 11; f++) { const a = -Math.PI / 2 + (f / 10 - .5) * Math.PI * 1.9 + r.gauss() * .1, L = r.range(220, 300) * h / 900; const pts = []; for (let k = 0; k <= 20; k++) { const t = k / 20; pts.push([tx + Math.cos(a) * L * t, ty + Math.sin(a) * L * t + t * t * L * .7]); }
    for (let k = 1; k < 20; k++) { const [px, py] = pts[k], [qx, qy] = pts[k - 1], ang = Math.atan2(py - qy, px - qx), ll = (1 - k / 22) * L * .28; for (const sd of [-1, 1]) { c.strokeStyle = (k + f) % 4 ? '#1a3322' : '#24442c'; c.lineWidth = 5; c.beginPath(); c.moveTo(px, py); c.lineTo(px + Math.cos(ang + sd * 1.1) * ll, py + Math.sin(ang + sd * 1.1) * ll + ll * .5); c.stroke(); } }
    c.strokeStyle = '#2a3a22'; c.lineWidth = 5; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); }
  gl(c, tx, ty + 60, 200, lit, .12); };
const bareTree = (c, r, x, y, ang, len, w, d, col) => { if (d === 0 || len < 6) return; const ex = x + Math.cos(ang) * len, ey = y + Math.sin(ang) * len; c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(ang + .2) * len * .5, y + Math.sin(ang + .2) * len * .5, ex, ey); c.stroke();
  const n = d > 5 ? 2 : r.int(2, 3); for (let i = 0; i < n; i++) bareTree(c, r, ex, ey, ang + r.range(-.6, .6), len * r.range(.62, .8), w * .66, d - 1, col); };
// a flag drawn flat into a temp canvas then laid down in waving slices
const flagCanvas = (us, w, h) => { const t = document.createElement('canvas'); t.width = w; t.height = h; const tc = t.getContext('2d');
  if (us) { for (let i = 0; i < 13; i++) { tc.fillStyle = i % 2 ? '#f2eee6' : '#b4222c'; tc.fillRect(0, i * h / 13, w, h / 13 + 1); } tc.fillStyle = '#23305e'; tc.fillRect(0, 0, w * .42, h * 7 / 13); tc.fillStyle = '#f4f2ea'; for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) { tc.beginPath(); tc.arc(w * .42 * (i + .5 + (j % 2) * .25) / 6.3, h * 7 / 13 * (j + .5) / 5, Math.max(1.5, h * .018), 0, 7); tc.fill(); } }
  else { tc.fillStyle = '#1e2d5a'; tc.fillRect(0, 0, w, h); tc.strokeStyle = '#c9a24a'; tc.lineWidth = Math.max(2, w * .03); tc.strokeRect(w * .04, h * .04, w * .92, h * .92); } return t; };
const wavingFlag = (c, us, x, y, w, h, amp, ph = 0) => { const t = flagCanvas(us, w, h); for (let sx = 0; sx < w; sx += 3) { const k = sx / w, dy = Math.sin(k * 7 + ph) * amp * k; c.drawImage(t, sx, 0, 3, h, x + sx, y + dy, 3, h); const sh = Math.cos(k * 7 + ph) * .3 * k; c.fillStyle = sh > 0 ? `rgba(255,255,255,${sh * .5})` : `rgba(0,0,0,${-sh})`; c.fillRect(x + sx, y + dy, 3, h); } };
const hangFlag = (c, us, x, top, w, h) => { c.fillStyle = '#2a1e12'; c.fillRect(x - 6, top - 40, 12, h + 520); c.fillStyle = '#d8b050'; c.beginPath(); c.moveTo(x, top - 90); c.lineTo(x - 16, top - 40); c.lineTo(x + 16, top - 40); c.fill(); c.beginPath(); c.arc(x, top - 40, 14, 0, 7); c.fill();
  const t = flagCanvas(us, 300, 158); c.save(); c.beginPath(); c.moveTo(x + 6, top); c.lineTo(x + 6 + w, top + 20); c.quadraticCurveTo(x + w * .9, top + h * .6, x + w * .55, top + h); c.lineTo(x + 6, top + h * .92); c.closePath(); c.clip(); c.drawImage(t, x + 6, top, w, h * .8);
  c.drawImage(t, 0, 60, 300, 98, x + 6, top + h * .8, w, h * .25); for (let i = 0; i < 6; i++) { const fx = x + 6 + i * w / 6; c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(fx, top, w / 14, h); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(fx + w / 12, top, w / 22, h); } c.restore();
  c.strokeStyle = '#d8b050'; c.lineWidth = 8; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(x + 6, top + h * .92); c.lineTo(x + w * .55, top + h); c.stroke(); c.setLineDash([]); };
const done = (c, r, W, H, P, o = {}) => { ENV.impasto(c, r, W, H, { n: o.n ?? 70000, edge: 22 }); P.finish(c, r, W, H, { oil: 0, canvas: 5, grain: 7, vig: o.vig ?? .42 }); };
const planks = (c, r, y0, y1, col, rows = 12) => { const W = c.canvas.width; vg(c, 0, y0, W, y1 - y0, [[0, P2.rgb(P2.shade(col, -.15))], [1, P2.rgb(P2.shade(col, .05))]]);
  P2.fillStrokes(c, r, [0, y0, W, y1 - y0], () => true, { n: 6000, len: [60, 200], w: [4, 10], ang: 0, angJ: .02, al: .22, colFn: () => P2.shade(P2.jitter(col, r, 14), r.range(-.15, .12)) });
  c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2; let y = y0; for (let i = 0; i < rows; i++) { const hh = (y1 - y0) * (Math.pow((i + 1) / rows, 1.6) - Math.pow(i / rows, 1.6)); y += hh; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); let x = r() * 300; while (x < W) { c.beginPath(); c.moveTo(x, y - hh); c.lineTo(x, y); c.stroke(); x += r.range(300, 600) * (.4 + i / rows); } } };

// ---- prime helpers ----
const txt = (c, s, x, y, size, col, o = {}) => { c.save(); c.font = `${o.w || 800} ${size}px ${o.f || 'Arial, Helvetica, sans-serif'}`; c.textAlign = o.al || 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); c.restore(); };
// rows of crowd heads+shoulders from far (y0, small) to near (y1, big), with optional phone lights
const crowd = (c, r, x0, x1, y0, y1, o = {}) => { const rows = o.rows || 14, s0 = o.s0 || 6, s1 = o.s1 || 14;
  for (let i = 0; i < rows; i++) { const t = i / Math.max(1, rows - 1), y = y0 + (y1 - y0) * t, s = s0 + (s1 - s0) * t;
    for (let x = x0 + r() * s; x < x1; x += s * r.range(1.5, 2.2)) { const k = r.range(0, 1), col = P2.shade(P2.jitter(o.col || '#1a1c2a', r, 10), (o.lit || 0) * k - .05);
      c.fillStyle = P2.rgb(col); const hy = y - r() * s * .5; c.beginPath(); c.arc(x, hy, s * .72, 0, 7); c.fill(); rr(c, x - s, hy + s * .45, s * 2, s * 2, s * .6); c.fill();
      if (o.rim && r() < .6) { c.fillStyle = `rgba(${o.rim},${.25 * k})`; c.beginPath(); c.arc(x, hy - s * .15, s * .6, Math.PI * 1.1, Math.PI * 1.9); c.fill(); }
      if (o.shirt && r() < .35) { c.fillStyle = P2.rgb(P2.jitter(r.pick(o.shirt), r, 12), .55); c.fillRect(x - s * .9, hy + s * .7, s * 1.8, s * 1.2); }
      if (r() < (o.phone || 0)) { c.fillStyle = 'rgba(240,248,255,.95)'; c.fillRect(x + s * .3, hy - s * 1.4, s * .55, s * .8); gl(c, x + s * .55, hy - s, s * 5, '200,225,255', .3); } } } };
const drizzle = (c, r, W, H, n, a = .18) => { c.save(); c.lineCap = 'round'; for (let i = 0; i < n; i++) { const x = r() * W, y = r() * H, L = r.range(18, 60); c.strokeStyle = `rgba(225,230,240,${a * r.range(.4, 1)})`; c.lineWidth = r.range(1, 2.4); c.beginPath(); c.moveTo(x, y); c.lineTo(x - L * .18, y + L); c.stroke(); } c.restore(); };
const bricks = (c, r, x, y, w, h, base, o = {}) => { const bw = o.bw || 52, bh = o.bh || 20; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = o.mortar || '#8a7a6a'; c.fillRect(x, y, w, h);
  for (let j = 0, yy = y; yy < y + h; j++, yy += bh) for (let xx = x - (j % 2 ? bw / 2 : 0); xx < x + w; xx += bw) { c.fillStyle = P2.rgb(P2.shade(P2.jitter(base, r, 16), r.range(-.12, .08))); c.fillRect(xx + 2, yy + 2, bw - 3, bh - 3); if (r() < .3) { c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(xx + 2 + r() * bw * .6, yy + 2, bw * .3, bh - 3); } }
  c.restore(); };
// floor lines receding to a vanishing point
const persLines = (c, y0, y1, vx, n, col, lw = 2) => { const W = c.canvas.width; c.strokeStyle = col; c.lineWidth = lw; for (let i = -n; i <= n * 2; i++) { const bx = (i / n) * W; c.beginPath(); c.moveTo(vx + (bx - vx) * .02, y0); c.lineTo(bx, y1); c.stroke(); }
  for (let k = 1; k < 14; k++) { const yy = y0 + (y1 - y0) * Math.pow(k / 14, 1.8); c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke(); } };
const sparkle = (c, x, y, s, col, a) => { gl(c, x, y, s * 4, col, a * .5); c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = `rgba(${col},${a})`; poly(c, [[x, y - s * 2], [x + s * .25, y - s * .25], [x + s * 2, y], [x + s * .25, y + s * .25], [x, y + s * 2], [x - s * .25, y + s * .25], [x - s * 2, y], [x - s * .25, y - s * .25]]); c.fill(); c.restore(); };
const micArm = (c, bx, by, ex, ey, mx, my, dir) => { c.lineCap = 'round'; c.strokeStyle = '#121418'; c.lineWidth = 16; c.beginPath(); c.moveTo(bx, by); c.lineTo(ex, ey); c.lineTo(mx - dir * 30, my - 40); c.stroke(); c.strokeStyle = 'rgba(160,180,200,.35)'; c.lineWidth = 4; c.beginPath(); c.moveTo(bx - 5, by); c.lineTo(ex - 5, ey); c.lineTo(mx - dir * 30, my - 44); c.stroke();
  c.fillStyle = '#22252c'; c.beginPath(); c.arc(ex, ey, 14, 0, 7); c.fill(); c.fillRect(bx - 26, by - 10, 52, 22);
  c.save(); c.translate(mx, my); c.rotate(dir * .35); const g = c.createLinearGradient(-36, 0, 36, 0); g.addColorStop(0, '#1a1c22'); g.addColorStop(.45, '#5a606c'); g.addColorStop(1, '#14161a'); c.fillStyle = g; rr(c, -34, -70, 68, 150, 30); c.fill();
  c.strokeStyle = 'rgba(200,210,220,.25)'; c.lineWidth = 2; for (let k = -60; k < 0; k += 8) { c.beginPath(); c.moveTo(-28, k); c.lineTo(28, k); c.stroke(); } c.fillStyle = '#b8bcc4'; c.fillRect(-34, 0, 68, 8); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-20, -62, 7, 120); c.restore(); };
const camTripod = (c, x, fy, s, dir) => { shadow(c, x, fy, 120 * s, 18 * s, .5); c.strokeStyle = '#15161a'; c.lineWidth = 7 * s; c.lineCap = 'round'; const hy = fy - 330 * s; for (const dx of [-90, 0, 90]) { c.beginPath(); c.moveTo(x, hy); c.lineTo(x + dx * s, fy); c.stroke(); }
  c.fillStyle = '#1e2026'; rr(c, x - 90 * s + dir * 30 * s, hy - 120 * s, 180 * s, 110 * s, 12 * s); c.fill(); c.fillStyle = '#2c2f38'; rr(c, x + dir * 110 * s - 40 * s, hy - 100 * s, 80 * s, 74 * s, 10 * s); c.fill();
  c.fillStyle = '#0a0b0e'; c.beginPath(); c.arc(x + dir * 150 * s, hy - 63 * s, 32 * s, 0, 7); c.fill(); c.fillStyle = 'rgba(120,160,220,.5)'; c.beginPath(); c.arc(x + dir * 145 * s, hy - 70 * s, 10 * s, 0, 7); c.fill(); c.fillStyle = '#ff3030'; c.fillRect(x - 70 * s, hy - 110 * s, 8 * s, 8 * s);
  c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(x - 86 * s, hy - 116 * s, 170 * s, 6 * s); };
const fluoro = (c, x, y, w, h = 18) => { gl(c, x + w / 2, y + h, w * .7, '225,240,255', .25); c.fillStyle = '#d0d6dc'; c.fillRect(x - 6, y - 6, w + 12, h + 12); c.fillStyle = '#f4fbff'; c.fillRect(x, y, w, h); };


// ---- LT A-set helpers ----
// orange traffic cone, base centre (x, base), height h
const tcone = (c, x, base, h) => { shadow(c, x + h * .15, base, h * .55, h * .1, .45); const w = h * .42; c.fillStyle = '#2a2420'; c.fillRect(x - w * .75, base - h * .07, w * 1.5, h * .07);
  const g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, '#c84a10'); g.addColorStop(.4, '#ff8a2a'); g.addColorStop(1, '#a83a08'); c.fillStyle = g; poly(c, [[x - w / 2, base - h * .07], [x + w / 2, base - h * .07], [x + w * .08, base - h], [x - w * .08, base - h]]); c.fill();
  c.fillStyle = 'rgba(240,244,246,.92)'; poly(c, [[x - w * .36, base - h * .42], [x + w * .36, base - h * .42], [x + w * .27, base - h * .6], [x - w * .27, base - h * .6]]); c.fill(); };
// vertical-ribbed corrugated cladding in a rect
const corr = (c, x, y, w, h, col, step = 22, a = .22) => { vg(c, x, y, w, h, [[0, P2.rgb(P2.shade(col, .1))], [1, P2.rgb(P2.shade(col, -.18))]]); for (let xx = x; xx < x + w; xx += step) { c.fillStyle = `rgba(0,0,0,${a})`; c.fillRect(xx, y, step * .28, h); c.fillStyle = `rgba(255,255,255,${a * .6})`; c.fillRect(xx + step * .32, y, step * .12, h); } };
// rolling tool chest (red), base centre x, base y, scale s
const toolChest = (c, r, x, base, s, col = '#b8262a') => { const w = 190 * s, h = 250 * s; shadow(c, x, base, w * .7, 16 * s, .5); const lt = P2.rgb(P2.shade(col, .25)), dk = P2.rgb(P2.shade(col, -.35));
  let g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, dk); g.addColorStop(.35, lt); g.addColorStop(1, dk); c.fillStyle = g; rr(c, x - w / 2, base - h, w, h - 22 * s, 6 * s); c.fill();
  for (let k = 0; k < 7; k++) { const yy = base - h + 14 * s + k * 30 * s; c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x - w / 2 + 6 * s, yy + 24 * s, w - 12 * s, 3 * s); c.fillStyle = '#c8ccd0'; c.fillRect(x - w * .32, yy + 8 * s, w * .64, 5 * s); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(x - w * .32, yy + 8 * s, w * .64, 1.5 * s); }
  c.fillStyle = '#222'; for (const dx of [-.38, .38]) { c.beginPath(); c.arc(x + dx * w, base - 10 * s, 10 * s, 0, 7); c.fill(); }
  c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(x - w / 2 + 4 * s, base - h + 2 * s, w - 8 * s, 4 * s); };
// a cardboard box with tape, (x, base) bottom-left
const cbox = (c, r, x, base, w, h, o = {}) => { const col = P2.jitter(o.col || '#b08a58', r, 10); shadow(c, x + w / 2, base, w * .6, 10, .35);
  c.fillStyle = P2.rgb(P2.shade(col, -.05)); c.fillRect(x, base - h, w, h); c.fillStyle = P2.rgb(P2.shade(col, -.28)); poly(c, [[x + w, base - h], [x + w + w * .16, base - h - w * .1], [x + w + w * .16, base - w * .1], [x + w, base]]); c.fill();
  c.fillStyle = P2.rgb(P2.shade(col, .2)); poly(c, [[x, base - h], [x + w, base - h], [x + w + w * .16, base - h - w * .1], [x + w * .16, base - h - w * .1]]); c.fill();
  c.fillStyle = 'rgba(210,190,150,.6)'; c.fillRect(x + w * .44, base - h, w * .12, h * .35); c.fillStyle = 'rgba(0,0,0,.1)'; c.fillRect(x, base - h * .5, w, 2);
  if (o.mark) { c.strokeStyle = 'rgba(30,24,20,.55)'; c.lineWidth = 3; c.strokeRect(x + w * .12, base - h * .7, w * .25, h * .25); c.beginPath(); c.moveTo(x + w * .55, base - h * .6); c.lineTo(x + w * .85, base - h * .6); c.moveTo(x + w * .55, base - h * .5); c.lineTo(x + w * .78, base - h * .5); c.stroke(); } };
// mug: base centre, scale, body colour or array of band colours
const mug = (c, x, base, s, col) => { const w = 44 * s, h = 52 * s; shadow(c, x, base, w * .7, 6 * s, .4); c.strokeStyle = Array.isArray(col) ? col[0] : col; c.lineWidth = 7 * s; c.beginPath(); c.arc(x + w / 2, base - h * .55, 13 * s, -1.3, 1.3); c.stroke();
  if (Array.isArray(col)) col.forEach((cc, i) => { c.fillStyle = cc; c.fillRect(x - w / 2, base - h + i * h / col.length, w, h / col.length + 1); }); else { c.fillStyle = col; c.fillRect(x - w / 2, base - h, w, h); }
  c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(x + w * .2, base - h, w * .3, h); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x - w * .38, base - h + 4 * s, 5 * s, h - 8 * s); c.fillStyle = 'rgba(0,0,0,.45)'; c.beginPath(); c.ellipse(x, base - h, w / 2, 5 * s, 0, 0, 7); c.fill(); };

window.PLATES = Object.assign(window.PLATES || {}, {
  // hangar: bright private-aviation hangar, doors open onto a sunny airfield. Floor y 1250 (back threshold y 880). Door opening (outside view) x 470-2090 y 200-880.
  // Jet keep-clear band x 300-2300 y 500-1250 (no tall props there). Windsock x 1985 y 600-660. Tow tug x 0-300 y 900-1190; tool chests left wall x 30-260.
  hangar: (c, r, W, H, P) => { const VX = 1280, VY = 640, bx0 = 260, bx1 = 2300, by0 = 120, by1 = 880, dx0 = 470, dx1 = 2090, dy0 = 200;
    const lw = x => [by0 + (x - bx0) * (by0 - VY) / (bx0 - VX), by1 + (x - bx0) * (by1 - VY) / (bx0 - VX)]; // left wall top/bottom y at x
    const rw = x => [by0 + (x - bx1) * (by0 - VY) / (bx1 - VX), by1 + (x - bx1) * (by1 - VY) / (bx1 - VX)];
    vg(c, 0, 0, W, H, [[0, '#4a525a'], [1, '#30363c']]);
    // ---- outside view through the door ----
    c.save(); c.beginPath(); c.rect(dx0 - 40, dy0, dx1 - dx0 + 80, by1 - dy0); c.clip(); const hz = 690;
    vg(c, 0, dy0, W, hz - dy0, [[0, '#3b7fd2'], [.55, '#86bce8'], [1, '#e2eef4']]);
    gl(c, 1760, 300, 700, '255,250,225', .45); gl(c, 1760, 300, 150, '255,255,245', .7);
    ENV.clouds(c, r, W, 250, 470, 10, '#ffffff', '#e4edf6', '#a9bed6'); ENV.clouds(c, r, W, 520, 620, 8, '#f6f8fb', '#dfe8f0', '#b8c8d8', { scale: .5 });
    c.save(); c.globalCompositeOperation = 'screen'; vg(c, 0, 560, W, 140, [[0, 'rgba(230,240,250,0)'], [1, 'rgba(230,240,250,.55)']]); c.restore();
    const ridgeL = (y0, amp, f, col, ph) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, hz + 40); for (let x = 0; x <= W; x += 16) c.lineTo(x, y0 - amp * (.55 + .3 * Math.sin(x * f + ph) + .15 * Math.sin(x * f * 3.7 + ph * 2))); c.lineTo(W, hz + 40); c.fill(); };
    ridgeL(hz - 18, 80, .0031, '#9ab4cc', 1.3); ridgeL(hz - 6, 50, .0052, '#7e9cb0', 4.1); ridgeL(hz + 2, 26, .011, '#6a8a6c', .7);
    for (let x = 0; x < W; x += r.range(6, 14)) { const h = r.range(8, 22); c.fillStyle = P2.rgb(P2.jitter('#4c6a48', r, 10)); c.beginPath(); c.ellipse(x, hz + 4 - h * .4, r.range(6, 12), h * .6, 0, 0, 7); c.fill(); }
    vg(c, 0, hz + 4, W, 90, [[0, '#8eaa66'], [1, '#a4b874']]); P2.fillStrokes(c, r, [0, hz + 4, W, 90], () => true, { n: 2500, len: [10, 30], w: [2, 4], ang: 0, angJ: .1, al: .3, colFn: () => P2.jitter(r() < .5 ? '#7e9c58' : '#b4c484', r, 10) });
    // runway + taxiway
    c.fillStyle = '#6f7476'; poly(c, [[0, hz + 18], [W, hz + 14], [W, hz + 40], [0, hz + 46]]); c.fill(); c.fillStyle = 'rgba(255,255,255,.85)'; for (let x = 20; x < W; x += 110) c.fillRect(x, hz + 28, 48, 3); c.fillRect(0, hz + 19, W, 2); c.fillRect(0, hz + 42, W, 2);
    for (let x = 30; x < W; x += 90) { c.fillStyle = r() < .5 ? '#fff6d8' : '#ffffff'; c.fillRect(x, hz + 14, 4, 3); c.fillRect(x + 20, hz + 46, 4, 3); }
    c.fillStyle = '#7c8082'; poly(c, [[0, hz + 62], [W, hz + 58], [W, hz + 74], [0, hz + 80]]); c.fill(); c.fillStyle = '#e8c020'; c.fillRect(0, hz + 69, W, 2);
    // distant buildings: tower + small hangar
    c.fillStyle = '#c4ccd2'; c.fillRect(620, hz - 46, 190, 50); c.fillStyle = '#9aa4ac'; poly(c, [[610, hz - 46], [820, hz - 46], [715, hz - 72]]); c.fill(); c.fillStyle = '#6a747c'; c.fillRect(650, hz - 30, 120, 34);
    c.fillStyle = '#d4d8da'; c.fillRect(1530, hz - 96, 22, 98); c.fillStyle = '#2c4a5a'; rr(c, 1514, hz - 124, 54, 30, 4); c.fill(); c.fillStyle = 'rgba(170,220,240,.7)'; c.fillRect(1518, hz - 118, 46, 10); c.fillStyle = '#e8e8e8'; c.fillRect(1510, hz - 128, 62, 6); c.fillStyle = '#d03030'; c.fillRect(1539, hz - 140, 4, 12);
    // apron
    vg(c, 0, hz + 80, W, by1 - hz - 80, [[0, '#9aa0a2'], [1, '#7a8084']]); P2.fillStrokes(c, r, [0, hz + 80, W, by1 - hz - 80], () => true, { n: 3000, len: [20, 70], w: [3, 7], ang: 0, angJ: .05, al: .16, colFn: () => P2.jitter('#8a9092', r, 12) });
    c.strokeStyle = 'rgba(60,64,68,.4)'; c.lineWidth = 2; for (let k = 0; k < 5; k++) { const yy = hz + 92 + k * k * 4.5; c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke(); }
    c.strokeStyle = '#e8c020'; c.lineWidth = 6; c.beginPath(); c.moveTo(1280, by1); c.bezierCurveTo(1290, 820, 1500, 790, 2200, hz + 84); c.stroke(); c.lineWidth = 3; c.beginPath(); c.moveTo(1280, hz + 82); c.lineTo(1280, hz + 110); c.stroke();
    // fuel truck parked on the apron (far)
    { const tx = 560, tb = 800; shadow(c, tx + 160, tb, 200, 10, .45); c.fillStyle = '#e8eaec'; rr(c, tx + 70, tb - 92, 250, 70, 30); c.fill(); vg(c, tx + 70, tb - 92, 250, 70, [[0, 'rgba(255,255,255,.4)'], [.5, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.25)']]);
      c.fillStyle = '#c83a2a'; c.fillRect(tx + 70, tb - 50, 250, 9); c.fillStyle = '#d8dcde'; rr(c, tx, tb - 96, 76, 74, 8); c.fill(); c.fillStyle = '#2c4250'; c.fillRect(tx + 8, tb - 88, 40, 30); c.fillStyle = 'rgba(200,235,255,.6)'; c.fillRect(tx + 10, tb - 86, 12, 26);
      c.fillStyle = '#3a3e42'; c.fillRect(tx, tb - 28, 324, 10); c.fillStyle = '#1a1c1e'; for (const wx of [30, 210, 270]) { c.beginPath(); c.arc(tx + wx, tb - 14, 15, 0, 7); c.fill(); c.fillStyle = '#7a7e82'; c.beginPath(); c.arc(tx + wx, tb - 14, 6, 0, 7); c.fill(); c.fillStyle = '#1a1c1e'; }
      c.strokeStyle = '#2a2c2e'; c.lineWidth = 4; c.beginPath(); c.moveTo(tx + 300, tb - 40); c.quadraticCurveTo(tx + 360, tb - 10, tx + 400, tb - 6); c.stroke(); c.fillStyle = '#f0c020'; c.fillRect(tx + 250, tb - 104, 30, 12); }
    // windsock on its mast
    { const px = 1985; c.fillStyle = '#d8dcdc'; c.fillRect(px - 3, 600, 6, hz + 30 - 600); c.fillStyle = '#9aa0a4'; c.fillRect(px - 12, hz + 24, 24, 8);
      for (let k = 0; k < 5; k++) { const x0 = px + 4 + k * 26, sag = k * k * 1.6, hh = 30 - k * 3.5; c.fillStyle = k % 2 ? '#f4f4f0' : '#ff6a1a'; poly(c, [[x0, 604 + sag * .6 + (30 - hh * 1.1) / 2], [x0 + 27, 604 + (k + 1) * (k + 1) * 1.6 * .6 + (30 - (hh - 3.5) * 1.1) / 2], [x0 + 27, 604 + (k + 1) * (k + 1) * 1.6 * .6 + (30 + (hh - 3.5) * 1.1) / 2], [x0, 604 + sag * .6 + (30 + hh * 1.1) / 2]]); c.fill(); }
      c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(px + 4, 618, 130, 5); }
    // heat haze and light
    c.save(); c.globalCompositeOperation = 'screen'; vg(c, 0, hz - 40, W, 140, [[0, 'rgba(255,250,235,0)'], [.5, 'rgba(255,250,235,.22)'], [1, 'rgba(255,250,235,0)']]); c.restore();
    c.restore();
    // ---- back wall around the door ----
    c.save(); poly(c, [[bx0, by0], [bx1, by0], [bx1, by1], [dx1, by1], [dx1, dy0], [dx0, dy0], [dx0, by1], [bx0, by1]]); c.clip(); corr(c, bx0, by0, bx1 - bx0, by1 - by0, '#aab4bc', 18, .16); c.restore();
    // header girder with hazard stripe and door track
    vg(c, bx0, dy0 - 66, bx1 - bx0, 66, [[0, '#5a646c'], [.2, '#c8d0d6'], [1, '#6a747c']]); c.fillStyle = '#2a3036'; c.fillRect(bx0, dy0 - 14, bx1 - bx0, 14);
    c.save(); c.beginPath(); c.rect(dx0, dy0 - 10, dx1 - dx0, 22); c.clip(); c.fillStyle = '#e8c020'; c.fillRect(dx0, dy0 - 10, dx1 - dx0, 22); c.fillStyle = '#1a1a1a'; for (let x = dx0 - 40; x < dx1 + 40; x += 44) poly(c, [[x, dy0 + 12], [x + 22, dy0 + 12], [x + 44, dy0 - 10], [x + 22, dy0 - 10]]), c.fill(); c.restore();
    for (let x = bx0 + 30; x < bx1; x += 64) { c.fillStyle = '#3a4248'; c.beginPath(); c.arc(x, dy0 - 40, 4, 0, 7); c.fill(); }
    // stacked door leaves at each side of the opening
    const leaf = (x, w, shade) => { corr(c, x, dy0 + 2, w, by1 - dy0 - 2, shade, 16, .2); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x + w - 6, dy0, 6, by1 - dy0); c.fillStyle = 'rgba(190,220,240,.55)'; c.fillRect(x + 12, dy0 + 60, w - 24, 26); c.fillStyle = '#2a3036'; c.fillRect(x, by1 - 18, w, 18); c.fillStyle = '#3a4046'; c.fillRect(x + w * .4, dy0 + 300, 10, 120); };
    leaf(dx0 - 120, 64, '#b4bec6'); leaf(dx0 - 70, 64, '#a8b2ba'); leaf(dx0 - 20, 62, '#9ca6ae');
    leaf(dx1 - 42, 62, '#9ca6ae'); leaf(dx1 + 12, 64, '#a8b2ba'); leaf(dx1 + 62, 64, '#b4bec6');
    c.fillStyle = '#20262a'; c.fillRect(bx0, by1 - 4, bx1 - bx0, 8);
    // ---- side walls ----
    for (const side of [0, 1]) { const x0 = side ? bx1 : 0, x1 = side ? W : bx0, f = side ? rw : lw;
      const pts = side ? [[bx1, by0], [W, f(W)[0]], [W, f(W)[1]], [bx1, by1]] : [[0, f(0)[0]], [bx0, by0], [bx0, by1], [0, f(0)[1]]];
      c.save(); poly(c, pts); c.clip(); hg(c, x0, 0, x1 - x0, H, side ? [[0, '#8e98a0'], [1, '#6a747c']] : [[0, '#6a747c'], [1, '#8e98a0']]);
      for (let k = 0; k < 26; k++) { const t = k / 26, xx = side ? bx1 + (W - bx1) * Math.pow(t, 1.3) : bx0 - bx0 * Math.pow(t, 1.3), [ty, by] = f(xx), sw = 3 + t * 10; c.fillStyle = 'rgba(0,0,0,.16)'; c.fillRect(xx, ty, sw * .5, by - ty); c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(xx + sw * .6, ty, sw * .25, by - ty); }
      // clerestory strip windows
      c.beginPath(); for (let i = 0; i <= 20; i++) { const xx = x0 + (x1 - x0) * i / 20, [ty, by] = f(xx), y = ty + (by - ty) * .1; i ? c.lineTo(xx, y) : c.moveTo(xx, y); } for (let i = 20; i >= 0; i--) { const xx = x0 + (x1 - x0) * i / 20, [ty, by] = f(xx), y = ty + (by - ty) * .2; c.lineTo(xx, y); } c.closePath(); c.fillStyle = 'rgba(215,235,250,.9)'; c.fill();
      for (let k = 1; k < 8; k++) { const xx = x0 + (x1 - x0) * k / 8, [ty, by] = f(xx); c.fillStyle = '#4a545c'; c.fillRect(xx - 3, ty + (by - ty) * .1, 6, (by - ty) * .1); }
      // dado band of darker paint at the bottom + skirting
      c.beginPath(); for (let i = 0; i <= 20; i++) { const xx = x0 + (x1 - x0) * i / 20, [ty, by] = f(xx), y = by - (by - ty) * .16; i ? c.lineTo(xx, y) : c.moveTo(xx, y); } for (let i = 20; i >= 0; i--) { const xx = x0 + (x1 - x0) * i / 20; c.lineTo(xx, f(xx)[1]); } c.closePath(); c.fillStyle = 'rgba(40,60,80,.55)'; c.fill();
      c.restore(); }
    for (const side of [0, 1]) { const f = side ? rw : lw, x = side ? W : 0; const xe = side ? bx1 : bx0; c.fillStyle = 'rgba(255,255,255,.06)'; }
    gl(c, 130, 470, 320, '215,235,250', .2); gl(c, 2430, 470, 320, '215,235,250', .2);
    // ---- ceiling with skylights and trusses ----
    c.save(); poly(c, [[0, 0], [W, 0], [W, rw(W)[0]], [bx1, by0], [bx0, by0], [0, lw(0)[0]]]); c.clip(); vg(c, 0, 0, W, by0, [[0, '#3a4248'], [1, '#5c666e']]);
    for (let k = 0; k < 7; k++) { const t = k / 7, y = by0 * Math.pow(t, .8); c.fillStyle = '#262c30'; c.fillRect(0, y, W, 3 + (1 - t) * 6); }
    for (const sx of [760, 1280, 1800]) { c.fillStyle = 'rgba(225,240,252,.85)'; poly(c, [[sx + (sx - VX) * 1.2 - 60, 0], [sx + (sx - VX) * 1.2 + 60, 0], [sx + 24, by0], [sx - 24, by0]]); c.fill(); }
    c.restore(); c.fillStyle = '#2a3034'; c.fillRect(bx0, by0 - 6, bx1 - bx0, 10);
    // ---- floor ----
    const fpts = [[0, lw(0)[1]], [bx0, by1], [bx1, by1], [W, rw(W)[1]], [W, H], [0, H]];
    c.save(); poly(c, fpts); c.clip(); vg(c, 0, by1, W, H - by1, [[0, '#a4aaae'], [.5, '#8c9296'], [1, '#6c7276']]);
    P2.fillStrokes(c, r, [0, by1, W, H - by1], () => true, { n: 7000, len: [40, 160], w: [4, 12], ang: 0, angJ: .03, al: .12, colFn: () => P2.jitter(r() < .5 ? '#9aa0a4' : '#7e8488', r, 10) });
    reflect(c, by1, 460, .55, 5);
    // sun spill through the doorway
    c.save(); c.globalCompositeOperation = 'screen'; const sg = c.createLinearGradient(0, by1, 0, H); sg.addColorStop(0, 'rgba(255,244,215,.7)'); sg.addColorStop(.6, 'rgba(255,240,210,.24)'); sg.addColorStop(1, 'rgba(255,240,210,.04)'); c.fillStyle = sg; poly(c, [[dx0, by1], [dx1, by1], [dx1 + (dx1 - VX) * 1.6, H], [dx0 + (dx0 - VX) * 1.6, H]]); c.fill(); c.restore();
    // expansion joints in perspective
    c.strokeStyle = 'rgba(50,54,58,.28)'; c.lineWidth = 2; for (let i = -8; i <= 16; i++) { const bx = i / 8 * W; c.beginPath(); c.moveTo(VX + (bx - VX) * (by1 - VY) / (H - VY), by1); c.lineTo(bx, H); c.stroke(); }
    for (let k = 1; k < 8; k++) { const yy = by1 + (H - by1) * Math.pow(k / 8, 1.7); c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke(); }
    // painted markings: centre lead-in line, stop bar, hatched keep-clear zones
    c.fillStyle = 'rgba(240,196,30,.9)'; poly(c, [[VX - 3, by1], [VX + 3, by1], [VX + 16, H], [VX - 16, H]]); c.fill();
    c.fillStyle = 'rgba(240,196,30,.85)'; poly(c, [[1060, 1186], [1500, 1186], [1504, 1202], [1056, 1202]]); c.fill();
    const hatch = (pts) => { c.save(); poly(c, pts); c.clip(); c.fillStyle = 'rgba(200,40,36,.75)'; c.fill(); c.strokeStyle = 'rgba(245,245,240,.8)'; c.lineWidth = 14; for (let x = -400; x < W; x += 46) { c.beginPath(); c.moveTo(x, H); c.lineTo(x + 500, by1); c.stroke(); } c.restore(); c.strokeStyle = 'rgba(245,245,240,.85)'; c.lineWidth = 4; poly(c, pts); c.stroke(); };
    hatch([[40, 1000], [250, 990], [150, 1100], [-60, 1115]]); hatch([[2310, 990], [2520, 1000], [2620, 1115], [2410, 1100]]);
    c.strokeStyle = 'rgba(240,196,30,.8)'; c.lineWidth = 6; c.beginPath(); c.moveTo(330, 1440); c.lineTo(760, by1 + 30); c.moveTo(2230, 1440); c.lineTo(1800, by1 + 30); c.stroke();
    // oil spots and tyre scuffs
    for (let i = 0; i < 26; i++) { const x = r.range(100, W - 100), y = r.range(by1 + 30, H - 20), s = .3 + (y - by1) / 560; c.fillStyle = `rgba(40,42,46,${r.range(.06, .16)})`; c.beginPath(); c.ellipse(x, y, r.range(20, 70) * s, r.range(4, 12) * s, 0, 0, 7); c.fill(); }
    c.restore();
    gl(c, 1280, 900, 1300, '255,246,225', .2);
    // ---- props along the left wall: tool chests, tug ----
    toolChest(c, r, 120, 1000, .95); toolChest(c, r, 220, 960, .72, '#2a5aa8');
    c.fillStyle = '#c8262a'; rr(c, 34, 762, 172, 22, 4); c.fill(); c.fillStyle = '#e04040'; c.fillRect(40, 744, 160, 20); // top box lid
    // tow tug (low yellow tractor) at the left edge
    { const tb = 1190; shadow(c, 120, tb, 240, 26, .55); const g = c.createLinearGradient(0, tb - 260, 0, tb - 40); g.addColorStop(0, '#ffd23a'); g.addColorStop(1, '#b08a10'); c.fillStyle = g; poly(c, [[-40, tb - 220], [210, tb - 220], [290, tb - 150], [290, tb - 50], [-40, tb - 50]]); c.fill();
      c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(-40, tb - 220, 250, 6); c.fillStyle = '#1e2024'; for (let k = 0; k < 6; k++) c.fillRect(220 + k * 10, tb - 140, 5, 70);
      c.fillStyle = '#2a2c30'; rr(c, 20, tb - 320, 110, 100, 10); c.fill(); c.fillStyle = '#1a1c1e'; c.fillRect(40, tb - 410, 10, 100); c.fillRect(20, tb - 418, 120, 12); c.fillStyle = '#f08a10'; c.fillRect(70, tb - 432, 22, 14); gl(c, 81, tb - 425, 40, '255,160,40', .6);
      for (const wx of [30, 210]) { c.fillStyle = '#121416'; c.beginPath(); c.arc(wx, tb - 50, 54, 0, 7); c.fill(); c.fillStyle = '#5a5e64'; c.beginPath(); c.arc(wx, tb - 50, 24, 0, 7); c.fill(); c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 4; c.beginPath(); c.arc(wx, tb - 50, 48, 3.6, 4.8); c.stroke(); }
      c.fillStyle = '#e8c020'; c.fillRect(-40, tb - 112, 330, 10); c.fillStyle = '#1a1a1a'; for (let x = -40; x < 290; x += 30) c.fillRect(x, tb - 112, 15, 10);
      c.strokeStyle = '#3a3e44'; c.lineWidth = 10; c.beginPath(); c.moveTo(290, tb - 70); c.lineTo(420, tb - 22); c.stroke(); c.fillStyle = '#2a2e34'; rr(c, 410, tb - 34, 40, 20, 6); c.fill(); }
    // right side: maintenance stairs, compressor, extinguisher, workbench
    { const sb = 1080, sx = 2330; shadow(c, sx + 110, sb, 170, 16, .5); c.strokeStyle = '#e8b818'; c.lineWidth = 10; c.beginPath(); c.moveTo(sx, sb); c.lineTo(sx + 160, sb - 330); c.lineTo(sx + 220, sb - 330); c.lineTo(sx + 220, sb); c.stroke();
      c.beginPath(); c.moveTo(sx + 150, sb - 330); c.lineTo(sx + 150, sb - 470); c.lineTo(sx + 230, sb - 470); c.lineTo(sx + 230, sb - 330); c.stroke(); c.lineWidth = 6; c.beginPath(); c.moveTo(sx + 20, sb - 40); c.lineTo(sx + 170, sb - 360); c.stroke();
      c.fillStyle = '#9aa0a4'; for (let k = 1; k < 7; k++) { const t = k / 7; c.fillRect(sx + 160 * t - 6, sb - 330 * t, 62, 7); } c.fillStyle = '#7a8084'; c.fillRect(sx + 150, sb - 336, 80, 12); c.fillStyle = '#1a1a1a'; c.fillRect(sx - 6, sb - 10, 20, 10); c.fillRect(sx + 212, sb - 10, 20, 10); }
    toolChest(c, r, 2470, 1100, .85);
    c.fillStyle = '#c42420'; rr(c, 2290, 870, 30, 74, 10); c.fill(); c.fillStyle = '#1a1a1a'; c.fillRect(2296, 860, 16, 12); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(2294, 880, 5, 54);
    // traffic cones
    tcone(c, 520, 900, 34); tcone(c, 2060, 900, 34); tcone(c, 360, 1290, 120); tcone(c, 205, 1360, 150); tcone(c, 2380, 1330, 130); tcone(c, 2500, 1250, 110);
    // wheel chocks and a coiled air hose (low, foreground)
    c.fillStyle = '#e8c020'; poly(c, [[2050, 1380], [2190, 1380], [2160, 1330], [2080, 1330]]); c.fill(); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(2050, 1374, 140, 6);
    c.strokeStyle = '#d83a2a'; c.lineWidth = 9; for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(560, 1380 - k * 4, 110 - k * 12, 26 - k * 3, 0, 0, 7); c.stroke(); } c.beginPath(); c.moveTo(670, 1380); c.quadraticCurveTo(820, 1420, 900, 1440); c.stroke();
    // ---- foreground roof truss + high-bay lamps ----
    const trussY = 0; c.fillStyle = '#20262a'; c.fillRect(0, trussY, W, 20); c.fillRect(0, trussY + 74, W, 14); c.strokeStyle = '#20262a'; c.lineWidth = 7; c.beginPath(); for (let x = 0; x < W; x += 80) { c.moveTo(x, 20); c.lineTo(x + 40, 76); c.lineTo(x + 80, 20); } c.stroke();
    c.fillStyle = 'rgba(160,180,200,.22)'; c.fillRect(0, trussY + 16, W, 3);
    for (const lx of [420, 1020, 1540, 2140]) { c.strokeStyle = '#1a1e22'; c.lineWidth = 3; c.beginPath(); c.moveTo(lx, 88); c.lineTo(lx, 150); c.stroke(); const g = c.createLinearGradient(lx - 50, 0, lx + 50, 0); g.addColorStop(0, '#4a5258'); g.addColorStop(.5, '#a8b2ba'); g.addColorStop(1, '#3a4248'); c.fillStyle = g; poly(c, [[lx - 18, 150], [lx + 18, 150], [lx + 52, 196], [lx - 52, 196]]); c.fill();
      c.fillStyle = '#f6fbff'; c.beginPath(); c.ellipse(lx, 196, 48, 8, 0, 0, 7); c.fill(); gl(c, lx, 200, 260, '235,245,255', .45); cone(c, lx, 200, 90, 700, 900, '235,245,255', .05); }
    // dust motes in the sun spill
    c.save(); c.globalCompositeOperation = 'screen'; for (let i = 0; i < 260; i++) { const x = r.range(dx0, dx1), y = r.range(300, 1100); c.fillStyle = `rgba(255,248,225,${r.range(.08, .3)})`; c.beginPath(); c.arc(x, y, r.range(1, 2.6), 0, 7); c.fill(); } c.restore();
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(120,170,230,.35)'], [.6, 'rgba(255,220,170,.25)'], [1, 'rgba(60,70,90,.35)']]); c.restore();
    done(c, r, W, H, P, { vig: .32 }); },

  // spare_room: small cluttered Canadian spare room / first studio, 2008, snowy night. Floor y 1250 (wall base y 1090). Clear standing area x 700-1500.
  // Window x 230-700 y 250-760 (snow outside). Flag field x 820-1260 y 250-500. Monitor screen x 1838-2182 y 578-818. Desk top y 905, x 1560-2480. Lamp pool centre x 1720 y 905.
  spare_room: (c, r, W, H, P) => { const fy = 1090;
    // walls: flat back wall + a narrow angled left wall
    vg(c, 0, 0, W, fy, [[0, '#3a3430'], [.5, '#4c443c'], [1, '#3e3630']]); P.paintRegion(c, r, [[160, 40], [W, 40], [W, fy], [160, fy]], '#5a5046', { density: 300, len: [40, 120], w: [6, 14], ang: Math.PI / 2, angJ: .06, al: .2, topLight: -.18, botDark: -.2 });
    P.paintRegion(c, r, [[0, 0], [160, 40], [160, fy], [0, fy + 60]], '#3a3430', { density: 200, len: [40, 100], w: [6, 12], ang: Math.PI / 2, angJ: .06, al: .2, topLight: -.2, botDark: -.25 });
    vg(c, 0, 0, W, 44, [[0, '#2a2622'], [1, '#3a342e']]); c.fillStyle = 'rgba(255,240,220,.08)'; c.fillRect(160, 40, W, 4); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(156, 40, 6, fy - 40);
    // window with snowy night outside
    const wx = 230, wy = 250, ww = 470, wh = 510; c.save(); c.beginPath(); c.rect(wx, wy, ww, wh); c.clip();
    vg(c, wx, wy, ww, wh, [[0, '#0a1430'], [.6, '#1c2c56'], [1, '#3a4a72']]); for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,255,255,${r.range(.2, .6)})`; c.fillRect(wx + r() * ww, wy + r() * 200, 2, 2); }
    // house across the street with a snowy roof and warm windows
    c.fillStyle = '#1a2036'; poly(c, [[wx - 20, wy + 360], [wx + 200, wy + 230], [wx + 420, wy + 360]]); c.fill(); c.fillStyle = '#e8eef8'; poly(c, [[wx - 30, wy + 364], [wx + 200, wy + 222], [wx + 430, wy + 364], [wx + 410, wy + 374], [wx + 200, wy + 246], [wx - 10, wy + 374]]); c.fill();
    c.fillStyle = '#20263e'; c.fillRect(wx, wy + 360, 400, 150); for (const [x, y] of [[60, 390], [240, 390]]) { c.fillStyle = '#ffc070'; c.fillRect(wx + x, wy + y, 70, 56); gl(c, wx + x + 35, wy + y + 28, 90, '255,190,110', .5); c.fillStyle = '#2a2016'; c.fillRect(wx + x + 33, wy + y, 4, 56); c.fillRect(wx + x, wy + y + 26, 70, 4); }
    // spruce and streetlamp
    const spruce = (x, b, h) => { for (let k = 0; k < 7; k++) { const t = k / 7, w = h * .38 * (1 - t * .85), y = b - h * t; c.fillStyle = '#0e1a20'; poly(c, [[x - w, y], [x + w, y], [x, y - h * .26]]); c.fill(); c.fillStyle = 'rgba(235,242,255,.85)'; poly(c, [[x - w * .9, y - 2], [x - w * .2, y - h * .12], [x + w * .5, y - 4]]); c.fill(); } };
    spruce(wx + 420, wy + wh, 330); spruce(wx + 30, wy + wh, 200);
    c.fillStyle = '#10141c'; c.fillRect(wx + 330, wy + 170, 8, 340); c.fillRect(wx + 300, wy + 166, 40, 8); c.fillStyle = '#ffd08a'; c.fillRect(wx + 296, wy + 174, 22, 10); gl(c, wx + 307, wy + 190, 230, '255,180,90', .5);
    vg(c, wx, wy + 470, ww, 40, [[0, '#c8d4ea'], [1, '#eef2fa']]);
    for (let i = 0; i < 260; i++) { const s = r.range(1.5, 5); c.fillStyle = `rgba(255,255,255,${r.range(.4, .95)})`; c.beginPath(); c.arc(wx + r() * ww, wy + r() * wh, s, 0, 7); c.fill(); }
    c.restore();
    c.fillStyle = 'rgba(220,230,255,.18)'; poly(c, [[wx, wy + wh], [wx + 120, wy + wh], [wx + 40, wy], [wx, wy]]); c.fill();
    // frost corners, frame, sill, blinds
    for (const [fx, fy2] of [[wx, wy + wh], [wx + ww, wy + wh]]) gl(c, fx, fy2, 120, '225,235,255', .35);
    c.fillStyle = '#d8d4cc'; c.fillRect(wx - 20, wy - 20, ww + 40, 20); c.fillRect(wx - 20, wy, 20, wh); c.fillRect(wx + ww, wy, 20, wh); c.fillRect(wx + ww / 2 - 8, wy, 16, wh); c.fillRect(wx - 40, wy + wh, ww + 80, 26); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(wx - 40, wy + wh + 26, ww + 80, 8);
    for (let k = 0; k < 9; k++) { c.fillStyle = k % 2 ? '#cfc9be' : '#e2ddd2'; c.fillRect(wx - 10, wy + k * 12, ww + 20, 10); } c.fillStyle = '#b8b2a6'; c.fillRect(wx - 14, wy + 104, ww + 28, 8); c.strokeStyle = '#a8a296'; c.lineWidth = 2; c.beginPath(); c.moveTo(wx + ww - 20, wy + 110); c.lineTo(wx + ww - 20, wy + 360); c.stroke();
    gl(c, wx + ww / 2, wy + wh / 2, 520, '120,150,220', .14);
    // things on the sill: a mug and a stack of CD cases
    mug(c, wx + 60, wy + wh + 2, .7, '#2a5a8a'); for (let k = 0; k < 6; k++) { c.fillStyle = k % 2 ? 'rgba(200,210,220,.8)' : 'rgba(160,170,190,.8)'; c.fillRect(wx + 330, wy + wh - 6 - k * 7, 90, 6); }
    // flag field on the wall: red-white-red vertical bands only (no emblem)
    { const fx = 820, fy0 = 255, fw = 440, fh = 240, t = document.createElement('canvas'); t.width = fw; t.height = fh; const tc = t.getContext('2d'); tc.fillStyle = '#c62a2a'; tc.fillRect(0, 0, fw, fh); tc.fillStyle = '#f2eee6'; tc.fillRect(fw / 4, 0, fw / 2, fh);
      shadow(c, fx + fw / 2, fy0 + fh + 8, fw * .55, 14, .3); for (let sx = 0; sx < fw; sx += 2) { const k = sx / fw, dy = Math.sin(k * 9) * 5 + Math.sin(k * 23) * 2; c.drawImage(t, sx, 0, 2, fh, fx + sx, fy0 + dy, 2, fh); const sh = Math.cos(k * 9) * .22; c.fillStyle = sh > 0 ? `rgba(255,255,255,${sh * .5})` : `rgba(0,0,0,${-sh})`; c.fillRect(fx + sx, fy0 + dy, 2, fh); }
      for (const [px, py] of [[fx + 6, fy0 + 4], [fx + fw - 8, fy0 + 2], [fx + 6, fy0 + fh - 4], [fx + fw - 8, fy0 + fh - 2]]) { c.fillStyle = '#d8c040'; c.beginPath(); c.arc(px, py, 6, 0, 7); c.fill(); }
      c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(fx, fy0 + fh * .5, fw, 2); }
    // small abstract poster + cork board
    c.fillStyle = '#12161e'; c.fillRect(1330, 270, 200, 280); vg(c, 1340, 280, 180, 260, [[0, '#2a3a7a'], [1, '#7a2a5a']]); c.fillStyle = 'rgba(120,230,255,.7)'; c.beginPath(); c.arc(1430, 380, 56, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(1340, 280, 30, 260);
    ENV.box(c, r, 1600, 230, 300, 190, '#9a6a3a', { density: 60 }); c.strokeStyle = '#5a3a1a'; c.lineWidth = 8; c.strokeRect(1600, 230, 300, 190);
    for (let i = 0; i < 6; i++) { c.save(); c.translate(1630 + r() * 230, 250 + r() * 130); c.rotate(r.range(-.15, .15)); c.fillStyle = r.pick(['#f4f0e0', '#f0e070', '#d0e8f0', '#f6d0d0']); c.fillRect(0, 0, r.range(40, 70), r.range(40, 60)); c.fillStyle = '#c03030'; c.beginPath(); c.arc(16, 6, 4, 0, 7); c.fill(); c.restore(); }
    // shelf above desk with clutter: router, CD spindle, books, boxes
    ENV.box(c, r, 1940, 470, 520, 16, '#6a4a30', { edge: false }); c.fillStyle = '#2a2018'; c.fillRect(1960, 486, 10, 30); c.fillRect(2430, 486, 10, 30);
    { let x = 1950; for (let i = 0; i < 9; i++) { const h = r.range(70, 110), w = r.range(18, 30); c.fillStyle = P2.rgb(P2.jitter(r.pick(['#2a4a7a', '#7a2a24', '#d8c8a0', '#2a2a2a', '#3a6a3a']), r, 14)); c.fillRect(x, 470 - h, w, h); c.fillStyle = 'rgba(255,255,255,.15)'; c.fillRect(x + 3, 470 - h + 6, 3, h - 12); x += w + 2; }
      c.fillStyle = '#1a1c20'; rr(c, 2190, 440, 120, 30, 6); c.fill(); c.fillStyle = '#1a1c20'; c.fillRect(2210, 380, 5, 60); c.fillRect(2286, 380, 5, 60); for (let k = 0; k < 5; k++) { c.fillStyle = k < 4 ? '#40ff70' : '#ffb030'; c.fillRect(2206 + k * 18, 452, 6, 4); gl(c, 2209 + k * 18, 454, 12, '80,255,120', .5); }
      c.fillStyle = 'rgba(210,220,235,.55)'; rr(c, 2340, 410, 90, 60, 10); c.fill(); c.fillStyle = '#20242c'; c.fillRect(2384, 396, 4, 20); }
    // low pine bookcase under the flag, inkjet printer and boxed parts on top
    { const x0 = 830, x1 = 1250, t = 800, b = fy; shadow(c, (x0 + x1) / 2, b, 260, 14, .5); ENV.box(c, r, x0, t, x1 - x0, b - t, '#9a7a50', { density: 80 }); c.fillStyle = '#3a2c1e'; c.fillRect(x0 + 16, t + 20, x1 - x0 - 32, 120); c.fillRect(x0 + 16, t + 160, x1 - x0 - 32, 110);
      c.fillStyle = 'rgba(255,230,190,.35)'; c.fillRect(x0, t, x1 - x0, 4); c.fillStyle = '#7a5a36'; c.fillRect(x0 + 16, t + 140, x1 - x0 - 32, 20);
      for (const [sy, sh] of [[t + 140, 120], [t + 270, 110]]) { let x = x0 + 22; while (x < x1 - 60) { if (r() < .25) { c.fillStyle = P2.rgb(P2.jitter(r.pick(['#c8c0a8', '#e0dccc']), r, 10)); for (let k = 0; k < 6; k++) c.fillRect(x, sy - 6 - k * 7, 90, 6); x += 96; } else { const h = r.range(sh * .6, sh * .92), w = r.range(14, 26); c.fillStyle = P2.rgb(P2.jitter(r.pick(['#2a3a6a', '#7a2a24', '#d8c8a0', '#1e1e1e', '#3a6a3a', '#c8a040']), r, 14)); c.fillRect(x, sy - h, w, h); c.fillStyle = 'rgba(255,255,255,.14)'; c.fillRect(x + 3, sy - h + 6, 3, h - 12); x += w + 2; } } }
      c.fillStyle = '#d8d2c2'; rr(c, 880, t - 92, 230, 92, 10); c.fill(); c.fillStyle = '#b8b2a2'; c.fillRect(880, t - 40, 230, 8); c.fillStyle = '#2a2a2a'; c.fillRect(920, t - 60, 150, 10); c.fillStyle = '#f4f2ec'; poly(c, [[930, t - 92], [1060, t - 92], [1050, t - 150], [940, t - 150]]); c.fill(); c.fillStyle = '#40d060'; c.fillRect(1084, t - 80, 8, 6);
      cbox(c, r, 1130, t, 100, 80, { col: '#c4a070' }); }
    // wall texture: soft paint variations and lamp/monitor light on the wall
    c.save(); c.globalCompositeOperation = 'soft-light'; for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(${r() < .5 ? '255,230,200' : '30,24,20'},${r.range(.04, .1)})`; c.beginPath(); c.ellipse(160 + r() * (W - 160), 60 + r() * 1000, r.range(80, 260), r.range(60, 200), r(), 0, 7); c.fill(); } c.restore();
    gl(c, 1760, 640, 520, '255,190,120', .14); gl(c, 2000, 700, 600, '90,140,255', .1);
    c.strokeStyle = '#1a1a1a'; c.lineWidth = 4; c.beginPath(); c.moveTo(2250, 470); c.quadraticCurveTo(2260, 700, 2390, 860); c.moveTo(2240, 470); c.quadraticCurveTo(2200, 640, 2190, 840); c.stroke();
    c.fillStyle = '#e6e2da'; rr(c, 760, 600, 34, 56, 4); c.fill(); c.fillStyle = '#c8c4bc'; c.fillRect(772, 614, 10, 26);
    // skirting, wall socket
    c.fillStyle = '#d6d0c4'; c.fillRect(160, fy - 26, W - 160, 26); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(160, fy - 4, W, 4); c.fillStyle = '#e6e2da'; rr(c, 1530, 980, 44, 64, 5); c.fill(); c.fillStyle = '#3a3a3a'; c.fillRect(1544, 998, 4, 10); c.fillRect(1556, 998, 4, 10); c.fillRect(1544, 1020, 4, 10); c.fillRect(1556, 1020, 4, 10);
    // carpet floor
    vg(c, 0, fy, W, H - fy, [[0, '#5a5048'], [1, '#3c342e']]); P2.fillStrokes(c, r, [0, fy, W, H - fy], () => true, { n: 14000, len: [4, 14], w: [2, 5], ang: Math.PI / 2, angJ: .8, al: .3, colFn: () => P2.jitter(r() < .5 ? '#6a5e54' : '#463c34', r, 12) });
    // moonlight patch from the window on the floor
    c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = 'rgba(110,140,210,.16)'; poly(c, [[wx + 140, fy + 10], [wx + 620, fy + 10], [wx + 980, H - 60], [wx + 340, H - 60]]); c.fill(); c.fillStyle = 'rgba(0,0,0,0)'; c.restore();
    // cardboard boxes of computer parts (left) with an old CRT on top
    cbox(c, r, 40, 1320, 300, 220, { mark: true }); cbox(c, r, 70, 1100, 250, 170, { col: '#a07a4a' }); cbox(c, r, 290, 1360, 190, 150, { col: '#c09a68', mark: true });
    { const x = 110, b = 930; shadow(c, x + 90, b, 130, 10, .4); c.fillStyle = '#c8c2b0'; poly(c, [[x + 20, b - 150], [x + 170, b - 150], [x + 200, b - 20], [x - 10, b - 20]]); c.fill(); c.fillStyle = '#b4ae9c'; c.fillRect(x - 20, b - 200, 230, 180); c.fillStyle = '#1a2024'; rr(c, x, b - 186, 186, 140, 18); c.fill(); c.fillStyle = 'rgba(120,150,170,.18)'; c.beginPath(); c.ellipse(x + 70, b - 140, 50, 30, -.3, 0, 7); c.fill(); c.fillStyle = '#8a8474'; c.fillRect(x + 20, b - 30, 160, 12); c.fillStyle = '#d8d2c2'; c.fillRect(x - 20, b - 200, 230, 4); }
    // loose parts spilling out: a graphics card shape, RAM sticks, cables
    { const gx = 360, gy = 1172; c.save(); c.translate(gx, gy); c.rotate(-.12); c.fillStyle = '#1e4a2a'; c.fillRect(0, 0, 220, 70); c.fillStyle = '#2a2c30'; c.fillRect(10, 8, 140, 54); for (const fx of [50, 112]) { c.fillStyle = '#121416'; c.beginPath(); c.arc(fx, 35, 24, 0, 7); c.fill(); c.strokeStyle = '#4a4e54'; c.lineWidth = 3; for (let k = 0; k < 7; k++) { c.beginPath(); c.moveTo(fx, 35); c.lineTo(fx + Math.cos(k) * 22, 35 + Math.sin(k) * 22); c.stroke(); } } c.fillStyle = '#d8b040'; for (let k = 0; k < 16; k++) c.fillRect(150 + k * 4, 66, 2, 8); c.restore(); }
    c.strokeStyle = '#141414'; c.lineWidth = 6; c.beginPath(); c.moveTo(250, 1260); c.bezierCurveTo(420, 1300, 380, 1380, 600, 1400); c.stroke(); c.strokeStyle = '#d8d0c0'; c.lineWidth = 5; c.beginPath(); c.moveTo(320, 1240); c.bezierCurveTo(480, 1250, 520, 1330, 450, 1440); c.stroke();
    // cheap camcorder on a tripod (behind the floor line), aimed at the room
    { const tx = 560, tb = 1170; shadow(c, tx, tb, 90, 12, .4); c.strokeStyle = '#1a1c20'; c.lineWidth = 5; c.lineCap = 'round'; const hy = tb - 300; for (const dx of [-70, 6, 66]) { c.beginPath(); c.moveTo(tx, hy); c.lineTo(tx + dx, tb - (dx === 6 ? 14 : 0)); c.stroke(); }
      c.strokeStyle = 'rgba(200,210,220,.4)'; c.lineWidth = 2; c.beginPath(); c.moveTo(tx - 2, hy); c.lineTo(tx - 72, tb); c.stroke(); c.fillStyle = '#26282c'; c.fillRect(tx - 14, hy - 18, 28, 20); c.strokeStyle = '#1a1c20'; c.lineWidth = 4; c.beginPath(); c.moveTo(tx - 10, hy - 8); c.lineTo(tx - 70, hy + 20); c.stroke();
      const g = c.createLinearGradient(0, hy - 80, 0, hy - 18); g.addColorStop(0, '#c4c8ce'); g.addColorStop(1, '#6a6e76'); c.fillStyle = g; rr(c, tx - 54, hy - 78, 118, 60, 14); c.fill(); c.fillStyle = '#1a1c20'; c.beginPath(); c.arc(tx + 70, hy - 48, 22, 0, 7); c.fill(); c.fillStyle = 'rgba(120,170,255,.6)'; c.beginPath(); c.arc(tx + 72, hy - 52, 8, 0, 7); c.fill();
      c.fillStyle = '#2a2c30'; c.fillRect(tx - 54, hy - 74, 22, 48); c.fillStyle = '#ff2a2a'; c.beginPath(); c.arc(tx + 40, hy - 70, 4, 0, 7); c.fill(); gl(c, tx + 40, hy - 70, 22, '255,40,40', .8); }
    // desk with PC, monitor, lamp
    const dx0 = 1560, dx1 = 2480, dt = 905; shadow(c, (dx0 + dx1) / 2, 1140, 520, 26, .6);
    c.fillStyle = '#2a2420'; c.fillRect(dx0 + 20, dt + 30, 26, 1140 - dt - 30); c.fillRect(dx1 - 46, dt + 30, 26, 1140 - dt - 30); c.fillRect(dx0 + 20, 1050, dx1 - dx0 - 40, 12);
    vg(c, dx0, dt, dx1 - dx0, 36, [[0, '#8a6e52'], [1, '#4a3a2a']]); c.fillStyle = 'rgba(255,220,170,.45)'; c.fillRect(dx0, dt, dx1 - dx0, 3); vg(c, dx0 + 60, dt + 36, 400, 90, [[0, '#4a3a2c'], [1, '#2e241c']]); c.fillStyle = '#c8b090'; c.fillRect(dx0 + 240, dt + 70, 40, 6);
    // monitor (chunky early LCD)
    const mx = 1820, my = 560; c.fillStyle = '#1a1b1e'; rr(c, mx, my, 380, 278, 14); c.fill(); c.fillStyle = '#2a2b2e'; c.fillRect(mx, my + 250, 380, 28); c.fillStyle = '#8a8e94'; c.beginPath(); c.arc(mx + 350, my + 264, 4, 0, 7); c.fill();
    vg(c, mx + 18, my + 18, 344, 240, [[0, '#2a5aa0'], [1, '#183a6a']]); c.fillStyle = '#2a7a3a'; c.fillRect(mx + 18, my + 18 + 180, 344, 60); c.fillStyle = '#0c1a3a'; c.fillRect(mx + 18, my + 236, 344, 22);
    c.fillStyle = '#d8dee6'; c.fillRect(mx + 70, my + 50, 200, 140); c.fillStyle = '#3a5a9a'; c.fillRect(mx + 70, my + 50, 200, 16); c.fillStyle = '#202224'; c.fillRect(mx + 80, my + 76, 180, 100); c.fillStyle = 'rgba(120,200,255,.6)'; for (let k = 0; k < 6; k++) c.fillRect(mx + 90, my + 86 + k * 14, r.range(60, 150), 6);
    for (let k = 0; k < 4; k++) { c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(mx + 30, my + 34 + k * 40, 22, 22); }
    c.fillStyle = 'rgba(255,255,255,.07)'; poly(c, [[mx + 18, my + 18], [mx + 150, my + 18], [mx + 60, my + 258], [mx + 18, my + 258]]); c.fill();
    c.fillStyle = '#1a1b1e'; c.fillRect(mx + 170, my + 278, 40, 40); c.fillRect(mx + 110, dt - 10, 160, 12); gl(c, mx + 190, my + 140, 520, '90,150,255', .3);
    // keyboard, mouse, speakers, mess
    c.fillStyle = '#26282c'; poly(c, [[1840, dt + 4], [2160, dt + 4], [2180, dt + 26], [1820, dt + 26]]); c.fill(); c.fillStyle = 'rgba(200,210,230,.25)'; for (let k = 0; k < 3; k++) c.fillRect(1840, dt + 8 + k * 6, 320, 2);
    c.fillStyle = '#2a2c30'; c.beginPath(); c.ellipse(2240, dt + 14, 18, 10, 0, 0, 7); c.fill(); for (const sx of [1760, 2250]) { c.fillStyle = '#1e1f22'; rr(c, sx, dt - 120, 60, 120, 6); c.fill(); c.fillStyle = '#3a3c40'; c.beginPath(); c.arc(sx + 30, dt - 80, 18, 0, 7); c.fill(); c.beginPath(); c.arc(sx + 30, dt - 30, 12, 0, 7); c.fill(); }
    mug(c, 2350, dt + 6, .8, '#e8e2d6'); c.fillStyle = '#f0ece0'; c.save(); c.translate(2380, dt - 2); c.rotate(-.08); c.fillRect(0, 0, 90, 8); c.restore(); for (let k = 0; k < 3; k++) { c.fillStyle = r.pick(['#d0d4dc', '#2a6ad0', '#1a1a1a']); c.fillRect(2420 + k * 12, dt - 30 - k * 4, 8, 30 + k * 4); }
    // desk lamp and its pool
    { const bx = 1640, b = dt; c.fillStyle = '#1e1e22'; c.beginPath(); c.ellipse(bx, b - 4, 40, 10, 0, 0, 7); c.fill(); c.strokeStyle = '#1e1e22'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(bx, b - 8); c.lineTo(bx + 30, b - 220); c.lineTo(bx + 120, b - 280); c.stroke();
      c.save(); c.translate(bx + 120, b - 280); c.rotate(.5); const g = c.createLinearGradient(-40, 0, 40, 0); g.addColorStop(0, '#2a2a30'); g.addColorStop(.5, '#6a6a74'); g.addColorStop(1, '#1a1a1e'); c.fillStyle = g; poly(c, [[-14, -10], [14, -10], [44, 60], [-44, 60]]); c.fill(); c.fillStyle = '#fff4cc'; c.beginPath(); c.ellipse(0, 60, 42, 9, 0, 0, 7); c.fill(); c.restore();
      cone(c, bx + 100, b - 220, 80, 520, 230, '255,210,140', .22); gl(c, bx + 90, b - 210, 120, '255,230,170', .7); gl(c, bx + 80, b, 340, '255,200,120', .4); }
    // PC tower on the floor, side panel off, panel leaning on the desk leg
    { const px = 2240, pb = 1150, pw = 210, ph = 440; shadow(c, px + pw / 2, pb, 180, 16, .6); c.fillStyle = '#16171a'; c.fillRect(px, pb - ph, pw, ph); c.fillStyle = '#0c0d0e'; c.fillRect(px + 12, pb - ph + 12, pw - 24, ph - 24);
      c.fillStyle = '#1e5a34'; c.fillRect(px + 20, pb - ph + 30, pw - 50, 250); for (let k = 0; k < 40; k++) { c.fillStyle = r.pick(['#c8a040', '#d0d4dc', '#3a3a3a', '#2a6a4a']); c.fillRect(px + 24 + r() * (pw - 60), pb - ph + 34 + r() * 240, r.range(4, 12), r.range(3, 8)); }
      c.fillStyle = '#2a2c30'; c.fillRect(px + 40, pb - ph + 60, 70, 70); c.strokeStyle = '#6a6e74'; c.lineWidth = 2; for (let k = 0; k < 8; k++) { c.beginPath(); c.moveTo(px + 44 + k * 8, pb - ph + 64); c.lineTo(px + 44 + k * 8, pb - ph + 126); c.stroke(); }
      for (let k = 0; k < 2; k++) { c.fillStyle = '#e04040'; c.fillRect(px + 130 + k * 12, pb - ph + 50, 7, 110); }
      c.fillStyle = '#1a1c20'; c.fillRect(px + 22, pb - ph + 200, pw - 50, 34); c.fillStyle = '#4a4e54'; c.fillRect(px + 22, pb - ph + 200, pw - 50, 4);
      c.fillStyle = '#26282c'; c.fillRect(px + 20, pb - 130, pw - 40, 100); c.strokeStyle = 'rgba(255,170,60,.8)'; c.lineWidth = 4; c.beginPath(); c.moveTo(px + 60, pb - 130); c.bezierCurveTo(px + 70, pb - 200, px + 140, pb - 160, px + 120, pb - 260); c.stroke();
      c.fillStyle = '#111'; c.beginPath(); c.arc(px + pw - 40, pb - ph + 70, 28, 0, 7); c.fill(); gl(c, px + pw - 40, pb - ph + 70, 80, '60,140,255', .7); c.strokeStyle = 'rgba(90,170,255,.9)'; c.lineWidth = 3; c.beginPath(); c.arc(px + pw - 40, pb - ph + 70, 26, 0, 7); c.stroke();
      gl(c, px + pw / 2, pb - ph / 2, 240, '60,140,255', .16); c.fillStyle = '#40ff60'; c.fillRect(px + pw - 20, pb - ph + 20, 5, 5);
      c.save(); c.translate(2190, pb); c.rotate(-.12); c.fillStyle = '#202226'; c.fillRect(-14, -ph + 20, 24, ph - 20); c.fillStyle = 'rgba(255,255,255,.1)'; c.fillRect(-12, -ph + 30, 4, ph - 40); c.restore(); }
    // office chair turned aside (right, behind the floor line)
    { const cx = 2140, cb = 1230; shadow(c, cx, cb, 140, 14, .5); c.fillStyle = '#18191c'; for (const dx of [-90, -40, 40, 90]) { c.fillRect(cx, cb - 24, dx, 8); c.beginPath(); c.arc(cx + dx, cb - 8, 9, 0, 7); c.fill(); } c.fillRect(cx - 8, cb - 160, 16, 140);
      rr(c, cx - 110, cb - 210, 220, 56, 18); c.fill(); const g = c.createLinearGradient(cx - 100, 0, cx + 100, 0); g.addColorStop(0, '#1e2024'); g.addColorStop(.5, '#3a3e46'); g.addColorStop(1, '#16181a'); c.fillStyle = g; rr(c, cx - 70, cb - 460, 170, 260, 30); c.fill(); c.fillStyle = 'rgba(255,200,140,.12)'; c.fillRect(cx - 60, cb - 450, 20, 230); }
    // power bar with cables on the floor in front of the desk
    c.fillStyle = '#e8e4da'; rr(c, 1700, 1180, 180, 30, 6); c.fill(); c.fillStyle = '#ff5030'; c.fillRect(1708, 1188, 10, 10); gl(c, 1713, 1193, 20, '255,80,40', .7); c.strokeStyle = '#121212'; c.lineWidth = 5; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(1740 + k * 30, 1190); c.quadraticCurveTo(1760 + k * 40, 1130, 1900 + k * 120, 1110); c.stroke(); }
    // warm/cool atmosphere
    gl(c, 1700, 860, 900, '255,170,100', .12); gl(c, 460, 520, 700, '90,120,200', .12);
    c.save(); c.globalCompositeOperation = 'soft-light'; hg(c, 0, 0, W, H, [[0, 'rgba(60,90,170,.45)'], [.5, 'rgba(120,100,110,.2)'], [1, 'rgba(255,160,90,.35)']]); c.restore();
    done(c, r, W, H, P, { vig: .5 }); },

  // workshop: small British engineering start-up unit, grey daylight through a high window. Floor y 1250 (wall base y 1070). Clear standing area x 900-1660.
  // CNC mills x 50-460 and 500-910 (door windows y 560-860). Roller shutter x 1000-1560 y 440-1070. Workbench top y 885 x 1680-2500; laptop screen x 1990-2210 y 735-875; flag-colour mug x 2400.
  workshop: (c, r, W, H, P) => { const fy = 1070;
    vg(c, 0, 0, W, fy, [[0, '#56606a'], [1, '#6a727a']]);
    // upper steel cladding with a high ribbon window
    corr(c, 0, 0, W, 360, '#7a848e', 20, .14);
    const hw0 = 150, hw1 = 300; c.save(); c.beginPath(); c.rect(160, hw0, W - 320, hw1 - hw0); c.clip(); vg(c, 0, hw0, W, hw1 - hw0, [[0, '#a8b4c0'], [1, '#d4dce2']]); ENV.clouds(c, r, W, hw0 + 10, hw0 + 80, 8, '#e4e8ec', '#c4ccd4', '#98a4b0', { scale: .6 });
    c.fillStyle = '#6a747e'; for (let x = 160; x < W; x += r.range(160, 320)) { const h = r.range(30, 70); c.fillRect(x, hw1 - h, r.range(120, 260), h); } c.fillStyle = '#5a6670'; c.fillRect(1500, hw1 - 110, 18, 110); c.fillRect(1460, hw1 - 112, 98, 8);
    c.restore(); c.fillStyle = '#3a424a'; c.fillRect(150, hw0 - 10, W - 300, 10); c.fillRect(150, hw1, W - 300, 14); for (let x = 160; x <= W - 160; x += 280) c.fillRect(x - 5, hw0, 10, hw1 - hw0); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(150, hw1, W - 300, 3);
    c.save(); c.globalCompositeOperation = 'screen'; for (const x of [500, 1280, 2060]) { cone(c, x, hw1, 500, 1200, 900, '200,215,230', .08); } c.restore();
    // blockwork lower wall
    { const y0 = 360; vg(c, 0, y0, W, fy - y0, [[0, '#9aa2a8'], [1, '#7c848a']]); for (let j = 0, yy = y0; yy < fy; j++, yy += 46) for (let xx = (j % 2) * -110; xx < W; xx += 220) { c.fillStyle = P2.rgb(P2.shade(P2.jitter('#949ca2', r, 6), r.range(-.06, .05))); c.fillRect(xx + 3, yy + 3, 214, 40); } c.fillStyle = 'rgba(0,0,0,.12)'; for (let yy = y0; yy < fy; yy += 46) c.fillRect(0, yy, W, 3); c.fillStyle = 'rgba(60,70,80,.5)'; c.fillRect(0, fy - 130, W, 130); c.fillStyle = '#e8c020'; c.fillRect(0, fy - 136, W, 6); }
    P.paintRegion(c, r, [[0, 360], [W, 360], [W, fy], [0, fy]], '#8a9298', { density: 120, len: [30, 90], w: [5, 12], ang: 0, angJ: .1, al: .12, topLight: .05, botDark: -.1 });
    // steel portal columns
    for (const x of [120, 2440]) { const g = c.createLinearGradient(x - 30, 0, x + 30, 0); g.addColorStop(0, '#2e4a6a'); g.addColorStop(.4, '#5a7aa0'); g.addColorStop(1, '#22384e'); c.fillStyle = g; c.fillRect(x - 30, 0, 60, fy); c.fillStyle = '#1e2e40'; c.fillRect(x - 40, 0, 80, 12); c.fillRect(x - 40, fy - 12, 80, 12); }
    // roller shutter door
    { const x0 = 1000, x1 = 1560, y0 = 440; c.fillStyle = '#4a525a'; c.fillRect(x0 - 30, y0 - 70, x1 - x0 + 60, 70); c.fillStyle = '#3a4248'; c.fillRect(x0 - 30, y0, 30, fy - y0); c.fillRect(x1, y0, 30, fy - y0);
      for (let yy = y0; yy < fy; yy += 18) { vg(c, x0, yy, x1 - x0, 18, [[0, '#b8c0c6'], [.5, '#949ca2'], [1, '#6a7278']]); } c.fillStyle = '#3a3e42'; c.fillRect(x0, fy - 20, x1 - x0, 20); c.fillStyle = '#2a2e32'; c.fillRect(x0 + 240, fy - 60, 80, 14);
      c.fillStyle = 'rgba(40,46,52,.25)'; for (let i = 0; i < 8; i++) c.fillRect(x0 + r() * (x1 - x0), y0 + r() * 400, r.range(30, 120), 3);
      for (const bx of [x0 - 70, x1 + 40]) { c.fillStyle = '#e8c020'; c.fillRect(bx, fy - 180, 30, 180); c.fillStyle = '#1a1a1a'; for (let k = 0; k < 4; k++) c.fillRect(bx, fy - 160 + k * 44, 30, 18); } }
    // two CNC milling machines on the left
    const cnc = (x, w, h) => { const b = 1100; shadow(c, x + w / 2, b, w * .65, 22, .6); const top = b - h;
      let g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#9aa2aa'); g.addColorStop(.3, '#e4e8ec'); g.addColorStop(1, '#8a929a'); c.fillStyle = g; rr(c, x, top, w, h - 60, 10); c.fill();
      c.fillStyle = '#2a3a52'; c.fillRect(x, b - 60, w, 60); c.fillStyle = '#3a4a62'; c.fillRect(x, top + h * .82, w, 10);
      c.fillStyle = '#2a3a52'; c.fillRect(x, top, w, 50); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(x, top, w, 4);
      const wx = x + 30, wy = top + 90, ww = w * .62, wh = h * .52; c.fillStyle = '#20262c'; c.fillRect(wx - 6, wy - 6, ww + 12, wh + 12); vg(c, wx, wy, ww, wh, [[0, '#3a4a52'], [1, '#1e2a30']]);
      c.save(); c.beginPath(); c.rect(wx, wy, ww, wh); c.clip(); c.fillStyle = '#6a747c'; c.fillRect(wx + ww * .35, wy, ww * .3, wh * .45); c.fillStyle = '#b8c0c8'; c.fillRect(wx + ww * .44, wy + wh * .45, ww * .12, wh * .12); c.fillStyle = '#d8dce0'; c.fillRect(wx + ww * .48, wy + wh * .57, ww * .04, wh * .1);
      c.fillStyle = '#4a545c'; c.fillRect(wx + ww * .1, wy + wh * .78, ww * .8, wh * .22); c.fillStyle = '#c87a3a'; c.fillRect(wx + ww * .36, wy + wh * .7, ww * .28, wh * .08); gl(c, wx + ww * .5, wy + wh * .55, ww * .5, '150,230,200', .25);
      c.fillStyle = 'rgba(255,255,255,.1)'; poly(c, [[wx, wy], [wx + ww * .3, wy], [wx + ww * .1, wy + wh], [wx, wy + wh]]); c.fill(); c.restore();
      c.fillStyle = '#4a525a'; c.fillRect(wx + ww * .45, wy + wh + 10, ww * .1, 40);
      // control pendant
      const px = x + w - w * .28, py = top + 100; c.fillStyle = '#2a3038'; rr(c, px, py, w * .24, 230, 8); c.fill(); vg(c, px + 10, py + 12, w * .24 - 20, 90, [[0, '#0a2a3a'], [1, '#0a1a28']]); c.strokeStyle = 'rgba(80,230,200,.8)'; c.lineWidth = 2; c.beginPath(); for (let k = 0; k < 12; k++) c.lineTo(px + 14 + k * (w * .24 - 28) / 11, py + 70 - Math.abs(Math.sin(k * .9)) * 40); c.stroke(); gl(c, px + w * .12, py + 56, 90, '80,230,200', .3);
      for (let k = 0; k < 12; k++) { c.fillStyle = k === 11 ? '#e03030' : '#8a929a'; c.fillRect(px + 12 + (k % 4) * (w * .24 - 24) / 4, py + 118 + Math.floor(k / 4) * 30, (w * .24 - 24) / 4 - 6, 20); }
      // light tower
      const lx = x + w - 30; c.fillStyle = '#3a3e42'; c.fillRect(lx - 3, top - 120, 6, 120); for (const [k, col, on] of [[0, '#e03030', 0], [1, '#f0a020', 0], [2, '#30d060', 1]]) { c.fillStyle = on ? col : P2.rgb(P2.shade(col, -.45)); c.fillRect(lx - 14, top - 200 + k * 28, 28, 26); if (on) gl(c, lx, top - 187 + k * 28, 60, '60,230,110', .6); } };
    cnc(50, 410, 640); cnc(500, 410, 640);
    // coolant drums / swarf bin
    { c.fillStyle = '#2a5a9a'; rr(c, 920, 960, 70, 130, 8); c.fill(); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(928, 970, 8, 110); }
    // louvre panel with parts bins above the bench
    { const x0 = 1680, y0 = 410, w = 820, h = 380; c.fillStyle = '#4a6a8a'; c.fillRect(x0, y0, w, h); c.fillStyle = 'rgba(0,0,0,.25)'; for (let yy = y0 + 20; yy < y0 + h; yy += 40) c.fillRect(x0, yy, w, 6);
      for (let row = 0; row < 4; row++) for (let i = 0; i < 9; i++) { const bx = x0 + 14 + i * 89, by = y0 + 30 + row * 88, col = ['#2a5aa8', '#c83a2a', '#e8b820', '#2a5aa8'][row]; c.fillStyle = P2.rgb(P2.shade(col, -.1)); poly(c, [[bx, by], [bx + 78, by], [bx + 82, by + 70], [bx - 4, by + 70]]); c.fill(); c.fillStyle = P2.rgb(P2.shade(col, .15)); poly(c, [[bx - 4, by + 40], [bx + 82, by + 40], [bx + 82, by + 70], [bx - 4, by + 70]]); c.fill(); c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(bx + 22, by + 48, 34, 12);
        for (let k = 0; k < 4; k++) { c.fillStyle = r.pick(['#c8ccd0', '#8a9096', '#c8803a', '#3a3a3a']); c.fillRect(bx + 8 + r() * 60, by + 30 + r() * 8, r.range(6, 14), 5); } } }
    // floor: painted concrete
    vg(c, 0, fy, W, H - fy, [[0, '#6e767c'], [1, '#4a5056']]); P2.fillStrokes(c, r, [0, fy, W, H - fy], () => true, { n: 6000, len: [30, 120], w: [4, 10], ang: 0, angJ: .05, al: .14, colFn: () => P2.jitter(r() < .5 ? '#7a8288' : '#5a6268', r, 10) });
    reflect(c, fy, 260, .28, 6); c.fillStyle = '#2a3036'; c.fillRect(0, fy - 8, W, 8);
    c.fillStyle = 'rgba(232,192,32,.85)'; poly(c, [[0, 1150], [W, 1150], [W, 1162], [0, 1164]]); c.fill(); poly(c, [[0, 1380], [W, 1380], [W, 1398], [0, 1400]]); c.fill();
    for (let i = 0; i < 18; i++) { const x = r.range(60, W - 60), y = r.range(fy + 20, H - 20); c.fillStyle = `rgba(30,34,38,${r.range(.08, .2)})`; c.beginPath(); c.ellipse(x, y, r.range(20, 90), r.range(5, 16), 0, 0, 7); c.fill(); }
    c.save(); c.globalCompositeOperation = 'screen'; for (const x of [500, 1280, 2060]) gl(c, x, 1200, 520, '200,215,230', .1); c.restore();
    // workbench
    { const x0 = 1680, x1 = 2500, t = 885; shadow(c, (x0 + x1) / 2, 1110, 470, 24, .6); c.fillStyle = '#2a4a6a'; for (const lx of [x0 + 20, x1 - 50, (x0 + x1) / 2 - 15]) c.fillRect(lx, t + 40, 30, 1110 - t - 40); c.fillRect(x0 + 20, 1040, x1 - x0 - 40, 16);
      vg(c, x0, t, x1 - x0, 44, [[0, '#b08858'], [1, '#6a4e30']]); c.fillStyle = 'rgba(255,240,210,.4)'; c.fillRect(x0, t, x1 - x0, 3); P2.fillStrokes(c, r, [x0, t, x1 - x0, 44], () => true, { n: 300, len: [40, 120], w: [2, 4], ang: 0, angJ: .02, al: .2, colFn: () => P2.jitter('#8a6a44', r, 14) });
      c.fillStyle = '#3a3e44'; c.fillRect(x0 + 60, t + 44, 360, 120); for (let k = 0; k < 3; k++) { c.fillStyle = '#4a5058'; c.fillRect(x0 + 66, t + 50 + k * 38, 348, 32); c.fillStyle = '#c8ccd0'; c.fillRect(x0 + 200, t + 62 + k * 38, 80, 6); }
      // vice
      const vx = 1760; c.fillStyle = '#2a5a9a'; c.fillRect(vx - 10, t - 40, 120, 40); c.fillRect(vx + 10, t - 90, 36, 52); c.fillRect(vx + 70, t - 90, 36, 52); c.fillStyle = '#9aa2aa'; c.fillRect(vx + 46, t - 84, 24, 6); c.fillStyle = '#c8ccd0'; c.fillRect(vx - 60, t - 70, 70, 8); c.beginPath(); c.arc(vx - 64, t - 66, 9, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(vx + 10, t - 90, 6, 50);
      // copper offcuts
      for (let i = 0; i < 9; i++) { const ox = 1880 + r() * 90, oy = t - 4 - r() * 16; c.save(); c.translate(ox, oy); c.rotate(r.range(-.6, .6)); const g = c.createLinearGradient(0, -6, 0, 6); g.addColorStop(0, '#ffbf80'); g.addColorStop(.5, '#c8683a'); g.addColorStop(1, '#7a3a1a'); c.fillStyle = g; if (r() < .5) c.fillRect(-20, -6, r.range(30, 60), 12); else { c.beginPath(); c.arc(0, 0, r.range(8, 14), 0, 7); c.fill(); } c.restore(); }
      // calipers
      c.save(); c.translate(1700, t - 6); c.rotate(-.05); c.fillStyle = '#c8ccd2'; c.fillRect(0, -6, 150, 8); c.fillRect(0, -6, 8, 40); c.fillRect(40, -6, 8, 34); c.fillStyle = '#2a2c30'; c.fillRect(56, -12, 30, 18); c.fillStyle = '#8ad0a0'; c.fillRect(60, -9, 22, 10); c.restore();
      // laptop with CAD wireframe
      const lx = 1990, ly = 735; c.fillStyle = '#2a2c30'; poly(c, [[lx - 10, t], [lx + 230, t], [lx + 250, t + 10], [lx - 30, t + 10]]); c.fill(); c.fillStyle = '#1a1c20'; rr(c, lx, ly, 220, 148, 6); c.fill(); vg(c, lx + 8, ly + 8, 204, 132, [[0, '#1a2a3a'], [1, '#0e1822']]);
      c.strokeStyle = 'rgba(100,220,255,.85)'; c.lineWidth = 1.5; const cx = lx + 110, cy = ly + 80, iso = (x, y, z) => [cx + (x - z) * .86, cy + (x + z) * .5 - y]; const edges = [[[-40, 0, -30], [40, 0, -30]], [[40, 0, -30], [40, 0, 30]], [[40, 0, 30], [-40, 0, 30]], [[-40, 0, 30], [-40, 0, -30]], [[-40, 30, -30], [40, 30, -30]], [[40, 30, -30], [40, 30, 30]], [[40, 30, 30], [-40, 30, 30]], [[-40, 30, 30], [-40, 30, -30]], [[-40, 0, -30], [-40, 30, -30]], [[40, 0, -30], [40, 30, -30]], [[40, 0, 30], [40, 30, 30]], [[-40, 0, 30], [-40, 30, 30]]];
      c.beginPath(); for (const [a, b] of edges) { const p = iso(...a), q = iso(...b); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); } c.stroke(); c.beginPath(); for (let k = 0; k <= 24; k++) { const a = k / 24 * 6.283, p = iso(Math.cos(a) * 18, 30, Math.sin(a) * 18); k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke();
      c.strokeStyle = 'rgba(255,170,60,.7)'; c.beginPath(); for (let k = 0; k <= 24; k++) { const a = k / 24 * 6.283, p = iso(Math.cos(a) * 18, 52, Math.sin(a) * 18); k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke();
      c.strokeStyle = 'rgba(100,220,255,.2)'; for (let k = 0; k < 8; k++) { c.beginPath(); c.moveTo(lx + 8, ly + 20 + k * 16); c.lineTo(lx + 212, ly + 20 + k * 16); c.stroke(); } gl(c, cx, cy, 200, '80,200,255', .2);
      // kettle and mugs (one in plain red/white/blue bands)
      const kx = 2290; shadow(c, kx, t, 60, 8, .4); let g = c.createLinearGradient(kx - 46, 0, kx + 46, 0); g.addColorStop(0, '#6a7078'); g.addColorStop(.35, '#e8ecf0'); g.addColorStop(1, '#5a6068'); c.fillStyle = g; poly(c, [[kx - 40, t], [kx + 40, t], [kx + 32, t - 120], [kx - 32, t - 120]]); c.fill(); c.fillStyle = '#2a2c30'; c.fillRect(kx - 46, t - 8, 92, 8); c.fillRect(kx - 20, t - 130, 40, 12);
      c.strokeStyle = '#2a2c30'; c.lineWidth = 10; c.beginPath(); c.moveTo(kx + 30, t - 110); c.quadraticCurveTo(kx + 70, t - 100, kx + 38, t - 30); c.stroke(); c.fillStyle = '#c8ccd0'; poly(c, [[kx - 38, t - 90], [kx - 62, t - 100], [kx - 58, t - 92], [kx - 36, t - 76]]); c.fill();
      c.save(); c.globalAlpha = .25; ENV.smoke(c, r, kx - 60, t - 104, 120, '#f0f4f8', .12); c.restore();
      mug(c, 2400, t, 1, ['#c8282c', '#f2f0ea', '#203a8a']); mug(c, 2460, t, .9, '#e8e2d6');
      // spot lamp over the bench
      c.strokeStyle = '#1a1c20'; c.lineWidth = 6; c.beginPath(); c.moveTo(2480, t); c.lineTo(2470, t - 340); c.lineTo(2340, t - 420); c.stroke(); c.fillStyle = '#2a2c30'; poly(c, [[2320, t - 440], [2360, t - 420], [2340, t - 370], [2290, t - 390]]); c.fill(); cone(c, 2320, t - 390, 40, 500, 390, '255,230,180', .12); gl(c, 2200, t, 300, '255,220,160', .3); }
    // pallet with stock bar and a gas bottle in the left foreground
    { c.fillStyle = '#8a6a44'; for (let k = 0; k < 5; k++) c.fillRect(20 + k * 80, 1330, 60, 14); c.fillStyle = '#6a4e30'; c.fillRect(10, 1344, 420, 24); c.fillStyle = '#5a4028'; for (const x of [10, 200, 400]) c.fillRect(x, 1368, 30, 30);
      for (let k = 0; k < 7; k++) { const g = c.createLinearGradient(0, 1300 - k * 12, 0, 1312 - k * 12); g.addColorStop(0, k % 3 ? '#e0e4e8' : '#ffb070'); g.addColorStop(1, k % 3 ? '#6a7078' : '#8a4a20'); c.fillStyle = g; c.fillRect(30 + (k % 2) * 10, 1318 - k * 12, 380, 11); } }
    { const gx = 2470, gb = 1360; shadow(c, gx, gb, 70, 10, .5); const g = c.createLinearGradient(gx - 40, 0, gx + 40, 0); g.addColorStop(0, '#5a1a1a'); g.addColorStop(.4, '#c83a30'); g.addColorStop(1, '#4a1010'); c.fillStyle = g; rr(c, gx - 40, gb - 330, 80, 330, 30); c.fill(); c.fillStyle = '#8a9096'; c.fillRect(gx - 12, gb - 370, 24, 40); c.fillStyle = '#2a2c30'; c.fillRect(gx - 24, gb - 380, 48, 12); }
    // hanging fluorescent battens
    for (const x of [300, 900, 1500, 2100]) { c.strokeStyle = '#2a2e32'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 20, 314); c.lineTo(x + 20, 380); c.moveTo(x + 260, 314); c.lineTo(x + 260, 380); c.stroke(); fluoro(c, x, 380, 280, 14); cone(c, x + 140, 396, 280, 900, 700, '225,240,255', .05); }
    c.save(); c.globalCompositeOperation = 'screen'; for (let i = 0; i < 120; i++) { c.fillStyle = `rgba(200,215,230,${r.range(.015, .04)})`; c.beginPath(); c.arc(r() * W, 300 + r() * 700, r.range(40, 140), 0, 7); c.fill(); } c.restore();
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(150,175,205,.45)'], [.7, 'rgba(240,220,190,.2)'], [1, 'rgba(30,40,50,.4)']]); c.restore();
    done(c, r, W, H, P, { vig: .42 }); },

  // jet_cabin: older 1990s business jet, looking down the aisle to a galley. Floor y 1250 (aisle centre x 1280). One-point perspective, VP (1280,700).
  // Front seats (facing camera): left seat centre x 690, right x 1870, cushion top y 1048, backrest top y 838, seat floor y 1233. Mid seats (backs to camera) x 837/1723 floor y 1100; far seats x 938/1622 floor y 1008. Galley counter x 1129-1431 y 819.
  // Windows (sky ovals; scroll clouds inside): L1 x 128-332 y 539-714, L2 x 458-567 y 583-710, L3 x 641-709 y 608-708, L4 x 758-804 y 624-707; R1 x 2228-2432, R2 x 1993-2102, R3 x 1851-1919, R4 x 1756-1802 (same y as L).
  jet_cabin: (c, r, W, H, P) => { const VX = 1280, VY = 700, zn = .9, zf = 2.78, pr = (xw, yw, z) => [VX + xw / z, VY + yw / z];
    const prof = [[1000, 740], [1260, 300], [1300, 0], [1260, -200], [1080, -380], [640, -470]], segCol = ['#bfae90', '#d4c4a4', '#e4d6ba', '#ece2ca', '#f2ead6'];
    vg(c, 0, 0, W, H, [[0, '#e8dcc4'], [1, '#8a7a64']]);
    // side walls, ceiling, floor
    for (const sd of [-1, 1]) for (let i = 0; i < prof.length - 1; i++) { const a = prof[i], b = prof[i + 1], pts = [pr(sd * a[0], a[1], zn), pr(sd * b[0], b[1], zn), pr(sd * b[0], b[1], zf), pr(sd * a[0], a[1], zf)];
      const g = c.createLinearGradient(sd < 0 ? 0 : W, 0, VX, 0); g.addColorStop(0, P2.rgb(P2.shade(segCol[i], .06))); g.addColorStop(.7, P2.rgb(P2.shade(segCol[i], -.12))); g.addColorStop(1, P2.rgb(P2.shade(segCol[i], -.3))); c.fillStyle = g; poly(c, pts); c.fill(); c.strokeStyle = 'rgba(90,70,50,.25)'; c.lineWidth = 2; c.stroke(); }
    { const pts = [pr(-640, -470, zn), pr(640, -470, zn), pr(640, -470, zf), pr(-640, -470, zf)]; const g = c.createLinearGradient(0, 0, 0, pr(0, -470, zf)[1]); g.addColorStop(0, '#f6f0e2'); g.addColorStop(1, '#d8ccb4'); c.fillStyle = g; poly(c, pts); c.fill(); }
    { const pts = [pr(-1000, 740, zn), pr(1000, 740, zn), pr(1000, 740, zf), pr(-1000, 740, zf)]; const g = c.createLinearGradient(0, pr(0, 740, zf)[1], 0, H); g.addColorStop(0, '#4a5262'); g.addColorStop(1, '#2a303c'); c.fillStyle = g; poly(c, pts); c.fill();
      c.save(); poly(c, pts); c.clip(); P2.fillStrokes(c, r, [0, 940, W, 500], () => true, { n: 6000, len: [6, 18], w: [2, 5], ang: Math.PI / 2, angJ: .8, al: .25, colFn: () => P2.jitter(r() < .5 ? '#5a6274' : '#363c4a', r, 10) });
      c.strokeStyle = 'rgba(200,180,120,.22)'; c.lineWidth = 3; for (const xw of [-560, 560]) { const p = pr(xw, 740, zn), q = pr(xw, 740, zf); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); }
      for (let z = 1; z < zf; z += .22) { c.fillStyle = 'rgba(200,180,120,.12)'; const p = pr(-560, 740, z), q = pr(560, 740, z); for (let x = p[0]; x < q[0]; x += 40 / z) { c.beginPath(); c.arc(x, p[1], 3 / z, 0, 7); c.fill(); } } c.restore(); }
    // indirect light coves and downlights in the ceiling
    for (const sd of [-1, 1]) { const p = pr(sd * 640, -470, zn), q = pr(sd * 640, -470, zf); c.save(); c.globalCompositeOperation = 'screen'; c.strokeStyle = 'rgba(255,230,180,.55)'; c.lineWidth = 10; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); c.restore();
      for (let z = 1.1; z < zf; z += .34) { const [x, y] = pr(sd * 320, -470, z); c.fillStyle = '#fff6dc'; c.beginPath(); c.ellipse(x, y, 16 / z, 6 / z, 0, 0, 7); c.fill(); gl(c, x, y, 90 / z, '255,230,180', .5); }
      for (let z = 1.2; z < zf; z += .5) { const a = pr(sd * 1000, -400, z), b = pr(sd * 1000, -400, z + .02), d = pr(sd * 860, -430, z); c.strokeStyle = 'rgba(120,100,80,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(d[0], d[1]); c.stroke(); } }
    // wood-veneer side ledges under the windows
    const veneer = (pts, light) => { const xs = pts.map(p => p[0]); const g = c.createLinearGradient(Math.min(...xs), 0, Math.max(...xs), 0); g.addColorStop(0, light ? '#9a5a2e' : '#5a2e14'); g.addColorStop(.5, light ? '#c07a40' : '#7a3e1c'); g.addColorStop(1, light ? '#8a4a22' : '#4a240e'); c.fillStyle = g; poly(c, pts); c.fill();
      c.save(); poly(c, pts); c.clip(); c.strokeStyle = 'rgba(60,24,8,.25)'; c.lineWidth = 2; const ys = pts.map(p => p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys); for (let k = 0; k < 14; k++) { const yy = y0 + (y1 - y0) * k / 14; c.beginPath(); c.moveTo(Math.min(...xs), yy); c.bezierCurveTo(Math.min(...xs) + 200, yy + r.range(-8, 8), Math.max(...xs) - 200, yy + r.range(-8, 8), Math.max(...xs), yy); c.stroke(); } c.restore(); };
    for (const sd of [-1, 1]) { veneer([pr(sd * 1265, 280, zn), pr(sd * 1130, 280, zn), pr(sd * 1130, 280, zf), pr(sd * 1265, 280, zf)], true); veneer([pr(sd * 1130, 280, zn), pr(sd * 1130, 330, zn), pr(sd * 1130, 330, zf), pr(sd * 1130, 280, zf)], false);
      const p = pr(sd * 1130, 282, zn), q = pr(sd * 1130, 282, zf); c.strokeStyle = 'rgba(230,190,110,.8)'; c.lineWidth = 3; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); }
    // lower wall: leather panel seams, brass trim and a walnut kick strip at the floor
    for (const sd of [-1, 1]) { for (let z = 1.0; z < zf; z += .3) { const a = pr(sd * 1130, 330, z), b = pr(sd * 1000, 740, z); c.strokeStyle = 'rgba(90,70,50,.28)'; c.lineWidth = 3 / z; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.strokeStyle = 'rgba(255,250,235,.25)'; c.beginPath(); c.moveTo(a[0] + 3, a[1]); c.lineTo(b[0] + 3, b[1]); c.stroke(); }
      veneer([pr(sd * 1000, 740, zn), pr(sd * 1030, 690, zn), pr(sd * 1030, 690, zf), pr(sd * 1000, 740, zf)], false);
      const p = pr(sd * 1030, 690, zn), q = pr(sd * 1030, 690, zf); c.strokeStyle = 'rgba(230,190,110,.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke();
      const a2 = pr(sd * 1290, -280, zn), b2 = pr(sd * 1290, -280, zf); c.strokeStyle = 'rgba(200,170,110,.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(a2[0], a2[1]); c.lineTo(b2[0], b2[1]); c.stroke(); }
    // oval windows with sky and clouds
    const win = (sd, z0) => { const z1 = z0 + .28, oval = (rs) => { c.beginPath(); for (let k = 0; k <= 40; k++) { const a = k / 40 * 6.283, z = (z0 + z1) / 2 + Math.cos(a) * (z1 - z0) / 2 * rs, yw = -90 + Math.sin(a) * 125 * rs, [x, y] = pr(sd * 1290, yw, z); k ? c.lineTo(x, y) : c.moveTo(x, y); } c.closePath(); };
      oval(1.28); c.fillStyle = '#efe6d2'; c.fill(); c.strokeStyle = 'rgba(120,100,80,.4)'; c.lineWidth = 2; c.stroke(); oval(1.0); c.fillStyle = '#b8ac96'; c.fill();
      oval(.86); c.save(); c.clip(); const [cx, cy] = pr(sd * 1290, -90, (z0 + z1) / 2), hgt = 260 / z0; vg(c, cx - 200, cy - hgt / 2, 400, hgt, [[0, '#2f6fc0'], [.6, '#7ab0e4'], [1, '#d8ecf8']]);
      for (let i = 0; i < 6; i++) { const x = cx + r.range(-80, 80) / z0, y = cy + r.range(-10, 60) / z0, s = r.range(20, 44) / z0; c.fillStyle = 'rgba(255,255,255,.92)'; for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(x + (k - 1.5) * s * .7, y - (k % 2) * s * .3, s * .55, 0, 7); c.fill(); } c.fillStyle = 'rgba(170,190,215,.5)'; c.fillRect(x - s * 1.4, y + s * .1, s * 2.8, s * .3); }
      c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(cx - 200, cy - hgt / 2, 400, hgt * .12); c.restore();
      // pulled-down shade at the top of the oval
      oval(.86); c.save(); c.clip(); const [, ty] = pr(sd * 1290, -215, (z0 + z1) / 2); c.fillStyle = '#ddd2bc'; c.fillRect(cx - 200, ty - 40, 400, 40 + 30 / z0); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(cx - 200, ty + 30 / z0 - 4, 400, 4); c.restore();
      gl(c, cx, cy, 240 / z0, '200,225,255', .35); gl(c, pr(sd * 1180, 280, (z0 + z1) / 2)[0], pr(sd * 1180, 280, (z0 + z1) / 2)[1], 180 / z0, '255,245,220', .35); };
    for (const sd of [-1, 1]) for (const z of [2.45, 2.0, 1.55, 1.1]) win(sd, z);
    // back bulkhead with galley
    { const bp = []; for (const p of prof) bp.push(pr(p[0], p[1], zf)); for (const p of prof.slice().reverse()) bp.push(pr(-p[0], p[1], zf)); veneer(bp, false);
      const [gx0, gy0] = pr(-420, -400, zf), [gx1, gy1] = pr(420, 740, zf); c.fillStyle = '#d8ccb4'; c.fillRect(gx0, gy0, gx1 - gx0, gy1 - gy0);
      const [, uy1] = pr(0, -160, zf), [, cty] = pr(0, 330, zf); veneer([[gx0, gy0], [gx1, gy0], [gx1, uy1], [gx0, uy1]], true); for (let k = 1; k < 3; k++) { c.fillStyle = 'rgba(40,16,4,.5)'; c.fillRect(gx0 + (gx1 - gx0) * k / 3 - 1, gy0, 2, uy1 - gy0); c.fillStyle = '#e0c070'; c.fillRect(gx0 + (gx1 - gx0) * k / 3 - 10, uy1 - 14, 6, 10); }
      vg(c, gx0, uy1, gx1 - gx0, cty - uy1, [[0, '#cfc6b4'], [1, '#e8e0d0']]); c.fillStyle = 'rgba(255,255,255,.25)'; for (let k = 0; k < 5; k++) c.fillRect(gx0 + r() * (gx1 - gx0), uy1, 2, cty - uy1);
      c.fillStyle = '#2a2420'; rr(c, gx0 + 20, cty - 70, 60, 70, 4); c.fill(); c.fillStyle = '#a8aeb4'; c.fillRect(gx0 + 28, cty - 60, 44, 20); c.fillStyle = '#c8ccd0'; rr(c, gx0 + 110, cty - 56, 26, 56, 6); c.fill(); for (let k = 0; k < 4; k++) { c.fillStyle = 'rgba(220,235,245,.7)'; c.fillRect(gx0 + 160 + k * 22, cty - 30, 14, 30); }
      veneer([[gx0 - 6, cty], [gx1 + 6, cty], [gx1 + 6, cty + 12], [gx0 - 6, cty + 12]], true); veneer([[gx0, cty + 12], [gx1, cty + 12], [gx1, gy1], [gx0, gy1]], false); c.fillStyle = 'rgba(40,16,4,.6)'; c.fillRect((gx0 + gx1) / 2 - 1, cty + 12, 2, gy1 - cty - 12); for (const hx of [(gx0 + gx1) / 2 - 16, (gx0 + gx1) / 2 + 10]) { c.fillStyle = '#e0c070'; c.fillRect(hx, cty + 40, 6, 22); }
      for (const x of [gx0 + 50, (gx0 + gx1) / 2, gx1 - 50]) { gl(c, x, gy0 + 4, 60, '255,230,180', .6); cone(c, x, gy0 + 4, 10, 80, uy1 - gy0 + 160, '255,230,180', .15); }
      // bulkhead screen (abstract route line) and a curtain at the right
      const [sx0, sy0] = pr(-1000, -300, zf), [sx1, sy1] = pr(-560, -60, zf); c.fillStyle = '#121418'; c.fillRect(sx0 - 6, sy0 - 6, sx1 - sx0 + 12, sy1 - sy0 + 12); vg(c, sx0, sy0, sx1 - sx0, sy1 - sy0, [[0, '#0c2a50'], [1, '#18406a']]); c.strokeStyle = 'rgba(255,220,120,.9)'; c.lineWidth = 2; c.beginPath(); c.moveTo(sx0 + 14, sy1 - 18); c.quadraticCurveTo((sx0 + sx1) / 2, sy0 - 10, sx1 - 16, sy0 + 26); c.stroke(); c.fillStyle = '#ffffff'; c.beginPath(); c.arc((sx0 + sx1) / 2 + 10, sy0 + 22, 4, 0, 7); c.fill(); gl(c, (sx0 + sx1) / 2, (sy0 + sy1) / 2, 100, '80,140,255', .3);
      const [cx0, cy0] = pr(560, -400, zf), [cx1, cy1] = pr(1000, 740, zf); for (let x = cx0; x < cx1; x += 12) { c.fillStyle = Math.floor((x - cx0) / 12) % 2 ? '#c8b890' : '#b0a078'; c.fillRect(x, cy0, 12, cy1 - cy0); } c.fillStyle = '#e0c070'; c.fillRect(cx0 - 4, cy0 - 6, cx1 - cx0 + 8, 6); }
    // seats: club four at the back, forward pair facing the camera
    const cream = '#e4d4b2';
    const seatBack = (xw, z) => { const k = 1.9 / z, [sx, sy] = pr(xw, 740, z); shadow(c, sx, sy, 150 * k, 18 * k, .5); c.fillStyle = '#3a3026'; c.fillRect(sx - 90 * k, sy - 70 * k, 180 * k, 70 * k);
      const g = c.createLinearGradient(sx - 115 * k, 0, sx + 115 * k, 0); g.addColorStop(0, P2.rgb(P2.shade(cream, -.32))); g.addColorStop(.4, P2.rgb(P2.shade(cream, .1))); g.addColorStop(1, P2.rgb(P2.shade(cream, -.4))); c.fillStyle = g; rr(c, sx - 112 * k, sy - 300 * k, 224 * k, 240 * k, 34 * k); c.fill();
      c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(sx - 2 * k, sy - 290 * k, 4 * k, 220 * k); c.fillStyle = '#f6f2ea'; rr(c, sx - 80 * k, sy - 296 * k, 160 * k, 56 * k, 10 * k); c.fill(); c.fillStyle = 'rgba(0,0,0,.1)'; c.fillRect(sx - 80 * k, sy - 246 * k, 160 * k, 6 * k);
      for (const s2 of [-1, 1]) { c.fillStyle = P2.rgb(P2.shade(cream, -.2)); rr(c, sx + s2 * 112 * k - (s2 > 0 ? 10 : 30) * k, sy - 170 * k, 40 * k, 110 * k, 14 * k); c.fill(); } };
    const seatFront = (xw, z) => { const [sx, sy] = pr(xw, 740, z); armchair(c, sx, sy, 1.9 / z, cream, '255,236,200'); };
    const table = (sd, z0, z1) => { const top = [pr(sd * 1240, 407, z0), pr(sd * 560, 407, z0), pr(sd * 560, 407, z1), pr(sd * 1240, 407, z1)]; const [lx, ly0] = pr(sd * 880, 430, (z0 + z1) / 2), [, ly1] = pr(sd * 880, 740, (z0 + z1) / 2);
      c.fillStyle = '#2a1c12'; c.fillRect(lx - 10 / z0, ly0, 20 / z0, ly1 - ly0); veneer(top, true); veneer([top[0], top[1], [top[1][0], top[1][1] + 18 / z0], [top[0][0], top[0][1] + 18 / z0]], false);
      const [gx, gy] = pr(sd * 760, 407, (z0 * .6 + z1 * .4)); c.fillStyle = 'rgba(220,235,245,.6)'; c.fillRect(gx - 7 / z0, gy - 40 / z0, 14 / z0, 40 / z0); c.fillStyle = 'rgba(220,150,60,.6)'; c.fillRect(gx - 6 / z0, gy - 18 / z0, 12 / z0, 16 / z0); };
    for (const sd of [-1, 1]) { seatFront(sd * 820, 2.4); table(sd, 1.98, 2.28); seatBack(sd * 820, 1.85); }
    for (const sd of [-1, 1]) seatFront(sd * 820, 1.39);
    // sun patches on the front seats from the near windows
    gl(c, 600, 900, 220, '255,240,210', .25); gl(c, 1960, 900, 220, '255,240,210', .25);
    // near arch frame (walnut with brass inlay)
    { const np = []; for (const p of prof.slice().reverse()) np.push(pr(-p[0], p[1], .82)); for (const p of prof) np.push(pr(p[0], p[1], .82)); c.save(); c.beginPath(); c.rect(0, 0, W, H); np.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.clip('evenodd');
      vg(c, 0, 0, W, 900, [[0, '#3a1c0c'], [1, '#6a3818']]); P2.fillStrokes(c, r, [0, 0, W, 900], () => true, { n: 2500, len: [60, 200], w: [3, 8], ang: 0, angJ: .1, al: .2, colFn: () => P2.jitter('#5a2e14', r, 14) }); c.restore();
      c.strokeStyle = '#d8b060'; c.lineWidth = 5; c.beginPath(); np.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); }
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(255,220,160,.35)'], [.6, 'rgba(255,200,140,.2)'], [1, 'rgba(40,40,70,.4)']]); c.restore();
    gl(c, 1280, 700, 900, '255,225,180', .12);
    done(c, r, W, H, P, { vig: .45 }); },
});
})();
