// LT act 1 - The rise: 2008 computer-shop side project in a spare room, viewers love it, he takes the channel and starts his own company, 100+ staff and ~28M subscribers, turns down $100M, millions trust him.
// Plates: spare_room (stand-in bedroom) x2, tech_studio x2, boardroom.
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
for (const n of ['spare_room', 'bedroom', 'tech_studio', 'boardroom']) K.load(n, PL + n + '.jpg');
// cardboard product box (graphics card box), centre
const gbox = (c, x, y, s, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#1e2a3a'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -110, -70, 220, 140, 8); c.fill(); c.stroke(); c.fillStyle = '#3ad070'; c.fillRect(-110, -70, 220, 26); c.strokeRect(-110, -70, 220, 26);
  c.fillStyle = '#2a2c32'; rr(c, -80, -30, 160, 64, 8); c.fill(); for (const fx of [-40, 40]) { c.fillStyle = '#16161a'; c.beginPath(); c.arc(fx, 2, 24, 0, 7); c.fill(); } txt(c, 'GRAPHICS', 0, 52, 18, '#fff', 'center', 'Anton'); c.restore(); };
const cbox = (c, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#c89a5a'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(-90, -70, 180, 140); c.strokeRect(-90, -70, 180, 140); c.fillStyle = '#b0844a'; c.fillRect(-90, -70, 180, 18); c.strokeStyle = '#8a6a3a'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -70); c.lineTo(0, 70); c.stroke();
  c.fillStyle = '#2a2c32'; c.fillRect(-60, -110, 70, 44); c.fillStyle = '#5a5e66'; c.fillRect(20, -96, 50, 30); c.restore(); };
const HBOX = (s = .55, rot = 0) => ({ near: (cc, t) => { cc.save(); unscale(cc); gbox(cc, 0, -30, s, typeof rot === 'function' ? rot(t) : rot); cc.restore(); } });
const HCBOX = (s = .6) => ({ near: cc => { cc.save(); unscale(cc); cbox(cc, -20, -10, s); cc.restore(); } });
const HCAM = (s = .5) => ({ near: cc => { cc.save(); unscale(cc); cc.scale(s, s); cc.fillStyle = '#1c1c22'; cc.strokeStyle = INK; cc.lineWidth = 4; rr(cc, -60, -70, 110, 70, 8); cc.fill(); cc.stroke(); cc.fillStyle = '#2a2c34'; cc.beginPath(); cc.arc(56, -36, 26, 0, 7); cc.fill(); cc.stroke(); cc.fillStyle = '#e2342e'; cc.beginPath(); cc.arc(-44, -56, 6, 0, 7); cc.fill(); cc.restore(); } });
// cheap camcorder on a tripod, bottom-centre on the floor
const tripodCam = (c, x, y, s, lt) => { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#2a2a30'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, -330); c.lineTo(-80, 0); c.moveTo(0, -330); c.lineTo(80, 0); c.moveTo(0, -330); c.lineTo(10, -10); c.stroke();
  c.fillStyle = '#3a3a44'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -70, -400, 120, 70, 10); c.fill(); c.stroke(); c.fillStyle = '#1a1a20'; c.beginPath(); c.arc(-74, -366, 24, 0, 7); c.fill(); c.stroke(); if (Math.sin(lt * 5) > 0) { c.fillStyle = '#ff3a2a'; c.beginPath(); c.arc(36, -388, 7, 0, 7); c.fill(); TW.glow(c, 36, -388, 30, '255,60,40', .6); } c.restore(); };
const comment = (c, x, y, s, name, body, a) => { if (a <= 0) return; c.save(); c.translate(x, y); c.scale(s * a, s * a); c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, 6, 8, 460, 110, 16); c.fill(); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, 0, 0, 460, 110, 16); c.fill(); c.stroke();
  c.fillStyle = ['#e2342e', '#2f5ab0', '#3ad070', '#e8b830'][name.length % 4]; c.beginPath(); c.arc(46, 55, 28, 0, 7); c.fill(); txt(c, name, 90, 34, 22, '#556', 'left', 'Oswald'); txt(c, body, 90, 74, 30, INK, 'left', 'Anton'); WN.heart(c, 430, 30, 10); c.restore(); };
// a stack of channel tiles (our own generic play tiles), built one by one, screen space
const tiles = (c, x, y, lt, t0, n = 13) => { for (let k = 0; k < n; k++) { const u = E.out(K.seg(lt, t0 + k * .12, t0 + k * .12 + .35)); if (u <= 0) continue; const col = k % 3, row = Math.floor(k / 3), tx = x + col * 104 - (row % 2) * 52 + 52 * (row % 2), ty = y - row * 84 - (1 - u) * 300;
  c.save(); c.translate(tx, ty); c.fillStyle = ['#e2342e', '#2f5ab0', '#f2c14a', '#3ad070', '#8a5ad0'][k % 5]; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -48, -38, 96, 76, 10); c.fill(); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-12, -18); c.lineTo(18, 0); c.lineTo(-12, 18); c.closePath(); c.fill(); c.restore(); } };

window.SHOTS = [
  // 1.00 2008 spare room at night: young Linus holds up a graphics card box, fumbles it, catches it; a cheap camcorder records him
  { get plate() { return pick('spare_room', 'bedroom'); }, cam: { z: [1.5, 1.62], x: [1180, 1220], y: [960, 980] }, bed: [['night_loop', .08], ['hum_loop', .05]], light: { dir: -1, key: 'rgba(255,210,150,.2)' },
    init: S => { const tTw = at(S, 'two'), tCa = at(S, 'Canada.'), tYo = at(S, 'young'), tSh = at(S, 'shop'), tMa = at(S, 'making'), tCh = at(S, 'cheap'), tVi = at(S, 'videos.'), tNo = at(S, 'No'), tBu = at(S, 'budget'), tCm = at(S, 'camera'), tEn = at(S, 'enthusiasm.');
      const FL = 1300, fum = lt => K.seg(lt, tCh, tCh + .5) * (1 - K.seg(lt, tVi, tVi + .4));
      S.D.figs = [{ x: 1020, y: FL, s: 1.45, ...LT.LINUS('young'), facing: 1, mood: 'happy', talk: [tMa, tEn + .3], hold: HBOX(.55, t => Math.sin(t * 9) * .5 * fum(t)),
        arms: lt => ({ shR: 75 + 25 * fum(lt) * Math.sin(lt * 9), elR: -60 }), anim: (o, lt) => { o.lean = Math.sin(lt * 1.4) * 2 + 4 * fum(lt) * Math.sin(lt * 9); o.mood = fum(lt) > .2 ? 'shocked' : 'happy'; if (lt > tEn - .4) { o.pose = 'cheer'; o.arms = null; o.hold = null; } } }];
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(10,10,40,.18)'; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1050, 700, 420, '255,210,140', .22 + .02 * Math.sin(lt * 3)); dust(c, lt, 24, '255,230,200', 600, 1300, 400, 800);
          tripodCam(c, 1660, FL, 1.0, lt);
          // camcorder view cone onto him
          c.save(); c.globalCompositeOperation = 'screen'; const g = c.createLinearGradient(1600, 0, 1100, 0); g.addColorStop(0, 'rgba(180,220,255,.12)'); g.addColorStop(1, 'rgba(180,220,255,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(1590, FL - 370); c.lineTo(1000, FL - 640); c.lineTo(1000, FL - 80); c.closePath(); c.fill(); c.restore(); }];
      S.D.over = [(c, lt) => dateTag(c, '2008 · CANADA', 260, 90, lt, tTw, 44),
        (c, lt) => card(c, 'A COMPUTER-SHOP SIDE PROJECT', lt, { at: tSh - .2, x: 560, y: 200, px: 34, rot: 1, until: tNo }),
        (c, lt) => card(c, 'NO CREW · NO BUDGET', lt, { at: tNo, x: 520, y: 200, px: 40, rot: -2, bg: GOLD, until: 99 }),
        (c, lt) => card(c, '+ A LOT OF ENTHUSIASM', lt, { at: tEn - .3, x: 560, y: 300, px: 34, rot: 2, bg: '#fff', until: 99 }),
        (c, lt) => { const a = K.seg(lt, tCm - .2, tCm + .2); if (a <= 0) return; const j = Math.sin(lt * 11) * 4, k = Math.cos(lt * 9) * 3; c.save(); c.globalAlpha = a; c.strokeStyle = '#fff'; c.lineWidth = 6; const L = 70, x0 = 1180 + j, y0 = 300 + k, x1 = 1800 + j, y1 = 760 + k;
          for (const [x, y, dx, dy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) { c.beginPath(); c.moveTo(x, y + dy * L); c.lineTo(x, y); c.lineTo(x + dx * L, y); c.stroke(); }
          if (Math.sin(lt * 5) > 0) { c.fillStyle = '#ff3a2a'; c.beginPath(); c.arc(x0 + 40, y0 + 44, 12, 0, 7); c.fill(); } txt(c, 'REC', x0 + 90, y0 + 46, 32, '#fff', 'center', 'Anton'); txt(c, '640x480', x1 - 90, y0 + 46, 24, '#fff', 'center', 'Oswald'); c.restore(); },
        (c, lt) => meterIn(c, lt, .3, .95)];
      S.D.sfx = [[.3, 'hum_loop', .04], [tTw, 'pop', .25], [tCa, 'tick', .2], [tSh, 'paper', .2], [tCh, 'whoosh_soft', .3], [tCh + .3, 'scrape', .2], [tVi, 'thud', .2], [tNo, 'pop', .2], [tBu, 'pop', .2], [tCm, 'camera_shutter', .35], [tEn, 'crowd_cheer', .1]]; } },

  // 1.01 same room, other corner: comments bubble up; then he picks up a cardboard box of gear and walks out to start his own company
  { get plate() { return pick('spare_room', 'bedroom'); }, cam: { z: [1.6, 1.5], x: [1520, 1680], y: [980, 980] }, bed: [['night_loop', .07], ['hum_loop', .05]], light: { dir: 1, key: 'rgba(255,210,150,.2)' },
    init: S => { const tVi = at(S, 'Viewers'), tLo = at(S, 'loved'), tSh = at(S, 'Short'), tFa = at(S, 'fast'), tHo = at(S, 'honest'), tCl = at(S, 'clearly'), tWh = at(S, 'when'), tLe = at(S, 'let'), tTo = at(S, 'took'), tSt = at(S, 'started'), tCo = at(S, 'company.');
      const FL = 1300;
      S.D.figs = [{ x: 1450, y: FL, s: 1.45, ...LT.LINUS('young'), facing: 1, mood: 'happy', walk: { x0: 1450, x1: 2900, t0: tTo, dur: 3.4 }, hold: null,
        anim: (o, lt) => { o.lean = Math.sin(lt * 1.3) * 2; if (lt > tLe - .3) { o.hold = HCBOX(.62); o.arms = CARRY; o.mood = lt > tTo ? 'happy' : 'worried'; } if (lt < tLe - .3 && lt > tLo) o.pose = 'cheer'; if (lt < tLe - .3 && lt > tHo + .6) o.pose = 'present'; if (lt > tLe - .3 && lt < tTo) o.pose = 'stand'; } }];
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(10,10,40,.18)'; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1500, 760, 420, '255,210,140', .2); dust(c, lt, 24, '255,230,200', 900, 1400, 400, 800); if (lt < tLe - .3) cbox(c, 1700, FL - 70, .62); tripodCam(c, 2150, FL, 1.0, lt); }];
      const CM = [['@pc_dave', 'Unedited reviews rock!', tLo], ['@mira_builds', 'Never boring', tSh], ['@techgran', 'Short and honest', tHo], ['@bytes', 'This guy LOVES computers', tCl]];
      S.D.over = [(c, lt) => { CM.forEach(([n, b, t0], k) => { if (lt > tLe + .2) return; const a = E.back(K.seg(lt, t0 - .2, t0 + .2)), y = 760 - k * 150 - (lt - t0) * 14; comment(c, 70 + (k % 2) * 60, y, .95, n, b, a * (1 - K.seg(lt, tLe - .2, tLe + .2))); }); },
        (c, lt) => card(c, 'SHORT · FAST · HONEST', lt, { at: tSh, x: 1150, y: 120, px: 44, rot: -2, bg: GOLD, until: tLe }),
        (c, lt) => card(c, 'THE SHOP LET THE CHANNEL GO', lt, { at: tLe - .2, x: 760, y: 170, px: 38, rot: 1, until: tSt }),
        (c, lt) => { if (lt < tSt - .2) return; JD.stamp(c, 820, 330, .75, 'HIS OWN COMPANY', K.seg(lt, tSt - .2, tSt + .4)); },
        (c, lt) => meterHUD(c, lt, .95, .95, 0, 1)];
      S.D.sfx = [[tVi, 'pop', .2], [tLo, 'chime', .3], [tSh, 'pop', .25], [tFa, 'pop', .2], [tHo, 'pop', .25], [tCl, 'chime', .2], [tLe, 'paper', .25], [tLe + .2, 'thud', .2], [tTo, 'footsteps', .3], [tSt - .2, 'stamp', .45], [tCo, 'door_slam', .2]]; } },

  // 1.02 big bright studio: staff cross both ways with cameras and boxes; Linus behind the bench; the subscriber counter rolls to 28M; channel tiles stack up
  { plate: 'tech_studio', cam: { z: [1.3, 1.4], x: [1260, 1300], y: [930, 940] }, bed: [['office_loop', .08], ['hum_loop', .05]], light: { dir: -1, key: 'rgba(255,230,200,.22)' },
    init: S => { const tFi = at(S, 'Fifteen'), tLi = at(S, 'Linus'), tHu = at(S, 'hundred'), tTe = at(S, 'test'), tMe = at(S, 'merch'), tDo = at(S, 'dozen'), tTw = at(S, 'twenty-eight'), tSu = at(S, 'subscribers'), tBe = at(S, 'between');
      const FL = 1330, LIN = { x: 1280, y: 1150, s: 1.35, ...LT.LINUS(), facing: 1, mood: 'happy', talk: [tLi, tBe], anim: (o, lt) => { o.lean = Math.sin(lt * 1.2) * 2; o.pose = lt > tTw - .2 ? 'cheer' : lt > tHu ? 'present' : 'stand'; } };
      S.D.figs = [{ x: 0, y: FL, s: 1.3, ...LT.STAFF(0), facing: 1, hold: HCAM(.55), arms: () => ({ shR: 60, elR: -90 }), walk: { x0: -300, x1: 2900, t0: tHu - 1.2, dur: 6.5 }, mood: 'focus' },
        { x: 0, y: FL + 95, s: 1.36, ...LT.STAFF(1), facing: -1, hold: HCBOX(.5), arms: CARRY, walk: { x0: 2900, x1: -300, t0: tTe - .6, dur: 6.5 }, mood: 'happy' },
        { x: 0, y: FL - 30, s: 1.24, ...LT.STAFF(2), facing: 1, hold: HCBOX(.5), arms: CARRY, walk: { x0: -300, x1: 2900, t0: tDo - .3, dur: 6.5 }, mood: 'neutral' }];
      S.D.live = [(c, lt) => { TW.glow(c, 1280, 400, 900, '255,230,200', .12); dust(c, lt, 30, '255,240,220', 300, 2000, 300, 800); for (const x of [180, 2380]) TW.glow(c, x, 620, 220, '255,250,240', .3 + .04 * Math.sin(lt * 4 + x)); },
        (c, lt, u, S2) => A.figure(c, LIN, lt, u, S2),
        (c, lt) => { c.drawImage(K.imgs.tech_studio, 690, 1000, 1190, 300, 690, 1000, 1190, 300); TW.glow(c, 1680, 960, 90, '120,220,255', .2 + .1 * Math.sin(lt * 6)); }];
      S.D.over = [(c, lt) => dateTag(c, '15 YEARS LATER', 260, 90, lt, tFi, 40),
        (c, lt) => card(c, 'LINUS MEDIA GROUP', lt, { at: tLi, x: 680, y: 190, px: 40, rot: -2, bg: GOLD, until: 99 }),
        (c, lt) => card(c, '100+ STAFF', lt, { at: tHu, x: 330, y: 300, px: 38, rot: 2, bg: '#fff', until: 99 }),
        (c, lt) => card(c, 'TEST LAB', lt, { at: tTe, x: 560, y: 300, px: 34, rot: -2, bg: '#fff', until: 99 }),
        (c, lt) => card(c, 'MERCH STORE', lt, { at: tMe, x: 790, y: 300, px: 34, rot: 2, bg: '#fff', until: 99 }),
        (c, lt) => { if (lt < tDo - .2) return; tiles(c, 1500, 700, lt, tDo - .2, 13); txt(c, '12+ CHANNELS', 1600, 800, 34, '#fff', 'center', 'Anton'); },
        (c, lt) => { if (lt < tTw - .4) return; const a = E.back(K.seg(lt, tTw - .4, tTw)); c.save(); c.translate(1180, 200); c.scale(a, a); c.fillStyle = 'rgba(10,10,20,.78)'; rr(c, -300, -90, 600, 190, 22); c.fill(); JD.counter(c, 0, -10, 110, 28e6 * E.out(K.seg(lt, tTw - .2, tSu + .6)), 'm'); txt(c, '~ SUBSCRIBERS', 0, 70, 32, GOLD, 'center', 'Anton'); c.restore(); },
        (c, lt) => meterHUD(c, lt, .95, .95, 0, 1)];
      S.D.sfx = [[tFi, 'whoosh_soft', .25], [tHu - 1.2, 'footsteps', .25], [tLi, 'chime', .25], [tHu, 'pop', .25], [tTe, 'pop', .25], [tTe - .6, 'footsteps', .2], [tMe, 'pop', .25], [tDo, 'tick', .25], [tDo + .5, 'tick', .2], [tDo + 1, 'tick', .2], [tTw - .4, 'riser', .25], [tSu, 'chime', .35], [tSu + .2, 'crowd_cheer', .12]]; } },

  // 1.03 boardroom at night: a suited buyer slides a $100,000,000 cheque along the table; Linus pushes it back with one finger; NO stamp
  { plate: 'boardroom', cam: { z: [1.5, 1.6], x: [1330, 1340], y: [975, 975] }, bed: [['night_loop', .08], ['hum_loop', .06]], light: { dir: 1, key: 'rgba(200,220,255,.18)' },
    init: S => { const tTw = at(S, 'twenty-three'), tRe = at(S, 'revealed'), tSo = at(S, 'someone'), tOf = at(S, 'offered'), tBu = at(S, 'buy'), tOn = at(S, 'one'), tDo = at(S, 'dollars.'), tSa = at(S, 'said'), tNo = at(S, 'no.');
      const FL = 1390, chx = lt => 1640 - 560 * E.io(K.seg(lt, tOf, tOn)) + 520 * E.io(K.seg(lt, tSa, tNo + .6));
      S.D.figs = [{ x: 1900, y: FL, s: 1.35, ...LT.BUYER(), facing: -1, mood: 'happy', talk: [tOf, tDo], anim: (o, lt) => { o.lean = Math.sin(lt * .9) * 2; o.pose = lt > tOf - .2 && lt < tOn ? 'reach' : 'stand'; if (lt > tNo) { o.mood = 'shocked'; o.pose = 'shrug'; } } },
        { x: 820, y: FL, s: 1.35, ...LT.LINUS(), facing: 1, mood: 'neutral', anim: (o, lt) => { o.lean = Math.sin(lt * 1.1) * 2; if (lt > tOn) o.mood = 'focus'; o.pose = lt > tSa - .2 && lt < tNo + .6 ? 'point' : 'stand'; if (lt > tNo + .6) { o.mood = 'happy'; o.pose = 'stand'; } } }];
      S.D.live = [(c, lt) => { TW.glow(c, 1280, 600, 700, '120,140,255', .1); for (let k = 0; k < 24; k++) if (Math.sin(lt * (1 + k % 3) + k * 2.3) > .7) { c.fillStyle = 'rgba(255,230,150,.8)'; c.fillRect(440 + (k * 173) % 1900, 500 + (k * 89) % 300, 7, 9); } },
        (c, lt) => { const x = chx(lt); if (lt < tOf - .4) return; LT.cheque(c, x, 1030, .42, '$100,000,000', -.04); if (K.seg(lt, tOf, tOn) > 0 && K.seg(lt, tOf, tOn) < 1) TW.glow(c, x, 1030, 120, '255,230,120', .3); }];
      S.D.over = [(c, lt) => dateTag(c, '2023', 220, 90, lt, tTw, 44),
        (c, lt) => card(c, 'AN OFFER TO BUY THE COMPANY', lt, { at: tOf - .2, x: 560, y: 190, px: 36, rot: -1, until: tOn }),
        (c, lt) => { if (lt < tOn - .3) return; const a = E.back(K.seg(lt, tOn - .3, tOn + .1)); c.save(); c.translate(1180, 200); c.scale(a, a); c.fillStyle = 'rgba(10,10,20,.78)'; rr(c, -330, -80, 660, 160, 20); c.fill(); JD.counter(c, 0, 0, 104, 1e8 * E.out(K.seg(lt, tOn - .2, tDo + .3)), '$'); c.restore(); },
        (c, lt) => { if (lt < tNo) return; JD.stamp(c, 1290, 600, 1.0, 'NO', K.seg(lt, tNo, tNo + .5)); },
        (c, lt) => card(c, 'HE SAID NO', lt, { at: tNo + .2, x: 520, y: 330, px: 44, rot: 2, bg: '#e2342e', color: '#fff', until: 99 }),
        (c, lt) => meterHUD(c, lt, .95, .95, 0, 1)];
      S.D.sfx = [[tTw, 'pop', .25], [tRe, 'whoosh_soft', .2], [tOf, 'scrape', .35], [tOn, 'coins', .3], [tDo, 'chime', .25], [tSa, 'scrape', .3], [tNo, 'stamp', .5], [tNo + .1, 'thud', .25]]; } },

  // 1.04 the studio lit like a stage: Linus at the bench, thousands of tiny eyes blink in the dark beyond; the meter glows full; slow push-in
  { plate: 'tech_studio', cam: { z: [1.45, 1.7], x: [1280, 1280], y: [960, 1000] }, bed: [['hum_loop', .08], ['drone', .04]], light: { dir: 1, key: 'rgba(255,240,210,.3)' },
    init: S => { const tBi = at(S, 'big'), tMi = at(S, 'millions'), tTr = at(S, 'trust'), tBu = at(S, 'buy.'), tMs = at(S, 'mistake'), tWa = at(S, 'watched.'), tLi = at(S, 'Linus'), tLo = at(S, 'lot'), tTh = at(S, 'them.');
      const FL = 1300, EY = []; for (let k = 0; k < 140; k++) { const x = (k * 397) % 2560, y = 80 + (k * 211) % 900; if (Math.abs(x - 1280) < 260 && y > 560) continue; EY.push([x, y, .6 + (k % 5) * .15, k * 1.7]); }
      S.D.figs = [{ x: 1280, y: FL, s: 1.45, ...LT.LINUS(), facing: 1, mood: 'happy', hold: HGPU(.42), arms: () => ({ shR: 45, elR: -100 }), anim: (o, lt) => { o.lean = Math.sin(lt * 1) * 2; if (lt > tMs) o.mood = 'worried'; if (lt > tLo) { o.mood = 'shocked'; o.facing = -1; } } }];
      S.D.live = [(c, lt) => { const d = .55 + .2 * K.seg(lt, tMi - .5, tMi + 1); c.fillStyle = `rgba(4,4,12,${d})`; c.fillRect(0, 0, 2560, 1440);
          const n = Math.floor(EY.length * K.seg(lt, tMi - .4, tBu)); for (let k = 0; k < n; k++) { const [x, y, s, ph] = EY[k], bl = ((lt * .7 + ph) % 3.1) < .15 ? .15 : 1, sq = lt > tWa ? .6 : 1; c.fillStyle = `rgba(255,250,230,${.85})`; for (const dx of [-14, 14]) { c.beginPath(); c.ellipse(x + dx * s, y, 9 * s, 11 * s * bl * sq, 0, 0, 7); c.fill(); } c.fillStyle = INK; for (const dx of [-14, 14]) { c.beginPath(); c.arc(x + dx * s + (1280 - x) * .004, y + 2, 4 * s * bl, 0, 7); c.fill(); } }
          // spotlight cone on the bench
          c.save(); c.globalCompositeOperation = 'screen'; const g = c.createRadialGradient(1280, 1000, 50, 1280, 1000, 620); g.addColorStop(0, 'rgba(255,240,200,.45)'); g.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(1180, 0); c.lineTo(1380, 0); c.lineTo(1900, 1400); c.lineTo(660, 1400); c.closePath(); c.fill(); c.restore(); }];
      S.D.over = [(c, lt) => card(c, 'MILLIONS TRUST YOU', lt, { at: tMi, x: 560, y: 160, px: 46, rot: -2, bg: GOLD, until: tMs }),
        (c, lt) => card(c, 'EVERY MISTAKE GETS WATCHED', lt, { at: tMs - .2, x: 600, y: 160, px: 42, rot: 1, bg: '#fff', until: tLi }),
        (c, lt) => card(c, '...AND HE WAS ABOUT TO MAKE A LOT', lt, { at: tLi, x: 640, y: 160, px: 40, rot: -2, bg: '#e2342e', color: '#fff', until: 99 }),
        (c, lt) => { TW.glow(c, 1720, 150, 190, '120,255,140', .25 + .12 * Math.sin(lt * 3)); meterHUD(c, lt, .95, .95, 0, 1); }];
      S.D.sfx = [[tBi, 'whoosh_soft', .2], [tMi, 'swell', .3], [tTr, 'chime', .25], [tMs, 'tension', .25], [tWa, 'heartbeat', .3], [tLo, 'drum', .3], [tTh, 'thud', .25]]; } },
];
