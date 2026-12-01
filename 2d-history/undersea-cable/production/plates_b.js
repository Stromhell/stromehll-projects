// UC plate set B (people places). Paint: node shared/p2/paint.js undersea-cable/production/plates_b.js undersea-cable/production/plates ship_deck
// Helper header copied from jack-doherty/production/plates_a.js.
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

// ---- A-set helpers ----
// clustered leafy dabs for tree canopies / bushes
const leaves = (c, r, x, y, rx, ry, cols, n = 900, s = 1, lit = null) => { for (let i = 0; i < n; i++) { const a = r() * 6.283, d = Math.sqrt(r()), px = x + Math.cos(a) * rx * d, py = y + Math.sin(a) * ry * d, up = (y - py) / ry;
  c.fillStyle = P2.rgb(P2.shade(P2.jitter(r.pick(cols), r, 14), up * .18 + r.range(-.12, .08))); c.beginPath(); c.ellipse(px, py, r.range(6, 16) * s, r.range(4, 9) * s, r() * 3, 0, 7); c.fill(); }
  if (lit) { for (let i = 0; i < n * .25; i++) { const a = r.range(3.6, 5.8), d = Math.sqrt(r()) , px = x + Math.cos(a) * rx * d, py = y + Math.sin(a) * ry * d; c.fillStyle = `rgba(${lit},${r.range(.25, .6)})`; c.beginPath(); c.ellipse(px, py, r.range(4, 10) * s, r.range(3, 6) * s, r() * 3, 0, 7); c.fill(); } } };
const trunk = (c, x, base, top, w, col) => { const g = c.createLinearGradient(x - w, 0, x + w, 0); g.addColorStop(0, P2.rgb(P2.shade(col, -.35))); g.addColorStop(.4, P2.rgb(P2.shade(col, .15))); g.addColorStop(1, P2.rgb(P2.shade(col, -.45))); c.fillStyle = g; poly(c, [[x - w, base], [x + w, base], [x + w * .45, top], [x - w * .45, top]]); c.fill(); };
const stoneBlocks = (c, r, x, y, w, h, base, bw = 120, bh = 60) => { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = P2.rgb(P2.shade(base, -.35)); c.fillRect(x, y, w, h);
  for (let j = 0, yy = y; yy < y + h; j++, yy += bh) for (let xx = x - (j % 2 ? bw / 2 : 0) - r() * 20; xx < x + w; xx += bw * r.range(.8, 1.2)) { c.fillStyle = P2.rgb(P2.shade(P2.jitter(base, r, 10), r.range(-.14, .06))); c.fillRect(xx + 3, yy + 3, bw - 5, bh - 5); c.fillStyle = 'rgba(255,255,255,.06)'; c.fillRect(xx + 3, yy + 3, bw - 5, 4); } c.restore(); };
const car = (c, x, fy, w, col, o = {}) => { const h = w * .36; shadow(c, x + w / 2, fy, w * .6, 22, .6); const dk = P2.rgb(P2.shade(col, -.4)), lt = P2.rgb(P2.shade(col, .25));
  let g = c.createLinearGradient(0, fy - h, 0, fy); g.addColorStop(0, lt); g.addColorStop(.5, P2.rgb(col)); g.addColorStop(1, dk); c.fillStyle = g; c.beginPath(); c.moveTo(x, fy - h * .2); c.lineTo(x + w * .02, fy - h * .55); c.lineTo(x + w * .2, fy - h * .6); c.lineTo(x + w * .32, fy - h); c.lineTo(x + w * .72, fy - h); c.lineTo(x + w * .84, fy - h * .6); c.lineTo(x + w * .99, fy - h * .52); c.lineTo(x + w, fy - h * .2); c.closePath(); c.fill();
  c.fillStyle = o.glass || '#2a3440'; poly(c, [[x + w * .34, fy - h * .94], [x + w * .51, fy - h * .94], [x + w * .51, fy - h * .62], [x + w * .23, fy - h * .62]]); c.fill(); poly(c, [[x + w * .53, fy - h * .94], [x + w * .7, fy - h * .94], [x + w * .8, fy - h * .62], [x + w * .53, fy - h * .62]]); c.fill();
  c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(x + w * .05, fy - h * .54, w * .9, 4); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + w * .52, fy - h * .62); c.lineTo(x + w * .52, fy - h * .2); c.stroke();
  for (const wx of [x + w * .2, x + w * .8]) { c.fillStyle = '#0c0c0e'; c.beginPath(); c.arc(wx, fy - h * .14, h * .26, 0, 7); c.fill(); c.fillStyle = '#7a7c82'; c.beginPath(); c.arc(wx, fy - h * .14, h * .12, 0, 7); c.fill(); }
  c.fillStyle = o.tail || '#ff3020'; c.fillRect(x + 2, fy - h * .48, 10, h * .12); c.fillStyle = '#fff4d0'; c.fillRect(x + w - 12, fy - h * .48, 10, h * .1); if (o.roof) o.roof(x, fy - h, w); };
const fog = (c, r, y0, y1, col, n, a) => { for (let i = 0; i < n; i++) { const x = r() * c.canvas.width, y = r.range(y0, y1), w = r.range(200, 600); c.save(); c.translate(x, y); c.scale(1, .22); gl(c, 0, 0, w, col, a * r.range(.6, 1.4)); c.restore(); } };
const pine = (c, r, x, base, h, col, lit) => { const w = h * .22; c.fillStyle = P2.rgb(P2.shade(col, -.3)); c.fillRect(x - h * .012, base - h * .3, h * .024, h * .3);
  for (let k = 0; k < 14; k++) { const t = k / 14, y = base - h * .15 - (h * .85) * t, ww = w * (1 - t) + 6; c.fillStyle = P2.rgb(P2.shade(P2.jitter(col, r, 8), -.1 + t * .1)); c.beginPath(); c.moveTo(x - ww, y + h * .05); c.quadraticCurveTo(x - ww * .3, y - h * .02, x, y - h * .08); c.quadraticCurveTo(x + ww * .3, y - h * .02, x + ww, y + h * .05); c.closePath(); c.fill();
    if (lit) { c.fillStyle = `rgba(${lit},.12)`; c.beginPath(); c.moveTo(x, y - h * .08); c.quadraticCurveTo(x + ww * .3, y - h * .02, x + ww, y + h * .05); c.lineTo(x + ww * .5, y + h * .04); c.fill(); } } };

// ---- GM A-set helpers ----
const tex = (c, r, x, y, w, h, col, n = 3000, o = {}) => P2.fillStrokes(c, r, [x, y, w, h], o.inside || (() => true), { n, len: o.len || [30, 110], w: o.w || [4, 10], ang: o.ang ?? 0, angJ: o.angJ ?? .06, al: o.al ?? .16, colFn: () => P2.shade(P2.jitter(col, r, o.j ?? 12), r.range(-.12, .1)) });
// sea band with horizontal glints
const sea = (c, r, y0, y1, top, bot, glint = '255,240,200', n = 900, gx = null) => { vg(c, 0, y0, c.canvas.width, y1 - y0, [[0, top], [1, bot]]); const W = c.canvas.width;
  for (let i = 0; i < n; i++) { const t = Math.pow(r(), 1.3), y = y0 + t * (y1 - y0), x = gx === null ? r() * W : gx + r.gauss() * (120 + t * 500), L = r.range(10, 60) * (.4 + t * 2); c.fillStyle = `rgba(${glint},${r.range(.08, .4) * (gx === null ? .6 : 1)})`; c.fillRect(x, y, L, 1.5 + t * 3); }
  for (let i = 0; i < n * .5; i++) { const t = r(), y = y0 + t * (y1 - y0); c.fillStyle = `rgba(0,20,40,${r.range(.04, .12)})`; c.fillRect(r() * W, y, r.range(20, 120) * (.4 + t * 2), 2 + t * 4); } };
// arched opening path
const archPath = (c, x, y, w, h, pointed = false) => { c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + w / 2); if (pointed) { c.quadraticCurveTo(x, y + w * .05, x + w / 2, y - w * .12); c.quadraticCurveTo(x + w, y + w * .05, x + w, y + w / 2); } else c.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w, y + h); c.closePath(); };
// lattice screen (mashrabiya) in a box
const lattice = (c, x, y, w, h, col, s = 26) => { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = 'rgba(20,10,5,.55)'; c.fillRect(x, y, w, h); c.strokeStyle = col; c.lineWidth = s * .28;
  for (let yy = y; yy < y + h + s; yy += s) for (let xx = x; xx < x + w + s; xx += s) { c.beginPath(); c.arc(xx, yy, s * .42, 0, 7); c.stroke(); c.beginPath(); c.moveTo(xx - s / 2, yy); c.lineTo(xx + s / 2, yy); c.moveTo(xx, yy - s / 2); c.lineTo(xx, yy + s / 2); c.stroke(); } c.restore(); c.strokeStyle = P2.rgb(P2.shade(col, -.3)); c.lineWidth = 8; c.strokeRect(x, y, w, h); };
// date palm with straight-ish trunk and lit fronds
const dpalm = (c, r, x, base, h, lean, dark = '#2a2418', frond = ['#3a5a2a', '#2c4a22', '#4a6a30'], lit = null) => { const tx = x + lean, ty = base - h; c.lineCap = 'round';
  for (let i = 0; i <= 50; i++) { const t = i / 50, px = x + lean * t * t, py = base - h * t, w = (26 - 10 * t) * h / 700; c.strokeStyle = i % 3 ? dark : P2.rgb(P2.shade(dark, .12)); c.lineWidth = h / 50 + 3; c.beginPath(); c.moveTo(px - w, py); c.lineTo(px + w, py + 3); c.stroke(); }
  for (let f = 0; f < 16; f++) { const a = -Math.PI / 2 + (f / 15 - .5) * Math.PI * 1.95 + r.gauss() * .12, L = r.range(.26, .36) * h; const pts = []; for (let k = 0; k <= 16; k++) { const t = k / 16; pts.push([tx + Math.cos(a) * L * t, ty + Math.sin(a) * L * t + t * t * L * .55]); }
    for (let k = 1; k < 16; k++) { const [px, py] = pts[k], [qx, qy] = pts[k - 1], ang = Math.atan2(py - qy, px - qx), ll = (1 - k / 18) * L * .2; for (const sd of [-1, 1]) { c.strokeStyle = P2.rgb(P2.shade(P2.jitter(r.pick(frond), r, 10), r.range(-.1, .1))); c.lineWidth = Math.max(2, h / 220); c.beginPath(); c.moveTo(px, py); c.lineTo(px + Math.cos(ang + sd * 1.2) * ll, py + Math.sin(ang + sd * 1.2) * ll + ll * .45); c.stroke(); } }
    c.strokeStyle = frond[1]; c.lineWidth = Math.max(2, h / 180); c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
    if (lit) { c.strokeStyle = `rgba(${lit},.35)`; c.lineWidth = Math.max(1, h / 300); c.beginPath(); pts.slice(0, 10).forEach((p, i) => i ? c.lineTo(p[0], p[1] - 2) : c.moveTo(p[0], p[1] - 2)); c.stroke(); } }
  c.fillStyle = '#6a3a14'; for (let i = 0; i < 10; i++) { c.beginPath(); c.arc(tx + r.range(-.04, .04) * h, ty + r.range(.01, .05) * h, h / 160 + 2, 0, 7); c.fill(); } };
// lateen-rigged dhow, side view, waterline at (x,y), length L
const dhow = (c, r, x, y, L, dir = 1, sail = '#efe2c4', hull = '#6a4224') => { const s = L / 400; c.save(); c.translate(x, y); c.scale(dir, 1);
  c.fillStyle = 'rgba(0,30,40,.25)'; c.beginPath(); c.ellipse(0, 4 * s, L * .55, 8 * s, 0, 0, 7); c.fill();
  const g = c.createLinearGradient(0, -50 * s, 0, 0); g.addColorStop(0, P2.rgb(P2.shade(hull, .25))); g.addColorStop(1, P2.rgb(P2.shade(hull, -.35))); c.fillStyle = g;
  c.beginPath(); c.moveTo(-L * .5, -58 * s); c.lineTo(-L * .42, -40 * s); c.quadraticCurveTo(-L * .3, 2 * s, -L * .05, 0); c.quadraticCurveTo(L * .35, 0, L * .58, -72 * s); c.lineTo(L * .5, -50 * s); c.lineTo(-L * .38, -46 * s); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,230,190,.35)'; c.lineWidth = 3 * s; c.beginPath(); c.moveTo(-L * .44, -48 * s); c.lineTo(L * .52, -54 * s); c.stroke(); c.strokeStyle = 'rgba(0,0,0,.25)'; for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(-L * .4, -46 * s + k * 10 * s); c.quadraticCurveTo(0, -38 * s + k * 10 * s, L * .45, -54 * s + k * 9 * s); c.stroke(); }
  c.strokeStyle = '#3a2614'; c.lineWidth = 6 * s; c.beginPath(); c.moveTo(0, -50 * s); c.lineTo(8 * s, -330 * s); c.stroke();
  c.lineWidth = 4 * s; c.beginPath(); c.moveTo(-L * .42, -110 * s); c.lineTo(L * .42, -380 * s); c.stroke();
  const sg = c.createLinearGradient(-L * .4, 0, L * .4, 0); sg.addColorStop(0, P2.rgb(P2.shade(sail, -.25))); sg.addColorStop(.6, sail); sg.addColorStop(1, P2.rgb(P2.shade(sail, -.1))); c.fillStyle = sg;
  c.beginPath(); c.moveTo(-L * .4, -114 * s); c.quadraticCurveTo(L * .05, -230 * s, L * .4, -374 * s); c.quadraticCurveTo(L * .18, -170 * s, -L * .02, -70 * s); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(120,90,60,.35)'; c.lineWidth = 2 * s; for (let k = 1; k < 5; k++) { c.beginPath(); c.moveTo(-L * .4 + k * L * .08, -114 * s - k * 52 * s); c.lineTo(-L * .02 + k * L * .02, -70 * s - k * 22 * s); c.stroke(); } c.restore(); };
// mud-brick block with soft texture + small dark windows
const mudHouse = (c, r, x, base, w, h, col, o = {}) => { ENV.box(c, r, x, base - h, w, h, col, { density: 60, top: .08, bot: -.18 }); c.fillStyle = P2.rgb(P2.shade(col, -.12)); c.fillRect(x - 6, base - h - 10, w + 12, 14);
  if (o.cren !== false) for (let k = x; k < x + w - 10; k += 34) { c.fillStyle = P2.rgb(P2.shade(col, .04)); c.beginPath(); c.moveTo(k, base - h - 10); c.lineTo(k + 10, base - h - 34); c.lineTo(k + 20, base - h - 10); c.fill(); }
  c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(x + w - w * .12, base - h, w * .12, h);
  const nw = Math.max(1, Math.floor(w / 110)); for (let i = 0; i < nw; i++) { const wx = x + (i + .5) * w / nw - 14; c.fillStyle = '#3a2416'; c.fillRect(wx, base - h * .7, 28, 38); if (o.lit) { c.fillStyle = `rgba(${o.lit},.85)`; c.fillRect(wx + 4, base - h * .7 + 4, 20, 30); gl(c, wx + 14, base - h * .7 + 18, 60, o.lit, .4); } }
  for (let i = 0; i < 4; i++) { c.fillStyle = '#5a3a1e'; c.fillRect(x + 20 + r() * (w - 40), base - h + 18, 22, 8); } };
// wind tower (barjeel)
const windTower = (c, r, x, base, w, h, col) => { mudHouse(c, r, x - w * .1, base, w * 1.2, h * .45, col); ENV.box(c, r, x, base - h, w, h * .55, col, { density: 50, top: .1, bot: -.1 });
  for (let k = 0; k < 3; k++) { const wx = x + 14 + k * (w - 28) / 3; c.fillStyle = '#2a1a10'; c.fillRect(wx + 4, base - h + 30, (w - 28) / 3 - 8, h * .38); }
  c.fillStyle = P2.rgb(P2.shade(col, .1)); c.fillRect(x - 10, base - h - 14, w + 20, 18); for (let k = x - 10; k < x + w + 10; k += 24) { c.beginPath(); c.moveTo(k, base - h - 14); c.lineTo(k + 12, base - h - 36); c.lineTo(k + 24, base - h - 14); c.fill(); } };
// marble floor with veins
const marble = (c, r, y0, y1, col, tile = 260, vx = 1280) => { const W = c.canvas.width; vg(c, 0, y0, W, y1 - y0, [[0, P2.rgb(P2.shade(col, -.12))], [1, P2.rgb(P2.shade(col, .05))]]);
  for (let i = 0; i < 160; i++) { const y = r.range(y0, y1), x = r() * W; c.strokeStyle = `rgba(120,110,100,${r.range(.05, .14)})`; c.lineWidth = r.range(1, 3); c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + r.range(-80, 80), y + r.range(-10, 10), x + r.range(-160, 160), y + r.range(-14, 14), x + r.range(-260, 260), y + r.range(-20, 20)); c.stroke(); }
  persLines(c, y0, y1, vx, 6, 'rgba(90,70,50,.18)', 2); };
const torch = (c, r, x, y, s = 1) => { c.fillStyle = '#2a1a0e'; c.fillRect(x - 7 * s, y, 14 * s, 70 * s); c.fillStyle = '#4a3016'; c.beginPath(); c.moveTo(x - 22 * s, y); c.lineTo(x + 22 * s, y); c.lineTo(x + 12 * s, y + 26 * s); c.lineTo(x - 12 * s, y + 26 * s); c.fill();
  gl(c, x, y - 30 * s, 420 * s, '255,150,60', .45); gl(c, x, y - 30 * s, 120 * s, '255,200,120', .7); for (let k = 0; k < 3; k++) { c.fillStyle = ['#ff7a20', '#ffb040', '#fff0b0'][k]; c.beginPath(); c.moveTo(x - (22 - k * 7) * s, y); c.quadraticCurveTo(x - (20 - k * 6) * s, y - (40 - k * 8) * s, x + r.range(-4, 4) * s, y - (80 - k * 20) * s); c.quadraticCurveTo(x + (20 - k * 6) * s, y - (40 - k * 8) * s, x + (22 - k * 7) * s, y); c.fill(); } };
const chandelier = (c, x, y, s = 1, col = '255,220,150') => { c.strokeStyle = '#8a6a2a'; c.lineWidth = 4 * s; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, y - 60 * s); c.stroke(); gl(c, x, y, 420 * s, col, .4);
  for (let t = 0; t < 3; t++) { const rw = (150 - t * 40) * s, yy = y - 40 * s + t * 50 * s; c.strokeStyle = '#d8b050'; c.lineWidth = 5 * s; c.beginPath(); c.ellipse(x, yy, rw, rw * .22, 0, 0, Math.PI); c.stroke();
    for (let k = 0; k < 9 - t * 2; k++) { const a = Math.PI * (k + .5) / (9 - t * 2), px = x + Math.cos(a) * rw, py = yy + Math.sin(a) * rw * .22; c.fillStyle = '#fff6d8'; c.fillRect(px - 3 * s, py - 22 * s, 6 * s, 20 * s); gl(c, px, py - 26 * s, 40 * s, '255,230,170', .8); c.fillStyle = 'rgba(230,240,255,.7)'; c.beginPath(); c.moveTo(px, py); c.lineTo(px - 5 * s, py + 22 * s); c.lineTo(px + 5 * s, py + 22 * s); c.fill(); } }
  for (let k = 0; k < 14; k++) { const a = k / 14 * 6.28; c.fillStyle = 'rgba(240,250,255,.6)'; c.beginPath(); c.arc(x + Math.cos(a) * 50 * s, y + 70 * s + Math.sin(a) * 10 * s, 5 * s, 0, 7); c.fill(); } c.fillStyle = '#d8b050'; c.beginPath(); c.arc(x, y + 90 * s, 16 * s, 0, 7); c.fill(); };
const dallah = (c, x, base, s = 1) => { const g = c.createLinearGradient(x - 30 * s, 0, x + 30 * s, 0); g.addColorStop(0, '#6a4a14'); g.addColorStop(.4, '#f0c860'); g.addColorStop(1, '#5a3a10'); c.fillStyle = g;
  c.beginPath(); c.moveTo(x - 30 * s, base); c.quadraticCurveTo(x - 36 * s, base - 50 * s, x - 14 * s, base - 70 * s); c.lineTo(x - 10 * s, base - 100 * s); c.lineTo(x + 10 * s, base - 100 * s); c.lineTo(x + 14 * s, base - 70 * s); c.quadraticCurveTo(x + 36 * s, base - 50 * s, x + 30 * s, base); c.fill();
  c.beginPath(); c.moveTo(x - 16 * s, base - 108 * s); c.lineTo(x + 16 * s, base - 108 * s); c.lineTo(x, base - 132 * s); c.fill(); c.strokeStyle = '#c89a40'; c.lineWidth = 6 * s; c.beginPath(); c.moveTo(x - 26 * s, base - 40 * s); c.quadraticCurveTo(x - 70 * s, base - 80 * s, x - 60 * s, base - 120 * s); c.stroke(); c.beginPath(); c.moveTo(x + 22 * s, base - 30 * s); c.quadraticCurveTo(x + 50 * s, base - 70 * s, x + 30 * s, base - 95 * s); c.stroke(); };
const cushion = (c, x, y, w, h, col, trim = '#d8b050') => { const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, P2.rgb(P2.shade(col, .22))); g.addColorStop(1, P2.rgb(P2.shade(col, -.35))); c.fillStyle = g; rr(c, x, y, w, h, Math.min(h, w) * .25); c.fill(); c.strokeStyle = trim; c.lineWidth = 3; rr(c, x + 6, y + 6, w - 12, h - 12, Math.min(h, w) * .2); c.stroke(); };
const rug = (c, r, x, y, w, h, base, bord) => { c.fillStyle = bord; c.fillRect(x, y, w, h); c.fillStyle = base; c.fillRect(x + w * .05, y + h * .1, w * .9, h * .8); c.strokeStyle = 'rgba(240,210,140,.5)'; c.lineWidth = 3;
  for (let k = 0; k < 7; k++) { const cx = x + w * (.12 + k * .126), cy = y + h / 2; c.beginPath(); c.moveTo(cx - w * .05, cy); c.lineTo(cx, cy - h * .3); c.lineTo(cx + w * .05, cy); c.lineTo(cx, cy + h * .3); c.closePath(); c.stroke(); } tex(c, r, x, y, w, h, base, 600, { len: [10, 30], w: [2, 4], al: .12 }); };

// ---- WN A-set helpers ----
// generic trading card: coloured border, abstract silhouette or star
const tcard = (c, r, x, y, w, rot = 0, o = {}) => { const h = w * 1.4; c.save(); c.translate(x, y); c.rotate(rot); const bc = o.col || r.pick(['#d83a3a', '#2a6ad8', '#e8b830', '#3aa858', '#9a4ad8', '#e87a2a', '#20b8c8']);
  c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(-w / 2 + 3, -h / 2 + 4, w, h); c.fillStyle = bc; rr(c, -w / 2, -h / 2, w, h, w * .06); c.fill();
  const g = c.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, P2.rgb(P2.shade(bc, .45))); g.addColorStop(1, P2.rgb(P2.shade(bc, -.35))); c.fillStyle = g; c.fillRect(-w * .4, -h * .42, w * .8, h * .62);
  c.fillStyle = 'rgba(20,16,30,.8)'; if (r() < .7) { c.beginPath(); c.arc(0, -h * .2, w * .12, 0, 7); c.fill(); poly(c, [[-w * .22, h * .2], [-w * .14, -h * .08], [w * .14, -h * .08], [w * .22, h * .2]]); c.fill(); }
  else { c.fillStyle = 'rgba(255,250,220,.9)'; c.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rd = k % 2 ? w * .1 : w * .24; c.lineTo(Math.cos(a) * rd, -h * .11 + Math.sin(a) * rd); } c.fill(); }
  c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(-w * .36, h * .26, w * .72, h * .06); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(-w * .3, h * .36, w * .45, h * .03);
  if (o.slab) { c.strokeStyle = 'rgba(220,235,255,.7)'; c.lineWidth = 3; c.strokeRect(-w * .62, -h * .72, w * 1.24, h * 1.3); c.fillStyle = 'rgba(200,40,40,.85)'; c.fillRect(-w * .58, -h * .7, w * 1.16, h * .16); c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(-w * .4, -h * .65, w * .5, h * .05); c.fillStyle = 'rgba(230,240,255,.12)'; c.fillRect(-w * .62, -h * .72, w * .4, h * 1.3); }
  if (o.shine !== false) { c.fillStyle = 'rgba(255,255,255,.14)'; poly(c, [[-w / 2, -h / 2], [-w * .1, -h / 2], [-w / 2, h * .1]]); c.fill(); } c.restore(); };
// sealed card box (front face + top) with foil band and star burst
const cbox = (c, r, x, base, w, h, col) => { const d = Math.min(18, w * .15), dk = P2.rgb(P2.shade(col, -.45)), lt = P2.rgb(P2.shade(col, .35));
  const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, lt); g.addColorStop(.5, P2.rgb(col)); g.addColorStop(1, dk); c.fillStyle = g; c.fillRect(x, base - h, w, h);
  c.fillStyle = lt; poly(c, [[x, base - h], [x + w, base - h], [x + w - d * .4, base - h - d * .6], [x + d * .4, base - h - d * .6]]); c.fill();
  c.fillStyle = r.pick(['rgba(255,220,90,.85)', 'rgba(220,230,240,.8)', 'rgba(20,20,30,.6)']); c.fillRect(x, base - h * .35, w, h * .12);
  c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.arc(x + w * .5, base - h * .62, Math.min(w, h) * .18, 0, 7); c.fill(); c.fillStyle = P2.rgb(P2.shade(col, -.2)); c.beginPath(); c.arc(x + w * .5, base - h * .62, Math.min(w, h) * .1, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(x + w * .08, base - h + 4, w * .1, h - 8); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2; c.strokeRect(x, base - h, w, h); };
// shelf board with shadow under it
const shelf = (c, x, y, w, col = '#3a2a22', th = 18) => { c.fillStyle = P2.rgb(P2.shade(col, .25)); c.fillRect(x, y, w, 5); c.fillStyle = col; c.fillRect(x, y + 5, w, th); vg(c, x, y + th + 5, w, 40, [[0, 'rgba(0,0,0,.4)'], [1, 'rgba(0,0,0,0)']]); };
// ring light on a stand
const ringLight = (c, x, fy, top, rad, col = '255,250,240') => { shadow(c, x, fy, 110, 16, .5); c.strokeStyle = '#121216'; c.lineWidth = 6; c.lineCap = 'round'; for (const dx of [-80, 0, 80]) { c.beginPath(); c.moveTo(x, fy - 160); c.lineTo(x + dx, fy); c.stroke(); }
  c.lineWidth = 10; c.beginPath(); c.moveTo(x, fy - 160); c.lineTo(x, top + rad); c.stroke(); gl(c, x, top, rad * 3.2, col, .35); gl(c, x, top, rad * 1.4, col, .5);
  c.strokeStyle = '#1a1a20'; c.lineWidth = rad * .34; c.beginPath(); c.arc(x, top, rad, 0, 7); c.stroke(); c.strokeStyle = `rgb(${col})`; c.lineWidth = rad * .22; c.beginPath(); c.arc(x, top, rad, 0, 7); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = rad * .06; c.beginPath(); c.arc(x, top, rad, 0, 7); c.stroke(); c.fillStyle = '#16161a'; rr(c, x - 18, top - 30, 36, 60, 6); c.fill(); };
// row of books standing on a shelf
const books = (c, r, x0, x1, base, hmin, hmax, cols) => { let x = x0; while (x < x1 - 10) { const w = r.range(14, 30), h = r.range(hmin, hmax), col = P2.jitter(r.pick(cols), r, 14);
  if (r() < .06) { x += r.range(20, 50); continue; } const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, P2.rgb(P2.shade(col, .15))); g.addColorStop(1, P2.rgb(P2.shade(col, -.4))); c.fillStyle = g; c.fillRect(x, base - h, w, h);
  c.fillStyle = 'rgba(230,190,110,.6)'; c.fillRect(x + 2, base - h + h * .15, w - 4, 3); c.fillRect(x + 2, base - h * .25, w - 4, 3); if (r() < .5) { c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x + 3, base - h * .62, w - 6, h * .14); } x += w + 1; } };
// tall potted plant
const plant = (c, r, x, fy, h, pot = '#e8ece8', cols = ['#2f7a4a', '#3a9058', '#24603a', '#4aa868']) => { shadow(c, x, fy, 120, 18, .4); const pw = h * .18;
  for (let i = 0; i < 26; i++) { const a = -Math.PI / 2 + r.range(-1.1, 1.1), L = h * r.range(.45, .9), ex = x + Math.cos(a) * L * .55, ey = fy - pw * 1.3 + Math.sin(a) * L;
    c.strokeStyle = '#2a4a2a'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, fy - pw); c.quadraticCurveTo(x + (ex - x) * .3, ey + (fy - ey) * .4, ex, ey); c.stroke();
    c.fillStyle = P2.rgb(P2.shade(P2.jitter(r.pick(cols), r, 12), r.range(-.15, .15))); c.save(); c.translate(ex, ey); c.rotate(a + Math.PI / 2 + r.range(-.4, .4)); c.beginPath(); c.ellipse(0, 0, h * .05, h * .13, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(255,255,255,.15)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -h * .12); c.lineTo(0, h * .12); c.stroke(); c.restore(); }
  const g = c.createLinearGradient(x - pw, 0, x + pw, 0); g.addColorStop(0, P2.rgb(P2.shade(pot, .1))); g.addColorStop(1, P2.rgb(P2.shade(pot, -.35))); c.fillStyle = g; poly(c, [[x - pw, fy - pw * 1.3], [x + pw, fy - pw * 1.3], [x + pw * .78, fy], [x - pw * .78, fy]]); c.fill(); };
// gilded frame with an abstract painting inside
const gframe = (c, r, x, y, w, h, pal) => { const g = c.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, '#f0d070'); g.addColorStop(.5, '#9a6a20'); g.addColorStop(1, '#e0b850'); c.fillStyle = g; c.fillRect(x - 22, y - 22, w + 44, h + 44); c.fillStyle = '#5a3a10'; c.fillRect(x - 6, y - 6, w + 12, h + 12);
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); vg(c, x, y, w, h, [[0, pal[0]], [1, pal[1]]]); for (let i = 0; i < 40; i++) { c.fillStyle = P2.rgb(P2.jitter(r.pick(pal), r, 30), r.range(.3, .7)); c.beginPath(); c.ellipse(x + r() * w, y + r() * h, r.range(10, w * .25), r.range(6, h * .12), r() * 3, 0, 7); c.fill(); }
  vg(c, x, y, w, h, [[0, 'rgba(255,240,200,.15)'], [1, 'rgba(0,0,0,.3)']]); c.restore(); gl(c, x + w / 2, y - 20, w * .7, '255,220,160', .25); };


// ---- JD helpers ----
// point on a line from (x0,y0) toward vanishing point (vx,vy) at parameter t (0 near, 1 at VP)
const toVP = (x0, y0, vx, vy, t) => [x0 + (vx - x0) * t, y0 + (vy - y0) * t];
// one receding wall of supermarket shelving. side -1 left, +1 right (mirrored)
const aisleWall = (c, r, side, VX, VY, nearBase, nearTop, tEnd, W) => { const mx = x => side < 0 ? x : W - x;
  const nx = 0, levels = [0, .1, .3, .5, .7, .86];
  const pt = (t, k) => { const [x, yb] = toVP(nx, nearBase, VX, VY, t), [, yt] = toVP(nx, nearTop, VX, VY, t); return [mx(x), yb + (yt - yb) * k]; };
  // back panel of the shelving
  const g = c.createLinearGradient(mx(0), 0, mx(VX * tEnd), 0); g.addColorStop(0, '#3a4048'); g.addColorStop(1, '#6a7078'); c.fillStyle = g;
  poly(c, [pt(0, 0), pt(tEnd, 0), pt(tEnd, 1), pt(0, 1)]); c.fill();
  const pal = ['#d8342c', '#f0c020', '#2a62c8', '#3aa04a', '#f07a20', '#e8e0d0', '#8a3ac0', '#20a8c0', '#c82a6a', '#f4f4f0', '#1e2a5a', '#e85a3a', '#6ac040', '#ffd860', '#b02020'];
  for (let li = 0; li < levels.length - 1; li++) { const k0 = levels[li], k1 = levels[li + 1];
    let t = 0; while (t < tEnd) { const s = 1 - t, step = r.range(.014, .03) * (.4 + s * .6); const t1 = Math.min(tEnd, t + step);
      const fill = r.range(.72, .98), col = P2.jitter(r.pick(pal), r, 16), kt = k0 + (k1 - k0) * (li === 0 ? .9 : fill) * .92;
      const a = pt(t, k0 + .012), b = pt(t1, k0 + .012), bb = pt(t1, kt), aa = pt(t, kt);
      const cg = c.createLinearGradient(0, aa[1], 0, a[1]); cg.addColorStop(0, P2.rgb(P2.shade(col, .25))); cg.addColorStop(1, P2.rgb(P2.shade(col, -.25)));
      c.fillStyle = cg; poly(c, [a, b, bb, aa]); c.fill();
      // label band + tiny detail
      if (s > .25) { const mid = (k0 + kt) / 2; const l0 = pt(t + step * .15, mid + .01), l1 = pt(t1 - step * .15, mid + .01), l2 = pt(t1 - step * .15, mid - (kt - k0) * .18), l3 = pt(t + step * .15, mid - (kt - k0) * .18);
        c.fillStyle = r() < .5 ? 'rgba(255,255,255,.75)' : P2.rgb(P2.shade(col, -.5), .8); poly(c, [l0, l1, l2, l3]); c.fill();
        if (r() < .4) { const q = pt(t + step * .5, kt - (kt - k0) * .2); c.fillStyle = P2.rgb(P2.jitter(r.pick(pal), r, 20), .9); c.beginPath(); c.arc(q[0], q[1], 9 * s, 0, 7); c.fill(); } }
      c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = Math.max(1, 2 * s); c.beginPath(); c.moveTo(...b); c.lineTo(...bb); c.stroke();
      t = t1 + step * .04; }
    // shelf lip with price strip
    const s0 = pt(0, k0), s1 = pt(tEnd, k0), s2 = pt(tEnd, k0 + .022), s3 = pt(0, k0 + .03);
    c.fillStyle = '#c8ccd0'; poly(c, [s0, s1, s2, s3]); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)';
    const p0 = pt(0, k0 + .01), p1 = pt(tEnd, k0 + .01); c.strokeStyle = 'rgba(255,240,120,.9)'; c.lineWidth = 3; c.beginPath(); c.moveTo(...p0); c.lineTo(...p1); c.stroke();
    for (let tt = .02; tt < tEnd; tt += .05 * (1.2 - tt)) { const q = pt(tt, k0 + .014), s = 1 - tt; c.fillStyle = r() < .2 ? '#e8302a' : '#fff6c0'; c.fillRect(q[0] - 12 * s, q[1] - 8 * s, 24 * s, 14 * s); } }
  // top cap, uprights
  const c0 = pt(0, .86), c1 = pt(tEnd, .86), c2 = pt(tEnd, 1), c3 = pt(0, 1); c.fillStyle = '#4a525c'; poly(c, [c0, c1, c2, c3]); c.fill();
  for (let tt = 0; tt <= tEnd; tt += .12 * (1.1 - tt)) { const u0 = pt(tt, 0), u1 = pt(tt, 1); c.strokeStyle = '#2a3036'; c.lineWidth = 12 * (1 - tt) + 2; c.beginPath(); c.moveTo(...u0); c.lineTo(...u1); c.stroke(); c.strokeStyle = 'rgba(220,230,240,.35)'; c.lineWidth = 3 * (1 - tt) + 1; c.beginPath(); c.moveTo(u0[0] + 4, u0[1]); c.lineTo(u1[0] + 4, u1[1]); c.stroke(); }
  // overstock boxes on top cap
  for (let tt = .02; tt < tEnd - .02; tt += r.range(.03, .07) * (1.1 - tt)) { const s = 1 - tt, a = pt(tt, .865), w = r.range(50, 110) * s, h = r.range(40, 90) * s; cbox(c, r, side < 0 ? a[0] : a[0] - w, a[1], w, h, P2.jitter('#b08a5a', r, 14)); }
  // base kick plate
  const k0 = pt(0, 0), k1 = pt(tEnd, 0), k2 = pt(tEnd, .015), k3 = pt(0, .02); c.fillStyle = '#20252a'; poly(c, [k0, k1, k2, k3]); c.fill(); };
// shopping trolley side-on
const trolley = (c, x, fy, s, dir = 1) => { shadow(c, x + 150 * s * dir, fy, 200 * s, 18 * s, .5); c.strokeStyle = '#a8b0b8'; c.lineWidth = 4 * s; c.lineCap = 'round';
  const X = v => x + v * s * dir, Y = v => fy - v * s;
  for (let i = 0; i <= 12; i++) { c.beginPath(); c.moveTo(X(20 + i * 22), Y(140)); c.lineTo(X(40 + i * 21), Y(300)); c.stroke(); }
  for (const v of [140, 190, 245, 300]) { c.beginPath(); c.moveTo(X(20), Y(v)); c.lineTo(X(296), Y(v + (v - 140) * .05)); c.stroke(); }
  c.lineWidth = 7 * s; c.strokeStyle = '#7a848e'; c.beginPath(); c.moveTo(X(10), Y(140)); c.lineTo(X(300), Y(140)); c.lineTo(X(300), Y(310)); c.stroke();
  c.beginPath(); c.moveTo(X(30), Y(140)); c.lineTo(X(40), Y(30)); c.lineTo(X(280), Y(30)); c.lineTo(X(300), Y(140)); c.stroke();
  c.strokeStyle = '#c82a2a'; c.lineWidth = 12 * s; c.beginPath(); c.moveTo(X(300), Y(312)); c.lineTo(X(345), Y(330)); c.stroke();
  for (const v of [50, 270]) { c.fillStyle = '#16181c'; c.beginPath(); c.arc(X(v), Y(14), 14 * s, 0, 7); c.fill(); c.fillStyle = '#5a6068'; c.beginPath(); c.arc(X(v), Y(14), 5 * s, 0, 7); c.fill(); }
  c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2 * s; c.beginPath(); c.moveTo(X(10), Y(143)); c.lineTo(X(300), Y(143)); c.stroke(); };

// ---- UC set B extras ----
const cloudPuff = (c, r, x, y, w, h, lit, dk, n = 40) => { c.save(); c.filter = 'blur(10px)'; for (let i = 0; i < n; i++) { const px = x + r.range(-w / 2, w / 2), py = y + r.range(-h / 2, h / 3), rad = r.range(h * .45, h * .95); const g = c.createRadialGradient(px, py - rad * .3, 0, px, py, rad); g.addColorStop(0, lit); g.addColorStop(.45, dk); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.arc(px, py, rad, 0, 7); c.fill(); } c.restore(); };
const stars = (c, r, x, y, w, h, n, a = .8) => { for (let i = 0; i < n; i++) { const s = r() < .05 ? 3 : r() < .3 ? 2 : 1.2; c.fillStyle = `rgba(${r.pick(['255,255,255', '200,215,255', '255,230,200'])},${r.range(.2, a)})`; c.fillRect(x + r() * w, y + r() * h, s, s); } };
const rivets = (c, x0, x1, y, step, col = 'rgba(0,0,0,.35)') => { for (let x = x0; x < x1; x += step) { c.fillStyle = col; c.beginPath(); c.arc(x, y, 3.5, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.arc(x - 1, y - 1, 1.5, 0, 7); c.fill(); } };
const monitor = (c, x, y, w, h, glow = '90,170,255') => { c.fillStyle = '#14181e'; rr(c, x - 14, y - 14, w + 28, h + 28, 8); c.fill(); vg(c, x, y, w, h, [[0, '#0c1824'], [1, '#081018']]); c.strokeStyle = 'rgba(120,170,220,.25)'; c.lineWidth = 2; c.strokeRect(x, y, w, h); gl(c, x + w / 2, y + h / 2, Math.max(w, h) * .8, glow, .14); c.fillStyle = 'rgba(255,255,255,.04)'; poly(c, [[x, y], [x + w * .4, y], [x, y + h * .5]]); c.fill(); };
const scope = (c, x, y, s, col = '#3ac86a') => { c.fillStyle = '#20262a'; c.beginPath(); c.arc(x, y, 92 * s, 0, 7); c.fill(); const g = c.createRadialGradient(x, y, 0, x, y, 80 * s); g.addColorStop(0, '#0c3a1c'); g.addColorStop(1, '#03100a'); c.fillStyle = g; c.beginPath(); c.arc(x, y, 80 * s, 0, 7); c.fill();
  c.strokeStyle = 'rgba(80,255,140,.35)'; c.lineWidth = 2; for (const k of [.33, .66, 1]) { c.beginPath(); c.arc(x, y, 78 * s * k, 0, 7); c.stroke(); } c.beginPath(); c.moveTo(x - 80 * s, y); c.lineTo(x + 80 * s, y); c.moveTo(x, y - 80 * s); c.lineTo(x, y + 80 * s); c.stroke();
  c.save(); c.globalCompositeOperation = 'screen'; const a0 = -.9; for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(80,255,140,${.3 * (1 - i / 30)})`; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 78 * s, a0 - i * .03 - .03, a0 - i * .03); c.fill(); } c.restore(); gl(c, x, y, 200 * s, '60,255,120', .18); };

window.PLATES = Object.assign(window.PLATES || {}, {
  // ship_deck: aft deck of red cable ship by day. Deck floor y 1250 (clear x 500-1750). Rail top y 950 (x 0-1900). A-frame + sheave x 1950-2500, drum centre (2180,1010) r 200. Cable coil (330,1240). Life ring (1500,880) on rail.
  ship_deck: (c, r, W, H, P) => { const fy = 1250, rt = 950;
    vg(c, 0, 0, W, 720, [[0, '#6f9cc8'], [.6, '#a6c6de'], [1, '#d6e4ea']]);
    cloudPuff(c, r, 500, 260, 700, 160, 'rgba(255,255,255,.55)', 'rgba(200,215,230,.25)', 50); cloudPuff(c, r, 1600, 180, 900, 180, 'rgba(255,255,255,.5)', 'rgba(190,205,225,.25)', 60); cloudPuff(c, r, 2300, 420, 500, 110, 'rgba(255,255,255,.4)', 'rgba(190,205,225,.2)', 30);
    gl(c, 1900, 120, 700, '255,245,220', .35);
    sea(c, r, 720, rt + 60, '#5c7f98', '#2f4e66', '255,250,230', 1400, 1900);
    c.fillStyle = 'rgba(90,110,130,.5)'; poly(c, [[0, 720], [260, 700], [520, 712], [700, 720]]); c.fill();
    // wake
    for (let i = 0; i < 120; i++) { c.fillStyle = `rgba(240,248,255,${r.range(.08, .3)})`; const t = r(); c.beginPath(); c.ellipse(1200 + (t - .5) * 500 * t, 740 + t * 220, r.range(10, 50), r.range(3, 8), 0, 0, 7); c.fill(); }
    // bulwark (red) below rail
    vg(c, 0, rt + 40, W, fy - rt - 40, [[0, '#b2312a'], [1, '#7a1c18']]); tex(c, r, 0, rt + 40, W, fy - rt - 40, '#a02a24', 1800, { al: .14 });
    for (let x = 0; x < W; x += 210) { c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x, rt + 40, 10, fy - rt - 40); c.fillStyle = 'rgba(255,200,180,.12)'; c.fillRect(x + 10, rt + 40, 4, fy - rt - 40); }
    rivets(c, 10, W, rt + 62, 34); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, fy - 50, W, 50);
    for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(90,50,30,${r.range(.15, .35)})`; const x = r() * W, y = r.range(rt + 60, fy - 60); c.fillRect(x, y, r.range(3, 7), r.range(20, 70)); }
    // rail
    c.fillStyle = '#e8e4da'; c.fillRect(0, rt - 8, W, 16); c.fillRect(0, rt + 20, W, 8); for (let x = 30; x < W; x += 120) c.fillRect(x, rt - 8, 8, 50); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, rt + 6, W, 3);
    // deck
    vg(c, 0, fy, W, H - fy, [[0, '#5b6062'], [1, '#3a3e40']]); tex(c, r, 0, fy, W, H - fy, '#596062', 2500, { al: .14 });
    for (let x = -1200; x < W + 1200; x += 160) { c.strokeStyle = 'rgba(20,20,22,.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(1280 + (x - 1280) * .7, fy); c.lineTo(1280 + (x - 1280) * 1.5, H); c.stroke(); }
    for (const y of [1310, 1400]) { c.fillStyle = '#2a2c2e'; c.fillRect(0, y, W, 14); c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(0, y, W, 3); for (let x = 40; x < W; x += 90) { c.fillStyle = '#1a1c1e'; c.fillRect(x, y + 2, 30, 10); } }
    c.fillStyle = '#d8b020'; c.fillRect(0, fy + 4, W, 10); for (let x = 0; x < W; x += 60) { c.fillStyle = '#1a1a1a'; poly(c, [[x, fy + 4], [x + 28, fy + 4], [x + 18, fy + 14], [x - 10, fy + 14]]); c.fill(); }
    for (let i = 0; i < 30; i++) { c.save(); c.translate(r() * W, r.range(fy + 30, H)); c.scale(1, .2); gl(c, 0, 0, r.range(60, 180), '30,28,26', .4, 'multiply'); c.restore(); }
    gl(c, 1200, fy + 80, 900, '255,245,225', .08);
    // A-frame
    const ax = 2220; c.lineCap = 'butt'; for (const [x0, col] of [[1990, '#c43a2a'], [2450, '#9a2a20']]) { c.strokeStyle = col; c.lineWidth = 60; c.beginPath(); c.moveTo(x0, fy); c.lineTo(ax + (x0 - ax) * .15, 300); c.stroke(); c.strokeStyle = 'rgba(255,220,200,.25)'; c.lineWidth = 10; c.beginPath(); c.moveTo(x0 - 20, fy); c.lineTo(ax + (x0 - ax) * .15 - 20, 300); c.stroke(); }
    c.fillStyle = '#b8342a'; c.fillRect(2130, 270, 190, 60); c.fillStyle = '#7a1e18'; c.fillRect(2130, 318, 190, 12);
    // sheave
    c.fillStyle = '#e0d8c4'; c.beginPath(); c.arc(ax, 400, 90, 0, 7); c.fill(); c.fillStyle = '#8a8070'; c.beginPath(); c.arc(ax, 400, 60, 0, 7); c.fill(); c.fillStyle = '#2a2a2a'; c.beginPath(); c.arc(ax, 400, 18, 0, 7); c.fill();
    c.strokeStyle = '#111'; c.lineWidth = 16; c.beginPath(); c.moveTo(ax + 88, 410); c.quadraticCurveTo(2600, 700, 2560, 1000); c.moveTo(ax - 88, 410); c.quadraticCurveTo(2120, 700, 2180, 820); c.stroke();
    // drum
    shadow(c, 2180, fy, 340, 30, .6); c.fillStyle = '#3a3e42'; c.fillRect(1960, 1150, 440, fy - 1150);
    const dx = 2180, dy = 1010; c.fillStyle = '#c43a2a'; c.beginPath(); c.arc(dx, dy, 200, 0, 7); c.fill(); c.fillStyle = '#8a221c'; c.beginPath(); c.arc(dx, dy, 186, 0, 7); c.fill();
    for (let k = 0; k < 9; k++) { c.strokeStyle = k % 2 ? '#111' : '#222'; c.lineWidth = 16; c.beginPath(); c.arc(dx, dy, 170 - k * 12, 0, 7); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 4; c.beginPath(); c.arc(dx, dy, 160, 3.6, 4.6); c.stroke(); c.fillStyle = '#d8d0c0'; c.beginPath(); c.arc(dx, dy, 50, 0, 7); c.fill(); c.fillStyle = '#555'; c.beginPath(); c.arc(dx, dy, 16, 0, 7); c.fill();
    // bollards
    for (const x of [140, 1820]) { shadow(c, x, fy + 10, 70, 10); c.fillStyle = '#2a2c2e'; c.fillRect(x - 40, fy - 70, 80, 80); c.fillStyle = '#3e4246'; rr(c, x - 50, fy - 90, 100, 26, 8); c.fill(); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(x - 36, fy - 66, 8, 70); }
    // coiled cable
    shadow(c, 330, fy, 230, 26, .6); for (let k = 0; k < 14; k++) { c.strokeStyle = k % 2 ? '#141414' : '#262626'; c.lineWidth = 20; c.beginPath(); c.ellipse(330, 1215 - k * 9, 200 - k * 3, 46, 0, 0, 7); c.stroke(); } c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 4; c.beginPath(); c.ellipse(330, 1088, 160, 38, 0, 3.4, 5.6); c.stroke();
    c.strokeStyle = '#181818'; c.lineWidth = 20; c.beginPath(); c.moveTo(520, 1230); c.quadraticCurveTo(700, 1300, 760, 1380); c.stroke();
    // life ring on rail
    const lx = 1500, ly = 880; c.strokeStyle = '#f06a1a'; c.lineWidth = 34; c.beginPath(); c.arc(lx, ly, 70, 0, 7); c.stroke(); c.strokeStyle = '#f4f0e8'; c.lineWidth = 34; for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(lx, ly, 70, k * Math.PI / 2 - .18, k * Math.PI / 2 + .18); c.stroke(); } c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 6; c.beginPath(); c.arc(lx, ly, 80, 3.6, 5); c.stroke();
    // foreground chain
    c.strokeStyle = '#3a3a3a'; c.lineWidth = 9; for (let x = 0; x < 700; x += 34) { c.beginPath(); c.ellipse(x, 1370 + Math.sin(x / 120) * 20, 20, 10, (x / 34) % 2 ? 0 : 1.2, 0, 7); c.stroke(); }
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(255,240,210,.3)'], [1, 'rgba(20,40,60,.3)']]); c.restore();
    done(c, r, W, H, P, { vig: .32 }); },

  // splice_room: bright splicing lab on the ship. Floor y 1250, white bench top y 1000 (x 220-2340). Fusion splicer screen rect x 1150-1390 y 812-952 (blank). Microscope x 1700. Porthole centre (500,480) r 150. Reel shelves x 1950-2480 y 260-760.
  splice_room: (c, r, W, H, P) => { const fy = 1250, bt = 1000;
    vg(c, 0, 0, W, fy, [[0, '#dfe6e8'], [1, '#c8d2d4']]); tex(c, r, 0, 0, W, fy, '#d8e0e2', 2400, { al: .08, ang: Math.PI / 2 });
    for (let x = 0; x < W; x += 320) { c.fillStyle = 'rgba(80,100,110,.12)'; c.fillRect(x, 0, 6, fy); } rivets(c, 0, W, 180, 40, 'rgba(60,80,90,.25)');
    c.fillStyle = '#b8c4c8'; c.fillRect(0, 0, W, 90); for (const x of [600, 1300, 2000]) { fluoro(c, x - 220, 40, 440, 22); gl(c, x, 60, 700, '230,245,255', .25); cone(c, x, 70, 400, 1200, 1100, '235,248,255', .05); }
    // pipes
    for (const [y, col] of [[120, '#7a8a90'], [148, '#c8a040']]) { vg(c, 0, y, W, 18, [[0, col], [1, P2.rgb(P2.shade(col, -.35))]]); for (let x = 100; x < W; x += 400) { c.fillStyle = '#4a5458'; c.fillRect(x, y - 4, 14, 26); } }
    // porthole
    const px = 500, py = 480; c.fillStyle = '#9aa8ae'; c.beginPath(); c.arc(px, py, 190, 0, 7); c.fill(); c.fillStyle = '#c8a860'; c.beginPath(); c.arc(px, py, 170, 0, 7); c.fill(); c.save(); c.beginPath(); c.arc(px, py, 150, 0, 7); c.clip();
    vg(c, px - 150, py - 150, 300, 300, [[0, '#9cc4e0'], [.45, '#cfe2ee'], [.46, '#3e6a88'], [1, '#1e3e58']]); for (let i = 0; i < 80; i++) { c.fillStyle = `rgba(255,255,255,${r.range(.1, .5)})`; c.fillRect(px - 150 + r() * 300, py - 10 + r() * 140, r.range(6, 30), 2); } c.fillStyle = 'rgba(255,255,255,.12)'; poly(c, [[px - 150, py - 150], [px + 20, py - 150], [px - 150, py + 60]]); c.fill(); c.restore();
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; c.fillStyle = '#6a5a3a'; c.beginPath(); c.arc(px + Math.cos(a) * 160, py + Math.sin(a) * 160, 7, 0, 7); c.fill(); } gl(c, px, py, 380, '200,230,255', .18);
    // pinboard / diagram (generic)
    c.fillStyle = '#efe8d8'; c.fillRect(820, 300, 520, 340); c.strokeStyle = '#8a7a5a'; c.lineWidth = 10; c.strokeRect(820, 300, 520, 340);
    c.strokeStyle = '#3a5a8a'; c.lineWidth = 3; for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(1080, 470, 30 + k * 26, 0, 7); c.stroke(); } c.fillStyle = '#c84a3a'; c.beginPath(); c.arc(1080, 470, 22, 0, 7); c.fill();
    for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(40,40,40,.4)'; c.fillRect(860, 330 + i * 22, r.range(60, 140), 5); } c.fillStyle = '#f0d860'; c.save(); c.translate(1260, 360); c.rotate(.08); c.fillRect(-40, -40, 80, 80); c.restore();
    // shelves with reels
    for (const y of [420, 760]) { shelf(c, 1950, y, 530, '#7a8890'); }
    const reel = (x, base, rad, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, base - rad, rad, 0, 7); c.fill(); c.fillStyle = P2.rgb(P2.shade(col, -.3)); c.beginPath(); c.arc(x, base - rad, rad * .8, 0, 7); c.fill(); c.strokeStyle = r.pick(['#f0c020', '#3a8ac8', '#e85a2a', '#2a2a2a']); c.lineWidth = rad * .4; c.beginPath(); c.arc(x, base - rad, rad * .55, 0, 7); c.stroke(); c.fillStyle = '#ddd'; c.beginPath(); c.arc(x, base - rad, rad * .18, 0, 7); c.fill(); };
    for (let x = 2010; x < 2460; x += 110) { reel(x, 420, r.range(40, 55), r.pick(['#e8e8e8', '#3a7ab8', '#f0f0f0'])); reel(x + 20, 760, r.range(55, 75), r.pick(['#d8d8d8', '#c8a040', '#e8e8e8'])); }
    // floor
    vg(c, 0, fy, W, H - fy, [[0, '#8a9aa0'], [1, '#5c6a70']]); tex(c, r, 0, fy, W, H - fy, '#8494a0', 1500, { al: .1 }); c.strokeStyle = 'rgba(30,40,44,.25)'; c.lineWidth = 2; for (let x = -2000; x < 4500; x += 180) { c.beginPath(); c.moveTo(1280 + (x - 1280) * .6, fy); c.lineTo(1280 + (x - 1280) * 1.4, H); c.stroke(); }
    c.fillStyle = '#4a5458'; c.fillRect(0, fy - 8, W, 12);
    // bench
    shadow(c, 1280, fy, 1200, 30, .3); c.fillStyle = '#e8eef0'; c.fillRect(260, bt + 30, 2040, fy - bt - 40); for (let x = 260; x < 2300; x += 340) { c.strokeStyle = 'rgba(120,140,150,.4)'; c.lineWidth = 3; c.strokeRect(x + 10, bt + 50, 320, fy - bt - 80); c.fillStyle = '#9aa8ae'; c.fillRect(x + 140, bt + 70, 60, 10); }
    vg(c, 260, bt + 30, 2040, 60, [[0, 'rgba(0,0,0,.22)'], [1, 'rgba(0,0,0,0)']]);
    vg(c, 220, bt, 2120, 34, [[0, '#ffffff'], [1, '#cdd6da']]);
    // trays and tools
    for (const [x, col] of [[340, '#3a8ac8'], [620, '#e8a020']]) { c.fillStyle = col; c.fillRect(x, bt - 34, 220, 34); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(x + 8, bt - 30, 204, 8); for (let k = 0; k < 6; k++) { c.fillStyle = r.pick(['#c0c8cc', '#e83a2a', '#2a2a2a', '#f0d020']); c.fillRect(x + 14 + k * 34, bt - 52, 10, 30); } }
    c.strokeStyle = '#f0c020'; c.lineWidth = 6; c.beginPath(); c.moveTo(880, bt - 4); c.bezierCurveTo(950, bt - 60, 1040, bt + 10, 1120, bt - 6); c.stroke();
    // fusion splicer
    c.fillStyle = '#2e3236'; rr(c, 1110, 900, 330, 100, 14); c.fill(); c.fillStyle = '#3e4448'; rr(c, 1130, 790, 290, 180, 12); c.fill(); c.fillStyle = '#e85a1a'; c.fillRect(1110, 980, 330, 10);
    c.fillStyle = '#0a141c'; c.fillRect(1150, 812, 240, 140); gl(c, 1270, 882, 200, '120,200,255', .2); c.fillStyle = 'rgba(255,255,255,.06)'; poly(c, [[1150, 812], [1260, 812], [1150, 900]]); c.fill();
    for (let k = 0; k < 4; k++) { c.fillStyle = '#585e62'; c.beginPath(); c.arc(1170 + k * 40, 975, 9, 0, 7); c.fill(); } c.fillStyle = '#5a6064'; rr(c, 1250, 760, 120, 40, 8); c.fill();
    // microscope
    const mx = 1700; c.fillStyle = '#e8ecee'; rr(c, mx - 90, bt - 30, 180, 30, 6); c.fill(); c.fillStyle = '#3a3e42'; c.fillRect(mx + 30, 720, 40, bt - 750); c.save(); c.translate(mx, 760); c.rotate(-.35); c.fillStyle = '#e8ecee'; rr(c, -30, -110, 60, 200, 14); c.fill(); c.fillStyle = '#2a2e32'; c.fillRect(-36, -130, 72, 30); c.restore(); c.fillStyle = '#2a2e32'; c.fillRect(mx - 20, 870, 40, 50); c.fillStyle = '#c8d0d4'; c.fillRect(mx - 70, 930, 140, 14);
    // lamps
    for (const lx of [880, 2060]) { c.strokeStyle = '#3a4044'; c.lineWidth = 10; c.beginPath(); c.moveTo(lx, bt); c.lineTo(lx - 30, 800); c.lineTo(lx + 80, 700); c.stroke(); c.fillStyle = '#e8ecee'; poly(c, [[lx + 50, 680], [lx + 150, 700], [lx + 140, 760], [lx + 60, 740]]); c.fill(); cone(c, lx + 100, 740, 80, 380, 260, '255,250,235', .18); gl(c, lx + 100, bt - 10, 240, '255,248,230', .3); }
    // cable spool on bench
    c.fillStyle = '#d8d8d8'; c.beginPath(); c.ellipse(2200, bt - 60, 70, 60, 0, 0, 7); c.fill(); c.strokeStyle = '#3a8ac8'; c.lineWidth = 30; c.beginPath(); c.ellipse(2200, bt - 60, 44, 38, 0, 0, 7); c.stroke();
    reflect(c, fy - 8, 120, .15, 6);
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(220,240,255,.3)'], [1, 'rgba(40,60,80,.3)']]); c.restore();
    done(c, r, W, H, P, { vig: .3 }); },

  // bridge: ship's bridge at night. Floor y 1250. Windows y 160-720 across. Chart table top y 980 rect x 860-1700 y 960-1000 (chart surface top y 940-990), lamp at (1280,560). Radar scopes (330,820) and (2230,820) on consoles x 120-560 / 2000-2440, console top y 900.
  bridge: (c, r, W, H, P) => { const fy = 1250;
    vg(c, 0, 0, W, fy, [[0, '#141a22'], [1, '#0c1016']]);
    // windows
    c.save(); c.beginPath(); c.rect(80, 160, W - 160, 560); c.clip(); vg(c, 0, 160, W, 560, [[0, '#060a14'], [.55, '#121c30'], [.56, '#0c1420'], [1, '#05080e']]); stars(c, r, 0, 160, W, 300, 260);
    gl(c, 1900, 280, 220, '220,230,255', .35); c.fillStyle = '#e8ecf8'; c.beginPath(); c.arc(1900, 280, 26, 0, 7); c.fill(); cloudPuff(c, r, 1700, 330, 700, 60, 'rgba(60,70,100,.5)', 'rgba(20,26,40,.3)', 30);
    for (let i = 0; i < 300; i++) { const y = r.range(470, 720), k = (y - 470) / 250; c.fillStyle = `rgba(${r() < .25 ? '200,215,255' : '40,60,90'},${r.range(.1, .4)})`; c.fillRect(r() * W, y, r.range(10, 60) * (1 + k), 2); }
    for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(220,230,255,${r.range(.15, .5)})`; c.fillRect(1820 + r.gauss() * 80, r.range(480, 720), r.range(10, 40), 2); } c.restore();
    for (let x = 80; x <= W - 80; x += (W - 160) / 5) { c.fillStyle = '#1a2028'; c.fillRect(x - 18, 150, 36, 580); c.fillStyle = 'rgba(200,170,90,.25)'; c.fillRect(x - 18, 150, 4, 580); }
    c.fillStyle = '#1e242c'; c.fillRect(0, 0, W, 160); c.fillRect(0, 720, W, 30); c.fillStyle = '#b08840'; c.fillRect(0, 720, W, 6);
    for (let x = 300; x < W; x += 520) { c.fillStyle = 'rgba(160,190,220,.06)'; poly(c, [[x, 160], [x + 140, 160], [x - 60, 720], [x - 200, 720]]); c.fill(); }
    // wall below windows panelling
    vg(c, 0, 750, W, fy - 750, [[0, '#1c232c'], [1, '#10151a']]); for (let x = 0; x < W; x += 256) { c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = 4; c.strokeRect(x + 10, 770, 236, 160); }
    // consoles
    const console_ = (x0, sx) => { shadow(c, x0 + 220, fy, 300, 20, .6); vg(c, x0, 900, 440, fy - 900, [[0, '#2a323a'], [1, '#161c22']]); c.fillStyle = '#3a444e'; poly(c, [[x0 - 10, 900], [x0 + 450, 900], [x0 + 430, 760], [x0 + 10, 760]]); c.fill();
      scope(c, x0 + 220, 820, .7); for (let k = 0; k < 10; k++) { const col = r.pick(['255,80,60', '80,255,140', '255,200,60', '90,170,255']); c.fillStyle = `rgb(${col})`; c.beginPath(); c.arc(x0 + 30 + k * 40, 880, 6, 0, 7); c.fill(); gl(c, x0 + 30 + k * 40, 880, 24, col, .5); }
      c.fillStyle = '#0a1a10'; c.fillRect(x0 + 40, 960, 140, 80); gl(c, x0 + 110, 1000, 140, '80,255,140', .15); c.strokeStyle = 'rgba(80,255,140,.6)'; c.lineWidth = 2; c.beginPath(); for (let x = 0; x < 140; x += 4) x ? c.lineTo(x0 + 40 + x, 1000 + Math.sin(x * .2 + sx) * 14) : c.moveTo(x0 + 40, 1000); c.stroke();
      for (let k = 0; k < 4; k++) { c.fillStyle = '#4a545e'; c.beginPath(); c.arc(x0 + 250 + k * 46, 1000, 14, 0, 7); c.fill(); c.fillStyle = '#c8a860'; c.fillRect(x0 + 248 + k * 46, 986, 4, 14); } gl(c, x0 + 220, 820, 500, '60,255,120', .08); };
    console_(110, 0); console_(2010, 2);
    // brass telegraph + wheel at right of table
    c.fillStyle = '#b08840'; c.fillRect(1850, 900, 30, fy - 900); c.beginPath(); c.arc(1865, 880, 60, 0, 7); c.fill(); c.fillStyle = '#efe4c4'; c.beginPath(); c.arc(1865, 880, 46, 0, 7); c.fill(); c.strokeStyle = '#2a1a0a'; c.lineWidth = 4; c.beginPath(); c.moveTo(1865, 880); c.lineTo(1890, 850); c.stroke(); gl(c, 1865, 880, 120, '255,200,120', .2);
    // floor
    planks(c, r, fy, H, '#3a2a1e', 10); vg(c, 0, fy, W, H - fy, [[0, 'rgba(0,0,0,.2)'], [1, 'rgba(0,0,0,.6)']]);
    // lamp and chart table
    c.strokeStyle = '#111'; c.lineWidth = 4; c.beginPath(); c.moveTo(1280, 0); c.lineTo(1280, 540); c.stroke(); c.fillStyle = '#2a4a2a'; poly(c, [[1240, 540], [1320, 540], [1380, 600], [1180, 600]]); c.fill(); c.fillStyle = '#ffe8b0'; c.beginPath(); c.ellipse(1280, 600, 98, 12, 0, 0, 7); c.fill();
    cone(c, 1280, 600, 200, 1100, 420, '255,220,150', .22); gl(c, 1280, 980, 700, '255,200,120', .35); gl(c, 1280, 600, 200, '255,230,170', .6);
    shadow(c, 1280, fy, 520, 30, .7); c.fillStyle = '#3a2414'; for (const x of [890, 1650]) c.fillRect(x, 1000, 40, fy - 1000); c.fillStyle = '#4a3020'; c.fillRect(870, 1000, 820, 150); for (let k = 0; k < 3; k++) { c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 4; c.strokeRect(890 + k * 270, 1020, 250, 110); c.fillStyle = '#c8a050'; c.fillRect(990 + k * 270, 1070, 50, 8); }
    c.fillStyle = '#6a4428'; c.fillRect(850, 960, 860, 44); c.fillStyle = '#c8a050'; c.fillRect(850, 996, 860, 6);
    c.fillStyle = '#e8dcbc'; poly(c, [[920, 966], [1640, 966], [1660, 958], [900, 958]]); c.fill(); c.fillStyle = '#d4c6a0'; c.fillRect(900, 958, 760, 8); c.strokeStyle = 'rgba(60,90,140,.4)'; c.lineWidth = 1; for (let x = 920; x < 1640; x += 40) { c.beginPath(); c.moveTo(x, 958); c.lineTo(x + 10, 966); c.stroke(); }
    c.fillStyle = '#b08840'; c.fillRect(1460, 948, 90, 10);
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(60,90,160,.35)'], [1, 'rgba(10,10,20,.4)']]); c.restore();
    done(c, r, W, H, P, { vig: .5 }); },

  // control_room: landing station control room. Floor y 1250, desk top y 1000 (x 260-2000). Monitors (blank): A x 240-840 y 220-560, B x 900-1660 y 180-600, C x 1720-2320 y 220-560. Server racks x 2140-2560. Alarm beacon (off) at (130,300).
  control_room: (c, r, W, H, P) => { const fy = 1250, dt = 1000;
    vg(c, 0, 0, W, fy, [[0, '#0e1824'], [1, '#162636']]); tex(c, r, 0, 0, W, fy, '#14202c', 1800, { al: .1, ang: Math.PI / 2 });
    for (let x = 0; x < W; x += 160) { c.fillStyle = 'rgba(80,140,200,.06)'; c.fillRect(x, 0, 2, fy); }
    c.fillStyle = '#0a1018'; c.fillRect(0, 0, W, 110); for (const x of [400, 1280, 2000]) { c.fillStyle = '#a8d0f0'; c.fillRect(x - 200, 70, 400, 14); gl(c, x, 80, 500, '120,180,255', .2); cone(c, x, 84, 400, 1000, 900, '120,180,255', .04); }
    // monitor wall
    c.fillStyle = '#0a0e14'; c.fillRect(200, 150, 2160, 470); for (const [x, y, w, h] of [[240, 220, 600, 340], [900, 180, 760, 420], [1720, 220, 600, 340]]) monitor(c, x, y, w, h);
    gl(c, 1280, 400, 1300, '70,150,255', .15);
    // racks
    for (let i = 0; i < 3; i++) { const x = 2140 + i * 140; vg(c, x, 260, 130, fy - 260, [[0, '#1a222c'], [1, '#0c1016']]); c.strokeStyle = '#2a3440'; c.lineWidth = 4; c.strokeRect(x, 260, 130, fy - 260);
      for (let y = 290; y < fy - 30; y += 30) { c.fillStyle = '#121820'; c.fillRect(x + 10, y, 110, 24); for (let k = 0; k < 4; k++) if (r() < .6) { const col = r() < .75 ? '60,255,140' : r() < .5 ? '90,170,255' : '255,180,60'; c.fillStyle = `rgb(${col})`; c.fillRect(x + 16 + k * 10, y + 9, 5, 5); gl(c, x + 18 + k * 10, y + 11, 14, col, .5); } c.fillStyle = 'rgba(255,255,255,.05)'; c.fillRect(x + 60, y + 4, 50, 2); } }
    // alarm beacon off
    c.fillStyle = '#2a2e34'; c.fillRect(100, 340, 60, 30); c.fillStyle = '#6a1a18'; rr(c, 106, 260, 48, 84, 20); c.fill(); c.fillStyle = 'rgba(255,140,130,.25)'; c.fillRect(116, 270, 8, 60);
    // wall clock (digital, blank-ish)
    c.fillStyle = '#05080c'; c.fillRect(1180, 70, 200, 60); txt(c, '00:00', 1280, 102, 40, 'rgba(255,80,60,.8)', { f: 'monospace' });
    // floor
    vg(c, 0, fy, W, H - fy, [[0, '#1c2a38'], [1, '#0c141c']]); c.strokeStyle = 'rgba(100,160,220,.12)'; c.lineWidth = 2; for (let x = -2000; x < 4600; x += 200) { c.beginPath(); c.moveTo(1280 + (x - 1280) * .6, fy); c.lineTo(1280 + (x - 1280) * 1.5, H); c.stroke(); } for (let y = fy + 40; y < H; y += 40 + (y - fy) * .4) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    reflect(c, fy, 180, .25, 8);
    // desks
    shadow(c, 1130, fy, 960, 30, .6); c.fillStyle = '#1a222c'; c.fillRect(300, dt + 30, 1660, fy - dt - 40); for (let x = 300; x < 1960; x += 415) { c.strokeStyle = 'rgba(100,150,200,.15)'; c.lineWidth = 3; c.strokeRect(x + 10, dt + 50, 395, fy - dt - 80); }
    vg(c, 260, dt, 1740, 34, [[0, '#4a5a6a'], [1, '#2a3440']]); c.fillStyle = 'rgba(140,200,255,.3)'; c.fillRect(260, dt, 1740, 3);
    for (const x of [520, 1130, 1740]) { c.fillStyle = '#0e141a'; rr(c, x - 150, dt - 22, 300, 22, 4); c.fill(); for (let k = 0; k < 3; k++) for (let j = 0; j < 14; j++) { c.fillStyle = '#2a3440'; c.fillRect(x - 140 + j * 20, dt - 19 + k * 6, 16, 4); } c.fillStyle = '#1a2028'; rr(c, x + 180, dt - 14, 40, 14, 6); c.fill();
      c.fillStyle = '#10161e'; c.fillRect(x - 10, dt - 180, 20, 160); monitor(c, x - 110, dt - 300, 220, 130, '90,200,255'); }
    c.fillStyle = '#e8e8e0'; c.fillRect(800, dt - 40, 40, 40); c.fillStyle = '#5a3a2a'; c.fillRect(806, dt - 34, 28, 10);
    gl(c, 1130, dt, 1100, '80,160,255', .12);
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(80,150,255,.35)'], [1, 'rgba(0,10,30,.4)']]); c.restore();
    done(c, r, W, H, P, { vig: .48 }); },

  // landing_station: concrete landing station in dunes at dusk. Ground y 1250 (sand path x 900-1700). Building x 1300-2300 y 620-1250, door x 1640-1800 y 1000-1250. Fence y 1000-1250 x 0-1240 & 2340-2560. Warning sign (900,1040). Sea at left x 0-800 horizon y 760.
  landing_station: (c, r, W, H, P) => { const fy = 1250, hz = 760;
    vg(c, 0, 0, W, hz, [[0, '#2a2c58'], [.45, '#7a4a78'], [.8, '#e8846a'], [1, '#ffc28a']]); stars(c, r, 0, 0, W, 260, 90, .5);
    gl(c, 420, hz - 10, 900, '255,170,110', .5); c.fillStyle = '#ffe0b0'; c.beginPath(); c.arc(420, hz + 10, 60, Math.PI, 0); c.fill();
    for (const [x, y, w] of [[600, 520, 900], [1800, 440, 1100], [300, 380, 600]]) cloudPuff(c, r, x, y, w, 60, 'rgba(255,170,150,.45)', 'rgba(110,60,110,.25)', 30);
    sea(c, r, hz, 1000, '#5a5070', '#2a2a44', '255,190,140', 600, 420);
    // dunes
    const dune = (y0, amp, col, ph) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, y0 - Math.max(0, Math.sin(x / 400 + ph)) * amp - (x > 700 ? (x - 700) * .08 : 0)); c.lineTo(W, H); c.fill(); };
    dune(900, 120, '#6a5070', 1); dune(1000, 90, '#8a6a6e', 2.2); 
    // building
    const bx = 1300, bw = 1000, by = 620; shadow(c, bx + bw / 2, fy, 700, 30, .5); vg(c, bx, by, bw, fy - by, [[0, '#8a8890'], [1, '#5a5866']]); tex(c, r, bx, by, bw, fy - by, '#7a7882', 2500, { al: .16, ang: Math.PI / 2 });
    for (let y = by + 90; y < fy; y += 90) { c.fillStyle = 'rgba(30,28,40,.2)'; c.fillRect(bx, y, bw, 3); } for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(40,34,40,${r.range(.08, .2)})`; c.fillRect(bx + r() * bw, by + 20, r.range(4, 14), r.range(80, 300)); }
    c.fillStyle = '#4a4850'; c.fillRect(bx - 20, by - 30, bw + 40, 40); c.fillStyle = 'rgba(255,190,150,.35)'; c.fillRect(bx - 20, by - 30, bw + 40, 6); vg(c, bx, by, 200, fy - by, [[0, 'rgba(255,180,140,.15)'], [1, 'rgba(255,180,140,.05)']]);
    for (const x of [1420, 2020]) { c.fillStyle = '#3a3c48'; c.fillRect(x, 780, 160, 60); for (let k = 0; k < 6; k++) { c.fillStyle = '#5a5c68'; c.fillRect(x, 784 + k * 10, 160, 4); } }
    c.fillStyle = '#2e3a44'; c.fillRect(1640, 1000, 160, 250); c.fillStyle = '#1a2028'; c.fillRect(1650, 1010, 140, 240); c.fillStyle = '#b8b8b8'; c.fillRect(1770, 1120, 10, 30);
    c.fillStyle = '#ffd890'; c.fillRect(1700, 950, 40, 20); gl(c, 1720, 970, 220, '255,210,140', .5); cone(c, 1720, 970, 40, 360, 280, '255,210,140', .12);
    c.fillStyle = '#4a4850'; c.fillRect(2100, 520, 20, 100); c.fillRect(2060, 520, 100, 10); c.fillStyle = '#ff3a2a'; c.fillRect(2104, 510, 12, 12); gl(c, 2110, 516, 40, '255,60,40', .7);
    // sand foreground
    vg(c, 0, 1100, W, H - 1100, [[0, '#a8846e'], [1, '#6a5048']]); c.fillStyle = '#9a7a68'; c.beginPath(); c.moveTo(0, 1180); c.quadraticCurveTo(600, 1100, 1300, 1210); c.lineTo(2560, 1230); c.lineTo(W, H); c.lineTo(0, H); c.fill(); tex(c, r, 0, 1150, W, H - 1150, '#a08070', 2200, { al: .14 });
    c.fillStyle = 'rgba(255,200,160,.12)'; poly(c, [[900, 1250], [1700, 1250], [1800, H], [700, H]]); c.fill();
    // fence
    const fence = (x0, x1) => { c.strokeStyle = 'rgba(160,160,170,.35)'; c.lineWidth = 2; for (let x = x0; x < x1; x += 22) { c.beginPath(); c.moveTo(x, 1010); c.lineTo(x + 22, 1240); c.moveTo(x + 22, 1010); c.lineTo(x, 1240); c.stroke(); } for (let x = x0; x <= x1; x += 220) { c.fillStyle = '#4a4a54'; c.fillRect(x - 5, 990, 10, 260); } c.fillStyle = '#5a5a64'; c.fillRect(x0, 1004, x1 - x0, 6); c.strokeStyle = '#6a6a74'; c.lineWidth = 2; for (let x = x0; x < x1; x += 14) { c.beginPath(); c.arc(x, 985, 7, 0, 7); c.stroke(); } };
    fence(0, 1240); fence(2340, W);
    c.fillStyle = '#f0c820'; poly(c, [[900, 990], [960, 1090], [840, 1090]]); c.fill(); c.strokeStyle = '#1a1a1a'; c.lineWidth = 6; c.stroke(); c.fillStyle = '#1a1a1a'; c.fillRect(896, 1020, 8, 40); c.fillRect(896, 1068, 8, 8); c.fillStyle = '#4a4a54'; c.fillRect(896, 1090, 8, 160);
    // marram grass
    const grass = (x, y, n, h) => { for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + r.range(-.5, .5), L = r.range(h * .5, h); c.strokeStyle = r.pick(['#6a7a4a', '#8a8a5a', '#4a5a3a', '#a89a6a']); c.lineWidth = r.range(2, 4); c.beginPath(); c.moveTo(x + r.range(-30, 30), y); c.quadraticCurveTo(x + Math.cos(a) * L * .5, y + Math.sin(a) * L * .5, x + Math.cos(a) * L + r.range(-20, 20), y + Math.sin(a) * L); c.stroke(); } };
    for (let i = 0; i < 26; i++) { const x = r() * W; if (x > 900 && x < 1700) continue; grass(x, r.range(1150, 1400), 50, r.range(90, 200)); }
    for (let i = 0; i < 12; i++) grass(r() * 800, r.range(950, 1060), 25, 60);
    gl(c, 420, 900, 1400, '255,160,110', .12);
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(255,170,140,.3)'], [1, 'rgba(40,20,60,.4)']]); c.restore();
    done(c, r, W, H, P, { vig: .4 }); },

  // telegraph_office: Victorian telegraph office 1858 at night. Floor y 1250, desk top y 1000 (desks x 200-1100 and 1460-2360; aisle x 1100-1460 clear). Brass keys (520,990),(1800,990). Wall clock (1280,320). Gas lamps (600,430),(1960,430). Ledger shelves x 80-520 & 2040-2480 y 250-800.
  telegraph_office: (c, r, W, H, P) => { const fy = 1250, dt = 1000;
    vg(c, 0, 0, W, fy, [[0, '#2a1e1a'], [1, '#3a2a20']]);
    // wallpaper stripes
    for (let x = 0; x < W; x += 60) { c.fillStyle = x % 120 ? 'rgba(80,40,30,.35)' : 'rgba(110,70,40,.2)'; c.fillRect(x, 0, 60, 760); } tex(c, r, 0, 0, W, 760, '#3a2820', 2200, { al: .1, ang: Math.PI / 2 });
    for (let y = 60; y < 760; y += 120) for (let x = 30; x < W; x += 120) { c.fillStyle = 'rgba(200,150,80,.08)'; c.beginPath(); c.arc(x + (y / 120 % 2) * 60, y, 10, 0, 7); c.fill(); }
    // dado panelling
    vg(c, 0, 760, W, fy - 760, [[0, '#4a2c1a'], [1, '#2a180e']]); c.fillStyle = '#6a4024'; c.fillRect(0, 750, W, 22); c.fillStyle = 'rgba(255,200,130,.25)'; c.fillRect(0, 750, W, 4);
    for (let x = 20; x < W; x += 200) { c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 6; c.strokeRect(x, 800, 170, 400); c.strokeStyle = 'rgba(255,190,120,.12)'; c.lineWidth = 2; c.strokeRect(x + 6, 806, 158, 388); }
    tex(c, r, 0, 772, W, fy - 772, '#4a2c1a', 2000, { al: .12, len: [60, 200], w: [2, 5] });
    // shelves with ledgers
    for (const x0 of [80, 2040]) { c.fillStyle = '#3a2214'; c.fillRect(x0 - 20, 230, 480, 580); for (const y of [400, 580, 760]) { books(c, r, x0, x0 + 440, y, 110, 160, ['#6a1e1a', '#2a3a2a', '#4a3020', '#1e2a3e', '#7a5a2a']); shelf(c, x0, y, 440, '#5a3420'); } }
    // clock
    const cx = 1280, cy = 320; c.fillStyle = '#4a2a14'; c.beginPath(); c.arc(cx, cy, 130, 0, 7); c.fill(); c.fillStyle = '#c8a050'; c.beginPath(); c.arc(cx, cy, 112, 0, 7); c.fill(); c.fillStyle = '#f0e6cc'; c.beginPath(); c.arc(cx, cy, 100, 0, 7); c.fill();
    for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; c.fillStyle = '#2a1a10'; c.fillRect(cx + Math.cos(a) * 84 - 4, cy + Math.sin(a) * 84 - 4, 8, 8); } c.strokeStyle = '#1a0e08'; c.lineCap = 'round'; c.lineWidth = 8; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + 40, cy - 30); c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx - 10, cy - 80); c.stroke();
    c.fillStyle = '#4a2a14'; c.fillRect(cx - 30, cy + 130, 60, 200); c.fillStyle = '#c8a050'; c.beginPath(); c.arc(cx, cy + 300, 22, 0, 7); c.fill();
    // windows (night)
    for (const x of [700, 1660]) { c.fillStyle = '#4a2c18'; c.fillRect(x - 10, 180, 220, 440); vg(c, x, 190, 200, 420, [[0, '#0a1020'], [1, '#1a2238']]); stars(c, r, x, 190, 200, 200, 25); c.fillStyle = '#4a2c18'; c.fillRect(x + 96, 190, 8, 420); c.fillRect(x, 400, 200, 8); }
    // gas lamps
    for (const x of [600, 1960]) { c.fillStyle = '#8a6a30'; c.fillRect(x - 6, 430, 12, 90); c.fillRect(x - 60, 510, 66, 8); c.fillStyle = 'rgba(255,230,170,.9)'; rr(c, x - 22, 370, 44, 64, 18); c.fill(); gl(c, x, 400, 520, '255,190,100', .55); gl(c, x, 400, 120, '255,240,200', .8); }
    // floor
    planks(c, r, fy, H, '#4a2e1c', 10); vg(c, 0, fy, W, H - fy, [[0, 'rgba(0,0,0,.15)'], [1, 'rgba(0,0,0,.5)']]); c.fillStyle = '#1e120a'; c.fillRect(0, fy - 6, W, 10);
    // desks
    const desk = (x0, x1, kx) => { shadow(c, (x0 + x1) / 2, fy, (x1 - x0) * .6, 24, .6); c.fillStyle = '#3a2212'; for (const x of [x0 + 20, x1 - 60]) c.fillRect(x, dt, 40, fy - dt); c.fillStyle = '#4a2c18'; c.fillRect(x0 + 10, dt + 30, x1 - x0 - 20, 100); c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 3; for (let k = 0; k < 3; k++) c.strokeRect(x0 + 30 + k * (x1 - x0 - 60) / 3, dt + 44, (x1 - x0 - 60) / 3 - 16, 70);
      vg(c, x0, dt - 6, x1 - x0, 40, [[0, '#7a4a28'], [1, '#4a2a16']]); c.fillStyle = 'rgba(255,210,150,.3)'; c.fillRect(x0, dt - 6, x1 - x0, 3); c.fillStyle = '#2a4a2a'; c.fillRect(x0 + 40, dt - 8, x1 - x0 - 80, 4);
      // key
      c.fillStyle = '#3a2a1a'; c.fillRect(kx - 70, dt - 24, 140, 18); c.fillStyle = '#d0a040'; c.fillRect(kx - 50, dt - 40, 100, 10); c.fillStyle = '#1a1a1a'; c.beginPath(); c.arc(kx + 48, dt - 46, 12, 0, 7); c.fill(); c.fillStyle = '#d0a040'; c.beginPath(); c.arc(kx - 40, dt - 38, 8, 0, 7); c.fill(); gl(c, kx, dt - 30, 120, '255,200,120', .25);
      // sounder + tape
      c.fillStyle = '#5a3a20'; c.fillRect(kx + 120, dt - 30, 120, 24); c.fillStyle = '#c89a40'; c.fillRect(kx + 140, dt - 90, 16, 60); c.fillRect(kx + 200, dt - 90, 16, 60); c.fillRect(kx + 130, dt - 96, 100, 10);
      c.fillStyle = '#e8dcc0'; c.beginPath(); c.arc(kx - 200, dt - 40, 34, 0, 7); c.fill(); c.fillStyle = '#5a3a20'; c.beginPath(); c.arc(kx - 200, dt - 40, 10, 0, 7); c.fill();
      c.strokeStyle = '#efe4c8'; c.lineWidth = 10; c.beginPath(); c.moveTo(kx - 180, dt - 14); c.bezierCurveTo(kx - 100, dt - 4, kx - 300, dt + 40, kx - 160, dt + 120); c.stroke(); c.fillStyle = '#1a1a1a'; for (let k = 0; k < 6; k++) c.fillRect(kx - 168 - k * 4, dt + 20 + k * 16, k % 2 ? 6 : 14, 3);
      c.fillStyle = '#1a1a1a'; c.fillRect(kx + 300, dt - 50, 30, 46); c.fillStyle = '#e8dcc0'; c.save(); c.translate(kx - 360, dt - 10); c.rotate(-.05); c.fillRect(0, 0, 140, 8); c.restore(); };
    desk(200, 1100, 560); desk(1460, 2360, 1820);
    // lamp light on desks
    gl(c, 600, 960, 600, '255,180,100', .25); gl(c, 1960, 960, 600, '255,180,100', .25);
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(255,190,110,.35)'], [1, 'rgba(30,10,0,.45)']]); c.restore();
    done(c, r, W, H, P, { vig: .55 }); },

  // tonga_street: Pacific island town street after volcanic ashfall. Road floor y 1250 (clear x 700-1900). Bank front x 1880-2420 (blank sign rect x 1940-2360 y 600-680). Shop x 120-640 (blank sign x 160-600 y 640-700). Palms x 760, 1720.
  tonga_street: (c, r, W, H, P) => { const fy = 1250;
    vg(c, 0, 0, W, 1250, [[0, '#8a8a88'], [.6, '#b4b0a8'], [1, '#c8c2b8']]); gl(c, 1500, 260, 600, '255,240,210', .25);
    for (let i = 0; i < 12; i++) cloudPuff(c, r, r() * W, r.range(100, 600), 600, 80, 'rgba(170,166,160,.4)', 'rgba(120,118,116,.2)', 16);
    // distant hills hazy
    c.fillStyle = 'rgba(110,116,110,.6)'; c.beginPath(); c.moveTo(0, 820); for (let x = 0; x <= W; x += 40) c.lineTo(x, 780 - Math.sin(x / 300) * 40 - Math.sin(x / 90) * 8); c.lineTo(W, 900); c.lineTo(0, 900); c.fill();
    const ash = (x, y, w) => { c.fillStyle = 'rgba(190,188,184,.85)'; c.fillRect(x, y - 6, w, 10); for (let k = 0; k < w / 8; k++) { c.fillStyle = `rgba(200,198,194,${r.range(.3, .7)})`; c.beginPath(); c.arc(x + r() * w, y - 4, r.range(3, 8), 0, 7); c.fill(); } };
    const house = (x, w, h, col, roof) => { shadow(c, x + w / 2, fy - 150, w * .6, 14, .3); vg(c, x, fy - 150 - h, w, h, [[0, col], [1, P2.rgb(P2.shade(col, -.2))]]); tex(c, r, x, fy - 150 - h, w, h, col, 300, { al: .12, ang: Math.PI / 2 }); c.fillStyle = roof; poly(c, [[x - 30, fy - 150 - h], [x + w + 30, fy - 150 - h], [x + w - 10, fy - 210 - h], [x + 10, fy - 210 - h]]); c.fill(); ash(x - 30, fy - 210 - h, w + 60);
      c.fillStyle = 'rgba(30,30,30,.7)'; c.fillRect(x + w * .15, fy - 150 - h * .7, w * .22, h * .35); c.fillRect(x + w * .6, fy - 150 - h * .7, w * .22, h * .35); c.fillStyle = 'rgba(255,255,255,.15)'; c.fillRect(x + w * .15, fy - 150 - h * .7, w * .22, 6); c.fillRect(x + w * .6, fy - 150 - h * .7, w * .22, 6); };
    house(700, 300, 200, '#d89a7a', '#7a3a2a'); house(1060, 260, 180, '#7ab0b8', '#3a5a6a'); house(1370, 280, 210, '#e8d080', '#8a5a2a');
    // shop left
    vg(c, 120, 640, 520, fy - 640, [[0, '#6aa080'], [1, '#4a7a60']]); c.fillStyle = '#e8e0d0'; c.fillRect(160, 640, 440, 60); c.fillStyle = '#c8a040'; c.fillRect(100, 720, 560, 40); for (let x = 100; x < 660; x += 40) { c.fillStyle = x % 80 ? '#e8e0d0' : '#c84a3a'; poly(c, [[x, 760], [x + 40, 760], [x + 20, 800]]); c.fill(); } ash(100, 720, 560); ash(120, 640, 520);
    c.fillStyle = '#2a2a28'; c.fillRect(170, 840, 380, 410); c.fillStyle = 'rgba(255,220,160,.2)'; c.fillRect(180, 850, 170, 220); for (let k = 0; k < 4; k++) { c.fillStyle = r.pick(['#c84a3a', '#e8c040', '#3a8ac8', '#5aa050']); c.fillRect(200 + k * 36, 1000, 26, 40); }
    // bank right
    vg(c, 1880, 520, 540, fy - 520, [[0, '#e8e4dc'], [1, '#b8b4ac']]); c.fillStyle = '#c8c4bc'; poly(c, [[1860, 520], [2440, 520], [2150, 420]]); c.fill(); ash(1860, 520, 580);
    c.fillStyle = '#3a4a6a'; c.fillRect(1940, 600, 420, 80); for (const x of [1920, 2040, 2280, 2400]) { c.fillStyle = '#f0ece4'; c.fillRect(x - 14, 700, 28, 550); c.fillStyle = 'rgba(0,0,0,.15)'; c.fillRect(x + 6, 700, 8, 550); }
    c.fillStyle = '#2a3040'; c.fillRect(2100, 900, 140, 350); c.fillStyle = '#c8a040'; c.fillRect(2164, 1060, 12, 30); c.fillStyle = '#a8a49c'; c.fillRect(1870, fy - 40, 560, 40);
    // palms
    palm(c, r, 760, fy - 100, 760, 80, '230,225,210'); palm(c, r, 1720, fy - 110, 700, -60, '230,225,210');
    for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(200,198,190,${r.range(.2, .5)})`; const px = r() < .5 ? 760 + 80 + r.gauss() * 200 : 1720 - 60 + r.gauss() * 200; c.fillRect(px, r.range(330, 620), r.range(4, 12), 3); }
    // power poles + wires
    for (const x of [960, 1620]) { c.fillStyle = '#3a3028'; c.fillRect(x - 8, 380, 16, fy - 120 - 380); c.fillRect(x - 60, 410, 120, 10); } c.strokeStyle = 'rgba(30,30,30,.6)'; c.lineWidth = 2; for (const dy of [0, 20]) { c.beginPath(); c.moveTo(0, 440 + dy); c.quadraticCurveTo(480, 470 + dy, 960, 414 + dy); c.quadraticCurveTo(1290, 460 + dy, 1620, 414 + dy); c.quadraticCurveTo(2100, 470 + dy, W, 430 + dy); c.stroke(); }
    // pavement + road with ash
    c.fillStyle = '#a8a49a'; c.fillRect(0, fy - 150, W, 30); c.fillStyle = '#8a867e'; c.fillRect(0, fy - 120, W, 30);
    vg(c, 0, fy - 90, W, H - fy + 90, [[0, '#7a7874'], [1, '#5a5856']]); tex(c, r, 0, fy - 90, W, H - fy + 90, '#9a9690', 3000, { al: .2 });
    for (let x = 100; x < W; x += 320) { c.fillStyle = 'rgba(230,226,210,.25)'; c.fillRect(x, 1330, 160, 14); }
    for (let i = 0; i < 40; i++) { c.save(); c.translate(r() * W, r.range(fy - 80, H)); c.scale(1, .18); gl(c, 0, 0, r.range(80, 260), '210,206,198', .3, 'source-over'); c.restore(); }
    // tyre tracks
    for (const x of [1000, 1100, 1500, 1600]) { c.strokeStyle = 'rgba(60,58,56,.3)'; c.lineWidth = 18; c.beginPath(); c.moveTo(x, fy - 80); c.lineTo(x + (x - 1280) * .6, H); c.stroke(); }
    // ash haze
    fog(c, r, 500, 1100, '200,196,188', 30, .12); for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(210,206,198,${r.range(.15, .5)})`; c.fillRect(r() * W, r() * H, 2, 2); }
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(220,215,200,.4)'], [1, 'rgba(60,60,60,.3)']]); c.restore();
    done(c, r, W, H, P, { vig: .35 }); },

  // perth_coast: WA coastline at dusk from a headland. Headland/ground fg y 1250 at left-bottom (x 0-900). Horizon y 600. Buoy line across water y ~800 (x 300-2300). City skyline x 1950-2500 y 520-600. Beach curves from (900,1100) to (2560,760).
  perth_coast: (c, r, W, H, P) => { const hz = 600;
    vg(c, 0, 0, W, hz, [[0, '#3a3a6a'], [.35, '#b85a5a'], [.75, '#f09048'], [1, '#ffd088']]); gl(c, 700, hz, 900, '255,190,110', .6); c.fillStyle = '#fff0c0'; c.beginPath(); c.arc(700, hz, 70, Math.PI, 0); c.fill();
    for (const [x, y, w] of [[400, 260, 900], [1500, 200, 1200], [2200, 380, 700], [1100, 420, 600]]) cloudPuff(c, r, x, y, w, 50, 'rgba(255,180,120,.5)', 'rgba(140,60,80,.25)', 30);
    // skyline
    c.save(); c.globalAlpha = .55; let x = 1960; while (x < 2500) { const w = r.range(20, 50), h = r.range(20, 80) * (x > 2150 && x < 2350 ? 1.6 : 1); c.fillStyle = '#6a4a6a'; c.fillRect(x, hz - h, w, h); for (let k = 0; k < 6; k++) if (r() < .5) { c.fillStyle = 'rgba(255,220,160,.8)'; c.fillRect(x + r() * (w - 4), hz - r() * h, 3, 3); } x += w + r.range(2, 10); } c.restore(); fog(c, r, hz - 40, hz, '255,190,150', 6, .15);
    sea(c, r, hz, H, '#3aa0a8', '#14606a', '255,210,150', 1400, 700);
    vg(c, 0, hz, W, 300, [[0, 'rgba(255,160,100,.25)'], [1, 'rgba(0,0,0,0)']]);
    // beach strip
    c.fillStyle = '#e8c8a0'; c.beginPath(); c.moveTo(800, 1180); c.quadraticCurveTo(1600, 860, W, 760); c.lineTo(W, 840); c.quadraticCurveTo(1700, 960, 900, 1300); c.closePath(); c.fill(); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 6; c.beginPath(); c.moveTo(800, 1180); c.quadraticCurveTo(1600, 860, W, 760); c.stroke();
    c.fillStyle = 'rgba(70,74,50,.9)'; c.beginPath(); c.moveTo(900, 1300); c.quadraticCurveTo(1700, 960, W, 840); c.lineTo(W, 900); c.quadraticCurveTo(1800, 1060, 1000, H); c.lineTo(900, H); c.fill();
    // buoy line
    for (let k = 0; k < 26; k++) { const bx = 300 + k * 80, by = 800 + Math.sin(k * .6) * 4 + (k - 13) * 1.5, s = .8 + (k / 26) * .3; c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(bx, by + 6, 14 * s, 4, 0, 0, 7); c.fill(); c.fillStyle = k % 2 ? '#f0e4c0' : '#f06a1a'; c.beginPath(); c.arc(bx, by, 9 * s, 0, 7); c.fill(); gl(c, bx, by, 24, '255,150,80', .3); }
    c.strokeStyle = 'rgba(240,220,180,.25)'; c.lineWidth = 2; c.beginPath(); c.moveTo(300, 800); c.lineTo(2300, 800); c.stroke();
    // headland foreground
    c.fillStyle = '#4a3428'; c.beginPath(); c.moveTo(0, 1060); c.quadraticCurveTo(400, 1080, 900, 1250); c.lineTo(1100, H); c.lineTo(0, H); c.fill(); tex(c, r, 0, 1080, 1100, 360, '#6a4a34', 1600, { al: .2 });
    c.fillStyle = '#2a1e18'; c.beginPath(); c.moveTo(0, 1250); c.quadraticCurveTo(500, 1210, 1000, 1300); c.lineTo(1100, H); c.lineTo(0, H); c.fill();
    for (let i = 0; i < 40; i++) { const gx = r.range(0, 900), gy = r.range(1080, 1240); leaves(c, r, gx, gy, r.range(30, 70), r.range(14, 30), ['#3a4a2a', '#5a6a3a', '#7a7a4a'], 60, 1); }
    for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,190,120,${r.range(.1, .3)})`; c.fillRect(r.range(0, 900), r.range(1070, 1200), r.range(10, 40), 3); }
    gl(c, 700, 640, 1500, '255,180,110', .15);
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(255,170,110,.35)'], [1, 'rgba(20,40,60,.35)']]); c.restore();
    done(c, r, W, H, P, { vig: .35 }); },

  // space_globe: deep space, Earth at right-centre, centre (1900,760) r 620, night side on left limb with city lights. Left 40% (x 0-1020) clear for overlays.
  space_globe: (c, r, W, H, P) => { vg(c, 0, 0, W, H, [[0, '#020308'], [1, '#05070f']]); stars(c, r, 0, 0, W, H, 1600, .9);
    gl(c, 600, 400, 900, '60,40,120', .1); gl(c, 400, 1100, 700, '30,60,120', .08); 
    const ex = 1900, ey = 760, R = 620;
    gl(c, ex, ey, R * 1.35, '90,160,255', .35);
    c.save(); c.beginPath(); c.arc(ex, ey, R, 0, 7); c.clip();
    vg(c, ex - R, ey - R, R * 2, R * 2, [[0, '#2a6aa8'], [1, '#0a2a5a']]);
    // continents blobs
    for (let i = 0; i < 26; i++) { const px = ex + r.range(-R, R) * .9, py = ey + r.range(-R, R) * .9; c.filter = 'blur(8px)'; c.fillStyle = r.pick(['#4a7a3a', '#7a6a3a', '#5a8a4a', '#8a7a4a']); c.beginPath(); const d0 = r.range(70, 150); for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283, d = d0 * r.range(.75, 1.2); k ? c.lineTo(px + Math.cos(a) * d, py + Math.sin(a) * d * .7) : c.moveTo(px + d, py); } c.fill(); c.filter = 'none'; }
    for (let i = 0; i < 260; i++) { const px = ex + r.range(-R, R), py = ey + r.range(-R, R); c.save(); c.translate(px, py); c.rotate(r.range(-.3, .3)); c.scale(1, .3); gl(c, 0, 0, r.range(30, 110), '255,255,255', .35, 'source-over'); c.restore(); }
    // terminator: night side left
    const g = c.createLinearGradient(ex - R, 0, ex + R, 0); g.addColorStop(0, 'rgba(0,2,10,.97)'); g.addColorStop(.42, 'rgba(0,2,10,.9)'); g.addColorStop(.58, 'rgba(0,2,10,.2)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(ex - R, ey - R, R * 2, R * 2);
    for (let i = 0; i < 900; i++) { const cx = ex - R * .05 - r() * R * .9, cy = ey + r.gauss() * R * .45; if (r() < .55 && Math.sin(cx / 90) + Math.cos(cy / 70) < .3) continue; if (Math.hypot(cx - ex, cy - ey) > R * .97) continue; const k = r.range(.3, 1); c.fillStyle = `rgba(255,${r.int(180, 220)},120,${k})`; c.fillRect(cx, cy, r() < .1 ? 3 : 2, 2); if (r() < .08) gl(c, cx, cy, 14, '255,190,100', .4); }
    const sh = c.createRadialGradient(ex + R * .35, ey - R * .25, R * .1, ex, ey, R); sh.addColorStop(0, 'rgba(255,255,255,.18)'); sh.addColorStop(1, 'rgba(0,0,0,.3)'); c.fillStyle = sh; c.fillRect(ex - R, ey - R, R * 2, R * 2);
    c.restore();
    // atmosphere rim
    for (let k = 0; k < 18; k++) { c.strokeStyle = `rgba(120,190,255,${.22 * (1 - k / 18)})`; c.lineWidth = 3; c.beginPath(); c.arc(ex, ey, R + k * 2.5, 0, 7); c.stroke(); }
    c.strokeStyle = 'rgba(160,220,255,.6)'; c.lineWidth = 4; c.beginPath(); c.arc(ex, ey, R, -1.4, 1.4); c.stroke();
    gl(c, ex + R * .8, ey - R * .5, 300, '255,250,230', .2);
    P.finish(c, r, W, H, { oil: 0, canvas: 3, grain: 6, vig: .3 }); },

  // corridor: long Victorian hallway, one-point VP (1280,700). Floor y 1250 at front (floor spans 1250-1440, runs to far end at y ~820). Doors left/right near x 220-520 & 2040-2340 (y 680-1250), farther pairs recede. Far end dark at x 1160-1400 y 560-820.
  corridor: (c, r, W, H, P) => { const VX = 1280, VY = 700, fy = 1250, ty = 0; const fx0 = 1160, fx1 = 1400, fy0 = 560, fy1 = 820;
    // back wall
    vg(c, fx0, fy0, fx1 - fx0, fy1 - fy0, [[0, '#06050a'], [1, '#0a0806']]);
    // ceiling
    c.fillStyle = '#2a2420'; poly(c, [[0, 0], [W, 0], [fx1, fy0], [fx0, fy0]]); c.fill(); vg(c, 0, 0, W, fy0, [[0, 'rgba(60,50,40,.4)'], [1, 'rgba(0,0,0,.6)']]);
    // walls
    const wall = (side) => { const xN = side < 0 ? 0 : W, xF = side < 0 ? fx0 : fx1; let g = c.createLinearGradient(xN, 0, xF, 0); g.addColorStop(0, '#5a3a28'); g.addColorStop(1, '#0a0604'); c.fillStyle = g; poly(c, [[xN, -400], [xF, fy0], [xF, fy1], [xN, fy + 40]]); c.fill(); };
    wall(-1); wall(1);
    // floor
    let g = c.createLinearGradient(0, fy1, 0, H); g.addColorStop(0, '#0a0604'); g.addColorStop(1, '#5a3a22'); c.fillStyle = g; poly(c, [[fx0, fy1], [fx1, fy1], [W, fy + 40], [W, H], [0, H], [0, fy + 40]]); c.fill();
    c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 3; for (let k = -6; k <= 6; k++) { c.beginPath(); c.moveTo(VX + k * 20, fy1); c.lineTo(VX + k * 260, H + 200); c.stroke(); }
    // runner rug
    c.fillStyle = 'rgba(110,30,26,.75)'; poly(c, [[1240, fy1], [1320, fy1], [1700, H], [860, H]]); c.fill(); c.strokeStyle = 'rgba(200,150,80,.4)'; c.lineWidth = 4; c.beginPath(); c.moveTo(1250, fy1); c.lineTo(900, H); c.moveTo(1310, fy1); c.lineTo(1660, H); c.stroke();
    // dado rail + wainscot lines
    for (const side of [-1, 1]) { const xN = side < 0 ? 0 : W, xF = side < 0 ? fx0 : fx1; c.strokeStyle = 'rgba(160,110,60,.45)'; c.lineWidth = 6; c.beginPath(); c.moveTo(xN, 900); c.lineTo(xF, 720); c.stroke(); c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = 8; c.beginPath(); c.moveTo(xN, fy + 30); c.lineTo(xF, fy1); c.stroke(); }
    // doors: draw from far to near
    const tAt = x => x; const door = (side, t, open) => { // t in [0..1], 0 near
      const lerp = (a, b, k) => a + (b - a) * k; const xN = side < 0 ? 0 : W, xF = side < 0 ? fx0 : fx1;
      const k0 = t, k1 = t + .1; const xa = lerp(side < 0 ? 220 : W - 220, xF, k0), xb = lerp(side < 0 ? 520 : W - 520, xF, k0);
      const s = (xa - xF) / ((side < 0 ? 220 : W - 220) - xF); const bot = VY + (fy - VY) * s, top = VY + (220 - VY) * s; const bot2 = VY + (fy - VY) * s * .82, top2 = VY + (220 - VY) * s * .82; const xb2 = xF + (xb - xF) * 1;
      const x2 = xF + (xa - xF) * .82 * ((xb - xF) / (xa - xF)) ; const xs = [xa, xF + (xb - xF)];
      const pA = [xa, top], pB = [xa, bot]; const sb = (xb - xF) / ((side < 0 ? 220 : W - 220) - xF); const pC = [xb, VY + (fy - VY) * sb], pD = [xb, VY + (220 - VY) * sb];
      c.fillStyle = '#1a0c06'; poly(c, [[pA[0] - side * 14, pA[1] - 14], [pD[0] + side * 10, pD[1] - 10], [pC[0] + side * 10, pC[1]], [pB[0] - side * 14, pB[1]]]); c.fill();
      c.fillStyle = open ? '#020101' : '#3a2214'; poly(c, [pA, pD, pC, pB]); c.fill();
      if (!open) { c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = Math.max(2, 6 * s); for (const [a, b] of [[.12, .45], [.55, .9]]) { const L = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]; const tl = L(pA, pB, a), bl = L(pA, pB, b), tr = L(pD, pC, a), br = L(pD, pC, b); const i1 = L(tl, tr, .15), i2 = L(tl, tr, .85), i3 = L(bl, br, .85), i4 = L(bl, br, .15); poly(c, [i1, i2, i3, i4]); c.stroke(); }
        const kn = [pD[0] + (pA[0] - pD[0]) * .12, pD[1] + (pC[1] - pD[1]) * .55]; c.fillStyle = '#c8a050'; c.beginPath(); c.arc(kn[0], kn[1], Math.max(3, 12 * s), 0, 7); c.fill(); } };
    for (const t of [.85, .7, .5, .25, 0]) { door(-1, t, t === .5); door(1, t, t === .7); }
    // wall sconces (dim)
    for (const t of [.12, .4, .65]) for (const side of [-1, 1]) { const xN = side < 0 ? 0 : W, xF = side < 0 ? fx0 : fx1; const x = xN + (xF - xN) * (t * .9 + .05), s = 1 - (t * .9 + .05) * .85, y = VY + (520 - VY) * s; gl(c, x, y, 260 * s, '255,170,90', .35); c.fillStyle = '#ffd8a0'; c.beginPath(); c.arc(x, y, 10 * s + 2, 0, 7); c.fill(); c.fillStyle = '#6a4a20'; c.fillRect(x - 4 * s, y + 8 * s, 8 * s, 30 * s); }
    tex(c, r, 0, 0, W, H, '#3a2818', 2500, { al: .06 });
    // darkness toward the end
    const dg = c.createRadialGradient(VX, VY, 0, VX, VY, 900); dg.addColorStop(0, 'rgba(0,0,0,.92)'); dg.addColorStop(.3, 'rgba(0,0,0,.6)'); dg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = dg; c.fillRect(0, 0, W, H);
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(60,70,110,.35)'], [1, 'rgba(255,170,90,.2)']]); c.restore();
    done(c, r, W, H, P, { vig: .6 }); },
});
})();
