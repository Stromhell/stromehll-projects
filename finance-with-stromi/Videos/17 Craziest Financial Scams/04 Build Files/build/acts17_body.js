/* ---------- Finance 17 (The Scam Machine) shot functions ---------- */
const terms = (t, d, L, list) => list.map(([lab, q, x, y, st, hold]) => { const a = ph(L, q, 0.6); return T(lab, x, y, span(t, a, Math.min(d - 0.25, a + (hold || 5.5))), st || YT); });
const inkStamp = (t, a, word, cx, cy, col) => x => { if (t < a) return; const k = k01(t, a, a + 0.18), fade = 1 - k01(t, a + 2.6, a + 3.1); if (fade <= 0) return; const sc = 1.6 - 0.6 * E(k); x.save(); x.globalAlpha = 0.9 * fade; x.translate(cx, cy); x.rotate(-0.12); x.scale(sc, sc);
  const c = col || '#c2372d'; x.font = `${word.length > 12 ? 28 : 40}px ${HAND}`; const w = Math.max(260, x.measureText(word).width + 60); x.strokeStyle = c; x.lineWidth = 7; x.strokeRect(-w / 2, -46, w, 92); x.lineWidth = 3; x.strokeRect(-w / 2 + 12, -36, w - 24, 72); x.fillStyle = c; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(word, 0, 2); x.restore(); };
const yearTag = (t, d, y, px, py) => T(y, px || 120, py || 36, span(t, 0.3, d - 0.3), BT);
const sep = k => x => { if (k <= 0) return; x.save(); x.globalCompositeOperation = 'multiply'; x.globalAlpha = 0.18 * k; x.fillStyle = '#c89a5a'; x.fillRect(0, 0, W, H); x.restore(); };
const cool = k => x => { x.save(); x.globalCompositeOperation = 'multiply'; x.globalAlpha = 0.12 * k; x.fillStyle = '#6a8ab0'; x.fillRect(0, 0, W, H); x.restore(); };
const camSeq = (s, t, d, seq) => { const z = s.z0 || 0; let i = 0; while (i < seq.length - 1 && t >= seq[i + 1][0]) i++; const [a, A, B] = seq[i]; const b = i < seq.length - 1 ? seq[i + 1][0] : d; const zz = q => [[q[0][0], q[0][1], q[0][2] + z], [q[1][0], q[1][1], q[1][2] + z]]; cl(s, k01(t, a, b), zz(A), zz(B)); };
const act = (s, key, x, dz, o, t, L, who, h) => sp(s, key, x, (s.z0 || 0) + dz, Object.assign({ view: 'q' }, o), t, L, who, h || 1.7);
const spk = (L, who, n) => lineAt(L, who, n).t0;
// lever badge: which lever of the Scam Machine this scam pulls (top-right, brass)
const LEVN = ['TOO-GOOD RETURNS', 'A FAMOUS FACE', 'A SECRET EDGE', 'HURRY', 'NOBODY CHECKS THE VAULT'];
const lever = (t, a, n, b) => x => { const s = span(t, a, b || a + 4.5); if (s <= 0.01) return; x.save(); x.translate(1080, 640); x.scale(s, s); x.rotate(-0.03); x.fillStyle = 'rgba(0,0,0,0.4)'; x.fillRect(-176, -36, 360, 80); x.fillStyle = '#b8913a'; x.fillRect(-180, -42, 360, 80); x.strokeStyle = '#5a4422'; x.lineWidth = 4; x.strokeRect(-174, -36, 348, 68);
  x.fillStyle = '#2a1e16'; x.beginPath(); x.arc(-140, 0, 22, 0, TAU); x.fill(); x.save(); x.translate(-140, 0); x.rotate(-0.6 + 0.9 * E(k01(t, a + 0.2, a + 0.6))); x.fillStyle = '#e8e0d0'; x.fillRect(-4, -34, 8, 34); x.fillStyle = n === 5 ? '#c2372d' : '#f4efe6'; x.beginPath(); x.arc(0, -36, 9, 0, TAU); x.fill(); x.restore();
  x.fillStyle = '#2a1e16'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.font = `18px ${HAND}`; x.fillText('LEVER ' + n, -104, -14); x.font = `${LEVN[n - 1].length > 16 ? 20 : 26}px ${HAND}`; x.fillText(LEVN[n - 1], -104, 12); x.restore(); };
// headline paper flying at camera
const paperFly = (t, a, head, sub, b) => x => { if (t < a || t > (b || 1e9)) return; const k = E(k01(t, a, a + 0.6)); const fade = b ? 1 - k01(t, b - 0.4, b) : 1; x.save(); x.globalAlpha = fade; x.translate(W / 2, H / 2 + 30); x.rotate((1 - k) * 1.2 - 0.05); x.scale(0.2 + 0.8 * k, 0.2 + 0.8 * k);
  x.fillStyle = 'rgba(0,0,0,0.4)'; x.fillRect(-300, -170, 620, 360); x.fillStyle = '#efe6d2'; x.fillRect(-310, -180, 620, 360); x.fillStyle = '#1e1612'; x.font = `22px ${HAND}`; x.textAlign = 'center'; x.fillText('THE DAILY PAPER (illustration)', 0, -150); x.fillRect(-290, -136, 580, 4); x.font = `${head.length > 24 ? 40 : 52}px ${HAND}`; x.fillText(head, 0, -86); if (sub) { x.font = `24px ${HAND}`; x.fillStyle = '#4a3a2a'; x.fillText(sub, 0, -40); }
  x.fillStyle = 'rgba(30,22,18,0.25)'; for (let y = -10; y < 160; y += 18) { x.fillRect(-280, y, 260, 7); x.fillRect(20, y, 260, 7); } x.restore(); };
const bigWord = (t, a, b, txtS, cx, cy, col, size) => x => { const s = span(t, a, b); if (s <= 0.01) return; x.save(); x.translate(cx, cy); x.scale(s, s); x.rotate(-0.04); x.font = `${size || 64}px ${HAND}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 10; x.strokeStyle = '#1e1612'; x.strokeText(txtS, 0, 0); x.fillStyle = col || '#f2c83a'; x.fillText(txtS, 0, 0); x.restore(); };
// 2D panel helper (paper card with shadow)
const panel = (x, cx, cy, w, h, k, fill) => { x.translate(cx, cy); x.scale(k, k); x.fillStyle = 'rgba(0,0,0,0.38)'; x.fillRect(-w / 2 + 8, -h / 2 + 10, w, h); x.fillStyle = fill || '#efe4cf'; x.fillRect(-w / 2, -h / 2, w, h); x.strokeStyle = '#1e1612'; x.lineWidth = 4; x.strokeRect(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12); };
const htx = (x, s, px, py, size, col, al) => { x.font = `${size}px ${HAND}`; x.fillStyle = col || '#1e1612'; x.textAlign = al || 'center'; x.textBaseline = 'middle'; x.fillText(s, px, py); };
// coupon stacks: needed vs existed
const couponFx = (t, a, b) => x => { const k = span(t, a, b); if (k <= 0.01) return; x.save(); panel(x, 400, 400, 520, 520, k, '#f3ead2'); const g = E(k01(t, a + 0.3, a + 3.5));
  for (let i = 0; i < 36 * g; i++) { x.fillStyle = i % 2 ? '#d8c8a0' : '#cdbb8e'; x.fillRect(-170, 200 - i * 11, 120, 9); } x.fillStyle = '#c2372d'; for (let i = 0; i < 1; i++) x.fillRect(60, 200 - i * 11, 120, 9);
  htx(x, '~160,000,000', -110, -230, 30, '#1e1612'); htx(x, 'NEEDED', -110, -200, 22, '#4a3a2a'); htx(x, '~27,000', 120, 150, 30, '#c2372d'); htx(x, 'EXISTED', 120, 178, 22, '#4a3a2a'); x.restore(); };
// pump and dump balloon
const pumpFx = (t, a, b, pins) => x => { const k = span(t, a, b); if (k <= 0.01) return; x.save(); panel(x, 640, 360, 820, 520, k, '#f3ead2'); const [p1, p2, p3] = pins;
  const sz = t < p2 ? 30 + 150 * E(k01(t, p1, p2)) : t < p3 ? 180 : 0; htx(x, 'A TINY STOCK', -280, -210, 26); x.fillStyle = '#4a3a2a'; x.fillRect(-380, 200, 760, 6);
  if (t < p3 + 0.01) { x.strokeStyle = '#1e1612'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 200); x.lineTo(0, 40 - sz * 0.2); x.stroke(); x.fillStyle = '#c2372d'; x.beginPath(); x.ellipse(0, -sz * 0.6, sz * 0.8, sz, 0, 0, TAU); x.fill(); x.strokeStyle = '#1e1612'; x.lineWidth = 5; x.stroke(); htx(x, '$', 0, -sz * 0.6, sz * 0.8, '#f3ead2'); }
  else { const r = RH.rng(5); for (let i = 0; i < 40; i++) { const tt = t - p3; x.fillStyle = ['#c2372d', '#f2c83a', '#efe4cf'][i % 3]; x.fillRect(-300 + r() * 600, -200 + tt * (100 + r() * 200), 12, 8); } htx(x, 'POP', 0, -60, 90, '#c2372d'); }
  htx(x, t < p1 ? '1. INSIDERS BUY CHEAP' : t < p2 ? '2. PHONE CALLS PUMP THE PRICE' : t < p3 ? '3. INSIDERS SELL AT THE TOP' : 'LAST BUYERS HOLD THE AIR', 0, 160, 34, '#1e1612'); x.restore(); };
// smooth vs jagged lines (2D)
const linesFx = (t, a, b) => x => { const k = span(t, a, b); if (k <= 0.01) return; x.save(); panel(x, 640, 330, 780, 420, k); const g = E(k01(t, a + 0.3, a + 3)); x.lineWidth = 6; x.strokeStyle = '#8a8a8a'; x.beginPath(); for (let i = 0; i <= 80 * g; i++) { const px = -340 + 680 * i / 80, py = 80 - 120 * i / 80 + 70 * Math.sin(i * 0.7) * Math.cos(i * 0.23); i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke();
  x.lineWidth = 9; x.strokeStyle = '#3f9b5f'; x.beginPath(); for (let i = 0; i <= 80 * g; i++) { const px = -340 + 680 * i / 80, py = 140 - 280 * i / 80; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); htx(x, 'REAL MARKET', -200, 170, 26, '#6a6a6a'); htx(x, 'TOO SMOOTH', 230, -170, 30, '#3f9b5f'); x.restore(); };
// 1MDB money pipes
const pipesFx = (t, a, b) => x => { const k = span(t, a, b); if (k <= 0.01) return; x.save(); panel(x, 640, 360, 900, 500, k, '#eae2cf'); const fl = (t * 120) % 40;
  x.lineWidth = 46; x.strokeStyle = '#6a6e72'; x.beginPath(); x.moveTo(-400, -60); x.lineTo(380, -60); x.stroke(); x.beginPath(); x.moveTo(-40, -60); x.lineTo(-40, 160); x.lineTo(240, 160); x.stroke();
  x.setLineDash([16, 24]); x.lineDashOffset = -fl; x.lineWidth = 10; x.strokeStyle = '#3f9b5f'; x.beginPath(); x.moveTo(-400, -60); x.lineTo(380, -60); x.stroke(); x.beginPath(); x.moveTo(-40, -60); x.lineTo(-40, 160); x.lineTo(240, 160); x.stroke(); x.setLineDash([]);
  x.fillStyle = '#c2372d'; x.beginPath(); x.arc(-40, -60, 22, 0, TAU); x.fill(); htx(x, '$1 BILLION IN', -300, -120, 28); htx(x, 'JOINT VENTURE', 380, -120, 24, '#4a3a2a', 'right'); x.fillStyle = '#1e1612'; x.fillRect(240, 100, 170, 120); htx(x, 'GOOD STAR', 325, 145, 24, '#ffe0a0'); htx(x, '$700M', 325, 185, 30, '#f2c83a'); htx(x, 'US prosecutors say', -20, 230, 20, '#4a3a2a'); x.restore(); };
// FTX back door + token tower
const vaultFx = (t, a, b) => x => { const k = span(t, a, b); if (k <= 0.01) return; x.save(); panel(x, 640, 360, 900, 500, k, '#e8edf2'); x.fillStyle = '#6a6e72'; x.fillRect(-380, -180, 300, 340); htx(x, 'CUSTOMER MONEY', -230, -205, 24); x.fillStyle = '#8a8e92'; x.fillRect(-120, 40, 70, 120); htx(x, 'ALAMEDA ONLY', -85, 20, 16, '#c2372d');
  const r = RH.rng(3); for (let i = 0; i < 10; i++) { const p = ((t - a) * 0.4 + i / 10) % 1; const px = -80 + p * 460, py = 100 - Math.sin(p * Math.PI) * 60; x.fillStyle = '#6f9a6a'; x.fillRect(px - 16, py - 9, 32, 18); } x.fillStyle = '#2a2e36'; x.fillRect(260, 40, 140, 120); htx(x, 'RISKY BETS', 330, 80, 20, '#ffe0a0'); htx(x, 'HOUSES · DONATIONS', 330, 118, 14, '#ffe0a0'); htx(x, 'as testified at trial', 0, 220, 20, '#4a3a2a'); x.restore(); };
const tokenFx = (t, a, b, poke) => x => { const k = span(t, a, b); if (k <= 0.01) return; x.save(); panel(x, 640, 360, 700, 520, k, '#f3ead2'); const fall = t > poke ? E(k01(t, poke, poke + 1.2)) : 0;
  for (let i = 0; i < 7; i++) { x.save(); x.translate(-60 + fall * (i - 3) * 40, 150 - i * 44 + fall * i * 40); x.rotate(fall * (i % 2 ? 0.6 : -0.5)); x.fillStyle = i % 2 ? '#3f6bb0' : '#2f4d6b'; x.fillRect(-90, -20, 180, 40); htx(x, 'ALAMEDA', 0, 0, 18, '#f3ead2'); x.restore(); }
  x.save(); x.translate(160, 170); x.rotate(t * 0.5); x.fillStyle = '#d9a23a'; x.beginPath(); x.arc(0, 0, 50, 0, TAU); x.fill(); x.strokeStyle = '#1e1612'; x.lineWidth = 5; x.stroke(); htx(x, 'FTT', 0, 0, 30, '#1e1612'); x.restore(); htx(x, 'A TOKEN THEY MADE THEMSELVES', 0, -220, 26); x.restore(); };
// SCB: fake companies conveyor
const loanFx = (t, a, b) => x => { const k = span(t, a, b); if (k <= 0.01) return; x.save(); panel(x, 640, 330, 900, 360, k, '#f3ead2'); x.fillStyle = '#4a3a2a'; x.fillRect(-420, 80, 840, 14); const r = RH.rng(9); const names = ['A-Z Holdings', 'Sunny Co.', 'Lotus Ltd', 'Star 9', 'Pearl Inc', 'Dragon Co.'];
  for (let i = 0; i < 6; i++) { const p = ((t - a) * 0.18 + i / 6) % 1; const px = -420 + p * 840; x.fillStyle = '#d8c8a0'; x.fillRect(px - 50, 10, 100, 70); x.strokeStyle = '#1e1612'; x.lineWidth = 3; x.strokeRect(px - 50, 10, 100, 70); htx(x, names[i], px, 45, 15); if (p > 0.5) { x.save(); x.translate(px, 45); x.rotate(-0.2); x.strokeStyle = '#3f9b5f'; x.lineWidth = 4; x.strokeRect(-46, -16, 92, 32); htx(x, 'APPROVED', 0, 0, 16, '#3f9b5f'); x.restore(); } }
  htx(x, 'SHELL COMPANIES -> LOANS -> HER EMPIRE', 0, -120, 30); htx(x, 'as found by Vietnamese courts', 0, 140, 18, '#4a3a2a'); x.restore(); };
// phone message (2026)
const textFx = (t, a, b, del) => x => { const k = span(t, a, b); if (k <= 0.01) return; x.save(); x.translate(980, 360); x.scale(k, k); x.fillStyle = 'rgba(0,0,0,0.45)'; x.fillRect(-150, -250, 310, 510); x.fillStyle = '#16181c'; x.beginPath(); x.roundRect(-160, -260, 310, 510, 34); x.fill(); x.fillStyle = '#2a2e36'; x.fillRect(-145, -220, 280, 430);
  const gone = del && t > del ? E(k01(t, del, del + 0.5)) : 0; x.globalAlpha = 1 - gone; x.fillStyle = '#e8e8ec'; x.beginPath(); x.roundRect(-130, -180 + gone * -60, 250, 150, 18); x.fill(); htx(x, 'GUARANTEED 50%', -5, -145, 24, '#c2372d'); htx(x, 'IN 45 DAYS!', -5, -112, 24, '#1e1612'); htx(x, 'LIMITED SPOTS. ACT NOW', -5, -75, 16, '#4a4a50'); x.globalAlpha = 1;
  if (gone > 0) htx(x, 'DELETED', -5, 60, 34, '#3f9b5f'); x.restore(); };
// cash crates count (SCB) and two-number reveal
const crates = (t, a, b) => x => { const k = span(t, a, b); if (k <= 0.01) return; x.save(); x.translate(320, 470); x.scale(k, k); const n = Math.floor(clamp((t - a) * 6, 0, 24)); for (let i = 0; i < n; i++) { const cx = (i % 6) * 64, cy = -Math.floor(i / 6) * 46; x.fillStyle = '#a87a48'; x.fillRect(cx, cy, 60, 42); x.strokeStyle = '#1e1612'; x.lineWidth = 3; x.strokeRect(cx, cy, 60, 42); htx(x, '₫', cx + 30, cy + 21, 22, '#3f6b4f'); } x.restore(); };
const fadeIn = (t, a) => x => { const f = 1 - k01(t, 0, a); if (f > 0) { x.save(); x.globalAlpha = f; x.fillStyle = '#060504'; x.fillRect(0, 0, W, H); x.restore(); } };
const quick = c => (s, t, d) => camSeq(s, t, d, [[0, c[0], c[1]]]);
// standard two-shot camera relative to z0: wide then a push
const C2 = (x0, y0, z0, lx, ly, lz) => [[x0, y0, z0], [lx, ly, lz]];
const queue = (s, t, z0, z1, x, n, d) => { for (let i = 0; i < n; i++) { const k = QX[i % QX.length]; const z = z0 + (z1 - z0) * i / (n - 1); sp(s, k + '_' + i, x + (i % 2 ? 0.25 : -0.1), z, { view: 'q', dir: -1, expr: i % 3 ? 'neutral' : 'happy', seed: i, look: [-0.3, 0] }, t, null, null, 1.6 + (i % 3) * 0.08); } };
// crowd keys are new per index: map 'qxN_i' -> character qxN
for (let a = 0; a < QX.length; a++) for (let b = 0; b < 24; b++) CH['qx' + a + '_' + b] = CH['qx' + a];

/* ================= ACT 0: COLD OPEN ================= */
ACTS[0] = [
  { id: 'S01', f(t, d, L) { const s = getSet('boston17'); hideCards(s, QX.map((k, i) => k + '_' + i).concat(['newsboy', 'gus20', 'kid'])); const pp = spk(L, 'PIP'), gq = spk(L, 'GUS'), dq = spk(L, 'DOT'), g2 = spk(L, 'GUS', 1);
      queue(s, t, -8, 1.5, -2.6, 8);
      sp(s, 'gus20', -2.2, 3.0, { view: 'q', dir: 1, expr: t > g2 ? 'sly' : t > dq ? 'surprised' : 'happy', arms: [HOLD, t > gq && t < dq ? UP : null] }, t, L, 'GUS', 1.8);
      sp(s, 'kid', -0.8, 3.4, { view: 'q', dir: -1, expr: t > dq ? 'sly' : 'neutral', arms: [null, t > dq && t < g2 ? POINT : null] }, t, L, 'DOT', 1.1);
      const px = lerp(3.5, -1.0, E(k01(t, 0, Math.max(pp + 3, 3.5)))); sp(s, 'newsboy', px, 1.2, t < pp + 3 ? { view: 'side', dir: -1, expr: 'happy', anim: 'walk', arms: [UP, null] } : { view: 'q', dir: -1, expr: 'happy', arms: [UP, null] }, t, L, 'PIP', 1.25);
      camSeq(s, t, d, [[0, C2(2.2, 1.7, 9.5, -2.0, 1.4, -2), C2(1.4, 1.6, 7.8, -2.0, 1.3, -1)], [gq, C2(0.4, 1.5, 6.6, -1.6, 1.2, 3.0), C2(0.2, 1.45, 6.0, -1.5, 1.2, 3.1)], [g2, C2(-0.6, 1.4, 5.8, -2.1, 1.3, 3.0), C2(-0.8, 1.4, 5.5, -2.1, 1.3, 3.0)]]);
      return { scene: s.S, cam: s.C, post: posts(sep(0.8), fadeIn(t, 0.6)), tags: [yearTag(t, d, 'BOSTON, 1920', 130, 688), T('50% IN 45 DAYS', 640, 110, span(t, pp + 0.3, gq + 1.5), RT), T('BANK: 5% A YEAR', 640, 110, span(t, ph(L, 'five. a year'), dq + 1.5), BT)] }; } },
  { id: 'S02', f(t, d, L) { const s = getSet('ponzi17'); hideCards(s, ['charles', 'clerk', 'qx1_0', 'qx2_1']); const n2 = spk(L, 'N', 1);
      act(s, 'charles', 0.3, 3.7, { view: 'front', expr: 'sly', arms: [HOLD, t > 2 ? WAVE : null] }, t, L, null, 1.6); act(s, 'clerk', -1.5, 3.5, { view: 'q', dir: 1, expr: 'surprised', arms: [HOLD, HOLD] }, t, L, null, 1.6);
      act(s, 'qx1_0', 1.9, 5.0, { view: 'back', expr: 'happy', arms: [UP, null] }, t, L, null, 1.7); act(s, 'qx2_1', -2.0, 5.2, { view: 'qback', expr: 'happy' }, t, L, null, 1.6);
      s.piles.forEach((p, i) => p.scale.setScalar(1 + 0.6 * E(k01(t, i * 2, i * 2 + 6))));
      camSeq(s, t, d, [[0, C2(0.6, 1.7, 9.6, 0, 1.4, 3.6), C2(0.2, 1.6, 8.6, 0, 1.4, 3.6)], [n2, C2(-1.0, 1.55, 7.8, 0, 1.4, 3.6), C2(-0.6, 1.55, 7.2, 0, 1.4, 3.6)]]);
      return { scene: s.S, cam: s.C, post: posts(sep(0.8)), tags: terms(t, d, L, [['~$250,000 IN A DAY', 'quarter of a million', 640, 110, GT, 5], ['50% PROFIT IN 45 DAYS', 'fifty percent', 640, 110, RT, 4], ['EARLY INVESTORS GOT PAID', 'really got paid', 640, 175, YT, 3]]) }; } },
  { id: 'S03', f(t, d, L) { const s = getSet('machine17'); hideCards(s, ['charles']); const n2 = spk(L, 'N', 1), sv = ph(L, 'seven of'); s.machine.userData.tick(t); s.machine.userData.levers.forEach((l, i) => l.rotation.x = 0.5 - (t > n2 + 2 + i * 0.5 ? 1.0 * E(k01(t, n2 + 2 + i * 0.5, n2 + 2.4 + i * 0.5)) : 0));
      s.machine.userData.gauge.userData.draw({ v: 0.2 + 0.6 * k01(t, 0, d) });
      act(s, 'charles', 1.8, 2.6, { view: 'q', dir: -1, expr: 'sly', arms: [t > 1 && t < n2 ? POINT : null, null] }, t, L, null, 1.6);
      camSeq(s, t, d, [[0, C2(0, 1.7, 8.0, 0, 1.5, 1.8), C2(0, 1.6, 6.4, 0, 1.4, 1.8)], [n2, C2(-1.8, 1.4, 5.2, 0, 1.2, 1.8), C2(-1.2, 1.3, 4.6, 0, 1.1, 1.9)], [sv, C2(0, 1.2, 4.6, 0, 0.9, 1.9), C2(0, 1.1, 4.0, 0, 0.85, 1.9)]]);
      return { scene: s.S, cam: s.C, post: posts(sep(0.5)), tags: terms(t, d, L, [['NEW MONEY IN', 'went in the top', 300, 110, GT, 4], ['= OLD PEOPLE\'S "PROFITS"', 'old people', 980, 110, RT, 4], ['7 SCAMS · 5 LEVERS', 'seven of', 640, 110, YT, 6]]) }; } },
  { id: 'S04', card: 'The Craziest Financial Scams In History', sub: 'One machine, a hundred years, billions gone', dur: 4.0 },
];
/* ================= ACT 1: THE COUPON ================= */
ACTS[1] = [
  { id: 'S05', card: '1. The Stamp That Fooled Boston' },
  { id: 'S06', f(t, d, L) { const s = getSet('ponzi17'); hideCards(s, ['charles', 'gus20']); const ch = spk(L, 'CHARLES'), g1 = spk(L, 'GUS');
      act(s, 'charles', 0.6, 3.8, { view: 'q', dir: -1, expr: 'sly', arms: [UP, null] }, t, L, 'CHARLES', 1.6); act(s, 'gus20', -1.1, 5.0, { view: 'qback', dir: 1, expr: t > g1 ? 'happy' : 'neutral', arms: [HOLD, null] }, t, L, 'GUS', 1.8);
      camSeq(s, t, d, [[0, C2(0.4, 1.7, 9.2, 0.2, 1.6, 4.0), C2(0.3, 1.7, 8.8, 0.2, 1.6, 4.0)], [ch, C2(-1.6, 1.6, 8.6, 0, 1.4, 4.2), C2(-1.2, 1.6, 8.0, 0, 1.4, 4.2)]]);
      const cp = x => { const k = span(t, 0.5, ch - 0.3); if (k <= 0.01) return; x.save(); panel(x, 1010, 190, 440, 230, k, '#e8dcc0'); htx(x, 'INTERNATIONAL REPLY COUPON', 0, -80, 24); x.strokeStyle = '#3f6b4f'; x.lineWidth = 4; x.strokeRect(-180, -55, 360, 100); htx(x, 'BUY IN ITALY', 0, -25, 20, '#3f6b4f'); htx(x, 'SWAP FOR STAMPS IN THE USA', 0, 15, 20, '#3f6b4f'); htx(x, 'cheap there, worth more here', 0, 80, 18, '#4a3a2a'); x.restore(); };
      return { scene: s.S, cam: s.C, post: posts(sep(0.8), cp), tags: [] }; } },
  { id: 'S07', f(t, d, L) { const s = getSet('ponzi17'); hideCards(s, ['charles']); const n2 = spk(L, 'N', 1); act(s, 'charles', 1.6, 3.8, { view: 'q', dir: -1, expr: t > n2 ? 'sly' : 'neutral', arms: [CHIN, null] }, t, L, null, 1.6);
      camSeq(s, t, d, [[0, C2(0.6, 1.7, 8.6, 0.3, 1.5, 3.8), C2(0.6, 1.65, 8.2, 0.3, 1.5, 3.8)], [n2 - 0.2, C2(2.6, 1.7, 8.6, 1.6, 1.5, 3.8), C2(2.4, 1.65, 7.8, 1.6, 1.5, 3.8)]]);
      return { scene: s.S, cam: s.C, post: posts(sep(0.8), couponFx(t, 0.4, n2 - 0.2), lever(t, n2 + 1.2, 1, n2 + 4.5), lever(t, n2 + 4.6, 3, d - 0.2)), tags: [] }; } },
  { id: 'S08', f(t, d, L) { const s = getSet('newsroom17'); hideCards(s, ['reporter', 'editor', 'gus20', 'newsboy']); const g = spk(L, 'GUS'), p = spk(L, 'PIP'), g2 = spk(L, 'GUS', 1);
      if (t < g) { act(s, 'reporter', -0.7, 4.9, { view: 'q', dir: 1, expr: 'sly', arms: [HOLD, null] }, t, L, null, 1.6); act(s, 'editor', 0.8, 4.9, { view: 'q', dir: -1, expr: 'surprised', arms: [UP, null] }, t, L, null, 1.7);
        camSeq(s, t, d, [[0, C2(0, 1.65, 9.0, 0, 1.45, 4.6), C2(0, 1.6, 8.2, 0, 1.45, 4.6)]]); }
      else { act(s, 'gus20', -0.7, 4.9, { view: 'q', dir: 1, expr: t > g2 ? 'happy' : 'neutral', arms: [HOLD, null] }, t, L, 'GUS', 1.8); act(s, 'newsboy', 0.7, 4.9, { view: 'q', dir: -1, expr: 'sly', arms: [null, POINT] }, t, L, 'PIP', 1.25);
        camSeq(s, t, d, [[g, C2(0.3, 1.45, 8.4, 0, 1.25, 4.9), C2(0.2, 1.4, 7.8, 0, 1.25, 4.9)]]); }
      return { scene: s.S, cam: s.C, post: posts(sep(0.8), paperFly(t, 1.2, 'PONZI SCHEME COLLAPSES', 'Auditor: he owes millions he does not have', g - 0.3)), tags: terms(t, d, L, [['BOSTON POST: PULITZER PRIZE', 'pulitzer', 640, 110, BT, 3.5]]) }; } },
  { id: 'S09', f(t, d, L) { const s = getSet('courthouse17'); hideCards(s, ['charles', 'agent']); act(s, 'charles', -1.6, 5.7, { view: 'q', dir: 1, expr: 'sly', arms: [WAVE, HOLD] }, t, L, null, 1.6); act(s, 'agent', -0.3, 5.5, { view: 'q', dir: -1, expr: 'neutral', arms: [HOLD, null] }, t, L, null, 1.75);
      camSeq(s, t, d, [[0, C2(-0.4, 1.8, 10.6, 0, 1.5, 3.4), C2(-0.2, 1.7, 9.6, 0, 1.5, 3.4)]]);
      return { scene: s.S, cam: s.C, post: posts(sep(0.8)), tags: terms(t, d, L, [['GUILTY PLEA: MAIL FRAUD', 'pleaded guilty', 640, 110, RT, 4], ['DEPORTED 1934', 'deported', 640, 110, BT, 3], ['DIED POOR, 1949', 'died poor', 640, 175, BT, 3]]) }; } },
];
/* ================= ACT 2: THE PHONE ROOM ================= */
ACTS[2] = [
  { id: 'S10', card: '2. The Phone Room' },
  { id: 'S11', f(t, d, L) { const s = getSet('phoneroom17'); hideCards(s, ['jordan', 'broker', 'broker2', 'qx5_2', 'qx1_3']); act(s, 'jordan', 0, 3.8, { view: 'front', expr: 'sly', arms: [CHEER, null] }, t, L, null, 1.75);
      act(s, 'broker', -1.5, 3.6, { view: 'q', dir: 1, expr: 'happy', arms: [HOLD, UP], seed: 1 }, t, L, null, 1.6); act(s, 'broker2', 1.9, 3.1, { view: 'q', dir: -1, expr: 'happy', arms: [HOLD, CHEER], seed: 2 }, t, L, null, 1.6);
      camSeq(s, t, d, [[0, C2(0, 1.8, 9.0, 0, 1.4, 3.0), C2(0, 1.6, 7.4, 0, 1.4, 3.4)]]);
      return { scene: s.S, cam: s.C, post: posts(), tags: [yearTag(t, d, 'LONG ISLAND, 1990s'), ...terms(t, d, L, [['PUMP AND DUMP', 'pump and dump', 640, 110, RT, 4]])] }; } },
  { id: 'S12', f(t, d, L) { const s = getSet('phoneroom17'); hideCards(s, ['broker']); act(s, 'broker', 1.8, 3.6, { view: 'q', dir: -1, expr: 'sly', arms: [HOLD, null] }, t, L, null, 1.6);
      const p1 = ph(L, 'step two'), p2 = ph(L, 'step three'), p3 = ph(L, 'collapses');
      camSeq(s, t, d, [[0, C2(1.0, 1.6, 7.4, 0.6, 1.4, 3.4), C2(0.8, 1.6, 7.0, 0.6, 1.4, 3.4)]]);
      return { scene: s.S, cam: s.C, post: posts(dim(0.25), pumpFx(t, 0.3, d - 0.2, [p1, p2, p3])), tags: [] }; } },
  { id: 'S13', f(t, d, L) { const b1 = spk(L, 'BROKER'), g1 = spk(L, 'GUS'), b3 = spk(L, 'BROKER', 2), nn = spk(L, 'N'); const leftGus = (t >= g1 && t < spk(L, 'BROKER', 1)) || (t >= spk(L, 'GUS', 1) && t < b3);
      let s; if (!leftGus && t < nn) { s = getSet('phoneroom17'); hideCards(s, ['broker']); act(s, 'broker', -1.2, 4.3, { view: 'front', expr: t > b3 ? 'scared' : 'sly', arms: [HOLD, null] }, t, L, 'BROKER', 1.6); camSeq(s, t, d, [[0, C2(-1.0, 1.55, 7.0, -1.2, 1.45, 4.3), C2(-1.1, 1.55, 6.5, -1.2, 1.45, 4.3)]]); }
      else { s = getSet('harrydesk17'); hideCards(s, ['gus90']); act(s, 'gus90', 0, 0.5, { view: 'front', expr: t > nn ? 'surprised' : 'happy', arms: [HOLD, null] }, t, L, 'GUS', 1.8); camSeq(s, t, d, [[0, C2(0.3, 1.5, 4.6, 0, 1.4, 1.4), C2(0.2, 1.5, 4.2, 0, 1.4, 1.4)]]); }
      return { scene: s.S, cam: s.C, post: posts(lever(t, nn + 0.4, 4, d - 0.2)), tags: [T('10 MINUTES!', 1060, 110, span(t, b1 + 1.5, g1 + 2), RT)] }; } },
  { id: 'S14', f(t, d, L) { const s = getSet('courthouse17'); hideCards(s, ['jordan', 'judge']); const n2 = spk(L, 'N', 1); act(s, 'jordan', -1.5, 5.7, { view: 'q', dir: 1, expr: 'sad', arms: [null, null] }, t, L, null, 1.75); act(s, 'judge', 0.6, 2.0, { view: 'front', expr: 'neutral', arms: [HOLD, null] }, t, L, null, 2.1);
      camSeq(s, t, d, [[0, C2(-0.4, 1.8, 10.6, 0, 1.5, 3.4), C2(-0.2, 1.7, 9.6, 0, 1.5, 3.4)]]);
      return { scene: s.S, cam: s.C, post: posts(inkStamp(t, 0.6, 'EXPELLED 1996', 980, 560)), tags: terms(t, d, L, [['GUILTY PLEA, 1999', 'pleaded guilty', 300, 110, RT, 4], ['4 YEARS · SERVED ~22 MONTHS', 'twenty two months', 640, 110, BT, 4], ['$110M RESTITUTION ORDER', 'hundred and ten million', 640, 175, GT, 4]]) }; } },
];
/* ================= ACT 3: MADOFF ================= */
ACTS[3] = [
  { id: 'S15', card: '3. The Most Trusted Man on Wall Street' },
  { id: 'S16', f(t, d, L) { const s = getSet('madoffoffice17'); hideCards(s, ['bernie', 'investor', 'qx4_4', 'qx7_5']); const n2 = spk(L, 'N', 1); s.chart.userData.draw({ k: 1 });
      act(s, 'bernie', 0, 1.45, { view: 'front', expr: 'neutral', arms: [CHIN, null] }, t, L, null, 1.7); act(s, 'investor', -1.7, 3.0, { view: 'q', dir: 1, expr: 'happy' }, t, L, null, 1.75); act(s, 'qx4_4', 1.7, 3.0, { view: 'q', dir: -1, expr: 'happy' }, t, L, null, 1.6); act(s, 'qx7_5', 2.5, 2.6, { view: 'q', dir: -1, expr: 'happy' }, t, L, null, 1.65);
      camSeq(s, t, d, [[0, C2(0, 1.75, 7.6, 0, 1.6, 1.7), C2(0, 1.7, 6.6, 0, 1.6, 1.7)], [n2, C2(1.6, 1.5, 6.6, 0, 1.4, 2.0), C2(1.2, 1.5, 6.0, 0, 1.4, 2.0)]]);
      return { scene: s.S, cam: s.C, post: posts(cool(0.6)), tags: terms(t, d, L, [['FIRM FOUNDED 1960', 'founded in 1960', 300, 110, BT, 4], ['EX-CHAIRMAN, NASDAQ', 'chairman', 980, 110, YT, 4], ['~1% A MONTH, EVERY MONTH', 'one percent a month', 640, 110, GT, 5]]) }; } },
  { id: 'S17', f(t, d, L) { const s = getSet('madoffoffice17'); hideCards(s, ['bernie', 'trader']); const nn = spk(L, 'N'); s.chart.userData.draw({ k: 1 });
      act(s, 'bernie', 0.5, 1.7, { view: 'q', dir: -1, expr: 'sly', arms: [null, null] }, t, L, 'BERNIE', 1.7); act(s, 'trader', -1.0, 3.2, { view: 'q', dir: 1, expr: t > spk(L, 'GUS', 1) ? 'surprised' : 'neutral', arms: [t < nn ? POINT : null, null] }, t, L, 'GUS', 1.8);
      camSeq(s, t, d, [[0, C2(-0.3, 1.6, 6.6, 0, 1.6, 1.4), C2(-0.2, 1.6, 6.0, 0, 1.6, 1.4)], [nn, C2(0, 2.0, 5.0, 0, 1.75, 0.2), C2(0, 1.95, 4.4, 0, 1.75, 0.2)]]);
      return { scene: s.S, cam: s.C, post: posts(cool(0.6), lever(t, ph(L, 'lever one'), 1, ph(L, 'lever two') - 0.1), lever(t, ph(L, 'lever two'), 2, d - 0.2)), tags: [] }; } },
  { id: 'S18', f(t, d, L) { const s = getSet('switch13'); hideCards(s, ['clerk', 'secclerk']); act(s, 'clerk', -1.0, 3.2, { view: 'q', dir: 1, expr: 'sly', arms: [HOLD, null] }, t, L, null, 1.6); act(s, 'secclerk', 1.0, 3.2, { view: 'q', dir: -1, expr: 'neutral', arms: [HOLD, HOLD] }, t, L, null, 1.6);
      camSeq(s, t, d, [[0, C2(0, 1.6, 7.6, 0, 1.3, 2.4), C2(0, 1.55, 6.6, 0, 1.3, 2.4)]]);
      return { scene: s.S, cam: s.C, post: posts(cool(0.6), x => { const k = k01(t, 1, d); if (k <= 0) return; const r = RH.rng(11); for (let i = 0; i < 26; i++) { const lt = (t * 0.6 + r()) % 1; x.save(); x.globalAlpha = 0.9; x.translate(200 + r() * 880, -40 + lt * 820); x.rotate(r() * 2 + t); x.fillStyle = '#f4ecd8'; x.fillRect(-34, -22, 68, 44); x.fillStyle = '#4a3a2a'; x.font = `10px ${HAND}`; x.textAlign = 'center'; x.fillText('TRADE (FAKE)', 0, 0); x.restore(); } }), tags: terms(t, d, L, [['FAKE STATEMENTS', 'fake statements', 640, 110, RT, 4], ['= BOSTON, 1920', 'boston', 640, 175, BT, 3]]) }; } },
  { id: 'S19', f(t, d, L) { const s = getSet('harrydesk17'); hideCards(s, ['harry', 'secclerk']); const h = spk(L, 'HARRY'), c1 = spk(L, 'CLERK');
      act(s, 'harry', -0.4, 0.5, { view: 'q', dir: 1, expr: t > spk(L, 'HARRY', 1) ? 'sad' : 'neutral', arms: [t < h ? HOLD : POINT, null] }, t, L, 'HARRY', 1.7); if (t > h - 0.5) act(s, 'secclerk', 1.3, 2.4, { view: 'q', dir: -1, expr: 'happy', arms: [HOLD, null] }, t, L, 'CLERK', 1.6);
      s.pile.scale.y = 1 + 1.5 * k01(t, 0, h);
      camSeq(s, t, d, [[0, C2(-0.4, 1.6, 4.8, -0.4, 1.0, 0.4), C2(-0.2, 1.55, 4.4, -0.3, 1.1, 0.5)], [h, C2(0.6, 1.5, 5.0, 0.2, 1.4, 1.4), C2(0.4, 1.5, 4.6, 0.2, 1.4, 1.4)]]);
      return { scene: s.S, cam: s.C, post: posts(cool(0.5), paperFly(t, ph(L, 'in 2005'), 'THE WORLD\'S LARGEST HEDGE FUND IS A FRAUD', 'Memo to the SEC, 2005 (title, roughly)', h - 0.2)), tags: terms(t, d, L, [['WARNINGS FROM 2000', 'from 2000', 640, 110, YT, 4]]) }; } },
  { id: 'S20', f(t, d, L) { const s = getSet('madoffoffice17'); hideCards(s, ['bernie', 'investor', 'qx4_4']); const n2 = spk(L, 'N', 1); s.chart.userData.draw({ k: 1, snap: t > 3 });
      act(s, 'bernie', 0, 1.45, { view: 'front', expr: t > 3 ? 'scared' : 'neutral', arms: [t > n2 ? null : CHIN, null] }, t, L, null, 1.7); act(s, 'investor', -1.2, 4.0, { view: 'q', dir: 1, expr: 'surprised', arms: [UP, null] }, t, L, null, 1.75); act(s, 'qx4_4', 1.3, 4.2, { view: 'q', dir: -1, expr: 'surprised', arms: [UP, null] }, t, L, null, 1.6);
      camSeq(s, t, d, [[0, C2(0, 1.6, 7.6, 0, 1.6, 1.0), C2(0, 1.6, 6.6, 0, 1.5, 1.0)], [n2, C2(0.4, 1.5, 4.2, 0, 1.55, 1.7), C2(0.2, 1.5, 3.8, 0, 1.55, 1.7)]]);
      return { scene: s.S, cam: s.C, post: posts(cool(0.7)), tags: [yearTag(t, d, 'AUTUMN 2008'), ...terms(t, d, L, [['EVERYONE WANTS CASH', 'cash at once', 640, 110, RT, 4], ['10 DEC 2008: TELLS HIS SONS', 'tenth of december', 640, 110, BT, 4], ['ARRESTED NEXT MORNING', 'arrested him', 640, 175, RT, 3]])] }; } },
  { id: 'S21', f(t, d, L) { const s = getSet('courthouse17'); hideCards(s, ['bernie', 'judge']); const n2 = spk(L, 'N', 1); act(s, 'bernie', -1.5, 5.7, { view: 'q', dir: 1, expr: 'sad' }, t, L, null, 1.7); act(s, 'judge', 0.6, 2.0, { view: 'front', expr: 'neutral', arms: [t > ph(L, 'hundred and fifty') ? CHEER : null, null] }, t, L, null, 2.1);
      camSeq(s, t, d, [[0, C2(-0.4, 1.8, 10.6, 0, 1.5, 3.4), C2(-0.2, 1.7, 9.6, 0, 1.5, 3.4)]]);
      return { scene: s.S, cam: s.C, post: posts(cool(0.5), inkStamp(t, ph(L, 'hundred and fifty years'), '150 YEARS', 980, 520)), tags: terms(t, d, L, [['STATEMENTS SAID: $64.8 BILLION', 'sixty four', 640, 110, YT, 4], ['REAL CASH LOST: ~$17.5 BILLION', 'seventeen and a half', 640, 175, RT, 4], ['~$19 BILLION PAID BACK', 'nineteen billion', 640, 110, GT, 6]]) }; } },
];
/* ================= ACT 4: GALLEON ================= */
ACTS[4] = [
  { id: 'S22', card: '4. The Spy Network' },
  { id: 'S23', f(t, d, L) { const s = getSet('galleon17'); hideCards(s, ['raj']); const n2 = spk(L, 'N', 1); const x = lerp(-1.4, 0.8, 0.5 + 0.5 * Math.sin(t * 0.5));
      act(s, 'raj', x, 3.6, t > n2 ? { view: 'front', expr: 'sly', arms: [HOLD, null] } : { view: 'side', dir: Math.cos(t * 0.5) > 0 ? 1 : -1, expr: 'sly', anim: 'walk', arms: [UP, null] }, t, L, null, 1.7);
      camSeq(s, t, d, [[0, C2(0, 1.7, 8.6, 0.4, 1.5, 3.0), C2(0, 1.6, 7.4, 0.4, 1.4, 3.0)], [n2, C2(0.6, 1.5, 6.0, 0, 1.4, 3.4), C2(0.4, 1.5, 5.6, 0, 1.4, 3.4)]]);
      return { scene: s.S, cam: s.C, post: posts(cool(0.4)), tags: [T('NEW YORK, 2008', 120, 36, span(t, 0.3, 6), BT), ...terms(t, d, L, [['~$7 BILLION FUND', 'seven billion', 640, 110, GT, 4], ['INSIDER TRADING', 'insider trading', 640, 110, RT, 4]])] }; } },
  { id: 'S24', f(t, d, L) { const n2 = spk(L, 'N', 1); const ring = ph(L, 'phoned raj'); let s;
      if (t < ring) { s = getSet('railoffice15'); hideCards(s, ['lawyer', 'banker', 'investor']); s.map.visible = false; act(s, 'lawyer', -1.0, 2.4, { view: 'q', dir: 1, expr: 'neutral', arms: [HOLD, null] }, t, L, null, 1.7); act(s, 'banker', 0.2, 2.4, { view: 'front', expr: 'happy' }, t, L, null, 1.7); act(s, 'investor', 1.3, 2.4, { view: 'q', dir: -1, expr: 'neutral' }, t, L, null, 1.7); camSeq(s, t, d, [[0, C2(0, 1.6, 7.6, 0, 1.4, 2.4), C2(0, 1.55, 6.8, 0, 1.4, 2.4)]]); }
      else { s = getSet('galleon17'); hideCards(s, ['raj']); act(s, 'raj', 0.2, 4.6, { view: 'front', expr: 'sly', arms: [HOLD, t > ring + 2 ? CHEER : null] }, t, L, null, 1.7); camSeq(s, t, d, [[ring, C2(0.4, 1.65, 8.2, 0.2, 1.5, 4.6), C2(0.3, 1.6, 7.6, 0.2, 1.5, 4.6)]]); }
      return { scene: s.S, cam: s.C, post: posts(cool(0.4)), tags: [T('23 SEPT 2008', 120, 70, span(t, 0.3, d - 0.3), BT), ...terms(t, d, L, [['BUFFETT: $5B INTO GOLDMAN', 'five billion', 640, 110, GT, 5], ['CALL: WITHIN A MINUTE', 'within a minute', 980, 300, RT, 4], ['BUY! BEFORE THE CLOSE', 'before the market', 640, 175, YT, 4], ['GUPTA: CONVICTED TOO', 'convicted too', 640, 110, BT, 3]])] }; } },
  { id: 'S25', f(t, d, L) { const s = getSet('fbivan17'); hideCards(s, ['agent', 'agent2']); s.deck.userData.tick(t); const nn = spk(L, 'N');
      act(s, 'agent', -0.5, 1.6, { view: 'q', dir: 1, expr: t > spk(L, 'AGENT', 2) ? 'sly' : 'neutral', arms: [CHIN, null] }, t, L, 'AGENT', 1.75); act(s, 'agent2', 0.6, 1.6, { view: 'q', dir: -1, expr: t > spk(L, 'AGENT2', 1) ? 'surprised' : 'neutral', arms: [HOLD, null] }, t, L, 'AGENT2', 1.8);
      camSeq(s, t, d, [[0, C2(0, 1.5, 5.6, 0, 1.4, 1.6), C2(0, 1.5, 5.0, 0, 1.4, 1.6)], [nn, C2(-1.0, 1.85, 4.8, 0, 1.35, 1.6), C2(-0.6, 1.8, 4.4, 0, 1.35, 1.6)]]);
      return { scene: s.S, cam: s.C, post: posts(cool(0.9), lever(t, ph(L, 'lever three'), 3, d - 0.2)), tags: terms(t, d, L, [['WIRETAPS: A FIRST', 'wiretaps', 640, 110, YT, 5]]) }; } },
  { id: 'S26', f(t, d, L) { const s = getSet('courthouse17'); hideCards(s, ['raj', 'judge']); act(s, 'raj', -1.5, 5.7, { view: 'q', dir: 1, expr: 'sad' }, t, L, null, 1.7); act(s, 'judge', 0.6, 2.0, { view: 'front', expr: 'neutral', arms: [HOLD, null] }, t, L, null, 2.1);
      camSeq(s, t, d, [[0, C2(-0.4, 1.8, 10.6, 0, 1.5, 3.4), C2(-0.2, 1.7, 9.6, 0, 1.5, 3.4)]]);
      return { scene: s.S, cam: s.C, post: posts(inkStamp(t, ph(L, 'all fourteen'), 'GUILTY · 14 COUNTS', 960, 540)), tags: terms(t, d, L, [['ARRESTED 2009', 'arrested in 2009', 300, 110, BT, 3], ['11 YEARS', 'eleven years', 640, 110, RT, 4], ['$150M+ PENALTIES', 'hundred and fifty million', 640, 175, YT, 4]]) }; } },
];
/* ================= ACT 5: THERANOS ================= */
ACTS[5] = [
  { id: 'S27', card: '5. One Drop of Blood' },
  { id: 'S28', f(t, d, L) { const s = getSet('theranoslab17'); hideCards(s, ['liz', 'investor', 'banker']); const n2 = spk(L, 'N', 1);
      act(s, 'liz', -0.9, 2.5, { view: 'q', dir: 1, expr: 'happy', arms: [UP, null] }, t, L, null, 1.7); act(s, 'investor', 1.1, 3.0, { view: 'q', dir: -1, expr: 'happy', arms: [t > 3 ? CHEER : null, null] }, t, L, null, 1.75); act(s, 'banker', 1.9, 3.4, { view: 'q', dir: -1, expr: 'happy' }, t, L, null, 1.7);
      camSeq(s, t, d, [[0, C2(0, 1.6, 7.6, 0, 1.3, 2.0), C2(0, 1.55, 6.6, 0, 1.3, 2.0)], [n2, C2(-0.4, 1.2, 4.6, 0, 0.95, 1.6), C2(-0.2, 1.1, 4.0, 0, 0.95, 1.6)]]);
      return { scene: s.S, cam: s.C, post: posts(), tags: [yearTag(t, d, 'PALO ALTO, 2003+', 1150, 36), ...terms(t, d, L, [['FOUNDED AT 19', 'at nineteen', 640, 110, YT, 4], ['1 DROP -> HUNDREDS OF TESTS', 'one drop of blood', 640, 110, GT, 5], ['IT DIDN\'T WORK', 'didn\'t', 640, 175, RT, 3]])] }; } },
  { id: 'S29', f(t, d, L) { const s = getSet('theranoslab17'); hideCards(s, ['liz', 'investor']); const nn = spk(L, 'N'); s.hidden.forEach(a => a.visible = t > nn); s.door.rotation.y = Math.PI / 2 - (t > nn ? 1.2 * E(k01(t, nn, nn + 0.8)) : 0);
      act(s, 'liz', -0.6, 2.5, { view: 'q', dir: 1, expr: t > spk(L, 'LIZ', 1) ? 'sly' : 'happy', arms: [POINT, null] }, t, L, 'LIZ', 1.7); act(s, 'investor', 0.9, 2.7, { view: 'q', dir: -1, expr: t > spk(L, 'INVESTOR', 1) ? 'surprised' : 'neutral' }, t, L, 'INVESTOR', 1.75);
      s.edison.userData.led.material.color.setHex(Math.sin(t * 6) > 0 ? 0x40d070 : 0x1a3a22);
      camSeq(s, t, d, [[0, C2(0.2, 1.6, 6.0, 0, 1.35, 2.2), C2(0.1, 1.55, 5.4, 0, 1.35, 2.2)], [nn, C2(-3.6, 1.5, 4.6, -2.2, 0.8, 0.8), C2(-3.3, 1.4, 4.0, -2.2, 0.8, 0.8)]]);
      return { scene: s.S, cam: s.C, post: posts(), tags: terms(t, d, L, [['OTHER COMPANIES\' MACHINES', 'regular machines', 640, 110, RT, 5]]) }; } },
  { id: 'S30', f(t, d, L) { const s = getSet('theranoslab17'); hideCards(s, ['liz', 'trader', 'newsboy', 'investor', 'lawyer', 'banker']); const g = spk(L, 'GUS');
      if (t < g) { act(s, 'liz', 0, 2.6, { view: 'front', expr: 'happy', arms: [CHEER, null] }, t, L, null, 1.7); act(s, 'investor', -1.4, 3.0, { view: 'q', dir: 1, expr: 'happy' }, t, L, null, 1.75); act(s, 'lawyer', 1.4, 3.0, { view: 'q', dir: -1, expr: 'happy' }, t, L, null, 1.85); act(s, 'banker', 2.3, 3.4, { view: 'q', dir: -1, expr: 'happy' }, t, L, null, 1.7);
        camSeq(s, t, d, [[0, C2(0, 1.5, 8.6, 0, 1.6, 2.4), C2(0, 1.45, 7.8, 0, 1.6, 2.4)]]); }
      else { act(s, 'trader', -0.6, 3.2, { view: 'q', dir: 1, expr: 'happy', arms: [UP, null] }, t, L, 'GUS', 1.8); act(s, 'newsboy', 0.6, 3.2, { view: 'q', dir: -1, expr: 'sly' }, t, L, 'PIP', 1.25); camSeq(s, t, d, [[g, C2(0, 1.4, 6.4, 0, 1.2, 3.2), C2(0, 1.4, 5.8, 0, 1.2, 3.2)]]); }
      const covers = x => { const k = span(t, 0.6, g - 0.4); if (k <= 0.01) return; [[300, 'FUTURE OF MEDICINE'], [640, 'THE NEXT BIG THING'], [980, 'GENIUS!']].forEach(([cx, txt], i) => { x.save(); const kk = E(k01(t, 0.6 + i * 0.4, 1.2 + i * 0.4)) * k; panel(x, cx, 150, 210, 230, kk, ['#f4f0e8', '#e8eef4', '#f4e8e8'][i]); htx(x, 'MAGAZINE (made up)', 0, -92, 14, '#6a6a6a'); htx(x, txt, 0, -60, txt.length > 14 ? 17 : 26, '#c2372d'); x.fillStyle = '#141416'; x.beginPath(); x.ellipse(0, 30, 42, 56, 0, 0, TAU); x.fill(); x.restore(); }); };
      return { scene: s.S, cam: s.C, post: posts(covers, lever(t, ph(L, 'lever two'), 2, ph(L, 'lever two') + 4)), tags: terms(t, d, L, [['VALUED AT $9 BILLION (2014)', 'nine billion', 640, 110, GT, 4]]) }; } },
  { id: 'S31', f(t, d, L) { const s = getSet('newsroom17'); s.signOld.visible = false; s.signNew.visible = true; hideCards(s, ['reporter17', 'clerk']); const n2 = spk(L, 'N', 1);
      act(s, 'reporter17', -0.5, 4.4, { view: 'q', dir: 1, expr: 'sly', arms: [HOLD, null] }, t, L, null, 1.6); act(s, 'clerk', 0.8, 4.5, { view: 'q', dir: -1, expr: 'scared' }, t, L, null, 1.6);
      camSeq(s, t, d, [[0, C2(0, 1.6, 8.6, 0, 1.4, 4.2), C2(0, 1.55, 7.6, 0, 1.4, 4.2)], [n2, C2(1.4, 1.5, 7.6, 0, 1.4, 4.4), C2(1.0, 1.5, 7.2, 0, 1.4, 4.4)]]);
      return { scene: s.S, cam: s.C, post: posts(paperFly(t, ph(L, 'revealed'), 'HOT STARTUP\'S TESTS QUESTIONED', 'Former staff speak out (paraphrased)', n2 - 0.2), lever(t, ph(L, 'lever five'), 5, d - 0.2)), tags: [yearTag(t, d, '2015'), ...terms(t, d, L, [['CONVICTED: INVESTOR FRAUD (2022)', 'convicted holmes', 640, 110, RT, 4], ['11+ YEARS', 'eleven years', 640, 175, BT, 3]])] }; } },
];
/* ================= ACT 6: 1MDB ================= */
ACTS[6] = [
  { id: 'S32', card: '6. The Country\'s Piggy Bank' },
  { id: 'S33', f(t, d, L) { const s = getSet('kl17'); hideCards(s, ['pm', 'qx1_6', 'qx3_7', 'qx6_8']); const z = s.KZ, x0 = s.KX; const n2 = spk(L, 'N', 1);
      sp(s, 'pm', x0, z + 1.6, { view: 'front', expr: 'happy', arms: [WAVE, null] }, t, L, null, 1.75); sp(s, 'qx1_6', x0 - 2.0, z + 3.4, { view: 'qback', dir: 1, expr: 'happy', arms: [CHEER, null] }, t, null, null, 1.7); sp(s, 'qx3_7', x0 + 2.0, z + 3.4, { view: 'qback', dir: -1, expr: 'happy', arms: [CHEER, null] }, t, null, null, 1.7); sp(s, 'qx6_8', x0 - 2.7, z + 2.3, { view: 'q', dir: 1, expr: 'happy' }, t, null, null, 1.6);
      cl(s, E(k01(t, 0, d)), [[x0 + 0.6, 1.8, z + 9.0], [x0, 1.8, z]], [[x0, 1.6, z + 6.6], [x0, 1.6, z]]);
      return { scene: s.S, cam: s.C, post: posts(confetti(t, 0.8)), tags: [yearTag(t, d, 'KUALA LUMPUR, 2009'), ...terms(t, d, L, [['A STATE INVESTMENT FUND', 'state investment fund', 640, 110, GT, 4], ['US DOJ: $4.5B+ TAKEN', 'four and a half', 640, 110, RT, 5]])] }; } },
  { id: 'S34', f(t, d, L) { const s = getSet('kl17'); hideCards(s, ['jho']); const z = s.KZ, x0 = s.KX; sp(s, 'jho', x0 + 1.8, z + 2.0, { view: 'q', dir: -1, expr: 'sly', arms: [HOLD, null] }, t, L, null, 1.6);
      cl(s, E(k01(t, 0, d)), [[x0 + 2.4, 1.6, z + 6.0], [x0 + 1.6, 1.4, z + 1.8]], [[x0 + 2.2, 1.6, z + 5.4], [x0 + 1.6, 1.4, z + 1.8]]);
      return { scene: s.S, cam: s.C, post: posts(dim(0.2), pipesFx(t, ph(L, 'very first deal') - 0.3, ph(L, 'has been charged') - 0.2)), tags: [T('CHARGED · DENIES WRONGDOING · NEVER TRIED', 640, 60, span(t, ph(L, 'jho low', 0.6), d - 0.2), BT)] }; } },
  { id: 'S35', f(t, d, L) { const g = spk(L, 'GUS'); let s;
      if (t < g) { s = getSet('yacht17'); hideCards(s, []); cl(s, E(k01(t, 0, g)), [[-4, 3.2, 12], [0, 0.5, 0]], [[3, 2.4, 9], [0, 0.6, 0]]); }
      else { s = getSet('party6'); hideCards(s, ['trader', 'newsboy']); act(s, 'trader', -0.6, 3.2, { view: 'q', dir: 1, expr: t > spk(L, 'GUS', 2) ? 'sly' : 'surprised', arms: [t > spk(L, 'GUS', 2) ? POINT : null, null] }, t, L, 'GUS', 1.8); act(s, 'newsboy', 0.6, 3.2, { view: 'q', dir: -1, expr: 'sly', arms: [null, null] }, t, L, 'PIP', 1.25); camSeq(s, t, d, [[g, C2(0, 1.5, 8.0, 0, 1.25, 3.0), C2(0, 1.5, 7.4, 0, 1.25, 3.0)]]); }
      const mont = x => { const k = span(t, 0.3, g - 0.2); if (k <= 0.01) return; ['SUPERYACHT', 'PRIVATE JET', 'MANSIONS', 'PAINTINGS', 'PARTIES', 'A HOLLYWOOD FILM'].forEach((w, i) => { const a = 0.4 + i * (g - 1) / 6; const kk = span(t, a, a + (g - 1) / 6 + 0.2) * k; if (kk <= 0.01) return; x.save(); panel(x, 900, 170, 440, 170, kk, '#f3ead2'); htx(x, w, 0, -10, 44, i === 5 ? '#c2372d' : '#1e1612'); htx(x, 'prosecutors allege', 0, 60, 20, '#6a5a4a'); x.restore(); }); };
      return { scene: s.S, cam: s.C, post: posts(mont, t > g ? confetti(t, g) : null), tags: terms(t, d, L, [['THE WOLF OF WALL STREET', 'the wolf of wall street', 640, 110, YT, 4]]) }; } },
  { id: 'S36', f(t, d, L) { const s = getSet('railoffice15'); hideCards(s, ['banker', 'jho']); s.map.visible = false; const n2 = spk(L, 'N', 1);
      act(s, 'banker', -0.6, 2.4, { view: 'q', dir: 1, expr: 'happy', arms: [HOLD, null] }, t, L, null, 1.7); act(s, 'jho', 0.7, 2.4, { view: 'q', dir: -1, expr: 'sly', arms: [CHEER, null] }, t, L, null, 1.6);
      camSeq(s, t, d, [[0, C2(0, 1.6, 7.4, 0, 1.4, 2.6), C2(0, 1.55, 6.4, 0, 1.4, 2.6)], [n2, C2(1.4, 1.5, 5.6, 0, 1.4, 2.9), C2(1.0, 1.5, 5.2, 0, 1.4, 2.9)]]);
      return { scene: s.S, cam: s.C, post: posts(inkStamp(t, ph(L, 'two point nine'), 'BANK PAYS $2.9B+ (2020)', 960, 560), lever(t, ph(L, 'lever two'), 2, d - 0.2)), tags: terms(t, d, L, [['$6.5 BILLION IN BONDS', 'six and a half', 640, 110, GT, 4], ['BILLIONS MISSING (ALLEGED)', 'went missing', 640, 175, RT, 4]]) }; } },
  { id: 'S37', f(t, d, L) { const s = getSet('courthouse17'); hideCards(s, ['pm', 'judge']); act(s, 'pm', -1.5, 5.7, { view: 'q', dir: 1, expr: 'sad' }, t, L, null, 1.75); act(s, 'judge', 0.6, 2.0, { view: 'front', expr: 'neutral', arms: [HOLD, null] }, t, L, null, 2.1);
      camSeq(s, t, d, [[0, C2(-0.4, 1.8, 10.6, 0, 1.5, 3.4), C2(-0.2, 1.7, 9.6, 0, 1.5, 3.4)]]);
      return { scene: s.S, cam: s.C, post: posts(), tags: [T('FIGURE IS MADE UP · CASE IS REAL', 960, 650, span(t, 0.4, 4), BT), ...terms(t, d, L, [['GOVERNMENT FALLS, 2018', 'brought down', 640, 110, YT, 4], ['2020: CONVICTED (LINKED CASE)', 'linked case', 640, 110, RT, 4], ['DEC 2025: GUILTY, 25 CHARGES', 'twenty five charges', 640, 110, RT, 4], ['+15 YEARS · APPEALING', 'fifteen more', 640, 175, BT, 4]])] }; } },
];
/* ================= ACT 7: FTX ================= */
ACTS[7] = [
  { id: 'S38', card: '7. The Back Door' },
  { id: 'S39', f(t, d, L) { const s = getSet('ftx17'); hideCards(s, ['sam']); s.vault.visible = false; const n2 = spk(L, 'N', 1); s.scr.userData.draw({}); act(s, 'sam', 0.3, 2.0, { view: 'q', dir: -1, expr: 'happy', arms: [HOLD, null] }, t, L, null, 1.65);
      camSeq(s, t, d, [[0, C2(1.0, 1.7, 7.6, 0, 1.2, 1.4), C2(0.6, 1.6, 6.4, 0, 1.2, 1.4)], [n2, C2(-1.6, 1.4, 5.4, 0.2, 1.2, 1.6), C2(-1.0, 1.4, 4.8, 0.2, 1.2, 1.6)]]);
      return { scene: s.S, cam: s.C, post: posts(), tags: [yearTag(t, d, 'THE BAHAMAS, 2021'), ...terms(t, d, L, [['FTX = WHERE CUSTOMERS KEEP MONEY', 'crypto exchange', 640, 110, GT, 4], ['ALAMEDA = HIS TRADING FIRM', 'alameda research', 640, 175, YT, 4], ['VALUED AT $32 BILLION', 'thirty two billion', 640, 110, GT, 4]])] }; } },
  { id: 'S40', f(t, d, L) { const s = getSet('ftx17'); hideCards(s, ['sam', 'trader']); s.vault.visible = true; const g = spk(L, 'GUS'); s.scr.userData.draw({});
      if (t > g) { act(s, 'sam', 0.5, 2.0, { view: 'q', dir: -1, expr: t > spk(L, 'SAM', 1) ? 'sly' : 'happy', arms: [SHRUG, null] }, t, L, 'SAM', 1.65); act(s, 'trader', -0.8, 2.4, { view: 'q', dir: 1, expr: t > spk(L, 'GUS', 1) ? 'scared' : 'neutral', arms: [POINT, null] }, t, L, 'GUS', 1.8); camSeq(s, t, d, [[g, C2(0, 1.5, 5.6, 0, 1.4, 2.1), C2(0, 1.5, 5.0, 0, 1.4, 2.1)]]); }
      else camSeq(s, t, d, [[0, C2(-1.0, 1.6, 6.0, -1.0, 1.2, 1.0), C2(-0.8, 1.6, 5.6, -1.0, 1.2, 1.0)]]);
      return { scene: s.S, cam: s.C, post: posts(vaultFx(t, 0.3, g - 0.2)), tags: [] }; } },
  { id: 'S41', f(t, d, L) { const s = getSet('ftx17'); hideCards(s, ['sam']); s.vault.visible = false; const n2 = spk(L, 'N', 1); const crash = ph(L, 'token crashed'); s.scr.userData.draw({ crash: t > crash });
      act(s, 'sam', 0.3, 2.0, { view: 'front', expr: t > crash ? 'scared' : 'neutral', arms: [t > crash ? UP : null, null] }, t, L, null, 1.65);
      camSeq(s, t, d, [[0, C2(0.4, 1.6, 6.4, 0.2, 1.3, 1.6), C2(0.3, 1.6, 6.0, 0.2, 1.3, 1.6)], [n2, C2(0.3, 1.45, 5.0, 0.3, 1.25, 1.4), C2(0.3, 1.4, 4.5, 0.3, 1.25, 1.4)]]);
      return { scene: s.S, cam: s.C, post: posts(tokenFx(t, 0.3, n2 - 0.2, ph(L, 'borrowing against')), inkStamp(t, ph(L, 'money wasn\'t there'), 'WITHDRAWALS: NOT THERE', 640, 560)), tags: terms(t, d, L, [['NOV 2022: NEWS REPORT', 'news report', 640, 110, BT, 3], ['RIVAL: "I\'LL SELL MY FTT"', 'rival exchange', 640, 110, RT, 4], ['BILLIONS WITHDRAWN IN DAYS', 'rushed to withdraw', 980, 110, RT, 4]]) }; } },
  { id: 'S42', f(t, d, L) { const n2 = spk(L, 'N', 1), ct = ph(L, 'in 2023'); let s;
      if (t < ct) { s = getSet('ftx17'); hideCards(s, []); s.vault.userData.door.rotation.y = 1.4 * E(k01(t, 0.4, 1.6)); s.scr.userData.draw({ crash: true }); camSeq(s, t, d, [[0, C2(-2.0, 1.4, 3.8, -2.6, 1.1, -0.4), C2(-2.2, 1.3, 3.0, -2.6, 1.1, -0.4)]]); }
      else { s = getSet('courthouse17'); hideCards(s, ['sam', 'judge']); act(s, 'sam', -1.5, 5.7, { view: 'q', dir: 1, expr: 'sad' }, t, L, null, 1.65); act(s, 'judge', 0.6, 2.0, { view: 'front', expr: 'neutral', arms: [HOLD, null] }, t, L, null, 2.1); camSeq(s, t, d, [[0, C2(-0.4, 1.8, 10.6, 0, 1.5, 3.4), C2(-0.2, 1.7, 9.6, 0, 1.5, 3.4)]]); }
      return { scene: s.S, cam: s.C, post: posts(inkStamp(t, ph(L, 'all seven'), 'GUILTY · 7 COUNTS', 960, 540)), tags: terms(t, d, L, [['BANKRUPT IN DAYS', 'bankruptcy within days', 640, 110, RT, 3], ['25 YEARS', 'twenty five years', 640, 110, BT, 3], ['REPAID AT NOV 2022 PRICES', 'november 2022 prices', 640, 110, GT, 5], ['...MISSED THE CRYPTO RISE', 'missed the gains', 640, 175, YT, 3]]) }; } },
];
/* ================= ACT 8: SAIGON BANK ================= */
ACTS[8] = [
  { id: 'S43', card: '8. The Bank She Secretly Owned' },
  { id: 'S44', f(t, d, L) { const s = getSet('saigon17'); hideCards(s, ['lan', 'qx0_9', 'qx2_10', 'qx5_11', 'qx7_12']); const n2 = spk(L, 'N', 1); s.scoots.forEach((g, i) => { g.position.z = ((t * (2 + i)) % 16) - 12 + i * 2; });
      sp(s, 'lan', 2.0, -2.6, { view: 'front', expr: 'sly', arms: [null, null] }, t, L, null, 1.6); [[1.5, -1.9], [2.9, -2.0], [1.4, -3.3], [2.7, -3.4]].forEach(([x, z], i) => sp(s, ['qx0_9', 'qx2_10', 'qx5_11', 'qx7_12'][i], x, z, { view: 'q', dir: x < 2 ? 1 : -1, expr: 'neutral', seed: i }, t, null, null, 1.6 + i * 0.03));
      cl(s, E(k01(t, 0, n2)), [[0, 1.8, 6.0], [1.0, 1.4, -4]], [[0.6, 1.7, 3.0], [2.0, 1.4, -2.6]]); if (t > n2) cl(s, E(k01(t, n2, d)), [[0.6, 1.7, 3.0], [2.0, 1.4, -2.6]], [[0.9, 1.6, 1.6], [2.0, 1.4, -2.6]]);
      return { scene: s.S, cam: s.C, post: posts(), tags: [yearTag(t, d, 'HO CHI MINH CITY, 2012'), ...terms(t, d, L, [['3 BANKS MERGED', 'three struggling banks', 640, 110, BT, 4], ['LEGAL LIMIT: A SMALL SLICE', 'small slice', 640, 110, YT, 4], ['SHE CONTROLLED 90%+', 'ninety percent', 640, 175, RT, 5]])] }; } },
  { id: 'S45', f(t, d, L) { const s = getSet('scb17'); hideCards(s, ['loanclerk', 'trader']); const c1 = spk(L, 'CLERK'), g = spk(L, 'GUS');
      act(s, 'loanclerk', 0, 2.3, { view: 'front', expr: t > g ? 'neutral' : 'happy', arms: [t > c1 && t < g ? CHEER : HOLD, null] }, t, L, 'CLERK', 1.6); if (t > g - 0.5) act(s, 'trader', -0.5, 5.0, { view: 'q', dir: 1, expr: t > spk(L, 'CLERK', 3) ? 'sad' : 'happy', arms: [UP, null] }, t, L, 'GUS', 1.8);
      camSeq(s, t, d, [[0, C2(0.4, 1.6, 7.6, 0, 1.3, 2.4), C2(0.2, 1.55, 6.8, 0, 1.3, 2.4)], [c1, C2(0.6, 1.5, 5.6, 0, 1.45, 2.3), C2(0.4, 1.5, 5.2, 0, 1.45, 2.3)], [g, C2(-1.2, 1.65, 8.6, -0.5, 1.4, 3.2), C2(-1.0, 1.6, 8.0, -0.5, 1.4, 3.2)]]);
      return { scene: s.S, cam: s.C, post: posts(loanFx(t, 0.3, c1 - 0.2), t > c1 && t < g ? inkStamp(t, c1 + 0.1, 'APPROVED', 980, 520, '#3f9b5f') : null), tags: [] }; } },
  { id: 'S46', f(t, d, L) { const s = getSet('fbivan17'); hideCards(s, ['driver']); act(s, 'driver', 1.9, 2.9, { view: 'q', dir: -1, expr: 'scared', arms: [HOLD, HOLD] }, t, L, null, 1.75); s.deck.userData.tick(0);
      camSeq(s, t, d, [[0, C2(0.6, 1.6, 7.2, 0.8, 1.3, 2.4), C2(0.6, 1.55, 6.6, 0.8, 1.3, 2.4)]]);
      return { scene: s.S, cam: s.C, post: posts(dim(0.25), crates(t, 0.6, ph(L, 'vietnam\'s courts') - 0.2)), tags: terms(t, d, L, [['CASH: ~2 TONNES', 'two tonnes', 980, 110, YT, 4], ['EMBEZZLED: ~$12.5 BILLION', 'twelve and a half', 640, 110, RT, 5], ['TOTAL DAMAGE: ~$27 BILLION', 'twenty seven billion', 640, 175, RT, 5], ['~6% OF VIETNAM\'S ECONOMY', 'six percent', 640, 110, BT, 4]]) }; } },
  { id: 'S47', f(t, d, L) { const s = getSet('courthouse17'); hideCards(s, ['lan', 'judge']); act(s, 'lan', -1.5, 5.7, { view: 'q', dir: 1, expr: 'sad' }, t, L, null, 1.6); act(s, 'judge', 0.6, 2.0, { view: 'front', expr: 'neutral', arms: [HOLD, null] }, t, L, null, 2.1);
      camSeq(s, t, d, [[0, C2(-0.4, 1.8, 10.6, 0, 1.5, 3.4), C2(-0.2, 1.7, 9.6, 0, 1.5, 3.4)]]); const life = ph(L, 'in 2025');
      const cross = x => { if (t < life + 0.6) return; const k = E(k01(t, life + 0.6, life + 1.4)); x.save(); x.strokeStyle = '#1e1612'; x.lineWidth = 10; x.beginPath(); x.moveTo(800, 520); x.lineTo(800 + 330 * k, 560); x.stroke(); htx(x, 'LIFE (2025 LAW CHANGE)', 960, 640, 34, '#f3ead2'); x.restore(); };
      return { scene: s.S, cam: s.C, post: posts(inkStamp(t, ph(L, 'sentenced her to death'), 'DEATH SENTENCE (2024)', 960, 540), cross), tags: terms(t, d, L, [['BANK RUN, 2022 -> ARREST', 'arrest', 640, 110, BT, 4]]) }; } },
];
/* ================= ACT 9: YOUR WALLET ================= */
ACTS[9] = [
  { id: 'S48', card: 'Your Wallet' },
  { id: 'S49', f(t, d, L) { const s = getSet('wallet17'); hideCards(s, ['stromi']); const st = [ph(L, 'one: too'), ph(L, 'two: a famous')]; const m = s.machine; m.userData.tick(t); m.userData.levers.forEach((l, i) => l.rotation.x = 0.5 - (i < 2 && t > st[i] ? E(k01(t, st[i], st[i] + 0.4)) : 0));
      act(s, 'stromi', -0.3, 2.6, { view: 'front', expr: 'happy', arms: [t > st[0] ? POINT : null, null] }, t, L, 'STROMI', 1.7);
      camSeq(s, t, d, [[0, C2(0, 1.5, 6.2, 0, 1.3, 2.0), C2(0, 1.5, 5.6, 0, 1.3, 2.0)], [st[0], C2(0.8, 1.4, 4.4, 0.3, 1.0, 1.4), C2(0.6, 1.3, 4.0, 0.3, 1.0, 1.3)], [st[1], C2(-0.6, 1.6, 5.4, 0, 1.4, 2.0), C2(-0.4, 1.6, 5.0, 0, 1.4, 2.0)]]);
      return { scene: s.S, cam: s.C, post: posts(lever(t, st[0], 1, st[1] - 0.1), lever(t, st[1], 2, d - 0.2)), tags: terms(t, d, L, [['NO BAD MONTHS = WARNING', 'no bad months', 640, 110, RT, 4], ['FAME IS MARKETING, NOT PROOF', 'not proof', 640, 110, YT, 4]]) }; } },
  { id: 'S50', f(t, d, L) { const s = getSet('wallet17'); hideCards(s, ['stromi']); const st = [ph(L, 'three: a secret'), ph(L, 'four: hurry')]; const m = s.machine; m.userData.tick(t); m.userData.levers.forEach((l, i) => l.rotation.x = 0.5 - (i < 2 || (i === 2 && t > st[0]) || (i === 3 && t > st[1]) ? 1 : 0));
      s.phone.rotation.z = t > st[1] + 2 ? Math.PI * E(k01(t, st[1] + 2, st[1] + 2.4)) : 0; s.phone.position.y = (s.ty || 0.8) + (t > st[1] + 2 ? 0.04 : 0);
      act(s, 'stromi', -0.3, 2.6, { view: 'front', expr: t > st[1] ? 'sly' : 'happy', arms: [POINT, null] }, t, L, 'STROMI', 1.7);
      camSeq(s, t, d, [[0, C2(0.4, 1.5, 5.6, 0, 1.4, 2.0), C2(0.2, 1.5, 5.2, 0, 1.4, 2.0)], [st[1], C2(-0.8, 1.3, 4.2, -0.4, 0.9, 1.3), C2(-0.6, 1.25, 3.8, -0.4, 0.9, 1.3)]]);
      return { scene: s.S, cam: s.C, post: posts(lever(t, st[0], 3, st[1] - 0.1), lever(t, st[1], 4, d - 0.2)), tags: terms(t, d, L, [['HOT TIP? YOU MAY BE THE EXIT', 'you are the exit', 640, 110, RT, 4], ['REAL DEALS WAIT TILL TOMORROW', 'still be there tomorrow', 640, 110, GT, 4]]) }; } },
  { id: 'S51', f(t, d, L) { const s = getSet('wallet17'); hideCards(s, ['stromi']); const m = s.machine; m.userData.tick(t); m.userData.levers.forEach((l, i) => l.rotation.x = 0.5 - (i < 4 || t > 0.6 ? 1 : 0)); const s2 = spk(L, 'STROMI', 1);
      act(s, 'stromi', -0.3, 2.6, { view: 'front', expr: t > s2 ? 'neutral' : 'happy', arms: [POINT, null] }, t, L, 'STROMI', 1.7);
      camSeq(s, t, d, [[0, C2(0, 1.5, 5.6, 0, 1.4, 2.0), C2(0, 1.5, 5.0, 0, 1.4, 2.0)], [s2, C2(0.6, 1.6, 4.8, -0.2, 1.5, 2.6), C2(0.4, 1.6, 4.4, -0.2, 1.5, 2.6)]]);
      const chk = x => { const k = span(t, 0.8, s2 - 0.2); if (k <= 0.01) return; x.save(); panel(x, 960, 330, 420, 300, k); htx(x, 'CHECK THE VAULT', 0, -100, 30, '#c2372d'); ['WHO HOLDS MY MONEY?', 'IS IT INSURED / PROTECTED?', 'CAN I WITHDRAW?'].forEach((q, i) => { const kk = E(k01(t, 1.5 + i * 1.6, 1.9 + i * 1.6)); x.globalAlpha = kk; htx(x, '☐ ' + q, 0, -30 + i * 50, 22); }); x.restore(); };
      return { scene: s.S, cam: s.C, post: posts(lever(t, 0.4, 5, 4), chk), tags: terms(t, d, L, [['SCAMMED? REPORT IT FAST', 'report it fast', 640, 110, RT, 5], ['BANK + POLICE / REGULATOR', 'police', 980, 110, BT, 4]]) }; } },
];
/* ================= ACT 10: ENDING ================= */
ACTS[10] = [
  { id: 'S52', f(t, d, L) { const s = getSet('boston17'); hideCards(s, QX.map((k, i) => k + '_' + i).concat(['gus20', 'kid'])); const g = spk(L, 'GUS'), g2 = spk(L, 'GUS', 1);
      queue(s, t, -8, 1.5, -2.6, 8); const gx = lerp(-2.4, -1.0, E(k01(t, 0.6, 2.4)));
      sp(s, 'gus20', gx, 2.6, t > 0.6 && t < 2.4 ? { view: 'side', dir: 1, anim: 'walk', expr: 'neutral', arms: [HOLD, null] } : { view: 'q', dir: 1, expr: t > g2 ? 'sly' : 'neutral', arms: [HOLD, null] }, t, L, 'GUS', 1.8);
      sp(s, 'kid', 0.4, 3.2, { view: 'q', dir: -1, expr: t > g ? 'surprised' : 'neutral', arms: [t < g ? POINT : null, null] }, t, L, 'DOT', 1.1);
      camSeq(s, t, d, [[0, C2(1.8, 1.6, 8.6, -1.6, 1.3, 1.0), C2(0.9, 1.5, 7.0, -0.8, 1.2, 2.6)], [g, C2(0.2, 1.4, 5.6, -0.4, 1.2, 2.8), C2(0.0, 1.4, 5.2, -0.4, 1.2, 2.8)]]);
      return { scene: s.S, cam: s.C, post: posts(sep(0.8)), tags: [yearTag(t, d, 'BOSTON, 1920', 1150, 36)] }; } },
  { id: 'S53', f(t, d, L) { const s = getSet('phone17'); hideCards(s, ['gus26']); const g = spk(L, 'GUS'), n2 = spk(L, 'N', 1);
      sp(s, 'gus26', -0.4, (s.z0 || 0) + 2.6, { view: 'q', dir: 1, expr: t > g ? 'sly' : 'neutral', arms: [HOLD, null] }, t, L, 'GUS', 1.8);
      camSeq(s, t, d, [[0, C2(-0.2, 1.6, 6.0, -0.4, 1.3, 2.6), C2(-0.3, 1.6, 5.6, -0.4, 1.3, 2.6)], [n2, C2(0.6, 2.0, 9.0, -0.4, 1.4, 2.6), C2(1.0, 3.0, 13.0, -0.4, 1.8, 0)]]);
      return { scene: s.S, cam: s.C, post: posts(t < n2 ? dim(0.3 * span(t, 0.3, n2)) : null, textFx(t, 0.5, n2, g + 0.2), fadeOut(t, d, 1.4)), tags: [yearTag(t, d, '2026', 130, 688), ...terms(t, d, L, [['STEP OUT OF THE LINE', 'step out of the line', 640, 110, GT, 4]])] }; } },
  { id: 'S54', card: 'Watch next: Rockefeller', sub: 'Not financial or legal advice. Charged is not convicted: presumed innocent. Figures are estimates.', dur: 6.5 },
];
