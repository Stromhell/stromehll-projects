/* ---------- Finance 18 (The Case of the Shrinking Twenty) shot functions ---------- */
// stage depth (cast line z, relative to the set's z0) per set
const SG = { pizza18: 3.4, office18: 3.1, market18: 4.7, lineup18: 3.2, auction18: 3.0, port18: 3.2, paris18: 3.1, village18: 3.2, bank18: 4.8, cottage18: 4.5, factory18: 3.0, apartment18: 3.0,
  porch18: 3.3, capitol18: 3.5, rome18: 3.2, tv70s18: 3.3, fed18: 3.2, berlin18: 3.4, harare18: 4.7, depression18: 3.2, car18: 3.3, wallet18: 3.0 };
const HT = { dot18: 1.1, det: 1.75, gran: 1.5, tony: 1.7, pip18: 1.3, gus18: 1.7, cash: 1.6, tanker: 1.7, rumor: 1.8, cantillon: 1.75, diocletian: 1.7, fedchair: 2.05, clerk18: 1.7, boss18: 1.7, baker: 1.7, stromi: 1.6, buyerA: 1.65, buyerB: 1.7 };
// time anchor: number = seconds; '@WHO' / '@WHO#n' = start of that speaker's nth line; '>@WHO' = end; other strings = phrase position
const TA = (L, a, d) => { if (typeof a === 'number') return a < 0 ? d + a : a; if (a[0] === '>') { const m = a.slice(2).split('#'); return lineAt(L, m[0], +(m[1] || 0)).t1; } if (a[0] === '@') { const m = a.slice(1).split('#'); return lineAt(L, m[0], +(m[1] || 0)).t0; } return ph(L, a, 0.5); };
const EX = (v, t, L, d) => typeof v === 'function' ? v(t, L, d) : v;
/* cast entry: {k, x, dz, view, dir, expr, arms, who, walk:[x0,x1,a,b], hop, y} ; expr/arms may be functions of (t, L, d) */
function stage(s, t, d, L, cast) { const z = (s.z0 || 0) + SG[s.key]; const pos = {};
  cast.forEach(c => { const h = c.h || HT[c.k] || 1.7; const o = { view: c.view || 'q', dir: EX(c.dir, t, L, d) || 1, expr: EX(c.expr, t, L, d), arms: EX(c.arms, t, L, d) || [null, null], look: c.look, seed: c.x * 3 };
    let x = c.x; const y = (c.y || 0) + (c.hop ? Math.max(0, Math.sin(t * 9)) * 0.08 * (EX(c.hop, t, L, d) ? 1 : 0) : 0);
    if (c.walk) { const a = TA(L, c.walk[2], d), b = TA(L, c.walk[3], d); x = lerp(c.walk[0], c.walk[1], E(k01(t, a, b))); if (t > a && t < b) { const cc = card(s, c.k, h); cc.set(x, z + (c.dz || 0), slidePose(t, Math.sign(c.walk[1] - c.walk[0]), Math.abs(c.walk[1] - c.walk[0]) / (b - a) * 1.3, h), s.C, y); pos[c.k] = [x, h]; return; } }
    sp(s, c.k, x, z + (c.dz || 0), o, t, L, c.who === undefined ? KWHO[c.k] : c.who, h, y); pos[c.k] = [x, h]; });
  return { z, pos }; }
const KWHO = { dot18: 'DOT', det: 'WENDELL', gran: 'GRAN', tony: 'TONY', pip18: 'PIP', gus18: 'GUS', cash: 'CASH', tanker: 'TANKER', rumor: 'RUMOR', cantillon: 'CANTILLON', diocletian: 'DIOCLETIAN', clerk18: 'CLERK', boss18: 'BOSS', baker: 'BAKER', stromi: 'STROMI' };
const WHOK = { DOT: 'dot18', WENDELL: 'det', GRAN: 'gran', TONY: 'tony', PIP: 'pip18', GUS: 'gus18', CASH: 'cash', TANKER: 'tanker', RUMOR: 'rumor', CANTILLON: 'cantillon', DIOCLETIAN: 'diocletian', CLERK: 'clerk18', BOSS: 'boss18', BAKER: 'baker', STROMI: 'stromi' };
/* automatic coverage: a new framing at every line. Speaker lines get a medium on the speaker (alternating sides), narrator lines alternate wide dolly moves.
   opts.wide = [pos, look] override for narrator framing (relative to stage z), opts.cuts = extra cut times */
function cover(s, t, d, L, st, opts) { opts = opts || {}; const z = st.z; const segs = [];
  (L.length ? L : [{ who: 'N', t0: 0, t1: d }]).forEach((l, i) => { const a = i === 0 ? 0 : l.t0 - 0.15; segs.push({ a, l, i }); });
  (opts.cuts || []).forEach(c => segs.push({ a: TA(L, c, d), l: { who: 'N' }, i: segs.length + 7 })); segs.sort((p, q) => p.a - q.a);
  let j = 0; while (j < segs.length - 1 && t >= segs[j + 1].a) j++; const sg = segs[j], b = j < segs.length - 1 ? segs[j + 1].a : d, k = E(k01(t, sg.a, b));
  const key = WHOK[sg.l.who]; const p = key && st.pos[key]; const maxH = Math.max(...Object.values(st.pos).filter(q => p && Math.abs(q[0] - p[0]) < 1.6).map(q => q[1]), 0);
  if (p && !opts.noClose) { const side = (sg.i % 2 ? 1 : -1); const hy = Math.max(p[1] * 0.72, maxH * 0.55, 0.8); const dist = 2.6 + Math.max(p[1], maxH * 0.85) * 1.05;
    camLerp(s, k, [p[0] + side * 0.9, hy + 0.2, z + dist], [p[0] + side * 0.65, hy + 0.18, z + dist - 0.35], [p[0] - side * 0.15, hy, z], [p[0] - side * 0.1, hy, z]); return; }
  const W0 = opts.wide || [[0, 1.5, 5.4], [0, 1.05, 0]]; const sd = ((sg.i + (opts.flip || 0)) % 2 ? 1 : -1);
  camLerp(s, k, [W0[0][0] + sd * 1.0, W0[0][1] + 0.1, z + W0[0][2] + 0.5], [W0[0][0] - sd * 0.5, W0[0][1], z + W0[0][2] - 0.6], [W0[1][0] + sd * 0.3, W0[1][1], z + W0[1][2]], [W0[1][0] - sd * 0.2, W0[1][1], z + W0[1][2]]); }
// one-call shot builder
const SH18 = (id, setK, cast, extra, copts) => ({ id, f(t, d, L) { const s = getSet(setK); s.key = setK; hideCards(s, cast.map(c => c.k)); const st = stage(s, t, d, L, cast);
  const co = typeof copts === 'function' ? copts(t, d, L) : copts; cover(s, t, d, L, st, co); const ex = extra ? extra(t, d, L, s, st) || {} : {}; if (ex.cam) ex.cam(s, st);
  return { scene: s.S, cam: s.C, post: ex.post, tags: ex.tags || [], vig: ex.vig }; } });

/* ---------- 2D overlay props (paper-cut style, drawn beside characters) ---------- */
const bill20 = (t, a, cx, cy, sc, o) => x => { o = o || {}; if (t < a || (o.b && t > o.b)) return; const k = pop(t, a) * (o.b ? 1 - k01(t, o.b - 0.3, o.b) : 1); const sh = o.shrink ? 1 - 0.35 * k01(t, o.shrink[0], o.shrink[1]) : 1; x.save(); x.translate(cx, cy); x.rotate(o.r == null ? -0.06 : o.r); x.scale(sc * k * sh, sc * k * sh);
  x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(-118, -50, 240, 108); x.fillStyle = '#cfe0c0'; x.fillRect(-122, -56, 244, 112); x.strokeStyle = '#3f6b4f'; x.lineWidth = 5; x.strokeRect(-114, -48, 228, 96); x.fillStyle = '#9cc48a'; x.beginPath(); x.ellipse(0, 0, 36, 40, 0, 0, TAU); x.fill(); x.stroke();
  x.fillStyle = '#3f6b4f'; x.font = `38px ${HAND}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('20', -82, -26); x.fillText('20', 82, 28); x.font = `20px ${HAND}`; x.fillText('$', 0, 2); if (o.lab) { x.fillStyle = o.labCol || RED18; x.font = `26px ${HAND}`; x.fillText(o.lab, 0, 80); } x.restore(); };
const note = (t, a, b, cx, cy, w, h, lines, o) => x => { o = o || {}; const k = span(t, a, b); if (k <= 0.01) return; pcard(x, k, cx, cy, w, h, o.r == null ? -0.04 : o.r, o.fill, c => { lines.forEach((l, i) => { const L2 = Array.isArray(l) ? l : [l]; tx(c, L2[0], 0, -h / 2 + (i + 0.75) * (h / (lines.length + 0.5)), L2[1] || o.size || 30, L2[2] || o.col); }); }); };
const rain = (t, k) => x => { if (k <= 0) return; const r = RH.rng(5); x.save(); x.globalAlpha = 0.25 * k; x.strokeStyle = '#cfe0ff'; x.lineWidth = 1.5; for (let i = 0; i < 160; i++) { const x0 = r() * W, sp2 = 700 + r() * 400, y = ((t * sp2 + r() * H) % (H + 60)) - 30; x.beginPath(); x.moveTo(x0 - y * 0.08, y); x.lineTo(x0 - y * 0.08 - 6, y + 22); x.stroke(); } x.restore(); };
const gauge = (t, a, b, cx, cy, lab, v0, v1, ta, tb, unit) => x => { const k = span(t, a, b); if (k <= 0.01) return; const v = lerp(v0, v1, E(k01(t, ta, tb))); pcard(x, k, cx, cy, 250, 210, 0.02, '#efe4cf', c => { c.strokeStyle = INK18; c.lineWidth = 6; c.beginPath(); c.arc(0, 30, 80, Math.PI, 0); c.stroke();
  const an = Math.PI + Math.PI * clamp((v - v0) / ((v1 - v0) || 1), 0, 1) * (v1 > v0 ? 1 : 0) ; c.strokeStyle = RED18; c.lineWidth = 7; c.beginPath(); c.moveTo(0, 30); c.lineTo(Math.cos(an) * 70, 30 + Math.sin(an) * 70); c.stroke(); tx(c, lab, 0, -70, 26); tx(c, (unit === '$' ? '$' : '') + v.toFixed(v1 < 30 ? 1 : 0) + (unit && unit !== '$' ? unit : ''), 0, 70, 38, RED18); }); };
const race = (t, a, b, cx, cy, pr) => x => { const k = span(t, a, b); if (k <= 0.01) return; pcard(x, k, cx, cy, 520, 190, -0.02, '#efe4cf', c => { const u = k01(t, a, b - 0.6); const P = (pr || [1, 0.55])[0] * u, Wg = (pr || [1, 0.55])[1] * u + 0.04 * Math.sin(t * 5) * u; c.textAlign = 'left';
  [['PRICES', P, RED18, -40], ['WAGES', Wg, '#2f4d6b', 40]].forEach(([n, v, col, y]) => { c.fillStyle = '#d8ccb0'; c.fillRect(-150, y - 18, 380, 36); c.fillStyle = col; c.fillRect(-150, y - 18, 380 * v, 36); tx(c, n, -200, y, 26); }); c.textAlign = 'center'; }); };
const escal = (t, a, b, cx, cy, slow) => x => { const k = span(t, a, b); if (k <= 0.01) return; x.save(); x.globalAlpha = k; x.translate(cx, cy); x.rotate(-0.42); x.fillStyle = '#3a3a44'; x.fillRect(-220, -24, 440, 48); x.strokeStyle = '#e3c77a'; x.lineWidth = 3; const sp2 = slow && t > slow ? 18 : 60;
  for (let i = -6; i <= 6; i++) { const xx = ((i * 40 + t * sp2) % 480) - 240; x.beginPath(); x.moveTo(xx, -20); x.lineTo(xx, 20); x.stroke(); } x.fillStyle = '#f3e7cc'; x.font = `30px ${HAND}`; x.textAlign = 'center'; x.fillText('PRICES ↑', 0, -40); x.restore(); };
const string = (t, a, pts) => x => { if (t < a) return; const k = k01(t, a, a + 1.2); x.save(); x.strokeStyle = '#c2372d'; x.lineWidth = 3; x.beginPath(); x.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) { const p0 = pts[i - 1], p1 = pts[i], kk = clamp(k * (pts.length - 1) - (i - 1), 0, 1); if (kk <= 0) break; x.lineTo(lerp(p0[0], p1[0], kk), lerp(p0[1], p1[1], kk)); } x.stroke(); pts.forEach(p => { x.fillStyle = '#c2372d'; x.beginPath(); x.arc(p[0], p[1], 6, 0, TAU); x.fill(); }); x.restore(); };
const coinsFlow = (t, a, pts, n) => x => { if (t < a) return; const r = RH.rng(11); for (let i = 0; i < (n || 26); i++) { const u = ((t - a) * 0.16 + i / (n || 26)) % 1; const seg = u * (pts.length - 1), si = Math.floor(seg), f = seg - si; const p0 = pts[si], p1 = pts[Math.min(si + 1, pts.length - 1)];
  const px = lerp(p0[0], p1[0], f) + (r() - 0.5) * 30, py = lerp(p0[1], p1[1], f) + (r() - 0.5) * 16; x.save(); x.translate(px, py); x.scale(Math.cos(t * 5 + i), 1); x.fillStyle = '#f2c83a'; x.strokeStyle = '#8a6a1a'; x.lineWidth = 2; x.beginPath(); x.arc(0, 0, 11, 0, TAU); x.fill(); x.stroke(); x.restore(); } };
const zeros = (t, a, b, cx, cy, base) => x => { const k = span(t, a, b); if (k <= 0.01) return; const n = Math.min(11, Math.floor(k01(t, a, b - 0.5) * 12)); pcard(x, k, cx, cy, 470, 120, -0.03, '#f3ead2', c => { tx(c, base + '0'.repeat(n).replace(/(\d)(?=(\d{3})+$)/g, '$1,') + ' marks', 0, 4, n > 8 ? 28 : 34, RED18); }); };
const tvScreen = (t, a, b, cx, cy, lines) => x => { const k = span(t, a, b); if (k <= 0.01) return; x.save(); x.translate(cx, cy); x.scale(k, k); x.fillStyle = '#6a4a2a'; x.fillRect(-190, -140, 380, 280); x.fillStyle = '#9ab0a8'; x.fillRect(-160, -112, 320, 224); x.globalAlpha = 0.25 + 0.05 * Math.sin(t * 40); x.fillStyle = '#fff'; for (let y = -112; y < 112; y += 6) x.fillRect(-160, y, 320, 2); x.globalAlpha = 1;
  x.fillStyle = '#1e1612'; x.beginPath(); x.arc(0, -10, 34, 0, TAU); x.fill(); x.fillRect(-60, 24, 120, 70); x.fillStyle = '#5a3a22'; x.fillRect(-150, 70, 300, 40); x.fillStyle = '#f4efe6'; x.font = `22px ${HAND}`; x.textAlign = 'center'; lines.forEach((l, i) => x.fillText(l, 0, -84 + i * 26)); x.restore(); };
const bigNote = (t, a, b, cx, cy) => x => { const k = span(t, a, b); if (k <= 0.01) return; x.save(); x.translate(cx, cy); x.rotate(-0.05); x.scale(k, k); x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(-266, -106, 540, 224); x.fillStyle = '#d8e0c8'; x.fillRect(-270, -112, 540, 224); x.strokeStyle = '#5a6a4a'; x.lineWidth = 6; x.strokeRect(-258, -100, 516, 200);
  x.fillStyle = '#3a4a2a'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `30px ${HAND}`; x.fillText('ONE HUNDRED TRILLION DOLLARS', 0, -58); x.font = `44px ${HAND}`; x.fillText('100 000 000 000 000', 0, 6); x.font = `20px ${HAND}`; x.fillText('ZIMBABWE · 2008 (cartoon copy)', 0, 64); x.restore(); };
const shrinkPack = (t, a, b, cx, cy, kind) => x => { const k = span(t, a, b); if (k <= 0.01) return; const sh = 1 - 0.3 * k01(t, a + 1, b - 1); pcard(x, k, cx, cy, 300, 270, 0.03, '#efe4cf', c => { c.save(); c.scale(1, sh); c.fillStyle = kind === 'cereal' ? '#e3a03a' : '#c2372d'; c.fillRect(-70, -110 / sh * sh - 10, 140, 190); c.strokeStyle = INK18; c.lineWidth = 4; c.strokeRect(-70, -120, 140, 190); c.restore();
  tx(c, kind === 'cereal' ? 'CRUNCH-O' : 'CRISPS', 0, -40 * sh, 28, '#fff'); c.fillStyle = '#fff'; c.fillRect(-46, 70, 92, 40); tx(c, '$4.99', 0, 90, 30, RED18); tx(c, Math.round(500 * sh) + ' g', 0, 126, 22); }); };
const scaleFx = (t, a, b, cx, cy, val) => x => { const k = span(t, a, b); if (k <= 0.01) return; const v = lerp(100, val, E(k01(t, a + 0.4, a + 2.0))) + Math.sin(t * 9) * 0.4 * (1 - k01(t, a + 2, a + 3)); pcard(x, k, cx, cy, 240, 200, 0.02, '#e3c77a', c => { c.strokeStyle = INK18; c.lineWidth = 5; c.beginPath(); c.arc(0, 20, 70, Math.PI, 0); c.stroke(); const an = Math.PI * (1.5 + (v - 100) / 10); c.strokeStyle = RED18; c.beginPath(); c.moveTo(0, 20); c.lineTo(Math.cos(an) * 62, 20 + Math.sin(an) * 62); c.stroke(); tx(c, 'BASKET COST', 0, -70, 24); tx(c, v.toFixed(0), 0, 66, 40, RED18); }); };
const houseTag = (t, a, b, cx, cy, from, to) => x => { const k = span(t, a, b); if (k <= 0.01) return; const v = lerp(from, to, E(k01(t, a + 0.5, a + 2.5))); pcard(x, k, cx, cy, 230, 110, -0.05, '#f3ead2', c => { tx(c, 'HOUSE', 0, -24, 24); tx(c, '$' + Math.round(v) + 'K', 0, 16, 40, v > from + 1 ? RED18 : GRN18); }); };
const posterR = (t, a, b, cx, cy, top, big, col) => note(t, a, b, cx, cy, 380, 150, [[top, 24], [big, 44, col || RED18]]);
const debtBar = (t, a, b, cx, cy) => x => { const k = span(t, a, b); if (k <= 0.01) return; const u = E(k01(t, a + 1, b - 1)); const v = lerp(106, 24, u); pcard(x, k, cx, cy, 300, 260, 0.02, '#efe4cf', c => { c.fillStyle = '#c8bca0'; c.fillRect(-50, -90, 100, 170); c.fillStyle = RED18; const hh = 170 * Math.min(1, v / 110); c.fillRect(-50, 80 - hh, 100, hh); tx(c, 'DEBT vs ECONOMY', 0, -108, 22); tx(c, Math.round(v) + '%', 0, 104, 34, RED18); tx(c, u < 0.5 ? '1946' : '1970s', 90, -60, 24); }); };
const hillLabel = (t, a, b) => [T('FIRST: BANKS, GOVERNMENT, ASSET OWNERS', 640, 90, span(t, a, b), GT), T('LAST: WAGES + PENSIONS', 640, 640, span(t, a + 1.2, b), RT)];
const sepia18 = k => x => { if (k <= 0) return; x.save(); x.globalCompositeOperation = 'color'; x.globalAlpha = 0.55 * k; x.fillStyle = '#a8865a'; x.fillRect(0, 0, W, H); x.restore(); };
const grey = k => x => { if (k <= 0) return; x.save(); x.globalCompositeOperation = 'saturation'; x.globalAlpha = k; x.fillStyle = '#808080'; x.fillRect(0, 0, W, H); x.restore(); };

const happyAfter = (a, e1, e2) => (t, L, d) => t > TA(L, a, d) ? e2 : e1;
const armsAt = (a, b, A) => (t, L, d) => (t > TA(L, a, d) && t < TA(L, b, d)) ? A : [null, null];

/* ================= ACT 0: COLD OPEN ================= */
ACTS[0] = [
  SH18('I01', 'pizza18', [{ k: 'dot18', x: -0.5, walk: [-2.6, -0.5, 0, 1.6], view: 'q', dir: 1, expr: happyAfter('@DOT#1', 'happy', 'surprised'), arms: armsAt(1.8, '@TONY', [null, UP]) }, { k: 'tony', x: 0.8, view: 'q', dir: -1, expr: happyAfter('@TONY#1', 'happy', 'sly') }],
    (t, d, L) => ({ post: posts(bill20(t, 2.0, 640, 600, 0.9, { b: d - 0.2, lab: t > TA(L, '@DOT#1', d) ? 'STILL $20' : '' })), tags: [T('FAMILY PIZZA NIGHT: $26.50', 980, 110, span(t, TA(L, '@TONY', d) + 0.4, d - 0.3), RT), T('LAST YEAR: $20', 300, 110, span(t, TA(L, '@DOT#1', d) + 0.2, d - 0.3), YT)] })),
  SH18('I02', 'pizza18', [{ k: 'dot18', x: -0.5, view: 'q', dir: 1, expr: 'sad', look: [0.2, 0.4] }, { k: 'tony', x: 0.8, view: 'q', dir: -1, expr: 'neutral' }],
    (t, d, L) => ({ post: posts(note(t, 0.4, TA(L, '@N#1', d), 330, 330, 330, 240, [['Happy 10th!', 40], ['Love, Gran', 32], ['Same as always.', 28, RED18]], { fill: '#f6d6dc', r: -0.06 }), bill20(t, 1.2, 330, 520, 0.8, { b: TA(L, '@N#1', d) })),
      tags: [T('SAME $20 SINCE AGE 1', 950, 120, span(t, 2.0, TA(L, '@N#1', d)), YT), T('$1 IN 1913 = ~$33 TODAY', 640, 110, span(t, TA(L, 'thirty three', d) - 0.6, d - 0.3), RT)] }), { wide: [[0, 1.3, 3.6], [-0.2, 1.0, 0]] }),
  SH18('I03', 'office18', [{ k: 'dot18', x: -0.9, view: 'q', dir: 1, expr: 'angry', arms: armsAt(0, '>@DOT', [POINT, null]) }, { k: 'det', x: 0.7, view: 'q', dir: -1, expr: happyAfter('@WENDELL#1', 'sly', 'sly'), arms: [null, HOLD] }],
    (t, d, L) => ({ post: posts(rain(t, 0.6), bill20(t, 0.3, 640, 610, 0.7, { b: d - 0.2 })), tags: [T('FEE: $20', 980, 120, span(t, TA(L, '@WENDELL', d) + 0.3, d - 0.3), YT), T('NEXT YEAR: $21', 980, 190, span(t, TA(L, '@WENDELL#1', d) + 0.6, d - 0.3), RT)] })),
  SH18('I04', 'office18', [{ k: 'det', x: 0.9, view: 'q', dir: -1, expr: 'sly', arms: [CHIN, null] }],
    (t, d, L) => ({ post: posts(rain(t, 0.5), string(t, 2.0, [[420, 300], [560, 220], [700, 330], [520, 420]]), note(t, 1.5, d - 0.2, 300, 560, 360, 110, [['CASE NO. 18', 30, RED18], ['THE SHRINKING TWENTY', 26]], { fill: '#efe4cf' })),
      tags: [T('INFLATION', 640, 110, span(t, TA(L, 'Inflation', d) - 0.2, d - 0.3), RT), T('SOME LOSE · SOME WIN', 980, 640, span(t, TA(L, 'Some people lose', d), d - 0.3), YT)] }), { wide: [[-0.5, 1.6, 4.2], [-0.4, 1.4, -2.8]] }),
  { id: 'I05', card: 'How Inflation Actually Works', sub: 'And who it really hurts' },
];

/* ================= ACT 1: THE CRIME SCENE ================= */
ACTS[1] = [
  { id: 'I06', card: '1. The Crime Scene' },
  SH18('I07', 'market18', [{ k: 'det', x: 0.0, walk: [-2.6, 0.4, 0.3, 4.0], view: 'q', dir: 1, expr: 'neutral', arms: [HOLD, null] }, { k: 'dot18', x: -0.9, walk: [-3.4, -0.6, 0.6, 4.3], view: 'q', dir: 1, expr: 'surprised' }],
    (t, d, L) => ({ tags: [T('PRICES ACROSS THE WHOLE ECONOMY', 640, 100, span(t, TA(L, 'across the whole', d) - 0.4, TA(L, '@N#1', d)), YT), T('THE BASKET', 330, 130, span(t, TA(L, 'imaginary shopping basket', d), d - 0.3), BT), T('CONSUMER PRICE INDEX (CPI)', 900, 620, span(t, TA(L, 'Consumer Price Index', d) - 0.5, d - 0.3), GT),
      ...['FOOD', 'RENT', 'PETROL', 'DOCTOR', 'HAIRCUT'].map((w, i) => T(w, 160 + i * 240, 200 + (i % 2) * 50, span(t, TA(L, 'food', d) + i * 0.45, TA(L, 'tens of thousands', d) + 1.2), { bg: '#f3e7cc', size: 28 }))] })),
  SH18('I08', 'market18', [{ k: 'det', x: 0.15, view: 'q', dir: -1, expr: happyAfter('@WENDELL#2', 'neutral', 'sly'), arms: [HOLD, null] }, { k: 'dot18', x: -0.85, view: 'q', dir: 1, expr: happyAfter('@WENDELL#2', 'happy', 'surprised'), arms: armsAt('@DOT#1', '>@DOT#1', [CHEER, null]) }],
    (t, d, L) => ({ post: posts(scaleFx(t, 0.4, TA(L, '@DOT#1', d), 1150, 250, 103)), tags: [T('+3% vs LAST YEAR', 280, 120, span(t, TA(L, '@DOT', d), d - 0.3), RT), T('SLOWER, NOT LOWER', 640, 640, span(t, TA(L, '@WENDELL#2', d), d - 0.3), YT)] })),
  SH18('I09', 'market18', [{ k: 'dot18', x: -0.8, view: 'q', dir: 1, expr: (t, L, d) => t > TA(L, '@DOT', d) ? 'surprised' : 'sad' }, { k: 'det', x: 0.2, view: 'q', dir: -1, expr: 'sly' }],
    (t, d, L) => ({ post: posts(escal(t, 0.3, TA(L, '@DOT', d), 1120, 140, TA(L, 'more slowly', d))), tags: [T('FED TARGET: ~2% A YEAR', 300, 120, span(t, TA(L, 'two percent', d) - 0.8, d - 0.3), GT), T('SINCE 2012', 300, 190, span(t, TA(L, 'Since 2012', d), d - 0.3), BT)] })),
];

/* ================= ACT 2: THREE SUSPECTS ================= */
const SUS = [{ k: 'cash', x: -1.3, view: 'front', expr: 'scared' }, { k: 'tanker', x: 0, view: 'front', expr: 'sad' }, { k: 'rumor', x: 1.3, view: 'front', expr: 'sly' }];
ACTS[2] = [
  { id: 'I10', card: '2. Three Suspects' },
  SH18('I11', 'lineup18', SUS.map((c, i) => Object.assign({}, c, { walk: [-4.5 + i * 0.2, c.x, 0.2 + i * 0.9, 2.2 + i * 0.9] })),
    (t, d) => ({ tags: [T('SUSPECT 1: TOO MUCH MONEY', 330, 600, span(t, 3.0, d - 0.3), GT), T('2: SHORTAGES', 700, 650, span(t, 3.6, d - 0.3), BT), T('3: EXPECTATIONS', 990, 600, span(t, 4.2, d - 0.3), RT)] }), { wide: [[0, 1.5, 5.6], [0, 1.1, 0]] }),
  SH18('I12', 'auction18', [{ k: 'cash', x: -1.6, view: 'q', dir: 1, expr: 'happy', arms: [CHEER, CHEER] }, { k: 'gus18', x: 0.2, view: 'q', dir: -1, expr: 'surprised', arms: [UP, null] }, { k: 'pip18', x: 1.2, view: 'q', dir: -1, expr: 'happy', arms: [null, UP] }],
    (t, d, L) => { const a = TA(L, 'more cash', d); const v = t < a ? 100 : Math.min(400, 100 * Math.pow(2, Math.floor((t - a) / 1.4) + 1)); if (getSet('auction18').bidBoard && getSet('auction18')._v !== v) { getSet('auction18')._v = v; getSet('auction18').bidBoard.userData.draw && getSet('auction18').bidBoard.userData.draw({ v: '$' + v }); }
      return { post: posts(sheets(t, a, { n: 50, lab: '$', col: '#cfe0c0', ink: '#3f6b4f', dur: 5 })), tags: [T('ONE PAINTING', 300, 120, span(t, TA(L, 'one painting', d), TA(L, '@N#1', d)), YT), T('TRILLIONS IN RELIEF', 330, 120, span(t, TA(L, 'trillions', d) - 0.3, d - 0.3), GT), T('RATES ~0%', 330, 190, span(t, TA(L, 'near zero', d) - 0.3, d - 0.3), BT), T('MONEY SUPPLY +~40% IN 2 YEARS', 900, 640, span(t, TA(L, 'forty percent', d) - 0.6, d - 0.3), RT)] }; }),
  SH18('I13', 'lineup18', [{ k: 'cash', x: -0.6, view: 'q', dir: 1, expr: 'scared', arms: [HOLD, null] }, { k: 'det', x: 0.7, view: 'q', dir: -1, expr: 'angry', arms: armsAt('@WENDELL', '>@WENDELL', [POINT, null]) }, { k: 'dot18', x: 1.5, view: 'q', dir: -1, expr: 'neutral', arms: [HOLD, null] }],
    (t, d, L) => ({ tags: [T('WHERE WERE YOU IN 2021?', 640, 100, span(t, 0.4, TA(L, '@CASH', d) + 1), YT), T('BANK ACCOUNTS · STOCK APPS · USED CARS', 640, 640, span(t, TA(L, 'Bank accounts', d), d - 0.3), GT)] })),
  SH18('I14', 'port18', [{ k: 'tanker', x: 0.5, view: 'q', dir: -1, expr: 'sad', arms: [HOLD, null] }, { k: 'det', x: -0.7, view: 'q', dir: 1, expr: 'neutral', arms: [CHIN, null] }],
    (t, d, L) => ({ tags: [T('FACTORIES SHUT', 300, 110, span(t, TA(L, 'factories shut', d), d - 0.3), RT), T('SHIPS QUEUED FOR WEEKS', 640, 170, span(t, TA(L, 'ships queued', d), d - 0.3), BT), T('NO CHIPS', 980, 110, span(t, TA(L, 'chips ran out', d), d - 0.3), YT), T('FEWER GOODS = HIGHER PRICES', 640, 640, span(t, TA(L, 'Fewer goods', d), TA(L, '@TANKER', d) + 0.5), GT)] }), { wide: [[0, 1.8, 6.0], [0, 1.0, -4]] }),
  SH18('I15', 'lineup18', [{ k: 'rumor', x: -1.1, view: 'q', dir: 1, expr: 'sly', arms: [CHIN, null] }, { k: 'baker', x: 0.1, view: 'q', dir: 1, expr: 'surprised' }, { k: 'pip18', x: 1.1, view: 'q', dir: -1, expr: 'surprised' }, { k: 'det', x: 2.0, view: 'q', dir: -1, expr: 'sly' }],
    (t, d, L) => ({ tags: [T('"PRICES WILL RISE"', 330, 110, span(t, 0.5, TA(L, '@RUMOR', d)), RT), T('BIGGER RAISES', 640, 600, span(t, TA(L, 'bigger raises', d), TA(L, '@RUMOR', d)), YT), T('EARLY PRICE HIKES', 940, 520, span(t, TA(L, 'raise prices early', d), TA(L, '@RUMOR', d)), YT), T('IT MAKES ITSELF COME TRUE', 640, 110, span(t, TA(L, 'makes itself', d), d - 0.3), GT)] })),
  SH18('I16', 'lineup18', SUS.map(c => Object.assign({}, c, { expr: 'scared' })),
    (t, d, L) => ({ post: posts(note(t, 0.8, d - 0.2, 640, 140, 520, 150, [['JUNE 2022', 30], ['INFLATION 9.1%', 52, RED18], ['highest in ~40 years', 24]], { fill: '#f3ead2' })) }), { wide: [[0, 1.4, 5.0], [0, 1.0, 0]] }),
];

/* ================= ACT 3: FOLLOW THE MONEY ================= */
const HILL = [[220, 150], [420, 260], [640, 380], [860, 480], [1060, 600]];
ACTS[3] = [
  { id: 'I17', card: '3. Follow the Money' },
  SH18('I18', 'paris18', [{ k: 'cantillon', x: 0.4, view: 'q', dir: -1, expr: (t, L, d) => t > TA(L, '@CANTILLON#1', d) ? 'sly' : 'neutral', arms: [HOLD, null] }, { k: 'det', x: -0.9, walk: [-3.0, -0.9, 0.3, 3.2], view: 'q', dir: 1, expr: 'surprised' }],
    (t, d, L) => ({ post: posts(sepia18(0.6)), tags: [T('RICHARD CANTILLON · 1720s', 640, 100, span(t, TA(L, 'Richard Cantillon', d) - 0.3, TA(L, '@CANTILLON', d)), BT), T('PARIS MONEY BUBBLE', 640, 640, span(t, TA(L, 'Paris money bubble', d) - 0.6, TA(L, '@CANTILLON', d)), YT)] })),
  SH18('I19', 'village18', [{ k: 'gran', x: 1.6, view: 'q', dir: -1, expr: 'neutral', arms: [HOLD, HOLD] }],
    (t, d, L) => ({ post: posts(coinsFlow(t, 0.3, HILL)), tags: [T('THE CANTILLON EFFECT', 640, 100, span(t, TA(L, 'Cantillon effect', d) - 0.4, TA(L, '@N#1', d)), RT), ...hillLabel(t, TA(L, 'Banks, governments', d), d - 0.3).map((o, i) => i ? Object.assign(o, { s: o.s * (t > TA(L, '@N#1', d) ? 1 : 0.0001) }) : o), T('OLD PRICES', 330, 330, span(t, TA(L, 'old prices', d) - 0.3, TA(L, '@N#1', d)), GT), T('THE BILL', 980, 330, span(t, TA(L, 'get the bill', d) - 0.3, d - 0.3), RT)] }), { wide: [[0, 2.2, 7.0], [0, 1.3, -1.5]] }),
  SH18('I20', 'porch18', [{ k: 'gus18', x: -0.9, view: 'q', dir: 1, expr: 'happy', arms: [HOLD, null] }, { k: 'pip18', x: 0.9, walk: [3.2, 0.9, 0.0, 2.5], view: 'q', dir: -1, expr: (t, L, d) => t > TA(L, '@GUS#1', d) ? 'sad' : 'happy', arms: armsAt('@PIP', '>@PIP', [CHEER, null]) }],
    (t, d, L) => ({ post: posts(houseTag(t, 0.4, TA(L, '@PIP', d), 960, 200, 300, 300), houseTag(t, TA(L, '@PIP', d), TA(L, '@N', d), 960, 200, 300, 380), t > TA(L, '@N', d) ? sepia18(k01(t, TA(L, '@N', d), TA(L, '@N', d) + 0.6)) : null),
      tags: [T('PAY +5%', 330, 130, span(t, TA(L, '@PIP', d) + 0.3, TA(L, '@N', d)), GT), T('HOUSE +26%', 330, 200, span(t, TA(L, '@GUS#1', d) + 0.6, TA(L, '@N', d)), RT), T('1500s SPAIN: SILVER FROM THE AMERICAS', 640, 100, span(t, TA(L, 'silver home', d) - 0.4, d - 0.3), BT), T('PRICES ~4x IN A CENTURY', 640, 640, span(t, TA(L, 'four times', d) - 0.5, d - 0.3), RT)] })),
  SH18('I21', 'office18', [{ k: 'det', x: 0.6, view: 'q', dir: -1, expr: 'sly', arms: [POINT, null] }, { k: 'dot18', x: -0.7, view: 'q', dir: 1, expr: happyAfter('@WENDELL#1', 'surprised', 'sad') }],
    (t, d, L) => ({ post: posts(rain(t, 0.4), string(t, 0.6, [[260, 160], [420, 300], [600, 420]]), bill20(t, TA(L, '@WENDELL#1', d), 1040, 560, 0.6, { lab: 'BOTTOM OF THE HILL', b: d - 0.2 })), tags: [T('A MOVING VAN: BOTTOM → TOP', 640, 100, span(t, TA(L, 'moving van', d), d - 0.3), YT)] })),
];

/* ================= ACT 4: THE VICTIMS ================= */
ACTS[4] = [
  { id: 'I22', card: '4. The Victims' },
  SH18('I23', 'bank18', [{ k: 'det', x: -0.4, view: 'q', dir: 1, expr: 'neutral', arms: [CHIN, null] }, { k: 'dot18', x: 0.6, view: 'q', dir: -1, expr: 'sad' }],
    (t, d, L) => ({ post: posts(note(t, 0.6, TA(L, '@N#1', d), 1030, 330, 300, 230, [['SAVINGS', 30], ['interest  +1.0%', 28, GRN18], ['inflation  -3.7%', 28, RED18], ['real  -2.7%', 40, RED18]], { fill: '#f3ead2' }), note(t, TA(L, '@N#1', d) + 0.3, d - 0.2, 1030, 330, 320, 210, [['RULE OF 72', 34], ['72 ÷ 3% = 24 yrs', 32, RED18], ['prices double', 24]], { fill: '#efe4cf' })),
      tags: [T('REAL RETURN', 300, 120, span(t, TA(L, 'real return', d) - 0.3, TA(L, '@N#1', d)), YT), T('HALF THE BUYING POWER, GONE', 330, 640, span(t, TA(L, 'Half your', d), d - 0.3), RT)] })),
  SH18('I24', 'bank18', [{ k: 'det', x: -0.5, view: 'q', dir: 1, expr: 'neutral', arms: armsAt('@WENDELL', '>@WENDELL', [POINT, null]) }, { k: 'clerk18', x: 0.9, dz: 0.2, view: 'q', dir: -1, expr: 'happy', arms: armsAt('@CLERK', '>@CLERK', [null, HOLD]) }],
    (t, d, L) => ({ tags: [T('10 YEARS IN A CARD: +$0', 990, 80, span(t, TA(L, '@CLERK', d), d - 0.3), RT), T('★ STICKER', 980, 620, span(t, TA(L, 'sticker', d), d - 0.2), YT)] })),
  SH18('I25', 'cottage18', [{ k: 'gran', x: 0.5, view: 'q', dir: -1, expr: (t, L, d) => t > TA(L, '@GRAN#1', d) ? 'sly' : 'happy', arms: [HOLD, HOLD] }, { k: 'dot18', x: -0.6, view: 'q', dir: 1, expr: 'happy' }],
    (t, d, L) => ({ post: posts(note(t, 0.5, TA(L, '@GRAN', d), 300, 330, 320, 220, [['SOCIAL SECURITY', 28], ['2023 raise: 8.7%', 30, GRN18], ['2027 raise: 3.6%', 30, GRN18]], { fill: '#f3ead2' })),
      tags: [T('FIXED PENSION = LESS EVERY YEAR', 640, 100, span(t, 0.6, TA(L, 'Social Security', d)), RT), T('RAISE: JANUARY', 330, 600, span(t, TA(L, '@GRAN#1', d), d - 0.3), GT), T('PRICES: MARCH', 330, 660, span(t, TA(L, 'prices came', d), d - 0.3), RT)] })),
  SH18('I26', 'factory18', [{ k: 'pip18', x: -1.5, view: 'q', dir: 1, expr: (t, L, d) => t > TA(L, '@BOSS#1', d) ? 'sad' : 'angry', arms: armsAt('@PIP', '>@PIP#1', [SHRUG, null]) }, { k: 'boss18', x: -0.4, view: 'q', dir: -1, expr: 'sly', arms: [HOLD, null] }],
    (t, d, L) => ({ post: posts(race(t, 0.4, TA(L, '@PIP', d), 640, 150, [1, 0.55])), tags: [T('PRICES +6%', 330, 600, span(t, TA(L, 'six percent', d), d - 0.3), RT), T('PAY +3%', 330, 660, span(t, TA(L, 'Three percent', d), d - 0.3), GT), T('REAL PAY FELL ~2 YEARS (2021-23)', 900, 640, span(t, TA(L, 'about two years', d) - 0.5, TA(L, '@PIP', d)), YT)] })),
  SH18('I27', 'market18', [{ k: 'det', x: 0.5, view: 'q', dir: -1, expr: 'angry', arms: [HOLD, null] }, { k: 'dot18', x: -0.6, view: 'q', dir: 1, expr: 'sly' }],
    (t, d, L) => ({ post: posts(shrinkPack(t, 0.4, TA(L, '@WENDELL', d), 300, 360, 'cereal'), shrinkPack(t, TA(L, '@WENDELL', d), d - 0.2, 1000, 360, 'crisps')), tags: [T('SHRINKFLATION', 640, 100, span(t, TA(L, 'Shrinkflation', d) - 0.3, d - 0.3), RT), T('SAME PRICE · LESS INSIDE', 640, 640, span(t, TA(L, 'Same price', d), TA(L, '@WENDELL', d) + 1), YT)] })),
  SH18('I28', 'apartment18', [{ k: 'buyerA', x: -0.5, view: 'q', dir: 1, expr: 'sad', arms: [HOLD, null] }, { k: 'buyerB', x: 0.5, view: 'q', dir: -1, expr: 'sad' }],
    (t, d, L) => ({ post: posts(note(t, 0.5, d - 0.2, 980, 300, 260, 200, [['FOR SALE', 34, RED18], ['1st home', 26]], { fill: '#f3ead2' }), inkStamp(t, TA(L, 'house prices up', d), 'PRICE UP', 980, 260), inkStamp(t, TA(L, 'mortgage rates up', d), 'RATES UP', 980, 360)),
      tags: [T('HIT TWICE', 330, 120, span(t, TA(L, 'hit twice', d) - 0.2, d - 0.3), RT)] })),
];

/* ================= ACT 5: THE ONES WHO GOT AWAY ================= */
ACTS[5] = [
  { id: 'I29', card: '5. The Ones Who Got Away' },
  SH18('I30', 'office18', [{ k: 'det', x: 0.5, view: 'q', dir: -1, expr: 'sly', arms: [POINT, null] }],
    (t, d) => ({ post: posts(rain(t, 0.4), note(t, 0.3, d - 0.2, 360, 360, 360, 250, [['MOTIVE', 44, RED18], ['who benefits?', 30], ['borrowers · owners · govt', 22]], { fill: '#e3c77a' })) })),
  SH18('I31', 'porch18', [{ k: 'gus18', x: 0.5, view: 'q', dir: -1, expr: 'happy', arms: [HOLD, null] }, { k: 'det', x: -0.7, view: 'q', dir: 1, expr: 'neutral', arms: [CHIN, null] }],
    (t, d, L) => ({ post: posts(note(t, 0.4, d - 0.2, 1020, 260, 300, 190, [['30-YEAR FIXED', 30], ['$1,800 / month', 34, GRN18], ['2019 → today: same', 22]], { fill: '#f3ead2' })),
      tags: [T('PAY ↑', 260, 150, span(t, TA(L, 'pay and the prices', d), d - 0.3), GT), T('PRICES ↑', 260, 220, span(t, TA(L, 'pay and the prices', d) + 0.3, d - 0.3), RT), T('DEBT GETS LIGHTER', 640, 640, span(t, TA(L, 'debt gets lighter', d) - 0.3, d - 0.3), YT)] })),
  SH18('I32', 'village18', [{ k: 'gus18', x: -1.3, view: 'q', dir: 1, expr: 'happy', arms: [CHEER, null] }, { k: 'gran', x: 1.5, view: 'q', dir: -1, expr: 'sad' }],
    (t, d, L) => ({ post: posts(coinsFlow(t, 0.2, HILL.slice(0, 3), 14)), tags: [T('HOUSES · LAND · BUSINESSES · SHARES', 640, 100, span(t, TA(L, 'Houses, land', d) - 0.3, TA(L, '@N#1', d)), GT), T('CASH IN A PURSE: FLAT', 980, 640, span(t, 1.0, TA(L, '@N#1', d)), RT), T('SHORT RUN: CAN FALL HARD', 330, 640, span(t, TA(L, 'fall hard', d) - 0.5, d - 0.3), YT)] }), { wide: [[0, 2.0, 6.5], [0, 1.2, -1]] }),
  SH18('I33', 'capitol18', [{ k: 'dot18', x: -1.2, view: 'q', dir: 1, expr: (t, L, d) => t > TA(L, '@WENDELL', d) ? 'sly' : 'surprised', arms: armsAt('@DOT', '>@DOT', [POINT, null]) }, { k: 'det', x: -0.3, view: 'q', dir: -1, expr: 'sly' }],
    (t, d, L) => ({ post: posts(debtBar(t, TA(L, 'Second World War', d) - 0.8, TA(L, '@DOT', d), 1000, 360)), tags: [T('THE BIGGEST BORROWER', 330, 110, span(t, 0.4, TA(L, 'Second World War', d)), BT), T('GROWTH + INFLATION', 330, 640, span(t, TA(L, 'Growth did', d), d - 0.3), GT)] })),
];

/* ================= ACT 6: WHEN THE THIEF GOES WILD ================= */
ACTS[6] = [
  { id: 'I34', card: '6. When the Thief Goes Wild' },
  SH18('I35', 'rome18', [{ k: 'diocletian', x: 0.3, view: 'q', dir: -1, expr: (t, L, d) => t > TA(L, '@N#2', d) ? 'scared' : 'sly', arms: armsAt('@DIOCLETIAN', '>@DIOCLETIAN', [UP, null]) }, { k: 'baker', x: -1.1, view: 'q', dir: 1, expr: (t, L, d) => t > TA(L, '@DIOCLETIAN', d) ? 'angry' : 'neutral' }],
    (t, d, L) => ({ post: posts(sepia18(0.45), note(t, TA(L, '@N#1', d), TA(L, '@N#2', d) + 1.5, 1000, 330, 330, 250, [['EDICT ON PRICES · 301 AD', 24], ['1,000+ goods', 28], ['2 chickens: 60 denarii', 26, RED18]], { fill: '#e8e0cc' })),
      tags: [T('SILVER COIN → BARELY ANY SILVER', 640, 100, span(t, 0.8, TA(L, '@N#1', d)), YT), T('HIGH PRICES: ILLEGAL', 330, 120, span(t, TA(L, 'illegal', d) - 0.3, TA(L, '@N#2', d)), RT), T('GOODS VANISHED', 330, 640, span(t, TA(L, 'Goods vanished', d) - 0.3, d - 0.3), RT)] })),
  SH18('I36', 'tv70s18', [{ k: 'buyerA', x: -1.0, view: 'q', dir: 1, expr: 'surprised' }, { k: 'buyerB', x: -0.1, view: 'q', dir: 1, expr: 'neutral' }],
    (t, d, L) => ({ post: posts(sepia18(0.35), tvScreen(t, 0.3, TA(L, '@N#1', d) + 1.5, 1000, 330, ['WAGE + PRICE FREEZE', 'AUG 15, 1971'])), tags: [T('FREEZE ENDS → PRICES JUMP', 330, 120, span(t, TA(L, 'freeze ended', d) - 0.3, d - 0.3), RT), T('1980: NEARLY 15%', 640, 640, span(t, TA(L, 'fifteen percent', d) - 0.6, d - 0.3), RT)] })),
  SH18('I37', 'fed18', [{ k: 'fedchair', x: 0.3, view: 'q', dir: -1, expr: (t, L, d) => t > TA(L, '@N#1', d) ? 'sad' : 'angry', arms: [UP, null] }],
    (t, d, L) => ({ post: posts(gauge(t, 0.5, TA(L, '@N#1', d) + 2, 330, 360, 'INTEREST RATE', 5, 20, 1.5, TA(L, 'twenty percent', d), '%'), flash(t, TA(L, 'twenty percent', d), '#ffd8a0')),
      tags: [T('MORTGAGES 18%+', 980, 120, span(t, TA(L, 'Mortgage rates', d), TA(L, '@N#1', d) + 1.5), RT), T('TWO RECESSIONS', 980, 120, span(t, TA(L, 'Two recessions', d), TA(L, 'inflation broke', d)), BT), T('INFLATION BROKE', 640, 640, span(t, TA(L, 'inflation broke', d) - 0.2, d - 0.3), GT)] }), { wide: [[0.3, 1.6, 5.0], [0.3, 1.4, 0]] }),
  SH18('I38', 'berlin18', [{ k: 'baker', x: 0.6, dz: -0.2, view: 'q', dir: -1, expr: 'sly', arms: [HOLD, null] }, { k: 'det', x: -0.6, view: 'q', dir: 1, expr: (t, L, d) => t > TA(L, '@BAKER#1', d) ? 'sad' : 'surprised' }],
    (t, d, L) => ({ post: posts(grey(0.7), zeros(t, 1.0, TA(L, '@BAKER', d), 640, 120, '200,'), sheets(t, TA(L, 'paid twice', d), { n: 40, lab: 'M', col: '#e8e0cc', ink: '#5a4a3a', dur: 4 })),
      tags: [T('GERMANY · 1923', 300, 120, span(t, 0.3, TA(L, 'single loaf', d)), BT), T('PRICES DOUBLING EVERY FEW DAYS', 900, 640, span(t, TA(L, 'doubling', d) - 0.3, TA(L, '@BAKER', d)), RT)] })),
  SH18('I39', 'harare18', [{ k: 'det', x: 0.6, view: 'q', dir: -1, expr: 'sly', arms: [HOLD, null] }],
    (t, d, L) => ({ post: posts(bigNote(t, 0.4, TA(L, '@N#1', d) + 0.4, 520, 330), note(t, TA(L, 'souvenirs', d), TA(L, '@N#1', d) + 0.4, 330, 560, 230, 90, [['SOUVENIR: $5', 30, RED18]], { fill: '#f3ead2' })),
      tags: [T('GOVERNMENT PRINTS TO PAY ITS BILLS', 640, 100, span(t, TA(L, 'printing money', d) - 0.5, d - 0.3), RT), T('INDEPENDENT CENTRAL BANK = LOCK', 640, 640, span(t, TA(L, 'independent', d) - 0.3, d - 0.3), GT)] }), { wide: [[-0.4, 1.4, 4.4], [-0.6, 1.2, 0]] }),
  SH18('I40', 'depression18', [{ k: 'dot18', x: -0.5, view: 'q', dir: 1, expr: 'sad' }, { k: 'det', x: 0.6, view: 'q', dir: -1, expr: (t, L, d) => t > TA(L, '@WENDELL', d) ? 'happy' : 'sad' }],
    (t, d, L) => ({ post: posts(sepia18(t < TA(L, '@DOT', d) ? 0.7 : 0.7 * (1 - k01(t, TA(L, '@DOT', d), TA(L, '@DOT', d) + 0.8)))), tags: [T('DEFLATION', 640, 100, span(t, TA(L, 'deflation', d) - 0.3, TA(L, '@DOT', d)), RT), T('PEOPLE WAIT → JOBS CUT', 330, 640, span(t, TA(L, 'people wait', d), TA(L, 'Great Depression', d) + 1), YT), T('1929-33: PRICES -25% · 1 IN 4 JOBLESS', 640, 640, span(t, TA(L, 'Great Depression', d), TA(L, '@DOT', d)), BT)] })),
];

/* ================= ACT 7: THE STAKEOUT ================= */
ACTS[7] = [
  { id: 'I41', card: '7. The Stakeout' },
  SH18('I42', 'car18', [{ k: 'det', x: -0.5, view: 'q', dir: 1, expr: 'neutral', arms: [CHIN, null] }, { k: 'dot18', x: 0.4, view: 'q', dir: -1, expr: 'surprised', arms: [HOLD, null] }],
    (t, d, L) => { const s = getSet('car18'); const p = t < TA(L, '@N#1', d) ? '$3.05' : (t < TA(L, 'four dollars', d) ? '$3.65' : '$4.02'); if (s._p !== p) { s._p = p; s.price.userData.draw && s.price.userData.draw({ p }); }
      return { post: posts(rain(t, 0.7)), tags: [T('2025: UNDER 3%', 330, 110, span(t, 0.4, TA(L, 'end of February', d)), GT), T('STRAIT OF HORMUZ', 330, 110, span(t, TA(L, 'Hormuz', d) - 0.6, TA(L, '@N#1', d)), RT), T('BRENT: $61 → $118', 330, 110, span(t, TA(L, 'sixty one', d) - 0.5, d - 0.3), RT), T('PETROL > $4 / GALLON', 980, 640, span(t, TA(L, 'four dollars', d) - 0.3, d - 0.3), YT)] }; }),
  SH18('I43', 'car18', [{ k: 'det', x: -0.1, view: 'q', dir: 1, expr: 'sly', arms: armsAt('@WENDELL#1', '>@WENDELL#1', [POINT, null]) }, { k: 'dot18', x: 0.7, view: 'q', dir: -1, expr: 'neutral', arms: [HOLD, null] }],
    (t, d, L) => ({ post: posts(rain(t, 0.6), note(t, 0.4, TA(L, '@WENDELL', d), 190, 250, 250, 190, [['SEPT 2026', 26], ['HEADLINE 3.7%', 34, RED18], ['CORE 2.6%', 34, GRN18]], { fill: '#1f2b24', col: '#ece6d8' })),
      tags: [T('CORE = NO FOOD, NO ENERGY', 640, 640, span(t, TA(L, 'core inflation', d), TA(L, '@WENDELL', d)), BT), T('FEVER OR INFECTION?', 640, 640, span(t, TA(L, '@WENDELL', d) + 0.4, TA(L, '@DOT', d) + 0.5), YT), T('SHIPPING · PLASTIC · FERTILISER · FLIGHTS', 360, 110, span(t, TA(L, 'Shipping, plastic', d) - 0.3, d - 0.3), RT)] })),
  SH18('I44', 'pizza18', [{ k: 'dot18', x: -0.5, view: 'q', dir: 1, expr: (t, L, d) => t > TA(L, '@TONY', d) ? 'sad' : 'happy' }, { k: 'tony', x: 0.8, view: 'q', dir: -1, expr: 'sly', arms: armsAt('@TONY', '>@TONY', [SHRUG, null]) }],
    (t, d, L) => ({ tags: [T('PETROL ↓', 330, 110, span(t, 0.4, TA(L, '@TONY', d)), GT), T('PIZZA: $26.50 STAYS', 980, 110, span(t, TA(L, '@TONY', d) + 0.3, TA(L, '@N', d) + 2), RT), T('STICKY ON THE WAY DOWN', 640, 640, span(t, TA(L, 'sticky', d) - 0.3, TA(L, 'contracts reset', d) + 1), YT), T('HAPPY ENDING = PAY CATCHES UP', 640, 640, span(t, TA(L, 'paychecks catching', d) - 1.2, d - 0.3), GT)] })),
];

/* ================= ACT 8: YOUR WALLET + ENDING ================= */
const showCards = (s, t, L, d, n, qs) => { s.cards.forEach((c, i) => { const a = i < qs.length ? TA(L, qs[i], d) : 1e9; c.visible = t >= a; if (c.visible) { const k = pop(t, a); c.position.set(i % 2 ? 1.9 : -1.9, 2.35 - Math.floor(i / 2) * 0.62, (s.z0 || 0) + 2.3); c.scale.setScalar(Math.max(0.01, k) * 1.45); } }); };
ACTS[8] = [
  { id: 'I45', card: 'Your Wallet' },
  SH18('I46', 'wallet18', [{ k: 'stromi', x: 0.0, view: 'front', expr: 'happy', who: 'STROMI', arms: [null, null] }],
    (t, d, L, s) => { showCards(s, t, L, d, 2, ['One: think', 'Two: cash']); return { tags: [T('3% RAISE IN A 4% YEAR = PAY CUT', 640, 640, span(t, TA(L, 'three percent raise', d), TA(L, 'Two: cash', d)), RT), T('LONG-TERM MONEY MUST OUTGROW PRICES', 640, 640, span(t, TA(L, 'has to grow', d) - 1, d - 0.3), GT)] }; }, { noClose: true, wide: [[0, 1.5, 4.6], [0, 1.4, 0]] }),
  SH18('I47', 'wallet18', [{ k: 'stromi', x: 0.0, view: 'front', expr: 'sly', who: 'STROMI', arms: [null, null] }],
    (t, d, L, s) => { showCards(s, t, L, d, 5, [-1e9, -1e9, 'Three', 'Four', 'Five']); return { tags: [T('I BONDS · TIPS (US)', 330, 640, span(t, TA(L, 'I bonds', d), TA(L, 'Four', d)), GT), T('CREDIT CARD 20%: PAY IT OFF', 960, 640, span(t, TA(L, 'twenty percent', d) - 0.8, TA(L, 'Five', d)), RT)] }; }, { noClose: true, flip: 1, wide: [[0, 1.5, 4.6], [0, 1.4, 0]] }),
  SH18('I48', 'cottage18', [{ k: 'gran', x: 0.3, view: 'q', dir: -1, expr: 'happy', arms: armsAt('@GRAN', '>@GRAN', [HOLD, null]) }, { k: 'dot18', x: -0.6, view: 'q', dir: 1, expr: (t, L, d) => t > TA(L, '@WENDELL', d) ? 'surprised' : 'happy', arms: armsAt('@DOT', '>@DOT', [HOLD, null]) }, { k: 'det', x: 1.2, view: 'q', dir: -1, expr: 'happy' }],
    (t, d, L) => ({ post: posts(confetti(t, 0.3), bill20(t, TA(L, '@GRAN', d) + 0.5, 1040, 580, 0.6, { b: TA(L, '@N', d) + 3 }), note(t, TA(L, 'one more envelope', d), TA(L, '@N', d) + 3, 300, 330, 260, 160, [['I BOND', 36, GRN18], ['keeps up', 24]], { fill: '#f3ead2' }), fadeOut(t, d, 1.6)),
      tags: [T('DOT · 11TH BIRTHDAY', 980, 110, span(t, 0.4, TA(L, '@N', d)), YT), T('PRICES WILL KEEP RISING', 640, 640, span(t, TA(L, 'Prices will keep', d) - 0.3, d - 0.4), RT)] })),
  { id: 'I49', card: 'Watch next: Rockefeller, the first billionaire', sub: 'General education only, not financial advice. Figures: BLS, Fed, SSA, EIA.' },
];
