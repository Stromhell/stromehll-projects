// LT act 0 - Cold open: the $0 Gamer Jet rolls out, the old podcast clip ('private jets don't seem great'), views falling, the trust meter appears, title TRUST ME, BRO.
// Plates: hangar (stand-in warehouse), podcast, chart, tech_studio (stand-in studio), title.
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
// ---- act-local helpers (copied from jack-doherty helpers) ----
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const ease = (lt, t0, a, b, d = .8) => a + (b - a) * E.io(K.seg(lt, t0, t0 + d));
const card = (c, t, lt, o = {}) => K.card(c, t, lt, Object.assign({}, o, { px: Math.min(52, o.px ?? 42), until: o.until ?? (o.at ?? 0) + 3.6 }));
const dateTag = (c, s, x, y, lt, t0, px = 40, until = 99) => { const a = E.back(K.seg(lt, t0, t0 + .35)) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.rotate(-.03); c.font = `${px}px Anton`; const w = c.measureText(s).width + 36; c.fillStyle = '#f4ead2'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -px * .75, w, px * 1.5, 6); c.fill(); c.stroke(); txt(c, s, 0, 0, px, '#8a2a1a', 'center', 'Anton'); c.restore(); };
const ntag = (c, x, y, text, a = 1, o = {}) => { a = K.clamp(a); if (a <= 0) return; const px = o.px ?? 34; c.save(); c.globalAlpha = Math.min(1, a * 1.4); c.translate(x, y); c.scale(.7 + .3 * a, .7 + .3 * a);
  c.font = `${px}px Anton`; const w = c.measureText(text).width + px * .9, h = px * 1.45; c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, -w / 2 + 4, -h / 2 + 5, w, h, h / 2); c.fill();
  c.fillStyle = o.bg || GOLD; rr(c, -w / 2, -h / 2, w, h, h / 2); c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); txt(c, text, 0, 2, px, o.col || INK, 'center', 'Anton'); c.restore(); };
const nameOn = (lt, t0, d = 3.2) => pop(lt, t0, .4) * (1 - K.seg(lt, t0 + d, t0 + d + .4));
const dust = (c, lt, n, col, x0, w, y0, h) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * 14 * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.12 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
const unscale = cc => { const m = cc.getTransform(); cc.setTransform(Math.hypot(m.a, m.b), 0, 0, Math.hypot(m.c, m.d), m.e, m.f); };
const bubble = (c, s, x, y, lt, t0, until = 99, px = 38, tx = null, ty = null) => { const a = E.back(K.seg(lt, t0, t0 + .3)) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.font = `${px}px Anton`; const lines = s.split('\n'), w = Math.max(...lines.map(l => c.measureText(l).width)) + 50, h = lines.length * px * 1.2 + 30;
  c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -w / 2, -h / 2, w, h, 24); c.fill(); c.stroke(); if (tx != null) { c.beginPath(); c.moveTo(-18, h / 2 - 3); c.lineTo((tx - x) / a, (ty - y) / a); c.lineTo(18, h / 2 - 3); c.fill(); c.stroke(); c.fillRect(-16, h / 2 - 8, 32, 8); }
  lines.forEach((l, i) => txt(c, l, 0, -h / 2 + 15 + px * .6 + i * px * 1.2, px, INK, 'center', 'Anton')); c.restore(); };
const puff = (c, x, y, lt, t0, d = .8, s = 1, col = '210,195,170') => { const u = K.seg(lt, t0, t0 + d); if (u <= 0 || u >= 1) return; for (let k = 0; k < 6; k++) { const a = k * 1.05, r = (20 + 60 * u) * s; c.fillStyle = `rgba(${col},${.5 * (1 - u)})`; c.beginPath(); c.arc(x + Math.cos(a) * 40 * u * s, y - 20 * s - Math.abs(Math.sin(a)) * 30 * u * s, r, 0, 7); c.fill(); } };
const slideIn = (lt, t0, d = .5) => E.out(K.seg(lt, t0, t0 + d));
// plate with a stand-in until the painted plate exists (picked per frame, after images load)
const okImg = n => { const im = K.imgs[n]; return !!(im && im.complete && im.naturalWidth > 0); };
const pick = (want, alt) => okImg(want) ? want : alt;
// LT kit props may still be no-op stubs while the kit agent writes them: use a temporary drawing until then
const isReal = n => typeof LT[n] === 'function' && !/^\(\)\s*=>\s*\{\s*\}$/.test(LT[n].toString().trim());
const tmpJet = (c, x, y, s, t = 0) => { c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round';
  c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(0, 0, 820, 40, 0, 0, 7); c.fill();
  const gear = (gx, top, r) => { c.fillStyle = '#5a5e66'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(gx - 9, top, 18, -r - top); c.strokeRect(gx - 9, top, 18, -r - top); c.fillStyle = '#1c1c22'; c.beginPath(); c.arc(gx, -r, r, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#9aa0a8'; c.beginPath(); c.arc(gx, -r, r * .45, 0, 7); c.fill(); c.strokeStyle = '#3a3e46'; c.lineWidth = 4; for (let k = 0; k < 4; k++) { const a = t * 6 + k * Math.PI / 2; c.beginPath(); c.moveTo(gx, -r); c.lineTo(gx + Math.cos(a) * r * .42, -r + Math.sin(a) * r * .42); c.stroke(); } };
  gear(520, -560, 40); gear(-90, -560, 50); gear(-170, -560, 50);
  // tail fin + stabiliser
  c.fillStyle = '#eef0f2'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(-520, -840); c.lineTo(-760, -1330); c.lineTo(-880, -1330); c.lineTo(-800, -820); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#2a4a7a'; c.beginPath(); c.moveTo(-700, -1210); c.lineTo(-760, -1330); c.lineTo(-880, -1330); c.lineTo(-840, -1210); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#e4e6ea'; c.beginPath(); c.ellipse(-780, -1120, 150, 22, -.05, 0, 7); c.fill(); c.stroke();
  // fuselage
  const g = c.createLinearGradient(0, -860, 0, -540); g.addColorStop(0, '#ffffff'); g.addColorStop(.55, '#eef0f3'); g.addColorStop(1, '#b8bec8'); c.fillStyle = g;
  c.beginPath(); c.moveTo(770, -650); c.bezierCurveTo(760, -760, 690, -850, 560, -858); c.lineTo(-420, -858); c.bezierCurveTo(-600, -850, -720, -840, -800, -805); c.lineTo(-810, -770); c.bezierCurveTo(-700, -700, -560, -580, -420, -556); c.lineTo(560, -548); c.bezierCurveTo(690, -550, 760, -590, 770, -650); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = '#2a4a7a'; c.lineWidth = 10; c.beginPath(); c.moveTo(-560, -640); c.lineTo(700, -640); c.stroke(); c.strokeStyle = '#b08a3a'; c.lineWidth = 4; c.beginPath(); c.moveTo(-540, -622); c.lineTo(690, -622); c.stroke();
  // cockpit + cabin windows + door
  c.fillStyle = '#1e2a3a'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(600, -800); c.lineTo(700, -770); c.lineTo(722, -738); c.lineTo(610, -742); c.closePath(); c.fill(); c.stroke();
  for (let k = 0; k < 7; k++) { const wx = -330 + k * 108; c.fillStyle = '#2a3a52'; c.beginPath(); c.ellipse(wx, -712, 24, 32, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = 'rgba(200,230,255,.5)'; c.beginPath(); c.ellipse(wx - 7, -722, 7, 12, 0, 0, 7); c.fill(); }
  c.strokeStyle = 'rgba(40,40,50,.7)'; c.lineWidth = 4; rr(c, 450, -822, 96, 250, 14); c.stroke();
  // engines (three rear, one visible on this side + centre intake)
  c.fillStyle = '#d8dce2'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, -660, -940, 280, 98, 46); c.fill(); c.stroke(); c.fillStyle = '#3a3e46'; c.beginPath(); c.ellipse(-384, -891, 14, 42, 0, 0, 7); c.fill(); c.fillStyle = '#9aa0a8'; c.fillRect(-560, -846, 60, 20);
  // wing
  c.fillStyle = '#dfe3e8'; c.beginPath(); c.moveTo(300, -578); c.lineTo(-120, -578); c.lineTo(-420, -500); c.lineTo(-330, -488); c.lineTo(260, -556); c.closePath(); c.fill(); c.stroke();
  // lights
  const bl = Math.sin(t * 5) > .4; if (bl) { TW.glow(c, 0, -866, 60, '255,60,40', .8); } c.fillStyle = bl ? '#ff4a3a' : '#7a2a24'; c.beginPath(); c.arc(0, -866, 10, 0, 7); c.fill();
  if (Math.sin(t * 7 + 1) > .8) TW.glow(c, -860, -1330, 70, '255,255,255', .9);
  TW.glow(c, -400, -496, 30, '80,255,120', .7);
  c.restore(); };
const JET = (c, x, y, s, t, roll = 0) => isReal('jet') ? LT.jet(c, x, y, s, t, roll) : tmpJet(c, x, y, s, t);
const tmpMeter = (c, x, y, s, v, t = 0) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -124, -92, 260, 200, 22); c.fill(); c.fillStyle = '#2a2a32'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, -130, -100, 260, 200, 22); c.fill(); c.stroke();
  c.fillStyle = '#f4ead2'; rr(c, -116, -86, 232, 172, 14); c.fill(); const cy = 40, R = 96, a0 = Math.PI * 1.1, a1 = Math.PI * 1.9;
  const cols = ['#d8342a', '#e88a2a', '#e8c43a', '#7ac04a', '#2ea84a']; for (let k = 0; k < 5; k++) { c.strokeStyle = cols[k]; c.lineWidth = 18; c.beginPath(); c.arc(0, cy, R - 10, a0 + (a1 - a0) * k / 5, a0 + (a1 - a0) * (k + 1) / 5); c.stroke(); }
  c.strokeStyle = INK; c.lineWidth = 3; for (let k = 0; k <= 10; k++) { const a = a0 + (a1 - a0) * k / 10; c.beginPath(); c.moveTo(Math.cos(a) * (R - 22), cy + Math.sin(a) * (R - 22)); c.lineTo(Math.cos(a) * (R - 32 - (k % 5 ? 0 : 8)), cy + Math.sin(a) * (R - 32 - (k % 5 ? 0 : 8))); c.stroke(); }
  const vv = K.clamp(v + Math.sin(t * 13) * .008 + Math.sin(t * 3.1) * .006), an = a0 + (a1 - a0) * vv; c.strokeStyle = '#c8202a'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, cy); c.lineTo(Math.cos(an) * (R - 14), cy + Math.sin(an) * (R - 14)); c.stroke();
  c.fillStyle = INK; c.beginPath(); c.arc(0, cy, 12, 0, 7); c.fill(); txt(c, 'TRUST', 0, 66, 30, INK, 'center', 'Anton'); txt(c, '0', -76, 52, 18, '#8a2a1a', 'center', 'Anton'); txt(c, 'FULL', 78, 52, 16, '#1e6a2a', 'center', 'Anton');
  c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.ellipse(-40, -50, 70, 22, -.2, 0, 7); c.fill(); c.restore(); };
const tmpHUD = (c, lt, v0, v1, t0, d) => { const u = K.seg(lt, t0, t0 + d), drop = v1 < v0 - .01; let v = v0 + (v1 - v0) * E.io(u); if (drop && lt > t0 + d) v += Math.sin((lt - t0 - d) * 16) * .035 * Math.exp(-(lt - t0 - d) * 3);
  if (drop && lt > t0 && lt < t0 + d + .9) TW.glow(c, 1720, 150, 200, '255,40,30', .5 * (1 - K.seg(lt, t0 + d, t0 + d + .9)) * (.6 + .4 * Math.sin(lt * 30)));
  tmpMeter(c, 1720, 150, .8, v, lt); };
const meterHUD = (c, lt, v0, v1, t0, d) => { c.save(); c.fillStyle = 'rgba(8,8,16,.62)'; c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 3; rr(c, 1572, 48, 296, 210, 26); c.fill(); c.stroke(); c.restore(); isReal('meterHUD') ? LT.meterHUD(c, lt, v0, v1, t0, d) : tmpHUD(c, lt, v0, v1, t0, d); };
// meter that slides in from the right at tIn
const meterIn = (c, lt, tIn, v0, v1 = v0, t0 = 0, d = 1) => { const a = slideIn(lt, tIn, .6); if (a <= 0) return; c.save(); c.translate((1 - a) * 420, 0); meterHUD(c, lt, v0, v1, t0, d); c.restore(); };
const tmpGpu = (c, x, y, s, fans = 1, t = 0) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#2a2c32'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -160, -65, 320, 130, 12); c.fill(); c.stroke(); c.fillStyle = '#c8ccd2'; c.fillRect(150, -70, 18, 150); c.strokeRect(150, -70, 18, 150); c.fillStyle = '#b08a3a'; c.fillRect(-120, 62, 200, 12);
  for (const fx of [-75, 55]) { c.fillStyle = '#16161a'; c.beginPath(); c.arc(fx, 0, 52, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#4a4e58'; for (let k = 0; k < 7; k++) { c.save(); c.translate(fx, 0); c.rotate(t * fans * 20 + k * .9); c.beginPath(); c.ellipse(24, 0, 22, 8, .5, 0, 7); c.fill(); c.restore(); } c.fillStyle = '#e8402a'; c.beginPath(); c.arc(fx, 0, 10, 0, 7); c.fill(); }
  c.restore(); };
const GPU = (c, x, y, s, fans, t) => isReal('gpu') ? LT.gpu(c, x, y, s, fans * .3, t) : tmpGpu(c, x, y, s, fans, t);
// hand-held GPU (two-hand carry looks: held in the near hand, card centre just above the fist)
const HGPU = (s = .45) => ({ near: (cc, t) => { cc.save(); unscale(cc); GPU(cc, 0, -20, s, 1, t || 0); cc.restore(); } });
const HPHONE = (s = 1, col = '#9ad8ff') => ({ near: cc => { cc.save(); unscale(cc); cc.scale(s, s); cc.fillStyle = '#1a1a22'; cc.strokeStyle = INK; cc.lineWidth = 3; rr(cc, -16, -32, 32, 58, 6); cc.fill(); cc.stroke(); cc.fillStyle = col; cc.fillRect(-12, -27, 24, 44); cc.restore(); } });
const sunRays = (c, lt, x, y, n = 6, len = 1400, col = '255,240,200', al = .08) => { c.save(); c.globalCompositeOperation = 'screen'; for (let k = 0; k < n; k++) { const a = Math.PI * .5 + (k - n / 2) * .12 + Math.sin(lt * .3 + k) * .02; const g = c.createLinearGradient(x, y, x + Math.cos(a) * len, y + Math.sin(a) * len); g.addColorStop(0, `rgba(${col},${al * (1 + .3 * Math.sin(lt + k))})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a - .04) * len, y + Math.sin(a - .04) * len); c.lineTo(x + Math.cos(a + .04) * len, y + Math.sin(a + .04) * len); c.closePath(); c.fill(); } c.restore(); };
for (const n of ['hangar', 'tech_studio', 'warehouse', 'studio', 'podcast', 'chart', 'title']) K.load(n, PL + n + '.jpg');
// little orange ground-crew cone, bottom-centre
const cone = (c, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(0, 0, 60, 12, 0, 0, 7); c.fill(); c.fillStyle = '#e8641e'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-26, -150); c.lineTo(26, -150); c.lineTo(46, -14); c.lineTo(-46, -14); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#f4f4f0'; c.fillRect(-34, -90, 68, 22); c.fillStyle = '#e8641e'; c.fillRect(-56, -16, 112, 16); c.strokeRect(-56, -16, 112, 16); c.restore(); };
// fake video tile (our own generic UI): thumbnail with a mini jet + title line
const videoTile = (c, x, y, s, lt, star) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, 10, 12, 700, 330, 18); c.fill(); c.fillStyle = '#16161c'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, 0, 0, 700, 330, 18); c.fill(); c.stroke();
  const g = c.createLinearGradient(0, 14, 0, 220); g.addColorStop(0, '#5ab0f0'); g.addColorStop(1, '#f0c890'); c.fillStyle = g; rr(c, 14, 14, 300, 200, 10); c.fill(); c.save(); rr(c, 14, 14, 300, 200, 10); c.clip(); JET(c, 165, 196, .19, lt); c.restore();
  c.fillStyle = 'rgba(0,0,0,.75)'; rr(c, 252, 186, 54, 22, 4); c.fill(); txt(c, '19:42', 279, 198, 16, '#fff', 'center', 'Oswald');
  txt(c, 'The Gamer Jet is real,', 334, 50, 34, '#fff', 'left', 'Anton'); txt(c, 'and it cost $0', 334, 96, 34, '#fff', 'left', 'Anton'); txt(c, '*', 545, 82, 54, `rgba(242,193,74,${star})`, 'left', 'Anton');
  txt(c, 'Tech channel  ·  April 2026', 334, 140, 22, '#9aa0b0', 'left', 'Oswald'); c.fillStyle = '#e2342e'; rr(c, 334, 166, 160, 40, 20); c.fill(); txt(c, 'WATCH', 414, 187, 24, '#fff', 'center', 'Anton');
  c.fillStyle = '#2a2a34'; rr(c, 14, 232, 672, 84, 10); c.fill(); txt(c, 'THE GAMER JET COST $0*', 350, 274, 48, GOLD, 'center', 'Anton'); c.restore(); };
// fuel gauge icon with black smoke (screen space)
const fuelCard = (c, x, y, lt, t0) => { const a = E.back(K.seg(lt, t0, t0 + .4)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a);
  for (let k = 0; k < 9; k++) { const ph = ((lt - t0) * .5 + k / 9) % 1, sx = 40 + Math.sin(ph * 6 + k) * 30 + ph * 60, sy = -90 - ph * 260, r = 18 + ph * 50; c.fillStyle = `rgba(30,28,30,${.55 * (1 - ph)})`; c.beginPath(); c.arc(sx, sy, r, 0, 7); c.fill(); }
  c.fillStyle = '#2a2a32'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -110, -90, 220, 170, 18); c.fill(); c.stroke(); c.fillStyle = '#f4ead2'; rr(c, -96, -76, 192, 142, 12); c.fill();
  c.strokeStyle = '#d8342a'; c.lineWidth = 12; c.beginPath(); c.arc(0, 40, 70, Math.PI * 1.1, Math.PI * 1.35); c.stroke(); c.strokeStyle = '#2ea84a'; c.beginPath(); c.arc(0, 40, 70, Math.PI * 1.65, Math.PI * 1.9); c.stroke();
  const an = Math.PI * (1.85 - .7 * E.io(K.seg(lt, t0 + .3, t0 + 1.6))) + Math.sin(lt * 14) * .02; c.strokeStyle = INK; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 40); c.lineTo(Math.cos(an) * 66, 40 + Math.sin(an) * 66); c.stroke();
  txt(c, 'E', -70, 50, 26, '#d8342a', 'center', 'Anton'); txt(c, 'F', 70, 50, 26, '#2ea84a', 'center', 'Anton'); txt(c, 'FUEL', 0, -50, 28, INK, 'center', 'Anton'); c.restore(); };

window.SHOTS = [
  // 0.00 hangar: the white business jet rolls in from the right, wheels turning; Linus walks in from the left and presents it; the video tile slides in: $0*
  { get plate() { return pick('hangar', 'warehouse'); }, cam: { z: [1.6, 1.72], x: [760, 900], y: [1000, 1000] }, bed: [['wind_loop', .07], ['hum_loop', .05]], light: { dir: 1, key: 'rgba(255,240,200,.22)' },
    init: S => { const tAp = at(S, 'April'), tFa = at(S, 'famous'), tJe = at(S, 'jet.'), tVi = at(S, 'video'), tCa = at(S, 'called'), tGa = at(S, 'Gamer'), tZe = at(S, 'zero'), tDo = at(S, 'dollars.');
      const FL = 1250, JS = 1.6, jx = lt => 4300 - 2900 * E.out(K.seg(lt, .2, Math.max(3, tJe + .4)));
      S.D.figs = [{ x: 700, y: FL + 80, s: 1.25, ...LT.LINUS(), facing: 1, mood: 'happy', walk: { x0: -300, x1: 700, t0: Math.max(.6, tFa - 2), dur: 3 }, talk: [tVi, tDo],
        anim: (o, lt) => { if (o.pose === 'walk') return; o.lean = Math.sin(lt * 1.3) * 2; o.pose = lt > tCa - .2 && lt < tZe ? 'present' : lt > tZe ? 'cheer' : 'stand'; if (lt > tDo + .2) o.pose = 'shrug'; } }];
      S.D.live = [(c, lt) => { TW.glow(c, 1280, 520, 900, '255,236,190', .22 + .03 * Math.sin(lt * .8)); sunRays(c, lt, 1280, 200, 7, 1300); dust(c, lt, 34, '255,240,210', 200, 2200, 200, 1000);
          cone(c, 260, FL + 40, .9); cone(c, 2380, FL + 30, .85); },
        (c, lt) => { const x = jx(lt), mv = K.seg(lt, .2, Math.max(3, tJe + .4)) < 1; JET(c, x, FL - 10 + (mv ? Math.sin(lt * 18) * 1.5 : 0), JS, mv ? lt : (lt * .15)); if (mv) puff(c, x - 300, FL, (lt * 2) % 1, 0, 1, 1.6); }];
      S.D.over = [(c, lt) => dateTag(c, 'APRIL 2026', 220, 90, lt, tAp, 42),
        (c, lt) => ntag(c, 840, 360, 'LINUS SEBASTIAN', nameOn(lt, tFa, 3.4)),
        (c, lt) => { const a = slideIn(lt, tCa - .3, .5); if (a <= 0) return; c.save(); c.translate((1 - a) * 900, 0); videoTile(c, 1140, 60, 1.0, lt, lt > tZe ? (Math.sin(lt * 8) > 0 ? 1 : .25) : 0); c.restore(); },
        (c, lt) => card(c, 'THE MOST FAMOUS TECH YOUTUBER', lt, { at: tFa, x: 560, y: 190, px: 34, rot: -2, until: tCa + .2 })];
      S.D.sfx = [[.2, 'drone', .25], [.3, 'riser', .15], [Math.max(.6, tFa - 2), 'footsteps', .25], [tAp, 'pop', .25], [tFa, 'pop', .2], [tJe, 'thud', .25], [tCa - .3, 'whoosh', .3], [tGa, 'chime', .3], [tZe, 'coins', .3], [tDo, 'tick', .25], [tDo + .4, 'tick', .2]]; } },

  // 0.01 podcast set, an older clip: Linus at the desk wags a finger 'private jets don't seem great'; fuel gauge drains and pours black smoke
  { plate: 'podcast', cam: { z: [2.5, 2.65], x: [1290, 1300], y: [880, 880] }, bed: [['hum_loop', .08]], light: { dir: -1, key: 'rgba(255,170,255,.18)' },
    init: S => { const tSa = at(S, 'same'), tFe = at(S, 'few'), tSd = at(S, 'said'), tPo = at(S, 'podcast'), tPr = at(S, 'private'), tGr = at(S, 'great.'), tAl = at(S, 'All'), tFu = at(S, 'fuel.');
      S.D.figs = [{ x: 1290, y: 1040, s: 1.4, ...LT.LINUS('tee'), pose: 'sit', facing: 1, mood: 'neutral', talk: [tSd, tFu + .5], anim: (o, lt) => { o.lean = Math.sin(lt * 1.1) * 2;
        if (lt > tPr - .2 && lt < tAl) { o.mood = 'worried'; o.arms = () => ({ shR: 80, elR: -80 + Math.sin(lt * 14) * 18 }); o.lean = Math.sin(lt * 7) * 4; } else o.arms = null;
        if (lt > tAl) { o.pose = 'shrug'; o.mood = 'worried'; } } }];
      S.D.live = [(c, lt) => { TW.glow(c, 1340, 390, 360, '255,60,200', .25 + .08 * Math.sin(lt * 7) * Math.sin(lt * 2.1)); TW.glow(c, 1650, 360, 120, '80,240,255', .25); dust(c, lt, 26, '255,200,255', 700, 1300, 500, 600);
          TW.chair(c, 1290, 1040, 1040 - 63 * 1.4, 1, '#2a2436'); }];
      S.D.front = [(c, lt) => { c.drawImage(K.imgs.podcast, 670, 872, 1220, 250, 670, 872, 1220, 250); // desk + mixer redrawn in front of him
          for (let k = 0; k < 6; k++) { const on = Math.sin(lt * (3 + k) + k) > 0; if (on) TW.glow(c, 1199 + k * 32, 905, 16, ['255,200,80', '80,255,160', '255,120,80'][k % 3], .9); } },
        (c, lt) => { // older clip look: warm tint, scanlines, a soft vignette
          c.fillStyle = 'rgba(120,80,30,.12)'; c.fillRect(0, 0, 2560, 1440); c.fillStyle = 'rgba(0,0,0,.08)'; for (let y = (lt * 40) % 8; y < 1440; y += 8) c.fillRect(0, y, 2560, 3); }];
      S.D.over = [(c, lt) => dateTag(c, 'A FEW YEARS EARLIER', 300, 90, lt, tFe, 40),
        (c, lt) => { const a = pop(lt, tSa, .35); if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(10,10,14,.75)'; rr(c, 1560, 50, 300, 64, 12); c.fill(); if (Math.sin(lt * 6) > 0) { c.fillStyle = '#ff3a2a'; c.beginPath(); c.arc(1600, 82, 14, 0, 7); c.fill(); } txt(c, 'AN OLDER CLIP', 1730, 84, 30, '#fff', 'center', 'Anton'); c.restore(); },
        (c, lt) => bubble(c, "PRIVATE JETS?\nDOESN'T SEEM GREAT.", 520, 330, lt, tPr, 99, 40, 820, 400),
        (c, lt) => card(c, "'IT DOESN'T SEEM GREAT'", lt, { at: tGr, x: 1330, y: 200, px: 44, rot: 2, bg: GOLD, until: 99 }),
        (c, lt) => fuelCard(c, 1560, 470, lt, tAl - .2),
        (c, lt) => card(c, 'ALL THAT FUEL', lt, { at: tFu - .2, x: 1560, y: 640, px: 36, rot: -2, bg: '#2a2a32', color: '#fff', until: 99 })];
      S.D.sfx = [[tSa, 'whoosh_soft', .25], [tFe, 'paper', .25], [tPo, 'tick', .2], [tPr, 'pop', .3], [tGr, 'thud', .3], [tAl, 'drone', .2], [tFu, 'breath', .3]]; } },

  // 0.02 chart: the monthly views line slides down the slope; small viewers turn, wave and walk off the right
  { plate: 'chart', cam: { z: [1.0, 1.08], x: [1260, 1320], y: [720, 760] }, xfade: .12, bed: [['hum_loop', .07], ['trading_loop', .05]], light: { dir: -1, key: 'rgba(180,220,255,.18)' },
    init: S => { const tVi = at(S, 'views'), tFa = at(S, 'falling.'), tSo = at(S, 'some'), tHa = at(S, 'half.'), tFn = at(S, 'Fans'), tFi = at(S, 'fifteen'), tWa = at(S, 'walking'), tAw = at(S, 'away.');
      const BASE = 1250, P = []; for (let k = 0; k <= 40; k++) { const f = k / 40; P.push([260 + f * 1960, 360 + 380 * Math.pow(f, 1.4) + Math.sin(f * 19) * 22 * (1 - f)]); }
      const VW = [[1060, 0], [1300, 1], [1540, 2], [1780, 3], [2020, 4]];
      S.D.figs = VW.map(([x, k], i) => ({ x, y: BASE, s: 1.12, ...LT.VISITOR(k), facing: -1, mood: 'happy', phase: i * .7,
        walk: { x0: x, x1: x + 1800, t0: tFn + .3 + (4 - i) * .45, dur: 3.6 }, anim: (o, lt) => { if (o.pose === 'walk') return; if (lt > tFa) o.mood = 'worried'; o.facing = -1; if (lt > tFn - .5 + (4 - i) * .45 && lt < tFn + .3 + (4 - i) * .45) { o.pose = 'wave'; o.mood = 'sad'; o.facing = 1; } } }));
      S.D.live = [(c, lt) => { dust(c, lt, 30, '140,190,255', 0, 2560, 100, 1100); const g = c.createLinearGradient(0, BASE, 0, 1440); g.addColorStop(0, '#1a2440'); g.addColorStop(1, '#0a0e1a'); c.fillStyle = g; c.fillRect(0, BASE, 2560, 190); c.strokeStyle = '#4a8aff'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, BASE); c.lineTo(2560, BASE); c.stroke();
          txt(c, 'MONTHLY VIEWS', 260, 300, 40, 'rgba(255,255,255,.7)', 'left', 'Anton');
          const u = K.seg(lt, tVi - .4, tHa + .3), n = Math.floor(u * 40), fr = u * 40 - n; c.lineJoin = 'round'; c.lineCap = 'round';
          c.save(); c.shadowColor = 'rgba(255,80,60,.8)'; c.shadowBlur = 24; c.lineWidth = 14; c.strokeStyle = '#ff5a3a'; c.beginPath(); c.moveTo(...P[0]); for (let k = 1; k <= Math.min(40, n); k++) c.lineTo(...P[k]); if (n < 40) c.lineTo(P[n][0] + (P[n + 1][0] - P[n][0]) * fr, P[n][1] + (P[n + 1][1] - P[n][1]) * fr); c.stroke(); c.restore();
          const [hx, hy] = n < 40 ? [P[n][0] + (P[n + 1][0] - P[n][0]) * fr, P[n][1] + (P[n + 1][1] - P[n][1]) * fr] : P[40]; c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.arc(hx, hy, 16, 0, 7); c.fill(); c.stroke(); TW.glow(c, hx, hy, 90, '255,90,60', .5);
          if (lt > tHa) { const a = E.back(K.seg(lt, tHa, tHa + .4)); c.save(); c.translate(2300, 700); c.scale(a, a); c.fillStyle = '#e2342e'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(-40, -120); c.lineTo(40, -120); c.lineTo(40, 0); c.lineTo(80, 0); c.lineTo(0, 90); c.lineTo(-80, 0); c.lineTo(-40, 0); c.closePath(); c.fill(); c.stroke(); c.restore(); } }];
      S.D.front = [(c, lt, u, S2) => VW.forEach(([x0], i) => { const t0 = tFn + .3 + (4 - i) * .45, a = pop(lt, t0 - .2, .35) * (1 - K.seg(lt, t0 + 1.6, t0 + 2)); if (a <= 0) return; const x = x0 + 1800 * K.seg(lt, t0, t0 + 3.6); c.save(); c.translate(x, BASE - 400); c.scale(a, a); c.font = '30px Anton'; c.fillStyle = '#e2342e'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -105, -26, 210, 52, 26); c.fill(); c.stroke(); txt(c, 'UNSUBSCRIBED', 0, 2, 28, '#fff', 'center', 'Anton'); c.restore(); })];
      S.D.over = [(c, lt) => { if (lt < tSo - .2) return; const a = E.back(K.seg(lt, tHa - .2, tHa + .3)); if (a <= 0) return; c.save(); c.translate(1180, 160); c.scale(a, a); c.rotate(-.03); txt(c, '-50%', 6, 6, 120, 'rgba(0,0,0,.5)', 'center', 'Anton'); txt(c, '-50%', 0, 0, 120, '#ff5a3a', 'center', 'Anton'); c.restore(); },
        (c, lt) => card(c, 'VIEWS DOWN UP TO 50%', lt, { at: tHa, x: 560, y: 120, px: 46, rot: -2, bg: GOLD, until: 99 }),
        (c, lt) => card(c, 'ON SOME CHANNELS', lt, { at: tSo, x: 560, y: 230, px: 30, rot: 1, bg: '#fff', until: 99 }),
        (c, lt) => card(c, 'FANS FOR 15 YEARS', lt, { at: tFi - .2, x: 1460, y: 330, px: 34, rot: 2, bg: '#2f5ab0', color: '#fff', until: 99 })];
      S.D.sfx = [[tVi, 'whoosh_soft', .25], [tFa, 'whoosh', .3], [tSo, 'tick', .2], [tHa, 'hit', .35], [tHa + .1, 'thud', .25], [tFn + .3, 'footsteps', .3], [tFi, 'pop', .2], [tWa, 'footsteps', .25], [tAw, 'drone', .15]]; } },

  // 0.03 studio: Linus at the review bench with a graphics card; the TRUST METER drops in (high, wobbling); he shrugs off a little brush-off puff
  { get plate() { return pick('tech_studio', 'studio'); }, cam: { z: [1.45, 1.6], x: [1260, 1300], y: [960, 960] }, bed: [['hum_loop', .08], ['office_loop', .04]], light: { dir: -1, key: 'rgba(255,220,180,.2)' },
    init: S => { const tSo = at(S, 'So'), tTr = at(S, 'trusted'), tVo = at(S, 'voice'), tFa = at(S, 'fans'), tDo = at(S, "don't"), tDi = at(S, "didn't"), tDa = at(S, 'day.'), tSm = at(S, 'small'), tBr = at(S, 'brush-off'), tTi = at(S, 'time.');
      const FL = 1300;
      S.D.figs = [{ x: 1280, y: FL, s: 1.45, ...LT.LINUS(), facing: -1, mood: 'happy', talk: [tSo, tTi], hold: HGPU(.42), arms: () => ({ shR: 45, elR: -100 }),
        anim: (o, lt) => { o.lean = Math.sin(lt * 1.2) * 2; if (lt > tTr && lt < tFa) { o.pose = 'present'; o.mood = 'happy'; } else o.pose = 'stand'; if (lt > tDo) o.mood = 'worried'; if (lt > tBr - .1 && lt < tTi + .6) { o.pose = 'shrug'; o.arms = null; o.hold = null; o.mood = 'neutral'; } else { o.arms = () => ({ shR: 45, elR: -100 }); } } }];
      S.D.live = [(c, lt) => { TW.glow(c, 1300, 520, 700, '255,190,140', .14); dust(c, lt, 30, '255,230,200', 1000, 1500, 400, 800); TW.glow(c, 1280, 1100, 260, '120,180,255', .1 + .05 * Math.sin(lt * 2)); }];
      S.D.front = [(c, lt) => { puff(c, 1210, FL - 400, lt, tBr, .9, 1.1, '235,225,210'); puff(c, 1350, FL - 380, lt, tBr + .15, .8, .8, '235,225,210'); }];
      S.D.over = [(c, lt) => meterIn(c, lt, tTr - .3, .95, .95, 0, 1),
        (c, lt) => { if (lt < tDo || lt > tDo + 1.4) return; TW.glow(c, 1720, 150, 170, '255,200,60', .25 * Math.sin((lt - tDo) * Math.PI / 1.4)); },
        (c, lt) => card(c, 'THE MOST TRUSTED VOICE IN TECH', lt, { at: tTr - .1, x: 640, y: 130, px: 46, rot: -2, bg: GOLD, until: tDi }),
        (c, lt) => card(c, "...FANS WHO DON'T TRUST HIM?", lt, { at: tDo - .2, x: 640, y: 250, px: 38, rot: 2, bg: '#fff', until: tDi + .3 }),
        (c, lt) => card(c, 'NOT IN ONE DAY', lt, { at: tDi, x: 560, y: 140, px: 40, rot: -1, until: tSm }),
        (c, lt) => card(c, 'ONE SMALL BRUSH-OFF AT A TIME', lt, { at: tSm - .2, x: 620, y: 150, px: 42, rot: -2, bg: '#e2342e', color: '#fff', until: 99 })];
      S.D.sfx = [[tSo, 'whoosh_soft', .2], [tTr - .3, 'whoosh', .3], [tTr, 'chime', .3], [tVo, 'tick', .15], [tDo, 'tension', .2], [tDi, 'pop', .2], [tDa, 'tick', .2], [tBr, 'whoosh_soft', .35], [tBr + .1, 'pop', .2], [tTi, 'thud', .2]]; } },

  // 0.04 TITLE: three blank tiles flip to TRUST / ME, / BRO, the stamp thumps, the meter slides in top-right
  { plate: 'title', cam: { z: [1.0, 1.1], x: [1280, 1280], y: [720, 700] }, bed: [['hum_loop', .08]], light: {},
    init: S => { const tAl = at(S, 'always'), tSa = at(S, 'same'), tTh = at(S, 'three'), tWo = at(S, 'words.'), tTr = at(S, 'Trust'), tMe = at(S, 'me'), tBr = at(S, 'bro.');
      const W3 = [['TRUST', tTr, 560], ['ME,', tMe, 960], ['BRO', tBr, 1360]];
      S.D.live = [(c, lt) => { dust(c, lt, 40, '255,220,255', 0, 2560, 0, 1440); TW.sparkle(c, 600, 300, lt * 2, 1); TW.sparkle(c, 1950, 1050, lt * 2 + 1, .8); TW.glow(c, 1280, 720, 900, '255,90,90', .1 + .04 * Math.sin(lt * 2)); }];
      S.D.over = [(c, lt) => { if (lt < tSa - .2) return; W3.forEach(([w, t0, x], k) => { const f = K.seg(lt, t0 - .1, t0 + .15), sy = Math.abs(Math.cos(f * Math.PI)), up = f > .5; const a = E.back(K.seg(lt, tTh - .3 + k * .12, tTh + k * .12)); if (a <= 0) return;
          c.save(); c.translate(x, 400 + (lt > tBr + .3 ? -6 * Math.sin(lt * 3 + k) : 0)); c.scale(a, a * sy); c.fillStyle = 'rgba(0,0,0,.4)'; rr(c, -175, -115, 360, 240, 22); c.fill(); c.fillStyle = up ? '#fff' : '#2a2a3a'; c.strokeStyle = INK; c.lineWidth = 7; rr(c, -180, -120, 360, 240, 22); c.fill(); c.stroke();
          if (up) txt(c, w, 0, 6, k === 0 ? 120 : 140, k === 2 ? '#e2342e' : INK, 'center', 'Anton'); else txt(c, '?', 0, 6, 120, 'rgba(255,255,255,.3)', 'center', 'Anton'); c.restore(); }); },
        (c, lt) => card(c, 'THE SAME THREE WORDS', lt, { at: tSa, x: 960, y: 140, px: 40, rot: -1, bg: GOLD, until: tTr + .1 }),
        (c, lt) => { if (lt < tBr + .15) return; LT.trustStamp(c, 960, 690, 1.9, K.seg(lt, tBr + .15, tBr + .75)); },
        (c, lt) => meterIn(c, lt, tAl, .95, .95, 0, 1)];
      S.D.sfx = [[.1, 'swell', .2], [tAl, 'whoosh', .25], [tTh, 'drum', .3], [tTr, 'hit', .4], [tMe, 'hit', .4], [tBr, 'hit', .45], [tBr + .2, 'stamp', .5]]; } },
];
