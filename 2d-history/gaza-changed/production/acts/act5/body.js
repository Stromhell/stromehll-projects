// GZ act 5 - The Grid: 620 numbered blocks + QR leaflets; no signal, rooftops; text != map, NYT 2,000 lb; pushed south to Rafah (275k -> 1m+);
// detentions / Sde Teiman; ICJ order + UNRWA accusation; donors pause / UN inquiry / ban; famine + airdrops; GHF four sites; GHF director quits, queue, closed.
// Plates: map_table (x3), rooftops, desk_night, camp_night, courtroom (LJ), office (LJ), beach_grey, food_hub.
// Plates that do not exist yet are loaded from an LJ stand-in under the GZ name and painted over by STAND (procedural backdrop) until the real one lands.
const LJP = '../../../../logan-janko/production/plates/';
const STANDIN = {}; // name -> true while a stand-in is used (TODO plate swaps)
for (const n of ['map_table', 'rooftops', 'camp_night', 'beach_grey', 'food_hub']) K.load(n, PL + n + '.jpg');
K.load('desk_night', PL + 'desk_night.jpg');
K.load('courtroom', LJP + 'courtroom.jpg'); K.load('office', LJP + 'office.jpg');
// ---- shared helpers (logan-janko / jack-doherty pattern) ----
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const card = (c, t, lt, o = {}) => K.card(c, t, lt, Object.assign({}, o, { px: Math.min(48, o.px ?? 42), until: o.until ?? (o.at ?? 0) + 3.6 }));
const dust = (c, lt, n, col, x0, w, y0, h) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * 14 * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.12 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
const unscale = cc => { const m = cc.getTransform(); cc.setTransform(Math.hypot(m.a, m.b), 0, 0, Math.hypot(m.c, m.d), m.e, m.f); };
const seg = K.seg, out = u => E.out(K.clamp(u)), io = u => E.io(K.clamp(u));
const G = n => (window.GZ && GZ[n]) || null;
// ---- cast: GZ kit if present, else generic stand-ins ----
const CAST = (n, k = 0) => G(n) ? GZ[n](k) : (n === 'WOMAN' || n === 'MOTHER') ? WN.VIEWER(k * 2 + 1) : LJ.PASSER(k);
// ---- Gaza geometry (fallback; kit GZ.gaza / GZ.gazaPt preferred) ----
const GPOLY = [[.42, 0], [.62, -.01], [.92, .03], [.88, .10], [.96, .24], [.92, .42], [.80, .62], [.66, .84], [.58, 1], [.30, .94], [.02, .86]];
const GPTS = { north: [.62, .08], gazacity: [.55, .17], netzarim: [.58, .30], deir: [.46, .45], khanyounis: [.40, .66], rafah: [.34, .88], mawasi: [.18, .72], erez: [.84, .03], kerem: [.58, .97], rafahgate: [.30, .93], port: [.42, .16] };
const GH = (window.GZ && GZ.GAZA_ASPECT) || 2.3; // height / width
const gpt = (n) => (G('gazaPt') && GZ.gazaPt(n)) || GPTS[n];
const gpath = (c, x, y, w) => { c.beginPath(); GPOLY.forEach(([fx, fy], i) => c[i ? 'lineTo' : 'moveTo'](x + fx * w, y + fy * w * GH)); c.closePath(); };
const gazaFB = (c, x, y, w, o = {}) => { const h = w * GH; c.save(); c.fillStyle = '#2b4f6e'; c.fillRect(x - w * .6, y - 20, w * .65, h + 40); // sea (west)
  gpath(c, x, y, w); c.fillStyle = o.land || '#e6d7ae'; c.fill(); c.save(); gpath(c, x, y, w); c.clip();
  if (o.grey) { c.fillStyle = 'rgba(90,90,96,.75)'; c.fillRect(x, y - 10, w, h * o.grey); }
  if (o.grid > 0) { const nx = 9, ny = 22, cw = w / nx, ch = h / ny, N = nx * ny; c.strokeStyle = 'rgba(40,40,50,.6)'; c.lineWidth = Math.max(1, w / 260);
    for (let k = 0; k < N * o.grid; k++) { const ix = k % nx, iy = Math.floor(k / nx); const red = o.red && iy < ny * o.red; if (red) { c.fillStyle = `rgba(214,58,46,${.55})`; c.fillRect(x + ix * cw, y + iy * ch, cw, ch); }
      c.strokeRect(x + ix * cw, y + iy * ch, cw, ch); if (w > 300) txt(c, String(1 + k * 3), x + ix * cw + cw / 2, y + iy * ch + ch / 2, Math.min(cw, ch) * .36, 'rgba(40,40,50,.75)', 'center', 'Oswald'); } }
  if (o.green) o.green.forEach(([fx, fy, a]) => { c.fillStyle = `rgba(60,180,90,${.7 * a})`; const cw = w / 9, ch = h / 22; c.fillRect(x + Math.floor(fx * 9) * cw, y + Math.floor(fy * 22) * ch, cw, ch); });
  c.restore(); gpath(c, x, y, w); c.strokeStyle = '#2a2420'; c.lineWidth = Math.max(2, w / 110); c.stroke();
  if (o.labels) { const lp = (n, s) => { const [fx, fy] = gpt(n); c.fillStyle = '#2a2420'; c.beginPath(); c.arc(x + fx * w, y + fy * h, w / 60, 0, 7); c.fill(); txt(c, s, x + fx * w + w / 30, y + fy * h, w / 16, '#2a2420', 'left', 'Oswald'); };
    lp('gazacity', 'GAZA CITY'); lp('khanyounis', 'KHAN YOUNIS'); lp('rafah', 'RAFAH'); txt(c, 'MEDITERRANEAN', x - w * .3, y + h * .35, w / 18, 'rgba(220,235,255,.7)', 'center', 'Oswald'); txt(c, 'EGYPT', x + w * .1, y + h * 1.02, w / 16, 'rgba(60,50,40,.8)', 'center', 'Oswald'); }
  c.restore(); };
const gaza = (c, x, y, w, o = {}) => { if (G('gaza')) { const k = Object.assign({}, o); return GZ.gaza(c, x, y, w, k); } gazaFB(c, x, y, w, o); };
const gp = (x, y, w, n) => { const [fx, fy] = gpt(n); return [x + fx * w, y + fy * w * GH]; };
// ---- THE MAP device (fallback) ----
const mapFB = (c, lt, st, o = {}) => { const al = o.alpha ?? 1; if (al <= 0) return; c.save(); c.globalAlpha = al; const X = 1600, Y = 40, W = 300, H = 300; c.fillStyle = 'rgba(14,16,22,.82)'; rr(c, X - 20, Y, W, H, 14); c.fill(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; c.stroke();
  const gw = 92, gx = X + 20, gy = Y + 18; c.save(); gpath(c, gx, gy, gw); c.fillStyle = '#f2e2b0'; c.fill(); c.clip(); c.fillStyle = 'rgba(80,80,86,.92)'; c.fillRect(gx - 10, gy - 10, gw + 20, gw * GH * (st.greyTo ?? .35) + 10);
  c.fillRect(gx - 10, gy + gw * GH * .28, gw + 20, 6); c.fillRect(gx - 10, gy + gw * GH * .56, gw + 20, 5); c.fillRect(gx - 10, gy + gw * GH * .96, gw + 20, 12); c.restore();
  gpath(c, gx, gy, gw); c.strokeStyle = '#e2342e'; c.lineWidth = 3; c.stroke(); const fl = st.flash != null ? Math.max(0, 1 - Math.abs(lt - st.flash - .3) / .6) : 0;
  txt(c, 'WHERE PEOPLE', X + 200, Y + 50, 22, '#cfd3da', 'center', 'Oswald'); txt(c, 'CAN LIVE', X + 200, Y + 76, 22, '#cfd3da', 'center', 'Oswald'); txt(c, Math.round(st.pct) + '%', X + 200, Y + 140, 64, fl > .2 ? '#ff6a5a' : '#fff', 'center', 'Anton');
  if (st.text) { c.font = '22px Anton'; txt(c, st.text, X + 200, Y + 220, 22, '#ffcf5a', 'center', 'Anton'); } c.restore(); };
const MAP = (st, o = {}) => (c, lt) => { const s = typeof st === 'function' ? st(lt) : st; if (G('mapDevice')) return GZ.mapDevice(c, lt, Object.assign({ grey: ['border', 'north', 'corridors'] }, s), o); mapFB(c, lt, s, o); };
// ---- source tag / date tag (fallbacks) ----
const SRCOL = { israel: '#2f6fd0', report: '#e8a83a', un: '#4aa8e0', disputed: '#d0342e', neutral: '#8a8e96' };
const src = (c, x, y, s, text, lt, t0, kind = 'neutral', until = 99) => { if (lt < t0) return; const t = K.clamp((lt - t0) / .35) * (1 - seg(lt, until - .3, until)); if (t <= 0) return; if (G('src')) return GZ.src(c, x, y, s, text, t, kind);
  c.save(); c.translate(x, y); const k = E.back(t) * s; c.scale(k, k); c.font = '30px Anton'; const w = c.measureText(text).width + 70, h = 50; c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -w / 2 + 4, -h / 2 + 5, w, h, 25); c.fill(); c.fillStyle = '#16181e'; rr(c, -w / 2, -h / 2, w, h, 25); c.fill();
  c.strokeStyle = SRCOL[kind] || SRCOL.neutral; c.lineWidth = 4; c.stroke(); c.fillStyle = SRCOL[kind] || SRCOL.neutral; c.beginPath(); c.arc(-w / 2 + 26, 0, 9, 0, 7); c.fill(); txt(c, text, -w / 2 + 46, 2, 30, '#f4f2ea', 'left', 'Anton'); c.restore(); };
const datetag = (c, x, y, s, text, lt, t0, until = 99) => { const t = K.clamp((lt - t0) / .35) * (1 - seg(lt, until - .3, until)); if (t <= 0) return; if (G('datetag')) return GZ.datetag(c, x, y, s, text, t);
  c.save(); c.translate(x, y); c.scale(E.back(t) * s, E.back(t) * s); c.rotate(-.03); c.font = '40px Anton'; const w = c.measureText(text).width + 40; c.fillStyle = '#f4ead2'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -30, w, 60, 6); c.fill(); c.stroke(); txt(c, text, 0, 2, 40, '#8a2a1a', 'center', 'Anton'); c.restore(); };
// ---- props (fallbacks) ----
const qrFB = (c, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#fff'; c.fillRect(-50, -50, 100, 100); c.fillStyle = '#111'; for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) if (((i * 7 + j * 13 + i * j) % 5) < 2) c.fillRect(-45 + i * 9, -45 + j * 9, 9, 9);
  for (const [a, b] of [[-45, -45], [18, -45], [-45, 18]]) { c.fillRect(a, b, 27, 27); c.fillStyle = '#fff'; c.fillRect(a + 5, b + 5, 17, 17); c.fillStyle = '#111'; c.fillRect(a + 9, b + 9, 9, 9); } c.restore(); };
const qr = (c, x, y, s) => G('qr') ? GZ.qr(c, x, y, s) : qrFB(c, x, y, s);
const leaflet = (c, x, y, s, rot) => { if (G('leaflet')) return GZ.leaflet(c, x, y, s, rot, 'qr'); c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = '#f6f1e2'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(-90, -120, 180, 240); c.strokeRect(-90, -120, 180, 240);
  c.fillStyle = '#b02a22'; c.fillRect(-80, -110, 160, 30); txt(c, 'EVACUATE', 0, -94, 22, '#fff', 'center', 'Anton'); qrFB(c, 0, 0, .9); c.fillStyle = '#999'; for (let k = 0; k < 3; k++) c.fillRect(-70, 66 + k * 14, 140, 4); c.restore(); };
const phoneFB = (c, x, y, s, screen, t) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#16161a'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -110, -200, 220, 400, 26); c.fill(); c.stroke(); c.save(); rr(c, -98, -180, 196, 360, 12); c.clip(); c.fillStyle = '#0d1520'; c.fillRect(-98, -180, 196, 360);
  if (screen === 'grid' || screen === 'scan') { const cw = 196 / 6, ch = 300 / 10; for (let i = 0; i < 6; i++) for (let j = 0; j < 10; j++) { c.fillStyle = (j < 4 && (i + j) % 3) ? 'rgba(214,58,46,.8)' : '#e6d7ae'; c.fillRect(-98 + i * cw + 1, -150 + j * ch + 1, cw - 2, ch - 2); }
    if (screen === 'grid') { const a = .6 + .4 * Math.sin(t * 6); c.fillStyle = `rgba(255,210,40,${a})`; c.beginPath(); c.moveTo(-20, -30); c.lineTo(20, -30); c.lineTo(20, 40); c.lineTo(45, 40); c.lineTo(0, 90); c.lineTo(-45, 40); c.lineTo(-20, 40); c.fill(); txt(c, 'MOVE THIS WAY', 0, 150, 18, '#ffd23a', 'center', 'Anton'); } }
  if (screen === 'nosignal') { c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.arc(0, -10, 30, t * 6, t * 6 + 4.5); c.stroke(); txt(c, 'SEARCHING...', 0, 60, 22, '#cfd3da', 'center', 'Anton'); }
  const bars = screen === 'nosignal' ? (Math.sin(t * 3) > .5 ? 1 : 0) : 3; for (let k = 0; k < 4; k++) { c.fillStyle = k < bars ? '#fff' : 'rgba(255,255,255,.2)'; c.fillRect(50 + k * 10, -168 - k * 4, 7, 8 + k * 4); } c.restore(); c.restore(); };
const phone = (c, x, y, s, screen, t) => G('phone') ? GZ.phone(c, x, y, s, screen, t) : phoneFB(c, x, y, s, screen, t);
const tent = (c, x, y, s, col = '#e8e2d2', lit = 0) => { if (G('tent')) return GZ.tent(c, x, y, s, col, lit); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(-70, 0); c.lineTo(0, -80); c.lineTo(70, 0); c.closePath(); c.fill(); c.stroke(); c.fillStyle = lit ? 'rgba(255,200,120,.8)' : 'rgba(0,0,0,.35)'; c.beginPath(); c.moveTo(-14, 0); c.lineTo(0, -40); c.lineTo(14, 0); c.fill(); c.restore(); };
const docCard = (c, x, y, s, title, lines, stamp, t) => { if (t <= 0) return; if (G('docCard')) return GZ.docCard(c, x, y, s, title, lines, stamp, t); c.save(); c.translate(x, y); const k = E.back(K.clamp(t)) * s; c.scale(k, k); c.rotate(-.02); const W = 420, H = 120 + lines.length * 40;
  c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(-W / 2 + 8, -H / 2 + 8, W, H); c.fillStyle = '#fbf8ef'; c.fillRect(-W / 2, -H / 2, W, H); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(-W / 2, -H / 2, W, H); txt(c, title, 0, -H / 2 + 44, 34, INK, 'center', 'Anton'); c.fillStyle = '#bbb'; c.fillRect(-W / 2 + 20, -H / 2 + 70, W - 40, 2);
  lines.forEach((l, i) => txt(c, l, -W / 2 + 26, -H / 2 + 104 + i * 40, 26, '#2a2a2a', 'left', 'Oswald')); if (stamp) { c.save(); c.translate(W / 2 - 90, H / 2 - 40); c.rotate(-.2); c.strokeStyle = '#c0201a'; c.lineWidth = 5; c.font = '34px Anton'; const sw = c.measureText(stamp).width + 30; rr(c, -sw / 2, -26, sw, 52, 6); c.stroke(); txt(c, stamp, 0, 2, 34, '#c0201a', 'center', 'Anton'); c.restore(); } c.restore(); };
const parachute = (c, x, y, s, open, sway = 0) => { if (G('parachute')) return GZ.parachute(c, x, y, s, open, true); c.save(); c.translate(x, y); c.rotate(sway); c.scale(s, s); c.strokeStyle = '#3a3a40'; c.lineWidth = 2;
  if (open > .1) { const r = 90 * open; for (const dx of [-r, -r / 2, 0, r / 2, r]) { c.beginPath(); c.moveTo(0, 0); c.lineTo(dx, -110 * open); c.stroke(); } c.fillStyle = '#e8e0cc'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(-r, -110 * open); c.quadraticCurveTo(0, -110 * open - 90 * open, r, -110 * open); c.quadraticCurveTo(0, -110 * open - 30, -r, -110 * open); c.fill(); c.stroke(); }
  else { c.fillStyle = '#e8e0cc'; c.beginPath(); c.moveTo(-6, -10); c.quadraticCurveTo(10 * Math.sin(y * .05), -80, 4, -150); c.lineTo(12, -10); c.fill(); }
  c.fillStyle = '#a07848'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(-26, 0, 52, 40); c.strokeRect(-26, 0, 52, 40); c.beginPath(); c.moveTo(-26, 20); c.lineTo(26, 20); c.stroke(); c.restore(); };
const padlock = (c, x, y, s, open) => { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#9aa0aa'; c.lineWidth = 10; c.beginPath(); c.arc(0, -30 - 24 * open, 26, Math.PI, 0); c.lineTo(26, -30 - 24 * open + 20 * (1 - open)); c.stroke(); c.fillStyle = '#c8a040'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -38, -34, 76, 60, 8); c.fill(); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(0, -10, 7, 0, 7); c.fill(); c.fillRect(-3, -8, 6, 18); c.restore(); };
const fenceFB = (c, x0, x1, fl, h, lt) => { c.save(); c.strokeStyle = '#6a6e76'; c.lineWidth = 2; for (let x = x0; x < x1; x += 30) { c.beginPath(); c.moveTo(x, fl); c.lineTo(x + 30, fl - h); c.moveTo(x + 30, fl); c.lineTo(x, fl - h); c.stroke(); } c.fillStyle = '#3a3e46'; for (let x = x0; x <= x1; x += 240) c.fillRect(x - 7, fl - h - 30, 14, h + 30);
  c.strokeStyle = '#8a8e96'; c.lineWidth = 3; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(x0, fl - h - 10 - k * 9); c.lineTo(x1, fl - h - 10 - k * 9); c.stroke(); } c.restore(); };
// ---- procedural stand-in backdrops (drawn only while STANDIN[plate]) ----
const SKY = (c, top, bot) => { const g = c.createLinearGradient(0, 0, 0, 1440); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, 2560, 1440); };
const blocksRow = (c, base, col, n, seed, hMin, hMax) => { c.fillStyle = col; for (let k = 0; k < n; k++) { const w = 160 + (k * 97 + seed) % 140, h = hMin + (k * 53 + seed * 7) % (hMax - hMin), x = (k * 2560 / n) + ((seed * 31) % 60) - 40; c.fillRect(x, base - h, w, h + 4); if ((k + seed) % 3 === 0) c.fillRect(x + 30, base - h - 26, 50, 26); } };
const STAND = {
  map_table: (c, lt) => { c.fillStyle = '#4a3424'; c.fillRect(0, 0, 2560, 1440); for (let k = 0; k < 30; k++) { c.fillStyle = `rgba(30,18,10,${.08 + (k % 3) * .04})`; c.fillRect(0, k * 52 + Math.sin(k) * 8, 2560, 6); } },
  desk_night: (c, lt) => { SKY(c, '#141a26', '#1e2230'); c.fillStyle = '#3a2a1e'; c.fillRect(0, 980, 2560, 460); c.fillStyle = '#2a1e16'; c.fillRect(0, 980, 2560, 14); c.fillStyle = '#20283a'; rr(c, 1900, 160, 420, 520, 8); c.fill(); c.fillStyle = 'rgba(120,150,200,.15)'; c.fillRect(1920, 180, 380, 480); },
  rooftops: (c, lt) => { SKY(c, '#3a2a48', '#e08a5a'); TW.glow(c, 1900, 1000, 500, '255,170,90', .5); c.fillStyle = '#6a5a5a'; c.fillRect(0, 960, 2560, 40); blocksRow(c, 1000, '#4a3a42', 14, 3, 80, 220); blocksRow(c, 1090, '#5c4a4c', 12, 7, 60, 180); c.fillStyle = '#8a8070'; c.fillRect(0, 1020, 2560, 8);
    c.fillStyle = '#9a8c78'; c.fillRect(0, 1180, 2560, 260); c.fillStyle = '#7a6e5e'; c.fillRect(0, 1160, 2560, 30); for (let k = 0; k < 8; k++) { c.fillStyle = 'rgba(60,50,40,.3)'; c.fillRect(k * 340, 1220 + (k % 2) * 60, 200, 6); } },
  camp_night: (c, lt) => { SKY(c, '#060a14', '#1a1e2a'); for (let k = 0; k < 60; k++) { c.fillStyle = `rgba(255,255,255,${.3 + .3 * Math.sin(lt + k)})`; c.fillRect((k * 397) % 2560, (k * 211) % 700, 3, 3); } c.fillStyle = '#3a342c'; c.fillRect(0, 1100, 2560, 340); c.fillStyle = '#2a2620'; c.beginPath(); c.moveTo(0, 1100); c.quadraticCurveTo(900, 1060, 2560, 1110); c.lineTo(2560, 1120); c.lineTo(0, 1120); c.fill(); },
  beach_grey: (c, lt) => { SKY(c, '#7a8088', '#b8b8b2'); c.fillStyle = 'rgba(255,255,255,.18)'; for (let k = 0; k < 6; k++) { c.beginPath(); c.ellipse((k * 520 + lt * 12) % 2900 - 200, 200 + (k % 3) * 90, 260, 50, 0, 0, 7); c.fill(); } c.fillStyle = '#56707a'; c.fillRect(0, 880, 2560, 330);
    for (let k = 0; k < 9; k++) { c.strokeStyle = 'rgba(230,240,245,.5)'; c.lineWidth = 4; c.beginPath(); for (let x = 0; x <= 2560; x += 40) c.lineTo(x, 920 + k * 34 + Math.sin(x * .01 + lt * 1.3 + k) * 6); c.stroke(); } c.fillStyle = '#c8b894'; c.beginPath(); c.moveTo(0, 1200); for (let x = 0; x <= 2560; x += 80) c.lineTo(x, 1200 + Math.sin(x * .004 + lt * .8) * 10); c.lineTo(2560, 1440); c.lineTo(0, 1440); c.fill(); },
  food_hub: (c, lt) => { SKY(c, '#5a6a8a', '#f0b88a'); TW.glow(c, 400, 1000, 600, '255,200,140', .45); c.fillStyle = '#d2bc94'; c.fillRect(0, 1060, 2560, 380); blocksRow(c, 1070, '#9a8a80', 9, 5, 60, 160); c.fillStyle = '#c8b28a'; c.fillRect(0, 1060, 2560, 30);
    c.fillStyle = '#e0d6c2'; c.strokeStyle = INK; c.lineWidth = 4; for (const x of [1700, 2050]) { c.fillRect(x, 820, 300, 250); c.strokeRect(x, 820, 300, 250); } c.fillStyle = '#b8ac96'; c.beginPath(); c.moveTo(1680, 820); c.lineTo(2370, 820); c.lineTo(2330, 770); c.lineTo(1720, 770); c.fill(); c.stroke(); },
};
const standLive = (name) => (c, lt) => { if (STANDIN[name] && STAND[name]) STAND[name](c, lt); };
// desk lamp glow + coffee cup + pins (map table dressing)
const cup = (c, x, y) => { c.save(); c.fillStyle = '#e8e2d6'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.ellipse(x, y, 60, 60, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#3a2416'; c.beginPath(); c.ellipse(x, y, 46, 46, 0, 0, 7); c.fill(); c.restore(); };
const pin = (c, x, y, col) => { c.save(); c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.arc(x + 5, y + 6, 12, 0, 7); c.fill(); c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 12, 0, 7); c.fill(); c.stroke(); c.restore(); };
const paperSheet = (c, x, y, w, h, rot) => { c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = '#f2ecdc'; c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 2; c.fillRect(-w / 2, -h / 2, w, h); c.strokeRect(-w / 2, -h / 2, w, h); c.fillStyle = '#bbb'; for (let k = 0; k < 6; k++) c.fillRect(-w / 2 + 16, -h / 2 + 22 + k * 20, w - 32, 4); c.restore(); };
const lampLight = (c, lt, x, y, r) => TW.glow(c, x, y, r, '255,214,150', .32 + .03 * Math.sin(lt * 7) * (Math.sin(lt * 1.3) > .7 ? 1 : 0));
// raised-phone arms
const PHONE_UP = (lt, k = 0) => () => ({ shR: 150 + 6 * Math.sin(lt * 1.6 + k), elR: -20, shL: -150 - 6 * Math.sin(lt * 1.6 + k), elL: -20 });
const PHONE_HOLD = (s = 1) => ({ near: cc => { cc.save(); unscale(cc); cc.scale(s, s); cc.fillStyle = '#16161a'; cc.strokeStyle = INK; cc.lineWidth = 2; rr(cc, -9, -34, 18, 32, 3); cc.fill(); cc.stroke(); cc.fillStyle = '#8ab4e0'; cc.fillRect(-7, -31, 14, 25); cc.restore(); } });
const MAP40 = { text: 'CUT INTO PIECES', greyTo: .35 };
const MAP30 = { text: 'PUSHED SOUTH', greyTo: .65 };

window.SHOTS = [
  // 5.00 map table: Gaza becomes a web of numbered blocks; leaflet with QR falls on the table; phone scans it -> grid map, red blocks, yellow arrow MOVE THIS WAY
  { plate: 'map_table', cam: { z: [1.15, 1.38], x: [1240, 1330], y: [700, 690] }, bed: [['hum_loop', .08], ['night_loop', .05]], light: { dir: 1 },
    init: S => { const tDe = at(S, 'December'), tKh = at(S, 'Khan'), tSp = at(S, 'split'), tSi = at(S, 'six'), tBl = at(S, 'blocks'), tLe = at(S, 'leaflets'), tQR = at(S, 'QR'), tMa = at(S, 'map.'), MX = 1020, MY = 240, MW = 300;
      S.D.live = [standLive('map_table'), (c, lt) => { lampLight(c, lt, 1150, 620, 900); paperSheet(c, 520, 1100, 300, 200, -.2); paperSheet(c, 2050, 260, 280, 220, .15); cup(c, 2200, 1180);
        c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(MX - 290, MY - 20, 860, MW * GH + 60); gaza(c, MX, MY, MW, { grid: io(seg(lt, tSp, tBl + 1.2)), labels: true, grey: .0 });
        const [kx, ky] = gp(MX, MY, MW, 'khanyounis'), ra = out(seg(lt, tKh, tKh + .6)); if (ra > 0) { c.strokeStyle = `rgba(214,48,40,${.9})`; c.lineWidth = 8; c.beginPath(); c.arc(kx, ky, 40 + 60 * ra + 6 * Math.sin(lt * 4), 0, 7); c.stroke(); }
        pin(c, ...gp(MX, MY, MW, 'gazacity'), '#c03030'); pin(c, kx + 30, ky - 20, '#3060c0');
        const lu = seg(lt, tLe - .8, tLe + .6); if (lu > 0) leaflet(c, 1760 - 120 * (1 - out(lu)) + Math.sin(lt * 5) * 30 * (1 - lu), 300 + 520 * out(lu), 1.6, -.3 + .2 * Math.sin(lt * 4) * (1 - lu) + .15 * lu);
        dust(c, lt, 26, '255,230,190', 400, 1800, 200, 1000); }];
      S.D.over = [MAP(MAP40), (c, lt) => datetag(c, 230, 110, 1, 'DECEMBER 2023', lt, tDe), (c, lt) => card(c, 'KHAN YOUNIS', lt, { at: tKh, x: 300, y: 230, px: 42, rot: -2, until: tSi }),
        (c, lt) => card(c, '620 BLOCKS', lt, { at: tSi, x: 300, y: 230, px: 48, rot: 2, bg: GOLD, until: 99 }),
        (c, lt) => { const a = out(seg(lt, tQR - .5, tQR)); if (a <= 0) return; const x = 1480, y = 560 + (1 - a) * 700; phone(c, x, y, 1.15, lt > tMa - .3 ? 'grid' : 'scan', lt); if (lt < tMa - .2 && lt > tQR) { c.strokeStyle = `rgba(80,255,120,.9)`; c.lineWidth = 4; const yy = y - 120 + ((lt - tQR) * 260) % 240; c.beginPath(); c.moveTo(x - 100, yy); c.lineTo(x + 100, yy); c.stroke(); }
          src(c, x, y + 290, .9, 'ISRAELI MILITARY MAP', lt, tMa - .2, 'israel'); }];
      S.D.sfx = [[tDe, 'pop', .2], [tKh, 'tension', .2], [tKh, 'thud', .25], [tSp, 'scrape', .2], ...[0, .4, .8, 1.2, 1.6].map(d => [tSi + d, 'tick', .14]), [tLe - .8, 'whoosh_soft', .3], [tLe + .5, 'paper', .35], [tQR - .5, 'whoosh_soft', .25], [tQR + .3, 'camera_shutter', .2], [tMa - .2, 'chime', .25]]; } },

  // 5.01 rooftop at sunset near the border: people hold phones high; signal bars flicker; loading wheel on the grid map
  { plate: 'rooftops', cam: { z: [1.25, 1.42], x: [1200, 1300], y: [880, 870] }, bed: [['wind_loop', .14], ['city_loop', .03]], light: { dir: 1, key: 'rgba(255,190,130,.2)' },
    init: S => { const tPa = at(S, 'paper'), tGr = at(S, 'ground'), tPo = at(S, 'power'), tSg = at(S, 'signal.'), tCl = at(S, 'climbed'), tEg = at(S, 'Egyptian'), tHo = at(S, 'holding'), tSk = at(S, 'sky.'), FL = 1250;
      S.D.live = [standLive('rooftops'), (c, lt) => { // border wall far away + dark power line + water tanks + flapping washing
        c.fillStyle = '#5a5458'; c.fillRect(1500, 990, 1060, 34); for (let x = 1520; x < 2560; x += 200) c.fillRect(x, 960, 16, 64); txt(c, 'BORDER', 2050, 975, 26, 'rgba(255,230,210,.55)', 'center', 'Oswald');
        c.strokeStyle = '#2a2228'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 700); c.quadraticCurveTo(1280, 820, 2560, 690); c.stroke(); c.fillStyle = '#2a2228'; c.fillRect(120, 650, 14, 520);
        for (const x of []) { c.fillStyle = '#3a3a44'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(x, 1010, 140, 170); c.strokeRect(x, 1010, 140, 170); c.beginPath(); c.ellipse(x + 70, 1010, 70, 14, 0, 0, 7); c.fill(); c.stroke(); }
        c.strokeStyle = '#3a3030'; c.lineWidth = 2; c.beginPath(); c.moveTo(500, 1000); c.lineTo(900, 1010); c.stroke(); for (let k = 0; k < 4; k++) { c.fillStyle = ['#c8462e', '#e8dcc4', '#3a6a8a', '#d8b84a'][k]; c.save(); c.translate(560 + k * 90, 1003 + k * 2); c.rotate(.12 * Math.sin(lt * 3 + k)); c.fillRect(-25, 0, 50, 70); c.restore(); }
        dust(c, lt, 30, '255,220,180', 0, 2560, 400, 800); }];
      S.D.figs = [
        { x: -250, y: FL, s: 2.0, ...CAST('MAN', 1), facing: 1, mood: 'sad', walk: { x0: -250, x1: 820, t0: tCl - 1.2, dur: 2.2 }, anim: (o, lt) => { if (lt > tHo - .3) { o.arms = PHONE_UP(lt, 1); o.hold = PHONE_HOLD(1.6); o.mood = 'focus'; } } },
        { x: 1240, y: FL, s: 1.92, ...CAST('WOMAN', 0), pose: 'stand', facing: 1, mood: 'sad', anim: (o, lt) => { o.lean = Math.sin(lt * 1.1) * 2; o.hold = PHONE_HOLD(1.6); o.arms = lt > tCl ? PHONE_UP(lt, 2) : () => ({ shR: 60, elR: -80, shL: 20, elL: -30 }); if (lt > tSg) o.mood = 'focus'; } },
        { x: 1620, y: FL, s: 1.4, ...CAST('BOY', 2), pose: 'stand', facing: -1, mood: 'neutral', anim: (o, lt) => { o.lean = Math.sin(lt * 1.4) * 2; if (lt > tHo) o.arms = () => ({ shL: 140, elL: -20, shR: 20, elR: -20 }); } }];
      S.D.over = [MAP(MAP40, { alpha: .8 }), (c, lt) => card(c, 'ON PAPER: PRECISE', lt, { at: tPa, x: 360, y: 200, px: 42, rot: -2, until: tGr }), (c, lt) => card(c, 'NO POWER · NO SIGNAL', lt, { at: tPo, x: 380, y: 200, px: 42, rot: 2, bg: '#e2342e', color: '#fff', until: tEg }),
        (c, lt) => card(c, 'ONE BAR', lt, { at: tEg, x: 300, y: 200, px: 48, rot: -2, bg: GOLD, until: 99 }),
        (c, lt) => { const a = out(seg(lt, tGr - .3, tGr + .2)) * (1 - seg(lt, tCl - .3, tCl)); if (a <= 0) return; c.save(); c.globalAlpha = a; phone(c, 1500, 440, .95, 'nosignal', lt); c.restore(); },
        (c, lt) => { const a = out(seg(lt, tSk - .6, tSk)); if (a <= 0) return; c.save(); c.globalAlpha = a; phone(c, 1500, 470, .85, 'nosignal', lt); c.restore(); }];
      S.D.sfx = [[tPa, 'paper', .2], [tPo, 'thud', .25], [tSg, 'tick', .2], [tSg + .6, 'tick', .15], [tCl - 1.2, 'footsteps', .3], [tHo, 'whoosh_soft', .2], [tSk, 'tick', .15], [tSk + .5, 'tick', .15]]; } },

  // 5.02 desk at night: order text vs map side by side, red != ; then NYT REPORT tag and a 2,000 LB bomb silhouette descends over a green SAFE block (no explosion)
  { plate: 'desk_night', cam: { z: [1.2, 1.36], x: [1240, 1320], y: [720, 730] }, bed: [['night_loop', .08], ['hum_loop', .06]], light: { dir: -1 },
    init: S => { const tRe = at(S, 'Reporters'), tTe = at(S, 'text'), tMa = at(S, 'map'), tMt = at(S, 'match.'), tNY = at(S, 'New'), tTw = at(S, 'two-thousand-pound'), tSo = at(S, 'south'), tSa = at(S, 'safe.');
      S.D.live = [standLive('desk_night'), (c, lt) => { lampLight(c, lt, 1280, 820, 1000); c.fillStyle = '#2a2a30'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(300, 980); c.lineTo(360, 700); c.lineTo(470, 640); c.stroke(); c.beginPath(); c.moveTo(420, 600); c.lineTo(540, 600); c.lineTo(500, 680); c.lineTo(460, 680); c.closePath(); c.fill(); c.stroke(); TW.glow(c, 480, 720, 160, '255,220,160', .5);
        cup(c, 2220, 1180); paperSheet(c, 640, 1200, 320, 200, .2);
        // left: order text
        const u1 = out(seg(lt, tRe - .2, tRe + .5)); if (u1 > 0) { c.save(); c.translate(820 - (1 - u1) * 900, 640); c.rotate(-.03); c.fillStyle = '#fbf8ef'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(-260, -330, 520, 660); c.strokeRect(-260, -330, 520, 660); txt(c, 'EVACUATION ORDER', 0, -280, 40, '#b02a22', 'center', 'Anton');
          ['LEAVE NOW:', 'BLOCKS 5, 6, 7', 'BLOCKS 9, 10', 'GO TO SHELTERS', 'IN THE WEST'].forEach((l, i) => { const hi = lt > tTe && i >= 1 && i <= 2; if (hi) { c.fillStyle = 'rgba(255,220,60,.6)'; c.fillRect(-220, -205 + i * 80, 440, 50); } txt(c, l, -220, -180 + i * 80, 38, INK, 'left', 'Oswald'); }); c.restore(); }
        // right: map with the same blocks green
        const u2 = out(seg(lt, tMa - .4, tMa + .3)); if (u2 > 0) { c.save(); c.translate(1760 + (1 - u2) * 900, 640); c.rotate(.03); c.fillStyle = '#fbf8ef'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(-260, -330, 520, 660); c.strokeRect(-260, -330, 520, 660);
          gaza(c, -110, -300, 240, { grid: 1, green: [[.3, .62, 1], [.4, .62, 1], [.5, .66, 1], [.3, .7, 1]] }); txt(c, 'BLOCKS 5-10: GREEN', 0, 300, 28, '#2a8a4a', 'center', 'Anton'); c.restore(); }
        // the bomb silhouette (an icon, no explosion) drops over a green SAFE block
        const bu = seg(lt, tTw - .2, tTw + 1.2); if (bu > 0 && u2 > 0) { const by = 120 + 440 * out(bu); c.save(); c.translate(1720, by); c.fillStyle = '#1e2026'; c.strokeStyle = '#aab'; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, 34, 90, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-34, -70); c.lineTo(-50, -120); c.lineTo(50, -120); c.lineTo(34, -70); c.fill(); c.stroke(); txt(c, '2,000 LB', 90, 0, 34, '#fff', 'left', 'Anton'); c.restore(); } }];
      S.D.over = [MAP(MAP40, { alpha: .8 }), (c, lt) => card(c, 'WHICH ONE IS RIGHT?', lt, { at: tRe, x: 420, y: 90, px: 42, rot: -2, until: tMt }),
        (c, lt) => { const a = pop(lt, tMt - .2, .35); if (a <= 0) return; const fl = .7 + .3 * Math.sin(lt * 12); c.save(); c.translate(960, 470); c.scale(a, a); c.globalAlpha = lt < tMt + 1.5 ? fl : 1; c.fillStyle = '#e2342e'; c.fillRect(-80, -40, 160, 24); c.fillRect(-80, 16, 160, 24); c.save(); c.rotate(.5); c.fillRect(-12, -110, 24, 220); c.restore(); c.restore(); },
        (c, lt) => card(c, 'TEXT vs MAP', lt, { at: tMt, x: 380, y: 90, px: 48, rot: 2, bg: '#e2342e', color: '#fff', until: tNY }),
        (c, lt) => src(c, 960, 110, 1, 'NYT REPORT', lt, tNY - .1, 'neutral'), (c, lt) => card(c, "'SAFE' AREAS", lt, { at: tSa - .3, x: 380, y: 210, px: 44, rot: -2, bg: '#2a8a4a', color: '#fff', until: 99 })];
      S.D.sfx = [[tRe - .2, 'whoosh_soft', .3], [tRe + .4, 'paper', .3], [tTe, 'scrape', .2], [tMa - .4, 'whoosh_soft', .3], [tMa + .3, 'paper', .3], [tMt - .2, 'hit', .3], [tNY, 'pop', .2], [tTw - .2, 'whoosh', .3], [tTw + 1, 'thud', .35], [tSo, 'tension', .2], [tSa, 'drum', .2]]; } },

  // 5.03 board game: blocks flip red north to south; counters slide south; Rafah 275,000 -> 1,000,000+; tents fill the gaps
  { plate: 'map_table', cam: { z: [1.2, 1.4], x: [1380, 1300], y: [760, 800] }, bed: [['hum_loop', .08], ['wind_loop', .04]], light: { dir: -1 },
    init: S => { const tBl = at(S, 'Block'), tPu = at(S, 'pushed'), tCo = at(S, 'counters'), tRa = at(S, 'Rafah'), tTw = at(S, 'two'), tWa = at(S, 'war.'), tEa = at(S, 'early'), tMi = at(S, 'million'), tCr = at(S, 'crammed'), MX = 1080, MY = 240, MW = 400;
      S.D.live = [standLive('map_table'), (c, lt) => { lampLight(c, lt, 1300, 700, 900); paperSheet(c, 2100, 400, 300, 220, -.1); cup(c, 520, 300);
        c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(MX - 290, MY - 20, 880, MW * GH + 60); const red = io(seg(lt, tBl, tMi)) * .78; gaza(c, MX, MY, MW, { grid: 1, red, labels: true });
        // counters (pawns) slide south with the red line
        for (let k = 0; k < 14; k++) { const fx = .3 + (k % 5) * .1, fy0 = .08 + (k % 7) * .07, fy = Math.max(fy0, Math.min(.9, red + .04 + (k % 4) * .025)); const y = MY + fy * MW * GH, x = MX + fx * MW + Math.sin(k * 3) * 20; c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(x + 4, y + 6, 18, 8, 0, 0, 7); c.fill(); c.fillStyle = ['#2a6ac8', '#e8a83a', '#3aa060', '#c8462e'][k % 4]; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(x, y - 22, 12, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x - 16, y); c.lineTo(x - 6, y - 14); c.lineTo(x + 6, y - 14); c.lineTo(x + 16, y); c.closePath(); c.fill(); c.stroke(); }
        // tents fill Rafah
        const [rx, ry] = gp(MX, MY, MW, 'rafah'); const nt = Math.floor(22 * seg(lt, tEa, tCr + .5)); for (let k = 0; k < nt; k++) tent(c, rx - 150 + (k % 8) * 42 + (Math.floor(k / 8) % 2) * 20, ry - 40 + Math.floor(k / 8) * 34, .42, ['#e8e2d2', '#c8d4dc', '#e0c8a8'][k % 3]);
        if (lt > tRa) { c.strokeStyle = '#ffd23a'; c.lineWidth = 6; c.beginPath(); c.arc(rx, ry, 120 + 6 * Math.sin(lt * 4), 0, 7); c.stroke(); } dust(c, lt, 20, '255,230,190', 500, 1600, 200, 1000); }];
      S.D.over = [MAP(lt => ({ text: lt > tPu ? 'PUSHED SOUTH' : 'CUT INTO PIECES', greyTo: .35 + .3 * io(seg(lt, tPu, tPu + 1.2)), flash: tPu })),
        (c, lt) => card(c, 'BLOCK BY BLOCK', lt, { at: tBl, x: 360, y: 200, px: 44, rot: -2, until: tRa }),
        (c, lt) => { const a = pop(lt, tRa, .35); if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(14,16,22,.85)'; rr(c, 120, 150, 520, 220, 16); c.fill(); txt(c, 'RAFAH', 380, 190, 34, '#ffd23a', 'center', 'Anton');
          const v = lt < tEa ? 275000 * out(seg(lt, tTw - .2, tWa)) : 275000 + 725000 * seg(lt, tEa, tMi + .3); if (lt > tMi + .3) txt(c, '1,000,000+', 380, 272, 72, '#fff', 'center', 'Anton'); else JD.counter(c, 380, 270, 72, Math.round(v / 1000) * 1000); txt(c, lt < tEa ? 'BEFORE THE WAR' : 'EARLY 2024', 380, 340, 26, '#cfd3da', 'center', 'Oswald'); c.restore(); }];
      S.D.sfx = [[tBl, 'tick', .2], [tBl + .5, 'tick', .2], [tPu, 'scrape', .25], [tCo, 'tick', .25], [tCo + .3, 'tick', .2], [tCo + .6, 'tick', .2], [tRa, 'pop', .25], [tTw, 'coins', .1], [tEa, 'tension', .2], [tMi, 'thud', .3], [tCr, 'crowd_loop', .1]]; } },

  // 5.04 desert camp fence at night: floodlights sweep; empty blindfolds sway on the wire; folded clothes by the fence; TV 'LEAKED FOOTAGE' + gavel 'SOLDIERS CHARGED'
  { plate: 'camp_night', cam: { z: [1.2, 1.36], x: [1200, 1300], y: [800, 790] }, bed: [['wind_loop', .14], ['night_loop', .08]], light: { dir: 1, key: 'rgba(200,220,255,.14)' },
    init: S => { const tDe = at(S, 'detained'), tSt = at(S, 'stripped'), tBl = at(S, 'blindfolded'), tCa = at(S, 'camps'), tLe = at(S, 'Leaked'), tSd = at(S, 'Sde'), tSo = at(S, 'soldiers'), tCh = at(S, 'charged'), FL = 1130;
      S.D.live = [standLive('camp_night'), (c, lt) => { for (const [x, ph] of [[500, 0], [2100, 2]]) { const sw = Math.sin(lt * .7 + ph) * 400; c.save(); c.globalAlpha = .14; c.fillStyle = '#e8f0ff'; c.beginPath(); c.moveTo(x - 20, 420); c.lineTo(x + 20, 420); c.lineTo(x + sw + 300, FL + 200); c.lineTo(x + sw - 300, FL + 200); c.fill(); c.restore(); c.fillStyle = '#2a2e36'; c.fillRect(x - 8, 420, 16, FL - 420); TW.glow(c, x, 420, 120, '230,240,255', .7); }
        fenceFB(c, 0, 2560, FL, 420, lt); // blindfolds hang on the top wire (appear one by one from 'blindfolded')
        const nb = Math.floor(9 * seg(lt, tBl - .4, tBl + 1.4)); for (let k = 0; k < nb; k++) { const x = 380 + k * 210, y = FL - 420 - 10; c.save(); c.translate(x, y); c.rotate(.15 * Math.sin(lt * 2 + k)); TW.glow(c, 0, 60, 90, '230,240,255', .25); c.fillStyle = '#f2efe6'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(-30, -12, 60, 22); c.strokeRect(-30, -12, 60, 22); c.fillRect(-20, 10, 18, 140); c.strokeRect(-20, 10, 18, 140); c.fillRect(4, 10, 18, 110); c.strokeRect(4, 10, 18, 110); c.restore(); }
        // folded clothes and sandals at the foot of the fence (from 'stripped')
        const nc = Math.floor(5 * seg(lt, tSt - .3, tSt + 1)); for (let k = 0; k < nc; k++) { const x = 600 + k * 330; c.fillStyle = ['#6a6a5a', '#8a7a6a', '#5a6a7a', '#7a5a4a', '#6a7a6a'][k]; c.strokeStyle = INK; c.lineWidth = 3; rr(c, x, FL + 40, 110, 34, 6); c.fill(); c.stroke(); c.fillStyle = '#3a3028'; c.fillRect(x + 130, FL + 60, 30, 12); c.fillRect(x + 166, FL + 62, 30, 12); }
        dust(c, lt, 30, '220,230,255', 0, 2560, 300, 900); }];
      S.D.over = [MAP(MAP30, { alpha: .8 }), (c, lt) => card(c, 'DETAINED', lt, { at: tDe, x: 300, y: 200, px: 48, rot: -2, until: tCa + 1 }), (c, lt) => card(c, 'TAKEN TO CAMPS IN ISRAEL', lt, { at: tCa, x: 440, y: 200, px: 40, rot: 2, until: tLe }),
        (c, lt) => { const a = out(seg(lt, tLe - .3, tLe + .2)); if (a <= 0) return; const x = 960, y = 460 + (1 - a) * 500; c.save(); c.fillStyle = '#1a1a1e'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, x - 300, y - 190, 600, 380, 16); c.fill(); c.stroke(); c.fillStyle = '#20242a'; c.fillRect(x - 270, y - 160, 540, 320);
          for (let k = 0; k < 400; k++) { const v = (Math.sin(k * 91.3 + Math.floor(lt * 20) * 7.1) + 1) * 60 + 40; c.fillStyle = `rgb(${v},${v},${v})`; c.fillRect(x - 270 + (k * 37) % 540, y - 160 + ((k * 53) % 320), 14, 8); }
          c.fillStyle = 'rgba(0,0,0,.75)'; c.fillRect(x - 230, y - 40, 460, 80); txt(c, 'LEAKED FOOTAGE', x, y + 2, 48, '#fff', 'center', 'Anton'); c.restore(); src(c, x, y + 240, .9, 'ISRAELI CHANNEL 12', lt, tLe + .2, 'neutral'); },
        (c, lt) => card(c, 'SDE TEIMAN', lt, { at: tSd, x: 300, y: 200, px: 48, rot: -2, bg: GOLD, until: 99 }),
        (c, lt) => { if (lt < tSo) return; card(c, 'SOLDIERS CHARGED', lt, { at: tCh, x: 1560, y: 560, px: 40, rot: 2, bg: '#e2342e', color: '#fff', until: 99 }); }];
      S.D.sfx = [[tDe, 'tension', .2], [tSt, 'paper', .15], [tBl, 'wind_loop', .05], [tBl + .3, 'scrape', .15], [tCa, 'drum', .2], [tLe - .3, 'whoosh_soft', .3], [tLe, 'hum_loop', .1], [tSd, 'pop', .2], [tCh, 'stamp', .35], [tCh + .05, 'thud', .3]]; } },

  // 5.05 The Hague: wood courtroom, judges as silhouettes; 'ICJ ORDER · 26 JAN 2024'; then a blue aid tent 'UNRWA', 12 staff badges turn red; ISRAEL SAYS
  { plate: 'courtroom', cam: { z: [1.15, 1.32], x: [1280, 1200], y: [740, 720] }, bed: [['office_loop', .06], ['hum_loop', .06]], light: { dir: 1 },
    init: S => { const tJa = at(S, 'January'), tCo = at(S, 'court'), tOr = at(S, 'ordered'), tGe = at(S, 'genocide'), tSA = at(S, 'South'), tWi = at(S, 'Within'), tAc = at(S, 'accused'), tTw = at(S, 'twelve'), tUN = at(S, 'UNRWA'), tSe = at(S, 'seventh');
      S.D.live = [(c, lt) => { // paint over the US flags and the seal of the LJ plate (no flags / symbols)
        c.fillStyle = '#7a5434'; c.fillRect(1020, 330, 160, 400); c.fillRect(1380 + 0, 330, 240, 400); c.fillRect(1600, 330, 170, 400); c.fillStyle = '#e8e0cc'; c.fillRect(1180, 130, 200, 180);
        c.fillStyle = '#6a4a2e'; for (const x of [1060, 1640]) c.fillRect(x, 340, 90, 380); c.strokeStyle = 'rgba(40,24,12,.6)'; c.lineWidth = 4; for (const x of [1060, 1640]) c.strokeRect(x, 340, 90, 380);
        txt(c, 'INTERNATIONAL COURT OF JUSTICE', 1280, 220, 44, '#5a4028', 'center', 'SourceSerif');
        // judges: solid dark silhouettes behind the bench
        for (let k = 0; k < 7; k++) { const x = 920 + k * 120, y = 640 + Math.sin(lt * .8 + k) * 2; c.fillStyle = '#1a1416'; c.beginPath(); c.arc(x, y - 70, 30, 0, 7); c.fill(); c.beginPath(); c.moveTo(x - 50, y + 30); c.quadraticCurveTo(x, y - 60, x + 50, y + 30); c.fill(); }
        c.fillStyle = '#8a6440'; c.fillRect(840, 650, 880, 90); c.strokeStyle = '#4a3018'; c.lineWidth = 4; c.strokeRect(840, 650, 880, 90); TW.glow(c, 1280, 600, 700, '255,220,170', .14); dust(c, lt, 24, '255,230,200', 400, 1800, 200, 800);
        LJ.gavel(c, 1280, 650, 1.3, out(seg(lt, tOr - .3, tOr))); }];
      S.D.over = [MAP(MAP30, { alpha: .8 }), (c, lt) => datetag(c, 240, 110, 1, '26 JANUARY 2024', lt, tJa, tWi), (c, lt) => card(c, 'THE HAGUE', lt, { at: tCo, x: 300, y: 220, px: 44, rot: -2, until: tWi }),
        (c, lt) => { const a = out(seg(lt, tOr, tOr + .4)) * (1 - seg(lt, tWi - .3, tWi)); if (a > 0) docCard(c, 960, 520, 1.05 * a, 'ICJ ORDER · 26 JAN 2024', ['PREVENT ACTS OF GENOCIDE', 'IN GAZA', lt > tSA ? 'CASE: SOUTH AFRICA v ISRAEL' : ''], '', a); },
        // aid tent panel with 12 badges turning red
        (c, lt) => { const a = out(seg(lt, tWi - .3, tWi + .3)); if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(12,14,20,.9)'; rr(c, 260, 230 + (1 - a) * 300, 1400, 560, 20); c.fill(); c.translate(0, (1 - a) * 300);
          c.fillStyle = '#3a78c8'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(380, 680); c.lineTo(560, 330); c.lineTo(740, 680); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#20406a'; c.beginPath(); c.moveTo(520, 680); c.lineTo(560, 560); c.lineTo(600, 680); c.fill(); txt(c, 'UNRWA', 560, 500, 46, '#fff', 'center', 'Anton');
          for (let k = 0; k < 12; k++) { const x = 860 + (k % 6) * 120, y = 400 + Math.floor(k / 6) * 190, r = lt > tTw + k * .12; c.fillStyle = r ? '#d0342e' : '#e8ecf2'; c.strokeStyle = INK; c.lineWidth = 3; rr(c, x - 45, y - 60, 90, 120, 10); c.fill(); c.stroke(); c.fillStyle = r ? '#7a1a16' : '#9aa4b4'; c.beginPath(); c.arc(x, y - 18, 20, 0, 7); c.fill(); c.fillRect(x - 28, y + 14, 56, 30); }
          txt(c, '12 STAFF ACCUSED', 1220, 740, 40, '#ff6a5a', 'center', 'Anton'); c.restore(); src(c, 960, 860, 1, 'ISRAEL SAYS', lt, tAc, 'israel'); },
        (c, lt) => card(c, 'JOINED 7 OCTOBER ATTACK?', lt, { at: tSe, x: 960, y: 140, px: 40, rot: -1, bg: GOLD, until: 99 })];
      S.D.sfx = [[tJa, 'pop', .2], [tOr - .3, 'whoosh_soft', .2], [tOr, 'hit', .35], [tGe, 'drum', .2], [tSA, 'paper', .2], [tWi - .3, 'whoosh', .3], [tAc, 'pop', .25], ...Array.from({ length: 12 }, (_, k) => [tTw + k * .12, 'tick', .14]), [tSe, 'tension', .2]]; } },

  // 5.06 office: donor funding folders US / UK / OTHERS padlocked; UN inquiry card; UK padlock opens JULY 2024; vote board lights BAN
  { plate: 'office', cam: { z: [1.3, 1.46], x: [1280, 1360], y: [880, 870] }, bed: [['office_loop', .1]], light: { dir: -1, key: 'rgba(200,220,255,.12)' },
    init: S => { const tUS = at(S, 'US'), tUK = at(S, 'UK'), tDo = at(S, 'donors'), tPa = at(S, 'paused'), tIn = at(S, 'inquiry'), tNi = at(S, 'nine'), tFi = at(S, 'fired'), tBr = at(S, 'Britain'), tRe = at(S, 'restored'), tPl = at(S, 'parliament'), tBa = at(S, 'ban'), FL = 1340, TY = 1060;
      const pig = (c, x, y, s, label, lockA, openA) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(-116, -150, 240, 154); c.fillStyle = '#c9a86a'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-120, -170); c.lineTo(-40, -170); c.lineTo(-25, -155); c.lineTo(-25, -150); c.lineTo(-120, -150); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#d8b878'; c.fillRect(-120, -152, 240, 152); c.strokeRect(-120, -152, 240, 152); c.fillStyle = '#f6f1e2'; c.fillRect(-80, -120, 160, 66); c.strokeRect(-80, -120, 160, 66); txt(c, label, 0, -85, 44, INK, 'center', 'Anton'); txt(c, 'FUNDING', 0, -30, 26, '#4a3a20', 'center', 'Oswald'); c.restore(); if (lockA > 0) padlock(c, x, y - 140 * s, s * lockA, openA); };
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(10,14,30,.25)'; c.fillRect(0, 0, 2560, 1440); // vote board on the back wall
        const va = out(seg(lt, tPl - .4, tPl + .2)); if (va > 0) { c.save(); c.globalAlpha = va; c.fillStyle = '#121418'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, 1040, 400, 640, 440, 12); c.fill(); c.stroke(); txt(c, 'PARLIAMENT VOTE', 1360, 450, 36, '#cfd3da', 'center', 'Anton');
          const n = 60, on = Math.floor(n * seg(lt, tPl, tBa)); for (let k = 0; k < n; k++) { c.fillStyle = k < on ? (k % 7 === 3 ? '#e04040' : '#4ad86a') : 'rgba(255,255,255,.1)'; c.beginPath(); c.arc(1100 + (k % 12) * 47, 510 + Math.floor(k / 12) * 46, 15, 0, 7); c.fill(); } if (lt > tBa) txt(c, 'BAN UNRWA', 1360, 790, 52, Math.sin(lt * 8) > 0 ? '#ff5a4a' : '#fff', 'center', 'Anton'); c.restore(); }
        c.fillStyle = '#4a3624'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, 300, TY, 1500, 40, 6); c.fill(); c.stroke(); c.fillRect(340, TY + 40, 30, FL - TY - 40); c.fillRect(1730, TY + 40, 30, FL - TY - 40);
        [['US', tUS], ['UK', tUK], ['+12', tDo]].forEach(([l, t0], i) => { const a = pop(lt, t0 - .2, .35); if (a <= 0) return; const lockA = pop(lt, tPa + i * .25, .3), openA = l === 'UK' ? out(seg(lt, tRe, tRe + .5)) : 0; pig(c, 560 + i * 420, TY, .95 * a, l, lockA, openA); }); }];
      S.D.figs = [{ x: 2700, y: FL, s: 2.0, ...CAST('WOMAN', 3), facing: -1, mood: 'sad', walk: { x0: 2700, x1: 1950, t0: .1, dur: 2.0 }, anim: (o, lt) => { o.lean = Math.sin(lt * 1.2) * 2; if (lt > tIn && lt < tBr) o.pose = 'present'; else if (lt > 2.2) o.pose = 'stand'; } }];
      S.D.over = [MAP(MAP30, { alpha: .8 }), (c, lt) => card(c, 'FUNDING PAUSED', lt, { at: tPa, x: 360, y: 200, px: 48, rot: -2, bg: '#e2342e', color: '#fff', until: tIn }),
        (c, lt) => { const a = out(seg(lt, tIn - .2, tIn + .3)) * (1 - seg(lt, tBr - .3, tBr)); if (a > 0) { docCard(c, 1100, 430, .95, 'UN INQUIRY', ['9 MAY HAVE BEEN INVOLVED', 'DISMISSED'], lt > tFi ? 'FIRED' : '', a); src(c, 1300, 300, .9, 'UN', lt, tIn, 'un'); } },
        (c, lt) => datetag(c, 300, 200, 1, 'UK: RESTORED · JULY 2024', lt, tRe, tPl), (c, lt) => card(c, 'UNRWA BANNED', lt, { at: tBa, x: 360, y: 200, px: 48, rot: 2, bg: '#e2342e', color: '#fff', until: 99 })];
      S.D.sfx = [[.1, 'footsteps', .3], [tUS - .2, 'pop', .2], [tUK - .2, 'pop', .2], [tDo - .2, 'pop', .2], [tPa, 'stamp', .3], [tPa + .25, 'stamp', .25], [tPa + .5, 'stamp', .25], [tIn, 'paper', .3], [tFi, 'stamp', .35], [tRe, 'chime', .2], [tRe + .1, 'creak', .2], [tPl, 'tick', .15], [tPl + .5, 'tick', .15], [tBa, 'thud', .35]]; } },

  // 5.07 grey beach: cargo planes drop pallets on parachutes; one stays closed (cut away before landing); people wade towards floating parcels; UN: FAMINE WARNING
  { plate: 'beach_grey', cam: { z: [1.12, 1.28], x: [1280, 1200], y: [760, 800] }, bed: [['ocean_loop', .18], ['wind_loop', .08]], light: { dir: -1, key: 'rgba(220,225,235,.12)' },
    init: S => { const tSp = at(S, 'spring'), tUN = at(S, 'UN'), tFa = at(S, 'famine.'), tPl = at(S, 'Planes'), tPa = at(S, 'parachute.'), tFl = at(S, 'failed'), tFi = at(S, 'five'), tOt = at(S, 'Others'), tDr = at(S, 'drowned'), tSe = at(S, 'sea.'), FL = 1300;
      S.D.live = [standLive('beach_grey'), (c, lt) => { // plane silhouettes cross high
        for (let k = 0; k < 2; k++) { const u = seg(lt, tPl - 1 + k * .8, tPl + 6 + k * .8); if (u <= 0 || u >= 1) continue; const x = -300 + 3200 * u, y = 160 + k * 70; c.save(); c.translate(x, y); c.fillStyle = '#3a3e46'; c.beginPath(); c.ellipse(0, 0, 150, 26, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-20, 0); c.lineTo(40, -110); c.lineTo(70, -110); c.lineTo(40, 0); c.lineTo(70, 110); c.lineTo(40, 110); c.closePath(); c.fill(); c.fillRect(-150, -60, 26, 60); c.restore(); }
        // pallets on parachutes: drop from the plane line, float down and drift
        for (let k = 0; k < 5; k++) { const t0 = tPl + .4 + k * .5, u = seg(lt, t0, t0 + 9); if (u <= 0) continue; const x0 = 500 + k * 380, x = x0 + Math.sin(lt * .6 + k) * 40 + u * 120, y = 220 + u * 520; parachute(c, x, y, 1.1, Math.min(1, (lt - t0) * 1.5), Math.sin(lt * 1.2 + k) * .08); }
        // the failed chute: streams and falls fast, fades out well above the ground (cut away)
        { const t0 = tFl - .8, u = seg(lt, t0, t0 + 1.4); if (u > 0 && u < 1) { c.save(); c.globalAlpha = 1 - seg(u, .7, 1); parachute(c, 1900, 240 + 380 * u * u, 1.1, 0, .05 * Math.sin(lt * 20)); c.restore(); } }
        // floating parcels on the sea
        for (let k = 0; k < 4; k++) { const x = 1500 + k * 260, y = 880 + k * 30 + Math.sin(lt * 1.5 + k) * 8; c.fillStyle = '#a07848'; c.strokeStyle = INK; c.lineWidth = 3; c.save(); c.translate(x, y); c.rotate(Math.sin(lt + k) * .1); c.fillRect(-30, -20, 60, 30); c.strokeRect(-30, -20, 60, 30); c.restore(); } }];
      S.D.figs = [
        { x: 200, y: FL, s: 1.9, ...CAST('MAN', 4), facing: 1, mood: 'sad', walk: { x0: 200, x1: 1400, t0: tOt - 1.5, dur: 3.2 } },
        { x: 600, y: FL + 20, s: 1.9, ...CAST('MAN', 5), facing: 1, mood: 'sad', walk: { x0: -200, x1: 1100, t0: tOt - .8, dur: 3.0 } },
        { x: 760, y: FL + 40, s: 1.92, ...CAST('WOMAN', 2), pose: 'stand', facing: 1, mood: 'sad', anim: (o, lt) => { o.lean = Math.sin(lt * 1.1) * 2; if (lt > tPa) { o.arms = () => ({ shR: 130, elR: -30, shL: 20, elL: -30 }); } } }];
      S.D.front = [(c, lt) => { for (let k = 0; k < 0; k++) { c.strokeStyle = 'rgba(240,245,250,.6)'; c.lineWidth = 5; c.beginPath(); for (let x = 0; x <= 2560; x += 40) c.lineTo(x, 1200 + k * 10 + Math.sin(x * .008 + lt * 2 + k) * 8); c.stroke(); } }];
      S.D.over = [MAP(MAP30, { alpha: .8 }), (c, lt) => datetag(c, 230, 110, 1, 'SPRING 2024', lt, tSp), (c, lt) => src(c, 400, 230, 1, 'UN: FAMINE WARNING', lt, tUN, 'un', tPl + 2),
        (c, lt) => card(c, 'FOOD FROM THE SKY', lt, { at: tPl, x: 360, y: 230, px: 44, rot: -2, bg: GOLD, until: tFl }), (c, lt) => card(c, 'CHUTES FAILED: 5 KILLED', lt, { at: tFi, x: 400, y: 230, px: 42, rot: 2, bg: '#3a3e46', color: '#fff', until: tDr }),
        (c, lt) => card(c, 'OTHERS DROWNED', lt, { at: tDr, x: 360, y: 230, px: 44, rot: -2, bg: '#3a3e46', color: '#fff', until: 99 })];
      S.D.sfx = [[tSp, 'pop', .15], [tUN, 'pop', .2], [tFa, 'tension', .2], [tPl - 1, 'drone', .3], [tPl + .4, 'whoosh_soft', .25], [tPa, 'whoosh_soft', .25], [tFl - .8, 'whoosh', .3], [tFi, 'heartbeat', .2], [tOt - 1.5, 'run_steps', .2], [tDr, 'swell', .2], [tSe, 'ocean_loop', .08]]; } },

  // 5.08 map: hundreds of small blue aid dots wink out; four big orange hubs appear (three far south); GHF
  { plate: 'map_table', cam: { z: [1.22, 1.4], x: [1260, 1200], y: [700, 820] }, bed: [['hum_loop', .08]], light: { dir: 1 },
    init: S => { const tMa = at(S, 'May'), tNe = at(S, 'new'), tGa = at(S, 'Gaza'), tTo = at(S, 'took'), tIn = at(S, 'Instead'), tHu = at(S, 'hundreds'), tFo = at(S, 'four'), tFa = at(S, 'far'), MX = 1060, MY = 240, MW = 400;
      const HUBS = [[.58, .34], [.38, .86], [.46, .9], [.3, .82]];
      S.D.live = [standLive('map_table'), (c, lt) => { lampLight(c, lt, 1200, 700, 900); cup(c, 2150, 1150); paperSheet(c, 500, 1150, 280, 200, .2); c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(MX - 290, MY - 20, 880, MW * GH + 60);
        gaza(c, MX, MY, MW, { labels: true, grid: .0 }); const h = MW * GH, off = seg(lt, tIn, tFo - .2);
        for (let k = 0; k < 160; k++) { const fx = .1 + ((k * 0.618) % 1) * .8, fy = .04 + ((k * 0.3819 * 7) % 1) * .9; if (!(k / 160 > off)) continue; c.save(); c.beginPath(); gpath(c, MX, MY, MW); c.clip(); const tw = .7 + .3 * Math.sin(lt * 3 + k); c.fillStyle = `rgba(60,140,230,${tw})`; c.beginPath(); c.arc(MX + fx * MW, MY + fy * h, 9, 0, 7); c.fill(); c.restore(); }
        HUBS.forEach(([fx, fy], i) => { const a = pop(lt, tFo + i * .3, .35); if (a <= 0) return; const x = MX + fx * MW, y = MY + fy * h; TW.glow(c, x, y, 90, '255,150,40', .6); c.fillStyle = '#f08a2a'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.arc(x, y, 30 * a, 0, 7); c.fill(); c.stroke(); });
        if (lt > tFa) { const [rx, ry] = gp(MX, MY, MW, 'rafah'); c.strokeStyle = '#ffd23a'; c.lineWidth = 6; c.beginPath(); c.arc(rx + 20, ry, 130 + 6 * Math.sin(lt * 4), 0, 7); c.stroke(); } }];
      S.D.over = [MAP(MAP30, { alpha: .8 }), (c, lt) => datetag(c, 230, 110, 1, 'MAY 2025', lt, tMa), (c, lt) => card(c, 'GAZA HUMANITARIAN FOUNDATION (GHF)', lt, { at: tGa, x: 520, y: 230, px: 36, rot: -1, until: tIn }),
        (c, lt) => card(c, 'US-REGISTERED', lt, { at: tNe, x: 300, y: 330, px: 34, rot: 2, bg: GOLD, until: tIn }),
        (c, lt) => { const a = pop(lt, tHu, .35); if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(14,16,22,.85)'; rr(c, 120, 230, 420, 170, 16); c.fill(); const v = lt < tFo ? 400 * (1 - .9 * seg(lt, tHu, tFo)) : 4; JD.counter(c, 330, 300, 80, Math.round(v)); txt(c, lt < tFo ? 'UN AID POINTS' : 'GHF SITES', 330, 370, 28, lt < tFo ? '#8ac0ff' : '#f0a85a', 'center', 'Anton'); c.restore(); },
        (c, lt) => card(c, '400 → 4', lt, { at: tFo + .3, x: 330, y: 470, px: 48, rot: -2, bg: '#f08a2a', color: '#fff', until: 99 })];
      S.D.sfx = [[tMa, 'pop', .2], [tGa, 'paper', .2], [tTo, 'stamp', .25], [tIn, 'tick', .15], [tIn + .4, 'tick', .15], [tHu, 'tick', .15], [tHu + .4, 'tick', .15], ...[0, .3, .6, .9].map(d => [tFo + d, 'thud', .3]), [tFa, 'tension', .15]]; } },

  // 5.09 food hub at dawn: resignation letter slides 'I RESIGN'; long queue behind barriers; UN / ISRAEL tags; gate padlocked 'CLOSED'
  { plate: 'food_hub', cam: { z: [1.2, 1.36], x: [1300, 1400], y: [860, 850] }, bed: [['crowd_loop', .06], ['wind_loop', .1]], light: { dir: -1, key: 'rgba(255,200,150,.16)' },
    init: S => { const tDi = at(S, 'director'), tQu = at(S, 'quit'), tPr = at(S, 'principles.'), tUN = at(S, 'UN'), tWa = at(S, 'waiting'), tIs = at(S, 'Israel'), tWr = at(S, 'warning'), tFo = at(S, 'foundation'), tSh = at(S, 'shut'), tCe = at(S, 'ceasefire.'), FL = 1250;
      S.D.live = [standLive('food_hub'), (c, lt) => { // barriers lining the queue + gate
        c.fillStyle = '#8a8e96'; c.strokeStyle = INK; c.lineWidth = 3; for (let x = 120; x < 1600; x += 150) { c.fillRect(x, FL + 40, 140, 10); c.strokeRect(x, FL + 40, 140, 10); c.fillRect(x + 8, FL - 120, 8, 170); c.fillRect(x, FL - 120, 140, 8); }
        fenceFB(c, 1620, 2560, FL + 40, 320, lt); c.fillStyle = '#5a5e66'; c.fillRect(1640, FL - 300, 20, 340); c.fillRect(1960, FL - 300, 20, 340);
        const gs = io(seg(lt, tSh - .4, tSh + .4)); c.strokeStyle = '#6a6e76'; c.lineWidth = 5; for (let x = 1660; x < 1660 + 300 * Math.max(.05, gs); x += 30) { c.beginPath(); c.moveTo(x, FL + 40); c.lineTo(x, FL - 280); c.stroke(); }
        if (lt > tSh + .3) { padlock(c, 1960, FL - 120, 1.2, 0); } dust(c, lt, 30, '255,230,200', 0, 2560, 500, 800); }];
      S.D.figs = [0, 1, 2, 3, 4].map(k => ({ x: 1450 - k * 260, y: FL, s: 1.85 - (k % 2) * .05, ...CAST(k % 2 ? 'WOMAN' : 'MAN', k), facing: 1, mood: 'sad', walk: { x0: -400 - k * 260, x1: 1450 - k * 260, t0: tPr - 3 + k * .15, dur: 3.2 },
        anim: (o, lt) => { if (lt > tPr + .5) { const sh = Math.max(0, Math.sin((lt - tPr) * .5 - k * .4)); o.x += sh * 8; o.lean = Math.sin(lt * 1.1 + k) * 2; } if (lt > tSh) o.mood = 'sad'; } }));
      S.D.over = [MAP(MAP30, { alpha: .8 }),
        (c, lt) => { const a = out(seg(lt, tDi - .4, tDi + .2)) * (1 - seg(lt, tPr + .3, tPr + .7)); if (a <= 0) return; c.save(); c.translate(380 - (1 - a) * 900, 235); c.scale(.5, .5); c.rotate(-.04); c.fillStyle = '#fbf8ef'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(-300, -300, 600, 560); c.strokeRect(-300, -300, 600, 560);
          txt(c, 'GHF · DIRECTOR', -260, -250, 30, '#6a6a7a', 'left', 'Oswald'); txt(c, "'I RESIGN'", 0, -150, 80, '#b02a22', 'center', 'Anton'); ['Cannot follow the', 'humanitarian principles', 'of humanity, neutrality,', 'impartiality, independence.'].forEach((l, i) => txt(c, l, -260, -40 + i * 50, 34, INK, 'left', 'Caveat')); c.restore(); src(c, 380, 410, .9, 'GHF DIRECTOR, MAY 2025', lt, tQu, 'neutral', tPr + .7); },
        (c, lt) => card(c, 'THE QUEUE', lt, { at: tPr + .4, x: 300, y: 200, px: 48, rot: -2, bg: GOLD, until: tUN }),
        (c, lt) => src(c, 600, 200, 1, 'UN: HUNDREDS KILLED NEAR SITES', lt, tUN, 'un'), (c, lt) => src(c, 600, 290, 1, 'ISRAEL SAYS: WARNING SHOTS', lt, tIs, 'israel'),
        (c, lt) => card(c, 'CLOSED · NOV 2025', lt, { at: tSh + .3, x: 1500, y: 440, px: 46, rot: 2, bg: '#3a3e46', color: '#fff', until: 99 })];
      S.D.sfx = [[tDi - .4, 'whoosh_soft', .3], [tDi, 'paper', .3], [tQu, 'paper_tear', .2], [tPr - 3, 'footsteps', .3], [tPr, 'crowd_loop', .08], [tUN, 'pop', .2], [tWa, 'tension', .15], [tIs, 'pop', .2], [tSh - .4, 'creak', .3], [tSh + .3, 'stamp', .3], [tCe, 'thud', .25]]; } },
];
