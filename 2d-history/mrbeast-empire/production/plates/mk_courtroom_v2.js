// Makes plates/courtroom_v2.jpg (2560x1440): a clean, warm, bright painted courtroom with NO foreground furniture
// (no judge bench / tables / witness box: the acts draw those). Back wall floor line FY = 900.
// Usage (from repo 2d-history): node mrbeast-empire/production/plates/mk_courtroom_v2.js
// Fixed spots the acts rely on: wall clock centre (880, 560) r 60 (act0 0.1 draws its spinning clock over it),
// flag poles x 1000 / 1560 (cloths hang inward), seal (1280, 190), windows x 360-620 / 1940-2200, gallery benches far back left/right.
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const OUT = path.join(__dirname, 'courtroom_v2.jpg');
const draw = () => {
  const W = 2560, H = 1440, FY = 900, VPX = 1280, VPY = 420;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const lin = (x0, y0, x1, y1, st) => { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach((s, i) => g.addColorStop(i / (st.length - 1), s)); return g; };
  const rect = (x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
  const rr = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const poly = (pts, f) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fillStyle = f; c.fill(); };
  const glow = (x, y, r, col, a) => { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); };
  const grainWood = (x, y, w, h, col, n = 10) => { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.strokeStyle = col; c.lineWidth = 2; for (let k = 0; k < n; k++) { const xx = x + rnd() * w; c.beginPath(); c.moveTo(xx, y); c.bezierCurveTo(xx + (rnd() - .5) * 14, y + h * .3, xx + (rnd() - .5) * 14, y + h * .7, xx + (rnd() - .5) * 8, y + h); c.stroke(); } c.restore(); };
  const WOOD = '#9a6236', WOOD_D = '#6e4222', WOOD_L = '#b87c48';
  // ---- side walls (perspective) ----
  const LW = 200, RW = 2360;
  poly([[0, 0], [LW, 0], [LW, FY], [0, FY + 150]], lin(0, 0, LW, 0, ['#6a3e20', '#7e4c28']));
  poly([[W, 0], [RW, 0], [RW, FY], [W, FY + 150]], lin(W, 0, RW, 0, ['#6a3e20', '#7e4c28']));
  // side-wall panels in perspective + plaster band
  for (const [x0, x1, s] of [[0, LW, 1], [W, RW, -1]]) { poly([[x0, 0], [x1, 0], [x1, 330], [x0, 300]], s > 0 ? '#d9c8a6' : '#d9c8a6');
    for (let k = 0; k < 3; k++) { const a = k / 3 + .06, b = (k + 1) / 3 - .04, xa = x0 + (x1 - x0) * a, xb = x0 + (x1 - x0) * b, ya = (y) => y + (FY + 150 - FY) * (1 - (x0 === 0 ? (xa / LW) : ((W - xa) / (W - RW)))) * (y / FY), yb = (y) => y + 150 * (1 - (x0 === 0 ? (xb / LW) : ((W - xb) / (W - RW)))) * (y / FY);
      poly([[xa, ya(380)], [xb, yb(380)], [xb, yb(840)], [xa, ya(840)]], 'rgba(60,30,12,.25)'); } }
  // ---- back wall: plaster upper, wood panelling lower ----
  rect(LW, 0, RW - LW, 340, lin(0, 0, 0, 340, ['#e2d2b0', '#efe3c8']));
  rect(LW, 0, RW - LW, 46, lin(0, 0, 0, 46, ['#a87a4a', '#c89a62'])); rect(LW, 46, RW - LW, 8, '#7a5230');
  // coffered ceiling hint
  for (let x = LW + 40; x < RW; x += 170) { rect(x, 54, 130, 10, 'rgba(120,80,40,.18)'); }
  rect(LW, 330, RW - LW, 14, '#c9993e'); rect(LW, 344, RW - LW, 6, '#7a5230');
  rect(LW, 350, RW - LW, FY - 350, lin(0, 350, 0, FY, [WOOD_L, WOOD, WOOD_D]));
  // pilasters + raised panels
  for (let x = LW; x < RW; x += 230) { rect(x, 350, 26, FY - 350, lin(x, 0, x + 26, 0, ['#7a4a26', '#b07440', '#7a4a26'])); }
  for (let x = LW + 26; x < RW - 20; x += 230) { const w = 204; for (const [y, h] of [[380, 300], [700, 150]]) { rr(x + 18, y, w - 36, h, 6); c.fillStyle = lin(0, y, 0, y + h, ['#8a5630', '#a06a3c', '#8a5630']); c.fill(); c.strokeStyle = 'rgba(255,225,180,.28)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 22, y + h - 2); c.lineTo(x + 22, y + 2); c.lineTo(x + w - 20, y + 2); c.stroke(); c.strokeStyle = 'rgba(50,25,8,.45)'; c.beginPath(); c.moveTo(x + w - 20, y + 2); c.lineTo(x + w - 20, y + h - 2); c.lineTo(x + 22, y + h - 2); c.stroke(); grainWood(x + 20, y + 4, w - 40, h - 8, 'rgba(70,35,12,.12)', 8); } }
  rect(LW, 690, RW - LW, 8, '#7a4a26'); rect(LW, 686, RW - LW, 4, 'rgba(255,220,170,.3)');
  rect(LW, FY - 34, RW - LW, 34, lin(0, FY - 34, 0, FY, ['#5a341a', '#40240f'])); rect(LW, FY - 36, RW - LW, 4, 'rgba(255,220,170,.25)');
  // ---- windows (tall, arched) with curtains and light ----
  const win = (x, w) => { const y0 = 120, y1 = 770, r = w / 2;
    c.save(); rr(x - 26, y0 - 26, w + 52, y1 - y0 + 60, [r + 26, r + 26, 6, 6]); c.fillStyle = '#efe4cc'; c.fill(); c.strokeStyle = '#b89868'; c.lineWidth = 5; c.stroke();
    rr(x, y0, w, y1 - y0, [r, r, 0, 0]); c.save(); c.clip(); c.fillStyle = lin(0, y0, 0, y1, ['#cfe6f6', '#e9f4fa', '#fff6e0']); c.fillRect(x, y0, w, y1 - y0);
    // far buildings, soft
    c.fillStyle = 'rgba(150,175,200,.55)'; for (let k = 0; k < 6; k++) { const bx = x + k * w / 5 - 20, bh = 140 + ((k * 73) % 120); c.fillRect(bx, y1 - bh, w / 5 - 6, bh); }
    c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(x + w * .3, y0 + 170, 60, 16, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(x + w * .7, y0 + 240, 44, 12, 0, 0, 7); c.fill();
    c.restore(); c.strokeStyle = '#f6eedc'; c.lineWidth = 12; c.beginPath(); c.moveTo(x + w / 2, y0); c.lineTo(x + w / 2, y1); for (const f of [.3, .5, .7, .86]) { c.moveTo(x, y0 + (y1 - y0) * f); c.lineTo(x + w, y0 + (y1 - y0) * f); } c.stroke();
    c.strokeStyle = 'rgba(120,96,60,.5)'; c.lineWidth = 3; c.stroke();
    rect(x - 40, y1, w + 80, 22, lin(0, y1, 0, y1 + 22, ['#fbf3e0', '#cbb48a'])); c.restore();
    glow(x + w / 2, (y0 + y1) / 2, 420, '255,244,214', .22);
    // curtains
    for (const [cx, d] of [[x - 50, 1], [x + w + 50, -1]]) { c.save(); const cw = 90; c.beginPath(); c.moveTo(cx - cw / 2, 80); c.lineTo(cx + cw / 2, 80); c.quadraticCurveTo(cx + cw / 2 + d * 30, 480, cx + cw / 2 + d * 10, 820); c.lineTo(cx - cw / 2 - d * 10, 820); c.quadraticCurveTo(cx - cw / 2 + d * 20, 480, cx - cw / 2, 80); c.closePath();
      c.fillStyle = lin(cx - cw / 2, 0, cx + cw / 2, 0, ['#5e1e22', '#8e3036', '#6a2328', '#9a3a3e', '#5e1e22']); c.fill(); c.strokeStyle = 'rgba(40,10,10,.5)'; c.lineWidth = 3; c.stroke();
      c.strokeStyle = 'rgba(30,8,8,.35)'; for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(cx - cw / 2 + k * cw / 4, 90); c.quadraticCurveTo(cx - cw / 2 + k * cw / 4 + d * 10, 480, cx - cw / 2 + k * cw / 4 + d * 6, 815); c.stroke(); }
      rect(cx - cw / 2 - 4, 440, cw + 8, 16, '#c9993e'); c.restore(); }
    rect(x - 120, 70, w + 240, 14, lin(0, 70, 0, 84, ['#e0b860', '#9a7228'])); c.fillStyle = '#c9993e'; for (const ex of [x - 124, x + w + 124]) { c.beginPath(); c.arc(ex, 77, 14, 0, 7); c.fill(); } };
  win(360, 260); win(1940, 260);
  // ---- gallery: public benches against the back wall, behind a low rail (far back left / right) ----
  const gallery = (x0, x1) => { for (let row = 0; row < 2; row++) { const by = FY - 6 + row * 26, bh = 96 - row * 4; rect(x0 + 10, by - bh, x1 - x0 - 20, bh, lin(0, by - bh, 0, by, ['#7e4c28', '#5a341a'])); rect(x0 + 4, by - bh - 10, x1 - x0 - 8, 14, lin(0, by - bh - 10, 0, by - bh + 4, ['#b07846', '#7a4a26'])); c.fillStyle = 'rgba(255,220,170,.22)'; c.fillRect(x0 + 6, by - bh - 9, x1 - x0 - 12, 3);
      for (let xx = x0 + 40; xx < x1 - 20; xx += 150) rect(xx, by - bh + 16, 4, bh - 24, 'rgba(40,20,8,.35)'); }
    // the rail (balustrade)
    const ry = FY + 58, rh = 100; rect(x0 - 10, ry - rh, x1 - x0 + 20, 16, lin(0, ry - rh, 0, ry - rh + 16, ['#c08650', '#7a4a26'])); c.fillStyle = 'rgba(255,230,190,.35)'; c.fillRect(x0 - 8, ry - rh + 2, x1 - x0 + 16, 3);
    for (let xx = x0; xx <= x1; xx += 34) { rect(xx - 6, ry - rh + 16, 12, rh - 26, lin(xx - 6, 0, xx + 6, 0, ['#6a3e20', '#a46c3c', '#6a3e20'])); }
    rect(x0 - 10, ry - 12, x1 - x0 + 20, 14, '#5a341a'); for (const px of [x0 - 10, x1 + 10]) rect(px - 12, ry - rh - 10, 24, rh + 10, lin(px - 12, 0, px + 12, 0, ['#6a3e20', '#b07846', '#6a3e20']));
    c.save(); c.globalAlpha = .22; c.fillStyle = '#2a1608'; c.beginPath(); c.ellipse((x0 + x1) / 2, ry + 4, (x1 - x0) / 2 + 30, 14, 0, 0, 7); c.fill(); c.restore(); };
  // floor (drawn before the gallery rail so the rail stands on it)
  c.save(); c.beginPath(); c.moveTo(LW, FY); c.lineTo(RW, FY); c.lineTo(W, FY + 150); c.lineTo(W, H); c.lineTo(0, H); c.lineTo(0, FY + 150); c.closePath(); c.clip();
  c.fillStyle = lin(0, FY, 0, H, ['#b4793e', '#a86e38', '#8e5a2c']); c.fillRect(0, FY, W, H - FY);
  const fx = (x, y) => VPX + (x - VPX) * (y - VPY) / (FY - VPY); // board line through (x, FY)
  for (let x = -2400; x < W + 2400; x += 64) { c.strokeStyle = 'rgba(70,36,12,.32)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, FY); c.lineTo(fx(x, H), H); c.stroke(); }
  for (let k = 0; k < 15; k++) { const t = k / 15, y = FY + (H - FY) * t * t + 6 * t; c.strokeStyle = 'rgba(70,36,12,.16)'; c.lineWidth = 1.5; for (let x = -2400 + (k % 2) * 160; x < W + 2400; x += 320) { const a = fx(x, y), b = fx(x + 64, y); c.beginPath(); c.moveTo(a, y); c.lineTo(b, y); c.stroke(); } }
  for (let k = 0; k < 90; k++) { const x = rnd() * W, y = FY + rnd() * (H - FY); c.fillStyle = `rgba(${rnd() > .5 ? '255,220,170' : '60,30,10'},.06)`; c.fillRect(x, y, 60 + rnd() * 120, 3); }
  // central runner rug
  const rug = (x0, x1, y0, y1) => { const P = [[fx(x0, y0), y0], [fx(x1, y0), y0], [fx(x1, y1), y1], [fx(x0, y1), y1]]; poly(P, '#8e2a2c'); const i = 26; const Q = [[fx(x0 + i, y0 + 10), y0 + 10], [fx(x1 - i, y0 + 10), y0 + 10], [fx(x1 - i, y1), y1], [fx(x0 + i, y1), y1]];
    poly(Q, '#d6a64a'); poly([[fx(x0 + 34, y0 + 18), y0 + 18], [fx(x1 - 34, y0 + 18), y0 + 18], [fx(x1 - 34, y1), y1], [fx(x0 + 34, y1), y1]], '#8e2a2c'); poly([[fx(x0 + 44, y0 + 26), y0 + 26], [fx(x1 - 44, y0 + 26), y0 + 26], [fx(x1 - 44, y1), y1], [fx(x0 + 44, y1), y1]], '#a33436');
    for (let k = 1; k < 6; k++) { const y = y0 + (y1 - y0) * (k / 6) ** 1.6; c.fillStyle = 'rgba(214,166,74,.5)'; const xa = fx(x0 + 60, y), xb = fx(x1 - 60, y), m = (xa + xb) / 2; c.beginPath(); c.moveTo(m, y - 8 - k * 2); c.lineTo(m + 30 + k * 6, y); c.lineTo(m, y + 8 + k * 2); c.lineTo(m - 30 - k * 6, y); c.closePath(); c.fill(); } };
  rug(1080, 1480, FY + 20, H);
  // window light shafts on the floor
  c.globalCompositeOperation = 'lighter'; for (const wx of [360, 1940]) { const g = c.createLinearGradient(0, FY, 0, H); g.addColorStop(0, 'rgba(255,236,190,.16)'); g.addColorStop(1, 'rgba(255,236,190,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(wx + 20, FY); c.lineTo(wx + 240, FY); c.lineTo(wx + 240 + (wx < 1280 ? 380 : -60), H); c.lineTo(wx + 20 + (wx < 1280 ? 200 : -260), H); c.closePath(); c.fill(); }
  c.globalCompositeOperation = 'source-over';
  // soft contact shadow along the wall base
  c.fillStyle = lin(0, FY, 0, FY + 40, ['rgba(40,20,6,.35)', 'rgba(40,20,6,0)']); c.fillRect(0, FY, W, 40); c.restore();
  gallery(250, 760); gallery(1800, 2310);
  // ---- seal ----
  const sx = 1280, sy = 190; glow(sx, sy, 260, '255,230,170', .18); c.save(); c.translate(sx, sy); c.fillStyle = 'rgba(60,30,10,.25)'; c.beginPath(); c.arc(6, 8, 128, 0, 7); c.fill();
  c.fillStyle = lin(-130, -130, 130, 130, ['#f6d27a', '#c9993e', '#8a6420']); c.beginPath(); c.arc(0, 0, 126, 0, 7); c.fill(); c.fillStyle = '#20345e'; c.beginPath(); c.arc(0, 0, 102, 0, 7); c.fill();
  c.fillStyle = '#e8c46a'; for (let k = 0; k < 13; k++) { const a = k / 13 * 6.283 - 1.57, r = 86; c.save(); c.translate(Math.cos(a) * r, Math.sin(a) * r); c.beginPath(); for (let i = 0; i < 10; i++) { const q = i % 2 ? 3.5 : 8, b = -1.57 + i * Math.PI / 5; c.lineTo(Math.cos(b) * q, Math.sin(b) * q); } c.closePath(); c.fill(); c.restore(); }
  c.fillStyle = '#f2ead2'; c.beginPath(); c.arc(0, 0, 66, 0, 7); c.fill();
  // scales of justice
  c.strokeStyle = '#8a6420'; c.fillStyle = '#c9993e'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, -42); c.lineTo(0, 34); c.moveTo(-40, -26); c.lineTo(40, -26); c.moveTo(-22, 40); c.lineTo(22, 40); c.stroke();
  for (const d of [-1, 1]) { c.lineWidth = 2.5; c.beginPath(); c.moveTo(d * 40, -26); c.lineTo(d * 52, 4); c.moveTo(d * 40, -26); c.lineTo(d * 28, 4); c.stroke(); c.beginPath(); c.moveTo(d * 56, 4); c.quadraticCurveTo(d * 40, 22, d * 24, 4); c.closePath(); c.fill(); }
  c.beginPath(); c.arc(0, -46, 7, 0, 7); c.fill(); c.restore();
  // ---- flags (poles x 1000 / 1560, cloths hang inward) ----
  const flag = (px, d, kind) => { c.save(); c.fillStyle = 'rgba(40,20,6,.3)'; c.beginPath(); c.ellipse(px, FY + 4, 46, 9, 0, 0, 7); c.fill();
    rect(px - 7, 300, 14, FY - 300, lin(px - 7, 0, px + 7, 0, ['#8a6420', '#f2d27a', '#8a6420'])); c.fillStyle = '#e8c46a'; c.beginPath(); c.moveTo(px, 262); c.lineTo(px + 12, 292); c.lineTo(px - 12, 292); c.closePath(); c.fill(); c.beginPath(); c.arc(px, 298, 9, 0, 7); c.fill();
    rr(px - 34, FY - 26, 68, 26, 6); c.fillStyle = '#7a5a20'; c.fill(); rr(px - 24, FY - 46, 48, 22, 6); c.fillStyle = '#a8802e'; c.fill();
    // hanging cloth with folds
    const x0 = px + d * 8, w = 150, y0 = 310, h = 300; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + d * w, y0 + 10); c.bezierCurveTo(x0 + d * (w - 30), y0 + 120, x0 + d * (w - 10), y0 + 220, x0 + d * (w - 40), y0 + h); c.bezierCurveTo(x0 + d * 80, y0 + h + 30, x0 + d * 40, y0 + h - 10, x0, y0 + h + 20); c.closePath(); c.save(); c.clip();
    if (kind === 'us') { for (let k = 0; k < 13; k++) rect(x0 - w - 10, y0 + k * 25, 2 * w + 20, 25, k % 2 ? '#f4efe4' : '#b8262e'); const cx0 = d > 0 ? x0 : x0 - 80; rect(cx0, y0, 80, 130, '#22386e'); c.fillStyle = '#f4efe4'; for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { c.beginPath(); c.arc(cx0 + 12 + i * 19, y0 + 16 + j * 24, 3.6, 0, 7); c.fill(); } }
    else { rect(x0 - w - 10, y0, 2 * w + 20, h + 40, '#24408a'); c.fillStyle = '#e8c46a'; c.beginPath(); c.ellipse(x0 + d * 75, y0 + 150, 34, 42, 0, 0, 7); c.fill(); c.fillStyle = '#24408a'; c.beginPath(); c.ellipse(x0 + d * 75, y0 + 150, 22, 30, 0, 0, 7); c.fill(); c.fillStyle = '#f4efe4'; c.fillRect(x0 + d * 75 - 4, y0 + 130, 8, 40); }
    for (let k = 1; k < 5; k++) { const fxk = x0 + d * k * w / 5; const g = c.createLinearGradient(fxk - 16, 0, fxk + 16, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, k % 2 ? 'rgba(0,0,0,.22)' : 'rgba(255,255,255,.18)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(fxk - 16, y0, 32, h + 40); }
    c.restore(); c.fillStyle = '#e8c46a'; for (let k = 0; k < 8; k++) { c.beginPath(); c.arc(x0 + d * (k * 18 + 6), y0 + 4 + k, 3, 0, 7); c.fill(); } c.restore(); };
  flag(1000, 1, 'us'); flag(1560, -1, 'state');
  // ---- wall clock (centre 880, 560, r 60) ----
  c.save(); c.fillStyle = 'rgba(40,20,6,.3)'; c.beginPath(); c.arc(886, 568, 66, 0, 7); c.fill(); c.fillStyle = lin(820, 500, 940, 620, ['#c08650', '#6a3e20']); c.beginPath(); c.arc(880, 560, 66, 0, 7); c.fill(); c.fillStyle = '#f6efdc'; c.beginPath(); c.arc(880, 560, 54, 0, 7); c.fill();
  c.strokeStyle = '#2a1e16'; c.lineWidth = 3; for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; c.beginPath(); c.moveTo(880 + Math.cos(a) * 42, 560 + Math.sin(a) * 42); c.lineTo(880 + Math.cos(a) * 50, 560 + Math.sin(a) * 50); c.stroke(); }
  c.lineWidth = 5; c.beginPath(); c.moveTo(880, 560); c.lineTo(880 + 24, 560 - 14); c.moveTo(880, 560); c.lineTo(880 - 6, 560 - 38); c.stroke(); c.restore();
  // ---- portrait (abstract, no likeness) ----
  c.save(); rr(1660, 440, 150, 190, 4); c.fillStyle = lin(1660, 440, 1810, 630, ['#e8c46a', '#8a6420']); c.fill(); rect(1676, 456, 118, 158, lin(0, 456, 0, 614, ['#3a4a3a', '#2a2a22'])); c.fillStyle = '#5a4a3a'; c.beginPath(); c.ellipse(1735, 616, 48, 62, 0, Math.PI, 0); c.fill(); c.fillStyle = '#c8a080'; c.beginPath(); c.arc(1735, 528, 24, 0, 7); c.fill(); c.fillStyle = '#ddd'; c.beginPath(); c.arc(1735, 516, 24, Math.PI, 0); c.fill(); c.restore();
  // ---- wall sconces ----
  for (const lx of [700, 1860]) { c.save(); rect(lx - 6, 410, 12, 50, '#8a6420'); c.fillStyle = '#c9993e'; c.beginPath(); c.ellipse(lx, 462, 22, 8, 0, 0, 7); c.fill(); c.fillStyle = lin(0, 360, 0, 414, ['#fff8e0', '#f6d48a']); c.beginPath(); c.moveTo(lx - 22, 414); c.lineTo(lx + 22, 414); c.lineTo(lx + 14, 360); c.lineTo(lx - 14, 360); c.closePath(); c.fill(); c.restore(); glow(lx, 390, 260, '255,214,150', .3); glow(lx, 390, 90, '255,240,200', .35); }
  // ---- ceiling pendant lights (just the bottom of the drops) ----
  for (const lx of [800, 1280, 1760]) { c.save(); c.strokeStyle = '#5a3a1a'; c.lineWidth = 3; c.beginPath(); c.moveTo(lx, 0); c.lineTo(lx, 40); c.stroke(); c.fillStyle = lin(0, 40, 0, 66, ['#e8c46a', '#8a6420']); c.beginPath(); c.moveTo(lx - 50, 66); c.lineTo(lx + 50, 66); c.lineTo(lx + 22, 40); c.lineTo(lx - 22, 40); c.closePath(); c.fill(); c.restore(); glow(lx, 80, 300, '255,226,170', .18); }
  // ---- left side-wall door (perspective) ----
  poly([[40, 300], [150, 330], [150, FY + 30], [40, FY + 115]], '#5a341a'); poly([[54, 322], [140, 344], [140, FY + 22], [54, FY + 98]], lin(54, 0, 140, 0, ['#7a4a26', '#8e5a30'])); c.fillStyle = '#e8c46a'; c.beginPath(); c.arc(126, 640, 6, 0, 7); c.fill();
  poly([[2400, 330], [2510, 300], [2510, FY + 115], [2400, FY + 30]], 'rgba(60,30,12,.2)');
  // ---- global warm light + very soft corner falloff ----
  glow(1280, 600, 1300, '255,226,180', .08);
  c.save(); const vg = c.createRadialGradient(1280, 700, 700, 1280, 700, 1650); vg.addColorStop(0, 'rgba(40,20,6,0)'); vg.addColorStop(1, 'rgba(40,20,6,.28)'); c.fillStyle = vg; c.fillRect(0, 0, W, H); c.restore();
  // painted paper grain
  const id = c.getImageData(0, 0, W, H), d = id.data; for (let i = 0; i < d.length; i += 4) { const n = (rnd() - .5) * 10; d[i] += n; d[i + 1] += n; d[i + 2] += n; } c.putImageData(id, 0, 0);
  return cv.toDataURL('image/jpeg', .92);
};
(async () => { const b = await chromium.launch(); const p = await b.newPage(); const url = await p.evaluate(draw); fs.writeFileSync(OUT, Buffer.from(url.split(',')[1], 'base64')); await b.close(); console.log('wrote', OUT); })();
