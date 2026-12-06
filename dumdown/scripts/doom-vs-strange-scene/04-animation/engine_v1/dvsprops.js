// Doom vs Strange scene props (DumDown, original designs). Drawn on the world canvas after apply(cam).
(function () {
const E = window.E, { ctx, clamp, lerp, io } = E, P = window.PROPS = window.PROPS || {};
const INK = '#231A24';
function go(o, f) { ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(((o.rot || 0) * Math.PI) / 180); const s = o.s ?? 1; ctx.scale(s * (o.dir || 1), s); f(); ctx.restore(); }
function rr(x, y, w, h, r, fill, lw = 5) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); if (lw) { ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.stroke(); } }
function ell(x, y, rx, ry, fill, lw = 5) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fillStyle = fill; ctx.fill(); if (lw) { ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.stroke(); } }
function T(t, x, y, sz, col, w = 900) { ctx.font = `${w} ${sz}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(t, x, y); }
function glow(x, y, r, col, a) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
const tk = (o, lt, d = .8) => clamp((lt - (o.t0 || 0)) / d);
// tall standing gold mirror, origin = floor centre. o.ripple 0..1 = glass bulges like water, o.face = 'wizard' draws a faint face, o.crack = time of crack
P.mirror = (o, lt) => go(o, () => {
  if (o.see) { ctx.save(); ctx.beginPath(); ctx.roundRect(-150, -760, 300, 760, 18); ctx.roundRect(-122, -730, 244, 690, 10); ctx.fillStyle = '#c8a040'; ctx.fill('evenodd'); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); ctx.globalAlpha = .35; } else { rr(-150, -760, 300, 760, 18, '#c8a040', 8); rr(-122, -730, 244, 690, 10, '#5a6a7a', 4); }
  const g = ctx.createLinearGradient(-120, -730, 120, -40); g.addColorStop(0, 'rgba(210,230,245,.55)'); g.addColorStop(.5, 'rgba(120,140,160,.25)'); g.addColorStop(1, 'rgba(210,230,245,.45)'); ctx.fillStyle = g; ctx.fillRect(-122, -730, 244, 690); ctx.globalAlpha = 1;
  if (o.tint) { ctx.fillStyle = o.tint; ctx.fillRect(-122, -730, 244, 690); }
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-80, -680); ctx.lineTo(-30, -560); ctx.stroke(); ctx.beginPath(); ctx.moveTo(40, -640); ctx.lineTo(70, -590); ctx.stroke();
  const rp = o.ripple ?? 0; if (rp > 0) { for (let i = 0; i < 4; i++) { const r = ((lt * 60 + i * 40) % 160) * rp; ctx.strokeStyle = `rgba(200,160,255,${.6 * (1 - r / 160)})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, -400, r * .8, r, 0, 0, 7); ctx.stroke(); } glow(0, -400, 200, '180,110,255', .35 * rp); }
  if (o.crack != null && lt > o.crack) { ctx.strokeStyle = '#f4f4ff'; ctx.lineWidth = 4; for (let i = 0; i < 9; i++) { const a = i * .7 + .3, l = 120 + (i % 3) * 90; ctx.beginPath(); ctx.moveTo(0, -400); ctx.lineTo(Math.cos(a) * l * .7, -400 + Math.sin(a) * l); ctx.stroke(); } }
  ell(-110, -770, 26, 26, '#c8a040', 5); ell(110, -770, 26, 26, '#c8a040', 5); ell(0, -790, 40, 30, '#c8a040', 5);
  rr(-170, -20, 340, 26, 8, '#8a6a2a', 5);
});
// spinning mandala shield (Wizard / Librarian style magic), col = 'r,g,b'
P.magicShield = (o, lt) => { const s = (o.s ?? 1) * io(tk(o, lt, .35)); if (s <= 0) return; const col = o.col || '255,150,40'; glow(o.x, o.y, 170 * s, col, .35); ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s); ctx.rotate(lt * (o.spin ?? 1.4));
  ctx.strokeStyle = `rgba(${col},.95)`; ctx.shadowColor = `rgb(${col})`; ctx.shadowBlur = 24; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, 120, 0, 7); ctx.stroke(); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 92, 0, 7); ctx.stroke();
  for (let i = 0; i < 2; i++) { ctx.beginPath(); for (let k = 0; k < 4; k++) { const a = i * Math.PI / 4 + k * Math.PI / 2; ctx[k ? 'lineTo' : 'moveTo'](Math.cos(a) * 92, Math.sin(a) * 92); } ctx.closePath(); ctx.stroke(); }
  for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 120, Math.sin(a) * 120); ctx.lineTo(Math.cos(a) * 134, Math.sin(a) * 134); ctx.stroke(); } ctx.shadowBlur = 0; ctx.restore(); };
// magic sparks swirling around a point (hands), col 'r,g,b'
P.sparkle = (o, lt) => { const col = o.col || '170,100,255', s = o.s ?? 1; glow(o.x, o.y, 110 * s, col, .4); for (let i = 0; i < 14; i++) { const a = lt * 3 + i * .45, r = (40 + (i * 13) % 60) * s; ctx.fillStyle = `rgba(${col},${.5 + .5 * Math.sin(lt * 7 + i)})`; ctx.beginPath(); ctx.arc(o.x + Math.cos(a) * r, o.y + Math.sin(a) * r * .8, 5 * s, 0, 7); ctx.fill(); } };
// corner counter "DOCTOR COUNT: n" (screen-space-ish, drawn on world at given spot). o.n number, o.big 0..1 smoke/swell
P.doctorCount = (o, lt) => go(o, () => { const b = 1 + (o.big ?? 0) * .6 + (o.bump != null && lt > o.bump && lt < o.bump + .3 ? .15 * Math.sin((lt - o.bump) * 10) : 0); ctx.scale(b, b); rr(-190, -60, 380, 120, 16, '#231A24', 0); rr(-182, -52, 364, 104, 12, '#ffd23d', 5); T('DOCTOR COUNT', 0, -18, 26, INK, 800); T(String(o.n ?? 1), 0, 22, 44, '#e23a3a');
  if ((o.big ?? 0) > .5) for (let i = 0; i < 5; i++) { const t = (lt * .8 + i * .2) % 1; ctx.fillStyle = `rgba(90,90,100,${.5 * (1 - t)})`; ctx.beginPath(); ctx.arc(-120 + i * 60, -70 - t * 140, 26 + t * 30, 0, 7); ctx.fill(); } });
// paint swatch card held up: o.col, o.label
P.swatch = o => go(o, () => { rr(-90, -150, 180, 220, 8, '#f4f1ea', 5); rr(-70, -130, 140, 130, 4, o.col || '#9a5aff', 4); T(o.label || 'PURPLE', 0, 32, 22, INK, 800); });
// butterfly net (held, origin = hand)
P.net = o => go(o, () => { ctx.strokeStyle = '#7a5a3a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, 60); ctx.lineTo(0, -320); ctx.stroke(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ell(0, -420, 90, 100, 'rgba(240,240,240,.35)', 6); for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 36, -510); ctx.lineTo(i * 20, -330); ctx.stroke(); } });
// Doom's hit-list wall: giant map of circles with photo pins, o.xs = indexes crossed out by time list [[i, t]]
P.hitList = (o, lt) => go(o, () => { rr(-620, -380, 1240, 640, 20, '#10261a', 8); ctx.strokeStyle = 'rgba(110,255,140,.35)'; ctx.lineWidth = 3; for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc(-380 + i * 130, -90 + (i % 2) * 120, 70, 0, 7); ctx.stroke(); }
  const names = o.names || ['BRUCE', 'THE CAPTAIN', 'THE WITCH', 'THE WIZARD', 'THE LIBRARIAN']; names.forEach((n, i) => { const x = -480 + i * 240, y = -40; rr(x - 90, y - 120, 180, 200, 6, '#f4f1ea', 5); rr(x - 70, y - 100, 140, 120, 4, ['#6a4a8a', '#1c2a6a', '#8a1a24', '#1c3a6a', '#b0642a'][i % 5], 3); T(n, x, y + 50, n.length > 9 ? 20 : 24, INK, 800);
    const t = (o.xs || []).find(q => q[0] === i); if (t && lt > t[1]) { const k = clamp((lt - t[1]) / .35); ctx.strokeStyle = '#e23a3a'; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 80, y - 110); ctx.lineTo(x - 80 + 160 * k, y - 110 + 190 * k); ctx.stroke(); if (k >= 1) { const k2 = clamp((lt - t[1] - .35) / .35); ctx.beginPath(); ctx.moveTo(x + 80, y - 110); ctx.lineTo(x + 80 - 160 * k2, y - 110 + 190 * k2); ctx.stroke(); } } });
  T(o.title || 'TO COLLECT', 0, -320, 54, '#7aff8a'); });
// long scroll unrolling downward: o.t0 start, o.len px
P.termsScroll = (o, lt) => go(o, () => { const L = (o.len || 900) * io(tk(o, lt, 2.2)); rr(-200, -20, 400, L + 40, 6, '#f4ecd8', 5); ctx.fillStyle = '#8a7a6a'; for (let y = 30; y < L; y += 26) ctx.fillRect(-170, y, 300 + ((y * 7) % 40), 6); ell(-200, -10, 26, 30, '#c8a878', 5); ell(200, -10, 26, 30, '#c8a878', 5); });
// fridge chore chart
P.chores = o => go(o, () => { rr(-170, -210, 340, 300, 8, '#f4f1ea', 5); T('CHORES', 0, -170, 34, INK); T('Destroy multiverse: BUCKET', 0, -100, 22, '#1e4a2e', 800); T('Dishes: WIZARD', 0, -50, 22, '#1c3a6a', 800); T('Vacuum: WIZARD', 0, 0, 22, '#1c3a6a', 800); T('Gloat: BUCKET', 0, 50, 22, '#1e4a2e', 800); });
// review phone (big, held flat to camera): o.rows [[name, stars]], melt = time when last row melts
P.reviewPhone = (o, lt) => go(o, () => { rr(-260, -420, 520, 840, 50, '#1d1d24', 8); rr(-230, -380, 460, 760, 24, '#f4f1ea', 0); T('RATE YOUR VILLAIN', 0, -330, 30, INK);
  (o.rows || []).forEach(([n, st, at], i) => { if (lt < (at || 0)) return; const y = -230 + i * 150; T(n, 0, y, 30, '#231A24', 800); for (let k = 0; k < 5; k++) { const melt = st === 'melt'; ctx.fillStyle = (melt ? '#5aff6a' : (k < st ? '#ffb020' : '#c8c8c8')); const dy = melt ? Math.min(60, Math.max(0, lt - at - .6) * 50) * ((k % 2) + .5) : 0; ctx.beginPath(); ctx.arc(-120 + k * 60, y + 50 + dy, 22, 0, 7); ctx.fill(); } }); });
})();
(function () { const E = window.E, { ctx, clamp } = E, P = window.PROPS;
P.confetti = (o, lt) => { const k = clamp((lt - (o.t0 || 0)) / 2); if (k >= 1) return; const C = ['#ffd23d', '#e23a3a', '#2fc6ff', '#5fd38a', '#ff6a2b', '#9a5aff']; for (let i = 0; i < 60; i++) { const a = i * 2.39, v = (300 + (i * 37) % 500) * (o.s || 1); const x = o.x + Math.cos(a) * v * k, y = o.y + Math.sin(a) * v * k * .7 + 500 * k * k; ctx.save(); ctx.translate(x, y); ctx.rotate(lt * 6 + i); ctx.fillStyle = C[i % 6]; ctx.globalAlpha = 1 - k; ctx.fillRect(-10, -5, 20, 10); ctx.restore(); } };
})();
