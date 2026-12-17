// BE act 0 - Cold open: under oath + the clothes hanger (flashback), 4 hours in the witness box / raw burger / their experts $270M+ = his bill?, the kind man + what if he loses, TITLE.
// Plates: courtroom (x2 framings, 3 beats in shot 1), studio, title.
for (const n of ['courtroom', 'studio', 'title']) K.load(n, PL + n + '.jpg');
K.load('courtroom2', PL + 'courtroom_v2.jpg'); // v4: clean courtroom plate (no baked-in furniture); the furniture is BE.courtSet
// the courtroom set for act 0 (and the same room in act 2): bench + judge back centre, clerk front-left of it, counsel table mid-left
const SET0 = () => ({ bench: { x: 1280, y: 960, s: .85 }, clerk: { x: 760, y: 1000, s: .85 }, tables: [{ x: 470, y: 1110, s: 1, label: 'COUNSEL', chairs: [110], seat: [{ dx: -110, who: BE.LAWYER(2), facing: 1 }] }] });
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
// word anchor with a fallback estimated from the word's place in the VO text
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const ease = (lt, t0, a, b, d = .8) => a + (b - a) * E.io(K.seg(lt, t0, t0 + d));
const card = (c, t, lt, o = {}) => K.card(c, t, lt, Object.assign({}, o, { px: Math.min(52, o.px ?? 42), until: o.until ?? (o.at ?? 0) + 3.6 }));
const dateTag = (c, s, x, y, lt, t0, px = 40, until = 99) => { const a = E.back(K.seg(lt, t0, t0 + .35)) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.rotate(-.03); c.font = `${px}px Anton`; const w = c.measureText(s).width + 36; c.fillStyle = '#f4ead2'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -px * .75, w, px * 1.5, 6); c.fill(); c.stroke(); txt(c, s, 0, 0, px, '#8a2a1a', 'center', 'Anton'); c.restore(); };
const dust = (c, lt, n, col, x0, w, y0, h) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * 14 * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.12 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
const tag = (c, x, y, text, lt, t0, col = 'amber', s = 1.35, until = 99) => { const a = TW.pop(lt, t0) * (1 - K.seg(lt, until - .3, until)); if (a > 0) BE.tag(c, x, y, s * a, text, col); };
// multi-angle camera inside one shot: segs [[t0, z0, z1, x0, x1, y0, y1], ...] (t0 = seconds from the shot start); shake(lt) -> px
const MC = (S, segs, shake) => { const dur = S.end - S.start; let cur = segs[0], sh = 0;
  const cam = { ease: u => { const lt = u * dur; let k = 0; while (k + 1 < segs.length && lt >= segs[k + 1][0]) k++; cur = segs[k]; sh = shake ? shake(lt) : 0; const t1 = k + 1 < segs.length ? segs[k + 1][0] : dur; return E.sine(K.clamp((lt - cur[0]) / Math.max(.05, t1 - cur[0]))); } };
  Object.defineProperty(cam, 'z', { get: () => [cur[1], cur[2]], enumerable: true });
  Object.defineProperty(cam, 'x', { get: () => [cur[3] + sh, cur[4] + sh], enumerable: true });
  Object.defineProperty(cam, 'y', { get: () => [cur[5] + sh * .6, cur[6] + sh * .6], enumerable: true });
  return cam; };
const shakeAt = (ts, d = .4, amp = 14) => lt => { let v = 0; for (const t of ts) if (lt > t && lt < t + d) v += amp * (1 - (lt - t) / d) * Math.sin(lt * 90); return v; };
// world -> screen with the shot camera
const W2S = (S, u, x, y) => { const m = K.camAt(S.D.cam, u); return [x * m.sc + m.tx, y * m.sc + m.ty]; };
// a rig figure drawn inside a layer only between t0 and t1 (lets one shot hold several beats/places)
const FIG = (f, t0 = -99, t1 = 999) => (c, lt, u, S) => { if (lt < t0 || lt >= t1) return; A.figure(c, f, lt, u, S); };
// walk legs for anim: legs [[t0, dur, x0, x1], ...]; between legs the figure stands at the last x
const legs = (o, lt, L, s, idle = 'stand') => { let x = L[0][2]; for (const [t0, d, x0, x1, pose] of L) { if (lt < t0) break; const w = R.walkX(lt, x0, x1, t0, d, s); x = w.x; if (lt <= t0 + d) { o.pose = pose || 'walk'; o.t = w.phase; o.walkPhase = w.phase; o.facing = x1 >= x0 ? 1 : -1; o.x = x; return true; } } o.x = x; return false; };
// speech bubble with a free tail to the mouth (screen space)
const bubble = (c, s, x, y, lt, t0, until = 99, px = 40, tx = null, ty = null) => { const a = E.back(K.seg(lt, t0, t0 + .3)) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.font = `${px}px Anton`; const lines = s.split('\n'), w = Math.max(...lines.map(l => c.measureText(l).width)) + 56, h = lines.length * px * 1.2 + 32;
  c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -w / 2, -h / 2, w, h, 26); c.fill(); c.stroke(); if (tx != null) { c.beginPath(); c.moveTo(-20, h / 2 - 3); c.lineTo((tx - x) / a, (ty - y) / a); c.lineTo(20, h / 2 - 3); c.fill(); c.stroke(); c.fillRect(-18, h / 2 - 9, 36, 9); }
  lines.forEach((l, i) => txt(c, l, 0, -h / 2 + 16 + px * .6 + i * px * 1.2, px, INK, 'center', 'Anton')); c.restore(); };
const vig = (c, a = .28) => { const g = c.createRadialGradient(960, 540, 300, 960, 540, 1150); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080); };
const tint = (c, col, a) => { if (a <= 0) return; c.save(); c.fillStyle = `rgba(${col},${a})`; c.fillRect(-2000, -2000, 7000, 6000); c.restore(); };
const flash = (c, lt, t0, d = .35, col = '255,255,255', a0 = .7) => { const k = K.seg(lt, t0, t0 + d); if (lt < t0 || k >= 1) return; c.fillStyle = `rgba(${col},${a0 * (1 - k)})`; c.fillRect(0, 0, 1920, 1080); };
const PHONE = (col = '#9ad8ff', rec = false) => ({ near: (cc, lt) => { cc.save(); cc.fillStyle = '#1a1a22'; cc.strokeStyle = INK; cc.lineWidth = 3; rr(cc, -15, -34, 30, 56, 6); cc.fill(); cc.stroke(); cc.fillStyle = col; cc.fillRect(-11, -29, 22, 42); if (rec) { cc.fillStyle = '#ff3030'; cc.beginPath(); cc.arc(6, -23, 3.5, 0, 7); cc.fill(); } cc.restore(); } });
const sparks = (c, x, y, lt, t0, n = 10, col = '255,240,200', r = 120) => { const k = K.seg(lt, t0, t0 + .45); if (lt < t0 || k >= 1) return; c.save(); c.strokeStyle = `rgba(${col},${1 - k})`; c.lineWidth = 5; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + .3; c.beginPath(); c.moveTo(x + Math.cos(a) * r * k * .5, y + Math.sin(a) * r * k * .5); c.lineTo(x + Math.cos(a) * r * (.3 + k), y + Math.sin(a) * r * (.3 + k)); c.stroke(); } c.restore(); };
const BADGE = (o = {}) => (c, lt) => BE.badge(c, lt, Object.assign({ mode: 'gavel' }, o));
const JX = 1560, JY = 1290, JS = 1.3; // Jimmy seated in the witness box (rail at JY - 118*JS)
const clock = (c, x, y, r, ang) => { c.save(); c.fillStyle = '#f6efdc'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); c.strokeStyle = '#b88a3a'; c.lineWidth = 8; c.beginPath(); c.arc(x, y, r + 6, 0, 7); c.stroke();
  c.strokeStyle = INK; c.lineWidth = 4; for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; c.beginPath(); c.moveTo(x + Math.cos(a) * r * .78, y + Math.sin(a) * r * .78); c.lineTo(x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .9); c.stroke(); }
  const hand = (a, l, w) => { c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(a) * l, y - Math.cos(a) * l); c.stroke(); }; hand(ang / 12 + 1.2, r * .5, 7); c.strokeStyle = '#c8262e'; hand(ang, r * .75, 4); c.fillStyle = INK; c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); c.restore(); };
const folder = (c, x, y, s = 1) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#d9b46a'; c.strokeStyle = INK; c.lineWidth = 3; rr(c, -46, -16, 92, 16, 3); c.fill(); c.stroke(); c.fillStyle = '#f4efe2'; c.fillRect(-42, -22, 84, 6); c.fillStyle = '#c9a25a'; rr(c, -46, -28, 92, 8, 3); c.fill(); c.stroke(); c.restore(); };
const tv = (c, x, y, w, h, lt, flipT, front, back) => { const k = flipT == null ? 0 : K.seg(lt, flipT - .2, flipT + .2), sx = Math.abs(Math.cos(k * Math.PI)) || .02; c.save(); c.strokeStyle = '#18181e'; c.lineWidth = 4; c.beginPath(); c.moveTo(x + 40, 0); c.lineTo(x + 40, y); c.moveTo(x + w - 40, 0); c.lineTo(x + w - 40, y); c.stroke();
  c.translate(x + w / 2, y + h / 2); c.scale(sx, 1); c.fillStyle = '#0c0c12'; c.strokeStyle = INK; c.lineWidth = 8; rr(c, -w / 2 - 14, -h / 2 - 14, w + 28, h + 28, 12); c.fill(); c.stroke(); c.beginPath(); c.rect(-w / 2, -h / 2, w, h); c.clip();
  const g = c.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#1c2a48'); g.addColorStop(1, '#2a1a3a'); c.fillStyle = g; c.fillRect(-w / 2, -h / 2, w, h); (k < .5 ? front : back)(c, w, h);
  c.fillStyle = `rgba(255,255,255,${.04 + .03 * Math.sin(lt * 17)})`; for (let yy = -h / 2; yy < h / 2; yy += 7) c.fillRect(-w / 2, yy, w, 2); c.restore(); TW.glow(c, x + w / 2, y + h / 2, w * .75, '140,180,255', .14 + .04 * Math.sin(lt * 8)); };
const idle = (c, w, h) => { txt(c, 'BEAST', 0, 0, 110, 'rgba(255,255,255,.85)', 'center', 'Anton'); };

// HIS BILL? receipt slip that unrolls beside Jimmy (screen space, right of his face); needs tIf/tLs/tBi from shot 0.1
const receipt = (S, tIf, tBi) => (c, lt) => { const a = E.out(K.seg(lt, tIf, tIf + .45)); if (a <= 0) return; const X = 1330, Y = 300, Wd = 420, Hf = 470, Hh = Hf * a; c.save(); c.translate(X, Y); c.rotate(.035);
  c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(10, 12, Wd, Hh); c.fillStyle = '#fbf8ee'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(Wd, 0); c.lineTo(Wd, Hh); for (let k = 0; k <= 14; k++) c.lineTo(Wd - k * Wd / 14, Hh + (k % 2 ? 12 : 0)); c.closePath(); c.fill(); c.stroke();
  c.save(); c.beginPath(); c.rect(0, 0, Wd, Hh); c.clip(); txt(c, 'THE BILL?', Wd / 2, 50, 46, INK, 'center', 'Anton'); c.fillStyle = INK; for (let k = 0; k < 18; k++) c.fillRect(24 + k * 21, 88, 12, 3);
  [['RAW BURGERS', '???'], ['BROKEN DEAL', '???'], ['LEGAL FEES', '???']].forEach(([l, r], i) => { txt(c, l, 30, 130 + i * 46, 28, '#555', 'left', 'Oswald'); txt(c, r, Wd - 30, 130 + i * 46, 28, '#555', 'right', 'Oswald'); });
  c.fillStyle = INK; c.fillRect(24, 266, Wd - 48, 4); txt(c, 'TOTAL', 30, 312, 34, INK, 'left', 'Anton');
  const v = 270e6 * E.out(K.seg(lt, tIf + .3, tBi)); c.font = '58px Anton'; JD.counter(c, Wd / 2 - 12, 380, 58, v, '$'); if (lt > tBi) txt(c, '+', Wd / 2 - 12 + c.measureText(JD.fmt(v, '$')).width / 2 + 24, 376, 52, '#c8262e', 'center', 'Anton');
  txt(c, "(THEIR EXPERTS' CLAIM)", Wd / 2, 440, 24, '#8a2a1a', 'center', 'Oswald'); c.restore(); c.restore(); };

window.SHOTS = [
  // 0.0 courtroom: Jimmy under oath in the witness box (oath hand); flashback inset: he bangs a clothes hanger on a meeting table
  { plate: 'courtroom2', bed: [['crowd_loop', .03], ['hum_loop', .05]], light: { dir: -1, key: 'rgba(255,225,180,.16)' },
    init: S => { const tUn = at(S, 'Under'), tOa = at(S, 'oath'), tAd = at(S, 'admitted'), tBu = at(S, 'business'), tAn = at(S, 'angry'), tBa = at(S, 'banged'), tHa = at(S, 'hanger'), tTa = at(S, 'table.'), tB = tBu - .5, hits = [tHa, tTa];
      S.D.cam = MC(S, [[0, 1.35, 1.5, 1180, 1270, 960, 985], [tB, 1.75, 1.9, 1500, 1545, 1000, 1010]], shakeAt([tHa], .35, 8));
      const hit = lt => Math.max(0, ...hits.map(h => 1 - Math.abs(lt - h) / .22));
      const set = SET0(); S.D.live = [(c, lt, u) => BE.courtSet(c, lt, u, S, set), (c, lt) => { tint(c, '30,18,8', .04); TW.glow(c, 1280, 300, 700, '255,220,160', .14 + .03 * Math.sin(lt * 1.3)); dust(c, lt, 28, '255,230,190', 500, 1700, 250, 900); }];
      S.D.figs = [{ x: JX, y: JY, s: JS, ...BE.JIMMY('court'), pose: 'sit', facing: -1, mood: 'neutral', talk: [tAd - .2, tAd + .9], anim: (o, lt) => { o.lean = Math.sin(lt * 1.2) * 1.5; if (lt > tOa - .25 && lt < tAd + .2) o.arms = () => ({ shR: 150, elR: -12, handR: 'open', shL: 20, elL: -50 }); if (lt > tAd) o.mood = 'sad'; if (lt > tB) o.mood = 'worried'; } },
        { x: 620, y: 1330, s: 1.3, ...BE.LAWYER(0), pose: 'stand', facing: 1, mood: 'neutral', anim: (o, lt) => { o.lean = Math.sin(lt * .9) * 1.5; if (lt > tAd - .2) { o.pose = 'point'; o.mood = 'smug'; } } }];
      S.D.front = [(c, lt) => { BE.witnessBox(c, JX, JY, JS); }];
      const inset = (c, lt, u) => { const a = E.out(K.seg(lt, tB, tB + .35)); if (a <= 0) return; const X = 70, Y = 90, Wd = 730, Ht = 470; c.save(); c.translate(X + Wd / 2, Y + Ht / 2); c.rotate(-.025); c.scale(.6 + .4 * a, .6 + .4 * a); c.globalAlpha = a; c.translate(-Wd / 2, -Ht / 2);
        c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(10, 12, Wd, Ht); c.fillStyle = '#fbf6ea'; c.fillRect(-12, -12, Wd + 24, Ht + 24); c.save(); c.beginPath(); c.rect(0, 0, Wd, Ht); c.clip();
        const g = c.createLinearGradient(0, 0, 0, Ht); g.addColorStop(0, '#5a4a3a'); g.addColorStop(.75, '#6e5a44'); g.addColorStop(.75, '#3e3024'); g.addColorStop(1, '#2e241a'); c.fillStyle = g; c.fillRect(0, 0, Wd, Ht);
        c.fillStyle = 'rgba(255,230,180,.18)'; c.fillRect(470, 40, 200, 150); c.strokeStyle = 'rgba(30,20,10,.6)'; c.lineWidth = 6; c.strokeRect(470, 40, 200, 150); c.beginPath(); c.moveTo(570, 40); c.lineTo(570, 190); c.stroke(); TW.glow(c, 365, 20, 220, '255,220,160', .35);
        const h = hit(lt); c.fillStyle = '#241a14'; c.beginPath(); c.arc(640, 175, 44, 0, 7); c.fill(); rr(c, 570, 215, 140, 120, 40); c.fill();
        A.figure(c, { x: 215, y: 452, s: 1.12, ...BE.JIMMY(), pose: 'stand', facing: 1, mood: 'angry', hold: { far: (cc) => BE.hanger(cc, 0, 26, 1, .2 - h * .5) }, talk: [tAn - .3, tAn + .5],
          anim: (o, lt2) => { const up = lt2 < tHa - .55 ? ease(lt2, tB + .3, 0, 1, .5) : 1; o.arms = () => ({ shL: h > .2 ? 75 - 30 * h : 60 + 90 * up, elL: h > .2 ? -10 : -30, shR: 15, elR: -40, handR: 'fist' }); o.lean = 4 + 6 * h; } }, lt, u, S);
        c.fillStyle = '#4a2e1a'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, 285, 262, 430, 16, 4); c.fill(); c.stroke(); c.fillStyle = '#3a2414'; c.fillRect(295, 278, 410, 174); c.strokeRect(295, 278, 410, 174);
        for (let k = 0; k < 4; k++) { const jump = h * (22 + k * 9), rot = h * (k % 2 ? .4 : -.3); c.save(); c.translate(400 + k * 70, 258 - jump); c.rotate(rot - .05 + k * .04); c.fillStyle = '#f6f1e4'; c.strokeStyle = INK; c.lineWidth = 2; c.fillRect(-34, -5, 68, 7); c.strokeRect(-34, -5, 68, 7); c.restore(); }
        if (h > .5) sparks(c, 360, 262, lt, Math.min(...hits.filter(t => lt >= t - .05).concat([lt])), 8, '255,240,200', 70);
        c.fillStyle = 'rgba(120,80,30,.22)'; c.fillRect(0, 0, Wd, Ht); c.restore();
        c.fillStyle = '#c8262e'; rr(c, 14, 14, 210, 44, 8); c.fill(); txt(c, 'FLASHBACK', 119, 37, 30, '#fff', 'center', 'Anton'); txt(c, 'A BUSINESS MEETING', Wd - 14, Ht - 26, 26, '#fff', 'right', 'Oswald'); c.restore(); };
      S.D.over = [inset, BADGE(), (c, lt) => BE.nameTile(c, lt, 'JIMMY DONALDSON (MRBEAST)', .4, 'IN THE WITNESS BOX'),
        (c, lt) => card(c, 'UNDER OATH', lt, { at: tOa, x: 1180, y: 95, px: 48, rot: -2, bg: GOLD, until: tB + .1 }),
        (c, lt) => EK.quote(c, 560, 200, 640, 'SADLY, I DO REMEMBER THAT', K.seg(lt, tAd, tAd + .5) * (1 - K.seg(lt, tB - .3, tB)), { who: 'JIMMY, IN COURT' }),
        (c, lt) => tag(c, 380, 320, 'IN COURT', lt, tAd + .3, 'amber', 1.35, tB),
        (c, lt) => EK.quote(c, 1530, 690, 560, 'SADLY, I DO REMEMBER THAT', K.seg(lt, tHa + .3, tHa + .8), { who: 'JIMMY, IN COURT' }),
        (c, lt) => tag(c, 1400, 590, 'IN COURT', lt, tHa + .6), (c, lt) => flash(c, lt, tHa, .25, '255,240,210', .35), vig];
      S.D.sfx = [[tUn, 'tension', .2], [tOa, 'pop', .25], [tAd, 'paper', .3], [tAd + .3, 'pop', .2], [tB, 'whoosh', .35], [tB + .1, 'camera_shutter', .3], [tAn, 'breath', .25], [tBa - .3, 'whoosh_soft', .3],
        ...hits.flatMap(h => [[h, 'hit', .55], [h + .02, 'thud', .4], [h + .08, 'paper', .3]]), [tHa + .5, 'paper', .25]]; } },

  // 0.1 courtroom: clock spins 4 HOURS (small 2 DEC 2026 tag); a giant raw burger plops on the evidence table; the lawyer slams a folder; THEIR EXPERTS: $270M+; push in on Jimmy: HIS BILL? receipt
  { plate: 'courtroom2', bed: [['crowd_loop', .04], ['hum_loop', .05], ['tension', .02]], light: { dir: 1, key: 'rgba(255,235,200,.16)' },
    init: S => { const tWi = at(S, 'witness'), tFo = at(S, 'four'), tHo = at(S, 'hours'), tSu = at(S, 'subject'), tRa = at(S, 'Burgers'), tBu = at(S, 'raw.'), tAn = at(S, 'other', -.25), tEx = at(S, 'experts'), tTw = at(S, 'two'), tDo = at(S, 'dollars.'), tIf = at(S, 'If'), tLs = at(S, 'loses'), tBi = at(S, 'bill.'), EVX = 1120, EVY = 1340, EVS = 1.4, TOP = EVY - 150 * EVS;
      S.D.cam = MC(S, [[0, 1.3, 1.45, 1250, 1320, 870, 900], [tSu - .3, 1.95, 2.12, 1160, 1220, 1040, 1060], [tAn - .2, 1.45, 1.6, 1100, 1180, 880, 900], [tIf - .15, 1.85, 2.0, 1830, 1790, 1000, 1010]], shakeAt([tBu, tEx, tBi], .35, 10));
      const spin = lt => -1.1 + 4 * 6.283 * E.io(K.seg(lt, tFo - .1, tHo + .9));
      const set = SET0(); S.D.live = [(c, lt, u) => BE.courtSet(c, lt, u, S, set), (c, lt) => { tint(c, '20,14,30', .06); TW.glow(c, 880, 560, 150, '255,230,170', .25 + .05 * Math.sin(lt * 4)); clock(c, 880, 560, 56, spin(lt)); dust(c, lt, 30, '255,230,190', 400, 1800, 250, 900); BE.evidence(c, EVX, EVY, EVS); }];
      const burgerY = lt => { const k = K.seg(lt, tRa - .25, tBu); return TOP - 700 * (1 - E.inn(k)); };
      S.D.figs = [{ x: JX, y: JY, s: JS, ...BE.JIMMY('court'), pose: 'sit', facing: -1, mood: 'neutral', anim: (o, lt) => { o.lean = Math.sin(lt * 1.1) * 1.5; if (lt > tBu) o.mood = 'worried'; if (lt > tTw) { o.mood = 'shocked'; } if (lt > tLs) { o.mood = 'worried'; o.lean = 5; } } },
        { x: 650, y: 1330, s: 1.3, ...BE.LAWYER(1), pose: 'stand', facing: 1, mood: 'neutral', hold: null, anim: (o, lt) => { legs(o, lt, [[.3, 2.2, 620, 850], [3.6, 2.2, 850, 640], [tAn - .5, 1.1, 640, 850]], 1.3); if (lt > 3.6 + 2.2 && lt < tAn - .5) o.facing = 1;
            if (lt > tAn + .6) { o.facing = 1; o.mood = 'smug'; const h = K.seg(lt, tEx - .05, tEx + .1); o.arms = () => lt < tEx - .45 ? ({ shR: 40, elR: -80, shL: 10, elL: -20 }) : lt < tEx ? ({ shR: 140, elR: -40, shL: 10, elL: -20 }) : ({ shR: 75 - 10 * h, elR: -10, shL: 10, elL: -20, handR: 'open' }); }
            o.hold = lt > tAn - .5 && lt < tEx ? { near: (cc) => folder(cc, 0, 18, 1.1) } : null; if (lt > tEx + .6) o.pose = 'point'; } }];
      S.D.front = [(c, lt) => { BE.witnessBox(c, JX, JY, JS); if (lt > tEx) { const b = 1 - E.out(K.seg(lt, tEx, tEx + .2)); folder(c, 1010, TOP - 24 * b, 1.9); }
          if (lt > tRa - .25) { const k = K.seg(lt, tBu, tBu + .25), sq = lt > tBu ? 1 + .25 * Math.sin(k * Math.PI) : 1; c.save(); c.translate(1190, burgerY(lt)); c.scale(sq, 1 / sq); BE.burger(c, 0, 0, 2.6, 1); c.restore(); sparks(c, 1190, TOP - 40, lt, tBu, 10, '255,160,170', 160); }
          if (lt > tEx) sparks(c, 1010, TOP - 20, lt, tEx, 10, '255,240,200', 160); }];
      S.D.over = [BADGE({ alpha: 1 }), (c, lt) => dateTag(c, '2 DEC 2026 · NEW YORK', 420, 70, lt, tWi, 28, tSu - .2),
        (c, lt) => { if (lt > tSu - .3) return; const [x, y] = W2S(S, lt / (S.end - S.start), 880, 560); tag(c, x + 210, y, '4+ HOURS', lt, tHo, 'red', 1.6); },
        (c, lt) => card(c, 'THE SUBJECT: RAW BURGERS', lt, { at: tRa, x: 640, y: 110, px: 44, rot: -2, bg: GOLD, until: tAn - .2 }),
        (c, lt) => { const a = TW.pop(lt, tTw - .4); if (a <= 0 || lt > tIf - .15) return; const v = 270e6 * E.out(K.seg(lt, tTw - .1, tDo + .2)); c.save(); c.translate(600, 165); c.scale(a, a); c.fillStyle = 'rgba(16,14,24,.82)'; rr(c, -400, -82, 800, 164, 20); c.fill(); c.strokeStyle = GOLD; c.lineWidth = 4; c.stroke(); JD.counter(c, -20, 0, 104, v, '$'); c.font = '104px Anton'; const tw = c.measureText(JD.fmt(v, '$')).width; if (lt > tDo + .2) txt(c, '+', -20 + tw / 2 + 34, -6, 100, GOLD, 'center', 'Anton'); c.restore(); },
        (c, lt) => tag(c, 600, 290, 'THEIR EXPERTS: $270M+', lt, tTw, 'blue', 1.45, tIf - .15), receipt(S, tIf, tBi), (c, lt) => card(c, 'HIS BILL?', lt, { at: tBi - .25, x: 1360, y: 150, px: 52, rot: 3, bg: '#e2342e', color: '#fff', until: 99 }), vig];
      S.D.sfx = [[tFo, 'tick', .3], [tFo + .3, 'tick', .3], [tFo + .6, 'tick', .3], [tHo, 'chime', .25], [tHo + .2, 'pop', .2], [tSu - .3, 'whoosh', .3], [tRa - .25, 'whoosh_soft', .3], [tBu, 'thud', .55], [tBu + .03, 'hit', .3], [tRa, 'pop', .2],
        [tAn - .5, 'footsteps', .3], [tEx, 'thud', .6], [tEx + .02, 'paper', .4], [tTw - .3, 'riser', .25], [tDo, 'coins', .35], [tDo + .2, 'stamp', .35], [tWi, 'pop', .15], [tIf - .15, 'whoosh', .3], [tIf + .1, 'paper', .35], [tLs, 'tension', .25], [tBi - .25, 'stamp', .45], [tBi, 'thud', .35]]; } },

  // 0.2 studio: Jimmy walks the stage; screens flip to 1,000 SURGERIES and a house + key; a raw burger splats; on 'loses' a crack runs across the floor under him: WHAT IF HE LOSES?
  { plate: 'studio', bed: [['hum_loop', .06], ['office_loop', .03]], light: { dir: 1, key: 'rgba(255,210,170,.16)' },
    init: S => { const tTh = at(S, 'thousand'), tHou = at(S, 'houses.'), tSo = at(S, 'So'), tBur = at(S, 'burger'), tDr = at(S, 'drag'), tWh = at(S, 'what'), tCr = at(S, 'loses?', -.15), tEm = at(S, 'loses?', .35), FL = 1180, BX = 1700;
      S.D.cam = MC(S, [[0, 1.3, 1.45, 1430, 1520, 800, 770], [tSo - .2, 1.65, 1.85, 1800, 1700, 980, 1000]], shakeAt([tBur, tCr], .4, 10));
      const crackPts = (() => { const P = [[BX, FL + 22]]; let x = BX, y = FL + 22, k = 0; while (x > 620) { x -= 50 + (k * 37) % 40; y = FL + 22 + Math.sin(k * 2.3) * 22 + (k % 2 ? 12 : -8); P.unshift([x, y]); k++; } x = BX; k = 0; while (x < 2560) { x += 50 + (k * 29) % 45; y = FL + 22 + Math.cos(k * 1.9) * 24; P.push([x, y]); k++; } return P; })();
      S.D.live = [(c, lt) => { tint(c, '30,10,40', .08); TW.glow(c, 1300, 420, 700, '255,170,120', .16 + .04 * Math.sin(lt * .8)); dust(c, lt, 26, '255,220,190', 600, 1900, 200, 900); TW.glow(c, 2310, 205, 90, '255,60,60', .25 + .2 * (Math.sin(lt * 4) > 0));
          tv(c, 980, 300, 470, 280, lt, tTh, idle, (cc, w, h) => { cc.fillStyle = '#f4f4f0'; cc.fillRect(-w / 2 + 30, -h / 2 + 24, 150, h - 48); ['E', 'F P', 'T O Z'].forEach((r, i) => txt(cc, r, -w / 2 + 105, -h / 2 + 70 + i * 62, 64 - i * 16, INK, 'center', 'Anton'));
            JD.counter(cc, 85, -30, 96, 1000 * E.out(K.seg(lt, tTh, tTh + 1)), ''); txt(cc, 'SURGERIES', 85, 60, 52, GOLD, 'center', 'Anton'); });
          tv(c, 1580, 300, 470, 280, lt, tHou, idle, (cc, w, h) => { cc.save(); cc.translate(-90, 30); cc.fillStyle = '#e8d6b0'; cc.strokeStyle = INK; cc.lineWidth = 5; cc.fillRect(-80, -40, 160, 110); cc.strokeRect(-80, -40, 160, 110); cc.fillStyle = '#c8402e'; cc.beginPath(); cc.moveTo(-100, -36); cc.lineTo(0, -120); cc.lineTo(100, -36); cc.closePath(); cc.fill(); cc.stroke(); cc.fillStyle = '#6a4a2a'; cc.fillRect(-20, 10, 40, 60); cc.fillStyle = '#ffe8a0'; cc.fillRect(-64, -20, 34, 28); cc.fillRect(30, -20, 34, 28); cc.restore();
            const kk = E.back(K.seg(lt, tHou + .1, tHou + .5)); cc.save(); cc.translate(120, 10); cc.rotate(-.5 + .1 * Math.sin(lt * 3)); cc.scale(kk, kk); cc.strokeStyle = GOLD; cc.lineWidth = 12; cc.beginPath(); cc.arc(0, -50, 26, 0, 7); cc.stroke(); cc.fillStyle = GOLD; cc.fillRect(-6, -24, 12, 100); cc.fillRect(0, 50, 26, 10); cc.fillRect(0, 66, 20, 10); cc.restore(); txt(cc, 'HOUSES', 120, 110, 40, GOLD, 'center', 'Anton'); });
          // crack across the stage floor
          const ck = K.seg(lt, tCr - .1, tCr + .7); if (ck > 0) { const n = Math.max(2, Math.floor(crackPts.length * E.out(ck))), mid = crackPts.findIndex(p => p[0] >= BX), lo = Math.max(0, mid - Math.floor(n / 2)), hi = Math.min(crackPts.length, mid + Math.ceil(n / 2)), seg = crackPts.slice(lo, hi);
            c.save(); c.lineJoin = 'miter'; c.strokeStyle = '#0a0606'; c.lineWidth = 14; c.beginPath(); seg.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.strokeStyle = 'rgba(255,200,160,.35)'; c.lineWidth = 3; c.beginPath(); seg.forEach(([x, y], i) => i ? c.lineTo(x, y - 8) : c.moveTo(x, y - 8)); c.stroke(); c.restore(); }
          if (lt > tBur) { const k = E.out(K.seg(lt, tBur, tBur + .3)); c.save(); c.fillStyle = 'rgba(220,90,110,.85)'; for (let i = 0; i < 9; i++) { const a = i * .7 + .2, r = (60 + (i * 23) % 50) * k; c.beginPath(); c.ellipse(BX + Math.cos(a) * r * 1.6, FL + 26 + Math.sin(a) * r * .25, 18 * k, 8 * k, 0, 0, 7); c.fill(); } c.restore(); } }];
      S.D.figs = [{ x: 2750, y: FL, s: 1.35, ...BE.JIMMY(), pose: 'stand', facing: -1, mood: 'happy', talk: [0, 0], anim: (o, lt) => { if (!legs(o, lt, [[.1, 3.2, 2750, 1960]], 1.35)) { o.facing = -1; o.lean = Math.sin(lt * 1.2) * 2;
            o.pose = lt > tTh - .2 && lt < tHou ? 'point' : lt >= tHou && lt < tBur ? 'present' : 'stand'; if (lt > tBur) { o.mood = 'shocked'; o.pose = 'shrug'; } if (lt > tCr) { o.mood = 'worried'; o.pose = 'stand'; o.lean = 6; } } } }];
      S.D.front = [(c, lt) => { if (lt < tBur - .45) return; const k = K.seg(lt, tBur - .45, tBur), y = FL + 20 - 900 * (1 - E.inn(k)), sq = lt > tBur ? 1 + .35 * Math.sin(K.seg(lt, tBur, tBur + .3) * Math.PI) : 1; c.save(); c.translate(BX, y); c.scale(sq, 1 / sq); BE.burger(c, 0, 0, 2.4, 1); c.restore(); sparks(c, BX, FL - 20, lt, tBur, 10, '255,150,160', 150); }];
      S.D.over = [BADGE(), (c, lt) => card(c, 'DRAGGED INTO COURT?', lt, { at: tDr, x: 560, y: 120, px: 44, rot: -2, bg: GOLD, until: tWh - .1 }),
        (c, lt) => card(c, 'WHAT IF HE LOSES?', lt, { at: tWh - .1, x: 600, y: 120, px: 50, rot: 2, bg: '#e2342e', color: '#fff', until: 99 }), (c, lt) => flash(c, lt, tCr, .3, '255,255,255', .35), vig];
      S.D.sfx = [[.2, 'footsteps', .3], [tTh - .2, 'whoosh_soft', .3], [tTh, 'chime', .25], [tTh + .2, 'tick', .2], [tHou - .2, 'whoosh_soft', .3], [tHou + .1, 'chime', .2], [tSo, 'tension', .2], [tBur - .45, 'whoosh', .35], [tBur, 'thud', .55], [tBur + .02, 'hit', .35],
        [tDr, 'pop', .2], [tWh - .1, 'pop', .25], [tCr - .1, 'creak', .4], [tCr, 'scrape', .4], [tCr + .05, 'thud', .4], [tEm, 'drum', .3]]; } },

  // 0.3 TITLE: MRBEAST'S BURGER TRIAL slams in; a BEAST BURGER box opens with steam; burger pins pop out (300 restaurants) and turn to ghosts
  { plate: 'title', cam: { z: [1.0, 1.15], x: [1260, 1330], y: [720, 760] }, bed: [['wind_loop', .05], ['hum_loop', .05]], light: {},
    init: S => { const tOp = at(S, 'open'), tBo = at(S, 'box.'), tTw = at(S, 'twenty'), tTh = at(S, 'three'), tRe = at(S, 'restaurants'), tEx = at(S, 'exist.');
      const PINS = []; for (let k = 0; k < 7; k++) PINS.push([560 + k * 64, 800 + (k % 2) * 46, tTh + k * .07]); for (let k = 0; k < 7; k++) PINS.push([1640 + k * 64, 860 + (k % 2) * 46, tTh + .1 + k * .07]);
      S.D.live = [(c, lt) => { for (let k = 0; k < 24; k++) TW.sparkle(c, (k * 331) % 2560, (k * 197) % 1440, lt * .3 + k, .4); dust(c, lt, 30, '255,230,190', 0, 2560, 0, 1440); TW.glow(c, 1280, 900, 520, '255,200,120', .3 + .06 * Math.sin(lt * 2));
          const ghost = K.seg(lt, tEx - .2, tEx + .4); PINS.forEach(([x, y, t0], i) => { if (lt < t0) return; c.save(); c.globalAlpha = 1 - .7 * ghost * (.7 + .3 * Math.sin(lt * 20 + i)); BE.mapPin(c, x, y, 1.15, K.seg(lt, t0, t0 + .45)); c.restore(); });
          BE.burgerBox(c, 1280, 1080, 4.2, E.out(K.seg(lt, tOp - .1, tBo + .3)), 0); }];
      S.D.over = [(c, lt) => { const a = E.back(K.seg(lt, .05, .45)); if (a <= 0) return; c.save(); c.translate(960, 250); c.scale(a, a); c.rotate(-.02);
          for (const [s, y, col] of [["MRBEAST'S", -80, GOLD], ['BURGER TRIAL', 70, '#fff']]) { txt(c, s, 8, y + 8, 140, 'rgba(0,0,0,.6)', 'center', 'Anton'); txt(c, s, 0, y, 140, col, 'center', 'Anton'); } c.restore(); },
        (c, lt) => dateTag(c, 'IT STARTS IN 2020', 960, 455, lt, tTw, 38, tTh), (c, lt) => tag(c, 960, 455, '300 RESTAURANTS?', lt, tTh + .2, 'red', 1.6),
        (c, lt) => BE.nameTile(c, lt, 'JIMMY DONALDSON (MRBEAST)', .5)];
      S.D.sfx = [[.05, 'whoosh', .4], [.25, 'hit', .5], [.27, 'drum', .3], [tOp, 'creak', .3], [tOp + .2, 'pop', .25], [tBo, 'swell', .2], [tTw, 'pop', .2], ...PINS.filter((p, i) => i % 3 === 0).map(p => [p[2], 'pop', .2]), [tEx - .2, 'whoosh_soft', .3]]; } },
];
