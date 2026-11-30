// LT B-set plates (review_studio, repair_shop, tech_studio, test_lab). Paint one or two at a time:
//   node shared/p2/paint.js linus-tech-tips/production/plates_b.js linus-tech-tips/production/plates tech_studio
// Helpers copied from prime/production/plates.js.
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


// ---- LT B-set helpers ----
const wallR = (c, r, x, y, w, h, col, o = {}) => P2.paintRegion(c, r, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], col, { density: o.d ?? 220, len: o.len ?? [30, 110], w: o.w ?? [5, 12], ang: o.ang ?? Math.PI / 2, angJ: o.angJ ?? .06, al: o.al ?? .22, topLight: o.top ?? -.04, botDark: o.bot ?? -.16, var: o.var ?? 8 });
const fanC = (c, x, y, rad, col = '#202228', blade = '#3a3e48', ring) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, rad, 0, 7); c.fill(); c.fillStyle = blade; for (let i = 0; i < 7; i++) { c.save(); c.translate(x, y); c.rotate(i * Math.PI * 2 / 7); c.beginPath(); c.ellipse(rad * .52, 0, rad * .42, rad * .16, .5, 0, 7); c.fill(); c.restore(); }
  c.fillStyle = '#101114'; c.beginPath(); c.arc(x, y, rad * .28, 0, 7); c.fill(); c.strokeStyle = ring ? `rgba(${ring},.9)` : 'rgba(255,255,255,.12)'; c.lineWidth = Math.max(1.5, rad * .08); c.beginPath(); c.arc(x, y, rad * .94, 0, 7); c.stroke(); if (ring) gl(c, x, y, rad * 1.8, ring, .25); };
// generic graphics card, side-on: shroud with fans, TOP-LEFT x,y
const gpuS = (c, r, x, y, w, h, col = '#2a2d34', ring) => { c.fillStyle = '#121317'; rr(c, x, y, w, h, h * .12); c.fill(); const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, P2.rgb(P2.shade(col, .25))); g.addColorStop(1, P2.rgb(P2.shade(col, -.3))); c.fillStyle = g; rr(c, x + 3, y + 3, w - 6, h - 6, h * .1); c.fill();
  const n = w / h > 2.6 ? 3 : 2, fr = h * .36; for (let i = 0; i < n; i++) fanC(c, x + w * (i + .5) / n, y + h * .52, fr, '#16171b', '#2e3138', ring);
  c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(x + 6, y + 5, w - 12, 3); c.fillStyle = '#b89a3a'; c.fillRect(x + w * .25, y + h, w * .4, 6); c.fillStyle = '#8a8e96'; c.fillRect(x - 8, y - 4, 10, h + 10); };
// motherboard face-on, TOP-LEFT
const mobo = (c, r, x, y, w, h, pcb = '#1c2a24') => { c.fillStyle = pcb; c.fillRect(x, y, w, h); c.strokeStyle = 'rgba(150,200,170,.14)'; c.lineWidth = 1.5; for (let i = 0; i < 28; i++) { const yy = y + r() * h, xx = x + r() * w * .4; c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + r() * w * .5, yy); c.lineTo(xx + r() * w * .5 + 10, yy + 10); c.stroke(); }
  c.fillStyle = '#9aa0a8'; c.fillRect(x + w * .3, y + h * .12, w * .26, w * .26); c.fillStyle = '#d0d4da'; c.fillRect(x + w * .34, y + h * .12 + w * .04, w * .18, w * .18);
  for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? '#2a2c30' : '#3a3c44'; c.fillRect(x + w * .66 + i * w * .05, y + h * .06, w * .03, h * .42); }
  c.fillStyle = '#3a3d46'; c.fillRect(x + w * .08, y + h * .06, w * .16, h * .3); c.fillRect(x + w * .3, y + h * .05, w * .3, h * .06); c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(x + w * .08, y + h * .06, w * .16, 3);
  for (let i = 0; i < 3; i++) { c.fillStyle = '#16181c'; c.fillRect(x + w * .1, y + h * (.58 + i * .12), w * .7, h * .03); } c.fillStyle = '#4a4e58'; c.fillRect(x + w * .62, y + h * .62, w * .2, w * .2); };
// open-air test bench rig sitting on a surface at base y; s=1 is ~240 wide
const rig = (c, r, x, base, s, o = {}) => { const w = 240 * s, h = 230 * s; shadow(c, x, base, w * .6, 10 * s, .45);
  c.fillStyle = '#6a6e76'; c.fillRect(x - w / 2, base - 26 * s, w, 8 * s); for (const dx of [-.46, .46]) c.fillRect(x + dx * w - 4 * s, base - 26 * s, 8 * s, 26 * s);
  c.fillStyle = '#3c4048'; c.fillRect(x - w * .42, base - h - 26 * s, 10 * s, h); c.fillRect(x + w * .38, base - h - 26 * s, 10 * s, h);
  mobo(c, r, x - w * .36, base - h - 10 * s, w * .72, h * .78, o.pcb);
  // tower cooler
  const cx = x - w * .05, cy = base - h * .78; c.fillStyle = '#b4b8c0'; for (let i = 0; i < 12; i++) c.fillRect(cx - 40 * s, cy - 60 * s + i * 7 * s, 80 * s, 4 * s); c.fillStyle = '#c87a3a'; for (const dx of [-24, -8, 8, 24]) c.fillRect(cx + dx * s - 2 * s, cy - 64 * s, 4 * s, 92 * s);
  fanC(c, cx - 48 * s, cy - 18 * s, 34 * s, '#1a1b20', '#3a3e48', o.ring); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(cx - 40 * s, cy - 60 * s, 80 * s, 3 * s);
  gpuS(c, r, x - w * .4, base - h * .42, w * .86, 56 * s, o.gpu || '#2a2d34', o.ring);
  c.strokeStyle = '#18191d'; c.lineWidth = 6 * s; c.lineCap = 'round'; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(x + w * .3, base - h * (.6 - k * .05)); c.bezierCurveTo(x + w * .6, base - h * .5, x + w * .55, base - 10 * s, x + w * .7 + k * 6 * s, base - 4 * s); c.stroke(); }
  c.fillStyle = '#1e2026'; c.fillRect(x + w * .52, base - 60 * s, 70 * s, 60 * s); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(x + w * .52, base - 60 * s, 70 * s, 3 * s); fanC(c, x + w * .52 + 35 * s, base - 30 * s, 22 * s); };
// abstract chart inside a rect
const chartIn = (c, r, x, y, w, h, kind, cols = ['80,220,255', '255,140,60', '120,255,150']) => { c.strokeStyle = 'rgba(255,255,255,.08)'; c.lineWidth = 1; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(x, y + h * i / 6); c.lineTo(x + w, y + h * i / 6); c.stroke(); }
  if (kind === 'bars') { const n = r.int(5, 8); for (let i = 0; i < n; i++) { const bh = h * r.range(.25, .9); c.fillStyle = `rgba(${cols[i % cols.length]},.85)`; c.fillRect(x + 8, y + 6 + i * (h - 12) / n, (w - 16) * r.range(.3, .95), (h - 12) / n * .62); } }
  else if (kind === 'vbars') { const n = r.int(8, 14); for (let i = 0; i < n; i++) { const bh = h * r.range(.2, .9); c.fillStyle = `rgba(${cols[i % cols.length]},.85)`; c.fillRect(x + 6 + i * (w - 12) / n, y + h - bh, (w - 12) / n * .7, bh - 4); } }
  else { cols.forEach((col, k) => { c.strokeStyle = `rgba(${col},.95)`; c.lineWidth = Math.max(2, h / 60); c.beginPath(); let v = r.range(.3, .7); for (let i = 0; i <= 40; i++) { v = Math.min(.92, Math.max(.08, v + r.gauss() * .07 + (k === 1 ? -.004 : .004))); const px = x + w * i / 40, py = y + h * (1 - v); i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); }); } };
// monitor on a stand: TOP-LEFT of panel, base y for the foot
const monitor = (c, r, x, y, w, h, base, o = {}) => { if (base) { c.fillStyle = '#1a1b1f'; c.fillRect(x + w / 2 - 10, y + h, 20, base - y - h - 6); rr(c, x + w / 2 - w * .2, base - 10, w * .4, 10, 4); c.fill(); }
  c.fillStyle = '#0c0d10'; rr(c, x - 8, y - 8, w + 16, h + 16, 8); c.fill(); vg(c, x, y, w, h, o.bg || [[0, '#0e1a2a'], [1, '#081018']]); chartIn(c, r, x + w * .05, y + h * .1, w * .9, h * .8, o.kind || 'line', o.cols);
  c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = 'rgba(255,255,255,.05)'; poly(c, [[x + w * .1, y], [x + w * .3, y], [x + w * .1, y + h], [x - w * .1, y + h]]); c.fill(); c.restore(); gl(c, x + w / 2, y + h / 2, Math.max(w, h) * .8, o.glow || '80,180,255', .16); };
// product box seen front-on with a top face; bottom-left x, base
const hwBox = (c, r, x, base, w, h, col, o = {}) => { const d = o.d ?? Math.min(18, h * .15); c.fillStyle = P2.rgb(P2.shade(col, .3)); poly(c, [[x, base - h], [x + w, base - h], [x + w + d * .6, base - h - d], [x + d * .6, base - h - d]]); c.fill(); c.fillStyle = P2.rgb(P2.shade(col, -.45)); poly(c, [[x + w, base], [x + w, base - h], [x + w + d * .6, base - h - d], [x + w + d * .6, base - d]]); c.fill();
  const g = c.createLinearGradient(0, base - h, 0, base); g.addColorStop(0, P2.rgb(P2.shade(col, .06))); g.addColorStop(1, P2.rgb(P2.shade(col, -.2))); c.fillStyle = g; c.fillRect(x, base - h, w, h);
  const acc = o.acc || r.pick(['#ff7a1a', '#e8e8ea', '#3aa8ff', '#d8ff3a', '#ff3a4a']); c.fillStyle = acc; c.fillRect(x, base - h * .2, w, h * .07); if (!o.plain && r() < .6) { c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, x + w * .15, base - h * .78, w * .7, h * .42, 4); c.fill(); if (w > 50) { fanC(c, x + w * .35, base - h * .57, Math.min(w, h) * .12, '#16171b', '#2c2f36'); fanC(c, x + w * .65, base - h * .57, Math.min(w, h) * .12, '#16171b', '#2c2f36'); } }
  c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(x + w * .12, base - h * .92, w * .4, Math.max(2, h * .04)); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 1.5; c.strokeRect(x, base - h, w, h); };
// labelled storage bin face (blank label with squiggle "text")
const bin = (c, r, x, y, w, h, col) => { c.fillStyle = P2.rgb(P2.shade(col, -.25)); c.fillRect(x, y, w, h); c.fillStyle = P2.rgb(P2.hex(col)); poly(c, [[x - 4, y + h * .35], [x + w + 4, y + h * .35], [x + w, y + h], [x, y + h]]); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(x - 4, y + h * .35, w + 8, 3);
  c.fillStyle = '#f2f0ea'; c.fillRect(x + w * .2, y + h * .5, w * .6, h * .22); c.strokeStyle = 'rgba(40,40,50,.6)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x + w * .26, y + h * .61); for (let k = 0; k < 6; k++) c.lineTo(x + w * (.28 + k * .08), y + h * (.58 + (k % 2) * .06)); c.stroke(); };
// metal shelving unit: x,y top-left, w,h; rows; fill(rowY, x0, x1)
const rack = (c, r, x, y, w, h, rows, col, fill) => { const sh = h / rows; for (let k = 0; k < rows; k++) { const sy = y + (k + 1) * sh; vg(c, x, sy - sh, w, sh, [[0, 'rgba(0,0,0,.18)'], [1, 'rgba(0,0,0,.05)']]); if (fill) fill(sy - 12, x + 16, x + w - 16, sh - 30); c.fillStyle = col; c.fillRect(x, sy - 12, w, 12); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x, sy - 12, w, 2); }
  c.fillStyle = P2.rgb(P2.shade(col, -.15)); c.fillRect(x - 10, y - 10, 14, h + 10); c.fillRect(x + w - 4, y - 10, 14, h + 10); c.fillStyle = 'rgba(0,0,0,.3)'; for (let yy = y; yy < y + h; yy += 22) { c.fillRect(x - 6, yy, 6, 8); c.fillRect(x + w, yy, 6, 8); } };
const softbox = (c, x, fy, s, dir, col = '255,246,230') => { shadow(c, x, fy, 110 * s, 16 * s, .45); c.strokeStyle = '#18191d'; c.lineWidth = 7 * s; c.lineCap = 'round'; const hy = fy - 520 * s; for (const dx of [-80, 0, 80]) { c.beginPath(); c.moveTo(x, fy - 120 * s); c.lineTo(x + dx * s, fy); c.stroke(); } c.beginPath(); c.moveTo(x, fy - 120 * s); c.lineTo(x, hy); c.stroke();
  c.save(); c.translate(x, hy - 60 * s); c.rotate(dir * .22); c.fillStyle = '#16171b'; poly(c, [[-dir * 60 * s, -60 * s], [-dir * 60 * s, 60 * s], [dir * 40 * s, 150 * s], [dir * 40 * s, -150 * s]]); c.fill(); const g = c.createLinearGradient(0, -150 * s, 0, 150 * s); g.addColorStop(0, '#fffaf0'); g.addColorStop(.5, '#ffffff'); g.addColorStop(1, '#efe8dc'); c.fillStyle = g; c.fillRect(dir * 40 * s - 14 * s, -150 * s, 28 * s, 300 * s); c.restore();
  gl(c, x + dir * 40 * s, hy - 60 * s, 420 * s, col, .5); gl(c, x + dir * 40 * s, hy - 60 * s, 130 * s, '255,255,255', .7); };
const plantTall = (c, r, x, base, s, pot = '#e8e4dc') => { shadow(c, x, base, 70 * s, 12 * s, .4); c.fillStyle = pot; rr(c, x - 44 * s, base - 110 * s, 88 * s, 110 * s, 10 * s); c.fill(); c.fillStyle = 'rgba(0,0,0,.15)'; c.fillRect(x + 14 * s, base - 110 * s, 30 * s, 110 * s); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x - 38 * s, base - 106 * s, 8 * s, 96 * s);
  for (let k = 0; k < 16; k++) { const a = -Math.PI / 2 + r.gauss() * .5, L = r.range(160, 360) * s, ex = x + Math.cos(a) * L * .6, ey = base - 110 * s + Math.sin(a) * L; c.strokeStyle = '#2e4a26'; c.lineWidth = 4 * s; c.beginPath(); c.moveTo(x, base - 110 * s); c.quadraticCurveTo(x + (ex - x) * .3, ey + L * .3, ex, ey); c.stroke();
    c.fillStyle = P2.rgb(P2.jitter(r() < .5 ? '#3f7a36' : '#5a9a4a', r, 16)); c.save(); c.translate(ex, ey); c.rotate(a + Math.PI / 2 + r.gauss() * .3); c.beginPath(); c.ellipse(0, 0, 34 * s, 60 * s, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(20,40,20,.5)'; c.lineWidth = 2 * s; c.beginPath(); c.moveTo(0, -56 * s); c.lineTo(0, 56 * s); c.stroke(); c.restore(); } };
const scope = (c, r, x, base, s, col = '#c8ccd2', trace = '80,255,200') => { const w = 220 * s, h = 140 * s; c.fillStyle = P2.rgb(P2.shade(col, -.2)); rr(c, x, base - h, w, h, 8 * s); c.fill(); c.fillStyle = col; rr(c, x + 4 * s, base - h + 4 * s, w - 8 * s, h - 12 * s, 6 * s); c.fill();
  c.fillStyle = '#06100c'; c.fillRect(x + 12 * s, base - h + 14 * s, w * .56, h * .66); c.strokeStyle = 'rgba(80,255,200,.15)'; c.lineWidth = 1; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(x + 12 * s + i * w * .56 / 6, base - h + 14 * s); c.lineTo(x + 12 * s + i * w * .56 / 6, base - h + 14 * s + h * .66); c.stroke(); }
  c.strokeStyle = `rgba(${trace},.95)`; c.lineWidth = 2.5 * s; c.beginPath(); for (let i = 0; i <= 60; i++) { const px = x + 12 * s + i * w * .56 / 60, py = base - h + 14 * s + h * .33 + Math.sin(i * .5) * h * .18 * (r() * .3 + .7); i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); gl(c, x + 12 * s + w * .28, base - h + 14 * s + h * .33, w * .4, trace, .25);
  for (let i = 0; i < 6; i++) { c.fillStyle = '#2a2c30'; c.beginPath(); c.arc(x + w * .72 + (i % 2) * w * .14, base - h + 30 * s + Math.floor(i / 2) * 32 * s, 10 * s, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x + w * .72 + (i % 2) * w * .14 - 2, base - h + 22 * s + Math.floor(i / 2) * 32 * s, 3, 6 * s); }
  for (let i = 0; i < 4; i++) { c.fillStyle = r.pick(['#e04040', '#2a2c30', '#e0c040', '#40a0e0']); c.beginPath(); c.arc(x + 20 * s + i * 26 * s, base - 14 * s, 6 * s, 0, 7); c.fill(); } };
const taskLamp = (c, bx, by, ex, ey, hx, hy, col = '255,210,140', s = 1) => { c.lineCap = 'round'; c.strokeStyle = '#2a2c30'; c.lineWidth = 8 * s; c.beginPath(); c.moveTo(bx, by); c.lineTo(ex, ey); c.lineTo(hx, hy); c.stroke(); c.fillStyle = '#2a2c30'; rr(c, bx - 30 * s, by - 8 * s, 60 * s, 12 * s, 4); c.fill();
  cone(c, hx, hy + 20 * s, 60 * s, 380 * s, 420 * s, col, .16); c.fillStyle = '#3a3d44'; poly(c, [[hx - 22 * s, hy - 10 * s], [hx + 22 * s, hy - 10 * s], [hx + 46 * s, hy + 24 * s], [hx - 46 * s, hy + 24 * s]]); c.fill(); c.fillStyle = `rgb(${col})`; c.beginPath(); c.ellipse(hx, hy + 24 * s, 42 * s, 7 * s, 0, 0, 7); c.fill(); gl(c, hx, hy + 30 * s, 220 * s, col, .55); };
const smoke = (c, r, x, y, h, a = .25) => { c.save(); c.lineCap = 'round'; for (let k = 0; k < 3; k++) { c.strokeStyle = `rgba(230,230,235,${a * (1 - k * .25)})`; c.lineWidth = 3 + k * 3; c.beginPath(); for (let i = 0; i <= 30; i++) { const t = i / 30, px = x + Math.sin(t * 9 + k * 2) * 12 * t + t * 18, py = y - t * h; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); } gl(c, x + 10, y - h * .5, h * .5, '220,220,230', a * .4); c.restore(); };
const solderStn = (c, r, x, base, s) => { c.fillStyle = '#c84a2a'; rr(c, x, base - 70 * s, 120 * s, 70 * s, 6 * s); c.fill(); c.fillStyle = '#101214'; c.fillRect(x + 12 * s, base - 58 * s, 60 * s, 26 * s); c.fillStyle = '#ff5a3a'; for (let i = 0; i < 3; i++) c.fillRect(x + 18 * s + i * 18 * s, base - 52 * s, 12 * s, 14 * s); gl(c, x + 42 * s, base - 45 * s, 40 * s, '255,80,50', .4);
  c.fillStyle = '#d8dce0'; c.beginPath(); c.arc(x + 96 * s, base - 30 * s, 12 * s, 0, 7); c.fill(); c.strokeStyle = '#7a7e86'; c.lineWidth = 3 * s; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(x + 160 * s, base - 30 * s - i * 9 * s, 18 * s, 6 * s, 0, 0, 7); c.stroke(); }
  c.fillStyle = '#2a2c30'; c.save(); c.translate(x + 160 * s, base - 50 * s); c.rotate(-.9); c.fillRect(-8 * s, -80 * s, 16 * s, 90 * s); c.fillStyle = '#c0c4c8'; c.fillRect(-3 * s, -120 * s, 6 * s, 42 * s); c.restore(); c.strokeStyle = '#1a1a1a'; c.lineWidth = 4 * s; c.beginPath(); c.moveTo(x + 120 * s, base - 30 * s); c.quadraticCurveTo(x + 140 * s, base, x + 150 * s, base - 40 * s); c.stroke(); };
const microscope = (c, x, base, s) => { shadow(c, x, base, 70 * s, 10 * s, .4); c.fillStyle = '#2a2c30'; rr(c, x - 60 * s, base - 22 * s, 120 * s, 22 * s, 6 * s); c.fill(); c.fillStyle = '#4a4e56'; c.fillRect(x + 20 * s, base - 220 * s, 26 * s, 200 * s); c.fillStyle = '#2a2c30'; c.save(); c.translate(x - 10 * s, base - 200 * s); c.rotate(-.35); c.fillRect(-14 * s, -80 * s, 28 * s, 120 * s); c.fillRect(-20 * s, -96 * s, 40 * s, 20 * s); c.restore();
  c.fillStyle = '#3a3d44'; c.fillRect(x - 30 * s, base - 110 * s, 70 * s, 16 * s); c.fillStyle = '#c0c4c8'; c.fillRect(x - 6 * s, base - 140 * s, 14 * s, 30 * s); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x + 22 * s, base - 216 * s, 4 * s, 190 * s); c.fillStyle = '#ffe9b0'; c.beginPath(); c.arc(x, base - 92 * s, 8 * s, 0, 7); c.fill(); gl(c, x, base - 92 * s, 60 * s, '255,240,200', .5); };
const laptopOpen = (c, r, x, base, s, lid = '#3a3d44', scr = true) => { const w = 260 * s; c.fillStyle = P2.rgb(P2.shade(lid, -.2)); poly(c, [[x - w / 2, base], [x + w / 2, base], [x + w / 2 - 20 * s, base - 22 * s], [x - w / 2 + 20 * s, base - 22 * s]]); c.fill(); c.fillStyle = 'rgba(0,0,0,.35)'; for (let i = 0; i < 4; i++) c.fillRect(x - w / 2 + 34 * s, base - 18 * s + i * 4 * s, w - 68 * s, 2 * s);
  c.fillStyle = lid; poly(c, [[x - w / 2 + 20 * s, base - 22 * s], [x + w / 2 - 20 * s, base - 22 * s], [x + w / 2 - 4 * s, base - 190 * s], [x - w / 2 + 4 * s, base - 190 * s]]); c.fill();
  if (scr) { vg(c, x - w / 2 + 18 * s, base - 180 * s, w - 36 * s, 148 * s, [[0, '#1a3a5a'], [1, '#0a1a2a']]); chartIn(c, r, x - w / 2 + 26 * s, base - 172 * s, w - 52 * s, 130 * s, r.pick(['line', 'vbars'])); gl(c, x, base - 110 * s, 160 * s, '100,180,255', .2); } };
const cableTray = (c, x0, x1, y, h = 36) => { c.fillStyle = 'rgba(30,30,34,.9)'; for (let i = 0; i < 8; i++) { c.strokeStyle = ['#1a1a1d', '#2a2a2f', '#3a1a1a', '#1a2a3a'][i % 4]; c.lineWidth = 7; c.beginPath(); c.moveTo(x0, y + h * .5 + (i % 3) * 4); for (let x = x0; x <= x1; x += 120) c.lineTo(x, y + h * .5 + (i % 3) * 4 + Math.sin(x * .01 + i) * 3); c.stroke(); }
  c.strokeStyle = '#8a8e96'; c.lineWidth = 3; c.beginPath(); c.moveTo(x0, y + h); c.lineTo(x1, y + h); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); c.lineWidth = 1.5; for (let x = x0; x < x1; x += 18) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + h); c.stroke(); } };
const studioCam = (c, x, fy, s, dir) => { shadow(c, x, fy, 140 * s, 20 * s, .5); c.strokeStyle = '#15161a'; c.lineWidth = 8 * s; c.lineCap = 'round'; const hy = fy - 400 * s; for (const dx of [-100, 0, 100]) { c.beginPath(); c.moveTo(x, hy); c.lineTo(x + dx * s, fy); c.stroke(); } c.fillStyle = '#2a2c32'; c.fillRect(x - 30 * s, hy - 10 * s, 60 * s, 30 * s);
  c.fillStyle = '#1c1e24'; rr(c, x - 80 * s, hy - 130 * s, 150 * s, 120 * s, 10 * s); c.fill(); c.fillStyle = '#2c2f38'; rr(c, x - dir * 110 * s - 40 * s, hy - 120 * s, 60 * s, 80 * s, 6 * s); c.fill(); vg(c, x - dir * 110 * s - 34 * s, hy - 114 * s, 48 * s, 62 * s, [[0, '#2a4a6a'], [1, '#14243a']]);
  const lx = x + dir * 70 * s; c.fillStyle = '#121317'; poly(c, [[lx, hy - 110 * s], [lx + dir * 120 * s, hy - 120 * s], [lx + dir * 120 * s, hy - 10 * s], [lx, hy - 30 * s]]); c.fill(); c.fillStyle = '#0a0b0e'; c.beginPath(); c.ellipse(lx + dir * 120 * s, hy - 65 * s, 14 * s, 54 * s, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(140,170,230,.5)'; c.beginPath(); c.ellipse(lx + dir * 120 * s, hy - 72 * s, 6 * s, 20 * s, 0, 0, 7); c.fill();
  c.fillStyle = '#ff3030'; c.fillRect(x - 60 * s, hy - 120 * s, 8 * s, 8 * s); gl(c, x - 56 * s, hy - 116 * s, 20 * s, '255,50,50', .6); c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(x - 76 * s, hy - 126 * s, 140 * s, 5 * s); c.strokeStyle = '#15161a'; c.lineWidth = 5 * s; c.beginPath(); c.moveTo(x, hy + 20 * s); c.lineTo(x - dir * 120 * s, hy + 60 * s); c.stroke(); };
const concrete = (c, r, y0, y1, col, o = {}) => { const W = c.canvas.width; vg(c, 0, y0, W, y1 - y0, [[0, P2.rgb(P2.shade(col, o.far ?? -.08))], [1, P2.rgb(P2.shade(col, o.near ?? .04))]]);
  P2.fillStrokes(c, r, [0, y0, W, y1 - y0], () => true, { n: o.n ?? 7000, len: [40, 160], w: [4, 12], ang: 0, angJ: .05, al: .14, colFn: (x, y) => P2.shade(P2.jitter(col, r, 10), r.range(-.1, .08)) });
  for (let i = 0; i < 40; i++) { const x = r() * W, y = y0 + r() * (y1 - y0); c.fillStyle = `rgba(0,0,0,${r.range(.02, .06)})`; c.beginPath(); c.ellipse(x, y, r.range(60, 260), r.range(8, 30), 0, 0, 7); c.fill(); } };

window.PLATES = Object.assign(window.PLATES || {}, {
  // tech_studio: big bright modern tech-YouTube studio, orange/white. Floor y 1250. Review bench top y 1060, x 700-1860 (presenter behind it, centre x 1000-1560 of bench kept low).
  //   Wall display (abstract charts) x 1560-1880 y 250-500. Pegboard wall x 620-1940 y 170-930. Cameras at x ~420 & ~2140, softboxes at x ~140 & ~2420.
  tech_studio: (c, r, W, H, P) => { const fy = 1250, wb = 990;
    // ceiling with truss + track lights
    vg(c, 0, 0, W, 130, [[0, '#24262c'], [1, '#3c3f46']]); c.fillStyle = '#5a5e66'; c.fillRect(0, 70, W, 10); c.fillRect(0, 112, W, 8); c.strokeStyle = '#4a4e56'; c.lineWidth = 4; for (let x = 0; x < W; x += 60) { c.beginPath(); c.moveTo(x, 80); c.lineTo(x + 30, 112); c.lineTo(x + 60, 80); c.stroke(); }
    // back wall: warm white plaster with painted texture
    wallR(c, r, 0, 130, W, wb - 130, '#ebe5db', { top: .06, bot: -.14, d: 180 });
    // side wall sections in pale timber slats
    for (const [x0, x1] of [[0, 600], [1960, W]]) { for (let x = x0; x < x1; x += 24) { vg(c, x, 130, 16, wb - 130, [[0, '#d8c09a'], [1, '#b8996e']]); c.fillStyle = 'rgba(255,240,210,.35)'; c.fillRect(x, 130, 3, wb - 130); c.fillStyle = 'rgba(60,40,20,.25)'; c.fillRect(x + 16, 130, 8, wb - 130); } }
    c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(0, 130, W, 16);
    // cable tray along the ceiling
    cableTray(c, 0, W, 150, 34); for (const x of [380, 980, 1580, 2180]) { c.strokeStyle = '#1a1a1e'; c.lineWidth = 6; c.beginPath(); c.moveTo(x, 184); c.quadraticCurveTo(x + 30, 260, x + 80, 190); c.stroke(); }
    // pegboard wall
    const px0 = 620, px1 = 1940, py0 = 180, py1 = 930; vg(c, px0, py0, px1 - px0, py1 - py0, [[0, '#f6f3ee'], [1, '#ddd6cc']]); c.fillStyle = 'rgba(70,60,50,.4)'; for (let y = py0 + 20; y < py1; y += 28) for (let x = px0 + 20; x < px1; x += 28) { c.beginPath(); c.arc(x, y, 3.2, 0, 7); c.fill(); }
    gl(c, 1280, 500, 900, '255,140,50', .12);
    const ledBar = (x, y, w, h, col = '255,122,26') => { gl(c, x + w / 2, y + h / 2, Math.max(w, h) * .55, col, .45); c.fillStyle = `rgb(${col})`; c.fillRect(x, y, w, h); c.fillStyle = 'rgba(255,240,220,.9)'; c.fillRect(x + (h > w ? w * .3 : 0), y + (h > w ? 0 : h * .3), h > w ? w * .4 : w, h > w ? h : h * .4); };
    ledBar(px0 - 14, py0 - 14, px1 - px0 + 28, 12); ledBar(px0 - 14, py0 - 14, 12, py1 - py0 + 14); ledBar(px1 + 2, py0 - 14, 12, py1 - py0 + 14);
    // horizontal orange accent stripes across the pegboard (no logo)
    for (const [y, w, x] of [[250, 460, 700], [290, 300, 700]]) ledBar(x, y, w, 10);
    // hanging items on pegboard: fans, GPUs, cable coils, tools
    for (let i = 0; i < 5; i++) fanC(c, 720 + i * 92, 380, 38, '#22242a', '#3a3e48', i % 2 ? '255,140,50' : '255,255,255');
    gpuS(c, r, 700, 450, 300, 90, '#2a2d34', '255,140,50'); gpuS(c, r, 700, 570, 260, 80, '#d8dade');
    for (let i = 0; i < 4; i++) { const cx = 1080 + i * 110; c.fillStyle = '#4a4e56'; c.fillRect(cx - 3, 350, 6, 24); c.strokeStyle = ['#1a1a1e', '#ff7a1a', '#2a2a30', '#e8e8ea'][i]; c.lineWidth = 7; for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(cx, 420 + k * 3, 34 - k * 2, 46, 0, 0, 7); c.stroke(); } }
    for (let i = 0; i < 9; i++) { const tx = 1060 + i * 46; c.fillStyle = '#4a4e56'; c.fillRect(tx - 2, 520, 4, 18); c.fillStyle = r.pick(['#ff7a1a', '#1a1a1e', '#e8e8ea']); rr(c, tx - 10, 538, 20, 60, 6); c.fill(); c.fillStyle = '#c0c4ca'; c.fillRect(tx - 3, 598, 6, r.range(50, 90)); }
    // wall display with abstract benchmark charts
    monitor(c, r, 1560, 250, 330, 200, 0, { kind: 'vbars', cols: ['255,122,26', '240,240,240', '120,200,255'], bg: [[0, '#1c1e24'], [1, '#101116']], glow: '255,160,90' });
    c.fillStyle = '#ffffff'; c.fillRect(1560, 470, 330, 4);
    // floating shelves with boxed hardware on pegboard right
    for (const sy of [600, 760]) { c.fillStyle = '#2a2c32'; c.fillRect(1520, sy, 400, 12); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(1520, sy, 400, 2); let x = 1530; while (x < 1880) { const w = r.range(50, 110), h = r.range(60, 120); hwBox(c, r, x, sy, w, h, r.pick(['#1e2026', '#f0eeea', '#2a3a5a', '#3a3d44', '#ff7a1a'])); x += w + 14; } }
    // left: tall shelving with boxed hardware and PC cases
    const shelfFill = (by, x0, x1, hh) => { let x = x0; while (x < x1 - 30) { const k = r(); if (k < .2) { const w = 80, h = Math.min(hh, 150); c.fillStyle = '#1a1b20'; c.fillRect(x, by - h, w, h); c.fillStyle = 'rgba(120,180,255,.25)'; c.fillRect(x + 8, by - h + 10, w - 30, h - 20); fanC(c, x + 30, by - h * .7, 16, '#111', '#2a2a2e', '255,140,50'); fanC(c, x + 30, by - h * .35, 16, '#111', '#2a2a2e', '255,140,50'); x += w + 10; } else { const w = r.range(40, 110), h = Math.min(hh, r.range(50, 140)); hwBox(c, r, x, by, w, h, r.pick(['#1e2026', '#f0eeea', '#2a3a5a', '#3a3d44', '#c84a2a', '#e8e4dc'])); if (r() < .4 && h < hh - 60) hwBox(c, r, x + 6, by - h, w - 12, r.range(30, 50), r.pick(['#f0eeea', '#1e2026'])); x += w + 6; } } };
    rack(c, r, 70, 210, 480, 770, 4, '#3a3d44', shelfFill); rack(c, r, 2010, 210, 480, 770, 4, '#3a3d44', shelfFill);
    for (const x of [310, 2250]) { gl(c, x, 230, 300, '255,230,200', .22); }
    // floor: pale polished concrete
    c.fillStyle = '#1a1b1f'; c.fillRect(0, wb - 8, W, 18);
    concrete(c, r, wb + 10, H, '#bdb7ae'); reflect(c, wb + 10, 260, .22, 6);
    c.strokeStyle = 'rgba(80,70,60,.18)'; c.lineWidth = 2; for (let i = -6; i <= 12; i++) { c.beginPath(); c.moveTo(1280 + (i * 320 - 1280) * .55, wb + 10); c.lineTo(1280 + (i * 320 - 1280) * 1.4, H); c.stroke(); }
    // grey floor mat with orange border under the presenter
    c.save(); c.globalAlpha = .9; c.fillStyle = '#4a4c52'; poly(c, [[560, 1170], [2000, 1170], [2160, 1400], [400, 1400]]); c.fill(); c.strokeStyle = '#ff7a1a'; c.lineWidth = 6; c.stroke(); c.restore();
    P2.fillStrokes(c, r, [400, 1170, 1760, 230], (x, y) => y > 1172 && y < 1398, { n: 1500, len: [20, 60], w: [3, 6], ang: 0, angJ: .2, al: .12, col: [90, 92, 100] });
    // low sideboard along the pegboard base with towers and boxes
    vg(c, 640, 870, 1280, 124, [[0, '#2a2c32'], [1, '#18191d']]); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(640, 870, 1280, 3); for (let k = 1; k < 6; k++) { c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(640 + k * 213, 880, 3, 110); c.fillStyle = '#8a8e96'; c.fillRect(640 + k * 213 - 30, 925, 20, 4); }
    for (const [tx, tw] of [[690, 120], [1770, 120]]) { c.fillStyle = '#16171b'; c.fillRect(tx, 700, tw, 170); c.fillStyle = 'rgba(160,200,255,.2)'; c.fillRect(tx + 10, 712, tw - 40, 146); for (let k = 0; k < 3; k++) fanC(c, tx + tw - 26, 730 + k * 50, 20, '#111', '#2a2a2e', '255,140,50'); gl(c, tx + tw / 2, 785, 160, '255,140,50', .25); }
    hwBox(c, r, 840, 870, 110, 80, '#f0eeea'); hwBox(c, r, 1640, 870, 100, 90, '#1e2026', { acc: '#ff7a1a' });
    // plants near wall
    plantTall(c, r, 600, 1010, 1.05); plantTall(c, r, 1965, 1010, .95, '#2a2c32');
    // review bench (centre)
    shadow(c, 1280, 1300, 700, 30, .5); c.fillStyle = '#f2f0ec'; c.fillRect(730, 1092, 1100, 200); vg(c, 730, 1092, 1100, 200, [[0, 'rgba(0,0,0,.08)'], [1, 'rgba(0,0,0,.25)']]);
    for (let k = 0; k < 3; k++) { c.strokeStyle = 'rgba(0,0,0,.08)'; c.lineWidth = 3; c.strokeRect(760 + k * 360, 1120, 330, 140); }
    ledBar(730, 1278, 1100, 8); gl(c, 1280, 1300, 700, '255,122,26', .18);
    // butcher-block top
    vg(c, 700, 1060, 1160, 34, [[0, '#d8a870'], [1, '#9a6a3a']]); for (let x = 700; x < 1860; x += 38) { c.fillStyle = `rgba(${r() < .5 ? '120,70,30' : '240,200,150'},.15)`; c.fillRect(x, 1060, 36, 34); } c.fillStyle = 'rgba(255,240,210,.7)'; c.fillRect(700, 1060, 1160, 3);
    // bench props (centre kept low)
    rig(c, r, 860, 1060, .95, { ring: '255,140,50' });
    hwBox(c, r, 1010, 1060, 90, 70, '#1e2026', { acc: '#ff7a1a' });
    c.fillStyle = '#3a3e48'; rr(c, 1140, 1044, 280, 16, 4); c.fill(); c.fillStyle = '#5a5e68'; c.fillRect(1150, 1046, 260, 3); // anti-static mat
    gpuS(c, r, 1180, 1012, 190, 32, '#d8dade');
    monitor(c, r, 1600, 880, 230, 140, 1060, { kind: 'line', cols: ['255,140,50', '240,240,240'] });
    c.fillStyle = '#1a1b1f'; rr(c, 1460, 1044, 120, 14, 4); c.fill(); c.fillStyle = '#ffffff'; rr(c, 1500, 1012, 34, 44, 5); c.fill(); c.fillStyle = '#ff7a1a'; c.fillRect(1500, 1026, 34, 8);
    // studio cameras and softboxes at the sides
    softbox(c, 150, 1330, 1.15, 1); softbox(c, 2410, 1330, 1.15, -1);
    studioCam(c, 400, 1360, 1.05, 1); studioCam(c, 2160, 1360, 1.05, -1);
    // light pools
    gl(c, 1280, 1150, 1000, '255,236,210', .14); gl(c, 1280, 650, 1200, '255,250,240', .1);
    c.save(); c.globalCompositeOperation = 'soft-light'; hg(c, 0, 0, W, H, [[0, 'rgba(255,170,90,.35)'], [.5, 'rgba(255,240,220,.2)'], [1, 'rgba(255,160,80,.35)']]); c.restore();
    done(c, r, W, H, P, { vig: .32 }); },

  // test_lab: clean cool-white hardware test lab. Floor y 1250; clear centre x 560-2000 for 1-2 people.
  //   Thermal chamber x 110-560 y 330-1010 (window x 170-430 y 420-760). Back glass partition x 900-1660 y 250-780. Bin wall x 2000-2500 y 250-760.
  //   Front side benches: left top y 1010 x 0-500, right top y 1010 x 2060-2560 (thermal cam monitors there).
  test_lab: (c, r, W, H, P) => { const fy = 1250, wb = 1000;
    // ceiling tiles + panel lights
    vg(c, 0, 0, W, 150, [[0, '#c8d0d8'], [1, '#e0e6ec']]); c.strokeStyle = 'rgba(90,100,115,.25)'; c.lineWidth = 2; for (let x = 0; x < W; x += 160) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 150); c.stroke(); } for (const y of [50, 100]) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    for (const x of [200, 760, 1320, 1880]) { c.fillStyle = '#f8fcff'; c.fillRect(x, 56, 440, 36); gl(c, x + 220, 100, 520, '220,238,255', .45); }
    // back wall: pale blue-grey painted panels
    wallR(c, r, 0, 150, W, wb - 150, '#d6dee6', { top: .1, bot: -.1, d: 190 }); c.strokeStyle = 'rgba(80,95,110,.2)'; c.lineWidth = 2; for (let x = 0; x < W; x += 256) { c.beginPath(); c.moveTo(x, 150); c.lineTo(x, wb); c.stroke(); }
    c.fillStyle = '#5a7fa0'; c.fillRect(0, 800, W, 22); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(0, 800, W, 3); c.fillStyle = '#3a4048'; c.fillRect(0, 150, W, 10);
    // glass partition to a second lab (depth)
    const gx = 900, gy = 250, gw = 760, gh = 530; c.save(); c.beginPath(); c.rect(gx, gy, gw, gh); c.clip();
    vg(c, gx, gy, gw, gh, [[0, '#e8f0f6'], [1, '#c8d4de']]); for (let i = 0; i < 4; i++) { c.fillStyle = '#f4f8fc'; c.fillRect(gx + 40 + i * 190, gy + 20, 140, 14); gl(c, gx + 110 + i * 190, gy + 30, 140, '230,244,255', .4); }
    c.fillStyle = 'rgba(90,110,130,.55)'; c.fillRect(gx, gy + 400, gw, 16); c.fillStyle = 'rgba(70,85,100,.45)'; c.fillRect(gx, gy + 416, gw, 114);
    for (let i = 0; i < 6; i++) { const mx = gx + 30 + i * 125; c.fillStyle = 'rgba(30,40,55,.7)'; c.fillRect(mx, gy + 300, 90, 60); c.fillStyle = 'rgba(80,200,255,.5)'; c.fillRect(mx + 6, gy + 306, 78, 48); c.fillStyle = 'rgba(30,40,55,.6)'; c.fillRect(mx + 40, gy + 360, 10, 40); c.fillStyle = 'rgba(40,45,55,.55)'; c.fillRect(mx + 10, gy + 370, 60, 30); }
    c.fillStyle = 'rgba(200,215,230,.35)'; c.fillRect(gx, gy, gw, gh); c.restore();
    c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = 'rgba(255,255,255,.12)'; poly(c, [[gx + 100, gy], [gx + 260, gy], [gx + 80, gy + gh], [gx - 80, gy + gh]]); c.fill(); poly(c, [[gx + 520, gy], [gx + 580, gy], [gx + 400, gy + gh], [gx + 340, gy + gh]]); c.fill(); c.restore();
    c.fillStyle = '#8a929c'; c.fillRect(gx - 10, gy - 10, gw + 20, 10); c.fillRect(gx - 10, gy + gh, gw + 20, 12); c.fillRect(gx - 10, gy, 10, gh); c.fillRect(gx + gw, gy, 10, gh); c.fillRect(gx + gw / 2 - 5, gy, 10, gh);
    // bin wall on the right
    rack(c, r, 2010, 250, 490, 520, 5, '#8a929c', (by, x0, x1, hh) => { const cols = ['#3a7ac0', '#d8dde2', '#3a7ac0', '#e05a3a', '#3a7ac0']; for (let x = x0; x < x1 - 70; x += 80) bin(c, r, x, by - hh + 4, 70, hh - 4, cols[(x / 80 | 0) % cols.length]); });
    // back wall benches with monitors
    for (const [bx, bw] of [[580, 300], [1690, 300]]) { c.fillStyle = '#e8ecf0'; c.fillRect(bx, 880, bw, 16); c.fillStyle = '#3a5a7a'; c.fillRect(bx, 872, bw, 8); vg(c, bx + 10, 896, bw - 20, wb - 896, [[0, '#b8c0c8'], [1, '#8a929c']]); for (let k = 0; k < 2; k++) { c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(bx + 20 + k * (bw - 40) / 2, 910, (bw - 60) / 2, 70); c.fillStyle = '#5a626c'; c.fillRect(bx + 20 + k * (bw - 40) / 2 + (bw - 60) / 4 - 15, 940, 30, 4); } }
    monitor(c, r, 600, 700, 160, 100, 872, { kind: 'line' }); monitor(c, r, 1720, 690, 200, 116, 872, { kind: 'vbars', cols: ['80,220,255', '255,120,80'] });
    rig(c, r, 820, 872, .5); rig(c, r, 1960, 872, .5);
    // thermal chamber (left)
    const tx = 110, ty = 330, tw = 450, th = 680; shadow(c, tx + tw / 2, wb + 10, tw * .6, 20, .45);
    const tg = c.createLinearGradient(tx, 0, tx + tw, 0); tg.addColorStop(0, '#a8b0b8'); tg.addColorStop(.4, '#e4e8ec'); tg.addColorStop(1, '#8a929c'); c.fillStyle = tg; rr(c, tx, ty, tw, th, 10); c.fill();
    P2.fillStrokes(c, r, [tx, ty, tw, th], () => true, { n: 600, len: [40, 140], w: [2, 4], ang: Math.PI / 2, angJ: .02, al: .12, col: [255, 255, 255] });
    c.fillStyle = '#2a2e34'; rr(c, 160, 400, 290, 380, 12); c.fill(); vg(c, 172, 412, 266, 356, [[0, '#2a5a8a'], [1, '#0e2440']]); gl(c, 305, 590, 240, '120,200,255', .5);
    for (let k = 0; k < 3; k++) { c.fillStyle = '#9aa4b0'; c.fillRect(180, 520 + k * 100, 250, 6); } gpuS(c, r, 200, 470, 200, 46, '#3a3d44'); mobo(c, r, 210, 560, 180, 50); hwBox(c, r, 220, 720, 160, 60, '#5a626c', { acc: '#3aa8ff' });
    for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(220,240,255,${r.range(.2, .6)})`; c.beginPath(); c.arc(180 + r() * 250, 420 + r() * 340, r.range(1, 3), 0, 7); c.fill(); }
    c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = 'rgba(255,255,255,.15)'; poly(c, [[200, 412], [280, 412], [210, 768], [172, 768]]); c.fill(); c.restore();
    c.fillStyle = '#c8ccd2'; c.fillRect(440, 520, 22, 140); c.fillStyle = '#5a626c'; c.fillRect(444, 540, 14, 100);
    c.fillStyle = '#1a1d22'; rr(c, 470, 400, 76, 200, 6); c.fill(); c.fillStyle = '#0a1a10'; c.fillRect(478, 412, 60, 40); c.fillStyle = '#50ffa0'; for (let k = 0; k < 3; k++) c.fillRect(484, 418 + k * 11, r.range(20, 48), 5); gl(c, 508, 432, 60, '80,255,160', .3); for (let k = 0; k < 4; k++) { c.fillStyle = ['#e04040', '#40c060', '#d0d4da', '#d0d4da'][k]; c.beginPath(); c.arc(492 + (k % 2) * 30, 480 + Math.floor(k / 2) * 36, 9, 0, 7); c.fill(); }
    c.fillStyle = '#e0a030'; c.fillRect(480, 560, 56, 22); c.fillStyle = '#7a8088'; c.fillRect(tx, ty + th - 40, tw, 40); for (let k = 0; k < 8; k++) { c.fillStyle = '#4a5058'; c.fillRect(tx + 20 + k * 54, ty + th - 30, 36, 6); }
    c.strokeStyle = '#2a2e34'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(tx + 60, ty); c.quadraticCurveTo(tx + 80, ty - 100, tx + 220, 160); c.stroke();
    // floor: light grey ESD vinyl tiles
    c.fillStyle = '#4a525c'; c.fillRect(0, wb, W, 14); concrete(c, r, wb + 14, H, '#c4cad0', { n: 5000 });
    c.strokeStyle = 'rgba(70,80,95,.22)'; c.lineWidth = 2; for (let i = -8; i <= 16; i++) { c.beginPath(); c.moveTo(1280 + (i * 200 - 1280) * .6, wb + 14); c.lineTo(1280 + (i * 200 - 1280) * 1.6, H); c.stroke(); } for (let k = 1; k < 9; k++) { const y = wb + 14 + (H - wb - 14) * Math.pow(k / 9, 1.5); c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    reflect(c, wb + 14, 240, .25, 5);
    c.fillStyle = 'rgba(230,190,40,.75)'; c.fillRect(0, 1150, 540, 10); c.fillRect(2020, 1150, 540, 10);
    // mid row of benches (behind the floor line)
    for (const [x0, x1] of [[570, 900], [1660, 1990]]) { shadow(c, (x0 + x1) / 2, 1140, (x1 - x0) * .6, 16, .45); c.fillStyle = '#8a929c'; for (const lx of [x0 + 16, x1 - 30]) c.fillRect(lx, 1000, 14, 140); c.fillStyle = '#5a626c'; c.fillRect(x0 + 16, 1100, x1 - x0 - 32, 10);
      vg(c, x0, 985, x1 - x0, 22, [[0, '#eef1f4'], [1, '#aab2ba']]); c.fillStyle = '#3a6a9a'; c.fillRect(x0 + 8, 978, x1 - x0 - 16, 9); }
    monitor(c, r, 600, 850, 150, 92, 978, { kind: 'bars', cols: ['80,220,255', '255,140,80'] }); rig(c, r, 820, 978, .45, { ring: '120,220,255' }); rig(c, r, 1730, 978, .45); monitor(c, r, 1820, 846, 150, 96, 978, { kind: 'line' });
    // ESD warning plates (symbol only) and wall cable trunking
    for (const x of [600, 1780]) { c.fillStyle = '#f0c020'; poly(c, [[x, 640], [x + 50, 640], [x + 25, 596]]); c.fill(); c.strokeStyle = '#1a1a1a'; c.lineWidth = 3; c.stroke(); c.beginPath(); c.moveTo(x + 18, 630); c.lineTo(x + 30, 612); c.stroke(); }
    c.fillStyle = '#c8ced4'; c.fillRect(0, 846, W, 20); c.fillStyle = 'rgba(0,0,0,.15)'; c.fillRect(0, 862, W, 4); for (let x = 60; x < W; x += 300) { c.fillStyle = '#f4f4f2'; c.fillRect(x, 849, 26, 14); c.fillStyle = '#e04040'; c.fillRect(x + 30, 849, 26, 14); }
    // floor cable ramp + trolley
    c.fillStyle = '#e8c020'; poly(c, [[540, 1196], [2020, 1196], [2030, 1214], [530, 1214]]); c.fill(); c.fillStyle = '#2a2c30'; for (let x = 560; x < 2010; x += 60) poly(c, [[x, 1198], [x + 30, 1198], [x + 20, 1212], [x - 10, 1212]]), c.fill();
    vg(c, 0, 1100, W, H - 1100, [[0, 'rgba(40,55,70,0)'], [1, 'rgba(40,55,70,.22)']]);
    // front side benches with blue anti-static mats
    const fb = (x0, x1, flip) => { shadow(c, (x0 + x1) / 2, 1320, (x1 - x0) * .55, 24, .5); c.fillStyle = '#9aa2ac'; for (const lx of [x0 + 30, x1 - 50]) c.fillRect(lx, 1030, 20, 290); c.fillStyle = '#6a727c'; c.fillRect(x0 + 30, 1240, x1 - x0 - 60, 14);
      vg(c, x0, 1010, x1 - x0, 30, [[0, '#f2f4f6'], [1, '#b8c0c8']]); c.fillStyle = '#3a6a9a'; c.fillRect(x0 + 10, 1000, x1 - x0 - 20, 12); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x0 + 10, 1000, x1 - x0 - 20, 2);
      c.fillStyle = '#c8ccd2'; c.fillRect(x0 + 20, 1110, x1 - x0 - 40, 10); hwBox(c, r, x0 + 60, 1110, 120, 60, '#3a7ac0', { acc: '#e8e8ea' }); hwBox(c, r, x0 + 220, 1110, 100, 50, '#d8dde2'); };
    fb(-20, 500); fb(2060, 2580);
    // left bench: open rig + thermal camera on tripod
    rig(c, r, 150, 1000, .95, { ring: '120,220,255' });
    const tcam = (x, y, dir) => { c.strokeStyle = '#2a2c30'; c.lineWidth = 6; for (const dx of [-40, 0, 40]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + dx, 1000); c.stroke(); } c.fillStyle = '#e8c020'; rr(c, x - 50, y - 70, 100, 70, 8); c.fill(); c.fillStyle = '#1a1c20'; c.beginPath(); c.arc(x + dir * 50, y - 35, 22, 0, 7); c.fill(); c.fillStyle = '#4a3a6a'; c.beginPath(); c.arc(x + dir * 50, y - 35, 12, 0, 7); c.fill();
      const sx = x - dir * 30 - 40; c.fillStyle = '#1a1c20'; c.fillRect(sx, y - 64, 60, 50); const g = c.createRadialGradient(sx + 30, y - 40, 2, sx + 30, y - 40, 30); g.addColorStop(0, '#fff6a0'); g.addColorStop(.3, '#ff6a20'); g.addColorStop(.6, '#b02070'); g.addColorStop(1, '#201060'); c.fillStyle = g; c.fillRect(sx + 4, y - 60, 52, 42); };
    tcam(390, 860, -1);
    monitor(c, r, 2110, 790, 260, 160, 1000, { kind: 'line', cols: ['255,90,60', '255,200,60', '80,220,255'] });
    // thermal image monitor on right bench
    c.fillStyle = '#0c0d10'; rr(c, 2392, 822, 156, 116, 6); c.fill(); { const g = c.createRadialGradient(2470, 885, 4, 2470, 885, 80); g.addColorStop(0, '#fffbe0'); g.addColorStop(.2, '#ffb030'); g.addColorStop(.45, '#e0302a'); g.addColorStop(.7, '#8a1a7a'); g.addColorStop(1, '#1a0a4a'); c.fillStyle = g; c.fillRect(2400, 830, 140, 100); } c.fillStyle = '#1a1b1f'; c.fillRect(2462, 938, 16, 62); gl(c, 2470, 880, 160, '255,120,60', .25);
    rig(c, r, 2380, 1110, .55);
    // cool overall wash
    gl(c, 1280, 700, 1300, '235,245,255', .16); gl(c, 1280, 1200, 900, '220,235,255', .12);
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(180,210,240,.35)'], [1, 'rgba(120,150,190,.3)']]); c.restore();
    done(c, r, W, H, P, { vig: .3 }); },

  // review_studio: dark serious hardware-review studio, black acoustic foam, teal backlight. Floor y 1250.
  //   Desk top y 1000, x 760-1800 (front edge). Reviewer chair behind desk centre: seat x 1280, seat y ~1010 (hidden by desk), chair back x 1170-1390 top y 700.
  //   Big desk monitor (graphs) x 1450-1790 y 610-850. Side test benches: left top y 980 x 60-640, right top y 980 x 1920-2500.
  review_studio: (c, r, W, H, P) => { const fy = 1250, wb = 980;
    vg(c, 0, 0, W, wb, [[0, '#07090b'], [1, '#101417']]); P.paintRegion(c, r, [[0, 0], [W, 0], [W, wb], [0, wb]], '#0d1114', { density: 260, len: [40, 120], w: [6, 14], ang: Math.PI / 2, angJ: .05, al: .22, topLight: -.1, botDark: .02 });
    // acoustic foam panels with teal backlight around each
    const foam = (x0, y0, w, h, col) => { gl(c, x0 + w / 2, y0 + h / 2, Math.max(w, h) * .75, '40,220,210', .2); c.fillStyle = 'rgba(60,240,225,.8)'; c.fillRect(x0 - 5, y0 - 5, w + 10, h + 10); c.fillStyle = '#050607'; c.fillRect(x0 - 2, y0 - 2, w + 4, h + 4);
      const s = 40; for (let y = y0; y < y0 + h - 1; y += s) for (let x = x0; x < x0 + w - 1; x += s) { const flip = ((x - x0) / s + (y - y0) / s) % 2, lt = P2.rgb(P2.shade(col, .12)), dk = P2.rgb(P2.shade(col, -.5));
        c.fillStyle = flip ? lt : dk; poly(c, [[x, y], [x + s, y], [x + s / 2, y + s / 2]]); c.fill(); c.fillStyle = flip ? dk : lt; poly(c, [[x, y + s], [x + s, y + s], [x + s / 2, y + s / 2]]); c.fill(); c.fillStyle = P2.rgb(P2.hex(col)); poly(c, [[x, y], [x + s / 2, y + s / 2], [x, y + s]]); c.fill(); poly(c, [[x + s, y], [x + s / 2, y + s / 2], [x + s, y + s]]); c.fill(); } };
    for (const [x, y, w, h] of [[80, 180, 400, 560], [560, 140, 320, 360], [1680, 140, 320, 360], [2080, 180, 400, 560]]) foam(x, y, w, h, '#1a1e22');
    // centre: backlit display wall of graphics cards on shelves (behind reviewer)
    vg(c, 940, 160, 680, 560, [[0, '#0a1214'], [1, '#061012']]); c.strokeStyle = 'rgba(60,240,225,.9)'; c.lineWidth = 5; c.strokeRect(940, 160, 680, 560); gl(c, 1280, 440, 600, '40,200,200', .18);
    for (let k = 0; k < 3; k++) { const sy = 320 + k * 170; c.fillStyle = '#1a2224'; c.fillRect(950, sy, 660, 10); c.fillStyle = 'rgba(60,240,225,.7)'; c.fillRect(950, sy + 10, 660, 3); gl(c, 1280, sy + 12, 400, '60,240,225', .14);
      let x = 970; while (x < 1560) { const w = r.range(110, 150), h = r.range(40, 56); c.save(); c.translate(x + w / 2, sy - h / 2 - 30); c.rotate(-.05); gpuS(c, r, -w / 2, -h / 2, w, h, r.pick(['#22262c', '#3a3e46', '#c8ccd2', '#1a1c20'])); c.restore(); c.fillStyle = '#2a2e34'; c.fillRect(x + w / 2 - 20, sy - 30, 40, 30); x += w + 30; } }
    c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(940, 160, 680, 560);
    // lower wall: black slatted panel with teal strip
    for (let x = 0; x < W; x += 22) { vg(c, x, 760, 14, wb - 760, [[0, '#141a1d'], [1, '#0a0d0f']]); } c.fillStyle = 'rgba(60,240,225,.85)'; c.fillRect(0, 756, W, 4); gl(c, 640, 758, 700, '40,220,210', .14); gl(c, 1920, 758, 700, '40,220,210', .14);
    // ceiling grid lights (dim)
    c.fillStyle = '#050607'; c.fillRect(0, 0, W, 70); for (const x of [400, 1280, 2160]) { c.fillStyle = '#20262a'; c.fillRect(x - 6, 0, 12, 100); c.fillStyle = '#2a3034'; rr(c, x - 50, 100, 100, 40, 8); c.fill(); cone(c, x, 140, 90, 700, 900, '220,240,240', .05); gl(c, x, 140, 120, '230,250,250', .3); }
    // floor: dark polished concrete with teal reflections
    c.fillStyle = '#020303'; c.fillRect(0, wb - 6, W, 14); concrete(c, r, wb + 8, H, '#1c2226', { n: 6000, far: -.2, near: .05 }); reflect(c, wb + 8, 260, .3, 7);
    gl(c, 1280, 1180, 900, '40,200,200', .07);
    c.save(); c.translate(1280, 1300); c.scale(1, .16); c.fillStyle = '#121618'; c.beginPath(); c.arc(0, 0, 900, 0, 7); c.fill(); c.strokeStyle = 'rgba(60,240,225,.35)'; c.lineWidth = 30; c.beginPath(); c.arc(0, 0, 860, 0, 7); c.stroke(); c.restore();
    P2.fillStrokes(c, r, [380, 1160, 1800, 280], (x, y) => Math.pow((x - 1280) / 900, 2) + Math.pow((y - 1300) / 144, 2) < 1, { n: 2500, len: [10, 30], w: [2, 5], ang: 0, angJ: 1, al: .15, col: [40, 50, 54] });
    c.strokeStyle = '#050607'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(640, 1120); c.bezierCurveTo(700, 1300, 760, 1250, 800, 1240); c.stroke(); c.beginPath(); c.moveTo(1920, 1120); c.bezierCurveTo(1860, 1300, 1800, 1250, 1770, 1240); c.stroke();
    // side test benches
    const bench = (x0, x1) => { shadow(c, (x0 + x1) / 2, 1250, (x1 - x0) * .55, 24, .6); c.fillStyle = '#1a1e22'; for (const lx of [x0 + 20, x1 - 40]) { c.fillRect(lx, 1000, 20, 250); c.fillStyle = 'rgba(60,240,225,.25)'; c.fillRect(lx, 1000, 3, 250); c.fillStyle = '#1a1e22'; } c.fillStyle = '#121518'; c.fillRect(x0 + 20, 1160, x1 - x0 - 40, 12);
      vg(c, x0, 980, x1 - x0, 26, [[0, '#2a3034'], [1, '#14181b']]); c.fillStyle = 'rgba(60,240,225,.5)'; c.fillRect(x0, 980, x1 - x0, 2); c.fillStyle = 'rgba(60,240,225,.9)'; c.fillRect(x0 + 10, 1004, x1 - x0 - 20, 3); gl(c, (x0 + x1) / 2, 1006, (x1 - x0) * .5, '40,220,210', .18);
      // bundled cable loom under bench
      c.strokeStyle = '#0a0b0c'; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0 + 40, 1020); c.quadraticCurveTo((x0 + x1) / 2, 1080, x1 - 40, 1020); c.stroke(); c.strokeStyle = 'rgba(60,240,225,.35)'; c.lineWidth = 3; for (let k = 1; k < 8; k++) { const t = k / 8, x = x0 + 40 + (x1 - x0 - 80) * t, y = 1020 + 120 * t * (1 - t); c.beginPath(); c.moveTo(x, y - 10); c.lineTo(x, y + 10); c.stroke(); } };
    bench(60, 640); bench(1920, 2500);
    rig(c, r, 220, 980, 1, { ring: '60,240,225', pcb: '#141a1c' }); rig(c, r, 2340, 980, 1, { ring: '60,240,225', gpu: '#c8ccd2', pcb: '#141a1c' });
    scope(c, r, 400, 980, .9, '#3a4046', '60,240,225'); scope(c, r, 400, 852, .8, '#3a4046', '255,200,80');
    scope(c, r, 1950, 980, .9, '#3a4046', '255,120,90'); monitor(c, r, 1970, 690, 200, 120, 846, { kind: 'line', cols: ['60,240,225', '255,120,90'], glow: '60,220,210' });
    c.fillStyle = '#1a1e22'; c.fillRect(1950, 846, 210, 8); c.fillRect(2050, 846, 10, 100);
    // chair (behind desk centre)
    gl(c, 1280, 780, 380, '40,200,200', .12);
    c.fillStyle = '#0c0e10'; rr(c, 1170, 700, 220, 320, 40); c.fill(); const cg = c.createLinearGradient(1170, 0, 1390, 0); cg.addColorStop(0, '#1a1e22'); cg.addColorStop(.5, '#2a3034'); cg.addColorStop(1, '#121518'); c.fillStyle = cg; rr(c, 1182, 712, 196, 296, 34); c.fill();
    c.strokeStyle = 'rgba(60,240,225,.35)'; c.lineWidth = 4; c.beginPath(); c.roundRect(1176, 706, 208, 308, 38); c.stroke(); c.fillStyle = 'rgba(0,0,0,.35)'; for (let k = 0; k < 4; k++) c.fillRect(1200, 760 + k * 56, 160, 4);
    for (const sx of [1140, 1420]) { c.fillStyle = '#121518'; rr(c, sx - 14, 880, 28, 120, 8); c.fill(); }
    // desk
    shadow(c, 1280, 1255, 620, 30, .7); vg(c, 790, 1026, 980, 224, [[0, '#14181b'], [1, '#090b0c']]); c.fillStyle = 'rgba(60,240,225,.95)'; c.fillRect(790, 1238, 980, 6); gl(c, 1280, 1242, 620, '40,220,210', .3);
    for (let k = 0; k < 4; k++) { c.strokeStyle = 'rgba(80,120,120,.15)'; c.lineWidth = 2; c.strokeRect(810 + k * 240, 1050, 220, 170); }
    vg(c, 760, 1000, 1040, 28, [[0, '#3a4044'], [1, '#1a1e22']]); c.fillStyle = 'rgba(160,255,245,.4)'; c.fillRect(760, 1000, 1040, 2);
    // big desk monitor with graphs
    monitor(c, r, 1450, 610, 340, 240, 1000, { kind: 'line', cols: ['60,240,225', '255,120,90', '240,240,240'], bg: [[0, '#0c1416'], [1, '#060a0c']], glow: '60,220,210' });
    c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(1470, 630, 300, 20);
    // desk-top items: keyboard, power meter, mug, small fan on a stand
    c.fillStyle = '#16191c'; rr(c, 1130, 986, 300, 16, 4); c.fill(); c.fillStyle = 'rgba(60,240,225,.25)'; c.fillRect(1134, 988, 292, 3);
    c.fillStyle = '#2a3034'; rr(c, 860, 930, 150, 70, 6); c.fill(); c.fillStyle = '#081210'; c.fillRect(872, 942, 126, 34); c.fillStyle = '#60ffe0'; for (let k = 0; k < 4; k++) c.fillRect(880 + k * 30, 950, 22, 18); gl(c, 935, 959, 90, '60,240,225', .3);
    c.fillStyle = '#d8dcdc'; rr(c, 1040, 950, 40, 50, 6); c.fill(); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(1062, 950, 18, 50);
    // floor PC tower beside desk
    c.fillStyle = '#0a0c0e'; c.fillRect(640, 1060, 110, 190); c.fillStyle = 'rgba(60,240,225,.12)'; c.fillRect(650, 1072, 70, 166); for (let k = 0; k < 3; k++) fanC(c, 690, 1105 + k * 52, 22, '#060708', '#1a1e22', '60,240,225'); shadow(c, 695, 1252, 90, 10, .6);
    // key light softbox (dim, side)
    softbox(c, 2470, 1330, 1, -1, '200,240,240');
    c.save(); c.globalCompositeOperation = 'soft-light'; hg(c, 0, 0, W, H, [[0, 'rgba(40,160,160,.22)'], [.5, 'rgba(10,20,30,.2)'], [1, 'rgba(40,160,160,.22)']]); c.restore();
    done(c, r, W, H, P, { vig: .5 }); },

  // repair_shop: busy New York-style electronics repair shop, warm task lamps, brick. Floor y 1250 (in front of counter).
  //   Counter top y 1050, x 500-2100 (person stands BEHIND it, centre x 1100-1500 kept low). Pegboard of tools x 900-1660 y 290-780.
  //   Parts drawers x 110-820 y 250-830. Repair shelves x 1740-2450 y 300-830. Neon OPEN sign x 1760-2080 y 160-260.
  repair_shop: (c, r, W, H, P) => { const fy = 1250, wb = 990;
    // pressed-tin ceiling
    vg(c, 0, 0, W, 140, [[0, '#3a3430'], [1, '#5a5048']]); for (let x = 0; x < W; x += 80) for (let y = 0; y < 140; y += 70) { c.strokeStyle = 'rgba(255,230,200,.12)'; c.lineWidth = 2; c.strokeRect(x + 6, y + 6, 68, 58); c.beginPath(); c.arc(x + 40, y + 35, 16, 0, 7); c.stroke(); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(x + 6, y + 58, 68, 6); }
    c.fillStyle = '#2a2420'; c.fillRect(0, 136, W, 14);
    // exposed brick wall
    bricks(c, r, 0, 150, W, wb - 150, '#8a4a36', { bw: 64, bh: 24, mortar: '#6a5a4c' });
    vg(c, 0, 150, W, wb - 150, [[0, 'rgba(20,10,5,.35)'], [.5, 'rgba(20,10,5,.1)'], [1, 'rgba(20,10,5,.45)']]);
    // pipes / conduit
    c.strokeStyle = '#4a4440'; c.lineWidth = 16; c.beginPath(); c.moveTo(0, 190); c.lineTo(W, 190); c.stroke(); c.strokeStyle = 'rgba(255,220,180,.25)'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 184); c.lineTo(W, 184); c.stroke(); c.strokeStyle = '#3a3430'; c.lineWidth = 8; c.beginPath(); c.moveTo(860, 190); c.lineTo(860, 290); c.moveTo(2500, 190); c.lineTo(2500, wb); c.stroke();
    // parts drawers wall (left)
    c.fillStyle = '#2a2622'; c.fillRect(100, 240, 730, 600); for (let j = 0; j < 12; j++) for (let i = 0; i < 9; i++) { const x = 112 + i * 80, y = 252 + j * 48; c.fillStyle = P2.rgb(P2.jitter(['#c8c0b0', '#9aa4a0', '#c8b890', '#6a8a9a', '#d8d0c0', '#8a9a7a'][(i * 7 + j * 3 + (j >> 2)) % 6], r, 10)); c.fillRect(x, y, 72, 42); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x, y + 36, 72, 6); c.fillStyle = '#f4f0e6'; c.fillRect(x + 14, y + 8, 44, 12); c.strokeStyle = 'rgba(40,40,50,.5)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x + 18, y + 14); for (let k = 0; k < 5; k++) c.lineTo(x + 22 + k * 7, y + 12 + (k % 2) * 4); c.stroke(); c.fillStyle = '#2a2622'; c.fillRect(x + 28, y + 26, 16, 5); if (r() < .12) { c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(x, y + 42, 72, 10); } }
    c.fillStyle = 'rgba(255,220,170,.25)'; c.fillRect(100, 240, 730, 3);
    // pegboard of tools (centre)
    vg(c, 900, 290, 760, 490, [[0, '#c8a878'], [1, '#a88858']]); c.fillStyle = 'rgba(60,40,20,.45)'; for (let y = 304; y < 780; y += 22) for (let x = 914; x < 1660; x += 22) { c.beginPath(); c.arc(x, y, 2.6, 0, 7); c.fill(); } c.strokeStyle = '#4a3420'; c.lineWidth = 8; c.strokeRect(900, 290, 760, 490);
    for (let i = 0; i < 14; i++) { const tx = 940 + i * 50; c.fillStyle = '#5a5a5e'; c.fillRect(tx - 2, 320, 4, 14); c.fillStyle = r.pick(['#d83a2a', '#e8c020', '#2a5aa0', '#1a1a1a']); rr(c, tx - 9, 334, 18, 56, 5); c.fill(); c.fillStyle = '#c0c4ca'; c.fillRect(tx - 2, 390, 4, r.range(40, 80)); }
    for (let i = 0; i < 5; i++) { const tx = 960 + i * 120; c.strokeStyle = '#3a3a3e'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(tx - 20, 560); c.lineTo(tx, 480); c.lineTo(tx + 20, 560); c.stroke(); c.fillStyle = r.pick(['#d83a2a', '#e8c020', '#2a5aa0']); c.fillRect(tx - 28, 560, 16, 60); c.fillRect(tx + 12, 560, 16, 60); }
    for (let i = 0; i < 3; i++) { const cx = 1560, cy = 360 + i * 120; c.strokeStyle = ['#d83a2a', '#1a1a1a', '#e8e8ea'][i]; c.lineWidth = 6; for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(cx, cy + k * 3, 40 - k * 3, 34, 0, 0, 7); c.stroke(); } }
    c.fillStyle = '#3a3a3e'; c.fillRect(1180, 660, 340, 10); for (let i = 0; i < 6; i++) { c.fillStyle = r.pick(['#5a8a5a', '#2a2a2e', '#c8a040']); c.fillRect(1196 + i * 54, 620, 40, 40); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(1196 + i * 54, 620, 40, 4); }
    gl(c, 1280, 520, 600, '255,190,120', .12);
    // repair shelves (right) with laptops, phones, boards and ticket tags
    rack(c, r, 1750, 300, 690, 540, 4, '#5a4a3a', (by, x0, x1, hh) => { let x = x0; while (x < x1 - 40) { const k = r(); if (k < .4) { const w = r.range(120, 170), n = r.int(1, 4); for (let m = 0; m < n; m++) { c.fillStyle = P2.rgb(P2.jitter(r.pick(['#3a3d44', '#9aa0a8', '#2a2c30', '#c8ccd2']), r, 10)); rr(c, x + r.range(-4, 4), by - 14 - m * 16, w, 14, 3); c.fill(); } c.fillStyle = '#f4e8b0'; c.save(); c.translate(x + w - 10, by - 10 - n * 16); c.rotate(.3); c.fillRect(0, 0, 22, 30); c.restore(); x += w + 14; }
      else if (k < .7) { for (let m = 0; m < 4; m++) { c.fillStyle = '#16171b'; rr(c, x + m * 30, by - 64, 24, 50, 4); c.fill(); c.fillStyle = r() < .3 ? 'rgba(120,180,255,.6)' : '#24262c'; c.fillRect(x + m * 30 + 3, by - 60, 18, 40); } x += 134; }
      else { mobo(c, r, x, by - hh + 20, 110, hh - 34, r.pick(['#1c3a2a', '#1a1c2a'])); x += 124; } } });
    // neon OPEN sign (generic word allowed)
    c.fillStyle = 'rgba(10,6,6,.85)'; rr(c, 1760, 160, 320, 100, 10); c.fill(); gl(c, 1920, 210, 260, '255,60,60', .45); txt(c, 'OPEN', 1920, 212, 76, 'rgba(255,60,50,.6)', { w: 900 }); txt(c, 'OPEN', 1920, 212, 70, '#ffd0c8', { w: 800 }); c.strokeStyle = 'rgba(255,80,60,.9)'; c.lineWidth = 5; c.beginPath(); c.roundRect(1772, 172, 296, 76, 12); c.stroke();
    // pendant lamps
    pendant(c, 640, 150, 300, '255,190,110', .8); pendant(c, 1920, 150, 300, '255,190,110', .8);
    // floor: worn checker tiles
    c.fillStyle = '#1a1410'; c.fillRect(0, wb - 4, W, 12);
    { const y0 = wb + 8; for (let j = 0; j < 9; j++) { const ya = y0 + (H - y0) * Math.pow(j / 9, 1.4), yb = y0 + (H - y0) * Math.pow((j + 1) / 9, 1.4); for (let i = -14; i < 28; i++) { const sx = (yy) => 1280 + (i * 140 - 1280) * (.6 + (yy - y0) / (H - y0) * .9), sx2 = (yy) => 1280 + ((i + 1) * 140 - 1280) * (.6 + (yy - y0) / (H - y0) * .9); c.fillStyle = (i + j) % 2 ? '#d8cfc0' : '#2a2622'; poly(c, [[sx(ya), ya], [sx2(ya), ya], [sx2(yb), yb], [sx(yb), yb]]); c.fill(); } } }
    P2.fillStrokes(c, r, [0, wb + 8, W, H - wb - 8], () => true, { n: 5000, len: [30, 120], w: [4, 10], ang: 0, angJ: .1, al: .12, colFn: () => P2.jitter('#6a5a48', r, 30) });
    vg(c, 0, wb + 8, W, H - wb - 8, [[0, 'rgba(30,20,10,.5)'], [1, 'rgba(30,20,10,.1)']]);
    // side clutter: tall cabinet with boxes (left), stool and boxes (right)
    shadow(c, 240, 1270, 220, 24, .6); vg(c, 40, 640, 380, 630, [[0, '#4a3a2c'], [1, '#2a2018']]); c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 3; for (let k = 0; k < 4; k++) c.strokeRect(60, 660 + k * 150, 340, 140); for (let k = 0; k < 4; k++) { c.fillStyle = '#b8a070'; c.fillRect(210, 720 + k * 150, 40, 8); }
    hwBox(c, r, 70, 640, 160, 110, '#b8946a', { acc: '#8a6a4a', plain: true }); hwBox(c, r, 240, 640, 140, 80, '#c8a478', { acc: '#8a6a4a', plain: true }); hwBox(c, r, 110, 530, 120, 70, '#a88458', { acc: '#8a6a4a', plain: true });
    for (const [x, w, h] of [[2180, 200, 150], [2390, 150, 110], [2220, 150, 90]]) hwBox(c, r, x, x === 2220 ? 1120 : 1270, w, h, '#b8946a', { acc: '#8a6a4a', plain: true });
    // counter: glass display case front + wood top
    shadow(c, 1300, 1280, 900, 34, .65); vg(c, 520, 1076, 1560, 200, [[0, '#2a221c'], [1, '#14100c']]);
    c.fillStyle = 'rgba(170,200,210,.18)'; c.fillRect(540, 1090, 1520, 140); for (let i = 0; i < 26; i++) { const x = 560 + i * 58; const k = i % 3; if (k === 0) { c.fillStyle = '#16171b'; rr(c, x, 1150, 30, 60, 4); c.fill(); c.fillStyle = 'rgba(120,180,255,.4)'; c.fillRect(x + 3, 1154, 24, 48); } else if (k === 1) { c.strokeStyle = r.pick(['#e8e8ea', '#1a1a1a', '#d83a2a']); c.lineWidth = 4; c.beginPath(); c.ellipse(x + 20, 1190, 20, 14, 0, 0, 7); c.stroke(); } else { c.fillStyle = '#1c3a2a'; c.fillRect(x, 1170, 44, 40); c.fillStyle = '#9aa0a8'; c.fillRect(x + 14, 1180, 14, 14); } }
    c.fillStyle = '#8a7a6a'; c.fillRect(540, 1210, 1520, 6); gl(c, 1300, 1120, 700, '255,220,170', .12); c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = 'rgba(255,255,255,.1)'; for (const x of [700, 1300, 1800]) { poly(c, [[x, 1090], [x + 60, 1090], [x - 20, 1230], [x - 80, 1230]]); c.fill(); } c.restore();
    c.fillStyle = '#3a2c20'; for (const x of [520, 1290, 2060]) c.fillRect(x, 1076, 20, 200);
    vg(c, 500, 1050, 1600, 30, [[0, '#b07a48'], [1, '#6a4428']]); for (let x = 500; x < 2100; x += 3) { if (r() < .2) { c.fillStyle = `rgba(${r() < .5 ? '60,30,10' : '255,210,160'},.12)`; c.fillRect(x, 1050, 2, 26); } } c.fillStyle = 'rgba(255,230,190,.7)'; c.fillRect(500, 1050, 1600, 3);
    // counter-top work: left station
    c.fillStyle = '#2a6a7a'; c.fillRect(540, 1040, 520, 12); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(540, 1040, 520, 2);
    microscope(c, 620, 1046, 1.1); solderStn(c, r, 700, 1046, .9); smoke(c, r, 850, 940, 160, .3);
    laptopOpen(c, r, 960, 1046, .7, '#2a2c30'); mobo(c, r, 870, 1010, 70, 32, '#1c3a2a');
    taskLamp(c, 530, 1046, 560, 760, 760, 780, '255,210,140', 1.1);
    // centre: small parts tray + screwdriver kit (kept low)
    c.fillStyle = '#1a1b1f'; rr(c, 1140, 1032, 160, 20, 4); c.fill(); for (let i = 0; i < 6; i++) { c.fillStyle = r.pick(['#c8a040', '#9aa0a8', '#d83a2a']); c.beginPath(); c.arc(1156 + i * 26, 1038, 5, 0, 7); c.fill(); }
    c.fillStyle = '#d83a2a'; rr(c, 1340, 1030, 120, 22, 5); c.fill(); for (let i = 0; i < 8; i++) { c.fillStyle = '#c0c4ca'; c.fillRect(1350 + i * 13, 1022, 4, 10); }
    // right station
    c.fillStyle = '#2a6a7a'; c.fillRect(1540, 1040, 520, 12); mobo(c, r, 1580, 1000, 120, 46, '#1a1c2a'); laptopOpen(c, r, 1640, 1046, .55, '#9aa0a8', false); c.fillStyle = '#1c3a2a'; poly(c, [[1580, 1046], [1700, 1046], [1690, 1030], [1590, 1030]]); c.fill();
    solderStn(c, r, 1760, 1046, .9); smoke(c, r, 1900, 950, 150, .28); microscope(c, 1990, 1046, 1.1); scope(c, r, 1860, 960, .55, '#c8ccd2', '255,220,80');
    taskLamp(c, 2080, 1046, 2050, 760, 1850, 790, '255,210,140', 1.1);
    // warm atmosphere
    gl(c, 1280, 700, 1200, '255,180,100', .1); c.save(); c.globalCompositeOperation = 'soft-light'; hg(c, 0, 0, W, H, [[0, 'rgba(255,160,80,.35)'], [.5, 'rgba(255,200,140,.2)'], [1, 'rgba(255,160,80,.35)']]); c.restore();
    done(c, r, W, H, P, { vig: .45 }); },
});
})();
