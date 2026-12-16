// LT act 6 - The Gamer Jet: the 30-year-old jet and its '$0' maths, 'cheaper than first class', the internet not convinced, a habit not a scandal, the jet taxis away while the trust meter hangs near empty. Ends with the 5 s end card.
// Plates: hangar x3 (doorway close-up / tool-chest corner / sunset wide), jet_cabin (painted live here until the plate exists), title x2 (recap shelf, end card).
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
endTitle(5);
for (const n of ['hangar', 'jet_cabin', 'title']) K.load(n, PL + n + '.jpg');
// the NDA sheet held in a hand, flapping
const HNDA = (s = 1) => ({ near: (cc, t) => { cc.save(); unscale(cc); cc.scale(s, s); cc.rotate(-.2 + Math.sin(t * 7) * .12); cc.fillStyle = '#f8f4e8'; cc.strokeStyle = INK; cc.lineWidth = 3; cc.beginPath(); cc.moveTo(-6, -70); cc.lineTo(60 + Math.sin(t * 9) * 6, -74); cc.lineTo(64 + Math.sin(t * 9 + 1) * 8, 10); cc.lineTo(-2, 8); cc.closePath(); cc.fill(); cc.stroke();
  cc.fillStyle = '#16161a'; for (let k = 0; k < 4; k++) cc.fillRect(6, -58 + k * 16, 44 - (k % 2) * 12, 7); txt(cc, 'NDA', 30, -2, 14, '#c8202a', 'center', 'Anton'); cc.restore(); } });
const HLAP = (s = 1) => ({ near: cc => { cc.save(); unscale(cc); cc.scale(s, s); cc.fillStyle = '#3a3e48'; cc.strokeStyle = INK; cc.lineWidth = 3; rr(cc, -40, -50, 70, 46, 4); cc.fill(); cc.stroke(); cc.fillStyle = '#9ad8ff'; cc.fillRect(-34, -45, 58, 36); cc.restore(); } });
// the receipt vs ticket stack comparison card (screen space)
const compareCard = (c, x, y, lt, t0) => { const a = E.back(K.seg(lt, t0, t0 + .4)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, -284, -164, 580, 340, 20); c.fill(); c.fillStyle = '#f4ead2'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -290, -170, 580, 340, 20); c.fill(); c.stroke();
  c.fillStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(-230, -60); c.lineTo(-90, -60); c.lineTo(-90, 80); for (let k = 0; k < 7; k++) c.lineTo(-90 - k * 20 - 10, 80 + (k % 2 ? 0 : 10)); c.lineTo(-230, 80); c.closePath(); c.fill(); c.stroke(); txt(c, 'FUEL', -160, -36, 22, INK, 'center', 'Anton'); c.fillStyle = '#999'; for (let k = 0; k < 4; k++) c.fillRect(-215, -10 + k * 18, 110 - k * 14, 6);
  const n = Math.floor(1 + 11 * K.seg(lt, t0 + .4, t0 + 2.2)); for (let k = 0; k < n; k++) { c.fillStyle = k % 2 ? '#8ac0e8' : '#a8d4f0'; c.strokeStyle = INK; c.lineWidth = 2.5; rr(c, 60, 80 - k * 16, 170, 22, 4); c.fill(); c.stroke(); } txt(c, '12 x 1ST CLASS', 145, 120, 22, INK, 'center', 'Anton');
  txt(c, 'VS', -20, 10, 40, '#c8202a', 'center', 'Anton'); txt(c, 'HIS MATHS', 0, -130, 30, '#8a2a1a', 'center', 'Anton'); c.restore(); };
// a swirl of comment cards around a centre (world space); half = 0 back half, 1 front half
const swirl = (c, lt, t0, cx, cy, half, items) => { const a = K.seg(lt, t0, t0 + 1); if (a <= 0) return; items.forEach((s, k) => { const ang = lt * 1.3 + k * Math.PI * 2 / items.length, fr = Math.sin(ang) > 0; if (fr !== !!half) return; const r = 520 * a, x = cx + Math.cos(ang) * r, y = cy + Math.sin(ang) * 120 * a - (k % 2) * 60;
  c.save(); c.translate(x, y); c.rotate(Math.sin(lt * 2 + k) * .25); const sc = fr ? 1 : .8; c.scale(sc, sc); c.globalAlpha = fr ? 1 : .75; c.font = '30px Anton'; const w = c.measureText(s).width + 40; c.fillStyle = k % 3 === 0 ? '#e2342e' : '#fff'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -30, w, 60, 10); c.fill(); c.stroke(); txt(c, s, 0, 2, 30, k % 3 === 0 ? '#fff' : INK, 'center', 'Anton'); c.restore(); }); };
window.SHOTS = [
  // 6.00 hangar doorway, warm afternoon: Linus by the old jet's nose, an NDA flapping in his hand; the calculator ticks to $0*; TRUST ME, BRO lands
  { plate: 'hangar', cam: { z: [1.45, 1.6], x: [1500, 1560], y: [880, 900] }, bed: [['wind_loop', .08], ['hum_loop', .05]], light: { dir: 1, key: 'rgba(255,220,170,.25)' },
    init: S => { const tBa = at(S, 'back'), tTh = at(S, 'thirty-year-old'), tBu = at(S, 'business'), tWo = at(S, "wouldn't"), tPr = at(S, 'price'), tNo = at(S, 'non-disclosure'), tCr = at(S, 'creative'), tMa = at(S, 'maths'), tJo = at(S, 'joked'), tZe = at(S, 'zero'), tDo = at(S, 'dollars.');
      const FL = 1250;
      S.D.figs = [{ x: 1700, y: FL + 70, s: 1.25, ...LT.LINUS(), facing: -1, mood: 'happy', talk: [tWo, tDo], anim: (o, lt) => { o.lean = Math.sin(lt * 1.2) * 2; o.pose = lt < tWo ? 'present' : 'stand';
        if (lt > tPr - .2 && lt < tCr) { o.hold = HNDA(1); o.arms = lt2 => ({ shR: 70 + Math.sin(lt2 * 5) * 10, elR: -70 }); o.mood = 'focus'; } else { o.hold = null; o.arms = null; } if (lt > tJo) { o.pose = 'shrug'; o.mood = 'happy'; } } }];
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(255,160,60,.08)'; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1280, 500, 800, '255,220,160', .2); sunRays(c, lt, 1300, 220, 6, 1200, '255,220,170', .07); dust(c, lt, 30, '255,230,200', 800, 1500, 400, 800);
          JET(c, 1150, FL, 1.6, lt * .1); }];
      S.D.over = [(c, lt) => card(c, '30 YEARS OLD', lt, { at: tTh - .2, x: 420, y: 120, px: 40, rot: -2, bg: '#fff', until: tNo }),
        (c, lt) => card(c, 'PRICE: SECRET', lt, { at: tPr - .2, x: 420, y: 120, px: 44, rot: 2, bg: '#2a2a32', color: '#fff', until: tCr }),
        (c, lt) => { const a = E.back(K.seg(lt, tNo - .3, tNo + .1)) * (1 - K.seg(lt, tCr, tCr + .3)); if (a <= 0) return; c.save(); c.translate(560, 380); c.scale(a, a); c.rotate(-.04); c.fillStyle = '#f8f4e8'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -200, -150, 400, 300, 8); c.fill(); c.stroke(); txt(c, 'NON-DISCLOSURE', 0, -112, 30, INK, 'center', 'Anton'); txt(c, 'AGREEMENT', 0, -78, 26, INK, 'center', 'Anton'); c.fillStyle = '#16161a'; for (let k = 0; k < 6; k++) c.fillRect(-160, -40 + k * 30, 300 - (k % 3) * 60, 16); c.restore(); },
        (c, lt) => { const a = E.back(K.seg(lt, tCr - .2, tCr + .2)); if (a <= 0) return; c.save(); c.translate(520, 420); c.scale(a, a); c.rotate(.03); c.fillStyle = '#2a2c34'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, -170, -220, 340, 440, 26); c.fill(); c.stroke(); c.fillStyle = '#b8d0a0'; rr(c, -140, -190, 280, 110, 10); c.fill();
          const z = lt > tZe; const s = z ? '$0' : '$' + Math.floor(1e6 + ((lt * 7919) % 1) * 4e7).toLocaleString('en-GB'); txt(c, s, z ? 70 : 126, -132, z ? 84 : 40, '#1e2a14', 'right', 'Anton'); if (z) { const w = 1 + .2 * Math.sin(lt * 10); c.save(); c.translate(100, -150); c.scale(w, w); c.rotate(Math.sin(lt * 6) * .3); txt(c, '*', 0, 0, 90, '#c8202a', 'center', 'Anton'); c.restore(); }
          for (let r = 0; r < 4; r++) for (let q = 0; q < 4; q++) { const pr = Math.sin(lt * 9 + r * 4 + q) > .85 && !z; c.fillStyle = pr ? '#f2c14a' : '#4a4e58'; rr(c, -130 + q * 68, -50 + r * 64, 54, 50, 8); c.fill(); } c.restore(); },
        (c, lt) => card(c, "'CREATIVE MATHS'", lt, { at: tMa - .2, x: 560, y: 120, px: 40, rot: -2, bg: GOLD, until: 99 }),
        (c, lt) => { if (lt < tZe) return; LT.trustStamp(c, 1000, 300, .85, K.seg(lt, tZe, tZe + .6)); },
        (c, lt) => meterHUD(c, lt, .25, .25, 0, 1)];
      S.D.sfx = [[tBa, 'whoosh_soft', .25], [tTh, 'pop', .2], [tPr, 'tick', .25], [tNo, 'paper', .35], [tNo + .4, 'paper', .2], [tCr, 'pop', .25], [tMa, 'typing', .25], [tZe, 'chime', .3], [tZe + .1, 'stamp', .5], [tDo, 'coins', .25]]; } },

  // 6.01 inside the jet cabin: two staff sit in the front club seats (laptop, phone); Linus walks up the aisle beaming; clouds scroll past the windows; receipt vs ticket stack
  { plate: 'jet_cabin', cam: { z: [1.32, 1.42], x: [1250, 1300], y: [900, 920] }, bed: [['hum_loop', .1], ['wind_loop', .05]], light: { dir: 1, key: 'rgba(255,245,220,.25)' },
    init: S => { const tEv = at(S, 'even'), tFl = at(S, 'flying'), tTe = at(S, 'team'), tMe = at(S, 'Mexico'), tCo = at(S, 'cost'), tLe = at(S, 'less'), tFi = at(S, 'first-class'), tEve = at(S, 'everyone.');
      const SS = 1.5, CU = 1048, WIN = [[230, 102], [512, 55], [675, 34], [781, 23]];
      S.D.figs = [{ x: 1080, y: 1330, s: 1.3, ...LT.LINUS('tee'), facing: 1, mood: 'happy', talk: [tEv, tEve], walk: { x0: 960, x1: 1290, t0: .2, dur: Math.max(2, tFl - .2) }, anim: (o, lt) => { if (o.pose === 'walk') return; o.lean = Math.sin(lt * 1.5) * 3; o.pose = lt < tMe ? 'present' : lt > tFi ? 'cheer' : 'stand'; if (lt > tLe && lt < tFi) o.pose = 'point'; } }];
      // seated staff are drawn in the live layer, then the aisle-side armrest of each painted seat is redrawn over their legs
      const SEATED = [{ x: 700, y: CU + 63 * SS, s: SS, ...LT.STAFF(3), pose: 'sit', facing: 1, mood: 'focus', hold: HLAP(1.2), arms: () => ({ shR: 30, elR: -80 }), anim: (o, lt) => { o.lean = Math.sin(lt * .9) * 2; if (lt > tLe) o.mood = 'happy'; } },
        { x: 1860, y: CU + 63 * SS, s: SS, ...LT.STAFF(0), pose: 'sit', facing: -1, mood: 'neutral', hold: HPHONE(1.1), arms: () => ({ shR: 45, elR: -105 }), anim: (o, lt) => { o.lean = Math.sin(lt * 1.1 + 1) * 2; if (lt > tFi) o.mood = 'happy'; } }];
      S.D.live = [(c, lt) => { for (const side of [0, 1]) WIN.forEach(([wx, rx], k) => { const x = side ? 2560 - wx : wx, y = 627, ry = 87 * (rx / 102) ** .35 * (k ? .95 : 1), r2 = rx * .86, q2 = ry * .86;
            c.save(); c.beginPath(); c.ellipse(x, y, r2, q2, 0, 0, 7); c.clip(); const g = c.createLinearGradient(0, y - q2, 0, y + q2); g.addColorStop(0, '#4aa4ea'); g.addColorStop(1, '#cfe8fa'); c.fillStyle = g; c.fillRect(x - r2, y - q2, r2 * 2, q2 * 2);
            for (let j = 0; j < 4; j++) { const span = r2 * 2 + 200, cx = x - r2 - 100 + (((j * span / 4) + lt * (side ? 1 : -1) * 120 * (rx / 102 + .3)) % span + span) % span, cy = y - q2 * .2 + (j % 2) * q2 * .45; c.fillStyle = 'rgba(255,255,255,.92)'; for (const [dx, rr2] of [[-.5, .55], [0, .8], [.55, .5]]) { c.beginPath(); c.arc(cx + dx * 60 * (rx / 102 + .2), cy, rr2 * 30 * (rx / 102 + .2), 0, 7); c.fill(); } } c.restore(); });
          TW.glow(c, 1280, 700, 700, '255,250,230', .12); dust(c, lt, 20, '255,250,230', 300, 2000, 300, 900); },
        (c, lt, u, S2) => { for (const f of SEATED) { c.save(); A.figure(c, f, lt, u, S2); c.restore(); }
          c.drawImage(K.imgs.jet_cabin, 796, 960, 100, 260, 796, 960, 100, 260); c.drawImage(K.imgs.jet_cabin, 1664, 960, 100, 260, 1664, 960, 100, 260); }];
      S.D.over = [(c, lt) => { const a = slideIn(lt, tMe - .3, .5); if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(10,14,30,.8)'; rr(c, 60, 50, 520, 120, 18); c.fill(); txt(c, 'TO MEXICO AND BACK', 320, 92, 36, '#fff', 'center', 'Anton'); const u = K.seg(lt, tMe, tMe + 2.5); c.strokeStyle = GOLD; c.lineWidth = 4; c.setLineDash([12, 10]); c.beginPath(); c.moveTo(110, 145); c.quadraticCurveTo(320, 110, 530, 145); c.stroke(); c.setLineDash([]); const px = 110 + 420 * (u < .5 ? u * 2 : 2 - u * 2); TW.glow(c, px, 135, 20, '255,220,120', .8); c.restore(); },
        (c, lt) => compareCard(c, 760, 330, lt, tCo - .2),
        (c, lt) => { if (lt < tLe) return; PR.tag(c, 520, 180, .7, 'HE SAID', tLe, lt); },
        (c, lt) => card(c, "'CHEAPER THAN FIRST CLASS'", lt, { at: tFi - .1, x: 1450, y: 300, px: 40, rot: 2, bg: GOLD, until: 99 }),
        (c, lt) => meterHUD(c, lt, .25, .25, 0, 1)];
      S.D.sfx = [[tEv, 'whoosh_soft', .25], [tFl, 'wind_loop', .08], [tTe, 'typing', .2], [tMe, 'chime', .25], [tCo, 'paper', .3], [tLe, 'pop', .25], [tFi, 'coins', .3], [tFi + .5, 'tick', .2], [tEve, 'pop', .2]]; } },

  // 6.02 hangar corner by the tool chests: headlines and joke comments swirl around Linus like leaves; he shields his face; the meter drops
  { plate: 'hangar', cam: { z: [1.5, 1.6], x: [700, 760], y: [900, 920] }, bed: [['wind_loop', .12], ['hum_loop', .04]], light: { dir: -1, key: 'rgba(255,240,210,.2)' },
    init: S => { const tIn = at(S, 'internet'), tCv = at(S, 'convinced.'), tNe = at(S, 'News'), tTo = at(S, 'touch'), tCm = at(S, 'comments'), tJo = at(S, 'jokes'), tHu = at(S, 'husband'), tWi = at(S, 'wife.');
      const FL = 1300, ITEMS = ['OUT OF TOUCH', 'lol, $0?', 'CHEAPER THAN FIRST CLASS?!', 'babe it was basically free', 'OUT OF TOUCH', 'tell her it saves money', 'sure, Linus'];
      S.D.figs = [{ x: 760, y: FL, s: 1.35, ...LT.LINUS(), facing: 1, mood: 'neutral', anim: (o, lt) => { o.lean = Math.sin(lt * 1.2) * 2; if (lt > tCv) o.mood = 'worried'; if (lt > tNe) { o.pose = 'think'; o.arms = () => ({ shR: 150 + Math.sin(lt * 6) * 6, elR: -130, shL: 140, elL: -120 }); o.mood = 'shocked'; o.lean = -6 + Math.sin(lt * 4) * 2; } if (lt > tHu) { o.arms = null; o.pose = 'shrug'; o.mood = 'worried'; } } }];
      S.D.live = [(c, lt) => { dust(c, lt, 40, '255,240,210', 0, 1600, 300, 1000); for (let k = 0; k < 10; k++) { const ph = (lt * .4 + k / 10) % 1; c.fillStyle = `rgba(200,190,170,${.3 * (1 - ph)})`; c.beginPath(); c.ellipse(200 + ph * 1400 + k * 30, FL - 40 - Math.sin(ph * 6 + k) * 40, 30, 8, 0, 0, 7); c.fill(); } swirl(c, lt, tNe - .3, 760, FL - 260, 0, ITEMS); }];
      S.D.front = [(c, lt) => swirl(c, lt, tNe - .3, 760, FL - 260, 1, ITEMS)];
      S.D.over = [(c, lt) => card(c, 'THE INTERNET WAS NOT CONVINCED', lt, { at: tIn, x: 1180, y: 110, px: 40, rot: -1, until: tNe + .5 }),
        (c, lt) => { const a = E.back(K.seg(lt, tTo - .3, tTo + .1)); if (a <= 0) return; c.save(); c.translate(1180, 300); c.scale(a, a); c.rotate(-.03); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -330, -110, 660, 220, 10); c.fill(); c.stroke(); c.fillStyle = '#e2342e'; c.fillRect(-330, -110, 660, 44); txt(c, 'TECH NEWS', -300, -88, 26, '#fff', 'left', 'Anton'); txt(c, "YOUTUBER'S '$0' JET:", 0, -20, 40, INK, 'center', 'Anton'); txt(c, 'OUT OF TOUCH?', 0, 40, 56, '#c8202a', 'center', 'Anton'); c.restore(); },
        (c, lt) => { const a = E.back(K.seg(lt, tHu - .3, tHu + .1)); if (a <= 0) return; c.save(); c.translate(1330 + (1 - a) * 400, 470); JD.post(c, 0, 0, .85, 'viewer', '@commenter', '"Honey, I swear the jet basically cost nothing."', 1200 + Math.min(30000, (lt - tHu) * 8000)); c.restore(); },
        (c, lt) => meterHUD(c, lt, .25, .16, tTo, 1.2)];
      S.D.sfx = [[tIn, 'whoosh_soft', .25], [tCv, 'tension', .2], [tNe, 'whoosh', .35], [tNe + .5, 'paper', .3], [tTo, 'hit', .35], [tTo + .2, 'alarm', .1], [tCm, 'typing', .25], [tJo, 'pop', .2], [tHu, 'chime', .25], [tWi, 'pop', .25]]; } },

  // 6.03 recap: a backpack, a water block, a coupon tag and a tiny jet drop onto a shelf one by one; the needle sinks
  { plate: 'title', cam: { z: [1.05, 1.15], x: [1280, 1280], y: [720, 740] }, bed: [['hum_loop', .08], ['drone', .04]], light: {},
    init: S => { const tRe = at(S, 'real'), tSc = at(S, 'scandal.'), tHa = at(S, 'habit.'), tBp = at(S, 'backpack'), tWa = at(S, 'water'), tSp = at(S, 'sponsor'), tJe = at(S, 'jet.'), tFi = at(S, 'fix'), tLa = at(S, 'late'), tTr = at(S, 'trust'), tBa = at(S, 'back.');
      const SY = 1000, drop = (lt, t0) => { const u = K.seg(lt, t0 - .1, t0 + .35); return u <= 0 ? null : -500 * (1 - E.out(u)); }, tB0 = .35; // the backpack lands at once; it bounces and lights up on its word
      S.D.live = [(c, lt) => { dust(c, lt, 40, '255,220,255', 0, 2560, 0, 1440); TW.glow(c, 1280, 760, 900, '255,90,90', .08 + .03 * Math.sin(lt * 2));
          c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(380, SY + 14, 1800, 30); const g = c.createLinearGradient(0, SY, 0, SY + 40); g.addColorStop(0, '#8a5a32'); g.addColorStop(1, '#5a3a20'); c.fillStyle = g; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(360, SY, 1840, 40); c.strokeRect(360, SY, 1840, 40);
          for (const bx of [520, 2040]) { c.fillStyle = '#4a3020'; c.beginPath(); c.moveTo(bx - 30, SY + 40); c.lineTo(bx + 30, SY + 40); c.lineTo(bx, SY + 140); c.closePath(); c.fill(); c.stroke(); }
          const shelfIn = E.out(K.seg(lt, 0, .5)); c.globalAlpha = 1; TW.glow(c, 640 + Math.sin(lt * .8) * 700 + 640, SY - 200, 380, '255,240,200', .1);
          const I = [[tB0, 640, 'THE BACKPACK', (x, y) => LT.backpack(c, x, y, 1.5, 0)], [tWa, 1060, 'THE WATER BLOCK', (x, y) => LT.waterblock(c, x, y - 90, 1.2, .5 + .5 * Math.sin(lt * 3))], [tSp, 1480, 'THE SPONSOR', (x, y) => LT.tag(c, x, y - 70, 1.8, 'COUPON', '#2fa8c8')], [tJe, 1920, 'THE JET', (x, y) => JET(c, x, y, .26, lt * .2)]];
          I.forEach(([t0, x, lab, draw], k) => { const d = drop(lt, t0); if (d == null) return; const hi = k === 0 ? K.seg(lt, tBp - .1, tBp + .2) * (1 - K.seg(lt, tBp + .8, tBp + 1.2)) : 0, bo = k === 0 ? -Math.abs(Math.sin(K.seg(lt, tBp - .1, tBp + .5) * Math.PI)) * 60 : 0; if (hi > 0) TW.glow(c, x, SY - 120, 220, '255,220,120', .5 * hi); if (k === 0 && lt < tBp - .1) { c.save(); c.translate(x, SY); c.rotate(Math.sin(lt * 2.4) * .03); c.translate(-x, -SY); draw(x, SY + d); c.restore(); } else draw(x, SY + d + bo); if (lt > t0 + .3) puff(c, x, SY, lt, t0 + .25, .7, 1, '255,240,220'); const lw = k === 0 ? tBp - .1 : t0 + .3; if (lt > lw) txt(c, lab, x, SY + 90, 36, '#fff', 'center', 'Anton'); }); }];
      S.D.over = [(c, lt) => { if (lt > 0) for (let k = 0; k < 5; k++) { const ph = (lt * .35 + k / 5) % 1; c.save(); c.globalAlpha = (1 - ph) * .7 * (1 - K.seg(lt, 3.6, 4.4)); txt(c, '?', 1250 + k * 150 + Math.sin(lt + k) * 30, 820 - ph * 340, 60 + k * 8, '#fff', 'center', 'Anton'); c.restore(); } },
        (c, lt) => card(c, 'NOT ONE SCANDAL', lt, { at: tSc - .3, x: 620, y: 140, px: 44, rot: -2, bg: '#fff', until: tHa }),
        (c, lt) => card(c, 'A HABIT', lt, { at: tHa - .1, x: 600, y: 140, px: 52, rot: 2, bg: GOLD, until: tFi }),
        (c, lt) => card(c, 'THE FIX CAME LATE', lt, { at: tFi - .1, x: 620, y: 140, px: 46, rot: -2, bg: '#fff', until: tTr }),
        (c, lt) => card(c, "THE TRUST DIDN'T COME BACK", lt, { at: tTr - .1, x: 700, y: 140, px: 44, rot: 1, bg: '#e2342e', color: '#fff', until: 99 }),
        (c, lt) => meterHUD(c, lt, .16, .08, tTr - .2, 1.6)];
      S.D.sfx = [[tRe, 'whoosh_soft', .2], [tSc, 'pop', .2], [tHa, 'hit', .35], [.45, 'thud', .4], [tBp, 'pop', .3], [tWa + .2, 'thud', .4], [tSp + .2, 'thud', .4], [tJe + .2, 'thud', .45], [tFi, 'tick', .25], [tLa, 'tick', .25], [tTr, 'drone', .3], [tBa, 'heartbeat', .3]]; } },

  // 6.04 sunset: Linus waves from the open cabin door as the airstair folds up and the jet taxis out of the hangar and away down the runway; long pull-back; the meter flickers near empty
  { plate: 'hangar', cam: { z: [1.7, 1.0], x: [1000, 1280], y: [720, 720], ease: E.io }, bed: [['wind_loop', .1], ['drone', .05]], light: { dir: 1, key: 'rgba(255,170,100,.3)', shadow: 0 },
    init: S => { const tSt = at(S, 'still'), tBi = at(S, 'biggest'), tEa = at(S, 'Earth.'), tBu = at(S, 'But'), tEi = at(S, 'eighteen'), tQu = at(S, 'question'), tGr = at(S, 'graphics'), tWh = at(S, 'whether'), tTr = at(S, 'trust'), tTe = at(S, 'telling');
      const FL = 1250, t0 = Math.max(1.2, tSt + .5), mv = lt => E.inn(K.seg(lt, t0, Math.max(t0 + 6, tTe + .3))), fold = lt => K.seg(lt, t0 - .8, t0 - .1);
      const pos = lt => { const u = mv(lt); return { u, x: -340 + 2140 * u, y: FL - 370 * u, s: 2.6 - 2.35 * u }; };
      const LIN = { x: 0, y: 0, s: 1, ...LT.LINUS(), facing: 1, mood: 'happy', anim: (o, lt) => { const J = pos(lt); o.x = J.x + 515 * J.s; o.y = J.y - 164 * J.s; o.s = J.s * .4; o.pose = lt < tBu ? 'wave' : 'stand'; if (lt > tQu) o.mood = 'worried'; if (lt > tTr) o.mood = 'sad'; o.shadowAlpha = 0; } };
      S.D.live = [(c, lt) => { const g = c.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, 'rgba(255,120,40,.28)'); g.addColorStop(1, 'rgba(60,20,60,.25)'); c.fillStyle = g; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1900, 600, 500, '255,170,80', .35 + .05 * Math.sin(lt * .7)); dust(c, lt, 30, '255,200,150', 0, 2560, 300, 900); },
        (c, lt, uu, S2) => { const J = pos(lt); c.save(); if (J.y < 885) { c.beginPath(); c.rect(470, 200, 1620, 680); c.clip(); } JET(c, J.x, J.y, J.s, lt * (.3 + J.u));
          // open cabin door: warm lit interior, Linus standing on the sill, frame drawn over him; the airstair hangs below and folds up before the jet moves
          c.save(); c.translate(J.x, J.y); c.scale(J.s, J.s); c.fillStyle = '#5a3a24'; rr(c, 480, -302, 70, 140, 16); c.fill(); TW.glow(c, 515, -230, 60, '255,210,150', .6); c.restore();
          c.save(); A.figure(c, LIN, lt, uu, S2); c.restore();
          c.save(); c.translate(J.x, J.y); c.scale(J.s, J.s); c.strokeStyle = INK; c.lineWidth = 4; rr(c, 480, -302, 70, 140, 16); c.stroke(); c.fillStyle = '#eef0f2'; c.fillRect(476, -300, 8, 136);
          const f = fold(lt); if (f < 1) { const L = 175 * (1 - f); c.save(); c.translate(480, -162); c.rotate(-f * 1.2); c.fillStyle = '#d8dce2'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(70, 0); c.lineTo(30, L); c.lineTo(-40, L); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#8a8e98'; for (let k = 1; k < 5; k++) c.fillRect(-6 - k * 8, k * L / 5, 66, 5); c.restore(); }
          c.restore(); c.restore(); }];
      S.D.front = [(c, lt) => { // sun flare
          c.save(); c.globalCompositeOperation = 'screen'; for (let k = 0; k < 4; k++) TW.glow(c, 1900 - k * 260, 600 + k * 120, 60 + k * 30, '255,200,140', .18); c.restore(); }];
      S.D.over = [(c, lt) => card(c, 'STILL ONE OF THE BIGGEST TECH CHANNELS', lt, { at: tBi - .3, x: 700, y: 130, px: 38, rot: -1, bg: '#fff', until: tEi }),
        (c, lt) => card(c, '18 YEARS IN', lt, { at: tEi - .1, x: 520, y: 130, px: 44, rot: 2, bg: GOLD, until: 99 }),
        (c, lt) => { if (lt < tGr - .3) return; const a = E.back(K.seg(lt, tGr - .3, tGr)), x = K.seg(lt, tWh - .2, tWh + .2); c.save(); c.translate(1000, 300); c.scale(a, a); c.font = '46px Anton'; c.fillStyle = 'rgba(10,10,20,.78)'; rr(c, -420, -50, 840, 100, 16); c.fill(); txt(c, 'WHICH GRAPHICS CARD?', 0, 2, 46, `rgba(255,255,255,${1 - .6 * x})`, 'center', 'Anton'); if (x > 0) { c.strokeStyle = '#e2342e'; c.lineWidth = 8; c.beginPath(); c.moveTo(-330, 0); c.lineTo(-330 + 660 * x, 0); c.stroke(); } c.restore(); },
        (c, lt) => card(c, 'WHO DO YOU TRUST?', lt, { at: tTr - .2, x: 1000, y: 450, px: 52, rot: -2, bg: '#e2342e', color: '#fff', until: 99 }),
        (c, lt) => { const f = Math.sin(lt * 23) * Math.sin(lt * 7.1) > .35 ? .45 : 1; c.save(); c.globalAlpha = f; meterHUD(c, lt, .08, .08, 0, 1); c.restore(); }];
      S.D.sfx = [[.4, 'creak', .2], [Math.max(.4, tSt - .3), 'thud', .25], [Math.max(1.2, tSt + .5), 'drone', .3], [Math.max(1.4, tSt + .7), 'whoosh_soft', .2], [tBi, 'pop', .2], [tBu, 'whoosh_soft', .2], [tEi, 'tick', .25], [tGr, 'pop', .2], [tWh, 'scrape', .2], [tTr, 'swell', .3], [tTe, 'heartbeat', .25]]; } },

  // 6.05 end card: clean 5 s, no VO, no subtitles, slow drift; subscribe card
  { plate: 'title', cam: { z: [1.2, 1.26], x: [1300, 1260], y: [720, 710] }, bed: [['hum_loop', .05]], sub: 'off', inSfx: 'whoosh_soft', light: {},
    init: S => { S.D.live = [(c, lt) => { for (let k = 0; k < 20; k++) TW.sparkle(c, (k * 331) % 2560, (k * 197) % 1440, lt * .3 + k, .4 + .2 * Math.sin(lt * .5 + k)); }];
      S.D.over = [(c, lt) => { const a = K.seg(lt, .2, 1.2); c.save(); c.globalAlpha = a; txt(c, 'STORMI EXPLAIN EVERYTHING', 960, 430, 84, '#f2d06a', 'center', 'Anton'); txt(c, 'More stories like this one', 960, 510, 40, '#fff', 'center', 'Oswald'); c.fillStyle = '#c8302a'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, 760, 570, 400, 100, 20); c.fill(); c.stroke(); txt(c, '▶ SUBSCRIBE', 960, 622, 52, '#fff', 'center', 'Anton'); c.restore(); }]; } },
];
