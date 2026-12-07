// GZ A-set background plates (2560x1440). EMPTY sets: characters/props drawn live by act writers.
// Paint: nice -n 10 node shared/p2/paint.js gaza-changed/production/plates_a.js gaza-changed/production/plates <names|all>
// Helper header copied from logan-janko/production/plates_a.js.
// FLOOR Y per plate:
//   street_dusk 1250 | rooftops 1250 (roof deck) | ops_room 1250 | kibbutz_dawn 1250 | title: none (flat backdrop)
//   map_table: aerial, parchment x 420-2140 y 170-1270 | bunker 1250 (table top y ~1000, centre) | street_day 1250
//   harbour 1250 (quay) | city_night 1250 (street/roofline base) | doorway 1250 | road_south 1250
//   desk_night: desk top from y 780, blank paper area x 760-1800 y 860-1360 | rafah_gate 1250 | hospital_night 1250 (courtyard)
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
const clothesRail = (c, r, x0, x1, y, drop, cols) => { // chrome rail with hangers + garments hanging down to y+drop
  c.fillStyle = '#b8bcc4'; c.fillRect(x0, y - 6, x1 - x0, 12); c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(x0, y - 5, x1 - x0, 3);
  let x = x0 + 20; while (x < x1 - 30) { const w = r.range(46, 92), col = r.pick(cols), L = drop * r.range(.55, 1), dk = P2.rgb(P2.shade(col, -.35)), lt = P2.rgb(P2.shade(col, .18));
    c.strokeStyle = '#d0d4da'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + w / 2, y - 4); c.arc(x + w / 2, y - 12, 8, Math.PI * .5, Math.PI * 1.8); c.stroke();
    c.beginPath(); c.moveTo(x + 4, y + 22); c.lineTo(x + w / 2, y + 6); c.lineTo(x + w - 4, y + 22); c.stroke();
    const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, dk); g.addColorStop(.45, lt); g.addColorStop(1, dk); c.fillStyle = g;
    c.beginPath(); c.moveTo(x + 2, y + 20); c.lineTo(x + w - 2, y + 20); c.lineTo(x + w + r.range(-6, 8), y + L); c.lineTo(x + r.range(-8, 6), y + L); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(0,0,0,.22)'; c.lineWidth = 2; for (let k = 1; k < 3; k++) { c.beginPath(); c.moveTo(x + w * k / 3, y + 30); c.lineTo(x + w * k / 3 + r.range(-6, 6), y + L - 4); c.stroke(); }
    if (r() < .35) { c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(x + w * .4, y + 24, 3, L * .5); }
    x += w * r.range(.55, .8); } };
const shoeBox = (c, r, x, y, w, h, col) => { const dk = P2.rgb(P2.shade(col, -.3)); c.fillStyle = col; c.fillRect(x, y, w, h); c.fillStyle = dk; c.fillRect(x, y, w, h * .22); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x + w * .1, y + h * .45, w * .32, h * .28); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x + w - 4, y, 4, h); };
const sneaker = (c, r, x, base, s, col, sole = '#f2f0ea') => { c.fillStyle = sole; rr(c, x, base - 14 * s, 110 * s, 14 * s, 6 * s); c.fill(); c.fillStyle = col; c.beginPath(); c.moveTo(x + 4 * s, base - 14 * s); c.quadraticCurveTo(x, base - 50 * s, x + 30 * s, base - 52 * s); c.lineTo(x + 50 * s, base - 40 * s); c.quadraticCurveTo(x + 90 * s, base - 34 * s, x + 108 * s, base - 14 * s); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2 * s; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(x + 36 * s + k * 9 * s, base - 46 * s + k * 3 * s); c.lineTo(x + 46 * s + k * 9 * s, base - 38 * s + k * 3 * s); c.stroke(); } c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(x + 10 * s, base - 46 * s, 14 * s, 26 * s); };

// ---------- GZ helpers ----------
// flat-roofed concrete block: o.lit (prob lit window), o.win (rgb), o.dmg (0..1 damage), o.roof (bool roof clutter), o.dark (window colour), o.shut (prob shutter)
const bld = (c, r, x, base, w, h, col, o = {}) => { const top = base - h, fl = o.fl || 104;
  // silhouette (jagged top if damaged)
  const pts = [[x, base], [x, top]]; let dmgX0 = -1;
  if (o.dmg && r() < o.dmg + .3) { dmgX0 = x + w * r.range(.25, .6); const depth = h * r.range(.25, .55) * o.dmg + 60; pts.push([dmgX0, top]); let px = dmgX0; while (px < x + w) { px += r.range(14, 40); pts.push([Math.min(px, x + w), top + depth * r.range(.3, 1) * Math.min(1, (px - dmgX0) / 80)]); } pts.push([x + w, base]); }
  else pts.push([x + w, top], [x + w, base]);
  c.save(); poly(c, pts); c.clip();
  ENV.box(c, r, x, top, w, h, col, { density: 50, top: .06, bot: -.22, edge: false });
  // stains
  for (let i = 0; i < 6; i++) { const sx = x + r() * w; vg(c, sx, top, r.range(10, 40), h * r.range(.2, .7), [[0, 'rgba(40,30,20,.14)'], [1, 'rgba(40,30,20,0)']]); }
  // floors & windows
  const cols = Math.max(2, Math.floor(w / 88)), cw = w / cols;
  for (let y = top + 22, k = 0; y < base - 60; y += fl, k++) {
    c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(x, y + fl - 14, w, 5); c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(x, y + fl - 18, w, 4);
    for (let i = 0; i < cols; i++) { const wx = x + i * cw + cw * .22, ww = cw * .56, wh = fl * .5, wy = y + fl * .14;
      const lit = r() < (o.lit ?? 0), broken = o.dmg && r() < o.dmg * .3;
      if (broken) { c.fillStyle = '#16110e'; c.beginPath(); c.moveTo(wx - 4, wy - 3); for (let a = 0; a < 8; a++) c.lineTo(wx + ww * (a < 4 ? a / 3 : (7 - a) / 3) + r.range(-6, 6), wy + (a < 4 ? -r.range(0, 8) : wh + r.range(0, 8))); c.fill(); c.fillStyle = 'rgba(40,30,25,.35)'; c.fillRect(wx - 8, wy - 14, ww + 16, 10); continue; }
      if (lit) { const wc = o.win || '255,200,120'; gl(c, wx + ww / 2, wy + wh / 2, ww * 1.6, wc, .35); c.fillStyle = `rgba(${wc},${r.range(.7, 1)})`; }
      else c.fillStyle = o.dark || 'rgba(30,34,42,.85)';
      c.fillRect(wx, wy, ww, wh);
      if (!lit && r() < (o.shut ?? .35)) { c.fillStyle = r.pick(['#5a6a6e', '#7a6a58', '#4a5a52', '#8a7a64']); c.fillRect(wx, wy, ww, wh * r.range(.4, 1)); c.fillStyle = 'rgba(0,0,0,.2)'; for (let s = wy + 4; s < wy + wh; s += 7) c.fillRect(wx, s, ww, 2); }
      c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(wx - 3, wy + wh, ww + 6, 5);
      if (k > 0 && r() < .12) { c.fillStyle = P2.rgb(P2.shade(col, -.1)); c.fillRect(wx - 12, wy + wh + 4, ww + 24, 10); c.strokeStyle = 'rgba(30,30,30,.7)'; c.lineWidth = 2; for (let bx = wx - 10; bx < wx + ww + 12; bx += 9) { c.beginPath(); c.moveTo(bx, wy + wh - 26); c.lineTo(bx, wy + wh + 4); c.stroke(); } c.fillRect(wx - 12, wy + wh - 28, ww + 24, 3); }
      // laundry
      if (k > 0 && r() < .08) { c.strokeStyle = 'rgba(30,30,30,.6)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(wx - 10, wy + wh + 10); c.lineTo(wx + ww + 10, wy + wh + 10); c.stroke(); for (let lx = wx - 4; lx < wx + ww; lx += r.range(14, 24)) { c.fillStyle = r.pick(['#d8d2c4', '#8a4a3a', '#3a5a7a', '#c8a050', '#6a7a4a', '#e8e4dc']); c.fillRect(lx, wy + wh + 10, r.range(9, 16), r.range(14, 26)); } }
    } }
  // holes in facade
  if (o.dmg) for (let i = 0; i < o.dmg * 1.6; i++) { const hx = x + r() * w, hy = top + r() * h * .5, hr = r.range(16, 34); c.fillStyle = '#141110'; c.beginPath(); for (let a = 0; a < 6.28; a += .5) c.lineTo(hx + Math.cos(a) * hr * r.range(.6, 1.2), hy + Math.sin(a) * hr * r.range(.6, 1.2)); c.fill(); c.strokeStyle = 'rgba(200,190,170,.3)'; c.lineWidth = 2; c.stroke(); }
  // side shading
  hg(c, x + w - w * .18, top, w * .18, h, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.28)']]);
  c.restore();
  if (dmgX0 > 0) { c.strokeStyle = 'rgba(60,40,30,.8)'; c.lineWidth = 2; for (let i = 0; i < 10; i++) { const bx = r.range(dmgX0, x + w); c.beginPath(); c.moveTo(bx, top + 30 + r() * 40); c.lineTo(bx + r.range(-20, 20), top + r.range(-10, 20)); c.stroke(); } }
  // parapet
  if (dmgX0 < 0) { c.fillStyle = P2.rgb(P2.shade(col, .12)); c.fillRect(x - 4, top - 14, w + 8, 16); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(x - 4, top, w + 8, 4); }
  // roof clutter
  if (o.roof !== false) { const rx1 = dmgX0 > 0 ? dmgX0 : x + w; let rx = x + r.range(8, 30);
    while (rx < rx1 - 60) { const k = r();
      if (k < .35) { const tw = r.range(36, 56); c.fillStyle = r() < .6 ? '#1a1c1e' : '#d8d4c8'; rr(c, rx, top - 14 - tw * 1.1, tw, tw * 1.1, 6); c.fill(); c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(rx + 5, top - 10 - tw * 1.1, 5, tw); c.fillStyle = '#2a2a2a'; c.fillRect(rx + tw * .3, top - 18 - tw * 1.1, tw * .4, 6); rx += tw + r.range(8, 20); }
      else if (k < .6) { const pw = r.range(60, 110); c.fillStyle = '#2a3448'; poly(c, [[rx, top - 16], [rx + pw, top - 16], [rx + pw - 10, top - 16 - pw * .4], [rx - 6, top - 16 - pw * .4]]); c.fill(); c.strokeStyle = 'rgba(140,170,210,.35)'; c.lineWidth = 1.5; for (let g = 1; g < 4; g++) { c.beginPath(); c.moveTo(rx + pw * g / 4, top - 16); c.lineTo(rx + pw * g / 4 - 8, top - 16 - pw * .4); c.stroke(); } c.fillStyle = 'rgba(190,210,240,.25)'; poly(c, [[rx, top - 16 - pw * .3], [rx + pw * .5, top - 16 - pw * .3], [rx + pw * .45, top - 16 - pw * .4], [rx - 4, top - 16 - pw * .4]]); c.fill(); c.fillStyle = '#333'; c.fillRect(rx + pw * .4, top - 16 - pw * .1, 4, pw * .1); rx += pw + r.range(10, 24); }
      else if (k < .75) { const d = r.range(16, 26); c.fillStyle = '#e4e0d8'; c.beginPath(); c.ellipse(rx + d, top - 30 - d, d * .5, d, -.5, 0, 7); c.fill(); c.strokeStyle = '#555'; c.lineWidth = 2; c.beginPath(); c.moveTo(rx + d, top - 14); c.lineTo(rx + d, top - 30 - d * .4); c.stroke(); rx += d * 2 + 10; }
      else if (k < .85) { c.fillStyle = P2.rgb(P2.shade(col, -.05)); c.fillRect(rx, top - 70, 70, 58); c.fillStyle = '#2a2622'; c.fillRect(rx + 22, top - 56, 26, 44); rx += 84; }
      else rx += r.range(30, 70); }
    // rebar stubs on intact roofs (unfinished floors, very common)
    if (r() < .4 && dmgX0 < 0) { c.strokeStyle = 'rgba(70,50,40,.8)'; c.lineWidth = 2; for (let i = 0; i < 6; i++) { const bx = x + r() * w; c.beginPath(); c.moveTo(bx, top - 14); c.lineTo(bx + r.range(-3, 3), top - 14 - r.range(16, 36)); c.stroke(); } } } };
// pile of concrete rubble
const rubble = (c, r, x, base, w, h, col = '#a89c8a') => { for (let i = 0; i < w * h / 600; i++) { const t = r(), px = x + r() * w, py = base - Math.sin(((px - x) / w) * Math.PI) * h * r() * .9, s = r.range(8, 34) * (1 - t * .4);
    c.fillStyle = P2.rgb(P2.shade(P2.jitter(col, r, 16), r.range(-.35, .15))); c.beginPath(); for (let a = 0; a < 6.28; a += r.range(.9, 1.6)) c.lineTo(px + Math.cos(a) * s, py + Math.sin(a) * s * .7); c.fill(); }
  c.strokeStyle = 'rgba(60,45,35,.7)'; c.lineWidth = 2; for (let i = 0; i < w / 40; i++) { const px = x + r() * w, py = base - r() * h * .6; c.beginPath(); c.moveTo(px, py); c.quadraticCurveTo(px + r.range(-30, 30), py - 20, px + r.range(-50, 50), py - r.range(10, 50)); c.stroke(); }
  shadow(c, x + w / 2, base, w * .6, 14, .4); };
// power poles + sagging wires
const wires = (c, r, xs, base, h, col = '#141414', a = .85) => { c.fillStyle = col; for (const x of xs) { c.fillRect(x - 6, base - h, 12, h); c.fillRect(x - 50, base - h + 20, 100, 8); }
  c.strokeStyle = `rgba(20,20,20,${a})`; c.lineWidth = 2; for (let k = 0; k < 3; k++) for (let i = 0; i < xs.length - 1; i++) { const x0 = xs[i] - 44 + k * 44, x1 = xs[i + 1] - 44 + k * 44, y = base - h + 20; c.beginPath(); c.moveTo(x0, y); c.quadraticCurveTo((x0 + x1) / 2, y + 70 + k * 8, x1, y); c.stroke(); }
  // tangle of extra cables
  for (let i = 0; i < xs.length - 1; i++) { c.lineWidth = 1.2; c.beginPath(); c.moveTo(xs[i], base - h + 60); c.quadraticCurveTo((xs[i] + xs[i + 1]) / 2, base - h + 170, xs[i + 1] + 30, base - h * .55); c.stroke(); } };
const sandFloor = (c, r, fy, top, bot, o = {}) => { const W = c.canvas.width, H = c.canvas.height; vg(c, 0, fy, W, H - fy, [[0, top], [1, bot]]); tex(c, r, 0, fy, W, H - fy, top, 4000, { al: .14, len: [20, 70], w: [3, 7] }); ENV.pebbles(c, r, W, fy + 10, H, o.peb ?? 500, o.pc || '#8a7a64', o.pl || '#e8dcc4'); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(0, fy - 4, W, 8); };
const smoke = (c, r, x, base, h, col = '120,110,105', a = .4) => { for (let i = 0; i < 26; i++) { const t = i / 26, px = x + Math.sin(t * 3) * 40 + t * t * 260, py = base - t * h, rad = 30 + t * 160; c.save(); c.globalAlpha = a * (1 - t * .6); gl(c, px, py, rad, col, .7, 'source-over'); c.restore(); } };
const dust = (c, r, n, x0, x1, y0, y1, col = '255,230,190') => { for (let i = 0; i < n; i++) { c.fillStyle = `rgba(${col},${r.range(.05, .3)})`; c.beginPath(); c.arc(r.range(x0, x1), r.range(y0, y1), r.range(1, 3), 0, 7); c.fill(); } };
const haze = (c, y0, y1, col) => vg(c, 0, y0, c.canvas.width, y1 - y0, [[0, `rgba(${col},0)`], [.6, `rgba(${col},.55)`], [1, `rgba(${col},0)`]]);
const row = (c, r, x0, x1, base, hmin, hmax, wmin, wmax, cols, o = {}) => { let x = x0; while (x < x1) { const w = r.range(wmin, wmax), h = r.range(hmin, hmax); bld(c, r, x, base, w, h, P2.jitter(r.pick(cols), r, 10), { ...o, dmg: o.dmgP && r() < o.dmgP ? r.range(.4, 1) : 0 }); x += w + r.range(-10, 24); } };

window.PLATES = Object.assign(window.PLATES || {}, {
  // street_dusk: Gaza street at dusk, sandy road floor y 1250 to bottom. Buildings both sides, centre x 700-1900 open street receding to haze; power lines; palms.
  street_dusk: (c, r, W, H, P) => { const fy = 1250;
    vg(c, 0, 0, W, fy, [[0, '#2a2848'], [.35, '#6a4a6a'], [.7, '#d07a5a'], [1, '#f0b07a']]);
    gl(c, 1400, 860, 900, '255,190,120', .55);
    for (let i = 0; i < 8; i++) { c.save(); c.translate(r.range(0, W), r.range(100, 520)); c.scale(1, .16); gl(c, 0, 0, r.range(240, 480), '255,170,150', .4, 'source-over'); c.restore(); }
    smoke(c, r, 1900, 900, 700, '110,96,100', .35); smoke(c, r, 600, 940, 500, '120,100,100', .25);
    row(c, r, -40, W + 40, 980, 120, 300, 120, 220, ['#a89a9a', '#9a8c94', '#b0a0a0'], { lit: .05, shut: .2, dmgP: .25 });
    haze(c, 720, 1060, '240,170,130');
    row(c, r, 700, 1900, 1080, 200, 380, 140, 220, ['#b8a49a', '#c0a890', '#a8a0a4'], { lit: .1, dmgP: .3, fl: 80 });
    haze(c, 880, 1120, '240,170,130');
    row(c, r, -60, 860, 1150, 380, 640, 200, 300, ['#c8b8a4', '#bca48c', '#d8c8a8', '#a8a49c', '#c8a88e'], { lit: .14, dmgP: .35 });
    row(c, r, 1720, W + 60, 1150, 380, 680, 200, 300, ['#c8b8a4', '#bca48c', '#d8c8a8', '#a8a49c', '#c8a88e'], { lit: .14, dmgP: .35 });
    haze(c, 980, 1200, '240,170,130');
    row(c, r, -80, 520, fy, 640, 900, 260, 360, ['#d4c4ae', '#c4a888', '#b8b4aa', '#d8bc98'], { lit: .18, dmgP: .3 });
    row(c, r, 2080, W + 80, fy, 600, 920, 260, 360, ['#d4c4ae', '#c4a888', '#b8b4aa', '#d8bc98'], { lit: .18, dmgP: .3 });
    for (const [x, h, l] of [[640, 620, 30], [1960, 560, -40], [1280, 360, 10]]) palm(c, r, x, fy - (x === 1280 ? 100 : 0), h, l, '255,170,110');
    wires(c, r, [560, 1100, 1620, 2120], fy, 760);
    sandFloor(c, r, fy, '#b89878', '#7a5e48');
    rubble(c, r, 40, fy + 40, 420, 110); rubble(c, r, 2140, fy + 50, 380, 90, '#b0a490');
    c.save(); c.translate(1280, fy + 70); c.scale(1, .18); gl(c, 0, 0, 900, '255,190,130', .3); c.restore();
    dust(c, r, 260, 0, W, 600, H); fog(c, r, 1150, 1300, '240,190,150', 10, .25);
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(90,70,140,.3)'], [1, 'rgba(255,150,90,.25)']]); c.restore();
    done(c, r, W, H, P, { vig: .45 }); },

  // rooftops: on a Gaza rooftop (deck floor y 1250, parapet y 1080-1250 behind), city roofs spread below to the sea horizon y ~640. Tanks/panels at x<500 and x>2100; centre clear.
  rooftops: (c, r, W, H, P) => { const fy = 1250;
    vg(c, 0, 0, W, 700, [[0, '#7a9ab8'], [.7, '#c8d0cc'], [1, '#e8dcc4']]);
    for (let i = 0; i < 10; i++) { c.save(); c.translate(r.range(0, W), r.range(80, 420)); c.scale(1, .2); gl(c, 0, 0, r.range(250, 500), '255,255,255', .45, 'source-over'); c.restore(); }
    gl(c, 1900, 220, 500, '255,245,220', .45);
    sea(c, r, 640, 720, '#8aa8b4', '#6a8a98', '255,250,235', 300);
    row(c, r, -40, W + 40, 760, 60, 140, 70, 130, ['#c8bcaa', '#d4c8b4', '#bab0a0'], { shut: .1, fl: 60 });
    haze(c, 680, 800, '230,224,210');
    row(c, r, -40, W + 40, 880, 110, 220, 100, 180, ['#ccc0ac', '#d8ccb6', '#c0b4a0'], { fl: 80, dmgP: .12 });
    haze(c, 790, 920, '230,224,210');
    row(c, r, -40, W + 40, 1060, 160, 320, 150, 260, ['#d2c4ae', '#dccfb8', '#c6b8a2'], { fl: 96, dmgP: .15 });
    palm(c, r, 900, 1000, 300, 20, '255,240,200'); palm(c, r, 1720, 980, 260, -20, '255,240,200');
    // parapet
    vg(c, 0, 1080, W, fy - 1080, [[0, '#e0d4c0'], [1, '#b8aa94']]); tex(c, r, 0, 1080, W, fy - 1080, '#d4c8b2', 1500, { al: .14 }); c.fillStyle = '#ece2d0'; c.fillRect(0, 1070, W, 18); c.fillStyle = 'rgba(0,0,0,.15)'; c.fillRect(0, 1088, W, 6);
    // deck
    vg(c, 0, fy, W, H - fy, [[0, '#bcae98'], [1, '#8a7e6c']]); tex(c, r, 0, fy, W, H - fy, '#b0a28c', 3000, { al: .14 }); c.strokeStyle = 'rgba(60,50,40,.25)'; c.lineWidth = 2; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(r() * W, fy + r() * 190); c.lineTo(r() * W, fy + r() * 190); c.stroke(); }
    // left clutter: tanks, panel, dish
    for (const [x, s] of [[120, 1.4], [300, 1.1]]) { c.fillStyle = '#1c1e20'; rr(c, x, fy - 200 * s, 120 * s, 190 * s, 14); c.fill(); c.fillStyle = 'rgba(255,255,255,.15)'; c.fillRect(x + 14, fy - 190 * s, 10, 170 * s); c.fillStyle = '#3a3a3a'; c.fillRect(x + 10, fy - 10, 100 * s, 10); shadow(c, x + 60 * s, fy, 110 * s, 14, .5); }
    c.fillStyle = '#2a3448'; poly(c, [[2120, fy - 40], [2460, fy - 40], [2420, fy - 240], [2090, fy - 240]]); c.fill(); c.strokeStyle = 'rgba(150,180,220,.4)'; c.lineWidth = 2; for (let g = 1; g < 6; g++) { c.beginPath(); c.moveTo(2120 + g * 57, fy - 40); c.lineTo(2090 + g * 55, fy - 240); c.stroke(); } c.beginPath(); c.moveTo(2105, fy - 140); c.lineTo(2440, fy - 140); c.stroke(); c.fillStyle = 'rgba(220,235,255,.3)'; poly(c, [[2100, fy - 200], [2300, fy - 200], [2290, fy - 240], [2090, fy - 240]]); c.fill(); c.fillStyle = '#444'; c.fillRect(2140, fy - 40, 8, 40); c.fillRect(2430, fy - 40, 8, 40); shadow(c, 2280, fy, 220, 16, .45);
    c.fillStyle = '#e8e4dc'; c.beginPath(); c.ellipse(1980, fy - 230, 46, 70, -.5, 0, 7); c.fill(); c.strokeStyle = '#555'; c.lineWidth = 5; c.beginPath(); c.moveTo(1990, fy - 220); c.lineTo(1995, fy); c.stroke();
    // laundry line across top-right
    c.strokeStyle = 'rgba(40,40,40,.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(1700, 960); c.quadraticCurveTo(2100, 1010, 2540, 950); c.stroke(); for (let lx = 1760; lx < 2480; lx += r.range(50, 90)) { const yy = 960 + Math.sin((lx - 1700) / 840 * Math.PI) * 25; c.fillStyle = r.pick(['#d8d2c4', '#8a4a3a', '#3a5a7a', '#c8a050', '#e8e4dc']); c.fillRect(lx, yy, r.range(30, 50), r.range(40, 80)); }
    c.save(); c.translate(1280, fy + 80); c.scale(1, .2); gl(c, 0, 0, 1000, '255,245,220', .25); c.restore();
    dust(c, r, 120, 0, W, 300, H);
    done(c, r, W, H, P, { vig: .35 }); },

  // ops_room: dark military ops room. Big blank wall screen x 560-2000 y 120-760 (dark glowing blue, content drawn live). Desks with monitors y 900-1150; floor y 1250. Centre floor x 900-1660 clear.
  ops_room: (c, r, W, H, P) => { const fy = 1250;
    vg(c, 0, 0, W, fy, [[0, '#0c1018'], [1, '#141a24']]); tex(c, r, 0, 0, W, fy, '#182030', 2000, { al: .1, ang: Math.PI / 2 });
    for (let x = 0; x < W; x += 320) { c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x, 0, 8, fy); c.fillStyle = 'rgba(120,150,200,.05)'; c.fillRect(x + 8, 0, 3, fy); }
    gl(c, 1280, 440, 1300, '60,120,200', .35);
    c.fillStyle = '#05070c'; c.fillRect(530, 96, 1500, 690); const g = c.createLinearGradient(0, 120, 0, 760); g.addColorStop(0, '#0e2a48'); g.addColorStop(1, '#0a1c34'); c.fillStyle = g; c.fillRect(560, 120, 1440, 640);
    c.strokeStyle = 'rgba(80,160,230,.08)'; c.lineWidth = 1; for (let x = 560; x <= 2000; x += 60) { c.beginPath(); c.moveTo(x, 120); c.lineTo(x, 760); c.stroke(); } for (let y = 120; y <= 760; y += 60) { c.beginPath(); c.moveTo(560, y); c.lineTo(2000, y); c.stroke(); }
    c.fillStyle = 'rgba(140,200,255,.06)'; poly(c, [[560, 120], [1100, 120], [700, 760], [560, 760]]); c.fill();
    // side small screens
    for (const [x, y] of [[120, 200], [120, 470], [2140, 200], [2140, 470]]) { c.fillStyle = '#05070c'; c.fillRect(x - 10, y - 10, 320, 210); c.fillStyle = '#0c2236'; c.fillRect(x, y, 300, 190); gl(c, x + 150, y + 95, 260, '60,140,220', .2); c.strokeStyle = 'rgba(90,200,160,.35)'; c.lineWidth = 3; c.beginPath(); for (let k = 0; k <= 20; k++) c.lineTo(x + 10 + k * 14, y + 140 - r() * 70); c.stroke(); }
    cone(c, 1280, 760, 1440, 2400, 500, '60,130,210', .08);
    // desk rows
    const desk = (y, s, n, x0, x1) => { const dw = (x1 - x0) / n; for (let i = 0; i < n; i++) { const x = x0 + i * dw; for (let m = 0; m < 2; m++) { const mx = x + dw * .18 + m * dw * .34, mw = dw * .3, mh = mw * .62, my = y - mh - 24 * s; c.fillStyle = '#0a0c10'; c.fillRect(mx - 4, my - 4, mw + 8, mh + 8); c.fillStyle = r.pick(['#164a7a', '#1a3a5a', '#1a5a6a', '#2a4a7a']); c.fillRect(mx, my, mw, mh); gl(c, mx + mw / 2, my + mh / 2, mw * 1.4, '80,160,240', .25); c.fillStyle = 'rgba(160,220,255,.25)'; for (let l = 0; l < 4; l++) c.fillRect(mx + 8, my + 10 + l * mh * .2, mw * r.range(.3, .8), 3 * s); c.fillStyle = '#0a0c10'; c.fillRect(mx + mw / 2 - 5, my + mh + 4, 10, 20 * s); } }
      c.fillStyle = '#1c2028'; c.fillRect(x0, y, x1 - x0, 20 * s); c.fillStyle = 'rgba(120,180,240,.2)'; c.fillRect(x0, y, x1 - x0, 3); c.fillStyle = '#0e1016'; c.fillRect(x0 + 10, y + 20 * s, x1 - x0 - 20, 90 * s); };
    desk(930, .8, 6, 200, 2360);
    desk(1120, 1.1, 2, 0, 760); desk(1120, 1.1, 2, 1800, W);
    vg(c, 0, fy, W, H - fy, [[0, '#14181e'], [1, '#080a0e']]); persLines(c, fy, H, 1280, 8, 'rgba(80,120,170,.08)');
    c.save(); c.translate(1280, fy + 40); c.scale(1, .15); gl(c, 0, 0, 1000, '60,130,210', .3); c.restore();
    reflect(c, fy, 160, .1, 6);
    done(c, r, W, H, P, { vig: .55 }); },

  // kibbutz_dawn: Israeli farming community at dawn. Grass/path floor y 1250. Red-tiled houses left & right, swing frame x 1960-2260, gardens; distant smoke plumes on horizon y ~800. Centre x 800-1800 clear.
  kibbutz_dawn: (c, r, W, H, P) => { const fy = 1250, hz = 820;
    vg(c, 0, 0, W, hz, [[0, '#3a4a78'], [.45, '#9a8aa8'], [.8, '#f0b898'], [1, '#ffd8a8']]);
    gl(c, 1700, hz, 800, '255,210,150', .6);
    for (let i = 0; i < 7; i++) { c.save(); c.translate(r.range(0, W), r.range(120, 450)); c.scale(1, .14); gl(c, 0, 0, r.range(260, 500), '255,200,190', .4, 'source-over'); c.restore(); }
    smoke(c, r, 700, hz, 520, '90,84,90', .45); smoke(c, r, 1180, hz, 380, '100,90,95', .35); smoke(c, r, 2050, hz + 5, 460, '90,84,90', .4);
    // fields
    c.fillStyle = '#7a8a6a'; c.fillRect(0, hz, W, 80); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(${r() < .5 ? '90,110,70' : '180,160,100'},.5)`; c.fillRect(r() * W, hz + r() * 80, r.range(100, 400), r.range(4, 12)); }
    for (let i = 0; i < 26; i++) { const x = r() * W; leaves(c, r, x, hz + 10, r.range(40, 90), r.range(25, 40), ['#4a5a44', '#5a6a50', '#3e4e3a'], 160); }
    haze(c, hz - 80, hz + 120, '250,210,180');
    vg(c, 0, hz + 80, W, fy - hz - 80, [[0, '#7a9a5a'], [1, '#5a7a3a']]);
    // houses
    const house = (x, base, w, h, wallc) => { ENV.box(c, r, x, base - h, w, h, wallc, { density: 50, top: .1, bot: -.2, edge: false }); const ry = base - h;
      c.fillStyle = '#b44a32'; poly(c, [[x - 30, ry], [x + w + 30, ry], [x + w - w * .2, ry - h * .55], [x + w * .2, ry - h * .55]]); c.fill(); c.strokeStyle = 'rgba(90,30,20,.5)'; c.lineWidth = 2; for (let k = 1; k < 7; k++) { const yy = ry - h * .55 * k / 7; c.beginPath(); c.moveTo(x - 30 + w * .2 * k / 7 + 30 * k / 7, yy); c.lineTo(x + w + 30 - w * .2 * k / 7 - 30 * k / 7, yy); c.stroke(); } c.fillStyle = 'rgba(255,200,150,.2)'; poly(c, [[x + w * .2, ry - h * .55], [x + w * .55, ry - h * .55], [x + w * .4, ry], [x - 30, ry]]); c.fill();
      for (const wx of [x + w * .15, x + w * .62]) { c.fillStyle = '#3a4a5a'; c.fillRect(wx, base - h * .7, w * .22, h * .32); c.fillStyle = 'rgba(255,220,160,.6)'; c.fillRect(wx + 4, base - h * .7 + 4, w * .1, h * .14); c.fillStyle = '#e8e0d0'; c.fillRect(wx - 6, base - h * .38, w * .22 + 12, 8); }
      c.fillStyle = '#6a4a30'; c.fillRect(x + w * .42, base - h * .62, w * .16, h * .62); shadow(c, x + w / 2, base, w * .7, 16, .4); };
    house(-60, 1080, 520, 300, '#efe4d0'); house(560, 1000, 300, 170, '#e8dcc6'); house(1820, 990, 280, 160, '#ece0ca'); house(2240, 1100, 420, 280, '#f0e6d4');
    // trees & gardens
    for (const [x, y, s] of [[480, 1060, 1], [1660, 980, .8], [2140, 1030, .9], [1400, 900, .6]]) { trunk(c, x, y + 40, y - 140 * s, 14 * s, '#5a4430'); leaves(c, r, x, y - 200 * s, 140 * s, 120 * s, ['#3a5a30', '#4a6a38', '#5a7a40', '#2e4a28'], 900, s, '255,210,150'); }
    for (const [x, w] of [[0, 520], [2180, 380]]) for (let i = 0; i < 40; i++) { const fx = x + r() * w, fy2 = 1150 + r() * 100; leaves(c, r, fx, fy2, 26, 18, ['#4a7a3a', '#5a8a44'], 30); c.fillStyle = r.pick(['#e85a6a', '#f4d04a', '#f4f0ea', '#c85ad8']); c.beginPath(); c.arc(fx, fy2 - 8, 5, 0, 7); c.fill(); }
    // swing
    c.strokeStyle = '#5a4430'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(1960, fy); c.lineTo(2020, 900); c.lineTo(2080, fy); c.moveTo(2240, fy); c.lineTo(2200, 900); c.lineTo(2160, fy); c.moveTo(2010, 900); c.lineTo(2210, 900); c.stroke();
    c.strokeStyle = '#2a2420'; c.lineWidth = 3; c.beginPath(); c.moveTo(2080, 905); c.lineTo(2090, 1150); c.moveTo(2150, 905); c.lineTo(2140, 1150); c.stroke(); c.fillStyle = '#8a5a3a'; c.fillRect(2075, 1146, 80, 12); shadow(c, 2110, fy, 120, 12, .4);
    // path + grass floor
    vg(c, 0, fy, W, H - fy, [[0, '#6a8a44'], [1, '#3e5a2a']]); ENV.grass(c, r, W, fy - 20, H, 5000, ['#5a7a3a', '#6a8a44', '#7a9a4a', '#4a6a30']);
    c.fillStyle = 'rgba(200,180,140,.75)'; poly(c, [[1000, fy], [1560, fy], [1800, H], [760, H]]); c.fill(); tex(c, r, 760, fy, 1040, H - fy, '#c8b490', 800, { al: .2 });
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(120,110,180,.3)'], [1, 'rgba(255,190,130,.3)']]); c.restore();
    dust(c, r, 120, 0, W, 500, 1200, '255,230,200');
    done(c, r, W, H, P, { vig: .4 }); },

  // title: dark blue-grey textured backdrop with faint grid, soft central glow. No floor.
  title: (c, r, W, H, P) => {
    vg(c, 0, 0, W, H, [[0, '#121a24'], [.5, '#1c2834'], [1, '#0c1218']]); tex(c, r, 0, 0, W, H, '#22303e', 6000, { al: .1, len: [40, 160], w: [6, 16], angJ: .5 });
    gl(c, 1280, 720, 1300, '90,120,150', .3);
    c.strokeStyle = 'rgba(150,180,210,.07)'; c.lineWidth = 2; for (let x = 0; x <= W; x += 80) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y <= H; y += 80) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    c.strokeStyle = 'rgba(150,180,210,.12)'; c.lineWidth = 3; for (let x = 0; x <= W; x += 400) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y <= H; y += 400) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    // faint coastline contour hints (abstract, no text)
    c.strokeStyle = 'rgba(160,190,210,.06)'; c.lineWidth = 4; for (let k = 0; k < 5; k++) { c.beginPath(); for (let y = -50; y <= H + 50; y += 30) c.lineTo(600 + k * 60 + Math.sin(y / 180 + k) * 40 + y * .3, y); c.stroke(); }
    for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(200,220,240,${r.range(.03, .12)})`; c.beginPath(); c.arc(r() * W, r() * H, r.range(1, 3), 0, 7); c.fill(); }
    done(c, r, W, H, P, { vig: .7 }); },

  // map_table: top-down wooden table, large blank parchment x 420-2140 y 170-1270 (map drawn live). Lamp pool centre; papers, pins, pencil, compass, coffee ring at edges. Aerial: no floor.
  map_table: (c, r, W, H, P) => {
    vg(c, 0, 0, W, H, [[0, '#3a2414'], [1, '#2a1a0e']]);
    for (let y = 0; y < H; y += 180) { const col = P2.jitter('#5a3a22', r, 12); c.fillStyle = col; c.fillRect(0, y, W, 176); tex(c, r, 0, y, W, 176, col, 1400, { al: .25, len: [120, 400], w: [2, 5] }); c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(0, y + 176, W, 4); for (let k = 0; k < 2; k++) { c.save(); c.translate(r() * W, y + r.range(40, 140)); c.scale(1, .3); c.strokeStyle = 'rgba(30,15,5,.35)'; c.lineWidth = 3; for (let q = 1; q < 5; q++) { c.beginPath(); c.ellipse(0, 0, q * 30, q * 12, 0, 0, 7); c.stroke(); } c.restore(); } }
    // loose papers at edges
    for (const [x, y, w, h, a] of [[60, 120, 340, 440, -.12], [2180, 140, 320, 420, .1], [80, 900, 300, 380, .15], [2200, 860, 330, 400, -.08], [1700, 1250, 400, 260, .05], [300, 1260, 380, 240, -.04]]) { c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(a); shadow(c, 8, 12, w * .6, h * .55, .4); c.fillStyle = '#e8e0cc'; c.fillRect(-w / 2, -h / 2, w, h); c.fillStyle = 'rgba(60,50,40,.35)'; for (let l = -h / 2 + 40; l < h / 2 - 30; l += 22) c.fillRect(-w / 2 + 30, l, (w - 60) * r.range(.5, 1), 4); c.restore(); }
    // parchment
    c.save(); shadow(c, 1290, 740, 920, 620, .6); c.restore();
    const px = 420, py = 170, pw = 1720, ph = 1100; c.fillStyle = '#e2d2a8'; c.beginPath(); c.moveTo(px, py); for (let x = px; x <= px + pw; x += 40) c.lineTo(x, py + r.range(-4, 4)); for (let y = py; y <= py + ph; y += 40) c.lineTo(px + pw + r.range(-4, 4), y); for (let x = px + pw; x >= px; x -= 40) c.lineTo(x, py + ph + r.range(-4, 4)); for (let y = py + ph; y >= py; y -= 40) c.lineTo(px + r.range(-4, 4), y); c.fill();
    tex(c, r, px, py, pw, ph, '#dcc89a', 3000, { al: .12, len: [40, 140], w: [6, 14], angJ: 1 });
    c.save(); c.beginPath(); c.rect(px, py, pw, ph); c.clip(); c.lineWidth = 60; c.strokeStyle = 'rgba(140,100,50,.18)'; c.strokeRect(px, py, pw, ph); c.restore();
    for (let i = 0; i < 6; i++) { c.save(); c.globalAlpha = .12; gl(c, px + r() * pw, py + r() * ph, r.range(60, 200), '150,110,60', .6, 'source-over'); c.restore(); }
    // pins, pencil, compass, coffee ring, magnifier
    for (const [x, y, col] of [[440, 190, '#c83a2a'], [2120, 190, '#2a5ac8'], [440, 1250, '#c8a02a'], [2120, 1250, '#c83a2a']]) { shadow(c, x + 6, y + 8, 18, 10, .5); c.fillStyle = col; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(x - 4, y - 4, 4, 0, 7); c.fill(); }
    for (const [x, y, col] of [[180, 700, '#c83a2a'], [250, 760, '#2a8a4a'], [2300, 680, '#2a5ac8'], [2380, 640, '#c8a02a']]) { c.fillStyle = col; c.beginPath(); c.arc(x, y, 12, 0, 7); c.fill(); }
    c.save(); c.translate(2330, 420); c.rotate(.6); shadow(c, 0, 10, 220, 20, .4); c.fillStyle = '#e8b830'; c.fillRect(-200, -9, 360, 18); c.fillStyle = '#f0d0a0'; poly(c, [[160, -9], [200, 0], [160, 9]]); c.fill(); c.fillStyle = '#2a2a2a'; poly(c, [[190, -3], [200, 0], [190, 3]]); c.fill(); c.fillStyle = '#d06a8a'; c.fillRect(-220, -9, 24, 18); c.restore();
    c.save(); c.translate(240, 420); c.strokeStyle = '#a8a8b0'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, -80); c.lineTo(-40, 70); c.moveTo(0, -80); c.lineTo(40, 70); c.stroke(); c.fillStyle = '#5a5a60'; c.beginPath(); c.arc(0, -80, 12, 0, 7); c.fill(); c.restore();
    c.strokeStyle = 'rgba(70,40,20,.35)'; c.lineWidth = 6; c.beginPath(); c.arc(2300, 1180, 70, 0.3, 5.9); c.stroke();
    c.save(); c.translate(250, 1100); shadow(c, 10, 10, 110, 100, .4); c.strokeStyle = '#2a2018'; c.lineWidth = 16; c.beginPath(); c.arc(0, 0, 80, 0, 7); c.stroke(); c.fillStyle = 'rgba(200,220,230,.18)'; c.beginPath(); c.arc(0, 0, 72, 0, 7); c.fill(); c.lineWidth = 22; c.beginPath(); c.moveTo(56, 56); c.lineTo(140, 140); c.stroke(); c.restore();
    // lamp pool
    c.save(); c.globalCompositeOperation = 'multiply'; const g = c.createRadialGradient(1280, 700, 300, 1280, 720, 1500); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(60,40,30,1)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
    gl(c, 1280, 680, 1100, '255,210,140', .25);
    done(c, r, W, H, P, { vig: .5 }); },

  // bunker: underground concrete meeting room. Long table centre (top y 1000-1060, x 500-2060), empty chairs, hanging lamp at x 1280 y 0-420. Floor y 1250.
  bunker: (c, r, W, H, P) => { const fy = 1250;
    vg(c, 0, 0, W, fy, [[0, '#2a2c2c'], [1, '#3a3c3a']]); stoneBlocks(c, r, 0, 0, W, fy, '#4a4c4a', 320, 160);
    c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(0, 0, W, 120); for (let x = 140; x < W; x += 460) { c.fillStyle = '#1e201e'; c.fillRect(x, 0, 70, fy); c.fillStyle = 'rgba(255,255,255,.05)'; c.fillRect(x, 0, 6, fy); }
    // pipes & cable trays
    c.fillStyle = '#3a3e3a'; c.fillRect(0, 140, W, 22); c.fillRect(0, 180, W, 14); c.fillStyle = 'rgba(255,255,255,.1)'; c.fillRect(0, 142, W, 4);
    // blank wall board + vent
    c.fillStyle = '#1a1c1a'; c.fillRect(980, 300, 600, 340); c.fillStyle = '#2e3230'; c.fillRect(996, 316, 568, 308);
    for (const x of [300, 2160]) { c.fillStyle = '#1a1c1a'; c.fillRect(x, 360, 120, 80); c.fillStyle = '#2a2c2a'; for (let k = 0; k < 6; k++) c.fillRect(x + 8, 368 + k * 12, 104, 5); }
    c.fillStyle = '#5a1a14'; c.fillRect(2400, 500, 24, 60); gl(c, 2412, 500, 50, '255,60,40', .4);
    // lamp
    c.strokeStyle = '#111'; c.lineWidth = 4; c.beginPath(); c.moveTo(1280, 0); c.lineTo(1280, 380); c.stroke(); cone(c, 1280, 420, 200, 2000, 900, '255,220,150', .14); gl(c, 1280, 420, 700, '255,210,140', .4);
    c.fillStyle = '#2a2e2a'; poly(c, [[1240, 380], [1320, 380], [1400, 430], [1160, 430]]); c.fill(); c.fillStyle = '#fff2c8'; c.beginPath(); c.ellipse(1280, 430, 110, 12, 0, 0, 7); c.fill(); gl(c, 1280, 440, 160, '255,230,170', .8);
    // floor
    vg(c, 0, fy, W, H - fy, [[0, '#3a3a38'], [1, '#1e1e1c']]); tex(c, r, 0, fy, W, H - fy, '#3a3a36', 2000, { al: .12 }); c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(0, fy - 4, W, 8);
    // chairs behind table
    for (let x = 640; x <= 1920; x += 213) { c.fillStyle = '#1a1a1c'; rr(c, x - 50, 820, 100, 200, 12); c.fill(); c.fillStyle = 'rgba(255,220,160,.1)'; c.fillRect(x - 44, 826, 88, 10); }
    // table
    shadow(c, 1280, fy, 900, 40, .6); c.fillStyle = '#3a2e24'; c.fillRect(500, 1000, 1560, 60); c.fillStyle = 'rgba(255,220,160,.25)'; c.fillRect(500, 1000, 1560, 6); c.fillStyle = '#241c16'; c.fillRect(520, 1060, 1520, 20); for (const x of [560, 1260, 1980]) c.fillRect(x, 1080, 40, fy - 1080);
    for (let x = 640; x <= 1920; x += 320) { c.fillStyle = '#d8d4c8'; c.save(); c.translate(x, 1004); c.fillRect(-60, -4, 120, 6); c.restore(); }
    // side chairs
    for (const [x, d] of [[380, 1], [2180, -1]]) { c.fillStyle = '#1a1a1c'; c.fillRect(x - 40, 900, 80, 180); c.fillRect(x - 40 + d * 40, 1060, 80, 20); c.fillRect(x - 36, 1080, 10, fy - 1080); c.fillRect(x + 26, 1080, 10, fy - 1080); }
    c.save(); c.translate(1280, fy + 40); c.scale(1, .15); gl(c, 0, 0, 900, '255,210,140', .3); c.restore();
    dust(c, r, 120, 600, 1960, 400, 1200, '255,230,190');
    done(c, r, W, H, P, { vig: .6 }); },

  // street_day: harsh midday Gaza street, closed shops at ground level, a water tank stand at x ~2150. Sandy road floor y 1250. Centre x 700-1900 clear.
  street_day: (c, r, W, H, P) => { const fy = 1250;
    vg(c, 0, 0, W, fy, [[0, '#8ab0d0'], [.6, '#d8dccc'], [1, '#f0e4c8']]); gl(c, 1800, 100, 700, '255,255,240', .5);
    row(c, r, -40, W + 40, 1020, 140, 340, 120, 220, ['#d8ccb8', '#ccc4b4', '#e0d0b4'], { shut: .1, dmgP: .2 });
    haze(c, 760, 1100, '240,232,214');
    row(c, r, 640, 1960, fy - 40, 260, 420, 160, 240, ['#dccab0', '#d0c4b4', '#e4d4bc'], { dmgP: .25, fl: 86 });
    haze(c, 900, fy - 40, '240,232,214');
    row(c, r, -60, 820, fy - 40, 520, 760, 220, 320, ['#e4d6be', '#d4c0a0', '#ccc8bc', '#e0c8a8'], { dmgP: .3 });
    row(c, r, 1760, W + 60, fy - 40, 500, 780, 220, 320, ['#e4d6be', '#d4c0a0', '#ccc8bc', '#e0c8a8'], { dmgP: .3 });
    // ground-floor shutters
    for (const [x0, x1] of [[0, 800], [1780, W], [660, 1940]]) for (let x = x0 + 20; x < x1 - 160; x += 200) { c.fillStyle = r.pick(['#6a7a7a', '#7a6a5a', '#5a6a5a']); c.fillRect(x, fy - 200, 160, 160); c.fillStyle = 'rgba(0,0,0,.2)'; for (let s = fy - 196; s < fy - 40; s += 10) c.fillRect(x, s, 160, 3); c.fillStyle = r.pick(['#c84a3a', '#3a7a5a', '#3a5a9a', '#c8962a']); c.fillRect(x - 10, fy - 230, 180, 26); }
    c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, fy - 40, W, 40);
    palm(c, r, 900, fy - 30, 560, 30, '255,250,220'); palm(c, r, 1640, fy - 30, 480, -30, '255,250,220');
    // water tank stand
    c.fillStyle = '#3a3a3a'; for (const x of [2060, 2240]) c.fillRect(x, fy - 420, 14, 420); c.fillRect(2050, fy - 430, 210, 14); c.fillStyle = '#d8d4c8'; rr(c, 2070, fy - 640, 170, 210, 20); c.fill(); c.fillStyle = 'rgba(0,0,0,.15)'; c.fillRect(2200, fy - 630, 30, 190); c.fillStyle = '#5a5a5a'; c.fillRect(2150, fy - 416, 10, 300); c.fillRect(2140, fy - 130, 40, 16);
    wires(c, r, [400, 1000, 1560, 2140], fy, 780);
    sandFloor(c, r, fy, '#d8c09a', '#a88a66');
    rubble(c, r, 60, fy + 50, 300, 80, '#c8bca8'); rubble(c, r, 2300, fy + 60, 260, 70, '#c8bca8');
    c.fillStyle = 'rgba(60,40,30,.15)'; poly(c, [[0, fy], [700, fy], [500, H], [0, H]]); c.fill();
    dust(c, r, 200, 0, W, 500, H, '255,245,220');
    done(c, r, W, H, P, { vig: .3 }); },

  // harbour: Gaza City port, small fishing boats moored on the left/back, breakwater, sea to horizon y 700. Concrete quay floor y 1250. Centre x 500-2000 clear.
  harbour: (c, r, W, H, P) => { const fy = 1250, hz = 700;
    vg(c, 0, 0, W, hz, [[0, '#7a8aa0'], [.6, '#c0c4c0'], [1, '#e4dccc']]); for (let i = 0; i < 8; i++) { c.save(); c.translate(r.range(0, W), r.range(60, 400)); c.scale(1, .18); gl(c, 0, 0, r.range(300, 500), '240,240,240', .4, 'source-over'); c.restore(); }
    smoke(c, r, 1900, hz - 300, 500, '140,135,135', .3);
    sea(c, r, hz, 1170, '#7a9aa8', '#3a5a68', '255,250,235', 800);
    // breakwater
    c.fillStyle = '#6a6a64'; poly(c, [[1300, hz + 60], [W, hz + 40], [W, hz + 110], [1300, hz + 90]]); c.fill(); for (let i = 0; i < 60; i++) { c.fillStyle = P2.rgb(P2.shade('#8a8a80', r.range(-.3, .1))); const bx = r.range(1300, W); c.fillRect(bx, hz + 40 + r() * 50, r.range(20, 40), r.range(14, 26)); }
    // city edge left
    row(c, r, -40, 900, hz + 40, 100, 260, 90, 160, ['#d8ccb8', '#ccc0aa', '#e0d4c0'], { fl: 70, shut: .1, dmgP: .2 });
    haze(c, hz - 100, hz + 60, '230,226,216');
    // boats
    const boat = (x, y, L, col) => { c.save(); c.translate(x, y); c.fillStyle = col; poly(c, [[-L / 2, -L * .12], [L / 2 + L * .08, -L * .16], [L / 2 - L * .05, L * .06], [-L / 2 + L * .06, L * .06]]); c.fill(); c.fillStyle = '#f0ece0'; c.fillRect(-L / 2, -L * .14, L * 1.05, L * .03); c.fillStyle = '#e8e4d8'; c.fillRect(-L * .15, -L * .34, L * .28, L * .2); c.fillStyle = '#3a4a5a'; c.fillRect(-L * .1, -L * .3, L * .18, L * .07); c.fillStyle = '#2a2a2a'; c.fillRect(L * .1, -L * .62, 4, L * .48); c.strokeStyle = 'rgba(30,30,30,.6)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(L * .1, -L * .6); c.lineTo(-L * .45, -L * .14); c.moveTo(L * .1, -L * .6); c.lineTo(L * .5, -L * .15); c.stroke(); c.fillStyle = 'rgba(0,0,0,.15)'; c.fillRect(-L / 2, L * .06, L, L * .04); c.restore(); };
    for (const [x, y, L, col] of [[260, 880, 300, '#2a6a9a'], [620, 900, 260, '#c84a3a'], [1700, 830, 200, '#3a8a6a'], [2000, 850, 240, '#2a5a8a'], [2350, 900, 320, '#e8e4dc'], [150, 1000, 380, '#3a7aa8'], [2240, 1020, 360, '#c8962a']]) boat(x, y, L, col);
    // quay
    c.fillStyle = '#8a8478'; c.fillRect(0, 1160, W, 30); c.fillStyle = '#6a6458'; c.fillRect(0, 1190, W, 60); vg(c, 0, fy, W, H - fy, [[0, '#b0a898'], [1, '#7a7468']]); tex(c, r, 0, fy, W, H - fy, '#a8a090', 2500, { al: .14 });
    for (const x of [300, 900, 1660, 2260]) { c.fillStyle = '#2a2a2a'; rr(c, x - 22, fy - 40, 44, 50, 10); c.fill(); c.fillStyle = '#1a1a1a'; c.fillRect(x - 30, fy - 46, 60, 12); }
    c.strokeStyle = 'rgba(200,190,160,.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(300, fy - 30); c.quadraticCurveTo(250, 1100, 180, 1010); c.moveTo(2260, fy - 30); c.quadraticCurveTo(2280, 1100, 2240, 1030); c.stroke();
    for (const [x, w] of [[2380, 140], [60, 120]]) { for (let k = 0; k < 3; k++) { c.fillStyle = r.pick(['#3a6a8a', '#8a6a3a', '#5a7a5a']); c.fillRect(x, fy + 20 - k * 40, w, 40); c.strokeStyle = 'rgba(0,0,0,.3)'; c.strokeRect(x, fy + 20 - k * 40, w, 40); } }
    for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(255,255,255,${r.range(.5, .9)})`; const x = r() * W, y = r.range(80, 600); c.beginPath(); c.moveTo(x, y); c.lineTo(x + 10, y + 8); c.lineTo(x + 20, y); c.lineWidth = 2; c.strokeStyle = 'rgba(255,255,255,.5)'; c.stroke(); }
    done(c, r, W, H, P, { vig: .38 }); },

  // city_night: Gaza skyline at night, many lit windows, roofline base y 1250 with dark street below. Tallest towers centre-right x 1400-1800.
  city_night: (c, r, W, H, P) => { const fy = 1250;
    vg(c, 0, 0, W, fy, [[0, '#060814'], [.6, '#141c34'], [1, '#2a2a40']]); for (let i = 0; i < 200; i++) { c.fillStyle = `rgba(255,255,255,${r.range(.1, .5)})`; c.fillRect(r() * W, r() * 600, 2, 2); }
    gl(c, 400, 200, 160, '220,225,255', .3); c.fillStyle = '#e8ecf4'; c.beginPath(); c.arc(400, 200, 30, 0, 7); c.fill();
    row(c, r, -40, W + 40, 940, 100, 260, 100, 180, ['#2a2e44', '#262a3e'], { lit: .35, fl: 60, shut: 0, dark: 'rgba(10,12,24,.9)' });
    haze(c, 760, 980, '60,60,100');
    for (const [x, w, h] of [[1400, 200, 760], [1640, 170, 620]]) bld(c, r, x, 1100, w, h, '#30344c', { lit: .45, shut: 0, dark: 'rgba(10,12,24,.9)', fl: 70 });
    row(c, r, -40, 1380, 1100, 220, 420, 140, 240, ['#30344c', '#2c3046'], { lit: .4, fl: 80, shut: 0, dark: 'rgba(10,12,24,.9)' });
    row(c, r, 1840, W + 40, 1100, 220, 420, 140, 240, ['#30344c', '#2c3046'], { lit: .4, fl: 80, shut: 0, dark: 'rgba(10,12,24,.9)' });
    haze(c, 960, 1140, '70,60,100');
    row(c, r, -60, W + 60, fy, 200, 340, 220, 340, ['#24283a', '#20243a'], { lit: .45, shut: .1, dark: 'rgba(8,10,20,.92)' });
    palm(c, r, 700, fy, 380, 20, '255,200,140'); palm(c, r, 1900, fy, 340, -20, '255,200,140');
    vg(c, 0, fy, W, H - fy, [[0, '#14141c'], [1, '#08080c']]); tex(c, r, 0, fy, W, H - fy, '#1a1a22', 1500, { al: .12 });
    for (const x of [300, 1000, 1600, 2300]) { gl(c, x, fy + 20, 260, '255,190,110', .3); }
    done(c, r, W, H, P, { vig: .55 }); },

  // doorway: front of an old family house: pale stone wall, arched blue metal door centre x 1080-1480 (y 560-1250), stone step, bench left x 300-760, potted plants, vine. Floor y 1250.
  doorway: (c, r, W, H, P) => { const fy = 1250;
    stoneBlocks(c, r, 0, 0, W, fy, '#d8c8a8', 180, 90); c.save(); c.globalCompositeOperation = 'multiply'; vg(c, 0, 0, W, fy, [[0, 'rgba(200,170,140,1)'], [1, 'rgba(255,240,220,1)']]); c.restore();
    for (let i = 0; i < 10; i++) { const sx = r() * W; vg(c, sx, 0, r.range(20, 60), fy * r.range(.3, .7), [[0, 'rgba(80,60,40,.12)'], [1, 'rgba(80,60,40,0)']]); }
    // door frame & arch
    c.fillStyle = '#e8dcc4'; archPath(c, 1040, 500, 480, 750); c.fill(); c.fillStyle = '#2a5a7a'; archPath(c, 1080, 540, 400, 710); c.fill();
    c.save(); archPath(c, 1080, 540, 400, 710); c.clip(); tex(c, r, 1080, 540, 400, 710, '#2a5a7a', 900, { al: .25, ang: Math.PI / 2 }); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(1276, 540, 8, 710); for (const y of [800, 1000]) { c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(1080, y, 400, 6); } c.strokeStyle = 'rgba(200,220,230,.3)'; c.lineWidth = 3; for (let k = 0; k < 9; k++) { c.beginPath(); c.arc(1280, 760, 40 + k * 12, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } c.fillStyle = 'rgba(140,90,50,.35)'; for (let i = 0; i < 30; i++) c.fillRect(1080 + r() * 400, 900 + r() * 340, r.range(6, 20), r.range(4, 12)); c.restore();
    c.fillStyle = '#c8a04a'; c.beginPath(); c.arc(1250, 940, 10, 0, 7); c.arc(1310, 940, 10, 0, 7); c.fill(); c.fillStyle = '#1a1a1a'; c.fillRect(1306, 960, 8, 22);
    // windows w/ shutters
    for (const x of [420, 1900]) { c.fillStyle = '#e8dcc4'; c.fillRect(x - 20, 300, 280, 320); c.fillStyle = '#1a2028'; c.fillRect(x, 320, 240, 280); for (const dx of [-120, 240]) { c.fillStyle = '#3a6a5a'; c.fillRect(x + dx, 320, 120, 280); c.fillStyle = 'rgba(0,0,0,.25)'; for (let s = 330; s < 600; s += 14) c.fillRect(x + dx + 6, s, 108, 4); } c.strokeStyle = '#2a2a2a'; c.lineWidth = 6; for (let gx = x + 30; gx < x + 240; gx += 40) { c.beginPath(); c.moveTo(gx, 320); c.lineTo(gx, 600); c.stroke(); } c.fillStyle = '#e8dcc4'; c.fillRect(x - 30, 610, 300, 20); }
    // vine over arch
    leaves(c, r, 1000, 520, 160, 120, ['#3a6a2a', '#4a7a34', '#2a5a22'], 600, 1.2); leaves(c, r, 1560, 480, 200, 110, ['#3a6a2a', '#4a7a34', '#2a5a22'], 700, 1.2); for (let i = 0; i < 26; i++) { c.fillStyle = r.pick(['#d83a7a', '#e85a9a', '#c82a6a']); c.beginPath(); c.arc(r.range(880, 1740), r.range(400, 600), 7, 0, 7); c.fill(); }
    // step + floor
    c.fillStyle = '#c8b898'; c.fillRect(1000, fy - 30, 560, 30); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(1000, fy - 30, 560, 5);
    vg(c, 0, fy, W, H - fy, [[0, '#c0aa88'], [1, '#8a7458']]); tex(c, r, 0, fy, W, H - fy, '#b8a080', 2500, { al: .15 }); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, fy - 4, W, 8);
    // bench left
    shadow(c, 530, fy, 260, 18, .5); c.fillStyle = '#7a5434'; c.fillRect(300, fy - 150, 460, 26); c.fillRect(300, fy - 290, 460, 22); c.fillRect(300, fy - 240, 460, 18); c.fillStyle = '#4a3020'; for (const x of [320, 720]) c.fillRect(x, fy - 300, 22, 300);
    // pots
    for (const [x, s] of [[900, 1], [1680, 1.1], [2200, .9], [140, .9]]) { c.fillStyle = '#b86a44'; poly(c, [[x - 60 * s, fy - 130 * s], [x + 60 * s, fy - 130 * s], [x + 44 * s, fy], [x - 44 * s, fy]]); c.fill(); shadow(c, x, fy, 80 * s, 10, .5); leaves(c, r, x, fy - 210 * s, 90 * s, 90 * s, ['#3a6a2a', '#4a7a34', '#5a8a3a'], 400, s); }
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(255,190,120,.3)'], [1, 'rgba(90,60,50,.3)']]); c.restore(); gl(c, 1700, 200, 900, '255,220,170', .2);
    done(c, r, W, H, P, { vig: .45 }); },

  // road_south: the coastal road south through open land; walkers cross L to R. Road band y 1180-1440, floor y 1250. Damaged buildings far left, olive trees, sea glimpse right, haze to horizon y 860.
  road_south: (c, r, W, H, P) => { const fy = 1250, hz = 860;
    vg(c, 0, 0, W, hz, [[0, '#8a9aaa'], [.6, '#cfc8b8'], [1, '#e8d8b8']]); gl(c, 1900, 300, 700, '255,240,210', .4);
    smoke(c, r, 300, hz - 20, 600, '110,105,105', .35); smoke(c, r, 2200, hz, 360, '120,110,110', .25);
    sea(c, r, hz - 10, hz + 40, '#8aa0a8', '#7a909a', '255,250,235', 150);
    c.fillStyle = '#b8a888'; c.fillRect(0, hz + 30, W, 80);
    row(c, r, -40, 900, hz + 50, 80, 200, 80, 150, ['#c8bcaa', '#b8ae9e'], { fl: 60, shut: .1, dmgP: .6 });
    haze(c, hz - 120, hz + 80, '236,226,206');
    vg(c, 0, hz + 100, W, fy - hz - 100, [[0, '#c8b490'], [1, '#a89068']]); tex(c, r, 0, hz + 100, W, fy - hz - 100, '#b8a07a', 2500, { al: .16 });
    for (let i = 0; i < 24; i++) { const x = r() * W, y = r.range(hz + 110, 1150), s = (y - hz) / 300; trunk(c, x, y, y - 50 * s, 6 * s, '#5a4a3a'); leaves(c, r, x, y - 70 * s, 70 * s, 40 * s, ['#6a7a5a', '#7a8a64', '#5a6a4e'], 160, s * .8); }
    bld(c, r, 60, 1180, 420, 380, '#c8baa4', { dmg: 1, shut: .2 }); rubble(c, r, 0, 1190, 600, 140, '#b0a490');
    bld(c, r, 2080, 1180, 360, 300, '#d0c2aa', { dmg: .7, shut: .2 }); rubble(c, r, 2020, 1190, 520, 100, '#b8ac98');
    wires(c, r, [700, 1400, 2000], 1190, 520);
    // road
    c.fillStyle = '#5a5650'; c.fillRect(0, 1180, W, H - 1180); tex(c, r, 0, 1180, W, H - 1180, '#5a5650', 2500, { al: .18 }); c.fillStyle = '#d8d0b8'; for (let x = 20; x < W; x += 220) c.fillRect(x, 1310, 120, 10); c.fillStyle = 'rgba(200,180,140,.35)'; c.fillRect(0, 1180, W, 18);
    for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(30,28,26,.4)'; c.beginPath(); c.ellipse(r() * W, r.range(1200, H), r.range(20, 60), r.range(4, 10), 0, 0, 7); c.fill(); }
    c.save(); c.globalCompositeOperation = 'screen'; vg(c, 0, 1170, W, 120, [[0, 'rgba(230,210,170,.3)'], [1, 'rgba(230,210,170,0)']]); c.restore();
    dust(c, r, 300, 0, W, 600, H, '255,240,210');
    done(c, r, W, H, P, { vig: .35 }); },

  // desk_night: wooden desk seen from above-front. Wall + dark window y 0-780; desk top from y 780 to bottom; lamp left x ~260; blank paper area centre x 760-1800 y 860-1360 (cards drawn live).
  desk_night: (c, r, W, H, P) => { const dy = 780;
    vg(c, 0, 0, W, dy, [[0, '#1a1c24'], [1, '#2a2a30']]); tex(c, r, 0, 0, W, dy, '#2a2c34', 1500, { al: .1, ang: Math.PI / 2 });
    c.fillStyle = '#0e0e14'; c.fillRect(1500, 80, 760, 560); c.save(); c.beginPath(); c.rect(1520, 100, 720, 520); c.clip(); vg(c, 1520, 100, 720, 520, [[0, '#060a18'], [1, '#141a30']]); bld(c, r, 1540, 620, 200, 240, '#1a1e2e', { lit: .3, shut: 0, roof: false, fl: 60 }); bld(c, r, 1780, 620, 260, 320, '#1c2030', { lit: .25, shut: 0, roof: false, fl: 60 }); bld(c, r, 2060, 620, 200, 200, '#1a1e2e', { lit: .3, shut: 0, roof: false, fl: 60 }); c.restore(); c.fillStyle = '#2a2420'; c.fillRect(1860, 80, 20, 560); c.fillRect(1500, 350, 760, 16);
    for (let x = 140; x < 1300; x += 200) { c.fillStyle = '#1e1a18'; c.fillRect(x, 140, 160, 220); c.fillStyle = 'rgba(220,210,190,.12)'; c.fillRect(x + 10, 150, 140, 200); }
    // desk
    c.fillStyle = '#4a2e1c'; c.fillRect(0, dy, W, H - dy); for (let y = dy; y < H; y += 110) { const col = P2.jitter('#5a3820', r, 10); c.fillStyle = col; c.fillRect(0, y, W, 106); tex(c, r, 0, y, W, 106, col, 900, { al: .25, len: [140, 400], w: [2, 4] }); }
    c.fillStyle = '#2a1a10'; c.fillRect(0, dy - 10, W, 16);
    // papers (blank)
    for (const [x, y, w, h, a] of [[820, 880, 560, 420, -.04], [1240, 900, 520, 400, .05], [980, 960, 600, 380, .01]]) { c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(a); shadow(c, 10, 14, w * .6, h * .5, .45); c.fillStyle = '#ece6d6'; c.fillRect(-w / 2, -h / 2, w, h); c.restore(); }
    // lamp
    c.fillStyle = '#1a1a1a'; c.beginPath(); c.ellipse(260, 960, 120, 30, 0, 0, 7); c.fill(); c.strokeStyle = '#1a1a1a'; c.lineWidth = 16; c.beginPath(); c.moveTo(260, 950); c.lineTo(320, 640); c.lineTo(500, 560); c.stroke(); c.fillStyle = '#2a4a3a'; poly(c, [[440, 520], [580, 560], [620, 680], [400, 620]]); c.fill(); gl(c, 520, 660, 200, '255,220,150', .7);
    c.save(); c.globalCompositeOperation = 'multiply'; const g = c.createRadialGradient(1100, 1050, 200, 1100, 1050, 1600); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(30,25,30,1)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
    gl(c, 1000, 1000, 900, '255,210,140', .25);
    // pen + mug at edges
    c.save(); c.translate(1980, 1200); c.rotate(-.4); c.fillStyle = '#1a1a2a'; rr(c, -110, -8, 220, 16, 8); c.fill(); c.fillStyle = '#c8a04a'; c.fillRect(60, -8, 10, 16); c.restore();
    shadow(c, 2240, 1000, 90, 20, .5); c.fillStyle = '#d8d4cc'; rr(c, 2170, 860, 140, 140, 14); c.fill(); c.fillStyle = '#2a1a10'; c.beginPath(); c.ellipse(2240, 866, 66, 14, 0, 0, 7); c.fill(); c.strokeStyle = '#d8d4cc'; c.lineWidth = 14; c.beginPath(); c.arc(2316, 920, 30, -1.4, 1.4); c.stroke();
    done(c, r, W, H, P, { vig: .55 }); },

  // rafah_gate: desert border crossing. High concrete wall y 520-1150 across with closed metal gate x 1060-1500; two watch towers (x 620, 1980); sandy lorry parking floor y 1250. No flags.
  rafah_gate: (c, r, W, H, P) => { const fy = 1250, wy = 560, wb = 1150;
    vg(c, 0, 0, W, wb, [[0, '#7a9ec0'], [.6, '#d8d4c0'], [1, '#f0dcb0']]); gl(c, 2000, 160, 600, '255,250,230', .5);
    c.fillStyle = '#c8a878'; c.beginPath(); c.moveTo(0, 820); for (let x = 0; x <= W; x += 40) c.lineTo(x, 790 - Math.sin(x / 300) * 30); c.lineTo(W, wb); c.lineTo(0, wb); c.fill();
    // wall panels
    for (let x = 0; x < W; x += 160) { const col = P2.jitter('#bab2a2', r, 8); ENV.box(c, r, x, wy, 156, wb - wy, col, { density: 30, top: .08, bot: -.2, edge: false }); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x + 152, wy, 6, wb - wy); c.fillStyle = 'rgba(80,60,40,.14)'; c.fillRect(x, wb - 120, 156, 120); }
    c.fillStyle = '#d0c8b8'; c.fillRect(0, wy - 16, W, 20);
    // razor wire on top
    c.strokeStyle = 'rgba(60,60,60,.85)'; c.lineWidth = 2; for (let x = 0; x < W; x += 36) { c.beginPath(); c.ellipse(x, wy - 34, 22, 20, 0, 0, 7); c.stroke(); }
    // gate
    c.fillStyle = '#5a5a5c'; c.fillRect(1020, wy - 80, 520, wb - wy + 80); c.fillStyle = '#3a3c40'; c.fillRect(1060, wy, 440, wb - wy); for (let x = 1060; x < 1500; x += 40) { c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(x, wy, 6, wb - wy); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x + 34, wy, 6, wb - wy); } c.fillStyle = '#2a2a2e'; c.fillRect(1276, wy, 8, wb - wy); for (const y of [wy + 140, wy + 420]) c.fillRect(1060, y, 440, 14); c.fillStyle = '#8a7a2a'; c.fillRect(1060, wb - 30, 440, 12); c.fillStyle = 'rgba(30,20,10,.3)'; c.fillRect(1060, wb - 18, 440, 18);
    // towers
    for (const x of [620, 1980]) { c.fillStyle = '#8a8478'; c.fillRect(x - 60, 260, 120, wb - 260); c.fillStyle = '#6a6458'; c.fillRect(x - 100, 180, 200, 120); c.fillStyle = '#1a2028'; c.fillRect(x - 84, 200, 168, 50); c.fillStyle = 'rgba(160,200,230,.25)'; c.fillRect(x - 84, 200, 60, 50); c.fillStyle = '#5a5448'; c.fillRect(x - 110, 160, 220, 24); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(x + 30, 260, 30, wb - 260); c.fillStyle = '#3a3a3a'; c.fillRect(x - 4, 110, 8, 50); c.fillStyle = '#d8d4cc'; c.beginPath(); c.arc(x + 70, 160, 14, 0, 7); c.fill(); }
    // floodlight poles
    for (const x of [260, 2300]) { c.fillStyle = '#3a3a3a'; c.fillRect(x - 5, 320, 10, wb - 320); c.fillRect(x - 40, 310, 80, 20); }
    // ground + lorry bays
    sandFloor(c, r, wb, '#d8c098', '#a8865e', { peb: 600 });
    c.strokeStyle = 'rgba(250,245,230,.5)'; c.lineWidth = 6; for (let x = -200; x < W + 200; x += 360) { c.beginPath(); c.moveTo(1280 + (x - 1280) * .7, 1200); c.lineTo(1280 + (x - 1280) * 1.3, H); c.stroke(); }
    for (let i = 0; i < 20; i++) { c.fillStyle = 'rgba(80,60,40,.25)'; c.beginPath(); c.ellipse(r() * W, r.range(1200, H), r.range(60, 160), r.range(4, 8), 0, 0, 7); c.fill(); }
    for (const x of [140, 960, 1600, 2420]) { c.fillStyle = '#c8c0b0'; c.fillRect(x - 70, fy - 70, 140, 70); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(x - 70, fy - 14, 140, 14); for (let s = 0; s < 3; s++) { c.fillStyle = '#c83a2a'; c.fillRect(x - 70 + s * 50, fy - 70, 22, 14); } }
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(120,150,200,.2)'], [1, 'rgba(255,180,110,.3)']]); c.restore();
    dust(c, r, 220, 0, W, 700, H, '255,240,210');
    done(c, r, W, H, P, { vig: .35 }); },

  // hospital_night: big white hospital block x 300-2000 (y 180-1180) with lit windows; small chapel with small cross on the right x 2120-2480; courtyard floor y 1250 with lamp posts. Centre x 700-1900 clear on the floor.
  hospital_night: (c, r, W, H, P) => { const fy = 1250;
    vg(c, 0, 0, W, fy, [[0, '#060a18'], [.7, '#16203a'], [1, '#26304a']]); for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(255,255,255,${r.range(.1, .4)})`; c.fillRect(r() * W, r() * 500, 2, 2); }
    row(c, r, -40, W + 40, 1100, 120, 260, 100, 180, ['#20263a', '#1c2236'], { lit: .25, fl: 60, shut: 0, dark: 'rgba(10,12,24,.9)' });
    // hospital block
    const hx = 300, hw = 1700, ht = 200, hb = 1180; ENV.box(c, r, hx, ht, hw, hb - ht, '#c8ccd4', { density: 60, top: .08, bot: -.25, edge: false });
    c.save(); c.globalCompositeOperation = 'multiply'; vg(c, hx, ht, hw, hb - ht, [[0, 'rgba(120,130,170,1)'], [1, 'rgba(170,175,200,1)']]); c.restore();
    for (let y = ht + 40; y < hb - 180; y += 96) { c.fillStyle = 'rgba(0,0,0,.15)'; c.fillRect(hx, y + 76, hw, 6); for (let x = hx + 40; x < hx + hw - 60; x += 82) { const lit = r() < .6; if (lit) { gl(c, x + 25, y + 30, 70, '255,240,200', .25); c.fillStyle = r() < .7 ? `rgba(255,244,214,${r.range(.75, 1)})` : `rgba(200,230,255,${r.range(.7, .95)})`; } else c.fillStyle = '#1a2236'; c.fillRect(x, y, 50, 58); } }
    c.fillStyle = '#d8dce4'; c.fillRect(hx - 20, ht - 30, hw + 40, 34); c.fillStyle = '#9aa0b0'; c.fillRect(hx + 200, ht - 110, 260, 80); c.fillRect(hx + 1300, ht - 80, 140, 50);
    // entrance canopy
    c.fillStyle = '#e8ecf0'; c.fillRect(1020, hb - 200, 520, 30); c.fillStyle = '#3a4050'; c.fillRect(1060, hb - 170, 440, 170); gl(c, 1280, hb - 90, 400, '255,240,210', .5); c.fillStyle = 'rgba(255,244,220,.85)'; c.fillRect(1100, hb - 160, 360, 150); c.fillStyle = '#3a4050'; c.fillRect(1276, hb - 160, 8, 150); for (const x of [1050, 1500]) { c.fillStyle = '#d8dce4'; c.fillRect(x, hb - 170, 14, 170); }
    c.fillStyle = '#e8ecf0'; c.fillRect(1080, hb - 250, 400, 40); c.fillStyle = 'rgba(0,0,0,.15)'; c.fillRect(1080, hb - 214, 400, 4);
    // chapel
    ENV.box(c, r, 2120, 900, 340, 280, '#d4c8b0', { density: 40, top: .08, bot: -.25, edge: false }); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(130,140,180,1)'; c.fillRect(2120, 780, 340, 400); c.restore();
    c.fillStyle = '#8a8070'; poly(c, [[2100, 900], [2480, 900], [2290, 790]]); c.fill(); c.fillStyle = '#b8ac94'; c.fillRect(2260, 700, 60, 100); c.fillStyle = '#3a3a3a'; c.fillRect(2286, 640, 8, 60); c.fillRect(2272, 656, 36, 8);
    c.fillStyle = '#2a2a3a'; archPath(c, 2250, 1040, 80, 140); c.fill(); for (const x of [2160, 2400]) { c.fillStyle = 'rgba(255,220,150,.75)'; archPath(c, x, 960, 40, 80); c.fill(); gl(c, x + 20, 1000, 70, '255,210,140', .3); }
    // courtyard
    c.fillStyle = '#4a4e5a'; c.fillRect(0, hb, W, fy - hb); vg(c, 0, fy, W, H - fy, [[0, '#3a3e4a'], [1, '#1a1c24']]); tex(c, r, 0, fy, W, H - fy, '#3a3e4a', 2000, { al: .12 }); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 2; for (let y = fy + 30, k = 0; y < H; k++, y += 30 + k * 10) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    for (const x of [200, 2050]) palm(c, r, x, fy - 20, 520, x < 1000 ? 30 : -30, '255,220,170');
    for (const x of [620, 1940]) lampPost(c, x, fy, 380, '255,220,160', 1);
    c.save(); c.translate(1280, fy + 60); c.scale(1, .2); gl(c, 0, 0, 900, '255,236,200', .3); c.restore();
    done(c, r, W, H, P, { vig: .5 }); },
});
})();
