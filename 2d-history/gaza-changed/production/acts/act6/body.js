// GZ act 6 - The Other Front. Ends with endTitle(5).
// Plates: newsroom, desk_night, courtroom (LJ, flags/seal painted over), map_table, ruins_dusk, ruins_wide, map_table, beach_night.
const PLJ = '../../../../logan-janko/production/plates/';
const PLT = {};
const GZP = ['newsroom', 'ruins_dusk', 'ruins_wide', 'beach_night', 'map_table', 'desk_night'];
for (const n of ['courtroom']) K.load(n, PLJ + n + '.jpg');
for (const n of GZP) K.load(n, PL + n + '.jpg');
const pl = n => GZP.includes(n) ? n : (PLT[n] || n);
const G = window.GZ || {};
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a', YEL = '#f4d23a';
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const card = (c, t, lt, o = {}) => K.card(c, t, lt, Object.assign({}, o, { px: Math.min(48, o.px ?? 42), until: o.until ?? (o.at ?? 0) + 3.6 }));
const dust = (c, lt, n, col, x0, w, y0, h) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * 14 * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.12 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
const silFig = (c, f, lt, u, S, b = .1) => { c.save(); c.filter = `brightness(${b})`; A.figure(c, f, lt, u, S); c.restore(); };
const seat = (c, x, FL, s, f = 1, col = '#3a3a48') => TW.chair(c, x, FL, FL - 63 * s, f, col);
const L = (o, add) => { const r = JSON.parse(JSON.stringify(o)); Object.assign(r.look, add); return r; };
// ---- cast with fallbacks (GZ kit in parallel) ----
const FATHER = () => G.FATHER ? G.FATHER() : L(WN.VIEWER(0), { top: 'jacket', topCol: '#4a4038', inner: '#8a8070', hairCol: '#1a1410', skin: '#c89468', seed: 6101 });
const BOY = () => G.BOY ? G.BOY() : L(PR.KID(0), { top: 'tee', topCol: '#6a7a5a', inner: '#6a7a5a', tie: null, collarCol: null, skin: '#c89468', hairCol: '#1a1410', seed: 6102 });
const WOMAN = k => G.WOMAN ? G.WOMAN(k) : WN.VIEWER(1 + 4 * k);
const JOURNO = k => G.JOURNO ? G.JOURNO(k) : L(WN.VIEWER(5), { top: 'jacket', topCol: '#3a4a5a', seed: 6110 + k });
// ---- props / tags with local fallbacks ----
const srcL = (c, x, y, s, text, t, kind) => { if (t <= 0) return; const col = { israel: '#2f5ab0', un: '#3a8ac8', report: '#d08a1a', disputed: '#c8302a', neutral: '#5a5a62' }[kind || 'neutral']; const a = E.back(K.clamp(t)); c.save(); c.translate(x, y); c.scale(s * a, s * a); c.font = '28px Anton'; const w = c.measureText(text).width + 70; c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -w / 2 + 5, -22, w, 50, 25); c.fill(); c.fillStyle = '#16161c'; c.strokeStyle = col; c.lineWidth = 4; rr(c, -w / 2, -25, w, 50, 25); c.fill(); c.stroke(); c.fillStyle = col; c.beginPath(); c.arc(-w / 2 + 26, 0, 9, 0, 7); c.fill(); txt(c, text, 12, 1, 28, '#fff', 'center', 'Anton'); c.restore(); };
const src = (c, x, y, s, text, t, kind) => G.src ? G.src(c, x, y, s, text, t, kind) : srcL(c, x, y, s, text, t, kind);
const datetag = (c, x, y, s, text, t) => { if (G.datetag) return G.datetag(c, x, y, s, text, t); if (t <= 0) return; const a = E.back(K.clamp(t)); c.save(); c.translate(x, y); c.scale(s * a, s * a); c.rotate(-.03); c.font = '40px Anton'; const w = c.measureText(text).width + 40; c.fillStyle = '#f4ead2'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -32, w, 64, 6); c.fill(); c.stroke(); txt(c, text, 0, 0, 40, '#8a2a1a', 'center', 'Anton'); c.restore(); };
const yBlock = (c, x, y, s) => { if (G.yellowBlock) return G.yellowBlock(c, x, y, s); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(4, 0, 64, 9, 0, 0, 7); c.fill(); c.fillStyle = '#e8c230'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-55, 0); c.lineTo(-45, -62); c.lineTo(45, -62); c.lineTo(55, 0); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#c8a020'; c.fillRect(-50, -18, 100, 6); c.fillStyle = 'rgba(80,60,30,.35)'; c.fillRect(-30, -50, 12, 8); c.fillRect(18, -34, 16, 6); c.restore(); };
const vest = (c, x, y, s, lt) => { if (G.vest) return G.vest(c, x, y, s); c.save(); c.translate(x, y); c.rotate(Math.sin(lt * 1.3) * .04); c.scale(s, s); c.strokeStyle = '#888'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, -12); c.lineTo(0, 6); c.stroke(); c.fillStyle = '#3a5a8a'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-40, 10); c.lineTo(-14, 6); c.lineTo(0, 30); c.lineTo(14, 6); c.lineTo(40, 10); c.lineTo(46, 140); c.lineTo(-46, 140); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#fff'; rr(c, -34, 60, 68, 30, 4); c.fill(); txt(c, 'PRESS', 0, 76, 22, '#1a2a4a', 'center', 'Anton'); c.restore(); };
const dozer = (c, x, y, s, lt) => { if (G.dozer) return G.dozer(c, x, y, s); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#2a2a2a'; rr(c, -60, -24, 120, 24, 10); c.fill(); c.fillStyle = '#c8a030'; c.fillRect(-46, -60, 70, 36); c.fillRect(-30, -84, 34, 26); c.fillStyle = '#9ac'; c.fillRect(-24, -80, 22, 16); const b = Math.sin(lt * 2) * 4; c.fillStyle = '#3a3a3a'; c.fillRect(30, -40 + b, 8, 30); c.fillRect(38, -46 + b, 26, 46); c.restore(); };
// Gaza outline in a box (north up, sea west/left, Egypt south-west): u along strip 0 north .. 1 south, v 0 coast .. 1 east border
const CO = [[.58, 0], [.43, .24], [.28, .48], [.14, .72], [.02, .93]], EA = [[.9, .05], [.84, .28], [.7, .52], [.55, .76], [.44, .99]];
const lerp2 = (P, u) => { const f = K.clamp(u) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(f)), r = f - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * r, P[i][1] + (P[i + 1][1] - P[i][1]) * r]; };
const gp = (u, v) => { const a = lerp2(CO, u), b = lerp2(EA, u); return [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v]; };
const band = (c, x, y, w, v0, v1, u0 = 0, u1 = 1) => { const h = w * 1.3; c.beginPath(); for (let k = 0; k <= 20; k++) { const p = gp(u0 + (u1 - u0) * k / 20, v0); k ? c.lineTo(x + p[0] * w, y + p[1] * h) : c.moveTo(x + p[0] * w, y + p[1] * h); } for (let k = 20; k >= 0; k--) { const p = gp(u0 + (u1 - u0) * k / 20, v1); c.lineTo(x + p[0] * w, y + p[1] * h); } c.closePath(); };
// gaza map (local): o {east 0..1 grey east half, yellow 0..1, coastOnly 0..1, tents lt, lw}
const gazaL = (c, x, y, w, o = {}, lt = 0) => { const h = w * 1.3, lw = o.lw || 4; c.save();
  c.fillStyle = '#e8dcc0'; band(c, x, y, w, 0, 1); c.fill();
  if (o.east > 0) { const v0 = 1 - .5 * E.io(K.clamp(o.east)); c.fillStyle = 'rgba(90,90,96,.85)'; band(c, x, y, w, v0, 1); c.fill(); }
  if (o.coastOnly > 0) { c.fillStyle = `rgba(80,80,86,${.85 * K.clamp(o.coastOnly)})`; band(c, x, y, w, .18, 1); c.fill(); }
  if (o.yellow > 0) { c.strokeStyle = YEL; c.lineWidth = lw * 1.6; c.setLineDash([lw * 2.5, lw * 1.5]); c.beginPath(); const n = Math.ceil(20 * K.clamp(o.yellow)); for (let k = 0; k <= n; k++) { const p = gp(k / 20, .5); k ? c.lineTo(x + p[0] * w, y + p[1] * h) : c.moveTo(x + p[0] * w, y + p[1] * h); } c.stroke(); c.setLineDash([]); }
  if (o.tents != null) for (let k = 0; k < 140; k++) { const u = .08 + .88 * ((k * 37) % 140) / 140, v = .03 + .12 * ((k * 53) % 17) / 17, p = gp(u, v), a = K.clamp(o.tentA ?? 1) * (.5 + .5 * Math.sin(lt * 3 + k * 1.7)); c.fillStyle = `rgba(255,214,120,${a})`; c.fillRect(x + p[0] * w - lw * .4, y + p[1] * h - lw * .4, lw * .8, lw * .8); }
  c.strokeStyle = INK; c.lineWidth = lw; band(c, x, y, w, 0, 1); c.stroke(); c.restore(); };
const gaza = (c, x, y, w, o, lt) => gazaL(c, x, y, w, o, lt);
// THE MAP device (local fallback). st {pct, east, coastOnly, text, flash}; o {alpha, big}
const mapL = (c, lt, st, o = {}) => { const al = o.alpha ?? 1; if (al <= 0) return; const big = E.io(K.clamp(o.big || 0)), W = 300, s = 1 + 1.6 * big, x = 1560 + (960 - W * s / 2 - 1560) * big, y = 30 + (120 - 30) * big;
  c.save(); c.globalAlpha = al; c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(14,16,22,.82)'; c.strokeStyle = '#d8d0b8'; c.lineWidth = 3; rr(c, 0, 0, W, 300, 12); c.fill(); c.stroke();
  c.fillStyle = 'rgba(70,120,170,.5)'; c.fillRect(8, 8, 60, 244); txt(c, 'SEA', 38, 140, 14, '#bcd', 'center', 'Anton');
  gaza(c, 40, 14, 180, { east: st.east, yellow: st.yellow, coastOnly: st.coastOnly, tents: st.tents ? 1 : null, tentA: st.tents, lw: 2.5 }, lt);
  txt(c, 'ISRAEL', 250, 70, 15, '#ccc', 'center', 'Anton'); txt(c, 'EGYPT', 70, 238, 15, '#ccc', 'center', 'Anton');
  const fl = st.flash != null && lt > st.flash && lt < st.flash + 1 ? .5 + .5 * Math.sin((lt - st.flash) * 18) : 0; c.fillStyle = fl ? `rgba(255,210,60,${.3 + .4 * fl})` : 'rgba(0,0,0,0)'; c.fillRect(6, 252, W - 12, 42);
  txt(c, st.text || `WHERE PEOPLE CAN LIVE: ${st.pct}%`, W / 2, 274, st.text && st.text.length > 22 ? 17 : 20, '#fff', 'center', 'Anton'); c.restore(); };
const mapDev = (c, lt, st, o = {}) => G.mapDevice ? G.mapDevice(c, lt, Object.assign({ grey: [st.coastOnly > 0 ? ['all_but_coast', st.coastOnly] : st.east > 0 ? ['east', st.east] : null].filter(Boolean) }, st), o) : mapL(c, lt, st, o);
const M30 = { text: 'PUSHED SOUTH' }, MHALF = { east: 1, yellow: 1, text: 'ISRAEL HOLDS ~HALF' };
// TV screen
const tv = (c, x, y, w, h, lt, off, k) => { c.fillStyle = '#0c0c10'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, x - 8, y - 8, w + 16, h + 16, 6); c.fill(); c.stroke();
  if (lt < off) { const g = c.createLinearGradient(x, y, x, y + h); g.addColorStop(0, ['#3a5a7a', '#5a4a3a', '#3a6a5a', '#6a5a7a'][k % 4]); g.addColorStop(1, '#1a1a22'); c.fillStyle = g; c.fillRect(x, y, w, h); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(x + 10, y + h - 30, w * .6, 12); c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.arc(x + w / 2, y + h * .45, h * .18, 0, 7); c.fill(); }
  else { const fl = lt < off + .4 ? Math.random() : 1; c.fillStyle = fl > .5 ? '#1a0808' : '#888'; c.fillRect(x, y, w, h); for (let k2 = 0; k2 < 6; k2++) { c.fillStyle = `rgba(255,255,255,${.04 + .03 * Math.sin(lt * 9 + k2)})`; c.fillRect(x, y + ((lt * 60 + k2 * 40) % h), w, 3); } txt(c, 'NO ACCESS', x + w / 2, y + h / 2, h * .22, '#e2342e', 'center', 'Anton'); } };
const sil = (c, x, y, s, k = 0) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#0e0e14'; c.beginPath(); c.arc(0, -150, 22, 0, 7); c.fill(); rr(c, -30, -126, 60, 80, 18); c.fill(); c.fillRect(-26, -50, 22, 50); c.fillRect(4, -50, 22, 50); c.restore(); };

endTitle(5);

window.SHOTS = [
  // 6.00 newsroom: TV wall flips to NO ACCESS one by one; press vest on a hook over an empty chair; a reporter walks in and stops; PRESS FREEDOM GROUPS
  { plate: pl('newsroom'), cam: { z: [1.25, 1.42], x: [1220, 1320], y: [800, 820] }, bed: [['office_loop', .05], ['hum_loop', .06]], light: { dir: -1, key: 'rgba(180,200,255,.1)' },
    init: S => { const tAn = at(S, 'another'), tFo = at(S, 'Foreign'), tAl = at(S, 'allowed'), tHu = at(S, 'Hundreds'), tKi = at(S, 'killed'), tAc = at(S, 'according'), FL = 1250;
      const offs = Array.from({ length: 12 }, (_, k) => k === 5 ? 999 : tFo + ((k * 7) % 12) * .32);
      S.D.figs = [{ x: 0, y: FL, s: 2.05, ...JOURNO(0), pose: 'stand', facing: 1, mood: 'worried', walk: { x0: 380, x1: 1640, t0: tAn, dur: 4.2 }, anim: (o, lt) => { if (lt > tAn + 4.2) { o.facing = 1; o.lean = Math.sin(lt) * 2; if (lt > tKi) o.mood = 'sad'; } } }];
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(10,14,30,.45)'; c.fillRect(0, 0, 2560, 1440); c.fillStyle = '#16181e'; c.fillRect(560, 200, 1440, 760);
          for (let k = 0; k < 12; k++) tv(c, 600 + (k % 4) * 350, 240 + Math.floor(k / 4) * 240, 310, 200, lt, offs[k], k);
          for (let k = 0; k < 12; k++) if (lt > offs[k] && lt < offs[k] + .3) TW.glow(c, 755 + (k % 4) * 350, 340 + Math.floor(k / 4) * 240, 260, '255,80,60', .3);
          TW.glow(c, 1280, 600, 900, '200,60,50', .08 + .06 * K.seg(lt, tFo, tHu));
          c.fillStyle = '#2a2a30'; c.fillRect(2040, 640, 16, 16); vest(c, 2048, 650, 1.6, lt); seat(c, 2048, FL, 2.0, -1, '#3a3a48'); dust(c, lt, 26, '220,230,255', 200, 2200, 150, 1000); }];
      S.D.over = [(c, lt) => card(c, 'THE OTHER FRONT', lt, { at: .2, x: 960, y: 110, px: 48, bg: GOLD, until: tFo }),
        (c, lt) => card(c, 'FOREIGN PRESS: NO ENTRY ALONE', lt, { at: tAl, x: 600, y: 110, px: 36, rot: -2, until: tHu + .2 }),
        (c, lt) => { const a = K.seg(lt, tHu, tHu + .4); if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(12,12,18,.85)'; rr(c, 360, 70, 560, 120, 12); c.fill(); txt(c, 'HUNDREDS', 640, 112, 54, '#fff', 'center', 'Anton'); txt(c, 'OF PALESTINIAN JOURNALISTS KILLED', 640, 162, 26, '#e8c0a0', 'center', 'Anton'); c.restore(); src(c, 640, 232, 1, 'PRESS FREEDOM GROUPS', K.seg(lt, tAc, tAc + .4), 'report'); },
        (c, lt) => mapDev(c, lt, M30, { alpha: .9 })];
      S.D.sfx = [[.2, 'pop', .2], [tAn, 'footsteps', .3], ...offs.filter(o => o < 99).map(o => [o, 'tick', .18]), [tFo + .3, 'hum_loop', .05], [tAl, 'paper', .2], [tHu, 'thud', .25], [tKi, 'heartbeat', .2], [tAc, 'pop', .25]]; } },

  // 6.01 the feed: a young man scrolls; SPONSORED badges; grid of identical fake profiles; arrows to US CONGRESS name plates; NYT REPORT
  { plate: 'desk_night', cam: { z: [1.2, 1.36], x: [1180, 1280], y: [760, 780] }, bed: [['hum_loop', .06], ['night_loop', .04]], light: { dir: -1, key: 'rgba(255,220,160,.08)' },
    init: S => { const tOn = at(S, 'Online'), tPa = at(S, 'paid'), tCa = at(S, 'campaigns.'), tNe = at(S, 'New'), tDi = at(S, 'Diaspora'), tFa = at(S, 'fake'), tTa = at(S, 'targeted'), tLa = at(S, 'lawmakers.');
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(10,8,24,.25)'; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 520, 560, 300, '255,220,150', .22 + .03 * Math.sin(lt * 6));
          const sc = G.phone ? 0 : 1; c.save(); c.translate(1150, 1080); c.rotate(-.12); c.restore(); TW.glow(c, 1150, 1080, 260, '150,210,255', .25 + .05 * Math.sin(lt * 3));
          for (let k = 0; k < 3; k++) { c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 3; c.beginPath(); c.moveTo(2200 + k * 14, 860 - ((lt * 30 + k * 20) % 60)); c.lineTo(2204 + k * 14, 830 - ((lt * 30 + k * 20) % 60)); c.stroke(); } dust(c, lt, 24, '220,200,255', 200, 2200, 150, 1000); }];
      S.D.over = [(c, lt) => { // phone feed panel
          const a = K.seg(lt, tOn - .3, tOn + .2), fx = 760, fy = 60; if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = '#101016'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, fx, fy, 420, 700, 36); c.fill(); c.stroke(); c.beginPath(); c.rect(fx + 18, fy + 40, 384, 620); c.clip(); c.fillStyle = '#f4f4f6'; c.fillRect(fx + 18, fy + 40, 384, 620);
          const sc = (lt * 70) % 180; for (let k = -1; k < 5; k++) { const y = fy + 50 + k * 180 - sc + 180; c.fillStyle = '#fff'; c.strokeStyle = '#ccc'; c.lineWidth = 2; rr(c, fx + 30, y, 360, 160, 10); c.fill(); c.stroke(); c.fillStyle = '#9aa'; c.beginPath(); c.arc(fx + 60, y + 30, 16, 0, 7); c.fill(); c.fillStyle = '#ddd'; c.fillRect(fx + 86, y + 22, 140, 12); c.fillStyle = '#c8ccd4'; c.fillRect(fx + 40, y + 60, 340, 80);
            const kk = (k + Math.floor(lt * 70 / 180)) % 3; if (lt > tPa && kk !== 1) { c.fillStyle = GOLD; rr(c, fx + 250, y + 14, 126, 30, 8); c.fill(); txt(c, 'SPONSORED', fx + 313, y + 30, 18, INK, 'center', 'Anton'); } } c.restore(); },
        (c, lt) => card(c, 'PAID ADS & CAMPAIGNS', lt, { at: tPa, x: 1400, y: 120, px: 38, rot: 2, until: tNe }),
        (c, lt) => src(c, 1500, 110, 1.1, 'NYT REPORT', K.seg(lt, tNe, tNe + .4), 'neutral'),
        (c, lt) => card(c, "ISRAEL'S DIASPORA MINISTRY FUNDED IT", lt, { at: tDi, x: 1500, y: 190, px: 28, until: 99 }),
        (c, lt) => { // fake profile grid + arrows to name plates
          if (lt < tFa - .2) return; for (let k = 0; k < 12; k++) { const t0 = tFa - .2 + k * .12, a = E.back(K.seg(lt, t0, t0 + .3)); if (a <= 0) continue; const x = 1260 + (k % 4) * 140, y = 290 + Math.floor(k / 4) * 130; c.save(); c.translate(x, y); c.scale(a, a); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 3; rr(c, -58, -52, 116, 104, 10); c.fill(); c.stroke(); c.fillStyle = '#b8c0cc'; c.beginPath(); c.arc(0, -16, 20, 0, 7); c.fill(); c.beginPath(); c.ellipse(0, 18, 30, 16, 0, Math.PI, 0); c.fill(); txt(c, ['@user8812', '@user8813', '@user8814', '@user8815'][k % 4], 0, 36, 16, '#444', 'center', 'Anton'); c.restore(); }
          txt(c, 'FAKE ACCOUNTS', 1470, 690, 34, '#e2342e', 'center', 'Anton');
          if (lt > tTa - .2) { for (let k = 0; k < 4; k++) { const u = E.out(K.seg(lt, tTa - .2 + k * .15, tTa + .4 + k * .15)), x0 = 1260 + k * 140, y0 = 560, x1 = 300 + k * 150, y1 = 700; c.strokeStyle = '#e2342e'; c.lineWidth = 5; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2, 520, x0 + (x1 - x0) * u, y0 + (y1 - y0) * u); c.stroke(); }
            const b = E.back(K.seg(lt, tLa - .3, tLa + .1)); if (b > 0) { c.save(); c.globalAlpha = Math.min(1, b); for (let k = 0; k < 4; k++) { c.fillStyle = '#3a2a1a'; c.strokeStyle = INK; c.lineWidth = 3; rr(c, 230 + k * 150, 700, 140, 50, 6); c.fill(); c.stroke(); txt(c, 'US CONGRESS', 300 + k * 150, 726, 18, GOLD, 'center', 'Anton'); } c.restore(); } } },
        (c, lt) => mapDev(c, lt, M30, { alpha: lt > tDi - .5 ? 0 : .9 })];
      S.D.sfx = [[tOn - .3, 'whoosh_soft', .25], [tOn, 'tick', .15], [tPa, 'pop', .25], [tPa + .6, 'pop', .2], [tNe, 'pop', .25], [tDi, 'paper', .25], [tFa - .2, 'pop', .2], [tFa + .4, 'pop', .2], [tFa + 1, 'pop', .2], [tTa, 'whoosh', .3], [tTa + .3, 'arrow', .25], [tLa, 'thud', .25]]; } },

  // 6.02 ICC: three warrant cards stamp; then a sanctions document stamps SANCTIONED over KARIM KHAN
  { plate: 'courtroom', cam: { z: [1.2, 1.38], x: [1220, 1320], y: [760, 740] }, bed: [['hum_loop', .06]], light: { dir: 1, key: 'rgba(255,220,180,.08)' },
    init: S => { const tCo = at(S, 'courts'), tIn = at(S, 'International'), tAr = at(S, 'arrest'), tBe = at(S, 'Benjamin'), tFo = at(S, 'former'), tHa = at(S, 'Hamas'), tAm = at(S, 'America'), tSa = at(S, 'sanctioning'), tKa = at(S, 'Karim'), cut = tAm - .2, FL = 1300;
      S.D.live = [(c, lt) => { // paint over plate flags/seal (no flags rule)
          c.fillStyle = '#7a4a2a'; c.fillRect(880, 260, 300, 460); c.fillRect(1480, 260, 300, 460); c.fillStyle = '#e8e2d4'; c.fillRect(1180, 120, 200, 180); txt(c, 'ICC', 1280, 220, 70, '#5a4a3a', 'center', 'Anton');
          c.fillStyle = 'rgba(20,12,8,.25)'; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1280, 560, 700, '255,220,170', .2); sil(c, 1280, 720, 1.4); dust(c, lt, 30, '255,230,200', 200, 2200, 150, 1100); }];
      const W = [['WARRANT', 'BENJAMIN NETANYAHU', tBe], ['WARRANT', 'YOAV GALLANT · EX-DEFENCE MIN.', tFo], ['WARRANTS', 'HAMAS LEADERS', tHa]];
      S.D.over = [(c, lt) => card(c, 'THE ICC', lt, { at: tCo, x: 960, y: 100, px: 46, bg: GOLD, until: tAr }),
        (c, lt) => src(c, 960, 100, 1, 'INTERNATIONAL CRIMINAL COURT', K.seg(lt, tAr, tAr + .4) * (1 - K.seg(lt, cut - .3, cut)), 'un'),
        (c, lt) => { if (lt > cut) return; W.forEach(([h, n, t0], k) => { const a = E.back(K.seg(lt, t0 - .5, t0 - .1)); if (a <= 0) return; const x = 420 + k * 540, y = 470; c.save(); c.translate(x, y); c.scale(a, a); c.rotate((k - 1) * .03); c.fillStyle = '#fbf8ef'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -230, -170, 460, 340, 8); c.fill(); c.stroke(); txt(c, h, 0, -115, 44, INK, 'center', 'Anton'); txt(c, 'OF ARREST', 0, -70, 26, '#555', 'center', 'Anton'); c.font = '30px Anton'; const sc = Math.min(1, 400 / c.measureText(n).width); c.save(); c.scale(sc, 1); txt(c, n, 0, -10, 30, '#8a2a1a', 'center', 'Anton'); c.restore(); for (let j = 0; j < 3; j++) { c.fillStyle = '#ddd'; c.fillRect(-180, 40 + j * 26, 360 - j * 60, 10); } c.restore(); JD.stamp(c, x, y + 100, .5, 'ISSUED', K.seg(lt, t0 + .2, t0 + .6)); }); },
        (c, lt) => { if (lt < cut) return; const a = E.out(K.seg(lt, cut, cut + .5)); c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(10,8,8,.55)'; c.fillRect(0, 0, 1920, 1080); c.translate(960, 470); c.rotate(-.02); c.fillStyle = '#fbf8ef'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, -360, -330, 720, 640, 8); c.fill(); c.stroke(); txt(c, 'UNITED STATES', 0, -270, 34, '#555', 'center', 'Anton'); txt(c, 'SANCTIONS ORDER', 0, -215, 56, INK, 'center', 'Anton'); for (let j = 0; j < 4; j++) { c.fillStyle = '#ddd'; c.fillRect(-280, -150 + j * 30, 560 - j * 70, 12); }
          const nb = E.back(K.seg(lt, tKa - .3, tKa + .1)); c.save(); c.translate(0, 80); c.scale(nb, nb); c.fillStyle = '#23232b'; rr(c, -230, -50, 460, 100, 10); c.fill(); txt(c, 'KARIM KHAN', 0, -10, 48, '#fff', 'center', 'Anton'); txt(c, 'ICC CHIEF PROSECUTOR', 0, 32, 22, '#bbb', 'center', 'Anton'); c.restore(); c.restore(); JD.stamp(c, 960, 560, .9, 'SANCTIONED', K.seg(lt, tKa + .3, tKa + .8)); }];
      S.D.sfx = [[tCo, 'pop', .2], [tAr, 'paper', .3], ...W.flatMap(([, , t0]) => [[t0 - .5, 'paper', .25], [t0 + .25, 'stamp', .45], [t0 + .3, 'thud', .25]]), [cut, 'whoosh', .35], [cut + .2, 'paper', .3], [tKa - .3, 'pop', .25], [tKa + .35, 'stamp', .5], [tKa + .4, 'thud', .35]]; } },

  // 6.03 Oct 2025: split reunions (silhouettes); then the map table: yellow blocks drop along a line, east half ISRAELI CONTROL ~50%; THE MAP updates
  { plate: pl('map_table'), cam: { z: [1.15, 1.32], x: [1240, 1320], y: [760, 740] }, bed: [['wind_loop', .05], ['hum_loop', .05]], light: { dir: -1, key: 'rgba(255,220,160,.1)' },
    init: S => { const tCe = at(S, 'ceasefire'), tOc = at(S, 'October'), tHo = at(S, 'Hostages'), tPr = at(S, 'prisoners'), tBu = at(S, 'But'), tYe = at(S, 'yellow'), tHa = at(S, 'half'), cut = tBu - .2;
      const hugA = (o, lt) => { o.arms = () => ({ shR: 75, elR: -40, shL: 75, elL: -40 }); o.lean = 6 + 2 * Math.sin(lt * 2); };
      const HUG = [{ x: 330, y: 1150, s: 1.9, ...G.WOMAN(0), pose: 'stand', facing: 1, mood: 'sad', anim: hugA }, { x: 470, y: 1150, s: 1.9, ...G.MAN(1), pose: 'stand', facing: -1, mood: 'sad', anim: hugA },
        { x: 820, y: 1150, s: 1.6, ...G.GIRL(), pose: 'stand', facing: 1, mood: 'neutral', anim: hugA }, { x: 930, y: 1150, s: 1.9, ...G.WOMAN(3), pose: 'stand', facing: -1, mood: 'sad', anim: hugA }];
      const HUG2 = [{ x: 1420, y: 1200, s: 1.8, ...G.MOTHER(), pose: 'stand', facing: 1, mood: 'sad', anim: hugA }, { x: 1550, y: 1200, s: 1.8, ...G.MAN(4), pose: 'stand', facing: -1, mood: 'sad', anim: hugA },
        { x: 1780, y: 1200, s: 1.8, ...G.MAN(2), pose: 'stand', facing: 1, mood: 'neutral', anim: (o, lt) => { o.pose = Math.sin(lt * 2) > 0 ? 'cheer' : 'stand'; } }, { x: 1960, y: 1200, s: 1.8, ...G.GRANDMA(), pose: 'stand', facing: -1, mood: 'sad', anim: hugA }];
      const MW = 330, MX0 = 1280 - MW / 2, MY0 = 210;
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(30,22,14,.3)'; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1280, 720, 900, '255,210,140', .22 + .03 * Math.sin(lt * 5));
          const ye = K.seg(lt, tYe - .5, tYe + 1.5), ea = K.seg(lt, tHa - .6, tHa + .6);
          if (G.gaza) G.gaza(c, MX0, MY0, MW, { zones: ea > 0 ? [['east', ea]] : [], yellow: ye, labels: true, cities: true, sea: true, paper: 'parchment' }); else gaza(c, 900, 360, 700, { yellow: ye, east: ea, lw: 6 }, lt);
          for (let k = 0; k < 7; k++) { const t0 = tYe - .5 + k * .25, d = E.out(K.seg(lt, t0, t0 + .3)); if (d <= 0) continue; yBlock(c, 1640 + (k % 4) * 110, 1050 + Math.floor(k / 4) * 130 - 50 * (1 - d), .55); }
          dust(c, lt, 26, '255,230,190', 300, 2000, 300, 900); }];
      S.D.front = [(c, lt) => { if (lt > cut) return; const g = c.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, '#f0b070'); g.addColorStop(.7, '#e89060'); g.addColorStop(1, '#6a4a3a'); c.fillStyle = g; c.fillRect(0, 0, 2560, 1440); c.fillStyle = '#3a2a24'; c.fillRect(0, 1150, 2560, 290); c.fillStyle = '#f4f0e8'; c.fillRect(1270, 0, 20, 1440);
          // left: airfield, plane shape, hugging silhouettes
          c.fillStyle = '#2a2024'; c.beginPath(); c.ellipse(500, 900, 360, 50, 0, 0, 7); c.fill(); c.fillRect(420, 760, 60, 140); c.beginPath(); c.moveTo(380, 900); c.lineTo(700, 840); c.lineTo(700, 870); c.closePath(); c.fill();
          HUG.forEach(f => { c.save(); A.figure(c, f, lt, 0, S); c.restore(); });
          // right: bus + crowd
          const bx = 1500 + 300 * E.out(K.seg(lt, tPr - 1.5, tPr + .5)); c.fillStyle = '#d8d0c0'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, bx, 860, 640, 230, 18); c.fill(); c.stroke(); for (let k = 0; k < 6; k++) { c.fillStyle = '#3a4a5a'; c.fillRect(bx + 30 + k * 100, 890, 80, 70); } for (const wx of [bx + 120, bx + 520]) { c.save(); c.translate(wx, 1100); c.rotate(lt * 4); c.fillStyle = '#1a1a1a'; c.beginPath(); c.arc(0, 0, 44, 0, 7); c.fill(); c.fillStyle = '#888'; c.fillRect(-30, -4, 60, 8); c.restore(); }
          HUG2.forEach(f => { c.save(); A.figure(c, f, lt, 0, S); c.restore(); }); }];
      S.D.over = [(c, lt) => datetag(c, 960, 110, 1, 'OCTOBER 2025 · CEASEFIRE', K.seg(lt, tCe, tCe + .4) * (1 - K.seg(lt, cut - .3, cut))),
        (c, lt) => card(c, 'HOSTAGES HOME', lt, { at: tHo, x: 480, y: 220, px: 40, until: cut }), (c, lt) => card(c, 'PRISONERS FREED', lt, { at: tPr - .3, x: 1440, y: 220, px: 40, until: cut }),
        (c, lt) => card(c, 'THE YELLOW LINE', lt, { at: tYe, x: 420, y: 120, px: 46, bg: YEL, until: 99 }),
        (c, lt) => card(c, 'ISRAELI CONTROL ~50%', lt, { at: tHa, x: 420, y: 230, px: 38, rot: -2, bg: '#5a5a62', color: '#fff', until: 99 }),
        (c, lt) => mapDev(c, lt, lt > tYe ? { east: K.seg(lt, tHa - .4, tHa + .6), yellow: K.seg(lt, tYe, tYe + 1), text: 'ISRAEL HOLDS ~HALF', flash: K.seg(lt, tHa, tHa + .3) * (1 - K.seg(lt, tHa + .8, tHa + 1.4)) } : M30, { alpha: lt > cut ? 1 : 0 })];
      S.D.sfx = [[tCe, 'swell', .2], [tOc, 'pop', .2], [tHo, 'crowd_cheer', .15], [tPr - 1.5, 'crowd_loop', .1], [tPr, 'pop', .2], [cut, 'whoosh', .35], ...Array.from({ length: 9 }, (_, k) => [tYe - .2 + k * .2, 'thud', .22]), [tHa, 'chime', .25]]; } },

  // 6.04 dusk: yellow blocks across a ruined road; a boy walks up, stops, steps back; counters with GAZA HEALTH MINISTRY tag
  { plate: pl('ruins_dusk'), cam: { z: [1.3, 1.46], x: [1200, 1300], y: [880, 900] }, bed: [['wind_loop', .08]], light: { dir: 1, key: 'rgba(255,150,90,.14)' },
    init: S => { const tPe = at(S, 'People'), tNe = at(S, 'near'), tSh = at(S, 'shot.'), tGa = at(S, "Gaza's"), tSe = at(S, 'seventy-four'), tSv = at(S, 'seventeen'), tTh = at(S, 'Thousands'), FL = 1260, BX = 1300;
      S.D.figs = [{ x: 0, y: FL, s: 1.7, ...BOY(), pose: 'stand', facing: 1, mood: 'neutral', anim: (o, lt) => { const w1 = K.seg(lt, tPe - .4, tNe + .4), back = K.seg(lt, tSh, tSh + 1.2); o.x = 500 + (BX - 500) * w1 - 260 * back; o.pose = (w1 > 0 && w1 < 1) || (back > 0 && back < 1) ? 'walk' : 'stand'; o.t = lt * (back > 0 && back < 1 ? -1 : 1); o.facing = 1; o.mood = lt > tNe + .2 ? 'worried' : 'neutral'; } }];
      S.D.live = [(c, lt) => { const g = c.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, 'rgba(255,120,70,.1)'); g.addColorStop(1, 'rgba(30,10,30,.25)'); c.fillStyle = g; c.fillRect(0, 0, 2560, 1440);
          for (let k = 0; k < 8; k++) yBlock(c, 1520 + k * 160, FL + 10, 1.1); for (let k = 0; k < 5; k++) { c.fillStyle = 'rgba(90,80,80,.2)'; c.beginPath(); c.arc(((lt * 30 + k * 500) % 2800) - 100, 600 - k * 40, 120, 0, 7); c.fill(); } dust(c, lt, 30, '255,200,160', 0, 2560, 200, 1100); }];
      S.D.over = [(c, lt) => card(c, 'THE LINE', lt, { at: tPe, x: 520, y: 110, px: 46, bg: YEL, until: tGa }),
        (c, lt) => card(c, 'DANGER: SHOOTINGS NEAR THE LINE', lt, { at: tSh - .3, x: 600, y: 200, px: 32, rot: -2, bg: '#c8302a', color: '#fff', until: tGa }),
        (c, lt) => { const a = K.seg(lt, tGa, tGa + .4); if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(12,12,18,.85)'; rr(c, 300, 70, 620, 290, 14); c.fill(); txt(c, 'KILLED SINCE THE WAR BEGAN', 610, 110, 26, '#ccc', 'center', 'Anton'); JD.counter(c, 610, 170, 64, Math.round(74800 * E.out(K.seg(lt, tSe - .4, tSe + 1.4))), ''); txt(c, '+', 790, 170, 50, '#fff', 'center', 'Anton');
          const b = K.seg(lt, tSv - .3, tSv + .2); c.globalAlpha = a * b; txt(c, Math.round(1745 * E.out(K.seg(lt, tSv - .3, tSv + 1.2))).toLocaleString('en-GB') + '+ SINCE CEASEFIRE', 610, 250, 36, '#f2c14a', 'center', 'Anton'); c.globalAlpha = a * K.seg(lt, tTh, tTh + .4); txt(c, 'THOUSANDS MORE UNDER THE RUBBLE', 610, 316, 26, '#e8c0a0', 'center', 'Anton'); c.restore(); src(c, 610, 400, .9, 'GAZA HEALTH MINISTRY · 7 DEC 2026', K.seg(lt, tGa, tGa + .4), 'neutral'); },
        (c, lt) => mapDev(c, lt, MHALF, { alpha: .9 })];
      S.D.sfx = [[tPe - .4, 'footsteps', .25], [tNe + .3, 'heartbeat', .25], [tSh, 'run_steps', .2], [tSh + .2, 'thud', .15], [tGa, 'pop', .25], [tSe, 'tick', .2], [tSe + .5, 'tick', .2], [tSe + 1, 'tick', .2], [tSv, 'pop', .2], [tTh, 'wind_loop', .05]]; } },

  // 6.05 aerial: grey field of flattened buildings, one tiny bulldozer; UN tag; calendar ticks 2026..2040
  { plate: pl('ruins_wide'), cam: { z: [1.15, 1.32], x: [1180, 1320], y: [720, 740] }, bed: [['wind_loop', .08]], light: {},
    init: S => { const tUN = at(S, 'UN'), tMo = at(S, 'most'), tDe = at(S, 'destroyed'), tCl = at(S, 'clearing'), tDc = at(S, 'decade.');
      S.D.live = [(c, lt) => { dozer(c, 1150 + Math.sin(lt * .5) * 20, 800, .1, lt); c.fillStyle = 'rgba(200,190,170,.3)'; c.beginPath(); c.arc(1170 + Math.sin(lt * .5) * 20, 790 - (lt * 8) % 14, 10, 0, 7); c.fill();
          for (let k = 0; k < 6; k++) { c.fillStyle = 'rgba(220,214,200,.12)'; c.beginPath(); c.arc(((lt * 40 + k * 460) % 2900) - 200, 300 + k * 160, 200, 0, 7); c.fill(); } }];
      S.D.over = [(c, lt) => card(c, "WHAT'S LEFT", lt, { at: .2, x: 500, y: 110, px: 46, bg: GOLD, until: tMo }),
        (c, lt) => src(c, 500, 110, 1, 'UN', K.seg(lt, tUN, tUN + .4), 'un'),
        (c, lt) => card(c, 'MOST BUILDINGS DAMAGED OR DESTROYED', lt, { at: tMo, x: 640, y: 200, px: 34, rot: -2, until: 99 }),
        (c, lt) => { const a = K.seg(lt, tCl - .2, tCl + .2); if (a <= 0) return; const yrs = [2026, 2028, 2030, 2033, 2036, 2040], i = Math.min(5, Math.floor(K.seg(lt, tCl, tDc) * 6)); c.save(); c.globalAlpha = a; c.translate(1500, 560); c.fillStyle = '#fbf8ef'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -140, -130, 280, 260, 12); c.fill(); c.stroke(); c.fillStyle = '#c8302a'; c.fillRect(-140, -130, 280, 60); txt(c, 'CLEARING RUBBLE', 0, -98, 26, '#fff', 'center', 'Anton'); txt(c, String(yrs[i]), 0, 30, 90, INK, 'center', 'Anton'); c.restore(); card(c, '10+ YEARS', lt, { at: tDc - .2, x: 1500, y: 790, px: 44, bg: YEL, until: 99 }); },
        (c, lt) => mapDev(c, lt, MHALF, { alpha: .9 })];
      S.D.sfx = [[.2, 'pop', .2], [tUN, 'pop', .25], [tMo, 'paper', .2], [tDe, 'thud', .2], [tCl, 'tick', .25], ...[1, 2, 3, 4, 5].map(k => [tCl + (tDc - tCl) * k / 6, 'tick', .25]), [tDc, 'chime', .2]]; } },

  // 6.06 THE MAP grows full-screen: OPTION C card fades in then out; greys spread to all but a thin lit coastal strip of tents; LESS THAN HALF; slow pull back
  { plate: pl('map_table'), cam: { z: [1.4, 1.22], x: [1300, 1220], y: [740, 760] }, bed: [['wind_loop', .05], ['ocean_loop', .04]], light: {},
    init: S => { const tEg = at(S, 'Egypt'), tSi = at(S, 'Sinai'), tPa = at(S, 'paper.'), tLo = at(S, 'look'), tMo = at(S, 'Most'), tCo = at(S, 'coast'), tTe = at(S, 'tents.'), tNo = at(S, 'Nobody'), tEm = at(S, 'empty'), tHo = at(S, 'homes');
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(20,16,12,.6)'; c.fillRect(0, 0, 2560, 1440); TW.glow(c, 1280, 720, 900, '255,210,140', .2); dust(c, lt, 20, '255,230,190', 200, 2200, 200, 1000); }];
      S.D.over = [(c, lt) => { const big = .6 * K.seg(lt, .1, 1.6); mapDev(c, lt, { east: 1 - K.seg(lt, tMo, tMo + 1), coastOnly: K.seg(lt, tMo, tMo + 1.5), yellow: 1 - K.seg(lt, tMo, tMo + 1), tents: K.seg(lt, tCo, tTe), text: lt > tMo ? 'LESS THAN HALF' : 'ISRAEL HOLDS ~HALF', flash: K.seg(lt, tMo + .6, tMo + .9) * (1 - K.seg(lt, tMo + 1.4, tMo + 2)) }, { big }); },
        (c, lt) => { const a = K.seg(lt, tSi - .3, tSi + .2) * (1 - K.seg(lt, tPa + .4, tPa + 1)); if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(300, 440); c.rotate(-.04); c.fillStyle = '#fbf8ef'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -230, -170, 460, 340, 8); c.fill(); c.stroke(); txt(c, 'LEAKED PAPER', 0, -120, 26, '#777', 'center', 'Anton'); txt(c, 'OPTION C', 0, -60, 64, '#c8302a', 'center', 'Anton'); txt(c, 'MOVE GAZANS TO SINAI', 0, 10, 30, INK, 'center', 'Anton'); c.restore(); JD.stamp(c, 300, 500, .55, 'NEVER HAPPENED', K.seg(lt, tPa, tPa + .4) * a); },
        (c, lt) => card(c, 'EGYPT KEPT ITS BORDER SHUT', lt, { at: tEg, x: 420, y: 140, px: 32, rot: -2, until: tLo }),
        (c, lt) => card(c, '~2 MILLION PEOPLE · IN TENTS ON THE COAST', lt, { at: tMo + .4, x: 400, y: 200, px: 28, until: tNo }),
        (c, lt) => card(c, 'NOT THE DESERT', lt, { at: tNo, x: 380, y: 300, px: 38, rot: -2, until: tEm }),
        (c, lt) => card(c, 'THE GREY = WHERE HOMES WERE', lt, { at: tEm, x: 400, y: 300, px: 34, rot: 2, bg: '#5a5a62', color: '#fff', until: 99 })];
      S.D.sfx = [[.1, 'whoosh', .35], [tEg, 'pop', .2], [tSi - .3, 'paper', .3], [tPa, 'stamp', .35], [tPa + .6, 'whoosh_soft', .25], [tLo, 'swell', .2], [tMo, 'riser', .2], [tCo, 'chime', .2], [tTe, 'ocean_loop', .06], [tNo, 'pop', .2], [tEm, 'thud', .2], [tHo, 'heartbeat', .15]]; } },

  // 6.07 night on the coast: tents with lamps; father and boy sit on a dune facing the sea; the boy draws a square in the sand
  { plate: pl('beach_night'), cam: { z: [1.5, 1.34], x: [1260, 1180], y: [880, 860] }, bed: [['ocean_loop', .12], ['night_loop', .05]], light: { dir: -1, key: 'rgba(120,150,220,.12)' },
    init: S => { const tWh = at(S, 'Whatever'), tGa = at(S, 'Gaza'), tNo = at(S, 'Not'), tBl = at(S, 'block'), FL = 1260, FX = 1180, BXs = 1500;
      const dune = (c, x, w, top) => { c.fillStyle = '#4e4c58'; c.beginPath(); c.moveTo(x - w, FL + 40); c.quadraticCurveTo(x, top - 40, x + w, FL + 40); c.closePath(); c.fill(); c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.moveTo(x - w, FL + 40); c.quadraticCurveTo(x, top - 40, x + w, FL + 40); c.lineTo(x + w, FL + 60); c.lineTo(x - w, FL + 60); c.fill(); };
      S.D.figs = [{ x: FX, y: FL, s: 2.0, ...FATHER(), pose: 'sit', facing: 1, mood: 'sad', anim: (o, lt) => { o.lean = Math.sin(lt * .8) * 2; o.arms = () => ({ shR: 30, elR: -60, shL: 30, elL: -60 }); } },
        { x: BXs, y: FL, s: 1.6, ...BOY(), pose: 'sit', facing: -1, mood: 'neutral', anim: (o, lt) => { const dr = lt > tNo - .5; o.lean = dr ? 14 : Math.sin(lt) * 2; o.arms = () => dr ? { shR: 60 + 20 * Math.sin(lt * 3), elR: -20, handR: 'fist' } : { shR: 20, elR: -60 }; } }];
      S.D.live = [(c, lt) => { const sw = Math.sin(lt * 1.1) * 10; c.fillStyle = 'rgba(200,220,255,.12)'; c.fillRect(1900, 1110 + sw, 700, 6); for (let k = 0; k < 9; k++) TW.glow(c, 140 + k * 290, 1200, 90, '255,200,110', .15 + .1 * Math.sin(lt * 5 + k * 2)); dune(c, FX, 300, FL - 63 * 2.0); dune(c, BXs, 230, FL - 63 * 1.6);
          // the square drawn in the sand in front of the boy
          const u = K.seg(lt, tNo - .3, tBl + .6), sx = BXs - 300, sy = FL + 90, sz = 110, pts = [[0, 0], [sz, 0], [sz, -sz * .45], [0, -sz * .45], [0, 0]]; if (u > 0) { c.strokeStyle = '#2a2a34'; c.lineWidth = 7; c.beginPath(); c.moveTo(sx, sy); for (let k = 1; k <= 4; k++) { const f = K.clamp(u * 4 - (k - 1)); if (f <= 0) break; const p0 = pts[k - 1], p1 = pts[k]; c.lineTo(sx + p0[0] + (p1[0] - p0[0]) * f, sy + p0[1] + (p1[1] - p0[1]) * f); } c.stroke(); }
          c.strokeStyle = '#4a3a24'; c.lineWidth = 6; c.beginPath(); c.moveTo(BXs - 150, FL - 120); c.lineTo(BXs - 280 + 20 * Math.sin(lt * 3), sy - 10); c.stroke();
          dust(c, lt, 20, '200,210,255', 0, 2560, 100, 800); }];
      S.D.over = [(c, lt) => card(c, 'ONE BLOCK AT A TIME', lt, { at: tBl - .3, x: 960, y: 140, px: 48, bg: YEL, until: 99 }), (c, lt) => card(c, 'HOW GAZA CHANGED', lt, { at: tGa, x: 960, y: 140, px: 44, until: tBl - .3 })];
      S.D.sfx = [[tWh, 'wind_loop', .05], [tGa, 'swell', .15], [tNo - .3, 'scrape', .2], [tBl, 'scrape', .2], [tBl + .4, 'chime', .2]]; } },

  // 6.08 end card: clean 5 s, no VO, no subtitles, slow drift
  { plate: pl('beach_night'), cam: { z: [1.2, 1.34], x: [1260, 1200], y: [720, 720] }, bed: [['ocean_loop', .06]], sub: 'off', light: {},
    init: S => { S.D.live = [(c, lt) => { c.fillStyle = 'rgba(6,10,24,.85)'; c.fillRect(0, 0, 2560, 1440); for (let k = 0; k < 9; k++) { const x = 120 + k * 290; TW.glow(c, x, 990, 110, '255,200,110', .2 + .1 * Math.sin(lt * 2 + k)); } }];
      S.D.over = [(c, lt) => { const a = K.seg(lt, .2, 1.2); c.save(); c.globalAlpha = a; txt(c, 'STORMI EXPLAIN EVERYTHING', 960, 430, 84, '#f2d06a', 'center', 'Anton'); c.fillStyle = '#c8302a'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, 760, 520, 400, 100, 20); c.fill(); c.stroke(); txt(c, '▶ SUBSCRIBE', 960, 572, 52, '#fff', 'center', 'Anton'); c.restore(); }]; } },
];
