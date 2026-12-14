// Doomsday leaks props (DumDown, 13 Dec 2026, original designs, no logos). Drawn on the world canvas after apply(cam). Signature P.k(o, lt), lt = shot-local seconds.
(function () {
const E = window.E, { ctx, clamp, lerp, io } = E, P = window.PROPS = window.PROPS || {};
const INK = '#231A24';
function go(o, f) { ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(((o.rot || 0) * Math.PI) / 180); const s = o.s ?? 1; ctx.scale(s * (o.dir || 1), s); f(); ctx.restore(); }
function rr(x, y, w, h, r, fill, lw = 5) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); if (lw) { ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.stroke(); } }
function ell(x, y, rx, ry, fill, lw = 5) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fillStyle = fill; ctx.fill(); if (lw) { ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.stroke(); } }
function T(t, x, y, sz, col, w = 900, stroke = 0) { ctx.font = `${w} ${sz}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; if (stroke) { ctx.lineWidth = stroke; ctx.strokeStyle = INK; ctx.strokeText(t, x, y); } ctx.fillStyle = col; ctx.fillText(t, x, y); }
function glow(x, y, r, col, a) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
const tk = (o, lt, d = .8) => clamp((lt - (o.t0 || 0)) / d);
const outBack = u => { u = clamp(u); const k = 2.2; return 1 + (k + 1) * Math.pow(u - 1, 3) + k * Math.pow(u - 1, 2); };

// collector toy box, origin = floor centre. layer 'back' draws the card backing, layer 'front' (o.front=1) the plastic window, frame and label.
// o.h box height (px), o.w width, o.col card colour, o.label name on the header, o.rip 0..1 lid torn open
P.toyBox = (o, lt) => go(o, () => { const w = o.w || 520, h = o.h || 1000, col = o.col || '#2a3990';
  if (!o.front) { rr(-w / 2, -h, w, h, 18, col, 7); const g = ctx.createLinearGradient(0, -h, 0, 0); g.addColorStop(0, 'rgba(255,255,255,.18)'); g.addColorStop(1, 'rgba(0,0,0,.25)'); ctx.fillStyle = g; ctx.fillRect(-w / 2 + 6, -h + 6, w - 12, h - 12);
    for (let i = 0; i < 9; i++) { ctx.strokeStyle = 'rgba(255,210,61,.18)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, -h * .55); ctx.lineTo(Math.cos(i * .7) * w, -h * .55 + Math.sin(i * .7) * h); ctx.stroke(); } return; }
  ctx.save(); ctx.beginPath(); ctx.rect(-w / 2, -h, w, h); ctx.roundRect(-w / 2 + 40, -h + 170, w - 80, h - 250, 26); ctx.fillStyle = col; ctx.fill('evenodd'); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.stroke(); ctx.restore();
  ctx.fillStyle = 'rgba(200,230,255,.10)'; ctx.fillRect(-w / 2 + 40, -h + 170, w - 80, h - 250);
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-w / 2 + 70, -h + 220); ctx.lineTo(-w / 2 + 130, -h + 420); ctx.stroke(); ctx.beginPath(); ctx.moveTo(w / 2 - 90, -h + 260); ctx.lineTo(w / 2 - 60, -h + 340); ctx.stroke();
  rr(-w / 2 + 20, -h + 26, w - 40, 120, 14, '#ffd23d', 5); T(o.label || 'HERO', 0, -h + 72, Math.min(58, 900 / Math.max(6, (o.label || '').length)), INK, 900); T('COLLECTOR FIGURE', 0, -h + 120, 22, '#e23a3a', 800);
  rr(-w / 2 + 20, -78, w - 40, 56, 10, '#e23a3a', 4); T('1:6 SCALE', 0, -50, 26, '#f4ecd8', 900); });

// rubber stamp slam: text in a rough red box, scales in from 2.2x at t0 (+ dust ring). o.col red default, o.green for REAL
P.stamp = (o, lt) => { const u = tk(o, lt, .22); if (u <= 0) return; const s = (o.s ?? 1) * lerp(2.2, 1, outBack(u)), col = o.col || (o.green ? '#1f9a4a' : '#d8232f');
  ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(((o.rot ?? -12) * Math.PI) / 180); ctx.scale(s, s); ctx.globalAlpha = Math.min(1, u * 3);
  ctx.font = `900 ${o.sz || 110}px Inter`; const tw = ctx.measureText(o.text || 'LEAKED').width + 70, th = (o.sz || 110) * 1.3;
  ctx.strokeStyle = col; ctx.lineWidth = 14; ctx.strokeRect(-tw / 2, -th / 2, tw, th); ctx.lineWidth = 5; ctx.strokeRect(-tw / 2 + 14, -th / 2 + 14, tw - 28, th - 28);
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.text || 'LEAKED', 0, 6);
  ctx.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.arc(((i * 97) % tw) - tw / 2, ((i * 53) % th) - th / 2, 3 + (i % 4), 0, 7); ctx.fill(); }
  ctx.restore(); if (u < 1 && lt - (o.t0 || 0) < .5) { const r = 260 * (o.s ?? 1) * clamp((lt - (o.t0 || 0)) / .5); ctx.strokeStyle = `rgba(244,236,216,${.6 * (1 - r / 260)})`; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(o.x, o.y + 60, r * 1.4, r * .4, 0, 0, 7); ctx.stroke(); } };

// three pulsing witch lights (under the throne), o.t0 first light, 0.35 s apart
P.lights3 = (o, lt) => { for (let i = 0; i < 3; i++) { const u = clamp((lt - (o.t0 || 0) - i * .35) / .3); if (u <= 0) continue; const x = o.x + (i - 1) * (o.gap || 120), pul = .75 + .25 * Math.sin(lt * 6 + i);
  glow(x, o.y, 90 * (o.s ?? 1) * u, o.col || '140,255,150', .8 * pul); ell(x, o.y, 16 * u, 16 * u, '#eaffea', 0); } };

// shopping cart, origin = floor centre (wheels), o.boxes = number of mini toy boxes sticking out
P.cart = (o, lt) => go(o, () => { const wob = Math.sin(lt * 14) * 2;
  ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-300, -420); ctx.lineTo(-240, -420); ctx.lineTo(-180, -160); ctx.lineTo(260, -160); ctx.lineTo(300, -380); ctx.stroke();
  const cols = ['#2a3990', '#2a9a4a', '#a8325a', '#e2a23a', '#7a3ad8'];
  for (let i = 0; i < (o.boxes ?? 4); i++) { const bx = -150 + i * 95, by = -330 - (i % 2) * 40; rr(bx - 45, by - 150, 90, 170, 8, cols[i % 5], 4); rr(bx - 30, by - 115, 60, 110, 6, 'rgba(200,230,255,.45)', 3); ell(bx, by - 80, 18, 20, ['#f0c8a0', '#7ad48a', '#f0c8a0', '#f0c8a0', '#f0c8a0'][i % 5], 3); }
  ctx.fillStyle = 'rgba(190,200,210,.55)'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-200, -330); ctx.lineTo(290, -330); ctx.lineTo(260, -160); ctx.lineTo(-170, -160); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (let x = -150; x < 270; x += 45) { ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, -330); ctx.lineTo(x - 8, -160); ctx.stroke(); }
  ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-180, -160); ctx.lineTo(-160, -60); ctx.lineTo(240, -60); ctx.lineTo(260, -160); ctx.stroke();
  for (const x of [-150, 220]) { ell(x, -30 + wob * .2, 30, 30, '#3a3a3a', 5); ell(x, -30, 10, 10, '#aaa', 3); } });

// four metal tentacle arms rising from behind (origin = floor), o.t0 rise time, o.freeze time they stop and point
P.arms = (o, lt) => go(o, () => { const u = io(tk(o, lt, 1.0)); if (u <= 0) return; for (let k = 0; k < 4; k++) { const side = k < 2 ? -1 : 1, base = side * (150 + (k % 2) * 90);
  let x = base, y = 0, a = -Math.PI / 2 + side * (.55 + (k % 2) * .3); const segs = 14, len = 55 * u; const fr = o.freeze != null && lt > o.freeze;
  for (let i = 0; i < segs; i++) { const wav = fr ? 0 : Math.sin(lt * 3 + i * .5 + k) * .12; a += wav + side * .02; const nx = x + Math.cos(a) * len, ny = y + Math.sin(a) * len;
    ctx.strokeStyle = INK; ctx.lineWidth = 30 - i; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny); ctx.stroke(); ctx.strokeStyle = '#9aa4ae'; ctx.lineWidth = 22 - i; ctx.stroke(); x = nx; y = ny; }
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); for (const s of [-1, 1]) { ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(34, s * 22); ctx.lineTo(54, s * 8); ctx.stroke(); } ell(0, 0, 16, 16, '#e23a3a', 4); ctx.restore(); } });

// Guess-Who style flip board: 3 x 4 masked faces, flaps fold down one by one from o.t0
P.guessBoard = (o, lt) => go(o, () => { rr(-330, -420, 660, 440, 22, '#2a3990', 7); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const i = r * 4 + c, x = -255 + c * 170, y = -360 + r * 130;
  const f = o.t0 != null ? clamp((lt - o.t0 - i * .12) / .2) : 0; rr(x - 60, y, 120, 110 * (1 - f) + 8, 8, '#f4ecd8', 4);
  if (f < .6) { ell(x, y + 50, 32, 36, '#6a2a8a', 3); rr(x - 28, y + 40, 56, 18, 6, '#c8c8d8', 2); ctx.fillStyle = INK; ctx.fillRect(x - 18, y + 45, 10, 6); ctx.fillRect(x + 8, y + 45, 10, 6); } } rr(-340, 0, 680, 40, 10, '#e23a3a', 6); });

// scoreboard: o.rows = [[label, verdict, tShow]], verdict REAL / RUMOR / REAL-ISH; stamps slam at tShow (shot-local)
P.scoreBoard = (o, lt) => go(o, () => { const rows = o.rows || [], h = 120 + rows.length * 120; rr(-560, -h, 1120, h, 22, '#1b2470', 8); T('REAL OR RUMOR?', 0, -h + 62, 58, '#ffd23d', 900, 8);
  rows.forEach(([lab, ver, ts], i) => { const y = -h + 150 + i * 120; rr(-520, y - 46, 640, 92, 12, '#f4ecd8', 5); T(lab, -200, y, 40, INK, 800);
    const u = clamp((lt - ts) / .2); if (u <= 0) { rr(160, y - 46, 340, 92, 12, '#2a3990', 5); T('?', 330, y, 60, '#ffd23d'); return; }
    const sc = lerp(1.8, 1, outBack(u)); ctx.save(); ctx.translate(330, y); ctx.rotate(-.06); ctx.scale(sc, sc); const g = /^REAL$|SHOWN/.test(ver) ? '#1f9a4a' : /ISH|ALMOST/.test(ver) ? '#e2a23a' : '#d8232f';
    rr(-170, -46, 340, 92, 12, g, 6); T(ver, 0, 2, ver.length > 8 ? 34 : 46, '#fff', 900); ctx.restore(); }); });

// small witch hood that rips at o.rip (shot-local); origin = top of head
P.hood = (o, lt) => go(o, () => { const r = o.rip != null && lt > o.rip; const k = r ? clamp((lt - o.rip) / .4) : 0;
  for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * 30 * k, 20 * k); ctx.rotate(s * .5 * k); ctx.beginPath(); ctx.moveTo(0, -150); ctx.quadraticCurveTo(s * 120, -110, s * 130, 40); ctx.lineTo(0, 30); ctx.closePath(); ctx.fillStyle = '#4a2a6a'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); }
  if (r && k < 1) for (let i = 0; i < 8; i++) { ctx.fillStyle = '#4a2a6a'; ctx.fillRect(Math.cos(i) * 160 * k, -60 + Math.sin(i * 2) * 100 * k, 18, 10); } });

// crashing worlds: two glowing planets drift together and flash at o.hit (shot-local)
P.worlds = (o, lt) => { const u = clamp(lt / (o.hit || 2)); const dx = lerp(o.gap || 520, 120, io(u));
  [['90,170,255', -1], ['255,120,90', 1]].forEach(([c, s]) => { const x = o.x + s * dx; glow(x, o.y, 230 * (o.s ?? 1), c, .55); ell(x, o.y, 120 * (o.s ?? 1), 120 * (o.s ?? 1), `rgb(${c})`, 6); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(x, o.y, 170 * (o.s ?? 1), 34 * (o.s ?? 1), -.3, 0, 7); ctx.stroke(); });
  if (lt > (o.hit || 2)) { const f = clamp((lt - o.hit) / .6); glow(o.x, o.y, 600 * f, '255,250,220', .9 * (1 - f)); } };

// counting badge: "x 1,000,000" ticker for the robot conga
P.ticker = (o, lt) => go(o, () => { const n = Math.floor(Math.pow(10, clamp((lt - (o.t0 || 0)) / (o.d || 3)) * 6)); rr(-260, -60, 520, 120, 18, '#231A24', 0); rr(-252, -52, 504, 104, 14, '#ffd23d', 5); T('x ' + n.toLocaleString('en-US'), 0, 2, 54, INK, 900); });

// big headphones (worn): origin = top of head
P.phones = (o) => go(o, () => { ctx.strokeStyle = INK; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(0, 60, 120, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke(); ctx.strokeStyle = '#e23a3a'; ctx.lineWidth = 12; ctx.stroke(); for (const s of [-1, 1]) rr(s * 125 - 32, 40, 64, 100, 22, '#e23a3a', 6); });
})();
