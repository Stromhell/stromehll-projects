// Undersea cable A-set plates (the sea). Paint:
//   node shared/p2/paint.js undersea-cable/production/plates_a.js undersea-cable/production/plates underwater
// 2560x1440. Helper header copied from jack-doherty/production/plates_a.js.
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
const done = (c, r, W, H, P, o = {}) => { ENV.impasto(c, r, W, H, { n: o.n ?? 70000, edge: 22 }); P.finish(c, r, W, H, { oil: 0, canvas: 5, grain: 7, vig: o.vig ?? .42 }); };
const txt = (c, s, x, y, size, col, o = {}) => { c.save(); c.font = `${o.w || 800} ${size}px ${o.f || 'Arial, Helvetica, sans-serif'}`; c.textAlign = o.al || 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); c.restore(); };
const drizzle = (c, r, W, H, n, a = .18) => { c.save(); c.lineCap = 'round'; for (let i = 0; i < n; i++) { const x = r() * W, y = r() * H, L = r.range(18, 60); c.strokeStyle = `rgba(225,230,240,${a * r.range(.4, 1)})`; c.lineWidth = r.range(1, 2.4); c.beginPath(); c.moveTo(x, y); c.lineTo(x - L * .18, y + L); c.stroke(); } c.restore(); };
const tex = (c, r, x, y, w, h, col, n = 3000, o = {}) => P2.fillStrokes(c, r, [x, y, w, h], o.inside || (() => true), { n, len: o.len || [30, 110], w: o.w || [4, 10], ang: o.ang ?? 0, angJ: o.angJ ?? .06, al: o.al ?? .16, colFn: () => P2.shade(P2.jitter(col, r, o.j ?? 12), r.range(-.12, .1)) });
// ---- sea helpers ----
const clouds = (c, r, x, y, w, h, n, dark, lite, blur = 18) => { c.save(); c.filter = `blur(${blur}px)`; for (let i = 0; i < n; i++) { const cx = x + r() * w, cy = y + r() * h, rx = r.range(80, 260), ry = rx * r.range(.35, .6); c.fillStyle = dark; c.beginPath(); c.ellipse(cx, cy + ry * .3, rx, ry, 0, 0, 7); c.fill(); c.fillStyle = lite; c.beginPath(); c.ellipse(cx - rx * .15, cy - ry * .25, rx * .7, ry * .6, 0, 0, 7); c.fill(); } c.restore(); };
const cumulus = (c, r, cx, cy, s, top, bot) => { c.save(); c.filter = 'blur(14px)'; for (let i = 0; i < 60; i++) { const a = r() * Math.PI, d = Math.sqrt(r()) * s, x = cx + Math.cos(a) * d * 1.9, y = cy - Math.sin(a) * d * .8, rad = r.range(.2, .45) * s * (1.1 - d / s * .4); const g = c.createRadialGradient(x - rad * .2, y - rad * .4, 0, x, y, rad); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.beginPath(); c.arc(x, y, rad, 0, 7); c.fill(); } c.fillStyle = bot; c.beginPath(); c.ellipse(cx, cy + s * .12, s * 1.7, s * .18, 0, 0, 7); c.fill(); c.restore(); };
const rock = (c, r, x, base, w, h, col, lit = '255,255,255', la = .18) => { const pts = []; const n = 14; for (let i = 0; i <= n; i++) { const t = i / n, a = Math.PI * t; pts.push([x - Math.cos(a) * w / 2 * r.range(.85, 1.08), base - Math.sin(a) * h * r.range(.75, 1.05)]); } pts.push([x + w / 2, base + 8], [x - w / 2, base + 8]);
  const g = c.createLinearGradient(0, base - h, 0, base); g.addColorStop(0, P2.rgb(P2.shade(col, .25))); g.addColorStop(1, P2.rgb(P2.shade(col, -.45))); c.fillStyle = g; poly(c, pts); c.fill(); c.save(); poly(c, pts); c.clip();
  for (let i = 0; i < w * h / 600; i++) { c.fillStyle = r() < .5 ? `rgba(${lit},${r.range(.03, la)})` : `rgba(0,0,0,${r.range(.05, .2)})`; c.beginPath(); c.ellipse(x + r.range(-.5, .5) * w, base - r() * h, r.range(4, 22), r.range(3, 10), r.range(-.5, .5), 0, 7); c.fill(); }
  gl(c, x - w * .2, base - h * .85, w * .5, lit, la * .8); c.restore(); };
const kelp = (c, r, x, base, h, col, w = 10, sway = 60) => { c.lineCap = 'round'; const ph = r() * 7; for (let s = 0; s < 2; s++) { c.strokeStyle = s ? 'rgba(160,220,140,.18)' : col; c.lineWidth = s ? w * .3 : w; c.beginPath(); for (let i = 0; i <= 40; i++) { const t = i / 40, px = x + Math.sin(t * 5 + ph) * sway * t + (s ? -w * .2 : 0), py = base - h * t; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); }
  for (let i = 4; i < 40; i += 3) { const t = i / 40, px = x + Math.sin(t * 5 + ph) * sway * t, py = base - h * t, sd = i % 2 ? 1 : -1; c.fillStyle = col; c.beginPath(); c.ellipse(px + sd * w * 2.2, py - w, w * 2.6 * (1 - t * .5), w * .8, sd * -.6, 0, 7); c.fill(); } };
const fan = (c, r, x, base, h, col, d = 6) => { const br = (x0, y0, a, L, w, k) => { if (!k) return; const x1 = x0 + Math.cos(a) * L, y1 = y0 + Math.sin(a) * L; c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); br(x1, y1, a - r.range(.15, .45), L * .78, w * .72, k - 1); br(x1, y1, a + r.range(.15, .45), L * .78, w * .72, k - 1); }; c.lineCap = 'round'; br(x, base, -Math.PI / 2 + r.range(-.15, .15), h * .3, 7, d); };
const sandFloor = (c, r, y0, W, H, top, bot, amp, o = {}) => { const yAt = x => y0 + Math.sin(x / 520 + 1.3) * amp + Math.sin(x / 190) * amp * .25; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, yAt(x)); c.lineTo(W, H); c.closePath(); c.save(); c.clip();
  vg(c, 0, y0 - amp * 1.5, W, H - y0 + amp * 1.5, [[0, top], [1, bot]]); tex(c, r, 0, y0 - amp, W, H - y0 + amp, o.tex || top, 2600, { al: .14, len: [20, 70], w: [3, 7] });
  for (let i = 0; i < (o.rip ?? 160); i++) { const yy = y0 + r() * (H - y0), x = r() * W, s = (yy - y0) / (H - y0) + .3, L = r.range(80, 260) * s; c.strokeStyle = `rgba(${o.ripLite || '255,240,200'},${r.range(.05, .16)})`; c.lineWidth = 3 * s; c.beginPath(); c.moveTo(x, yy); c.quadraticCurveTo(x + L / 2, yy - 10 * s, x + L, yy); c.stroke(); c.strokeStyle = 'rgba(0,0,0,.12)'; c.beginPath(); c.moveTo(x, yy + 5 * s); c.quadraticCurveTo(x + L / 2, yy - 5 * s, x + L, yy + 5 * s); c.stroke(); }
  for (let i = 0; i < (o.peb ?? 220); i++) { const yy = y0 + r() * (H - y0) + 10, s = (yy - y0) / (H - y0) + .3, x = r() * W, rx = r.range(3, 14) * s; c.fillStyle = `rgba(0,0,0,.25)`; c.beginPath(); c.ellipse(x + 2, yy + 3, rx, rx * .5, 0, 0, 7); c.fill(); c.fillStyle = P2.rgb(P2.jitter(o.peb_col || '#8a8070', r, 30)); c.beginPath(); c.ellipse(x, yy, rx, rx * .6, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.ellipse(x - rx * .3, yy - rx * .2, rx * .4, rx * .2, 0, 0, 7); c.fill(); }
  c.restore(); return yAt; };
const motes = (c, r, n, W, H, col, a, sz = [1, 4], y0 = 0) => { for (let i = 0; i < n; i++) { const s = r.range(...sz); c.fillStyle = `rgba(${col},${r.range(a * .3, a)})`; c.beginPath(); c.arc(r() * W, y0 + r() * (H - y0), s, 0, 7); c.fill(); } };
const rays = (c, r, n, W, H, col, a, tilt = .25) => { c.save(); c.globalCompositeOperation = 'screen'; c.filter = 'blur(14px)'; for (let i = 0; i < n; i++) { const x = r.range(-200, W + 200), w0 = r.range(30, 140), w1 = w0 * r.range(2, 4), L = r.range(H * .6, H * 1.05), dx = L * tilt; const g = c.createLinearGradient(0, 0, 0, L); g.addColorStop(0, `rgba(${col},${a * r.range(.5, 1)})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; poly(c, [[x - w0 / 2, -10], [x + w0 / 2, -10], [x + dx + w1 / 2, L], [x + dx - w1 / 2, L]]); c.fill(); } c.restore(); };
const caustics = (c, r, x, y, w, h, n, col, a) => { c.save(); c.globalCompositeOperation = 'screen'; c.lineCap = 'round'; for (let i = 0; i < n; i++) { const px = x + r() * w, py = y + r() * h, L = r.range(20, 70); c.strokeStyle = `rgba(${col},${r.range(a * .3, a)})`; c.lineWidth = r.range(1.5, 4); c.beginPath(); c.moveTo(px, py); c.bezierCurveTo(px + L * .3, py - L * .3, px + L * .7, py + L * .3, px + L, py + r.range(-10, 10)); c.stroke(); } c.restore(); };
// open-water surface from horizon hz to bottom: perspective wave strokes
const seaSurface = (c, r, hz, W, H, deep, near, crest, n = 9000, o = {}) => { vg(c, 0, hz, W, H - hz, [[0, deep], [1, near]]);
  for (let i = 0; i < n; i++) { const t = Math.pow(r(), 1.7), y = hz + 2 + t * (H - hz), s = .15 + t * 1.6, x = r.range(-50, W + 50), L = r.range(20, 70) * s, th = r.range(2, 6) * s; const dark = r() < .55;
    c.fillStyle = dark ? `rgba(${o.trough || '0,10,20'},${r.range(.12, .3)})` : `rgba(${crest},${r.range(.06, .22)})`; c.beginPath(); c.ellipse(x, y, L, th, r.range(-.04, .04), 0, 7); c.fill(); } };
const foam = (c, r, x, y, w, s, a = .7) => { for (let i = 0; i < 40 * s; i++) { c.fillStyle = `rgba(240,248,250,${r.range(.15, a)})`; c.beginPath(); c.ellipse(x + r.range(-w / 2, w / 2), y + r.gauss() * 6 * s, r.range(3, 16) * s, r.range(1, 4) * s, 0, 0, 7); c.fill(); } };

window.PLATES = Object.assign(window.PLATES || {}, {
  // underwater: shallow sunlit British sea from just below the surface. Surface band y 0-170. Sand floor y ~1250 (gently undulating ±20). Cable line clear along y ~1220 full width. Rocks + kelp at sides x<520 and x>2080; middle x 600-1960 clear water.
  underwater: (c, r, W, H, P) => { const fy = 1250;
    vg(c, 0, 0, W, H, [[0, '#7fe0d8'], [.12, '#3ec2c4'], [.45, '#1a8c9c'], [.8, '#0f5f72'], [1, '#0a4a5a']]);
    // surface band from below
    c.save(); c.filter = 'blur(3px)'; for (let i = 0; i < 900; i++) { const x = r() * W, y = r() * 160, s = 1 - y / 200; c.fillStyle = r() < .5 ? `rgba(230,255,250,${r.range(.15, .5) * s})` : `rgba(20,110,120,${r.range(.1, .3)})`; c.beginPath(); c.ellipse(x, y, r.range(30, 120), r.range(6, 18) * s, r.range(-.2, .2), 0, 7); c.fill(); } c.restore();
    caustics(c, r, 0, 0, W, 180, 900, '240,255,250', .55); gl(c, 1500, -60, 900, '255,255,230', .55);
    rays(c, r, 22, W, H, '220,255,240', .22, .22);
    // distant rock reef silhouettes
    c.save(); c.filter = 'blur(10px)'; c.fillStyle = 'rgba(14,90,100,.6)'; for (const [x, w, h] of [[150, 700, 520], [500, 500, 300], [2300, 800, 600], [1950, 420, 260]]) { c.beginPath(); c.ellipse(x, fy, w / 2, h, 0, Math.PI, 0); c.fill(); } c.restore();
    for (let i = 0; i < 14; i++) kelp(c, r, r.pick([r.range(20, 480), r.range(2100, 2540)]), fy + 20, r.range(400, 820), 'rgba(20,80,60,.55)', 8, 50);
    const yAt = sandFloor(c, r, fy, W, H, '#d8c890', '#8a7c50', 18, { tex: '#c8b880', peb_col: '#9a9080' });
    caustics(c, r, 0, fy - 20, W, H - fy + 20, 1400, '255,255,220', .3);
    // near rocks + kelp at sides
    for (const [x, w, h, col] of [[120, 420, 300, '#4a5a50'], [380, 260, 170, '#5a6458'], [2440, 460, 360, '#4a5650'], [2160, 240, 140, '#5c665a'], [70, 200, 120, '#3a4840']]) { shadow(c, x, yAt(x) + 10, w * .6, 22, .4); rock(c, r, x, yAt(x) + 14, w, h, col, '200,255,240', .2); }
    for (let i = 0; i < 9; i++) kelp(c, r, r.pick([r.range(0, 420), r.range(2180, 2560)]), yAt(300) + 30, r.range(500, 1000), r.pick(['#2a5a2a', '#3a6a28', '#24502a']), 12, 70);
    for (let i = 0; i < 30; i++) { const x = r.pick([r.range(0, 560), r.range(2000, 2560)]); c.fillStyle = P2.rgb(P2.jitter('#6a8a3a', r, 30)); c.beginPath(); c.ellipse(x, yAt(x) + 6, r.range(10, 30), r.range(4, 10), 0, 0, 7); c.fill(); }
    motes(c, r, 700, W, H, '230,255,250', .4, [1, 3]); for (let i = 0; i < 40; i++) { const x = r.pick([r.range(100, 500), r.range(2100, 2450)]), y = r.range(300, 1100); c.strokeStyle = 'rgba(230,255,255,.5)'; c.lineWidth = 1.5; c.beginPath(); c.arc(x, y, r.range(3, 9), 0, 7); c.stroke(); }
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(255,255,220,.3)'], [1, 'rgba(0,40,80,.35)']]); c.restore();
    done(c, r, W, H, P, { vig: .4 }); },

  // seabed: deep seabed ~50 m, dark teal/navy. Seabed line y ~1200 (undulates 1180-1240). Cable at y ~1200 and a standing frogman in clear centre x 700-1860. Rocks + sea fans at x<620 and x>1940.
  seabed: (c, r, W, H, P) => { const fy = 1205;
    vg(c, 0, 0, W, H, [[0, '#1c5a6a'], [.3, '#103e52'], [.7, '#0a2a3e'], [1, '#061a28']]);
    gl(c, 1300, -100, 1100, '120,200,210', .3); rays(c, r, 14, W, H * .9, '140,210,220', .12, .15);
    c.save(); c.filter = 'blur(16px)'; c.fillStyle = 'rgba(8,34,48,.7)'; for (const [x, w, h] of [[200, 900, 380], [2350, 1000, 460], [1300, 1600, 120]]) { c.beginPath(); c.ellipse(x, fy, w / 2, h, 0, Math.PI, 0); c.fill(); } c.restore();
    for (let i = 0; i < 10; i++) fan(c, r, r.pick([r.range(60, 560), r.range(2000, 2500)]), fy - r.range(20, 60), r.range(160, 260), 'rgba(40,80,100,.5)', 6);
    const yAt = sandFloor(c, r, fy, W, H, '#3a5a5c', '#142a30', 22, { tex: '#3e5c5a', ripLite: '150,210,210', peb_col: '#3a4a4a', rip: 200 });
    gl(c, 1280, fy + 40, 900, '120,200,200', .12);
    for (const [x, w, h, col] of [[160, 460, 320, '#2a3a40'], [480, 280, 160, '#34444a'], [2420, 520, 380, '#2a383e'], [2100, 300, 170, '#33424a'], [1050, 120, 50, '#30404a'], [1620, 90, 40, '#30404a']]) { shadow(c, x, yAt(x) + 10, w * .6, 20, .5); rock(c, r, x, yAt(x) + 14, w, h, col, '130,200,210', .14); }
    for (const [x, h, col] of [[300, 360, '#c86a4a'], [540, 260, '#d8a040'], [90, 220, '#b84a6a'], [2260, 340, '#c85a5a'], [2500, 280, '#d89048'], [1990, 200, '#9a5aa0']]) { fan(c, r, x, yAt(x) - 30, h * .8, col, 9); gl(c, x, yAt(x) - h * .4, h * .6, '255,170,140', .06); }
    for (let i = 0; i < 26; i++) { const x = r.pick([r.range(0, 640), r.range(1920, 2560)]); c.fillStyle = r.pick(['#e8c8a0', '#c86a8a', '#f0a060']); c.beginPath(); c.arc(x, yAt(x) + r.range(4, 60), r.range(5, 11), 0, 7); c.fill(); }
    motes(c, r, 1600, W, H, '190,230,230', .35, [1, 3]);
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(120,220,220,.25)'], [1, 'rgba(0,10,40,.4)']]); c.restore();
    done(c, r, W, H, P, { vig: .5 }); },

  // deep: abyss, near-black blue, marine snow, soft glow top centre. Silt floor y ~1250 sloping (1210 at left to 1290 at right). Whole width clear for cable/creatures.
  deep: (c, r, W, H, P) => {
    vg(c, 0, 0, W, H, [[0, '#0a1a30'], [.4, '#050e1e'], [1, '#02060e']]); gl(c, 1280, -80, 1000, '70,120,170', .35); gl(c, 1280, -40, 400, '120,170,210', .25);
    c.save(); c.filter = 'blur(40px)'; for (let i = 0; i < 12; i++) { c.fillStyle = `rgba(20,40,70,${r.range(.1, .25)})`; c.beginPath(); c.ellipse(r() * W, r.range(200, 1100), r.range(200, 600), r.range(60, 160), 0, 0, 7); c.fill(); } c.restore();
    const yF = x => 1210 + x / W * 80 + Math.sin(x / 300) * 8; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, yF(x)); c.lineTo(W, H); c.closePath(); c.save(); c.clip();
    vg(c, 0, 1200, W, 240, [[0, '#1a2430'], [1, '#05080e']]); tex(c, r, 0, 1200, W, 240, '#1e2a36', 1800, { al: .12, len: [20, 60] });
    for (let i = 0; i < 160; i++) { const x = r() * W, y = r.range(1220, H); c.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '80,110,140'},${r.range(.08, .2)})`; c.beginPath(); c.ellipse(x, y, r.range(10, 50), r.range(3, 8), 0, 0, 7); c.fill(); }
    gl(c, 1280, 1230, 700, '60,110,150', .14); c.restore();
    c.strokeStyle = 'rgba(90,130,170,.25)'; c.lineWidth = 2; c.beginPath(); for (let x = 0; x <= W; x += 20) x ? c.lineTo(x, yF(x)) : c.moveTo(x, yF(x)); c.stroke();
    for (const [x, w, h] of [[220, 260, 90], [2380, 320, 110], [1900, 120, 40]]) rock(c, r, x, yF(x) + 10, w, h, '#0a1018', '60,100,140', .05);
    motes(c, r, 2600, W, H, '200,220,240', .45, [.8, 2.6]); motes(c, r, 120, W, H, '220,235,255', .7, [2.5, 4.5]);
    c.save(); c.filter = 'blur(3px)'; motes(c, r, 60, W, H, '200,220,250', .5, [5, 9]); c.restore();
    done(c, r, W, H, P, { vig: .6, n: 40000 }); },

  // ocean_day: open sea at water level, bright day. Horizon y 620. Islands at left x 120-700 and right x 2000-2400 on the horizon. Ship/eruption area clear x 800-1900 y 300-900. Sun glitter centred x ~1500.
  ocean_day: (c, r, W, H, P) => { const hz = 620;
    vg(c, 0, 0, W, hz, [[0, '#3a82c8'], [.6, '#7ab6e4'], [1, '#d4eaf4']]); gl(c, 1700, 120, 700, '255,250,220', .4);
    for (const [x, y, s] of [[280, 300, 210], [900, 220, 150], [1380, 470, 90], [2120, 330, 240], [2480, 500, 90], [620, 530, 80], [1820, 545, 70]]) cumulus(c, r, x, y, s, 'rgba(255,255,255,.95)', 'rgba(170,190,215,.85)');
    clouds(c, r, 0, hz - 80, W, 60, 20, 'rgba(210,225,235,.4)', 'rgba(240,248,252,.3)', 20);
    const isl = [[c => { c.moveTo(120, hz); c.bezierCurveTo(240, hz - 90, 420, hz - 70, 520, hz - 30); c.bezierCurveTo(580, hz - 50, 660, hz - 20, 700, hz); }, '#5a7a8a'], [c => { c.moveTo(2000, hz); c.bezierCurveTo(2120, hz - 60, 2260, hz - 110, 2400, hz); }, '#6a8898']];
    for (const [d, col] of isl) { c.beginPath(); d(c); c.closePath(); c.fillStyle = col; c.fill(); c.save(); c.clip(); for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(${r.pick(['70,110,80', '120,140,120', '50,80,90'])},.35)`; c.beginPath(); c.ellipse(r.range(100, 2420), r.range(hz - 110, hz), r.range(8, 30), r.range(3, 8), 0, 0, 7); c.fill(); } vg(c, 0, hz - 110, W, 110, [[0, 'rgba(255,240,210,.18)'], [1, 'rgba(200,225,240,.3)']]); c.restore(); }
    c.fillStyle = 'rgba(200,225,240,.35)'; c.fillRect(0, hz - 30, W, 30);
    seaSurface(c, r, hz, W, H, '#1e5a86', '#0e3a5c', '200,235,250', 11000, { trough: '5,25,45' });
    c.save(); c.filter = 'blur(10px)'; for (let i = 0; i < 40; i++) { const t = Math.pow(r(), 1.3), y = hz + 10 + t * (H - hz); c.fillStyle = r() < .5 ? `rgba(5,30,55,${r.range(.15, .3)})` : `rgba(120,180,210,${r.range(.08, .16)})`; c.beginPath(); c.ellipse(r() * W, y, r.range(400, 1200), 8 + t * 40, 0, 0, 7); c.fill(); } c.restore();
    c.save(); c.globalCompositeOperation = 'screen'; for (let i = 0; i < 2200; i++) { const t = Math.pow(r(), 1.5), y = hz + 3 + t * (H - hz), spread = 80 + t * 700, x = 1500 + r.gauss() * spread * .5; c.fillStyle = `rgba(255,250,220,${r.range(.2, .8) * (1 - t * .5)})`; c.fillRect(x, y, r.range(4, 22) * (t + .2), 2 + t * 3); } c.restore(); gl(c, 1500, hz + 30, 500, '255,250,230', .3);
    for (let i = 0; i < 26; i++) { const t = r.range(.15, 1), y = hz + t * (H - hz); foam(c, r, r() * W, y, r.range(60, 260) * t, t * 1.2, .6); }
    for (let i = 0; i < 5; i++) { c.fillStyle = 'rgba(255,255,255,.8)'; const x = r.range(300, 2300), y = r.range(150, 450), s = r.range(4, 8); c.lineWidth = 2; c.strokeStyle = 'rgba(70,80,90,.7)'; c.beginPath(); c.moveTo(x - s, y); c.quadraticCurveTo(x - s / 2, y - s / 2, x, y); c.quadraticCurveTo(x + s / 2, y - s / 2, x + s, y); c.stroke(); }
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(255,240,200,.2)'], [1, 'rgba(0,40,80,.3)']]); c.restore();
    done(c, r, W, H, P, { vig: .3 }); },

  // ocean_night: Baltic sea at night in light snow. Horizon y 640 with faint city lights x 1700-2500. Moon behind cloud at (620,220). Tanker area clear x 600-1800 y 380-900. Choppy dark water below.
  ocean_night: (c, r, W, H, P) => { const hz = 640;
    vg(c, 0, 0, W, hz, [[0, '#06090f'], [.5, '#121a26'], [1, '#2a3240']]);
    gl(c, 620, 220, 700, '170,190,220', .3); c.fillStyle = '#dfe6f0'; c.beginPath(); c.arc(620, 220, 46, 0, 7); c.fill(); gl(c, 620, 220, 160, '230,240,255', .5);
    clouds(c, r, -200, 40, W + 400, 520, 46, 'rgba(26,32,44,.75)', 'rgba(60,70,90,.35)', 22); c.save(); c.globalAlpha = .75; c.fillStyle = '#dfe6f0'; c.beginPath(); c.arc(620, 220, 46, 0, 7); c.fill(); c.restore(); gl(c, 620, 220, 380, '180,200,230', .35); c.save(); c.filter = 'blur(10px)'; c.fillStyle = 'rgba(30,36,48,.55)'; c.beginPath(); c.ellipse(660, 250, 220, 30, -.1, 0, 7); c.fill(); c.restore();
    c.save(); c.globalCompositeOperation = 'screen'; clouds(c, r, 300, 140, 700, 200, 10, 'rgba(0,0,0,0)', 'rgba(150,165,195,.25)', 18); c.restore();
    c.fillStyle = '#121620'; c.fillRect(1650, hz - 14, 900, 14); for (let i = 0; i < 160; i++) { const x = r.range(1680, 2540), y = hz - r.range(2, 16); const col = r.pick(['255,200,130', '255,220,170', '200,220,255']); c.fillStyle = `rgba(${col},${r.range(.4, .9)})`; c.fillRect(x, y, 3, 2); if (r() < .15) gl(c, x, y, 20, col, .3); }
    gl(c, 2100, hz - 10, 500, '255,180,120', .1); for (const x of [1820, 2380]) { c.fillStyle = '#ff3a2a'; c.fillRect(x, hz - 40, 4, 4); gl(c, x, hz - 38, 20, '255,60,40', .6); }
    seaSurface(c, r, hz, W, H, '#0e141e', '#04070c', '120,140,170', 12000, { trough: '0,0,0' });
    c.save(); c.globalCompositeOperation = 'screen'; for (let i = 0; i < 700; i++) { const t = Math.pow(r(), 1.4), y = hz + 3 + t * (H - hz), x = 620 + r.gauss() * (60 + t * 300); c.fillStyle = `rgba(200,215,240,${r.range(.1, .45) * (1 - t * .6)})`; c.fillRect(x, y, r.range(4, 18) * (t + .3), 2 + t * 2); } c.restore();
    for (let i = 0; i < 18; i++) { const t = r.range(.2, 1); foam(c, r, r() * W, hz + t * (H - hz), r.range(40, 200) * t, t, .25); }
    c.save(); c.filter = 'blur(1px)'; motes(c, r, 1400, W, H, '235,240,250', .7, [1, 3]); c.restore(); c.save(); c.filter = 'blur(3px)'; motes(c, r, 90, W, H, '235,240,250', .6, [4, 8]); c.restore();
    done(c, r, W, H, P, { vig: .55 }); },

  // storm: gale at sea at night. Horizon tilted (y ~560 at left to ~660 at right). Ship clear area x 800-1800, y 700-1000 (sits in a trough). Lightning glow far right top. Rain streaks over all.
  storm: (c, r, W, H, P) => {
    vg(c, 0, 0, W, H, [[0, '#0a0e10'], [.4, '#1a2224'], [1, '#0a1210']]);
    gl(c, 2150, 280, 900, '200,210,255', .28); gl(c, 2150, 300, 260, '230,235,255', .35);
    c.strokeStyle = 'rgba(230,235,255,.55)'; c.lineWidth = 3; c.beginPath(); let lx = 2200, ly = 120; c.moveTo(lx, ly); while (ly < 560) { lx += r.range(-40, 30); ly += r.range(30, 70); c.lineTo(lx, ly); } c.stroke();
    clouds(c, r, -200, -60, W + 400, 520, 60, 'rgba(18,22,26,.85)', 'rgba(70,80,86,.35)', 24);
    c.save(); c.translate(1280, 610); c.rotate(.04); c.translate(-1280, -610); c.save(); c.filter = 'blur(20px)'; c.fillStyle = 'rgba(40,52,50,.8)'; c.fillRect(-300, 560, W + 600, 60); c.restore();
    const hzY = 610; vg(c, -200, hzY - 4, W + 400, H, [[0, '#2a3a36'], [.3, '#1a2a28'], [1, '#081210']]); c.fillStyle = 'rgba(160,180,175,.25)'; c.fillRect(-200, hzY - 3, W + 400, 4);
    // wave ridges back to front: irregular peaks, sides tower higher to frame a trough in the middle
    for (let k = 0; k < 8; k++) { const t = k / 7, base = hzY + 30 + Math.pow(t, 1.25) * 860, amp = 20 + t * 220, top = P2.rgb(P2.shade('#4a6a60', -t * .4)), bot = '#08120f';
      const fr = [r.range(.002, .004), r.range(.005, .009), r.range(.012, .02)].map(f => f / (.4 + t)), ph = [r() * 7, r() * 7, r() * 7], side = k >= 5 ? 1 : 0;
      const yw = x => { const n = Math.sin(x * fr[0] + ph[0]) * .55 + Math.sin(x * fr[1] + ph[1]) * .3 + Math.sin(x * fr[2] + ph[2]) * .15, pk = Math.pow(Math.max(0, n * .5 + .5), 2.2); const frame = side ? Math.pow(Math.abs(x - 1300) / 1300, 1.6) * 1.8 + .15 : 1; return base - pk * amp * frame * 2.3; };
      c.beginPath(); c.moveTo(-200, H + 200); for (let x = -200; x <= W + 200; x += 8) c.lineTo(x, yw(x)); c.lineTo(W + 200, H + 200); c.closePath(); const g = c.createLinearGradient(0, base - amp * 2, 0, base + 260); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fill();
      c.save(); c.clip(); for (let i = 0; i < 700 * (t + .3); i++) { const x = r() * W, y = yw(x) + r() * 260; c.fillStyle = `rgba(${r() < .5 ? '140,175,160' : '0,0,0'},${r.range(.04, .16)})`; c.beginPath(); c.ellipse(x, y, r.range(20, 90) * (t + .3), r.range(2, 6), r.range(-.35, .35), 0, 7); c.fill(); }
        c.save(); c.filter = 'blur(7px)'; for (let x = -200; x <= W + 200; x += 5) { const y = yw(x), dy = yw(x + 5) - y; if (y < base - amp * .6 && r() < .55) { c.fillStyle = `rgba(215,232,225,${r.range(.08, .3)})`; c.beginPath(); c.ellipse(x, y + 10 + r() * 30 * (t + .3), r.range(10, 30) * (t + .5), r.range(4, 12) * (t + .5), dy * .05, 0, 7); c.fill(); if (r() < .3) { c.fillStyle = 'rgba(200,220,212,.15)'; c.fillRect(x, y + 20, 4, r.range(20, 90) * (t + .4)); } } } c.restore(); c.restore();
      if (t > .3) { c.save(); c.filter = 'blur(8px)'; for (let x = 0; x < W; x += 26) { const y = yw(x); if (y < base - amp * .9) { c.fillStyle = 'rgba(200,215,210,.22)'; c.beginPath(); c.ellipse(x + 30, y - 30 - r() * 30, r.range(40, 90), r.range(14, 30), -.3, 0, 7); c.fill(); } } c.restore(); } }
    c.restore();
    c.save(); c.globalCompositeOperation = 'screen'; gl(c, 2150, 640, 600, '170,180,220', .12); c.restore();
    c.save(); c.lineCap = 'round'; for (let i = 0; i < 3200; i++) { const x = r() * (W + 400) - 100, y = r() * H, L = r.range(40, 120); c.strokeStyle = `rgba(200,210,215,${r.range(.06, .22)})`; c.lineWidth = r.range(1, 2.2); c.beginPath(); c.moveTo(x, y); c.lineTo(x - L * .35, y + L); c.stroke(); } c.restore();
    c.save(); c.filter = 'blur(2px)'; motes(c, r, 500, W, H, '220,230,230', .35, [1.5, 4], 500); c.restore();
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(120,140,160,.3)'], [1, 'rgba(20,60,50,.35)']]); c.restore();
    done(c, r, W, H, P, { vig: .6 }); },

  // cove_1870: Cornish cove at golden hour, 1870. Beach floor y 1240 (sand from ~1020 down). Sea horizon y 700, surf rolling in from right (x 1100-2000, y 860-1020). Cliffs x 0-560 left, x 2000-2560 right. Stone cable hut far right on sand: base y 1080, x 1770-2010 (door x 1855-1915 y 990-1080). Centre-left x 450-1500 clear for men hauling a cable.
  cove_1870: (c, r, W, H, P) => { const hz = 700, fy = 1240;
    vg(c, 0, 0, W, hz, [[0, '#5a7aa8'], [.45, '#e8b880'], [.8, '#f8c878'], [1, '#ffe0a0']]); gl(c, 1500, hz - 60, 900, '255,210,140', .5); c.fillStyle = '#fff2c8'; c.beginPath(); c.arc(1500, hz - 70, 46, 0, 7); c.fill(); gl(c, 1500, hz - 70, 200, '255,240,200', .7);
    clouds(c, r, 0, 120, W, 380, 26, 'rgba(200,130,110,.35)', 'rgba(255,210,160,.35)', 20);
    seaSurface(c, r, hz, W, 1060, '#3a8a9a', '#1aa0a8', '255,225,170', 5000, { trough: '10,60,70' });
    c.save(); c.globalCompositeOperation = 'screen'; for (let i = 0; i < 900; i++) { const t = r(), y = hz + 3 + t * 300, x = 1500 + r.gauss() * (40 + t * 260); c.fillStyle = `rgba(255,220,150,${r.range(.2, .7) * (1 - t * .6)})`; c.fillRect(x, y, r.range(6, 22), 3); } c.restore();
    vg(c, 0, 880, W, 160, [[0, 'rgba(60,200,200,0)'], [1, 'rgba(80,220,210,.55)']]);
    // surf lines rolling in from the right (diagonal)
    for (let k = 0; k < 6; k++) { const y0 = 820 + k * 38; c.save(); c.globalAlpha = .7 - k * .05; for (let x = 700 + k * 60; x < 2100; x += 6) { const y = y0 + (2100 - x) * .04 + Math.sin(x / 70 + k) * 4; c.fillStyle = `rgba(250,252,245,${r.range(.25, .7)})`; c.beginPath(); c.ellipse(x, y, r.range(4, 12), r.range(2, 4) + k * .4, 0, 0, 7); c.fill(); } c.restore(); }
    // beach
    const yb = x => 1010 + Math.sin(x / 400) * 10 - (x - 1280) * .02; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, yb(x)); c.lineTo(W, H); c.closePath(); c.save(); c.clip();
    vg(c, 0, 990, W, H - 990, [[0, '#c8a868'], [.15, '#e8c888'], [1, '#b08048']]); tex(c, r, 0, 990, W, H - 990, '#dcb878', 2600, { al: .16, len: [20, 70] });
    c.fillStyle = 'rgba(80,140,140,.35)'; for (let x = 0; x <= W; x += 20) c.fillRect(x, yb(x), 20, 26); c.fillStyle = 'rgba(255,250,235,.35)'; for (let x = 0; x <= W; x += 10) c.fillRect(x, yb(x) + r.range(-2, 4), 10, 4);
    for (let i = 0; i < 140; i++) { const y = r.range(1060, H), s = (y - 1000) / 440 + .3, x = r() * W, L = r.range(80, 240) * s; c.strokeStyle = `rgba(255,230,180,${r.range(.08, .2)})`; c.lineWidth = 3 * s; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + L / 2, y - 8 * s, x + L, y); c.stroke(); }
    gl(c, 1500, 1060, 900, '255,200,120', .18); c.restore();
    // cliffs
    const cliff = (pts, col, lite) => { poly(c, pts); const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, P2.rgb(P2.shade(col, .15))); g.addColorStop(1, P2.rgb(P2.shade(col, -.5))); c.fillStyle = g; c.fill(); c.save(); poly(c, pts); c.clip();
      for (let i = 0; i < 2600; i++) { const x = r() * W, y = r() * H; c.fillStyle = r() < .45 ? `rgba(${lite},${r.range(.05, .2)})` : `rgba(20,14,10,${r.range(.08, .28)})`; c.beginPath(); c.ellipse(x, y, r.range(10, 50), r.range(4, 18), r.range(-1.2, -.3), 0, 7); c.fill(); }
      hg(c, 0, 0, W, H, [[0, 'rgba(0,0,0,0)'], [.5, `rgba(${lite},.12)`], [1, 'rgba(0,0,0,0)']]);
      for (let i = 0; i < 40; i++) { const x = r() * W, y = r() * H; c.strokeStyle = 'rgba(20,14,10,.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + r.range(-30, 30), y + r.range(60, 200)); c.stroke(); }
      for (let k = 0; k < 40; k++) { const i0 = r.int(0, pts.length - 2), a = pts[i0], b = pts[i0 + 1], u = r(), cx = a[0] + (b[0] - a[0]) * u, cy = a[1] + (b[1] - a[1]) * u + r.range(10, 140); for (let i = 0; i < 40; i++) { const x = cx + r.gauss() * 40, y = cy + r.gauss() * 18; c.fillStyle = r() < .35 ? `rgba(245,200,40,${r.range(.6, .95)})` : `rgba(${r.pick(['60,90,40', '80,110,50', '40,70,30'])},.85)`; c.beginPath(); c.arc(x, y, r.range(3, 10), 0, 7); c.fill(); } }
      c.restore(); };
    cliff([[0, 120], [180, 90], [360, 200], [470, 380], [520, 560], [600, 760], [640, 960], [560, 1060], [380, 1110], [0, 1140]], '#7a6a5a', '255,200,140');
    cliff([[2560, 60], [2380, 110], [2200, 260], [2120, 420], [2060, 640], [1990, 860], [2010, 1000], [2160, 1080], [2560, 1120]], '#6a5c50', '255,190,130');
    // granite boulders at cliff feet
    for (const [x, w, h] of [[520, 240, 110], [700, 120, 50], [2060, 200, 100], [1960, 110, 45], [180, 300, 140]]) { shadow(c, x, yb(x) + 70, w * .6, 16, .4); rock(c, r, x, Math.max(yb(x) + 60, 1080), w, h, '#7a6c60', '255,200,140', .22); }
    // stone cable hut (generic, no sign)
    const hx = 1770, hb = 1080, hw = 240, hh = 150; shadow(c, hx + hw / 2 + 40, hb, 180, 16, .5);
    c.fillStyle = '#9a8c7c'; c.fillRect(hx, hb - hh, hw, hh); c.save(); c.beginPath(); c.rect(hx, hb - hh, hw, hh); c.clip(); for (let y = hb - hh; y < hb; y += 16) for (let x = hx + (y % 32 ? 0 : 14); x < hx + hw; x += 30) { c.fillStyle = P2.rgb(P2.jitter('#a09080', r, 22)); c.fillRect(x + 1, y + 1, 27, 13); } hg(c, hx, hb - hh, hw, hh, [[0, 'rgba(255,200,130,.25)'], [1, 'rgba(30,20,10,.35)']]); c.restore();
    c.fillStyle = '#4a4a50'; poly(c, [[hx - 14, hb - hh], [hx + hw + 14, hb - hh], [hx + hw / 2, hb - hh - 70]]); c.fill(); c.fillStyle = 'rgba(255,200,140,.2)'; poly(c, [[hx - 14, hb - hh], [hx + hw / 2, hb - hh - 70], [hx + hw / 2, hb - hh]]); c.fill();
    c.fillStyle = '#3a2a1c'; c.fillRect(hx + 85, hb - 90, 60, 90); c.fillStyle = '#c8b898'; c.fillRect(hx + 82, hb - 94, 66, 6); c.fillStyle = '#2a2a30'; c.fillRect(hx + 175, hb - 110, 40, 40); c.fillStyle = 'rgba(255,200,120,.4)'; c.fillRect(hx + 178, hb - 107, 16, 16); c.fillStyle = '#6a6a6a'; c.fillRect(hx + 190, hb - hh - 60, 22, 40);
    // tiny gulls
    for (let i = 0; i < 7; i++) { const x = r.range(700, 1900), y = r.range(250, 560), s = r.range(5, 10); c.strokeStyle = 'rgba(60,50,50,.8)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - s, y); c.quadraticCurveTo(x - s / 2, y - s / 2, x, y); c.quadraticCurveTo(x + s / 2, y - s / 2, x + s, y); c.stroke(); }
    c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(255,200,120,.35)'], [1, 'rgba(120,60,20,.3)']]); c.restore();
    done(c, r, W, H, P, { vig: .42 }); },

  // harbour: grey windy Shetland harbour. Stone quay floor y 1250 (quay top surface y 1180-1440, edge y 1180). Café front at left x 0-560 (door x 300-450 y 420-1250, blank sign board x 40-520 y 300-380). Bollards x 820, 1500, 2200 at y 1250. Moored boats on water y 900-1170, x 700-2500. Hills + stone houses on far shore y 560-760.
  harbour: (c, r, W, H, P) => { const qe = 1180, fy = 1250;
    vg(c, 0, 0, W, 760, [[0, '#6a7480'], [.6, '#9aa2aa'], [1, '#b8bcc0']]); clouds(c, r, -100, 0, W + 200, 520, 50, 'rgba(90,98,108,.6)', 'rgba(190,196,202,.4)', 26);
    for (let i = 0; i < 60; i++) { c.strokeStyle = 'rgba(200,205,210,.08)'; c.lineWidth = 2; const x = r() * W, y = r() * 600; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 300, y + 20); c.stroke(); }
    // hills
    const hill = (yb, amp, col, ph) => { c.beginPath(); c.moveTo(0, 800); for (let x = 0; x <= W; x += 20) c.lineTo(x, yb - Math.sin(x / 700 + ph) * amp - Math.sin(x / 230 + ph) * amp * .2); c.lineTo(W, 800); c.closePath(); c.fillStyle = col; c.fill(); };
    hill(640, 70, '#7a8478', 1); hill(690, 50, '#5e6a56', 2.4); tex(c, r, 0, 560, W, 160, '#6a7660', 900, { al: .12 });
    for (let i = 0; i < 40; i++) { c.strokeStyle = 'rgba(80,90,70,.4)'; c.lineWidth = 2; const x = r() * W, y = r.range(640, 720); c.beginPath(); c.moveTo(x, y); c.lineTo(x + r.range(60, 200), y + r.range(-6, 6)); c.stroke(); }
    // stone houses far shore
    for (let x = 600; x < 2500; x += r.range(90, 200)) { if (r() < .25) continue; const w = r.range(70, 120), h = r.range(40, 60), b = 735 + r.range(-6, 6); c.fillStyle = r.pick(['#c8c4b8', '#a8a49a', '#d8d4c8', '#9a9488']); c.fillRect(x, b - h, w, h); c.fillStyle = r.pick(['#3a3a40', '#4a3a34', '#2e3238']); poly(c, [[x - 5, b - h], [x + w + 5, b - h], [x + w * .5, b - h - 28]]); c.fill(); c.fillStyle = '#2a2a2e'; for (let k = 0; k < 2; k++) c.fillRect(x + w * (.2 + k * .45), b - h * .65, 12, 14); c.fillStyle = '#6a6a6a'; c.fillRect(x + w * .8, b - h - 28, 8, 18); }
    c.fillStyle = '#8a8a84'; c.fillRect(0, 735, W, 10);
    // water
    seaSurface(c, r, 745, W, qe, '#5a666c', '#2a3a40', '200,210,214', 7000, { trough: '20,30,34' }); vg(c, 0, 745, W, 30, [[0, 'rgba(180,190,195,.3)'], [1, 'rgba(180,190,195,0)']]);
    // boats
    const boat = (x, wl, L, col, cab, mast) => { c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(x + L / 2, wl + 6, L * .55, 10, 0, 0, 7); c.fill();
      c.fillStyle = col; c.beginPath(); c.moveTo(x, wl - L * .2); c.lineTo(x + L, wl - L * .24); c.quadraticCurveTo(x + L * .95, wl, x + L * .75, wl + 4); c.lineTo(x + L * .1, wl + 4); c.quadraticCurveTo(x + 4, wl - 4, x, wl - L * .2); c.fill();
      c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(x + 4, wl - L * .2, L * .95, 4); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x + L * .1, wl - 6, L * .66, 8);
      c.fillStyle = cab; c.fillRect(x + L * .55, wl - L * .44, L * .26, L * .23); c.fillStyle = '#2a3238'; c.fillRect(x + L * .58, wl - L * .4, L * .08, L * .08); c.fillRect(x + L * .7, wl - L * .4, L * .08, L * .08); c.fillStyle = '#3a3a3a'; c.fillRect(x + L * .58, wl - L * .48, L * .2, L * .05);
      if (mast) { c.strokeStyle = '#2a2a2a'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + L * .35, wl - L * .2); c.lineTo(x + L * .35, wl - L * .85); c.lineTo(x + L * .9, wl - L * .24); c.stroke(); c.fillStyle = '#e8a020'; c.fillRect(x + L * .2, wl - L * .3, L * .1, L * .08); }
      c.save(); c.globalAlpha = .22; c.fillStyle = col; for (let i = 0; i < 6; i++) c.fillRect(x + r() * L * .8, wl + 10 + i * 7, r.range(20, 60), 3); c.restore(); };
    for (const [x, wl, L, col, cab, m] of [[1120, 860, 180, '#2a5a8a', '#e8e4d8', 1], [1700, 880, 220, '#a83030', '#f0ece0', 1], [2250, 900, 170, '#2a6a4a', '#e0dccc', 0], [760, 1000, 300, '#e0c040', '#f4f0e4', 1], [1500, 1060, 360, '#3a4a6a', '#e8e4d8', 1], [2120, 1120, 320, '#b8402a', '#f0ecdc', 0]]) boat(x, wl, L, col, cab, m);
    // quay
    vg(c, 0, qe, W, H - qe, [[0, '#8a8680'], [.15, '#7a766e'], [1, '#55524c']]); c.save(); c.beginPath(); c.rect(0, qe, W, H - qe); c.clip();
    for (let y = qe; y < H; y += 46) { const s = (y - qe) / 260 + .6; for (let x = (y / 46) % 2 ? -60 : 0; x < W; x += 130 * s) { c.fillStyle = P2.rgb(P2.jitter('#86827a', r, 18)); rr(c, x + 3, y + 3, 130 * s - 6, 40, 6); c.fill(); c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(x + 6, y + 5, 130 * s - 14, 5); } }
    tex(c, r, 0, qe, W, H - qe, '#7a766e', 1600, { al: .12 }); for (let i = 0; i < 30; i++) { c.fillStyle = 'rgba(60,70,74,.25)'; c.beginPath(); c.ellipse(r() * W, r.range(1260, H), r.range(40, 160), r.range(6, 14), 0, 0, 7); c.fill(); } c.restore();
    c.fillStyle = '#4a4640'; c.fillRect(0, qe - 6, W, 14); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(0, qe - 6, W, 3);
    // ropes from bollards to boats
    for (const [bx, tx, ty] of [[820, 900, 990], [1500, 1600, 1040], [2200, 2260, 1090]]) { c.strokeStyle = '#c8b890'; c.lineWidth = 5; c.beginPath(); c.moveTo(bx, fy - 50); c.quadraticCurveTo((bx + tx) / 2, fy - 20, tx, ty); c.stroke(); }
    for (const bx of [820, 1500, 2200]) { shadow(c, bx + 20, fy + 4, 70, 12, .5); vg(c, bx - 30, fy - 70, 60, 70, [[0, '#3a3e44'], [1, '#1a1c20']]); c.fillStyle = '#2a2e34'; c.beginPath(); c.ellipse(bx, fy - 72, 42, 14, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(bx - 22, fy - 66, 8, 60); c.strokeStyle = '#c8b890'; c.lineWidth = 6; c.beginPath(); c.ellipse(bx, fy - 46, 34, 10, 0, 0, 7); c.stroke(); }
    // coiled rope + creel
    c.strokeStyle = '#b8a880'; c.lineWidth = 6; for (let k = 0; k < 6; k++) { c.beginPath(); c.ellipse(1120, fy + 60, 70 - k * 9, 22 - k * 3, 0, 0, 7); c.stroke(); }
    c.fillStyle = '#3a4a3a'; rr(c, 1900, fy - 60, 170, 110, 20); c.fill(); c.strokeStyle = 'rgba(200,200,180,.4)'; c.lineWidth = 2; for (let x = 1910; x < 2070; x += 16) { c.beginPath(); c.moveTo(x, fy - 56); c.lineTo(x, fy + 46); c.stroke(); }
    // café front left (blank sign)
    vg(c, 0, 240, 580, fy - 240, [[0, '#d8d2c4'], [1, '#a8a294']]); c.save(); c.beginPath(); c.rect(0, 240, 580, fy - 240); c.clip(); for (let y = 240; y < fy; y += 30) for (let x = (y / 30) % 2 ? 0 : 30; x < 580; x += 60) { c.fillStyle = P2.rgb(P2.jitter('#c8c2b4', r, 14)); c.fillRect(x + 2, y + 2, 56, 26); } c.restore();
    c.fillStyle = '#3a3e44'; poly(c, [[0, 160], [620, 200], [620, 250], [0, 250]]); c.fill(); c.fillStyle = '#2a5a6a'; c.fillRect(40, 300, 480, 80); c.strokeStyle = '#e8e0c8'; c.lineWidth = 4; c.strokeRect(48, 308, 464, 64);
    c.fillStyle = '#2a5a6a'; c.fillRect(290, 410, 170, 840); c.fillStyle = '#1a2a30'; c.fillRect(306, 430, 138, 820); c.fillStyle = 'rgba(255,220,160,.55)'; c.fillRect(320, 450, 110, 300); c.fillStyle = '#c8a040'; c.beginPath(); c.arc(424, 860, 8, 0, 7); c.fill();
    c.fillStyle = '#2a5a6a'; c.fillRect(30, 500, 230, 420); c.fillStyle = 'rgba(255,214,150,.6)'; c.fillRect(44, 514, 202, 392); c.strokeStyle = '#2a5a6a'; c.lineWidth = 8; c.beginPath(); c.moveTo(145, 514); c.lineTo(145, 906); c.moveTo(44, 710); c.lineTo(246, 710); c.stroke(); gl(c, 145, 700, 300, '255,210,140', .3);
    c.fillStyle = '#1e4a58'; poly(c, [[20, 470], [540, 470], [580, 540], [0, 540]]); c.fill(); for (let x = 0; x < 580; x += 58) { c.fillStyle = 'rgba(255,255,255,.75)'; poly(c, [[x + 20, 470], [x + 49, 470], [x + 58, 540], [x + 29, 540]]); c.fill(); }
    c.fillStyle = '#3a3a3a'; c.fillRect(480, fy - 200, 70, 8); c.fillRect(484, fy - 192, 6, 192); c.fillRect(540, fy - 192, 6, 192);
    gl(c, 300, fy - 40, 400, '255,210,140', .12);
    // spray/wind drizzle
    drizzle(c, r, W, H, 900, .12); c.save(); c.globalCompositeOperation = 'soft-light'; vg(c, 0, 0, W, H, [[0, 'rgba(180,200,220,.3)'], [1, 'rgba(40,50,60,.3)']]); c.restore();
    done(c, r, W, H, P, { vig: .4 }); },
});
})();
