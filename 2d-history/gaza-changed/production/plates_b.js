// GZ B-set background plates. Paint:
//   nice -n 10 node shared/p2/paint.js gaza-changed/production/plates_b.js gaza-changed/production/plates <names>
// Plates 2560x1440, empty sets. Helper header copied from logan-janko/production/plates_a.js.
// FLOOR Y (feet line): summit_room 1250 | dunes_tents 1250 | inspection_yard 1250 | bakery_dawn 1250 | screening_room 1250 (aisle floor; seat backs y 1120-1440)
//   checkpoint 1250 | hospital_day 1250 | camp_night 1250 | beach_grey 1250 (sand; sea horizon 780) | food_hub 1250 | newsroom 1250
//   ruins_dusk 1250 | ruins_wide none (aerial) | beach_night 1250 (foreground dune crest)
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


// ---- LJ painters ----

// ---------- GZ helpers ----------
const sh = (col, k) => P2.rgb(P2.shade(col, k));
// low flat-roofed concrete block with window grid, parapet, roof water tanks; o.ruin -> broken top + holes; o.lit -> some warm windows
const bldg = (c, r, x, base, w, h, col, o = {}) => { const top = base - h;
  ENV.box(c, r, x, top, w, h, col, { density: 50, top: .06, bot: -.2 });
  if (o.ruin) { c.save(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.moveTo(x - 2, top - 2); let px = x; while (px < x + w) { px += r.range(20, 70); c.lineTo(Math.min(px, x + w + 2), top + r.range(0, h * o.ruin)); } c.lineTo(x + w + 2, top - 4); c.closePath(); c.fill(); c.restore(); }
  else { c.fillStyle = sh(col, -.15); c.fillRect(x - 4, top - 10, w + 8, 14); c.fillStyle = sh(col, .15); c.fillRect(x - 4, top - 10, w + 8, 3);
    const nt = o.tanks ?? r.int(0, 3); for (let i = 0; i < nt; i++) { const tx = x + r.range(.1, .8) * w, tw = Math.min(48, Math.max(16, w * .08)); c.fillStyle = o.tankCol || r.pick(['#1e2024', '#2a2c30', '#3a4048']); rr(c, tx, top - 10 - tw * 1.1, tw, tw * 1.1, 4); c.fill(); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(tx + 3, top - 10 - tw * 1.05, 3, tw); c.fillStyle = '#3a3a3a'; c.fillRect(tx + 2, top - 10, 3, 4); c.fillRect(tx + tw - 5, top - 10, 3, 4); } }
  const fl = Math.max(1, Math.round(h / (o.fh || 90))), fh = h / fl, nw = Math.max(1, Math.round(w / (o.ww || 70)));
  for (let f = 0; f < fl; f++) for (let i = 0; i < nw; i++) { const wx = x + (i + .25) * w / nw, wy = top + f * fh + fh * .25, ww = w / nw * .5, wh = fh * .45; if (r() < (o.skip ?? .12)) continue;
    const lit = o.lit && r() < o.lit; c.fillStyle = lit ? `rgba(255,${r.int(170, 210)},110,.9)` : (o.ruin && r() < .5 ? 'rgba(8,6,6,.85)' : sh(col, -.5)); c.fillRect(wx, wy, ww, wh);
    if (lit) gl(c, wx + ww / 2, wy + wh / 2, ww * 1.6, '255,190,110', .3); else if (!o.ruin && r() < .5) { c.fillStyle = sh(r.pick(['#5a6a70', '#7a5a40', '#4a5a4a', '#8a8070']), -.1); c.fillRect(wx, wy, ww, wh * r.range(.3, 1)); }
    c.fillStyle = sh(col, .18); c.fillRect(wx - 3, wy + wh, ww + 6, 4); }
  if (o.ruin) { for (let i = 0; i < 3; i++) { const hx = x + r.range(.1, .8) * w, hy = top + r.range(.2, .7) * h, hr = r.range(.06, .16) * w; c.fillStyle = 'rgba(14,10,10,.9)'; c.beginPath(); for (let k = 0; k < 9; k++) { const a = k / 9 * 6.28, d = hr * r.range(.6, 1.1); c.lineTo(hx + Math.cos(a) * d, hy + Math.sin(a) * d * .8); } c.fill();
      c.strokeStyle = '#4a4440'; c.lineWidth = 2; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(hx + r.range(-hr, hr), hy - hr * .7); c.lineTo(hx + r.range(-hr, hr) * 1.3, hy + r.range(-hr, hr)); c.stroke(); } } }
  c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(x + w - 8, top, 8, h); };
// a row of buildings across [x0,x1]
const skyline = (c, r, x0, x1, base, hmin, hmax, cols, o = {}) => { let x = x0; while (x < x1) { const w = r.range(o.wmin || 120, o.wmax || 260), h = r.range(hmin, hmax); bldg(c, r, x, base, w, h, r.pick(cols), o); x += w + r.range(o.gap0 ?? -10, o.gap1 ?? 20); } };
// rubble heap
const rubble = (c, r, x0, x1, base, hh, cols, n = 400) => { for (let i = 0; i < n; i++) { const t = r(), x = x0 + t * (x1 - x0), env = Math.sin(t * Math.PI), y = base - r() * hh * env, s = r.range(6, 34) * (.6 + env * .6);
    c.fillStyle = sh(r.pick(cols), r.range(-.25, .15)); c.beginPath(); const k = r.int(4, 6); for (let j = 0; j < k; j++) { const a = j / k * 6.28 + r() * .5; c.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s * .6); } c.fill();
    if (r() < .06) { c.strokeStyle = '#3a2a20'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + r.range(-40, 40), y - r.range(20, 70)); c.stroke(); } } };
// chain-link fence with posts and wire on top
const fence = (c, r, x0, x1, base, h, col = '150,155,160', o = {}) => { const top = base - h; c.save(); c.strokeStyle = `rgba(${col},${o.a ?? .35})`; c.lineWidth = 1.5; const st = o.mesh || 16;
  for (let x = x0 - h; x < x1; x += st) { c.beginPath(); c.moveTo(Math.max(x, x0), top + Math.max(0, x0 - x)); c.lineTo(Math.min(x + h, x1), top + Math.min(h, x1 - x)); c.stroke(); c.beginPath(); c.moveTo(Math.min(x + h, x1), top + Math.max(0, x + h - x1)); c.lineTo(Math.max(x, x0), top + Math.min(h, x + h - x0)); c.stroke(); }
  c.restore(); c.fillStyle = o.post || '#3a3e44'; for (let x = x0; x <= x1; x += o.ps || 220) { c.fillRect(x - 4, top - (o.wire ? 40 : 0), 8, h + (o.wire ? 40 : 0)); }
  c.fillRect(x0, top, x1 - x0, 5); if (o.wire) { c.strokeStyle = o.post || '#3a3e44'; c.lineWidth = 2; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(x0, top - 12 - k * 12); c.lineTo(x1, top - 12 - k * 12); c.stroke(); }
    c.lineWidth = 1.5; for (let x = x0; x < x1; x += 22) { c.beginPath(); c.ellipse(x, top - 30, 10, 14, 0, 0, 7); c.stroke(); } } };
// concrete jersey barrier (front view)
const barrier = (c, r, x, base, w, h, col = '#a8a49a') => { shadow(c, x + w / 2, base, w * .7, 14, .45); c.fillStyle = col; poly(c, [[x, base], [x + w, base], [x + w - w * .12, base - h * .3], [x + w - w * .2, base - h], [x + w * .2, base - h], [x + w * .12, base - h * .3]]); c.fill();
  tex(c, r, x + w * .15, base - h, w * .7, h, col, 60, { al: .2, len: [6, 20], w: [2, 5] }); c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(x + w * .2, base - h, w * .6, 4); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x, base - 8, w, 8); };
// tall T-wall slab
const twall = (c, r, x, base, w, h, col = '#9a968c') => { c.fillStyle = sh(col, -.2); c.fillRect(x - 10, base - 40, w + 20, 40); ENV.box(c, r, x, base - h, w, h - 30, col, { density: 30 }); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x + w - 6, base - h, 6, h); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x + w * .4, base - h + 10, 10, 10); };
// floodlight mast
const flood = (c, x, base, h, col = '230,240,255', a = .5, on = true, s = 1) => { c.fillStyle = '#26292e'; c.fillRect(x - 6 * s, base - h, 12 * s, h); c.fillRect(x - 50 * s, base - h - 6 * s, 100 * s, 8 * s);
  for (const dx of [-36, 0, 36]) { c.fillStyle = '#1a1c20'; c.fillRect(x + dx * s - 14 * s, base - h - 34 * s, 28 * s, 26 * s); if (on) { c.fillStyle = `rgb(${col})`; c.fillRect(x + dx * s - 11 * s, base - h - 14 * s, 22 * s, 8 * s); } }
  if (on) { gl(c, x, base - h - 10 * s, 260 * s, col, a); cone(c, x, base - h, 100 * s, 1100 * s, h, col, a * .2); } };
// makeshift tent (tarp/sack), front view, base at y
const tent = (c, r, x, base, w, h, col, lit = 0) => { shadow(c, x, base, w * .7, 12, .4); const dk = sh(col, -.35), lt = sh(col, .12);
  const g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, dk); g.addColorStop(.45, lt); g.addColorStop(1, dk); c.fillStyle = g;
  c.beginPath(); c.moveTo(x - w / 2, base); c.lineTo(x - w * .42, base - h * .55); c.lineTo(x - w * .05, base - h); c.lineTo(x + w * .1, base - h * .96); c.lineTo(x + w * .44, base - h * .5); c.lineTo(x + w / 2, base); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 2; for (let k = 0; k < 4; k++) { const px = x + r.range(-.35, .35) * w; c.beginPath(); c.moveTo(px, base - h * .1); c.lineTo(px + r.range(-10, 10), base - h * r.range(.5, .85)); c.stroke(); }
  if (r() < .5) { c.fillStyle = sh(r.pick(['#8a7a5a', '#5a6a7a', '#7a5040', '#d8d0c0']), -.05); poly(c, [[x + r.range(-.3, 0) * w, base - h * .7], [x + r.range(.05, .3) * w, base - h * .8], [x + .3 * w, base - h * .35], [x - .1 * w, base - h * .3]]); c.fill(); }
  c.fillStyle = lit ? `rgba(255,180,90,${.7 * lit})` : 'rgba(10,8,6,.75)'; poly(c, [[x - w * .1, base], [x - w * .02, base - h * .6], [x + w * .08, base]]); c.fill(); if (lit) gl(c, x, base - h * .25, w * .9, '255,170,80', .35 * lit);
  c.strokeStyle = '#3a3026'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - w * .05, base - h); c.lineTo(x - w * .05, base - h - 8); c.stroke(); };
// sand/dune filled band from y (wavy top) to bottom
const dune = (c, r, y, amp, top, bot, ph = 0, freq = 1) => { const W = c.canvas.width, H = c.canvas.height; const g = c.createLinearGradient(0, y - amp, 0, H); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g;
  c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, y - amp * (.6 * Math.sin(x / 600 * freq + ph) + .4 * Math.sin(x / 230 * freq + ph * 2))); c.lineTo(W, H); c.closePath(); c.fill(); };
const sand = (c, r, y0, y1, col, n = 6000) => tex(c, r, 0, y0, c.canvas.width, y1 - y0, col, n, { al: .18, len: [10, 50], w: [2, 5], j: 10 });
const sky = (c, h, stops) => vg(c, 0, 0, c.canvas.width, h, stops);
const clouds = (c, r, n, y0, y1, col, a, sx = 1) => { for (let i = 0; i < n; i++) { c.save(); c.translate(r() * c.canvas.width, r.range(y0, y1)); c.scale(sx, .3); gl(c, 0, 0, r.range(160, 360), col, a, 'source-over'); c.restore(); } };
const dust = (c, r, n, x0, x1, y0, y1, col, a = .3) => { for (let i = 0; i < n; i++) { c.fillStyle = `rgba(${col},${r.range(.05, a)})`; c.beginPath(); c.arc(r.range(x0, x1), r.range(y0, y1), r.range(1, 3), 0, 7); c.fill(); } };
const wires = (c, r, pts, col = 'rgba(20,20,24,.7)') => { c.strokeStyle = col; c.lineWidth = 2; for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]]; c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo((a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 40, b[0], b[1]); c.stroke(); } };
const pole = (c, x, base, h, col = '#2e2a26') => { c.fillStyle = col; c.fillRect(x - 7, base - h, 14, h); c.fillRect(x - 40, base - h + 20, 80, 6); };
const moonAt = (c, x, y, rad = 46) => { gl(c, x, y, rad * 8, '210,220,255', .35); c.fillStyle = '#eef0f8'; c.beginPath(); c.arc(x, y, rad, 0, 7); c.fill(); c.fillStyle = 'rgba(160,170,190,.25)'; c.beginPath(); c.arc(x - rad * .3, y - rad * .2, rad * .25, 0, 7); c.arc(x + rad * .3, y + rad * .3, rad * .18, 0, 7); c.fill(); };
const stars = (c, r, n, h) => { for (let i = 0; i < n; i++) { c.fillStyle = `rgba(255,255,255,${r.range(.1, .6)})`; c.fillRect(r() * c.canvas.width, r() * h, 2, 2); } };
const screen = (c, x, y, w, h, glow = '150,180,210', a = .9) => { c.fillStyle = '#121418'; rr(c, x - 10, y - 10, w + 20, h + 20, 6); c.fill(); const g = c.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, `rgba(${glow},${a})`); g.addColorStop(1, `rgba(${glow},${a * .55})`); c.fillStyle = g; c.fillRect(x, y, w, h); c.fillStyle = 'rgba(255,255,255,.08)'; poly(c, [[x, y], [x + w * .4, y], [x + w * .2, y + h], [x, y + h]]); c.fill(); gl(c, x + w / 2, y + h / 2, Math.max(w, h) * .9, glow, .18); };

window.PLATES = Object.assign(window.PLATES || {}, {
  // summit_room: formal conference room, long table centre (top y 1040), blank name cards, tall windows with pale curtains. Floor 1250; table spans x 500-2060 so figures stand in front or behind.
  summit_room: (c, r, W, H, P) => { const fy = 1250;
    vg(c, 0, 0, W, fy, [[0, '#4a4238'], [.6, '#6a5e4e'], [1, '#5a4e40']]); tex(c, r, 0, 0, W, fy, '#685a48', 3000, { al: .08, ang: Math.PI / 2 });
    for (let x = 0; x < W; x += 320) { c.fillStyle = 'rgba(0,0,0,.15)'; c.fillRect(x, 0, 6, fy); }
    c.fillStyle = '#3a3026'; c.fillRect(0, 760, W, 14); for (let x = 30; x < W; x += 320) { c.strokeStyle = 'rgba(255,220,170,.1)'; c.lineWidth = 4; c.strokeRect(x, 800, 260, 400); }
    for (const wx of [260, 1060, 1860]) { const ww = 440; vg(c, wx, 120, ww, 600, [[0, '#cfd8dc'], [1, '#e8e2d4']]); gl(c, wx + ww / 2, 400, 500, '255,250,235', .4); c.fillStyle = '#e8e4da'; for (let k = 0; k < 4; k++) c.fillRect(wx + k * ww / 4 + ww / 8 - 3, 120, 6, 600);
      for (const sd of [0, 1]) { const cx = sd ? wx + ww - 70 : wx - 40; const g = c.createLinearGradient(cx, 0, cx + 110, 0); g.addColorStop(0, '#8a7a62'); g.addColorStop(.5, '#cfc0a0'); g.addColorStop(1, '#7a6a52'); c.fillStyle = g; c.fillRect(cx, 90, 110, 700); c.strokeStyle = 'rgba(0,0,0,.15)'; for (let k = 1; k < 5; k++) { c.beginPath(); c.moveTo(cx + k * 22, 90); c.lineTo(cx + k * 22, 790); c.stroke(); } }
      c.fillStyle = '#2e261e'; c.fillRect(wx - 60, 80, ww + 120, 18); cone(c, wx + ww / 2, 720, ww, ww * 2.2, 500, '255,245,225', .08); }
    chandelier(c, 820, 0, 1.1); chandelier(c, 1740, 0, 1.1);
    marble(c, r, fy, H, '#6a5a48', 260);
    // long table (front edge), chairs behind
    for (let x = 560; x < 2020; x += 180) { c.fillStyle = '#2a1e16'; rr(c, x, 820, 120, 240, 20); c.fill(); c.fillStyle = 'rgba(255,220,170,.12)'; c.fillRect(x + 10, 830, 100, 6); }
    vg(c, 480, 1030, 1600, 40, [[0, '#6a4a2c'], [1, '#3a2616']]); c.fillStyle = '#e8e4da'; c.fillRect(500, 1022, 1560, 12);
    vg(c, 500, 1070, 1560, 120, [[0, '#2a1a10'], [1, '#1a100a']]); c.fillStyle = 'rgba(255,220,170,.08)'; c.fillRect(500, 1070, 1560, 4);
    for (let x = 600; x < 2000; x += 230) { c.fillStyle = '#f4f0e6'; poly(c, [[x, 1022], [x + 90, 1022], [x + 80, 990], [x + 10, 990]]); c.fill(); c.fillStyle = '#c8c2b4'; c.fillRect(x + 6, 1016, 78, 6);
      c.fillStyle = 'rgba(200,220,240,.5)'; c.fillRect(x + 130, 990, 18, 32); c.fillStyle = '#e8e4da'; c.fillRect(x + 160, 1016, 50, 6); }
    c.fillStyle = '#1a100a'; c.fillRect(540, 1190, 30, 60); c.fillRect(1990, 1190, 30, 60); shadow(c, 1280, fy, 1000, 40, .5);
    c.fillStyle = '#3a2a1c'; c.fillRect(0, fy - 8, W, 10);
    done(c, r, W, H, P, { vig: .45 }); },

  // dunes_tents: sand dunes by the sea, rows of tarp tents mid-distance (y 900-1080), clear sand floor y 1250 across full width.
  dunes_tents: (c, r, W, H, P) => { const fy = 1250;
    sky(c, 760, [[0, '#8aa6b8'], [.6, '#d8d4c4'], [1, '#efe0c4']]); clouds(c, r, 14, 120, 480, '255,250,240', .5, 1.4); gl(c, 1900, 380, 700, '255,240,210', .4);
    sea(c, r, 700, 900, '#6a8c98', '#a8b8b0', '255,250,230', 700);
    for (let x = 0; x < W; x += 6) { c.fillStyle = 'rgba(255,255,250,.5)'; c.fillRect(x, 826 + Math.sin(x / 40) * 3, 6, 3); }
    dune(c, r, 880, 40, '#d8c49c', '#c8b088', 1, .8); sand(c, r, 820, 1000, '#d4bc94', 2000);
    for (let row = 0; row < 3; row++) { const base = 940 + row * 60, s = .55 + row * .25; let x = -40 + row * 30; while (x < W + 60) { tent(c, r, x, base, 150 * s, 90 * s, r.pick(['#c8c0b0', '#9aa8b0', '#b8a888', '#7a8a96', '#d8d0c0', '#8a7a62', '#6a7a8a'])); x += r.range(140, 210) * s; } }
    fog(c, r, 880, 1000, '240,230,210', 20, .2);
    dune(c, r, 1130, 70, '#e0c8a0', '#c4a87e', 2.4, .7); sand(c, r, 1060, H, '#d8bc90', 7000);
    c.save(); c.globalAlpha = .4; for (let i = 0; i < 40; i++) { c.strokeStyle = 'rgba(150,120,80,.35)'; c.lineWidth = 2; const y = r.range(1180, 1420), x = r() * W; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 80, y - 6, x + 160, y); c.stroke(); } c.restore();
    for (const [x, h, l] of [[140, 520, 40], [2420, 600, -60]]) dpalm(c, r, x, 1180, h, l);
    for (let i = 0; i < 30; i++) { c.fillStyle = sh('#6a5a40', r.range(-.2, .2)); c.beginPath(); c.ellipse(r() * W, r.range(1300, 1430), r.range(4, 12), r.range(2, 5), 0, 0, 7); c.fill(); }
    done(c, r, W, H, P, { vig: .38 }); },

  // inspection_yard: fenced yard, X-ray arch centre x 1180-1460 (opening, floor 1250), concrete barriers, floodlights, hot dusty light.
  inspection_yard: (c, r, W, H, P) => { const fy = 1250;
    sky(c, 820, [[0, '#a8b4b8'], [1, '#e8d8b8']]); clouds(c, r, 8, 100, 400, '255,250,240', .35, 1.5); gl(c, 400, 220, 600, '255,240,200', .4);
    skyline(c, r, -20, W, 820, 90, 200, ['#b8ac94', '#a89c84', '#c4b8a0'], { wmin: 140, wmax: 240 }); fog(c, r, 700, 820, '235,225,200', 20, .3);
    vg(c, 0, 820, W, H - 820, [[0, '#cdb894'], [1, '#a88e68']]); sand(c, r, 820, H, '#c4ac84', 7000);
    fence(c, r, 0, W, 900, 260, '120,125,130', { wire: true, a: .4 });
    for (const x of [80, 2300]) twall(c, r, x, 960, 180, 380);
    flood(c, 500, 900, 520, '255,245,220', .35); flood(c, 2060, 900, 520, '255,245,220', .35);
    // x-ray arch
    const ax = 1180, aw = 280, ah = 520; shadow(c, ax + aw / 2, fy, 260, 24, .5);
    for (const px of [ax, ax + aw - 60]) { vg(c, px, fy - ah, 60, ah, [[0, '#c8ccd0'], [1, '#8a9096']]); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(px + 50, fy - ah, 10, ah); c.fillStyle = '#2a2e34'; c.fillRect(px + 16, fy - ah + 120, 28, 200); }
    vg(c, ax - 20, fy - ah - 70, aw + 40, 80, [[0, '#d8dce0'], [1, '#9aa0a6']]); c.fillStyle = '#e04030'; c.fillRect(ax + aw / 2 - 30, fy - ah - 50, 18, 18); c.fillStyle = '#40c060'; c.fillRect(ax + aw / 2 + 12, fy - ah - 50, 18, 18); gl(c, ax + aw / 2 + 21, fy - ah - 41, 40, '80,255,120', .5);
    c.fillStyle = 'rgba(60,60,64,.45)'; c.fillRect(ax + 60, fy - 6, aw - 120, 6);
    // belt scanner tunnel right
    c.fillStyle = '#5a5e64'; c.fillRect(1620, 1080, 460, 30); c.fillStyle = '#2a2c30'; for (let x = 1630; x < 2070; x += 30) c.fillRect(x, 1110, 6, 140); vg(c, 1720, 900, 260, 180, [[0, '#c8ccd0'], [1, '#8a9096']]); c.fillStyle = 'rgba(10,10,12,.85)'; c.fillRect(1750, 960, 200, 120);
    for (const [x, w] of [[300, 300], [640, 300], [2160, 300]]) barrier(c, r, x, fy + 30, w, 130);
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 6; c.setLineDash([40, 30]); c.beginPath(); c.moveTo(0, 1350); c.lineTo(W, 1350); c.stroke(); c.setLineDash([]);
    dust(c, r, 300, 0, W, 300, 1200, '255,240,210', .3);
    done(c, r, W, H, P, { vig: .4 }); },

  // bakery_dawn: pre-dawn street, bakery front centre x 1000-1700 with glowing oven inside (oven mouth ~ x 1350 y 980), floor (street) 1250.
  bakery_dawn: (c, r, W, H, P) => { const fy = 1250;
    sky(c, 700, [[0, '#1a2038'], [.6, '#3a3c5a'], [1, '#8a6a6a']]); stars(c, r, 60, 300);
    skyline(c, r, -40, W, 700, 120, 280, ['#2a2c3c', '#323446', '#262838'], { lit: .05 });
    // street side buildings
    bldg(c, r, -20, fy, 900, 760, '#5a5448', { tanks: 2, lit: .12, ww: 120, fh: 160 }); bldg(c, r, 1800, fy, 800, 720, '#4e4a42', { tanks: 3, lit: .1, ww: 120, fh: 160 });
    bldg(c, r, 880, fy, 920, 620, '#6a5e4c', { tanks: 2, skip: 1 });
    // bakery front
    c.fillStyle = '#2a2018'; c.fillRect(1000, 760, 700, 490); c.fillStyle = '#1a120c'; c.fillRect(1040, 820, 620, 430);
    const g = c.createRadialGradient(1350, 1000, 20, 1350, 1000, 360); g.addColorStop(0, '#ffb050'); g.addColorStop(.5, '#a8481a'); g.addColorStop(1, '#2a140a'); c.fillStyle = g; c.fillRect(1040, 820, 620, 430);
    c.fillStyle = '#3a2418'; rr(c, 1200, 880, 300, 240, 120); c.fill(); c.fillStyle = '#ffd890'; c.beginPath(); c.ellipse(1350, 1000, 80, 55, 0, 0, 7); c.fill(); gl(c, 1350, 1000, 300, '255,170,70', .8); gl(c, 1350, 1000, 120, '255,230,170', .8);
    c.fillStyle = '#5a3a24'; c.fillRect(1060, 1110, 580, 40); for (let i = 0; i < 9; i++) { c.fillStyle = '#d8a060'; c.beginPath(); c.ellipse(1100 + i * 62, 1104, 26, 10, 0, 0, 7); c.fill(); }
    c.fillStyle = '#6a2c1c'; for (let k = 0; k < 9; k++) { c.fillStyle = k % 2 ? '#7a3a24' : '#c8b088'; poly(c, [[980 + k * 82, 740], [1062 + k * 82, 740], [1062 + k * 82, 800], [980 + k * 82, 800]]); c.fill(); }
    c.fillStyle = '#3a2a1e'; c.fillRect(960, 730, 780, 14);
    cone(c, 1350, 1250, 600, 1400, 190, '255,170,80', .3); c.save(); c.translate(1350, fy + 60); c.scale(1, .2); gl(c, 0, 0, 800, '255,160,70', .45); c.restore();
    vg(c, 0, fy, W, H - fy, [[0, '#4a4440'], [1, '#2a2624']]); sand(c, r, fy, H, '#4a4238', 4000); c.fillStyle = '#6a625a'; c.fillRect(0, fy - 12, W, 14);
    pole(c, 760, fy, 900); pole(c, 2200, fy, 900); wires(c, r, [[0, 380], [760, 360], [2200, 370], [W, 400]]); lampPost(c, 300, fy, 460, '255,200,140', 1.2);
    fog(c, r, 900, 1250, '120,110,140', 16, .15);
    done(c, r, W, H, P, { vig: .5 }); },

  // screening_room: dark room, big blank screen glowing (x 480-2080, y 140-920), seat rows seen from behind (seat-back tops y 1120 near rows). Standing floor 1250 in the side aisles (x<380, x>2180).
  screening_room: (c, r, W, H, P) => { const fy = 1250;
    vg(c, 0, 0, W, H, [[0, '#0c0e14'], [1, '#14121a']]);
    screen(c, 480, 140, 1600, 780, '170,195,225', .85); cone(c, 1280, 920, 1600, 2800, 520, '170,195,225', .12);
    for (const x of [140, 2300]) { c.fillStyle = '#1c1a22'; c.fillRect(x - 60, 160, 120, 700); for (let k = 0; k < 6; k++) { c.fillStyle = 'rgba(120,130,160,.08)'; c.fillRect(x - 60, 180 + k * 110, 120, 60); } gl(c, x, 900, 120, '255,190,110', .3); }
    vg(c, 0, 960, W, H - 960, [[0, '#24222a'], [1, '#0c0a10']]);
    const rows = [[1000, .45], [1060, .6], [1130, .78], [1220, .98], [1330, 1.2]]; for (const [y, s] of rows) { const sw = 120 * s; for (let x = 420 + (s * 37 % 40); x < 2160; x += sw * 1.08) { c.fillStyle = '#2a1c22'; rr(c, x, y - 90 * s, sw, 110 * s, 16 * s); c.fill(); c.fillStyle = 'rgba(170,195,225,.22)'; rr(c, x + 6, y - 88 * s, sw - 12, 10 * s, 6); c.fill(); c.fillStyle = '#1a1014'; c.fillRect(x - 4, y - 20 * s, 8, 30 * s); } }
    for (const x of [380, 2180]) { c.fillStyle = 'rgba(255,190,110,.6)'; for (let y = 1000; y < H; y += 70) c.fillRect(x - 3, y, 6, 14); }
    c.fillStyle = '#1e1c24'; c.fillRect(0, fy, 380, H - fy); c.fillRect(2180, fy, 380, H - fy);
    dust(c, r, 220, 600, 1960, 500, 1100, '200,220,255', .25);
    done(c, r, W, H, P, { vig: .6, n: 40000 }); },

  // checkpoint: sandy road with concrete barriers each side, metal canopy over lanes (roof y 520), lane fences, empty camera poles at x 820 & 1740 (tops y ~520; live GZ.camPole may overdraw). Floor 1250.
  checkpoint: (c, r, W, H, P) => { const fy = 1250;
    sky(c, 820, [[0, '#9ab0bc'], [1, '#e4dac4']]); clouds(c, r, 10, 80, 400, '255,255,250', .4, 1.5);
    skyline(c, r, -20, W, 820, 70, 180, ['#b0a48c', '#a09680', '#bcb098'], { ruin: .25, wmin: 140 }); fog(c, r, 700, 820, '235,225,205', 18, .3);
    vg(c, 0, 820, W, H - 820, [[0, '#ccb690'], [1, '#a68a62']]); sand(c, r, 820, H, '#c0a67e', 7000);
    // road
    c.fillStyle = 'rgba(80,72,64,.35)'; poly(c, [[1100, 820], [1460, 820], [2300, H], [260, H]]); c.fill(); tex(c, r, 260, 820, 2040, H - 820, '#857a6a', 2000, { al: .1, inside: (x, y) => Math.abs(x - 1280) < 180 + (y - 820) * 1.6 });
    // canopy
    for (const x of [520, 1100, 1460, 2040]) { c.fillStyle = '#5a5e64'; c.fillRect(x - 10, 520, 20, fy - 520); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x + 4, 520, 6, fy - 520); }
    vg(c, 420, 470, 1720, 60, [[0, '#d8dad6'], [1, '#9aa0a0']]); c.fillStyle = '#6a6e72'; c.fillRect(420, 528, 1720, 10); for (let x = 440; x < 2140; x += 60) { c.fillStyle = 'rgba(0,0,0,.1)'; c.fillRect(x, 472, 4, 56); }
    c.fillStyle = 'rgba(30,26,22,.22)'; c.fillRect(420, 540, 1720, 300); for (const x of [700, 1280, 1860]) { c.fillStyle = '#eef4f8'; c.fillRect(x - 60, 540, 120, 12); gl(c, x, 556, 160, '230,240,255', .3); }
    // lane fences
    for (const x of [800, 1760]) { c.fillStyle = '#7a7e84'; for (let k = 0; k < 2; k++) { c.fillRect(x - 200, 1020 + k * 60, 400, 6); } for (let px = x - 200; px <= x + 200; px += 40) c.fillRect(px - 2, 1020, 4, 230); }
    for (const x of [820, 1740]) { c.fillStyle = '#3a3e44'; c.fillRect(x - 8, 520, 16, 730); c.fillRect(x - 30, 1220, 60, 30); c.fillStyle = '#2a2e34'; c.fillRect(x - 24, 520, 48, 10); }
    for (const [x, w] of [[0, 260], [260, 260], [2040, 260], [2300, 260]]) barrier(c, r, x, fy + 10, w, 150);
    twall(c, r, 120, 940, 160, 300); twall(c, r, 2280, 940, 160, 300);
    for (let x = 0; x < W; x += 8) { c.fillStyle = 'rgba(80,60,40,.06)'; c.fillRect(x, fy, 4, H - fy); }
    dust(c, r, 300, 0, W, 300, 1200, '255,240,210', .25);
    done(c, r, W, H, P, { vig: .4 }); },

  // hospital_day: hospital block across back (x 300-2300, roof y 360), entrance canopy centre x 1060-1500, palms, sandy forecourt; floor 1250.
  hospital_day: (c, r, W, H, P) => { const fy = 1250;
    sky(c, 900, [[0, '#7aa6c4'], [1, '#e0e4dc']]); clouds(c, r, 10, 80, 300, '255,255,255', .55, 1.6); gl(c, 2100, 200, 700, '255,250,230', .4);
    bldg(c, r, 300, 1000, 2000, 640, '#e4ddcc', { tanks: 6, ww: 110, fh: 130, skip: .05 });
    for (let x = 340; x < 2280; x += 220) { c.fillStyle = 'rgba(80,120,140,.2)'; c.fillRect(x, 380, 6, 620); }
    vg(c, 1060, 740, 440, 260, [[0, '#2a3a44'], [1, '#18222a']]); c.fillStyle = 'rgba(200,230,240,.25)'; for (let k = 0; k < 4; k++) c.fillRect(1080 + k * 106, 760, 90, 230);
    vg(c, 1000, 690, 560, 50, [[0, '#f4f2ec'], [1, '#b8b4a8']]); c.fillStyle = '#d8d4c8'; c.fillRect(1020, 740, 14, 260); c.fillRect(1526, 740, 14, 260); shadow(c, 1280, 1000, 340, 30, .3);
    // simple red-cross-free sign board: blank panel
    c.fillStyle = '#f8f6f0'; rr(c, 1140, 610, 280, 60, 8); c.fill(); c.strokeStyle = '#3a7a8a'; c.lineWidth = 6; c.stroke();
    skyline(c, r, -40, 300, 1000, 300, 420, ['#cfc6b2', '#bcb29c']); skyline(c, r, 2300, W + 40, 1000, 280, 400, ['#cfc6b2', '#c4bba6']);
    vg(c, 0, 1000, W, H - 1000, [[0, '#d8c4a0'], [1, '#b89c74']]); sand(c, r, 1000, H, '#ccb48c', 7000); c.fillStyle = '#bcb6a8'; c.fillRect(0, 996, W, 10);
    for (const [x, h, l] of [[200, 620, 30], [880, 560, -20], [1700, 580, 25], [2400, 640, -40]]) { shadow(c, x + 120, 1010, 200, 18, .3); dpalm(c, r, x, 1010, h, l); }
    for (let i = 0; i < 40; i++) { c.fillStyle = sh('#7a6a50', r.range(-.2, .2)); c.beginPath(); c.ellipse(r() * W, r.range(1280, 1430), r.range(4, 14), r.range(2, 5), 0, 0, 7); c.fill(); }
    done(c, r, W, H, P, { vig: .35 }); },

  // camp_night: desert detention camp at night, double chain-link fence with razor wire (fence base y 1060), floodlights, empty sandy ground; floor 1250.
  camp_night: (c, r, W, H, P) => { const fy = 1250;
    sky(c, 900, [[0, '#060810'], [.7, '#141a2a'], [1, '#2a2a34']]); stars(c, r, 180, 600);
    c.fillStyle = '#10121a'; c.beginPath(); c.moveTo(0, 900); for (let x = 0; x <= W; x += 40) c.lineTo(x, 860 + Math.sin(x / 300) * 20 + Math.sin(x / 90) * 6); c.lineTo(W, 900); c.fill();
    vg(c, 0, 880, W, H - 880, [[0, '#2a2620'], [1, '#18140f']]); sand(c, r, 880, H, '#3a3228', 5000);
    for (let x = 300; x < W; x += 500) { c.fillStyle = '#1a1c22'; c.fillRect(x, 820, 260, 120); c.fillStyle = '#22252c'; poly(c, [[x - 10, 820], [x + 270, 820], [x + 130, 790]]); c.fill(); }
    fence(c, r, 0, W, 960, 220, '150,160,175', { wire: true, a: .3, ps: 260 });
    for (const x of [260, 1280, 2300]) flood(c, x, 980, 560, '235,240,255', .55);
    for (const x of [260, 1280, 2300]) { c.save(); c.translate(x, 1150); c.scale(1, .2); gl(c, 0, 0, 700, '220,230,255', .35); c.restore(); }
    fence(c, r, 0, W, 1080, 300, '170,180,195', { wire: true, a: .35, ps: 320, mesh: 22 });
    dust(c, r, 200, 0, W, 200, 1000, '220,230,255', .2); fog(c, r, 950, 1150, '120,130,160', 14, .15);
    done(c, r, W, H, P, { vig: .55 }); },

  // beach_grey: overcast sky (empty upper half for parachutes), grey sea horizon y 780, surf line ~1000, wet then dry sand; floor 1250.
  beach_grey: (c, r, W, H, P) => { const fy = 1250;
    sky(c, 800, [[0, '#6a6e74'], [.5, '#8e9298'], [1, '#b4b6b4']]); clouds(c, r, 30, 40, 600, '80,84,92', .35, 1.8); clouds(c, r, 16, 100, 500, '200,202,206', .25, 1.6);
    sea(c, r, 780, 1000, '#6a7a7e', '#8a9694', '220,225,225', 1200);
    for (let k = 0; k < 4; k++) { const y = 860 + k * 40; c.strokeStyle = `rgba(235,240,240,${.25 + k * .1})`; c.lineWidth = 2 + k; c.beginPath(); for (let x = 0; x <= W; x += 20) c.lineTo(x, y + Math.sin(x / 120 + k) * 4); c.stroke(); }
    vg(c, 0, 1000, W, 80, [[0, 'rgba(200,205,205,.9)'], [1, 'rgba(140,130,110,1)']]); vg(c, 0, 1070, W, H - 1070, [[0, '#9a8e78'], [1, '#c2b498']]); sand(c, r, 1000, H, '#b0a284', 7000);
    reflect(c, 1000, 80, .2, 6);
    skyline(c, r, -30, 520, 1000, 120, 240, ['#7a7a76', '#6a6a66'], { ruin: .3 }); skyline(c, r, 2160, W + 30, 1000, 110, 220, ['#7a7a76', '#6e6e6a'], { ruin: .3 });
    for (let i = 0; i < 50; i++) { c.fillStyle = sh('#6a6050', r.range(-.2, .2)); c.beginPath(); c.ellipse(r() * W, r.range(1150, 1430), r.range(4, 12), r.range(2, 4), 0, 0, 7); c.fill(); }
    fog(c, r, 700, 1050, '200,204,208', 26, .25);
    done(c, r, W, H, P, { vig: .4 }); },

  // food_hub: fenced aid distribution site at dawn, sand berms left/right, metal barrier lanes converging to a gate/shed at centre (x 1100-1460, y 640-900); floor 1250.
  food_hub: (c, r, W, H, P) => { const fy = 1250;
    sky(c, 820, [[0, '#2a3450'], [.5, '#8a7a88'], [1, '#f0b888']]); gl(c, 1700, 820, 700, '255,190,130', .5); clouds(c, r, 10, 120, 480, '255,180,150', .25, 1.6);
    dune(c, r, 830, 30, '#8a7258', '#9a8060', .5, 1); 
    // shed / tents at hub
    c.fillStyle = '#5a5e64'; c.fillRect(1060, 640, 440, 20); vg(c, 1080, 660, 400, 220, [[0, '#4a4e54'], [1, '#2a2c30']]); for (let k = 0; k < 14; k++) { const sx = 1110 + (k % 7) * 50, sy = 880 - Math.floor(k / 7) * 34; c.fillStyle = sh('#d8ccb0', r.range(-.15, .05)); rr(c, sx, sy - 34, 46, 34, 10); c.fill(); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(sx + 4, sy - 6, 38, 4); }
    for (const x of [960, 1600]) { tent(c, r, x, 880, 260, 170, '#d8d4cc'); }
    fence(c, r, 0, W, 890, 200, '140,140,150', { wire: true, a: .35 });
    flood(c, 900, 890, 420, '255,240,220', .35); flood(c, 1660, 890, 420, '255,240,220', .35);
    vg(c, 0, 880, W, H - 880, [[0, '#a48868'], [1, '#7a6248']]); sand(c, r, 880, H, '#9a7e5e', 6000);
    // berms
    for (const [x0, x1, s] of [[-200, 900, 1], [1660, 2760, -1]]) { const g = c.createLinearGradient(0, 780, 0, 1150); g.addColorStop(0, '#c49a72'); g.addColorStop(1, '#8a6a4c'); c.fillStyle = g; c.beginPath(); c.moveTo(x0, 1180); c.quadraticCurveTo((x0 + x1) / 2 - s * 200, 760, x1, 1080); c.lineTo(x1, 1180); c.closePath(); c.fill(); tex(c, r, x0, 780, x1 - x0, 400, '#b08a64', 900, { al: .15, inside: (x, y) => y > 1180 - (1 - Math.abs(((x - x0) / (x1 - x0)) * 2 - 1)) * 380 }); }
    // barrier lanes converging
    for (const k of [-3, -1, 1, 3]) { const xb = 1280 + k * 240, xt = 1280 + k * 60; c.strokeStyle = '#8a8e94'; c.lineWidth = 6; for (const dy of [0, 50]) { c.beginPath(); c.moveTo(xt, 880 + dy * .3); c.lineTo(xb, 1250 - 100 + dy); c.stroke(); } c.lineWidth = 4; for (let t = 0; t <= 1.01; t += .1) { const x = xt + (xb - xt) * t, y = 880 + (1150 - 880) * t; c.beginPath(); c.moveTo(x, y - 10); c.lineTo(x, y + 30 + t * 80); c.stroke(); } }
    c.save(); c.translate(1280, 1000); c.scale(1, .2); gl(c, 0, 0, 1200, '255,190,130', .3); c.restore(); fog(c, r, 820, 1000, '255,210,180', 18, .2);
    dust(c, r, 300, 0, W, 300, 1200, '255,220,190', .25);
    done(c, r, W, H, P, { vig: .45 }); },

  // newsroom: wall of blank TV screens (x 300-2260, y 140-760), desks front (top y 1010), empty coat hook on right wall at (2380, 560); floor 1250.
  newsroom: (c, r, W, H, P) => { const fy = 1250;
    vg(c, 0, 0, W, fy, [[0, '#1a1e26'], [1, '#2a2e36']]); tex(c, r, 0, 0, W, fy, '#262a32', 2000, { al: .08, ang: Math.PI / 2 });
    for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) screen(c, 300 + i * 330, 140 + j * 160, 300, 140, r.pick(['120,150,190', '100,130,170', '140,160,190', '90,120,150']), r.range(.55, .8));
    c.fillStyle = '#3a3e46'; c.fillRect(2300, 300, 260, 950); c.fillStyle = '#7a7e86'; c.fillRect(2370, 540, 30, 12); c.beginPath(); c.arc(2386, 572, 18, Math.PI, 0, true); c.lineWidth = 7; c.strokeStyle = '#8a8e96'; c.stroke(); shadow(c, 2400, 600, 60, 10, .3);
    for (const x of [400, 1100, 1800]) fluoro(c, x, 20, 360);
    vg(c, 0, fy, W, H - fy, [[0, '#2a2a30'], [1, '#18181c']]); tex(c, r, 0, fy, W, H - fy, '#2a2a30', 2000, { al: .1 });
    for (const [x, w] of [[120, 760], [940, 700], [1700, 560]]) { c.fillStyle = '#4a4238'; c.fillRect(x, 1000, w, 26); c.fillStyle = '#2a2420'; c.fillRect(x + 10, 1026, w - 20, 200); c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(x, 1000, w, 4);
      for (let k = 0; k < Math.floor(w / 260); k++) { const mx = x + 60 + k * 260; c.fillStyle = '#121418'; c.fillRect(mx, 860, 200, 120); c.fillStyle = 'rgba(120,160,200,.55)'; c.fillRect(mx + 8, 868, 184, 104); c.fillStyle = '#121418'; c.fillRect(mx + 90, 980, 20, 20); gl(c, mx + 100, 920, 160, '120,160,200', .2); } shadow(c, x + w / 2, fy, w * .6, 20, .4); }
    reflect(c, fy, 120, .12, 6);
    done(c, r, W, H, P, { vig: .5 }); },

  // ruins_dusk: ruined street at dusk, broken facades both sides, rubble heaps along edges, street centre clear x 700-1900; floor 1250.
  ruins_dusk: (c, r, W, H, P) => { const fy = 1250;
    sky(c, 900, [[0, '#2a2a44'], [.5, '#7a4a52'], [1, '#e0885a']]); gl(c, 1300, 820, 800, '255,150,90', .5); clouds(c, r, 14, 100, 500, '120,70,80', .35, 1.8);
    skyline(c, r, -40, W, 900, 100, 260, ['#3a2c30', '#44343a', '#30262a'], { ruin: .5 }); fog(c, r, 760, 920, '230,140,100', 20, .3);
    bldg(c, r, -40, fy, 520, 900, '#6a5a50', { ruin: .45, ww: 110, fh: 150 }); bldg(c, r, 440, 1120, 360, 600, '#7a6a5a', { ruin: .6, ww: 100, fh: 140 });
    bldg(c, r, 1780, 1120, 380, 640, '#706054', { ruin: .55, ww: 100, fh: 140 }); bldg(c, r, 2120, fy, 480, 860, '#5e5048', { ruin: .4, ww: 110, fh: 150 });
    vg(c, 0, 890, W, H - 890, [[0, '#7a5a48'], [1, '#3a2e26']]); sand(c, r, 890, H, '#5a4a3e', 5000);
    rubble(c, r, -60, 860, 1200, 220, ['#7a6a5a', '#8a7a68', '#5a4c42', '#9a8a76'], 600); rubble(c, r, 1700, 2620, 1200, 240, ['#7a6a5a', '#8a7a68', '#5a4c42', '#9a8a76'], 600);
    rubble(c, r, 0, 520, 1330, 160, ['#6a5a4a', '#4a3e34'], 300); rubble(c, r, 2080, W, 1340, 170, ['#6a5a4a', '#4a3e34'], 300);
    pole(c, 900, 1150, 760, '#2a2224'); c.save(); c.translate(1640, 1150); c.rotate(.25); pole(c, 0, 0, 700, '#2a2224'); c.restore(); wires(c, r, [[0, 420], [900, 400], [1560, 560]], 'rgba(20,16,18,.8)');
    c.save(); c.translate(1280, fy); c.scale(1, .15); gl(c, 0, 0, 900, '255,150,90', .3); c.restore();
    dust(c, r, 300, 0, W, 200, 1200, '255,190,150', .3); fog(c, r, 1000, 1250, '200,120,100', 12, .15);
    done(c, r, W, H, P, { vig: .5 }); },

  // ruins_wide: aerial high view over a grey landscape of flattened buildings to the sea (sea top-left), no floor line.
  ruins_wide: (c, r, W, H, P) => {
    sky(c, 220, [[0, '#7a7e84'], [1, '#a8a8a4']]); fog(c, r, 160, 260, '200,200,200', 20, .4);
    sea(c, r, 200, 420, '#6a767a', '#7e8684', '210,215,215', 500); c.fillStyle = '#a49c8a'; c.beginPath(); c.moveTo(0, 420); for (let x = 0; x <= W; x += 40) c.lineTo(x, 420 - x * .09 + Math.sin(x / 80) * 4); c.lineTo(W, H); c.lineTo(0, H); c.fill();
    vg(c, 0, 200, W, H - 200, [[0, 'rgba(150,146,138,.0)'], [1, 'rgba(110,104,96,.5)']]);
    // grid of flattened blocks in perspective rows
    for (let row = 0; row < 26; row++) { const t = row / 25, y = 300 + Math.pow(t, 1.4) * 1180, s = .25 + t * 1.6; let x = -100 + r() * 80 * s;
      while (x < W + 100) { const w = r.range(80, 160) * s, h = r.range(30, 70) * s; if (y < 420 - x * .09 + 20) { x += w; continue; } const stand = r() < .12, col = r.pick(['#8a867e', '#9a958a', '#7a766e', '#a8a294', '#6e6a62']);
        if (stand) { const bh = r.range(30, 90) * s; c.fillStyle = sh(col, .05); c.fillRect(x, y - bh, w * .7, bh); c.fillStyle = sh(col, -.25); c.fillRect(x + w * .7, y - bh + 6 * s, w * .2, bh - 6 * s); c.fillStyle = 'rgba(10,8,8,.7)'; for (let k = 0; k < 3; k++) c.fillRect(x + w * (.1 + k * .2), y - bh * .7, w * .1, bh * .25); c.save(); c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.moveTo(x - 2, y - bh - 2); c.lineTo(x + w, y - bh - 2); c.lineTo(x + w * .7, y - bh + bh * .4); c.lineTo(x + w * .3, y - bh + bh * .15); c.fill(); c.restore(); }
        else rubble(c, r, x, x + w, y, h, [col, col], Math.round(14 + s * 14));
        x += w + r.range(-10, 30) * s; }
      if (row % 5 === 2) { c.fillStyle = 'rgba(160,150,135,.6)'; c.fillRect(0, y + 4, W, 10 * s); } }
    for (let i = 0; i < 8; i++) { c.save(); c.translate(r() * W, r.range(300, 1200)); c.scale(1, .5); gl(c, 0, 0, r.range(80, 200), '160,156,150', .35, 'source-over'); c.restore(); }
    fog(c, r, 250, 700, '190,190,186', 30, .3);
    done(c, r, W, H, P, { vig: .4 }); },

  // beach_night: night coast, moon over sea (x 1900 y 260), rows of tents with small lamps along the shore (y 860-1000), foreground dune crest = floor 1250.
  beach_night: (c, r, W, H, P) => { const fy = 1250;
    sky(c, 760, [[0, '#04060e'], [.7, '#101a30'], [1, '#1c2a40']]); stars(c, r, 260, 600); moonAt(c, 1900, 260, 50);
    sea(c, r, 740, 880, '#0e1a2c', '#1a2a3e', '220,230,255', 900, 1900);
    for (let x = 0; x < W; x += 6) { c.fillStyle = 'rgba(200,215,240,.35)'; c.fillRect(x, 876 + Math.sin(x / 50) * 3, 6, 2); }
    dune(c, r, 920, 26, '#2a2c34', '#20222a', 1, 1);
    for (let row = 0; row < 3; row++) { const base = 920 + row * 55, s = .5 + row * .25; let x = -30 + row * 40; while (x < W + 60) { const lit = r() < .35 ? r.range(.5, 1) : 0; tent(c, r, x, base, 150 * s, 90 * s, r.pick(['#4a4e58', '#3a3e48', '#565a62', '#42464e']), lit); if (r() < .15) { gl(c, x + 70 * s, base - 12 * s, 40 * s, '255,200,120', .6); c.fillStyle = '#ffd890'; c.fillRect(x + 66 * s, base - 16 * s, 8 * s, 8 * s); } x += r.range(140, 210) * s; } }
    fog(c, r, 860, 1040, '120,140,180', 16, .15);
    dune(c, r, 1180, 80, '#3a3a40', '#1c1c22', 2, .8); sand(c, r, 1100, H, '#34343a', 5000);
    c.save(); c.globalCompositeOperation = 'screen'; for (let i = 0; i < 30; i++) { c.strokeStyle = 'rgba(150,170,210,.08)'; c.lineWidth = 2; const y = r.range(1200, 1420), x = r() * W; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 80, y - 6, x + 160, y); c.stroke(); } c.restore();
    for (const [x, h, l] of [[160, 560, 40], [2400, 620, -50]]) dpalm(c, r, x, 1200, h, l, '#0e0e12', ['#141a1c', '#10161a', '#1a2024']);
    done(c, r, W, H, P, { vig: .55 }); },
});
})();
