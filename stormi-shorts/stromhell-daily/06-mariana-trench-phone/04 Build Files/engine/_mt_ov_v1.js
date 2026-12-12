// ---------- overlay ----------
function pill(g, text, y, size, col) { g.font = `800 ${size}px Inter`; const w = g.measureText(text).width + 60; g.fillStyle = 'rgba(10,14,24,0.78)'; g.beginPath(); g.roundRect(W / 2 - w / 2, y - size * 0.75, w, size * 1.5, size * 0.4); g.fill(); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, W / 2, y); }
function drawOverlay(t, ov, sh, inShot) {
  const g = ctx;
  if (ov.dark) { g.fillStyle = `rgba(0,0,8,${ov.dark})`; g.fillRect(0, 0, W, H); }
  { const vg = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.78); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(0,0,10,${0.18 + NIGHT * 0.25})`); g.fillStyle = vg; g.fillRect(0, 0, W, H); }
  if (ov.zzz) { g.font = '90px Anton'; g.fillStyle = '#ffffff'; g.textAlign = 'center'; for (let i = 0; i < 3; i++) { const k = (t * 0.6 + i / 3) % 1; g.globalAlpha = Math.sin(k * Math.PI); g.fillText('Z', W * 0.32 - k * 80 + i * 10, H * 0.5 - k * 260); } g.globalAlpha = 1; }
  if (ov.gauge) { const cx = W / 2, cy = H * 0.86, R = 210, A = (v) => Math.PI + Math.PI * Math.log10(1 + v) / Math.log10(1141); g.save();
    g.fillStyle = 'rgba(15,15,20,0.78)'; g.beginPath(); g.arc(cx, cy, R + 30, Math.PI, 0); g.closePath(); g.fill();
    g.lineWidth = 34; g.strokeStyle = '#3cc46a'; g.beginPath(); g.arc(cx, cy, R, Math.PI, A(4)); g.stroke(); g.strokeStyle = '#ffb02e'; g.beginPath(); g.arc(cx, cy, R, A(4), A(9)); g.stroke(); g.strokeStyle = '#ff3b3b'; g.beginPath(); g.arc(cx, cy, R, A(9), 0); g.stroke();
    g.font = '44px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (const [v, t] of [[1, '1'], [9, '9 G'], [100, '100'], [1140, '1,140']]) { const a = A(v); g.fillStyle = v === 9 && ov.gauge.hi9 ? '#ffcf2e' : '#fff'; g.fillText(t, cx + Math.cos(a) * (R - 70), cy + Math.sin(a) * (R - 70)); }
    const na = A(ov.gauge.v) + (ov.gauge.v > 9 ? Math.sin(t * 33) * 0.02 : 0); g.strokeStyle = '#fff'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(na) * (R - 10), cy + Math.sin(na) * (R - 10)); g.stroke();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(cx, cy, 18, 0, 7); g.fill(); g.font = '40px Anton'; g.fillText('G-FORCE', cx, cy - 60); g.restore(); }
  if (ov.label) { const s = backOut(clamp(ov.label.k)); g.save(); g.translate(W / 2, H * 0.235); g.rotate(-0.03); g.scale(s, s); g.font = `${ov.label.small ? 84 : 140}px Anton`; { const mw = g.measureText(ov.label.text).width; if (mw > 660) g.scale(660 / mw, 660 / mw); } g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 18; g.strokeStyle = '#1a1a1a'; g.strokeText(ov.label.text, 0, 0); g.fillStyle = ov.label.col || '#ffcf2e'; g.fillText(ov.label.text, 0, 0); g.restore(); }
  if (ov.big) { const s = backOut(clamp(ov.big.k)); g.save(); g.translate(W / 2, H * 0.22); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '170px Anton'; { const mw = g.measureText(ov.big.text).width; if (mw > 640) g.scale(640 / mw, 640 / mw); } g.lineWidth = 20; g.strokeStyle = '#111'; g.strokeText(ov.big.text, 0, 0); g.fillStyle = ov.big.col; g.fillText(ov.big.text, 0, 0); g.font = '800 58px Inter'; { const mw = g.measureText((ov.big.sub||'')).width; if (mw > 900) g.font = `800 ${Math.floor(58 * 900 / mw)}px Inter`; } g.lineWidth = 12; g.strokeText((ov.big.sub||''), 0, 120); g.fillStyle = '#fff'; g.fillText((ov.big.sub||''), 0, 120); g.restore(); }
  if (ov.foot === 1) { pill(g, 'Assumes 7% a year growth after inflation.', H * 0.885, 32, '#e8edf5'); pill(g, 'Not guaranteed. Not financial advice.', H * 0.925, 32, '#e8edf5'); } else if (ov.foot) pill(g, ov.foot, H * 0.9, 32, '#e8edf5');
  if (ov.tint) { g.fillStyle = ov.tint; g.fillRect(0, 0, W, H); }
  if (ov.speed) { g.save(); g.strokeStyle = '#ffffff'; for (let i = 0; i < 46; i++) { const ph = (t * (2.5 + hash(i) * 2.5) + hash(i + 3)) % 1; const y = hash(i + 11) * H, L = 160 + hash(i + 5) * 420; const x = W * 1.2 - ph * (W * 1.6 + L); g.globalAlpha = ov.speed * (0.25 + 0.45 * hash(i + 7)); g.lineWidth = 2 + hash(i + 2) * 5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + L, y); g.stroke(); } g.restore(); g.globalAlpha = 1; }
  if (ov.q) { const s = backOut(clamp(ov.q.k)); g.save(); g.translate(W / 2, H * 0.2); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '120px Anton'; g.lineWidth = 18; { const mw = Math.max(g.measureText(ov.q.a).width, g.measureText(ov.q.b).width); if (mw > 660) g.scale(660 / mw, 660 / mw); } g.strokeStyle = '#111'; g.strokeText(ov.q.a, 0, -70); g.fillStyle = '#ff8a2a'; g.fillText(ov.q.a, 0, -70); g.strokeText(ov.q.b, 0, 80); g.fillStyle = '#ff3b3b'; g.fillText(ov.q.b, 0, 80); g.restore(); }
  if (ov.rewind) { g.fillStyle = 'rgba(20,30,60,0.25)'; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,0.08)'; for (let y = (t * 900) % 12; y < H; y += 12) g.fillRect(0, y, W, 3); for (let i = 0; i < 3; i++) { const y = ((t * 700 + i * 640) % (H + 80)) - 40; g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(0, y, W, 26); } g.save(); g.translate(W / 2, H * 0.24); g.font = '150px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 18; g.strokeStyle = '#111'; g.strokeText('\u25C0\u25C0 REWIND', 0, 0); g.fillStyle = '#fff'; g.fillText('\u25C0\u25C0 REWIND', 0, 0); g.restore(); }
  if (ov.flash) { g.fillStyle = `rgba(255,240,200,${ov.flash})`; g.fillRect(0, 0, W, H); }
  if (ov.depth) drawDepth(g, t, ov.depth.m);
  if (ov.everest) drawEverest(g, t, ov.everest.k);
  if (ov.squash) { const k = clamp(ov.squash.k); g.save(); g.globalAlpha = k; g.translate(W * 0.5, H * 0.87); g.font = '50px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeStyle = '#111'; g.strokeText('DASHED = SIZE AT THE SURFACE', 0, 0); g.fillStyle = '#ffffff'; g.fillText('DASHED = SIZE AT THE SURFACE', 0, 0); g.restore(); }
  if (ov.phone) drawPhone(g, t, ov.phone);
  if (ov.vs) { const s = backOut(clamp(ov.vs.k)); g.save(); g.translate(W / 2, H * 0.235); g.scale(s, s); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '96px Anton'; g.lineWidth = 16; g.strokeStyle = '#111';
    g.strokeText('ME: 7.6 KM/S', 0, -60); g.fillStyle = '#5cff7a'; g.fillText('ME: 7.6 KM/S', 0, -60); g.font = '70px Anton'; g.strokeText('BULLET: 1 KM/S', 0, 40); g.fillStyle = '#ffffff'; g.fillText('BULLET: 1 KM/S', 0, 40); g.restore(); }
  if (ov.garrows) { const k = clamp(ov.garrows.k); g.save(); g.translate(W / 2, H * 0.47); g.strokeStyle = '#7ee8ff'; g.fillStyle = '#7ee8ff'; g.lineWidth = 14; g.lineCap = 'round'; g.globalAlpha = k;
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + 0.2, r0 = 330, r1 = 330 + 110 * k; g.beginPath(); g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); g.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); g.stroke(); g.beginPath(); g.moveTo(Math.cos(a) * (r1 + 30), Math.sin(a) * (r1 + 30)); g.lineTo(Math.cos(a + 0.09) * r1, Math.sin(a + 0.09) * r1); g.lineTo(Math.cos(a - 0.09) * r1, Math.sin(a - 0.09) * r1); g.fill(); } g.restore(); }
  if (ov.stamp) { const k = clamp(ov.stamp.k); const s = lerp(2.4, 1, eo(k)); g.save(); g.translate(W / 2, H * 0.3); g.rotate(-0.16); g.scale(s, s); g.globalAlpha = clamp(k * 2); g.font = '130px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(ov.stamp.text).width;
    g.lineWidth = 14; g.strokeStyle = '#e8202a'; g.strokeRect(-w / 2 - 30, -90, w + 60, 180); g.fillStyle = '#e8202a'; g.fillText(ov.stamp.text, 0, 6); g.restore(); }
  if (inShot && sh && !window.NOCAP) { const w = (sh.words || []).find((x) => t >= x.s - 0.03 && t < x.e + 0.12) || null; if (w) { const k = seg(t, w.s - 0.03, w.s + 0.09); const sc = 0.82 + 0.18 * backOut(k); g.save(); g.translate(W / 2, H * (ov.capY || 0.79)); g.scale(sc, sc); g.font = '800 84px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 16; g.strokeStyle = 'rgba(0,0,0,0.9)'; const txt = w.w.replace(/[.,!?…"]+$/g, '').replace(/^"/, ''); g.strokeText(txt, 0, 0); g.fillStyle = '#ffffff'; g.fillText(txt, 0, 0); g.restore(); } }
}


// depth gauge: a tall bar on the left with real markers and the sub as a dot; number box on top right
const DMARK = [[200, 'SUNLIGHT ENDS', '#7ee8ff'], [2000, 'SPERM WHALE', '#c8d0dc'], [3800, 'TITANIC', '#ffcf2e'], [8336, 'SNAILFISH', '#ff9ac8'], [10935, 'BOTTOM', '#ff6a3a']];
function drawDepth(g, t, m) {
  const x = 92, y0 = H * 0.30, y1 = H * 0.58, yy = (d) => y0 + (y1 - y0) * d / 10935; g.save();
  const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, '#5ac8ff'); gr.addColorStop(0.1, '#1a5aa8'); gr.addColorStop(0.3, '#08162e'); gr.addColorStop(1, '#020408');
  g.fillStyle = 'rgba(10,14,24,0.6)'; g.beginPath(); g.roundRect(x - 34, y0 - 30, 68, y1 - y0 + 60, 30); g.fill(); g.fillStyle = gr; g.beginPath(); g.roundRect(x - 16, y0, 32, y1 - y0, 14); g.fill();
  g.font = '26px Anton'; g.textBaseline = 'middle'; g.textAlign = 'left';
  for (const [d, n, c] of DMARK) { const y = yy(d); g.fillStyle = c; g.fillRect(x + 18, y - 2, 18, 4); if (Math.abs(m - d) < 600 || m >= d) { g.lineWidth = 6; g.strokeStyle = '#111'; g.strokeText(n, x + 42, y); g.fillText(n, x + 42, y); } }
  const yd = yy(clamp(m, 0, 10935)); g.fillStyle = '#f2c230'; g.strokeStyle = '#111'; g.lineWidth = 4; g.beginPath(); g.arc(x, yd, 17, 0, 7); g.fill(); g.stroke();
  const bx = W - 200, by = H * 0.375; g.fillStyle = 'rgba(10,14,24,0.72)'; g.beginPath(); g.roundRect(bx - 150, by - 70, 300, 140, 26); g.fill(); g.textAlign = 'center'; g.font = '32px Anton'; g.fillStyle = '#aab4c4'; g.fillText('DEPTH', bx, by - 36); g.font = '64px Anton'; g.fillStyle = '#ffcf2e'; g.fillText(Math.round(m).toLocaleString('en-GB') + ' M', bx, by + 18);
  g.restore();
}
// Everest dropped into the trench: 8,849 m mountain, 2,086 m of water left above its peak
function drawEverest(g, t, k) {
  const cx = W / 2, top = H * 0.17, bot = H * 0.6, hh = bot - top, yy = (d) => top + hh * d / 10935; g.save(); g.globalAlpha = clamp(k * 2);
  g.fillStyle = 'rgba(8,12,24,0.82)'; g.beginPath(); g.roundRect(cx - 420, top - 70, 840, hh + 130, 34); g.fill();
  const wg = g.createLinearGradient(0, top, 0, bot); wg.addColorStop(0, '#2e9ad8'); wg.addColorStop(1, '#04122a'); g.fillStyle = wg; g.beginPath(); g.moveTo(cx - 360, top); g.lineTo(cx + 360, top); g.lineTo(cx + 170, bot); g.lineTo(cx - 170, bot); g.closePath(); g.fill();
  const drop = eo(clamp(k)); const peak = yy(10935 - 8849) - (1 - drop) * 500; g.fillStyle = '#e8eef4'; g.beginPath(); g.moveTo(cx - 165, bot - (1 - drop) * 500); g.lineTo(cx, peak); g.lineTo(cx + 165, bot - (1 - drop) * 500); g.closePath(); g.fill(); g.fillStyle = '#8a8e96'; g.beginPath(); g.moveTo(cx - 165, bot - (1 - drop) * 500); g.lineTo(cx - 50, peak + 120); g.lineTo(cx, peak + 60); g.lineTo(cx + 60, peak + 140); g.lineTo(cx + 165, bot - (1 - drop) * 500); g.closePath(); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '50px Anton'; g.lineWidth = 9; g.strokeStyle = '#111'; g.strokeText('EVEREST 8,849 M', cx, peak + 200); g.fillStyle = '#ffffff'; g.fillText('EVEREST 8,849 M', cx, peak + 200);
  if (k > 0.8) { const a = clamp((k - 0.8) * 5); g.globalAlpha = a; g.strokeStyle = '#5cff7a'; g.lineWidth = 8; g.beginPath(); g.moveTo(cx + 300, top + 6); g.lineTo(cx + 300, peak); g.moveTo(cx + 280, top + 6); g.lineTo(cx + 320, top + 6); g.moveTo(cx + 280, peak); g.lineTo(cx + 320, peak); g.stroke(); g.font = '64px Anton'; g.strokeStyle = '#111'; g.lineWidth = 10; g.strokeText('2 KM', cx + 210, (top + peak) / 2); g.fillStyle = '#5cff7a'; g.fillText('2 KM', cx + 210, (top + peak) / 2); }
  g.globalAlpha = 1; g.font = '44px Anton'; g.fillStyle = '#aab4c4'; g.fillText('MARIANA TRENCH 10,935 M', cx, top - 32); g.restore();
}
// the found phone, big on screen: 1% battery, then the message from Mum
function drawPhone(g, t, o) {
  const s = backOut(clamp(o.k)); g.save(); g.translate(W / 2, H * 0.47); g.scale(s, s); g.rotate(-0.04);
  g.fillStyle = '#111318'; g.beginPath(); g.roundRect(-250, -470, 500, 940, 70); g.fill(); const gr = g.createLinearGradient(0, -440, 0, 440); gr.addColorStop(0, '#3a6ad8'); gr.addColorStop(1, '#8a3ad8'); g.fillStyle = gr; g.beginPath(); g.roundRect(-226, -446, 452, 892, 54); g.fill();
  g.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = 0; i < 6; i++) { g.save(); g.translate(-226 + hash(i + 900) * 452, -446 + hash(i + 901) * 892); g.rotate(hash(i + 902) * 3); g.fillRect(0, 0, 160, 3); g.restore(); } // scratches
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.font = '800 120px Inter'; g.fillText('16:42', 0, -300);
  if (o.batt) { const bk = 0.6 + 0.4 * Math.sin(t * 9); g.globalAlpha = bk; g.strokeStyle = '#fff'; g.lineWidth = 8; g.strokeRect(-90, -170, 160, 74); g.fillRect(72, -150, 14, 34); g.fillStyle = '#ff3b3b'; g.fillRect(-82, -162, 12, 58); g.globalAlpha = 1; g.font = '80px Anton'; g.fillStyle = '#ff3b3b'; g.fillText('1%', 0, -40); }
  if (o.msg) { const m = backOut(clamp(o.mk)); g.save(); g.translate(0, 170); g.scale(m, m); g.fillStyle = 'rgba(255,255,255,0.96)'; g.beginPath(); g.roundRect(-210, -120, 420, 240, 32); g.fill(); g.textAlign = 'left'; g.fillStyle = '#111'; g.font = '800 46px Inter'; g.fillText(o.from ? 'Mum' : 'New message', -180, -70); g.font = '20px Inter'; g.fillStyle = '#666'; g.textAlign = 'right'; g.fillText('now', 180, -70);
    if (o.bins) { g.textAlign = 'left'; g.fillStyle = '#111'; g.font = '800 40px Inter'; g.fillText('Did you take', -180, 0); g.fillText('the bins out?', -180, 56); } g.restore(); }
  g.restore();
}

// Earth cross-section: UK on top, New Zealand at the bottom, a dot for the jumper. small (corner) or big (centre).
function drawCut(g, t, c) {
  const big = !!c.big, R = big ? 250 : 120, cx = big ? W / 2 : 175, cy = big ? H * 0.43 : H * 0.375; g.save();
  if (!big) { g.fillStyle = 'rgba(10,14,24,0.6)'; g.beginPath(); g.arc(cx, cy, R + 22, 0, 7); g.fill(); }
  for (const [r, col] of [[1, '#6b5a4a'], [0.985, '#b8461c'], [0.55, '#ff8a1a'], [0.19, '#fff0b0']]) { g.fillStyle = col; g.beginPath(); g.arc(cx, cy, R * r, 0, 7); g.fill(); }
  g.strokeStyle = '#111'; g.lineWidth = big ? 12 : 6; g.beginPath(); g.moveTo(cx, cy - R); g.lineTo(cx, cy + R); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = big ? 4 : 2; g.setLineDash([10, 10]); g.beginPath(); g.moveTo(cx, cy - R); g.lineTo(cx, cy + R); g.stroke(); g.setLineDash([]);
  const y = cy - R + 2 * R * clamp(c.pos); g.fillStyle = '#ffffff'; g.strokeStyle = '#111'; g.lineWidth = 5; g.beginPath(); g.arc(cx, y, big ? 26 : 13, 0, 7); g.fill(); g.stroke();
  g.font = `${big ? 54 : 30}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = big ? 10 : 6; g.strokeStyle = '#111';
  for (const [txt, yy, col] of [['UK', cy - R - (big ? 40 : 24), '#ffffff'], ['NEW ZEALAND', cy + R + (big ? 40 : 24), '#5cff7a']]) { g.strokeText(txt, cx, yy); g.fillStyle = col; g.fillText(txt, cx, yy); }
  if (c.pull) { g.strokeStyle = '#7ee8ff'; g.lineWidth = big ? 10 : 6; const ay = y - (big ? 40 : 22); g.beginPath(); g.moveTo(cx + (big ? 50 : 26), y); g.lineTo(cx + (big ? 50 : 26), ay - 20); g.stroke(); }
  if (c.trips) { g.font = '64px Anton'; g.lineWidth = 12; const s = `ROUND TRIP #${c.trips}`; g.strokeText(s, cx, cy + R + 108); g.fillStyle = '#ffcf2e'; g.fillText(s, cx, cy + R + 108); }
  g.restore();
}
function drawEndCard(k) {
  const g = ctx; g.fillStyle = `rgba(8,12,24,${0.78 * k})`; g.fillRect(0, 0, W, H);
  const s = backOut(clamp(k * 1.2)); g.save(); g.translate(W / 2, H * 0.5); g.scale(s, s); g.globalAlpha = clamp(k * 2);
  g.drawImage(logoImg, -150, -420, 300, 300);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 62px Inter'; g.fillStyle = '#fff'; g.fillText('Watch the full video', 0, -40); g.fillText('on our YouTube channel', 0, 40);
  g.font = '96px Anton'; g.lineWidth = 12; g.strokeStyle = '#111'; g.strokeText('STORMI EXPLAIN EVERYTHING', 0, 170); g.fillStyle = '#ffcf2e'; g.fillText('STORMI EXPLAIN EVERYTHING', 0, 170);
  g.restore(); g.globalAlpha = 1;
}

// ---------- frame ----------
function resetFrame() {
  for (const c of Object.values(chars)) { c.root.visible = false; c.body.scale.setScalar(c.s); }
  me.root.visible = false; me.root.rotation.set(0, 0, 0); me.held = null;
  cheetah.root.visible = false; concorde.root.visible = false; dog.root.visible = false; props.book.visible = false; props.roomLight.intensity = 0; SNOW = 0;
  props.surf.visible = false; props.deep.visible = false; props.sub.visible = false; props.whale.visible = false; props.titanic.visible = false; props.fish.visible = false; props.phone.visible = false; props.cable.visible = false;
  props.splash.forEach((s) => (s.visible = false)); props.snow.forEach((s) => (s.visible = false)); props.bub.forEach((s) => (s.visible = false)); props.puff.forEach((s) => (s.visible = false));
  props.bedPhone.visible = false; props.bedPhone.scale.setScalar(1); props.phGlow.intensity = 0; props.wLight.intensity = 0; props.tLight.intensity = 0; props.arm.rotation.x = 0; props.cupGhost.visible = false; props.cup.scale.set(1, 1, 1); props.basket.visible = true; props.spot.intensity = 0; props.inLight.intensity = 0; props.subLamp.emissiveIntensity = 0;
  camera.near = 0.05;
}
window.__dbg = () => ({ sun, scene, renderer });
export function renderAt(t) {
  window.__chars = chars; window.__cam = camera;
  const shots = TIMING.shots; let i = shots.findIndex((s, j) => t < (shots[j + 1] ? shots[j + 1].start : Infinity)); if (i < 0) i = shots.length - 1;
  const sh = shots[i], next = shots[i + 1]; const st = i === 0 ? 0 : sh.start, en = next ? next.start : sh.end + END_CARD;
  resetFrame(); SHOTS[i]((en - st) * 0.5, en - st, { ...sh, start: st }, st + (en - st) * 0.5);
  const tgt = camTarget.clone(); tgt.x = Math.round(tgt.x); tgt.z = Math.round(tgt.z); tgt.y = 0;
  resetFrame(); const ov = SHOTS[i](t - st, en - st, { ...sh, start: st }, t) || {}; if (window.__DBGCAM) eval(window.__DBGCAM);
  scene.children.forEach((m) => { if (m.material === skyMat) m.position.copy(camera.position); });
  for (const c of Object.values(chars)) if (c.root.visible) clampArms(c);
  sun.target.position.copy(tgt);
  if (false) { const el = Math.sin(SUNA); const dir = V(Math.cos(SUNA), el, -0.32).normalize(); props.sunBall.visible = el > -0.12; props.sunBall.position.copy(camera.position).add(dir.clone().multiplyScalar(520)); const ld = V(dir.x, Math.max(0.12, dir.y), dir.z + 0.25).normalize(); sun.position.copy(tgt).add(ld.multiplyScalar(30)); }
    else sun.position.copy(tgt).add(V(-10, 18, 9));
  fill.target.position.copy(tgt); fill.position.copy(tgt).add(V(14, 10, 12));
  props.stars.material.opacity = NIGHT; props.stars.visible = NIGHT > 0.05;
  for (const c of props.clouds) { c.userData.x0 ??= c.position.x; c.position.x = ((c.userData.x0 + 140 + t * 0.6) % 280) - 140; }
  if (bokeh) { const f = camera.position.distanceTo(camTarget); bokeh.uniforms.focus.value = f; bokeh.uniforms.aperture.value = 0.0022 / Math.max(1, f / 4); }
  if (Q.get('fx') === '0') renderer.render(scene, camera); else composer.render();
  ctx.drawImage(glc, 0, 0, W, H);
  drawOverlay(t, ov, sh, true);
  const lastEnd = shots[shots.length - 1].vo_end ?? shots[shots.length - 1].end; if (t > lastEnd + 0.6) drawEndCard(seg(t, lastEnd + 0.6, lastEnd + 1.2));
  if (!window.NOCAP) { ctx.globalAlpha = 0.85; ctx.drawImage(logoImg, W - 60 - 150, 230, 150, 150); ctx.globalAlpha = 1; }
}

window.renderThumb = (v = 1) => {
  resetFrame(); const t = 1.3; deep(10935, t, true); const p = up(0, 1.95, 0); const k = subAt(p, 0.35, 'shock', t); k.armL.rotation.set(-0.7, 0, -0.9); k.armR.rotation.set(-0.7, 0, 0.9);
  props.bedPhone.visible = true; props.phGlow.intensity = 3; props.bedPhone.position.copy(up(-0.75, 0.6, 4.4)); props.bedPhone.rotation.set(1.1, 0.3, 0.1); props.bedPhone.scale.setScalar(1.6); cupScale(0.9);
  k.root.updateMatrixWorld(true); face(k, 'scream'); cam(p.clone().add(V(0.5, -1.0, 6.6)), p.clone().add(V(0, -0.15, 0)), 58);
  const tg = p.clone(); sun.target.position.copy(tg); sun.position.copy(tg).add(V(-10, 18, 9));
  scene.children.forEach((m) => { if (m.material === skyMat) m.position.copy(camera.position); });
  if (bokeh) { bokeh.uniforms.focus.value = 6.5; bokeh.uniforms.aperture.value = 0.0006; }
  composer.render(); ctx.drawImage(glc, 0, 0, W, H);
};
