// Gaza (GZ) kit: cast + props + THE MAP device + source tags for "How Gaza Was Changed Forever". Loaded after pr_kit, wn_kit, jd_kit, lt_kit, ks_kit, lj_kit. window.GZ.
// EDITORIAL: generic stylised people only (no likenesses); officials/soldiers = faceless flat silhouettes; no flags, no logos, no weapons aimed at people, no gore.
// CAST (each returns { look }; spread into a figure: { x, y, s, ...GZ.FATHER(), pose, mood, t }). Figure anchor = feet (bottom-centre), adult ~250 px tall at s 1 (~600 px at s 2.4).
//   GZ.FATHER()     tired father: short dark hair, short beard, tan skin, grey-olive shirt, dark trousers
//   GZ.MOTHER()     mother: dark-blue headscarf (look.gz.scarf), long plum cardigan, dark long skirt-legs
//   GZ.BOY()        boy ~10 (pr.scale .72): messy dark hair, faded red tee
//   GZ.GIRL()       girl ~7 (pr.scale .64): long dark hair, yellow cardigan
//   GZ.GRANDMA()    grandmother: white scarf, dark shawl-coloured long cardigan, glasses (scale .95)
//   GZ.MAN(k)       k 0..5 generic men: varied olive/tan skin, beard/stubble, modest shirts/jackets/sweaters
//   GZ.WOMAN(k)     k 0..5 generic women: k even = headscarf (varied colours), k odd = long hair in a bun/long; long modest tops
//   GZ.JOURNO(k)    k 0..2 local journalist: blue PRESS vest (plain text PRESS on the chest), helmet when k 1
//   GZ.SOLDIER_SIL()   flat dark silhouette (rendered with filter, no face), helmet dome + bulky vest outline
//   GZ.OFFICIAL_SIL()  flat dark suit silhouette, no face
//   look.gz = { scarf: col, sil: true|col, press: true, helmet: col } are the GZ figure extras (any look can use them).
//   GZ.silhouette(c, x, y, s, kind, pose)  hand-drawn solid silhouette BOTTOM-CENTRE (kind 'soldier'|'official'|'podium' (figure behind a lectern)|'man'|'woman'), pose 'stand'|'point'|'arms' ; ~250 px tall at s 1
// MAPS
//   GZ.gaza(c, x, y, w, opts)  big map of the Strip, x,y = TOP-LEFT of the strip's bounding box, w = width; height = w * GZ.GAZA_ASPECT (~3.1; e.g. w 300 -> 930 tall). North up, sea WEST (left), Egypt SW, Israel N/E.
//       opts { zones: ['north'|'corridors'|'east'|'all_but_coast'| ['north', t0..1] ...] greyed, grid: 0..1 (numbered block grid draws in), corridors: {netzarim, philadelphi, morag: 0..1 draw},
//              gates: {erez, kerem, rafah: 'open'|'shut'}, wadi: true, yellow: 0..1 (yellow line draws N->S), mawasi: 0..1 green safe strip, red: 0..1 sealed red outline,
//              labels: true (city names), cities: true (dots), sea: true (sea wash + 'MEDITERRANEAN SEA', 'EGYPT', 'ISRAEL' labels), glow: 0..1, rings: [{p:'gazacity'|[fx,fy], t:0..1}] red strike rings,
//              alpha, ink (outline colour), paper: 'parchment'|'ops' (dark ops-room style) }
//       returns { pt(name | [fx,fy]) -> [px,py] screen point, h }
//   GZ.gazaFence() -> [[fx,fy]...] land-border fence fractions (north, east, Egypt): pass each to the returned pt()
//   GZ.gazaPt(name) -> [fx, fy] fractions of the bounding box (north, gazacity, deir, khanyounis, rafah, mawasi, netzarim, erez, kerem, rafahgate, port, wadi, morag, philadelphi, beithanoun, jabalia, nuseirat)
//       world point = [x + fx * w, y + fy * w * GZ.GAZA_ASPECT]
//   GZ.mapDevice(c, lt, state, opts)  THE MAP: screen-space framed card top-right (x 1560..1880, y 30..330). Call in S.D.over.
//       state { text: STATUS shown big in place of a number (e.g. 'SEALED', 'PUSHED SOUTH'; label reads 'GAZA, THE MAP'); pct/from/t are IGNORED (no invented percentages),
//               grey: ['north', ['corridors', .5], ...] zones (string = full, [zone, t] = fading in), red: 0..1 sealed red outline ('border'), corridors: ['netzarim', ['morag', t]...] or {netzarim:1..},
//               mawasi: 0..1 green highlight, yellow: 0..1 yellow line, flash: 0..1 label flash, slide: 0..1 slide-in from right (default 1), rings:[...] }
//       zones also accepted in grey: 'border' (= red outline), 'mawasi' (green), 'east' (east of yellow line), 'all_but_coast'
//       opts { alpha 0..1, big 0..1 (eases from the card to a full-screen centred map with a dim backdrop) }
// TAGS
//   GZ.src(c, x, y, s, text, t, kind)  source pill CENTRE; colour from kind or text: 'israel' blue (ISRAEL SAYS / IDF), 'un' sky (UN / UNRWA / WFP), 'report' amber (+972, HRW, AMNESTY, LOCAL CALL),
//       'disputed' red (DISPUTED), 'neutral' grey (NYT, HEALTH MINISTRY, others). t 0..1 pop. ~56 px tall at s 1.
//   GZ.datetag(c, x, y, s, text, t)  date tile CENTRE (dark tile, red top band, Anton text), t 0..1 pop. Counters: use JD.counter.
// PROPS (world, BOTTOM-CENTRE unless noted, same s as figures; figure at s 1 ~250 px):
//   GZ.icecreamVan(c,x,y,s,open,facing)  parked pastel van (~350 tall, 620 long), open 0..1 serving hatch; facing 1|-1
//   GZ.lorry(c,x,y,s,label,facing,wheel)  aid lorry (cab top ~400, length ~880), canvas load with plain label; wheel = wheel angle (radians) so it can roll: pass dist/(38*s)
//   GZ.ambulance(c,x,y,s,lights,facing,wheel)  white ambulance with red stripe (~330 tall), lights 0..1 (blinks with it), plain text AMBULANCE
//   GZ.tank(c,x,y,s,facing)  dark tank silhouette (~325 tall, 760 long);  GZ.dozer(c,x,y,s,facing) armoured bulldozer silhouette (~340 tall)
//   GZ.tent(c,x,y,s,col,lit,flap)  family tent (~275 tall, 420 wide), col canvas colour, lit 0..1 inner glow, flap = time for tarp flutter
//   GZ.leaflet(c,x,y,s,rot,kind)  paper leaflet CENTRE (~70x96 at s 1), kind 'qr'|'text'|'map' ; GZ.qr(c,x,y,s) QR code CENTRE (60 px at s 1)
//   GZ.phone(c,x,y,s,screen,t)  phone CENTRE (110x220 at s 1) screen 'nosignal'|'grid'|'scan'|'map'|'alert'; t clock for animation
//   GZ.key(c,x,y,s,rot)  big old iron house key CENTRE (~120 long at s 1)
//   GZ.waterTap(c,x,y,s,drip)  standpipe with tap (~150 tall) + jerrycan; drip = clock (drops fall)
//   GZ.parachute(c,x,y,s,open,crate)  aid drop: x,y = CRATE bottom-centre; open 0..1 canopy; crate true draws the pallet (~80 tall, canopy ~260 wide above)
//   GZ.camPole(c,x,y,s,scan)  checkpoint pole with 2 cameras (~420 tall); scan 0..1 red sweep beam
//   GZ.scanBox(c,x,y,w,h,pct,t)  face-scan overlay CENTRE: corner brackets, scan line, MATCH pct bar
//   GZ.dotGrid(c,x,y,w,h,n,t,greyFrac)  ops-room score dots TOP-LEFT box; n dots appear by t 0..1, greyFrac part turn grey, rest amber/red graded
//   GZ.dial(c,x,y,s,v)  1-100 score dial CENTRE (radius 90 at s 1), v 0..100
//   GZ.vest(c,x,y,s)  blue PRESS vest hanging on a wall hook; x,y = HOOK point (vest hangs ~150 below)
//   GZ.yellowBlock(c,x,y,s,n)  concrete block painted yellow (~110 tall, 140 wide), n = number stencil (optional)
//   GZ.docCard(c,x,y,s,title,lines,stamp,t)  document card CENTRE (520 wide), lines [str|{text,t}] type in by t (clock), stamp {text,col,t} or string
//   GZ.optionCard(c,x,y,s,letter,text,state,t)  option card CENTRE (420x150): big letter, text, state 'cross' (red X + dim) | 'circle' (green ring) | ''; t 0..1 pop (state mark draws in with it)
//   GZ.blindfold(c,x,y,s)  folded cloth strip on a surface, CENTRE;  GZ.shoes(c,x,y,s) small pair of child shoes bottom-centre;  GZ.swing(c,x,y,s,t) empty swing frame bottom-centre (~300 tall)
//   GZ.jerrycan(c,x,y,s,col) bottom-centre (~70 tall);  GZ.sack(c,x,y,s,label) flour sack bottom-centre (~90 tall)
window.GZ = (() => {
  const GZ = {};
  const R6 = window.RIG6;
  const look = (base, o, pr, gz) => ({ look: Object.assign({}, R6.LOOKS[base], { style: 'gumball' }, o, pr ? { pr } : {}, gz ? { gz } : {}) });
  // ---------------- figure extras (look.gz) ----------------
  const F0 = R6.figure;
  R6.figure = (ctx, o) => {
    const L = o.look, G = L && L.gz; if (!G) return F0(ctx, o);
    const o2 = Object.assign({}, o); const userHat = o.hat;
    o2.hat = (c, hx, hy, r) => {
      const X = hx, Y = hy + 57 * .08, rx = 53, ry = 57; c.save(); c.strokeStyle = '#2a1a14'; c.lineJoin = 'round'; c.lineWidth = 3.4;
      if (G.press) { // PRESS vest over the torso
        c.fillStyle = G.press === true ? '#2f5f9a' : G.press; c.beginPath(); c.moveTo(X - 40, Y + ry + 16); c.lineTo(X + 44, Y + ry + 16); c.lineTo(X + 46, Y + ry + 112); c.lineTo(X - 42, Y + ry + 112); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#f4f4f0'; c.font = '20px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('PRESS', X + 4, Y + ry + 62); }
      if (G.scarf) { const col = G.scarf; c.fillStyle = col;
        c.beginPath(); c.ellipse(X - rx * .04, Y - ry * .06, rx * 1.16, ry * 1.18, 0, 0, 7); // hood
        c.moveTo(X - rx * 1.1, Y + ry * .3); c.quadraticCurveTo(X - rx * 1.25, Y + ry * 1.25, X - rx * .3, Y + ry * 1.45); c.lineTo(X + rx * .9, Y + ry * 1.35); c.quadraticCurveTo(X + rx * 1.05, Y + ry * .9, X + rx * .9, Y + ry * .6); // drape to shoulders
        c.ellipse(X + rx * .26, Y + ry * .18, rx * .74, ry * .8, 0, 0, 7, true); // face opening
        c.fill('evenodd'); c.stroke();
        c.strokeStyle = R6.LOOKS && window.RIG.shadeHex(col, -.3); c.lineWidth = 2.2; c.beginPath(); c.arc(X + rx * .26, Y + ry * .18, rx * .84, -2.4, -.6); c.stroke();
        c.beginPath(); c.moveTo(X - rx * .7, Y + ry * .9); c.quadraticCurveTo(X - rx * .2, Y + ry * 1.2, X + rx * .3, Y + ry * 1.15); c.stroke(); }
      if (G.helmet) { c.fillStyle = G.helmet; c.beginPath(); c.moveTo(X - rx * 1.1, Y - ry * .25); c.bezierCurveTo(X - rx * 1.08, Y - ry * 1.5, X + rx * 1.1, Y - ry * 1.5, X + rx * 1.1, Y - ry * .3); c.closePath(); c.fill(); c.stroke();
        if (!G.sil) { c.fillStyle = '#f4f4f0'; c.font = '15px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('PRESS', X, Y - ry * .75); } }
      c.restore(); if (userHat) userHat(c, hx, hy, r); };
    if (G.sil) { ctx.save(); const prev = ctx.filter && ctx.filter !== 'none' ? ctx.filter + ' ' : ''; ctx.filter = prev + 'brightness(0) opacity(.94)'; const r = F0(ctx, o2); ctx.restore(); return r; }
    return F0(ctx, o2);
  };
  // ---------------- CAST ----------------
  const SK = ['#c8956a', '#d6a27a', '#b98258', '#e0b088', '#a8724c', '#cf9c72'];
  const HC = ['#1a1310', '#2a1d16', '#120e0c', '#3a2a1e', '#22180f', '#4a3424'];
  GZ.FATHER = () => look('banker', { hair: 'short', hairCol: '#1d1510', streak: '#2e2218', skin: '#c8956a', top: 'shirt', topCol: '#7d8268', inner: '#7d8268', tie: null, legs: '#34343a', shoes: '#2a2018', sole: '#3a2c22', beard: true, seed: 7001 }, { stubble: '#1d1510', scale: 1.04 });
  GZ.MOTHER = () => look('woman', { hair: 'bald', hairCol: '#1d1510', skin: '#d6a27a', top: 'cardigan', topCol: '#6a3a52', inner: '#d8ccc0', legs: '#2a2832', shoes: '#2a1d14', sole: '#3a2c22', seed: 7002 }, { scale: .97 }, { scarf: '#2c3e66' });
  GZ.BOY = () => look('teen', { hair: 'messy', hairCol: '#1a1310', streak: '#2e2218', skin: '#cf9c72', top: 'tee', topCol: '#a8443a', inner: '#a8443a', bareArms: true, legs: '#4a4a52', shoes: '#4a4038', sole: '#d8d2c8', seed: 7003 }, { scale: .72 });
  GZ.GIRL = () => look('woman', { hair: 'long', hairCol: '#22180f', streak: '#3a2a1e', skin: '#e0b088', top: 'cardigan', topCol: '#d8a838', inner: '#f0e8d8', legs: '#5a4a6a', shoes: '#7a3a3a', sole: '#e8e0d4', lashes: true, seed: 7004 }, { scale: .64 });
  GZ.GRANDMA = () => look('elder', { hair: 'bald', hairCol: '#c8c4bc', skin: '#c8956a', glasses: true, beard: false, top: 'cardigan', topCol: '#4a3a3a', inner: '#2a2228', legs: '#2a2228', shoes: '#2a1d14', sole: '#3a2c22', lashes: true, seed: 7005 }, { scale: .93 }, { scarf: '#ece6da' });
  GZ.MAN = (k = 0) => { k = ((k % 6) + 6) % 6; const tops = [['shirt', '#5a6a7a'], ['jacket', '#5a4a3a'], ['sweater', '#6a6a5a'], ['shirt', '#8a7a62'], ['jacket', '#3a4048'], ['sweater', '#7a5a4a']];
    return look('banker', { hair: ['short', 'bald', 'curly', 'short', 'swept', 'curly'][k], hairCol: k === 1 ? '#8a8680' : HC[k], skin: SK[(k * 2 + 1) % 6], top: tops[k][0], topCol: tops[k][1], inner: tops[k][0] === 'jacket' ? '#d8d4c8' : tops[k][1], sleeveCol: tops[k][1], collarCol: '#d8d4c8', tie: null, legs: ['#34343a', '#4a4438', '#2a2e38'][k % 3], shoes: '#2a2018', sole: '#3a2c22', seed: 7010 + k },
      { stubble: k % 2 ? null : HC[k], scale: [1.02, .98, 1, 1.04, .99, 1.01][k] }, k % 3 === 0 ? { } : null); };
  GZ.WOMAN = (k = 0) => { k = ((k % 6) + 6) % 6; const tops = ['#3a5a5a', '#7a4a3a', '#4a3a5a', '#5a6a4a', '#8a6a4a', '#2a3a5a'], scarves = ['#1e2a44', '#8a6a5a', '#3a4a3a', '#c8b8a0', '#5a2a3a', '#2a2a30'];
    return look('woman', { hair: k % 2 ? (k === 3 ? 'bun' : 'long') : 'bald', bun: k === 3, hairCol: HC[(k + 2) % 6], skin: SK[k % 6], top: 'cardigan', topCol: tops[k], inner: '#d8ccbc', legs: ['#2a2832', '#3a3238', '#2a2a2e'][k % 3], shoes: '#2a1d14', sole: '#3a2c22', seed: 7020 + k }, { scale: [.96, .98, .95, .97, .99, .96][k] }, k % 2 ? null : { scarf: scarves[k] }); };
  GZ.JOURNO = (k = 0) => { k = ((k % 3) + 3) % 3; return look('banker', { hair: ['short', 'curly', 'swept'][k], hairCol: HC[k], skin: SK[(k + 3) % 6], top: 'shirt', topCol: '#4a4a50', inner: '#4a4a50', tie: null, legs: '#34343a', shoes: '#2a2018', sole: '#3a2c22', seed: 7030 + k }, { stubble: HC[k], scale: 1.01 }, { press: true, helmet: k === 1 ? '#2f5f9a' : null }); };
  GZ.SOLDIER_SIL = () => look('banker', { hair: 'short', hairCol: '#222', top: 'jacket', topCol: '#3a3e30', inner: '#3a3e30', tie: null, legs: '#3a3e30', shoes: '#111', sole: '#111', seed: 7040 }, { scale: 1.05 }, { sil: true, helmet: '#333', press: '#333' });
  GZ.OFFICIAL_SIL = () => look('banker', { hair: 'short', hairCol: '#222', top: 'jacket', topCol: '#222', inner: '#ccc', tie: '#333', legs: '#222', shoes: '#111', sole: '#111', seed: 7041 }, { scale: 1.02 }, { sil: true });

  // ---------------- helpers ----------------
  const cl = (v) => Math.max(0, Math.min(1, v));
  const eo = (u) => 1 - Math.pow(1 - u, 3), eio = (u) => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  const eback = (u) => { const c1 = 1.70158, c3 = c1 + 1; return u <= 0 ? 0 : 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); };
  const INK = '#1a1410', RED = '#c8262e';
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const tx = (c, s, x, y, px, col = '#fff', al = 'left', fam = 'Oswald') => { c.font = `${px}px ${fam}`; c.fillStyle = col; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(s, x, y); };
  const fit = (c, s, maxW, px, fam) => { c.font = `${px}px ${fam}`; const w = c.measureText(s).width; return w > maxW ? px * maxW / w : px; };
  const drop = (c, blur = 18, oy = 8, a = .4) => { c.shadowColor = `rgba(0,0,0,${a})`; c.shadowBlur = blur; c.shadowOffsetY = oy; };
  const vgrad = (c, y0, y1, ...cols) => { const g = c.createLinearGradient(0, y0, 0, y1); cols.forEach((k, i, a) => g.addColorStop(i / Math.max(1, a.length - 1), k)); return g; };
  const rnd = (seed) => { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
  const glow = (c, x, y, rad, col, a) => { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x - rad, y - rad, rad * 2, rad * 2); c.restore(); };
  const shadow = (c, x, y, w, a = .35) => { if (window.PR && PR.shadow) PR.shadow(c, x, y, w, a); };
  const sh = (h, f) => window.RIG.shadeHex(h, f);
  const wheel = (c, x, y, r, ang, hub = '#9a9a9a') => { c.save(); c.translate(x, y); c.fillStyle = '#16161a'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.stroke(); c.fillStyle = hub; c.beginPath(); c.arc(0, 0, r * .5, 0, 7); c.fill(); c.stroke(); c.rotate(ang || 0); c.strokeStyle = '#3a3a40'; c.lineWidth = r * .12; for (let k = 0; k < 5; k++) { c.rotate(Math.PI * 2 / 5); c.beginPath(); c.moveTo(0, 0); c.lineTo(r * .46, 0); c.stroke(); } c.fillStyle = '#222'; c.beginPath(); c.arc(0, 0, r * .14, 0, 7); c.fill(); c.restore(); };

  // ---------------- GEOGRAPHY ----------------
  // real lat/lon (approx.) of the Strip boundary, clockwise from the northern coast point
  const OUT = [[31.596, 34.490], [31.590, 34.530], [31.584, 34.568], [31.557, 34.556], [31.535, 34.545], [31.500, 34.497], [31.470, 34.488], [31.440, 34.457], [31.400, 34.420], [31.360, 34.390], [31.325, 34.367], [31.290, 34.335], [31.255, 34.300], [31.228, 34.284],
    [31.245, 34.262], [31.270, 34.240], [31.318, 34.217], [31.345, 34.250], [31.380, 34.290], [31.420, 34.330], [31.458, 34.370], [31.500, 34.410], [31.530, 34.440], [31.565, 34.465]];
  const PTS = { north: [31.565, 34.515], beithanoun: [31.540, 34.535], jabalia: [31.530, 34.483], gazacity: [31.505, 34.455], port: [31.523, 34.437], netzarim: [31.458, 34.420], wadi: [31.440, 34.400], nuseirat: [31.448, 34.392], deir: [31.418, 34.352],
    khanyounis: [31.345, 34.303], mawasi: [31.345, 34.262], morag: [31.300, 34.290], rafah: [31.287, 34.258], erez: [31.557, 34.556], kerem: [31.228, 34.284], rafahgate: [31.262, 34.249], philadelphi: [31.272, 34.252] };
  const LINES = {
    netzarim: [[31.472, 34.378], [31.462, 34.405], [31.452, 34.435], [31.445, 34.468]],
    wadi: [[31.448, 34.360], [31.442, 34.385], [31.437, 34.415], [31.430, 34.444], [31.425, 34.452]],
    morag: [[31.322, 34.228], [31.310, 34.265], [31.300, 34.300], [31.290, 34.333]],
    philadelphi: [[31.318, 34.217], [31.270, 34.240], [31.245, 34.262], [31.228, 34.284]],
    yellow: [[31.592, 34.505], [31.555, 34.500], [31.520, 34.478], [31.480, 34.445], [31.440, 34.418], [31.400, 34.385], [31.360, 34.350], [31.320, 34.318], [31.285, 34.288], [31.250, 34.268]],
    coastIn: [[31.596, 34.490], [31.568, 34.480], [31.533, 34.455], [31.503, 34.425], [31.461, 34.385], [31.423, 34.345], [31.383, 34.305], [31.348, 34.265], [31.322, 34.232], [31.318, 34.217]],
  };
  const proj = ([la, lo]) => [(lo - 34.2) * 94.7, (31.6 - la) * 111];
  // rotate so the strip runs roughly vertical with a slight tilt (top leans right ~12deg)
  const A0 = (() => { const a = proj([31.585, 34.53]), b = proj([31.27, 34.25]); return Math.atan2(a[1] - b[1], a[0] - b[0]); })();
  const ROT = (-Math.PI / 2 + 8 * Math.PI / 180) - A0, cR = Math.cos(ROT), sR = Math.sin(ROT);
  const rot = ([x, y]) => [x * cR - y * sR, x * sR + y * cR];
  const P0 = OUT.map(p => rot(proj(p)));
  const BB = P0.reduce((b, [x, y]) => [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)], [1e9, 1e9, -1e9, -1e9]);
  const BW = BB[2] - BB[0], BH = BB[3] - BB[1];
  GZ.GAZA_ASPECT = BH / BW;
  const frac = (ll) => { const [x, y] = rot(proj(ll)); return [(x - BB[0]) / BW, (y - BB[1]) / BW]; }; // y in units of width
  GZ.gazaPt = (name) => { const p = PTS[name]; if (!p) return [.5, .5]; const [fx, fy] = frac(p); return [fx, fy / GZ.GAZA_ASPECT]; };
  GZ.gazaFence = () => OUT.slice(0, 17).map(p => { const [fx, fy] = frac(p); return [fx, fy / GZ.GAZA_ASPECT]; }); // land border N -> E -> Egypt (fence, 3 sides)
  const OUTF = OUT.map(frac), LINEF = {}; for (const k in LINES) LINEF[k] = LINES[k].map(frac);
  const KM = 1 / BW; // one km in width units
  // zone polygons (width units)
  const stripPath = (c, X, Y, W) => { c.beginPath(); OUTF.forEach(([fx, fy], i) => c[i ? 'lineTo' : 'moveTo'](X + fx * W, Y + fy * W)); c.closePath(); };
  const polyPath = (c, X, Y, W, pts, close = true) => { c.beginPath(); pts.forEach(([fx, fy], i) => c[i ? 'lineTo' : 'moveTo'](X + fx * W, Y + fy * W)); if (close) c.closePath(); };
  const zonePolys = (name) => {
    const big = 3; // generous outer points (clipped to the strip anyway)
    const wadiN = LINEF.wadi, yl = LINEF.yellow;
    if (name === 'north') return [[[-big, -big], [big, -big], [big, wadiN[wadiN.length - 1][1]], ...wadiN.slice().reverse(), [-big, wadiN[0][1]]]];
    if (name === 'east') return [[...yl, [big, yl[yl.length - 1][1] + big], [big, -big], [yl[0][0], -big]]];
    if (name === 'all_but_coast') return [[...LINEF.coastIn, [LINEF.coastIn[LINEF.coastIn.length - 1][0], big], [big, big], [big, -big]]];
    if (name === 'corridors') return ['netzarim', 'morag', 'philadelphi'].map(k => band(LINEF[k], 1.0 * KM));
    if (name === 'mawasi') return [mawasiPoly()];
    return [];
  };
  const band = (pts, hw) => { const L = [], Rr = []; pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; let dx = b[0] - a[0], dy = b[1] - a[1]; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d; L.push([p[0] - dy * hw, p[1] + dx * hw]); Rr.push([p[0] + dy * hw, p[1] - dx * hw]); }); return [...L, ...Rr.reverse()]; };
  const mawasiPoly = () => { const co = OUTF.slice(16, 20); const inn = co.map(([x, y]) => [x + 2.2 * KM * .8, y - 2.2 * KM * .6]); return [...co, ...inn.reverse()]; };
  const strokeLine = (c, X, Y, W, pts, u) => { if (u <= 0) return; const n = pts.length - 1, f = u * n, k = Math.floor(f); c.beginPath(); c.moveTo(X + pts[0][0] * W, Y + pts[0][1] * W); for (let i = 1; i <= Math.min(n, k); i++) c.lineTo(X + pts[i][0] * W, Y + pts[i][1] * W); if (k < n) { const a = pts[k], b = pts[k + 1], r = f - k; c.lineTo(X + (a[0] + (b[0] - a[0]) * r) * W, Y + (a[1] + (b[1] - a[1]) * r) * W); } c.stroke(); };
  const zt = (arr, name) => { if (!arr) return 0; if (!Array.isArray(arr)) return cl(+arr[name] || 0); let v = 0; arr.forEach(z => { if (z === name) v = 1; else if (Array.isArray(z) && z[0] === name) v = Math.max(v, cl(z[1] ?? 1)); }); return v; };

  // core strip renderer (used by GZ.gaza and the map device). W = width px of bbox.
  const drawStrip = (c, X, Y, W, o = {}, lt = 0) => {
    const ops = o.paper === 'ops', ink = o.ink || (ops ? '#e8dcc0' : '#2a1e14'), H = W * GZ.GAZA_ASPECT, lw = Math.max(1.6, W * .012);
    // land
    c.save(); if (o.glow !== 0) { c.shadowColor = ops ? 'rgba(255,200,120,.35)' : 'rgba(255,230,170,.45)'; c.shadowBlur = W * .18 * (o.glow ?? 1); }
    stripPath(c, X, Y, W); c.fillStyle = ops ? vgrad(c, Y, Y + H, '#4a4436', '#3a3428', '#2e2a22') : vgrad(c, Y, Y + H, '#efdcb2', '#e6cf9c', '#dcc08a'); c.fill(); c.restore();
    c.save(); stripPath(c, X, Y, W); c.clip();
    const r = rnd(77); c.fillStyle = ops ? 'rgba(255,240,200,.05)' : 'rgba(120,80,30,.07)'; for (let k = 0; k < 60; k++) { c.beginPath(); c.arc(X + r() * W, Y + r() * H, W * (.02 + r() * .05), 0, 7); c.fill(); }
    // built-up patches near cities
    for (const nm of ['gazacity', 'jabalia', 'deir', 'khanyounis', 'rafah', 'nuseirat']) { const [fx, fy] = frac(PTS[nm]); c.fillStyle = ops ? 'rgba(255,230,180,.08)' : 'rgba(140,100,60,.14)'; c.beginPath(); c.ellipse(X + fx * W, Y + fy * W, W * .16, W * .12, -.6, 0, 7); c.fill(); }
    // grid
    if (o.grid > 0) { const cells = 13, cs = W / 6, nC = Math.ceil(W / cs), nR = Math.ceil(H / cs); const tot = nC * nR, shown = Math.floor(o.grid * tot); c.strokeStyle = ops ? 'rgba(255,214,120,.5)' : 'rgba(60,40,20,.45)'; c.lineWidth = Math.max(.8, W * .004);
      let i = 0; for (let ry = 0; ry < nR; ry++) for (let cx = 0; cx < nC; cx++, i++) { if (i >= shown) break; c.strokeRect(X + cx * cs, Y + ry * cs, cs, cs); if (cs > 22) tx(c, String(i * 7 + 101), X + cx * cs + cs / 2, Y + ry * cs + cs / 2, Math.min(16, cs * .32), ops ? 'rgba(255,224,150,.8)' : 'rgba(60,40,20,.7)', 'center', 'Oswald'); } }
    // grey zones
    const zones = o.zones || [];
    for (const nm of ['north', 'east', 'all_but_coast', 'corridors']) { const v = zt(zones, nm); if (v <= 0) continue; c.fillStyle = `rgba(70,70,76,${.78 * v})`; zonePolys(nm).forEach(p => { polyPath(c, X, Y, W, p); c.fill(); });
      c.save(); c.globalAlpha = .25 * v; c.strokeStyle = '#1a1a1e'; c.lineWidth = Math.max(1, W * .006); for (let k = -H; k < W + H; k += Math.max(6, W * .05)) { c.beginPath(); c.moveTo(X + k, Y); c.lineTo(X + k - H, Y + H); c.stroke(); } c.restore(); }
    // mawasi green
    const mw = Math.max(cl(o.mawasi || 0), zt(zones, 'mawasi')); if (mw > 0) { c.fillStyle = `rgba(80,190,110,${.55 * mw})`; polyPath(c, X, Y, W, mawasiPoly()); c.fill(); c.strokeStyle = `rgba(150,255,170,${mw})`; c.lineWidth = lw * .8; c.stroke(); }
    c.restore();
    // wadi
    if (o.wadi !== false) { c.save(); c.strokeStyle = ops ? 'rgba(120,180,230,.8)' : 'rgba(60,110,160,.75)'; c.lineWidth = Math.max(1.2, W * .012); c.setLineDash([W * .03, W * .018]); strokeLine(c, X, Y, W, LINEF.wadi, 1); c.restore(); }
    // corridors
    const cor = o.corridors || {}; for (const k of ['netzarim', 'philadelphi', 'morag']) { const v = zt(cor, k); if (v <= 0) continue; c.save(); c.lineCap = 'round'; c.strokeStyle = 'rgba(30,20,20,.5)'; c.lineWidth = Math.max(4, W * .07); strokeLine(c, X, Y, W, LINEF[k], v); c.strokeStyle = '#d23a2e'; c.lineWidth = Math.max(2.5, W * .04); strokeLine(c, X, Y, W, LINEF[k], v); c.restore(); }
    // yellow line
    if (o.yellow > 0) { c.save(); c.lineCap = 'round'; c.strokeStyle = 'rgba(40,30,0,.6)'; c.lineWidth = Math.max(4, W * .05); strokeLine(c, X, Y, W, LINEF.yellow, cl(o.yellow)); c.strokeStyle = '#ffd22e'; c.lineWidth = Math.max(2.5, W * .028); c.setLineDash([W * .06, W * .025]); strokeLine(c, X, Y, W, LINEF.yellow, cl(o.yellow)); c.restore(); }
    // outline
    c.save(); stripPath(c, X, Y, W); c.strokeStyle = ink; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke();
    const red = cl(o.red || 0) || (zt(zones, 'border')); if (red > 0) { c.shadowColor = 'rgba(255,40,40,.9)'; c.shadowBlur = W * .08; c.strokeStyle = `rgba(220,40,40,${red})`; c.lineWidth = lw * 2.2; c.stroke(); c.shadowBlur = 0;
      // coast line also sealed (sea blockade) as dashed
      c.setLineDash([W * .03, W * .02]); c.strokeStyle = `rgba(255,120,120,${red})`; c.lineWidth = lw; c.stroke(); }
    c.restore();
    // rings (strike markers, red)
    (o.rings || []).forEach(rg => { const p = typeof rg.p === 'string' ? frac(PTS[rg.p]) : [rg.p[0], rg.p[1] * GZ.GAZA_ASPECT]; const u = cl(rg.t ?? 1); if (u <= 0) return; const px = X + p[0] * W, py = Y + p[1] * W; c.save(); c.strokeStyle = `rgba(230,40,40,${1 - u * .6})`; c.lineWidth = Math.max(2, W * .015); c.beginPath(); c.arc(px, py, W * (.04 + u * .14), 0, 7); c.stroke(); c.fillStyle = '#e02a2a'; c.beginPath(); c.arc(px, py, W * .025, 0, 7); c.fill(); c.restore(); });
    // gates
    const gates = o.gates || {}; const gate = (nm, label, side) => { const st = gates[nm]; if (!st) return; const [fx, fy] = frac(PTS[nm]); const px = X + fx * W, py = Y + fy * W, rr0 = Math.max(6, W * .045); c.save(); c.fillStyle = st === 'shut' ? '#c8262e' : '#3aa85a'; c.strokeStyle = '#fff'; c.lineWidth = Math.max(1.5, rr0 * .25); c.beginPath(); c.arc(px, py, rr0, 0, 7); c.fill(); c.stroke();
      c.strokeStyle = '#fff'; c.beginPath(); if (st === 'shut') { c.moveTo(px - rr0 * .45, py - rr0 * .45); c.lineTo(px + rr0 * .45, py + rr0 * .45); c.moveTo(px + rr0 * .45, py - rr0 * .45); c.lineTo(px - rr0 * .45, py + rr0 * .45); } else { c.moveTo(px - rr0 * .45, py); c.lineTo(px - rr0 * .1, py + rr0 * .4); c.lineTo(px + rr0 * .5, py - rr0 * .4); } c.stroke();
      if (o.labels !== false && W > 140) { const px2 = Math.max(12, W * .07); c.font = `${px2}px Oswald`; const tw = c.measureText(label).width; const lx = side > 0 ? px + rr0 * 1.6 : px - rr0 * 1.6 - tw; c.fillStyle = 'rgba(10,8,6,.55)'; c.fillRect(lx - 4, py - px2 * .65, tw + 8, px2 * 1.3); tx(c, label, lx, py, px2, '#fff', 'left', 'Oswald'); } c.restore(); };
    gate('erez', 'EREZ', 1); gate('kerem', 'KEREM SHALOM', 1); gate('rafahgate', 'RAFAH CROSSING', -1);
    // cities
    if (o.cities !== false) { const fs = Math.max(11, W * .075); for (const [nm, lab, side] of [['gazacity', 'GAZA CITY', -1], ['deir', 'DEIR AL-BALAH', 1], ['khanyounis', 'KHAN YOUNIS', 1], ['rafah', 'RAFAH', 1]]) { const [fx, fy] = frac(PTS[nm]); const px = X + fx * W, py = Y + fy * W;
      c.fillStyle = ops ? '#ffd88a' : INK; c.strokeStyle = ops ? '#000' : '#fff8e8'; c.lineWidth = 2; c.beginPath(); c.arc(px, py, Math.max(3, W * .022), 0, 7); c.fill(); c.stroke();
      if (o.labels !== false && W > 120) { c.save(); c.font = `${fs}px Oswald`; c.lineWidth = Math.max(2, fs * .22); c.strokeStyle = ops ? 'rgba(0,0,0,.8)' : 'rgba(250,240,220,.9)'; c.textBaseline = 'middle'; c.textAlign = side < 0 ? 'right' : 'left'; const lx = px + side * W * .06; c.strokeText(lab, lx, py); c.fillStyle = ops ? '#f4e6c8' : INK; c.fillText(lab, lx, py); c.restore(); } } }
    if (o.labels !== false && W > 160) { const fs = Math.max(10, W * .055); const lab = (nm, s2, v, dx) => { if (v <= 0) return; const [fx, fy] = frac(PTS[nm]); c.save(); c.globalAlpha *= v; c.font = `${fs}px Oswald`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.lineWidth = 3; c.strokeStyle = 'rgba(0,0,0,.7)'; c.strokeText(s2, X + (fx + dx) * W, Y + fy * W); c.fillStyle = '#ffd0c8'; c.fillText(s2, X + (fx + dx) * W, Y + fy * W); c.restore(); };
      lab('netzarim', 'NETZARIM CORRIDOR', zt(cor, 'netzarim'), .22); lab('morag', 'MORAG CORRIDOR', zt(cor, 'morag'), .25); const ph = zt(cor, 'philadelphi'); if (ph > 0) { const [fx, fy] = frac(PTS.philadelphi); c.save(); c.globalAlpha *= ph; c.translate(X + (fx - .05) * W, Y + (fy + .12) * W); c.rotate(-.5); tx(c, 'PHILADELPHI CORRIDOR', 0, 0, fs, '#ffd0c8', 'right', 'Oswald'); c.restore(); }
      if (mw > 0) { const [fx, fy] = frac(PTS.mawasi); c.save(); c.globalAlpha *= mw; tx(c, 'AL-MAWASI', X + (fx - .12) * W, Y + fy * W, fs, '#9cffb0', 'right', 'Oswald'); c.restore(); }
      if (o.wadi !== false) { const [fx, fy] = frac(PTS.wadi); c.save(); c.globalAlpha *= .9; tx(c, 'WADI GAZA', X + (fx - .45) * W, Y + (fy + .04) * W, fs * .8, ops ? '#a8d0f0' : '#2a5a8a', 'right', 'Oswald'); c.restore(); } }
  };

  GZ.gaza = (c, x, y, w, opts = {}) => {
    const H = w * GZ.GAZA_ASPECT, al = opts.alpha ?? 1;
    c.save(); c.globalAlpha *= al;
    if (opts.sea !== false) { // sea wash west of coast + context labels
      c.save(); const g = c.createLinearGradient(x - w * .9, 0, x + w * .5, 0); g.addColorStop(0, 'rgba(60,110,150,0)'); g.addColorStop(.6, 'rgba(70,120,160,.35)'); g.addColorStop(1, 'rgba(70,120,160,0)'); c.fillStyle = g;
      c.beginPath(); c.moveTo(x - w * .9, y - w * .1); OUTF.slice(16).concat(OUTF.slice(0, 1)).reverse().forEach(([fx, fy]) => c.lineTo(x + fx * w, y + fy * w)); c.lineTo(x - w * .9, y + H + w * .1); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(70,120,160,.35)'; c.lineWidth = 1.5; for (let k = 1; k <= 3; k++) { c.beginPath(); OUTF.slice(16).concat(OUTF.slice(0, 1)).forEach(([fx, fy], i) => c[i ? 'lineTo' : 'moveTo'](x + fx * w - k * w * .07, y + fy * w)); c.stroke(); }
      const fs = Math.max(12, w * .085); c.save(); c.translate(x + w * .02, y + H * .5); c.rotate(-Math.PI / 2 + .25); tx(c, 'MEDITERRANEAN SEA', 0, 0, fs, 'rgba(60,100,140,.85)', 'center', 'Oswald'); c.restore();
      tx(c, 'EGYPT', x + w * .05, y + H + w * .04, fs, 'rgba(90,70,50,.85)', 'center', 'Oswald'); tx(c, 'ISRAEL', x + w * 1.0, y + H * .45, fs, 'rgba(90,70,50,.85)', 'left', 'Oswald');
      // north arrow
      c.save(); c.translate(x + w * 1.15, y + w * .1); c.fillStyle = 'rgba(60,40,20,.8)'; c.beginPath(); c.moveTo(0, -w * .09); c.lineTo(w * .04, w * .03); c.lineTo(0, 0); c.lineTo(-w * .04, w * .03); c.closePath(); c.fill(); tx(c, 'N', 0, w * .09, fs * .8, 'rgba(60,40,20,.85)', 'center', 'Anton'); c.restore();
      c.restore(); }
    drawStrip(c, x, y, w, opts);
    c.restore();
    return { h: H, pt: (nm) => { const [fx, fy] = Array.isArray(nm) ? nm : GZ.gazaPt(nm); return [x + fx * w, y + fy * H]; } };
  };

  // ---------------- THE MAP device ----------------
  GZ.mapDevice = (c, lt = 0, st = {}, opts = {}) => {
    const al = (opts.alpha ?? 1) * cl(st.slide ?? 1); if (al <= 0) return; const big = eio(cl(opts.big || 0)), slide = 1 - eo(cl(st.slide ?? 1));
    const CW = 320, CH = 300; // card
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = al;
    if (big > 0) { c.fillStyle = `rgba(8,8,10,${.7 * big})`; c.fillRect(0, 0, 1920, 1080); }
    const sc = 1 + 2.3 * big, cx = 1720 + (960 - 1720) * big + slide * 400, cy = 180 + (520 - 180) * big;
    c.translate(cx, cy); c.scale(sc, sc);
    // card
    c.save(); drop(c, 22, 10, .55); c.fillStyle = vgrad(c, -CH / 2, CH / 2, '#2a2620', '#1a1814'); rr(c, -CW / 2, -CH / 2, CW, CH, 12); c.fill(); c.restore();
    c.strokeStyle = 'rgba(232,214,170,.5)'; c.lineWidth = 2; rr(c, -CW / 2 + 5, -CH / 2 + 5, CW - 10, CH - 10, 9); c.stroke();
    // map area left part, label right
    const mapW = 82, mapH = mapW * GZ.GAZA_ASPECT, mx = -CW / 2 + 22, my = -CH / 2 + (CH - mapH) / 2 - 4;
    c.save(); const sg = c.createLinearGradient(mx - 20, 0, mx + 40, 0); sg.addColorStop(0, 'rgba(70,120,160,.35)'); sg.addColorStop(1, 'rgba(70,120,160,0)'); c.fillStyle = sg; c.fillRect(mx - 16, my - 4, 50, mapH + 8); c.restore();
    const grey = st.grey || [], zones = grey.filter(z => (typeof z === 'string' ? z : z[0]) !== 'border');
    const red = Math.max(cl(+st.red || 0), zt(grey, 'border'));
    const corr = Array.isArray(st.corridors) ? st.corridors.reduce((o, z) => { if (typeof z === 'string') o[z] = 1; else o[z[0]] = z[1] ?? 1; return o; }, {}) : (st.corridors || {});
    drawStrip(c, mx, my, mapW, { zones, red, corridors: corr, mawasi: Math.max(cl(st.mawasi || 0), zt(grey, 'mawasi')), yellow: st.yellow || 0, labels: false, cities: true, paper: 'parchment', glow: .8, wadi: true, rings: st.rings }, lt);
    // label
    // status text replaces the old % number (no invented percentages); state.pct / from / t are ignored
    const lx = mx + mapW + 26, rw = CW / 2 - 18 - lx;
    tx(c, 'GAZA,', lx, -CH / 2 + 46, 20, '#e8dcc0', 'left', 'Oswald'); tx(c, 'THE MAP', lx, -CH / 2 + 72, 20, '#e8dcc0', 'left', 'Oswald');
    c.fillStyle = 'rgba(232,214,170,.35)'; c.fillRect(lx, -CH / 2 + 86, rw, 2);
    const fl = cl(st.flash || 0); if (fl > 0) { c.fillStyle = `rgba(255,210,80,${.35 * fl})`; rr(c, lx - 8, -CH / 2 + 96, rw + 14, CH - 120, 8); c.fill(); }
    const stTxt = String(st.text || 'GAZA STRIP').toUpperCase(), words = stTxt.split(' ');
    let fs = 34, lines;
    for (; fs >= 18; fs -= 2) { c.font = fs + 'px Anton'; lines = []; let line = ''; let ok = true;
      words.forEach(wd => { const t2 = line ? line + ' ' + wd : wd; if (c.measureText(t2).width > rw && line) { lines.push(line); line = wd; } else line = t2; if (c.measureText(wd).width > rw) ok = false; }); lines.push(line);
      if (ok && lines.length * fs * 1.15 <= CH - 140) break; }
    const col = red > .5 ? '#ff7a6a' : '#ffd88a', lh = fs * 1.15, y0 = -CH / 2 + 100 + ((CH - 140) - lines.length * lh) / 2 + fs * .9;
    lines.forEach((ln, i) => tx(c, ln, lx, y0 + i * lh, fs, col, 'left', 'Anton'));
    tx(c, 'GAZA STRIP', mx + mapW / 2 + 2, CH / 2 - 16, 13, 'rgba(232,214,170,.7)', 'center', 'Oswald');
    c.restore();
  };

  // ---------------- TAGS ----------------
  const SRC = { israel: ['#4a9aff', '#12223a'], un: ['#6ad0ff', '#12303a'], report: ['#f2a83a', '#3a2a12'], disputed: ['#ff4a4a', '#3a1212'], neutral: ['#b8b8c0', '#26262c'] };
  GZ.src = (c, x, y, s = 1, text = 'SOURCE', t = 1, kind) => {
    if (t <= 0) return; const str = String(text).toUpperCase();
    if (!kind) kind = /ISRAEL|IDF|COGAT/.test(str) ? 'israel' : /DISPUT/.test(str) ? 'disputed' : /\bUN\b|UNRWA|WFP|OCHA|UNICEF|WHO/.test(str) ? 'un' : /972|HRW|AMNESTY|LOCAL CALL|B'TSELEM|REPORT/.test(str) && !/NYT/.test(str) ? 'report' : 'neutral';
    const [dot, tint] = SRC[kind] || SRC.neutral, p = eback(cl(t));
    c.save(); c.translate(x, y); c.scale(s * p, s * p); c.globalAlpha *= cl(t * 3); c.font = '30px Oswald'; const w = c.measureText(str).width + 78, h = 56;
    c.save(); drop(c, 14, 6, .45); c.fillStyle = vgrad(c, -h / 2, h / 2, tint, '#121116'); rr(c, -w / 2, -h / 2, w, h, h / 2); c.fill(); c.restore();
    c.strokeStyle = dot; c.lineWidth = 2.5; rr(c, -w / 2 + 1, -h / 2 + 1, w - 2, h - 2, h / 2); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.08)'; rr(c, -w / 2 + 6, -h / 2 + 4, w - 12, h * .38, h / 3); c.fill();
    c.fillStyle = dot; c.beginPath(); c.arc(-w / 2 + 29, 0, 9, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.arc(-w / 2 + 26, -3, 3, 0, 7); c.fill();
    tx(c, str, -w / 2 + 50, 2, 30, '#f6f2ea', 'left', 'Oswald'); c.restore();
  };
  GZ.datetag = (c, x, y, s = 1, text = '', t = 1) => {
    if (t <= 0) return; const str = String(text).toUpperCase(), p = eback(cl(t));
    c.save(); c.translate(x, y); c.scale(s * p, s * p); c.globalAlpha *= cl(t * 3); c.font = '44px Anton'; const w = Math.max(200, c.measureText(str).width + 60), h = 96;
    c.save(); drop(c, 18, 8, .5); c.fillStyle = vgrad(c, -h / 2, h / 2, '#26221e', '#141210'); rr(c, -w / 2, -h / 2, w, h, 10); c.fill(); c.restore();
    c.fillStyle = RED; rr(c, -w / 2, -h / 2, w, 16, [10, 10, 0, 0]); c.fill(); c.fillStyle = '#1a1410'; for (const dx of [-w / 2 + 26, w / 2 - 26]) { c.beginPath(); c.arc(dx, -h / 2 + 8, 4, 0, 7); c.fill(); }
    c.strokeStyle = 'rgba(232,214,170,.35)'; c.lineWidth = 2; rr(c, -w / 2 + 4, -h / 2 + 4, w - 8, h - 8, 8); c.stroke();
    tx(c, str, 0, 10, fit(c, str, w - 40, 44, 'Anton'), '#f4ead2', 'center', 'Anton'); c.restore();
  };

  // ---------------- SILHOUETTE (hand-drawn) ----------------
  GZ.silhouette = (c, x, y, s = 1, kind = 'man', pose = 'stand', col = '#141518') => {
    c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round';
    const pod = kind === 'podium';
    // legs
    c.lineWidth = 26; c.beginPath(); c.moveTo(-14, -118); c.lineTo(-18, -6); c.moveTo(14, -118); c.lineTo(18, -6); c.stroke();
    if (kind === 'woman') { c.beginPath(); c.moveTo(-34, -150); c.lineTo(34, -150); c.lineTo(46, -20); c.lineTo(-46, -20); c.closePath(); c.fill(); }
    // torso
    c.beginPath(); c.moveTo(-44, -205); c.quadraticCurveTo(-48, -150, -36, -112); c.lineTo(36, -112); c.quadraticCurveTo(48, -150, 44, -205); c.quadraticCurveTo(0, -222, -44, -205); c.fill();
    if (kind === 'soldier') { rr(c, -50, -200, 100, 70, 10); c.fill(); }
    // arms
    c.lineWidth = 20; c.beginPath(); c.moveTo(-40, -196); if (pose === 'arms') { c.lineTo(-30, -150); c.lineTo(20, -160); } else c.lineTo(-52, -120); c.moveTo(40, -196);
    if (pose === 'point') c.lineTo(110, -210); else if (pose === 'arms') { c.lineTo(30, -150); c.lineTo(-20, -158); } else c.lineTo(52, -120); c.stroke();
    // neck + head
    c.fillRect(-9, -228, 18, 20); c.beginPath(); c.ellipse(0, -248, 25, 30, 0, 0, 7); c.fill();
    if (kind === 'soldier') { c.beginPath(); c.ellipse(0, -258, 33, 26, 0, Math.PI, 0); c.fill(); }
    if (kind === 'woman') { c.beginPath(); c.ellipse(0, -246, 32, 36, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-32, -240); c.lineTo(-48, -190); c.lineTo(48, -190); c.lineTo(32, -240); c.fill(); }
    if (pod) { c.fillStyle = sh(col.length === 7 ? col : '#141518', .12); c.beginPath(); c.moveTo(-70, -150); c.lineTo(70, -150); c.lineTo(58, 0); c.lineTo(-58, 0); c.closePath(); c.fill(); c.fillRect(-84, -162, 168, 16); c.fillStyle = '#2a2a30'; c.fillRect(-4, -200, 8, 44); c.beginPath(); c.arc(0, -204, 8, 0, 7); c.fill(); }
    c.restore();
  };

  // ---------------- VEHICLES ----------------
  GZ.icecreamVan = (c, x, y, s = 1, open = 0, facing = 1) => {
    c.save(); c.translate(x, y); c.scale(s * facing, s); shadow(c, 0, 0, 340, .4);
    const L = 620, H = 350; c.lineWidth = 3.5; c.strokeStyle = INK;
    c.fillStyle = vgrad(c, -H, -40, '#f6eedc', '#e8dcc0'); c.beginPath(); c.moveTo(-L / 2, -60); c.lineTo(-L / 2, -H + 20); c.quadraticCurveTo(-L / 2, -H, -L / 2 + 20, -H); c.lineTo(L / 2 - 170, -H); c.lineTo(L / 2 - 90, -H + 130); c.lineTo(L / 2 - 10, -H + 150); c.quadraticCurveTo(L / 2, -H + 160, L / 2, -H + 180); c.lineTo(L / 2, -60); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#e88aa8'; c.fillRect(-L / 2 + 2, -150, L - 4, 34); c.fillStyle = '#7ac8d8'; c.fillRect(-L / 2 + 2, -116, L - 4, 14);
    c.fillStyle = '#9ac8e0'; c.beginPath(); c.moveTo(L / 2 - 166, -H + 18); c.lineTo(L / 2 - 102, -H + 126); c.lineTo(L / 2 - 166, -H + 126); c.closePath(); c.fill(); c.stroke();
    // serving hatch
    c.fillStyle = '#2a2420'; rr(c, -230, -300, 260, 130, 6); c.fill(); c.stroke(); if (open > 0) { glow(c, -100, -235, 140, '255,220,160', .35 * open); c.fillStyle = '#e8dcc0'; c.save(); c.beginPath(); c.moveTo(-230, -300); c.lineTo(30, -300); c.lineTo(50, -300 - 120 * open); c.lineTo(-250, -300 - 120 * open); c.closePath(); c.fill(); c.stroke(); c.restore(); }
    else { c.fillStyle = '#d8ccb0'; rr(c, -230, -300, 260, 130, 6); c.fill(); c.stroke(); }
    c.fillStyle = '#f4ead8'; c.fillRect(-240, -172, 280, 14); c.strokeRect(-240, -172, 280, 14);
    // cone sign on roof
    c.fillStyle = '#d8a860'; c.beginPath(); c.moveTo(-60, -H); c.lineTo(-80, -H - 60); c.lineTo(-40, -H - 60); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#f2b8c8'; c.beginPath(); c.arc(-60, -H - 70, 22, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#3a3a40'; c.fillRect(-L / 2, -64, L, 20);
    wheel(c, -L / 2 + 120, -36, 40, 0); wheel(c, L / 2 - 110, -36, 40, 0);
    c.restore();
  };
  GZ.lorry = (c, x, y, s = 1, label = 'AID', facing = 1, ang = 0) => {
    c.save(); c.translate(x, y); c.scale(s * facing, s); shadow(c, 0, 0, 480, .4); c.lineWidth = 3.5; c.strokeStyle = INK;
    const L = 880;
    // trailer load (canvas cover)
    c.fillStyle = vgrad(c, -360, -80, '#c8b898', '#a89878'); rr(c, -L / 2, -360, 600, 280, 10); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(60,40,20,.4)'; c.lineWidth = 3; for (let k = 1; k < 6; k++) { c.beginPath(); c.moveTo(-L / 2 + k * 100, -356); c.lineTo(-L / 2 + k * 100, -84); c.stroke(); }
    c.strokeStyle = INK; c.lineWidth = 3.5; c.fillStyle = '#f4ead8'; rr(c, -L / 2 + 150, -270, 300, 90, 6); c.fill(); c.stroke(); const lb = String(label || '').toUpperCase(); if (lb) tx(c, lb, -L / 2 + 300, -224, fit(c, lb, 270, 64, 'Anton'), '#2a3a5a', 'center', 'Anton');
    // chassis
    c.fillStyle = '#2a2a30'; c.fillRect(-L / 2, -84, L, 30);
    // cab
    c.fillStyle = vgrad(c, -400, -60, '#e8e4dc', '#c8c4bc'); c.beginPath(); c.moveTo(L / 2 - 250, -60); c.lineTo(L / 2 - 250, -390); c.quadraticCurveTo(L / 2 - 250, -400, L / 2 - 230, -400); c.lineTo(L / 2 - 60, -400); c.lineTo(L / 2 - 10, -250); c.lineTo(L / 2, -240); c.lineTo(L / 2, -60); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#8ab0c8'; c.beginPath(); c.moveTo(L / 2 - 150, -380); c.lineTo(L / 2 - 66, -380); c.lineTo(L / 2 - 28, -260); c.lineTo(L / 2 - 150, -260); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(L / 2 - 140, -372); c.lineTo(L / 2 - 110, -372); c.lineTo(L / 2 - 140, -300); c.fill();
    c.strokeRect(L / 2 - 236, -380, 70, 230); c.fillStyle = '#ffd870'; c.fillRect(L / 2 - 12, -150, 12, 30);
    c.fillStyle = '#3a3a40'; c.fillRect(L / 2 - 20, -90, 26, 34);
    for (const wx of [-L / 2 + 100, -L / 2 + 210, L / 2 - 140]) wheel(c, wx, -44, 46, ang);
    c.restore();
  };
  GZ.ambulance = (c, x, y, s = 1, lights = 0, facing = 1, ang = 0) => {
    c.save(); c.translate(x, y); c.scale(s * facing, s); shadow(c, 0, 0, 320, .4); c.lineWidth = 3.5; c.strokeStyle = INK; const L = 560;
    c.fillStyle = vgrad(c, -330, -50, '#fbfbf8', '#dcdcd6'); c.beginPath(); c.moveTo(-L / 2, -50); c.lineTo(-L / 2, -310); c.quadraticCurveTo(-L / 2, -330, -L / 2 + 20, -330); c.lineTo(L / 2 - 150, -330); c.lineTo(L / 2 - 60, -200); c.lineTo(L / 2, -190); c.lineTo(L / 2, -50); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#c8262e'; c.fillRect(-L / 2 + 2, -170, L - 4, 30); tx(c, 'AMBULANCE', -60, -232, 42, '#c8262e', 'center', 'Anton');
    c.fillStyle = '#8ab0c8'; c.beginPath(); c.moveTo(L / 2 - 146, -310); c.lineTo(L / 2 - 76, -206); c.lineTo(L / 2 - 146, -206); c.closePath(); c.fill(); c.stroke();
    const on = lights > 0 && Math.sin(lights * 40) > 0; c.fillStyle = on ? '#4aa0ff' : '#2a4a7a'; rr(c, -40, -356, 80, 26, 6); c.fill(); c.stroke(); if (lights > 0) glow(c, 0, -343, 160, on ? '90,160,255' : '255,60,60', .55);
    c.fillStyle = '#3a3a40'; c.fillRect(-L / 2, -62, L, 18); wheel(c, -L / 2 + 110, -38, 40, ang); wheel(c, L / 2 - 100, -38, 40, ang); c.restore();
  };
  GZ.tank = (c, x, y, s = 1, facing = 1) => {
    c.save(); c.translate(x, y); c.scale(s * facing, s); shadow(c, 0, 0, 420, .5); const col = '#1c1d1a'; c.fillStyle = col;
    rr(c, -380, -120, 760, 120, 50); c.fill(); c.beginPath(); c.moveTo(-360, -120); c.lineTo(-330, -200); c.lineTo(340, -200); c.lineTo(380, -120); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(-200, -200); c.lineTo(-170, -290); c.lineTo(150, -290); c.lineTo(200, -200); c.closePath(); c.fill(); c.fillRect(-100, -325, 80, 40); rr(c, 140, -262, 300, 22, 8); c.fill(); // barrel points AWAY (up-forward), no target
    c.fillStyle = '#2c2d29'; for (let k = 0; k < 7; k++) { c.beginPath(); c.arc(-300 + k * 100, -56, 34, 0, 7); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.06)'; c.fillRect(-330, -200, 670, 8); c.restore();
  };
  GZ.dozer = (c, x, y, s = 1, facing = 1) => {
    c.save(); c.translate(x, y); c.scale(s * facing, s); shadow(c, 0, 0, 380, .5); c.fillStyle = '#1c1d1a';
    rr(c, -300, -110, 520, 110, 46); c.fill(); c.fillRect(-260, -200, 420, 92); c.beginPath(); c.moveTo(-200, -200); c.lineTo(-180, -340); c.lineTo(90, -340); c.lineTo(120, -200); c.closePath(); c.fill();
    c.fillStyle = '#2c2d29'; for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(-250 + k * 105, -52, 32, 0, 7); c.fill(); }
    c.fillStyle = '#1c1d1a'; c.lineWidth = 22; c.strokeStyle = '#1c1d1a'; c.beginPath(); c.moveTo(160, -150); c.lineTo(290, -120); c.stroke(); c.beginPath(); c.moveTo(270, -230); c.quadraticCurveTo(350, -120, 300, 0); c.lineTo(340, 0); c.quadraticCurveTo(380, -140, 300, -240); c.closePath(); c.fill();
    c.fillStyle = 'rgba(160,190,200,.12)'; c.fillRect(-150, -320, 60, 50); c.fillRect(-60, -320, 110, 50); c.restore();
  };

  // ---------------- SHELTER / ENVIRONMENT ----------------
  GZ.tent = (c, x, y, s = 1, col = '#d8d0c0', lit = 0, flap = 0) => {
    c.save(); c.translate(x, y); c.scale(s, s); shadow(c, 0, 0, 240, .4); c.strokeStyle = INK; c.lineWidth = 3.5; c.lineJoin = 'round';
    const W = 420, H = 275, f = Math.sin(flap * 3) * 6;
    c.fillStyle = vgrad(c, -H, 0, sh(col, .08), sh(col, -.15)); c.beginPath(); c.moveTo(-W / 2, 0); c.lineTo(-W / 2 + 40, -H * .72); c.quadraticCurveTo(0, -H - 10, W / 2 - 40, -H * .72); c.lineTo(W / 2, 0); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(40,30,20,.3)'; c.lineWidth = 2; for (const k of [-120, -40, 40, 120]) { c.beginPath(); c.moveTo(k * .55, -H * .95); c.lineTo(k * 1.4, 0); c.stroke(); }
    // patch + plain tarp
    c.fillStyle = '#5a7a9a'; c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(80, -200); c.lineTo(160, -150 + f); c.lineTo(150, -90); c.lineTo(70, -120); c.closePath(); c.fill(); c.stroke();
    // door
    c.fillStyle = lit > 0 ? `rgb(${60 + 140 * lit},${40 + 100 * lit},${20 + 40 * lit})` : '#2a2018'; c.beginPath(); c.moveTo(-60, 0); c.lineTo(-10, -170); c.lineTo(50, 0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = sh(col, -.25); c.beginPath(); c.moveTo(-10, -170); c.quadraticCurveTo(-40 + f, -80, -78, 0); c.lineTo(-60, 0); c.closePath(); c.fill(); c.stroke();
    if (lit > 0) glow(c, -5, -60, 140, '255,190,110', .4 * lit);
    c.strokeStyle = '#6a5a4a'; c.lineWidth = 2; c.beginPath(); c.moveTo(-W / 2 + 40, -H * .72); c.lineTo(-W / 2 - 30, 0); c.moveTo(W / 2 - 40, -H * .72); c.lineTo(W / 2 + 30, 0); c.stroke(); c.restore();
  };
  GZ.waterTap = (c, x, y, s = 1, drip = 0) => {
    c.save(); c.translate(x, y); c.scale(s, s); shadow(c, 0, 0, 90, .35); c.strokeStyle = INK; c.lineWidth = 3;
    c.fillStyle = '#8a8a8a'; c.fillRect(-60, -18, 120, 18); c.strokeRect(-60, -18, 120, 18);
    c.fillStyle = vgrad(c, -150, 0, '#9aa0a6', '#6a7076'); c.fillRect(-9, -150, 18, 132); c.strokeRect(-9, -150, 18, 132);
    c.fillRect(-9, -150, 50, 14); c.strokeRect(-9, -150, 50, 14); c.fillRect(32, -150, 12, 30); c.strokeRect(32, -150, 12, 30); c.fillStyle = '#c8262e'; c.beginPath(); c.ellipse(16, -162, 14, 6, 0, 0, 7); c.fill(); c.stroke();
    if (drip) { for (let k = 0; k < 2; k++) { const u = ((drip * .9 + k * .5) % 1); c.fillStyle = 'rgba(140,200,240,.9)'; c.beginPath(); c.ellipse(38, -116 + u * 70, 3, 5, 0, 0, 7); c.fill(); } }
    GZ.jerrycan(c, 40, 0, 1, '#d8b830'); c.restore();
  };
  GZ.jerrycan = (c, x, y, s = 1, col = '#d8b830') => { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 3; c.fillStyle = vgrad(c, -70, 0, sh(col, .15), sh(col, -.2)); rr(c, -26, -70, 52, 70, 6); c.fill(); c.stroke(); c.fillStyle = sh(col, -.3); rr(c, -16, -82, 22, 12, 3); c.fill(); c.stroke(); c.strokeStyle = sh(col, -.3); c.beginPath(); c.moveTo(-18, -54); c.lineTo(18, -16); c.moveTo(18, -54); c.lineTo(-18, -16); c.stroke(); c.restore(); };
  GZ.sack = (c, x, y, s = 1, label = 'FLOUR') => { c.save(); c.translate(x, y); c.scale(s, s); shadow(c, 0, 0, 60, .3); c.strokeStyle = INK; c.lineWidth = 3; c.fillStyle = vgrad(c, -90, 0, '#f4eee0', '#d8cfbc'); c.beginPath(); c.moveTo(-42, 0); c.quadraticCurveTo(-50, -50, -36, -86); c.lineTo(36, -86); c.quadraticCurveTo(50, -50, 42, 0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-36, -86); c.lineTo(-30, -96); c.lineTo(30, -96); c.lineTo(36, -86); c.stroke(); if (label) tx(c, String(label).toUpperCase(), 0, -44, fit(c, String(label).toUpperCase(), 64, 20, 'Anton'), '#3a5a8a', 'center', 'Anton'); c.restore(); };
  GZ.parachute = (c, x, y, s = 1, open = 1, crate = true) => {
    c.save(); c.translate(x, y); c.scale(s, s); const u = eo(cl(open)), cw = 30 + 230 * u, ch = 30 + 120 * u, top = -80 - 160 - 120 * u;
    c.strokeStyle = 'rgba(40,30,20,.7)'; c.lineWidth = 1.5; for (const k of [-1, -.5, 0, .5, 1]) { c.beginPath(); c.moveTo(k * cw / 2, top + ch * .6); c.lineTo(k * 20, -80); c.stroke(); }
    c.strokeStyle = INK; c.lineWidth = 3; c.fillStyle = '#e8e2d4'; c.beginPath(); c.moveTo(-cw / 2, top + ch * .6); c.quadraticCurveTo(-cw / 2, top - ch * .2, 0, top - ch * .25); c.quadraticCurveTo(cw / 2, top - ch * .2, cw / 2, top + ch * .6);
    for (let k = 4; k >= -4; k--) c.quadraticCurveTo((k + .5) * cw / 8, top + ch * .4, k * cw / 8, top + ch * .6); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = 'rgba(90,120,150,.25)'; c.beginPath(); c.moveTo(0, top - ch * .25); c.quadraticCurveTo(cw * .15, top + ch * .2, cw / 8, top + ch * .6); c.lineTo(-cw / 8, top + ch * .6); c.quadraticCurveTo(-cw * .15, top + ch * .2, 0, top - ch * .25); c.fill();
    if (crate) { c.fillStyle = '#b89060'; c.fillRect(-50, -80, 100, 70); c.strokeRect(-50, -80, 100, 70); c.strokeStyle = 'rgba(60,40,20,.6)'; c.beginPath(); c.moveTo(-50, -45); c.lineTo(50, -45); c.moveTo(-50, -80); c.lineTo(50, -10); c.stroke(); c.strokeStyle = INK; c.fillStyle = '#7a5a3a'; c.fillRect(-56, -10, 112, 10); c.strokeRect(-56, -10, 112, 10); }
    c.restore();
  };
  GZ.camPole = (c, x, y, s = 1, scan = 0) => {
    c.save(); c.translate(x, y); c.scale(s, s); shadow(c, 0, 0, 60, .35); c.strokeStyle = INK; c.lineWidth = 3;
    c.fillStyle = '#7a7e84'; c.fillRect(-30, -20, 60, 20); c.strokeRect(-30, -20, 60, 20); c.fillStyle = vgrad(c, -420, 0, '#9aa0a6', '#5a6066'); c.fillRect(-8, -420, 16, 400); c.strokeRect(-8, -420, 16, 400);
    const cam = (dx, dy, f) => { c.save(); c.translate(dx, dy); c.scale(f, 1); c.fillStyle = '#e8e8e4'; rr(c, 0, -16, 70, 32, 6); c.fill(); c.stroke(); c.fillStyle = '#1a1a1e'; c.beginPath(); c.arc(70, 0, 12, 0, 7); c.fill(); c.stroke(); c.fillStyle = scan > 0 ? '#ff3a3a' : '#6a2a2a'; c.beginPath(); c.arc(12, -6, 4, 0, 7); c.fill(); c.fillStyle = '#e8e8e4'; c.fillRect(-8, -4, 10, 8); c.restore(); };
    cam(8, -400, 1); cam(-8, -340, -1);
    if (scan > 0) { c.save(); c.globalCompositeOperation = 'lighter'; const a = Math.sin(scan * Math.PI * 2) * .25 + .35; c.translate(90, -400); c.rotate(a); const g = c.createLinearGradient(0, 0, 360, 0); g.addColorStop(0, 'rgba(255,60,60,.45)'); g.addColorStop(1, 'rgba(255,60,60,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.lineTo(360, -60); c.lineTo(360, 60); c.closePath(); c.fill(); c.restore(); }
    c.restore();
  };
  GZ.yellowBlock = (c, x, y, s = 1, n) => {
    c.save(); c.translate(x, y); c.scale(s, s); shadow(c, 0, 0, 90, .4); c.strokeStyle = INK; c.lineWidth = 3;
    c.fillStyle = vgrad(c, -110, 0, '#f4d040', '#d8ae20'); c.beginPath(); c.moveTo(-70, 0); c.lineTo(-62, -110); c.lineTo(62, -110); c.lineTo(70, 0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = 'rgba(120,110,90,.35)'; const r = rnd(41); for (let k = 0; k < 18; k++) c.fillRect(-60 + r() * 120, -105 + r() * 100, 2 + r() * 6, 2 + r() * 4);
    c.fillStyle = 'rgba(160,150,130,.7)'; c.fillRect(-70, -12, 140, 12); if (n != null) tx(c, String(n), 0, -58, 40, '#2a2418', 'center', 'Anton'); c.restore();
  };
  GZ.swing = (c, x, y, s = 1, t = 0) => { c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#4a4a50'; c.lineWidth = 8; c.beginPath(); c.moveTo(-120, 0); c.lineTo(-90, -300); c.lineTo(90, -300); c.lineTo(120, 0); c.moveTo(-60, 0); c.lineTo(-90, -300); c.moveTo(60, 0); c.lineTo(90, -300); c.stroke(); const a = Math.sin(t * 1.6) * .12; c.translate(0, -300); c.rotate(a); c.strokeStyle = '#6a6a6a'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-30, 0); c.lineTo(-30, 220); c.moveTo(30, 0); c.lineTo(30, 220); c.stroke(); c.fillStyle = '#8a5a3a'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(-40, 218, 80, 12); c.strokeRect(-40, 218, 80, 12); c.restore(); };
  GZ.shoes = (c, x, y, s = 1) => { c.save(); c.translate(x, y); c.scale(s, s); shadow(c, 0, 0, 40, .3); c.strokeStyle = INK; c.lineWidth = 2.5; for (const [dx, col] of [[-16, '#d84a6a'], [14, '#d84a6a']]) { c.fillStyle = col; c.beginPath(); c.moveTo(dx - 14, 0); c.quadraticCurveTo(dx - 16, -14, dx - 4, -16); c.lineTo(dx + 6, -12); c.quadraticCurveTo(dx + 20, -8, dx + 18, 0); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#f4f0e8'; c.fillRect(dx - 14, -3, 32, 3); } c.restore(); };

  // ---------------- SMALL OBJECTS / UI ----------------
  GZ.qr = (c, x, y, s = 1) => { c.save(); c.translate(x, y); c.scale(s, s); const N = 21, cs = 60 / N; c.fillStyle = '#fff'; c.fillRect(-34, -34, 68, 68); c.fillStyle = '#111'; const r = rnd(2024);
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const fin = (a, b) => i >= a && i < a + 7 && j >= b && j < b + 7; if (fin(0, 0) || fin(0, 14) || fin(14, 0)) continue; if (r() < .48) c.fillRect(-30 + i * cs, -30 + j * cs, cs + .2, cs + .2); }
    for (const [a, b] of [[0, 0], [0, 14], [14, 0]]) { c.fillRect(-30 + a * cs, -30 + b * cs, 7 * cs, 7 * cs); c.fillStyle = '#fff'; c.fillRect(-30 + (a + 1) * cs, -30 + (b + 1) * cs, 5 * cs, 5 * cs); c.fillStyle = '#111'; c.fillRect(-30 + (a + 2) * cs, -30 + (b + 2) * cs, 3 * cs, 3 * cs); }
    c.restore(); };
  GZ.leaflet = (c, x, y, s = 1, rot = 0, kind = 'text') => {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.save(); drop(c, 6, 3, .3); c.fillStyle = '#f6f0e0'; c.fillRect(-35, -48, 70, 96); c.restore(); c.strokeStyle = 'rgba(60,40,20,.4)'; c.lineWidth = 1; c.strokeRect(-35, -48, 70, 96);
    c.fillStyle = '#c8262e'; c.fillRect(-30, -43, 60, 10); c.fillStyle = 'rgba(30,24,20,.75)';
    if (kind === 'qr') { for (let k = 0; k < 2; k++) c.fillRect(-28, -26 + k * 7, 56 - k * 12, 3); GZ.qr(c, 0, 16, .62); }
    else if (kind === 'map') { c.save(); c.translate(-12, -26); drawStrip(c, 0, 0, 24, { labels: false, cities: false, wadi: false, glow: 0 }); c.restore(); c.strokeStyle = '#c8262e'; c.lineWidth = 2; c.beginPath(); c.moveTo(14, -10); c.lineTo(14, 20); c.lineTo(8, 14); c.moveTo(14, 20); c.lineTo(20, 14); c.stroke(); }
    else for (let k = 0; k < 9; k++) c.fillRect(-28, -26 + k * 8, k % 3 === 2 ? 34 : 56, 3);
    c.restore(); };
  GZ.phone = (c, x, y, s = 1, screen = 'nosignal', t = 0) => {
    c.save(); c.translate(x, y); c.scale(s, s); c.save(); drop(c, 14, 6, .45); c.fillStyle = '#16161a'; rr(c, -55, -110, 110, 220, 16); c.fill(); c.restore();
    c.fillStyle = '#0c0c10'; rr(c, -48, -100, 96, 200, 10); c.fill(); c.save(); rr(c, -48, -100, 96, 200, 10); c.clip();
    if (screen === 'nosignal') { c.fillStyle = '#1e2430'; c.fillRect(-48, -100, 96, 200); c.fillStyle = 'rgba(255,255,255,.25)'; for (let k = 0; k < 4; k++) c.fillRect(-14 + k * 9, -10 - k * 6, 6, 10 + k * 6); c.strokeStyle = '#ff5a4a'; c.lineWidth = 4; c.beginPath(); c.moveTo(-22, -40); c.lineTo(22, 10); c.stroke(); tx(c, 'NO SIGNAL', 0, 40, 15, '#e8e8ec', 'center', 'Oswald'); tx(c, 'No service', 0, 60, 11, 'rgba(232,232,236,.6)', 'center', 'Oswald'); }
    else if (screen === 'grid') { c.fillStyle = '#e8dcbc'; c.fillRect(-48, -100, 96, 200); c.strokeStyle = 'rgba(60,40,20,.5)'; c.lineWidth = 1; for (let i = -48; i < 48; i += 16) for (let j = -84; j < 100; j += 16) { c.strokeRect(i, j, 16, 16); } const hi = Math.floor(t * 2) % 30; c.fillStyle = 'rgba(200,38,46,.55)'; c.fillRect(-48 + (hi % 6) * 16, -84 + Math.floor(hi / 6) * 16 * 2, 16, 16); c.fillStyle = '#c8262e'; c.fillRect(-48, -100, 96, 16); tx(c, 'EVACUATE BLOCK', 0, -92, 10, '#fff', 'center', 'Oswald'); }
    else if (screen === 'scan') { c.fillStyle = '#10161c'; c.fillRect(-48, -100, 96, 200); c.strokeStyle = '#5aff9a'; c.lineWidth = 2; c.beginPath(); c.ellipse(0, -10, 26, 34, 0, 0, 7); c.stroke(); const yy = -50 + ((t * .8) % 1) * 80; c.fillStyle = 'rgba(90,255,154,.5)'; c.fillRect(-40, yy, 80, 3); tx(c, 'SCANNING', 0, 60, 13, '#5aff9a', 'center', 'Oswald'); }
    else if (screen === 'map') { c.fillStyle = '#d8ccb0'; c.fillRect(-48, -100, 96, 200); drawStrip(c, -18, -84, 36, { labels: false, glow: 0 }); }
    else if (screen === 'alert') { c.fillStyle = '#2a1010'; c.fillRect(-48, -100, 96, 200); const p = .6 + .4 * Math.sin(t * 6); c.fillStyle = `rgba(220,40,40,${p})`; rr(c, -40, -40, 80, 70, 8); c.fill(); tx(c, '!', 0, -6, 44, '#fff', 'center', 'Anton'); tx(c, 'MOVE SOUTH', 0, 52, 13, '#ffd0c8', 'center', 'Oswald'); }
    c.fillStyle = 'rgba(255,255,255,.06)'; c.beginPath(); c.moveTo(-48, -100); c.lineTo(10, -100); c.lineTo(-48, 20); c.fill(); c.restore();
    c.fillStyle = '#000'; rr(c, -14, -96, 28, 6, 3); c.fill(); c.restore(); };
  GZ.key = (c, x, y, s = 1, rot = 0) => {
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.save(); drop(c, 8, 4, .4); c.strokeStyle = '#3a3430'; c.fillStyle = '#5a524a'; c.lineWidth = 14; c.beginPath(); c.arc(-40, 0, 22, 0, 7); c.stroke(); c.restore();
    c.strokeStyle = '#6a625a'; c.lineWidth = 9; c.beginPath(); c.arc(-40, 0, 22, 0, 7); c.stroke(); c.fillStyle = '#5a524a'; c.strokeStyle = INK; c.lineWidth = 2; rr(c, -18, -6, 82, 12, 4); c.fill(); c.stroke();
    c.fillRect(42, 6, 10, 18); c.strokeRect(42, 6, 10, 18); c.fillRect(56, 6, 8, 12); c.strokeRect(56, 6, 8, 12); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(-14, -4, 74, 3);
    c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 2; c.beginPath(); c.arc(-40, 0, 26, 3.6, 4.8); c.stroke(); c.restore(); };
  GZ.scanBox = (c, x, y, w = 200, h = 240, pct = 0, t = 0) => {
    c.save(); c.translate(x, y); const L = Math.min(w, h) * .22; c.strokeStyle = '#5aff9a'; c.lineWidth = 4; c.shadowColor = 'rgba(90,255,154,.8)'; c.shadowBlur = 10;
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { c.beginPath(); c.moveTo(sx * w / 2, sy * h / 2 - sy * L); c.lineTo(sx * w / 2, sy * h / 2); c.lineTo(sx * w / 2 - sx * L, sy * h / 2); c.stroke(); }
    const yy = -h / 2 + ((t * .7) % 1) * h; c.fillStyle = 'rgba(90,255,154,.35)'; c.fillRect(-w / 2, yy, w, 3); c.shadowBlur = 0;
    c.fillStyle = 'rgba(10,20,14,.75)'; c.fillRect(-w / 2, h / 2 + 10, w, 34); c.fillStyle = 'rgba(90,255,154,.3)'; c.fillRect(-w / 2 + 4, h / 2 + 14, (w - 8) * cl(pct / 100), 26);
    tx(c, 'MATCH ' + Math.round(pct) + '%', 0, h / 2 + 28, 20, '#9affc0', 'center', 'Oswald'); c.restore(); };
  GZ.dotGrid = (c, x, y, w, h, n = 100, t = 1, greyFrac = 0) => {
    const cols = Math.ceil(Math.sqrt(n * w / h)), rows = Math.ceil(n / cols), cw = w / cols, ch = h / rows, r = Math.min(cw, ch) * .34, R0 = rnd(17);
    const shown = Math.floor(cl(t) * n); for (let i = 0; i < shown; i++) { const cx = x + (i % cols + .5) * cw, cy = y + (Math.floor(i / cols) + .5) * ch, v = R0(); const g = i < greyFrac * n;
      c.fillStyle = g ? '#5a5a60' : v > .85 ? '#ff4a3a' : v > .55 ? '#f2a83a' : '#e8d070'; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill(); if (!g && v > .85) glow(c, cx, cy, r * 3, '255,74,58', .3); } };
  GZ.dial = (c, x, y, s = 1, v = 0) => {
    c.save(); c.translate(x, y); c.scale(s, s); c.save(); drop(c, 14, 6, .5); c.fillStyle = vgrad(c, -90, 90, '#2a2a30', '#141418'); c.beginPath(); c.arc(0, 0, 90, 0, 7); c.fill(); c.restore();
    const a0 = Math.PI * .75, a1 = Math.PI * 2.25; c.lineWidth = 12; c.lineCap = 'butt'; for (let k = 0; k < 20; k++) { const u = k / 20; c.strokeStyle = u < .5 ? '#e8d070' : u < .8 ? '#f2a83a' : '#ff4a3a'; c.beginPath(); c.arc(0, 0, 70, a0 + (a1 - a0) * u + .01, a0 + (a1 - a0) * (u + .05) - .01); c.stroke(); }
    c.fillStyle = '#d8d0c0'; for (const [k, l] of [[0, '1'], [.5, '50'], [1, '100']]) { const a = a0 + (a1 - a0) * k; tx(c, l, Math.cos(a) * 46, Math.sin(a) * 46, 13, '#d8d0c0', 'center', 'Oswald'); }
    const a = a0 + (a1 - a0) * cl((v - 1) / 99); c.strokeStyle = '#f4f0e8'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 66, Math.sin(a) * 66); c.stroke(); c.fillStyle = '#f4f0e8'; c.beginPath(); c.arc(0, 0, 9, 0, 7); c.fill();
    tx(c, String(Math.round(v)), 0, 50, 26, '#fff', 'center', 'Anton'); c.restore(); };
  GZ.vest = (c, x, y, s = 1) => {
    c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = INK; c.lineWidth = 3; c.fillStyle = '#6a6a6a'; c.beginPath(); c.arc(0, 0, 6, 0, 7); c.fill(); c.stroke(); c.lineWidth = 2; c.beginPath(); c.moveTo(-26, 22); c.lineTo(0, 4); c.lineTo(26, 22); c.stroke(); c.lineWidth = 3;
    c.save(); drop(c, 10, 6, .35); c.fillStyle = vgrad(c, 20, 170, '#3a6aa8', '#2a5288'); c.beginPath(); c.moveTo(-30, 20); c.lineTo(-62, 36); c.lineTo(-66, 168); c.lineTo(66, 168); c.lineTo(62, 36); c.lineTo(30, 20); c.quadraticCurveTo(0, 52, -30, 20); c.closePath(); c.fill(); c.restore(); c.stroke();
    c.strokeStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.moveTo(0, 46); c.lineTo(0, 168); c.stroke(); c.fillStyle = '#f4f4f0'; c.fillRect(-56, 92, 112, 34); tx(c, 'PRESS', 0, 110, 28, '#2a5288', 'center', 'Anton'); c.restore(); };
  GZ.blindfold = (c, x, y, s = 1) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#e8e2d4'; c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(-90, -6); c.quadraticCurveTo(0, -16, 90, -4); c.lineTo(88, 10); c.quadraticCurveTo(0, 2, -88, 8); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = 'rgba(80,70,60,.4)'; c.beginPath(); c.moveTo(-60, 0); c.quadraticCurveTo(0, -6, 60, 2); c.stroke(); c.restore(); };
  GZ.docCard = (c, x, y, s = 1, title = 'DOCUMENT', lines = [], stamp = null, t = 99) => {
    const W = 520, LH = 40, H = 130 + Math.max(3, lines.length) * LH + 50;
    c.save(); c.translate(x, y); c.scale(s, s); c.translate(-W / 2, -H / 2); c.save(); drop(c, 26, 12, .45); c.fillStyle = vgrad(c, 0, H, '#fbf8f0', '#ece6d8'); rr(c, 0, 0, W, H, 8); c.fill(); c.restore();
    c.fillStyle = '#2a2a34'; rr(c, 0, 0, W, 12, [8, 8, 0, 0]); c.fill(); const ti = String(title).toUpperCase(); tx(c, ti, 30, 60, fit(c, ti, W - 60, 40, 'Anton'), INK, 'left', 'Anton'); c.fillStyle = '#d8d2c4'; c.fillRect(30, 92, W - 60, 2);
    lines.forEach((ln, k) => { const o = typeof ln === 'string' ? { text: ln, t: 0 } : ln; if (t < (o.t ?? 0)) return; const u = cl((t - (o.t ?? 0)) / .4); c.save(); c.beginPath(); c.rect(24, 110 + k * LH, (W - 48) * (o.t > 0 ? u : 1), LH); c.clip(); const str = String(o.text); tx(c, str, 30, 130 + k * LH, fit(c, str, W - 60, 24, 'Oswald'), o.red ? RED : '#2a2420', 'left', 'Oswald'); c.restore(); });
    if (stamp) { const sp = typeof stamp === 'string' ? { text: stamp, t: 0 } : stamp; if (t >= (sp.t ?? 0)) { const u = cl((t - (sp.t ?? 0)) / .3), sc = 1 + (1 - eo(u)) * 1.2, col = sp.col || RED; c.save(); c.translate(W - 140, H - 70); c.rotate(-.12); c.scale(sc, sc); c.globalAlpha *= cl(u * 3) * .9; const st2 = String(sp.text).toUpperCase(); c.font = '40px Anton'; const sw = c.measureText(st2).width + 40; c.strokeStyle = col; c.lineWidth = 5; rr(c, -sw / 2, -32, sw, 64, 6); c.stroke(); tx(c, st2, 0, 2, 40, col, 'center', 'Anton'); c.restore(); } }
    c.restore(); };
  GZ.optionCard = (c, x, y, s = 1, letter = 'A', text = '', state = '', t = 1) => {
    if (t <= 0) return; const p = eback(cl(t)), W = 420, H = 150; c.save(); c.translate(x, y); c.scale(s * p, s * p); c.globalAlpha *= cl(t * 3) * (state === 'cross' ? .7 : 1);
    c.save(); drop(c, 18, 8, .45); c.fillStyle = vgrad(c, -H / 2, H / 2, '#2a2824', '#1a1816'); rr(c, -W / 2, -H / 2, W, H, 12); c.fill(); c.restore();
    c.strokeStyle = state === 'circle' ? '#5ad07a' : 'rgba(232,214,170,.45)'; c.lineWidth = 2.5; rr(c, -W / 2 + 4, -H / 2 + 4, W - 8, H - 8, 9); c.stroke();
    c.fillStyle = '#d8c08a'; rr(c, -W / 2 + 18, -H / 2 + 18, 100, H - 36, 8); c.fill(); tx(c, String(letter), -W / 2 + 68, 4, 72, '#1a1410', 'center', 'Anton');
    const words = String(text).toUpperCase().split(' '), mw = W - 160; let line = '', lines = []; c.font = '30px Oswald'; words.forEach(wd => { const t2 = line ? line + ' ' + wd : wd; if (c.measureText(t2).width > mw && line) { lines.push(line); line = wd; } else line = t2; }); lines.push(line); lines = lines.slice(0, 3);
    const fs = lines.length > 2 ? 24 : 30; lines.forEach((ln, i) => tx(c, ln, -W / 2 + 136, (i - (lines.length - 1) / 2) * fs * 1.15 + 2, fit(c, ln, mw, fs, 'Oswald'), '#f4ead2', 'left', 'Oswald'));
    const m = cl((t - .3) / .5) || (t >= 1 ? 1 : 0); if (state === 'cross' && m > 0) { c.strokeStyle = '#e0302a'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(-W / 2 + 20, -H / 2 + 20); c.lineTo(-W / 2 + 20 + (W - 40) * Math.min(1, m * 2), -H / 2 + 20 + (H - 40) * Math.min(1, m * 2)); if (m > .5) { const u = (m - .5) * 2; c.moveTo(W / 2 - 20, -H / 2 + 20); c.lineTo(W / 2 - 20 - (W - 40) * u, -H / 2 + 20 + (H - 40) * u); } c.stroke(); }
    if (state === 'circle' && m > 0) { c.strokeStyle = '#5ad07a'; c.lineWidth = 8; c.beginPath(); c.ellipse(0, 0, W / 2 + 14, H / 2 + 14, -.04, -1.6, -1.6 + Math.PI * 2 * m); c.stroke(); }
    c.restore(); };
  return GZ;
})();
