// UC act 1 - Finding One: ~600 cables on public maps, 35x round the Earth, Porthcurno 1870, hub of the Empire, 99% through cables, landing station + the dive.
// Plates: worldmap, space_globe (x2), landing_station (x2 + iris), cove_1870, telegraph_office, underwater (split), ocean_day (dive).
for (const n of ['worldmap', 'space_globe', 'landing_station', 'cove_1870', 'telegraph_office', 'underwater', 'ocean_day']) K.load(n, PL + n + '.jpg');
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/), i = Math.max(0, T.indexOf(w.split(' ')[0])), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const dateTag = (c, s, x, y, lt, t0, px = 40) => { const a = E.back(K.seg(lt, t0, t0 + .35)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.rotate(-.03); c.font = `${px}px Anton`; const w = c.measureText(s).width + 36; c.fillStyle = '#f4ead2'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -px * .75, w, px * 1.5, 6); c.fill(); c.stroke(); txt(c, s, 0, 0, px, '#8a2a1a', 'center', 'Anton'); c.restore(); };
const ntag = (c, name, x, y, lt, t0, px = 38) => { const a = pop(lt, t0, .4); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.font = `${px}px Anton`; const w = c.measureText(name).width + px * .9, h = px * 1.45; c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -w / 2 + 6, -h / 2 + 6, w, h, 10); c.fill(); c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -h / 2, w, h, 10); c.fill(); c.stroke(); txt(c, name, 0, 2, px, INK, 'center', 'Anton'); c.restore(); };
const unscale = cc => { const m = cc.getTransform(); cc.setTransform(Math.hypot(m.a, m.b), 0, 0, Math.hypot(m.c, m.d), m.e, m.f); };
// bolt-cutters held in the near hand (handles in the fist, jaws forward)
const HCUT = (s, open = () => 0) => ({ near: (cc, t) => { cc.save(); unscale(cc); UC.cutters(cc, 175 * s, 0, s, open(t), 0); cc.restore(); } });
// swimming frogman: rig drawn rotated about the feet, flutter kick + bubbles. ang 0 = upright, ~1.45 = horizontal heading right
const FROG = UC.FROGMAN('dive');
let SWC = null;
const swimmer = (c, lt, u, S, x, y, s, ang, extra = {}) => { const m = c.getTransform(), sc = Math.hypot(m.a, m.b); if (!SWC) SWC = document.createElement('canvas'); SWC.width = 1000; SWC.height = 1000; const ox = SWC.getContext('2d'); ox.setTransform(sc, 0, 0, sc, 500, 900);
  ox.save(); A.figure(ox, Object.assign({ x: 0, y: 0, s, ...FROG, facing: 1, mood: 'smug', shadowAlpha: 0, noSmooth: true,
  anim: (o, tt) => { o.pose = 'walk'; o.walkPhase = tt * 7; o.arms = () => ({ shL: -150, elL: -10, shR: 150, elR: -6 }); } }, extra), lt, u, S); ox.restore(); c.save(); c.translate(x, y); c.rotate(ang); c.scale(1 / sc, 1 / sc); c.drawImage(SWC, -500, -900); c.restore(); };
const caustics = (c, lt, x0, w, y0, h, a = .12) => { c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = `rgba(190,255,240,${a})`; c.lineWidth = 3; for (let k = 0; k < 26; k++) { const x = x0 + (k * 197) % w, y = y0 + (k * 113) % h, r = 26 + (k % 4) * 10; c.beginPath(); c.ellipse(x + Math.sin(lt * .8 + k) * 18, y, r, r * .35, Math.sin(lt * .5 + k) * .4, 0, 5 + Math.sin(lt + k)); c.stroke(); } c.restore(); };
const icon = (c, k, x, y, r) => { c.save(); c.translate(x, y); c.fillStyle = ['#f2c14a', '#5ad88a', '#e2342e'][k]; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#fff';
  if (k === 0) { c.fillRect(-r * .5, -r * .1, r, r * .45); c.beginPath(); c.moveTo(-r * .6, -r * .15); c.lineTo(0, -r * .55); c.lineTo(r * .6, -r * .15); c.fill(); }
  else if (k === 1) { rr(c, -r * .55, -r * .4, r * 1.1, r * .7, r * .2); c.fill(); c.beginPath(); c.moveTo(-r * .3, r * .25); c.lineTo(-r * .45, r * .55); c.lineTo(-r * .05, r * .28); c.fill(); }
  else { c.beginPath(); c.moveTo(-r * .3, -r * .45); c.lineTo(r * .5, 0); c.lineTo(-r * .3, r * .45); c.fill(); } c.restore(); };
const label = (c, s, x, y, lt, t0, col = '#fff') => { const a = pop(lt, t0, .35); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.font = '34px Anton'; const w = c.measureText(s).width + 30; c.fillStyle = 'rgba(6,20,30,.75)'; c.strokeStyle = col; c.lineWidth = 3; rr(c, -w / 2, -28, w, 56, 12); c.fill(); c.stroke(); txt(c, s, 0, 2, 34, col, 'center', 'Anton'); c.restore(); };
// screen-space sea atmosphere
const seaOver = (dark, rays = .6, snow = 40, fish = 6) => (c, lt) => { UC.godrays(c, lt, rays); UC.snow(c, lt, snow); UC.marine(c, lt, fish); if (dark) { c.fillStyle = `rgba(2,12,22,${dark})`; c.fillRect(0, 0, 1920, 1080); } };

// draw another plate full-screen with its own camera (world coords = that plate's px afterwards)
const subPlate = (c, name, z, x, y) => { const s = .75 * z; c.setTransform(s, 0, 0, s, 960 - x * s, 540 - y * s); c.drawImage(K.imgs[name], 0, 0, 2560, 1440); };
const ROUTES = [[[1180, 470], [760, 540]], [[1180, 470], [840, 500]], [[1170, 560], [990, 820]], [[1180, 470], [1120, 670]], [[1120, 670], [1360, 980]], [[1300, 530], [1540, 620]], [[1540, 640], [1680, 690]], [[1680, 690], [1860, 820]],
  [[1860, 820], [1920, 660]], [[1920, 660], [2080, 570]], [[2080, 570], [510, 540]], [[1860, 820], [1940, 960]], [[1940, 960], [2300, 1000]], [[2300, 1000], [510, 560]], [[510, 540], [240, 660]], [[760, 540], [990, 820]], [[990, 820], [1360, 980]], [[790, 900], [510, 560]]];
const COLS = ['#e2342e', '#2a8ad8', '#f2a02a', '#3ab06a', '#a050d0', '#e05a9a', '#1aa8a8', '#d8c020'];
const route = (c, k, p, lt) => { const [[x0, y0], [x1, y1]] = ROUTES[k]; let dx = x1 - x0; const wrap = Math.abs(dx) > 1200; // trans-Pacific routes run off the map edge and back in
  c.strokeStyle = COLS[k % 8]; c.lineWidth = 7; c.lineCap = 'round'; c.globalAlpha = .9;
  const seg = (ax, ay, bx, by, q) => { const mx = (ax + bx) / 2, my = (ay + by) / 2 + Math.abs(bx - ax) * .12; c.beginPath(); for (let i = 0; i <= 30 * q; i++) { const u = i / 30, x = (1 - u) * (1 - u) * ax + 2 * u * (1 - u) * mx + u * u * bx, y = (1 - u) * (1 - u) * ay + 2 * u * (1 - u) * my + u * u * by; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); };
  if (!wrap) seg(x0, y0, x1, y1, p); else { const L = x0 < x1 ? -1 : 1, e0 = L < 0 ? 150 : 2430, e1 = L < 0 ? 2430 : 150; seg(x0, y0, e0, (y0 + y1) / 2, Math.min(1, p * 2)); if (p > .5) seg(e1, (y0 + y1) / 2, x1, y1, (p - .5) * 2); }
  c.globalAlpha = 1; if (p >= 1) { const ph = (lt * .5 + k * .13) % 1; TW.glow(c, x0 + (x1 - x0) * (wrap ? 0 : ph), y0 + (y1 - y0) * (wrap ? 0 : ph), 30, '255,255,220', wrap ? 0 : .7); } };

window.SHOTS = [
  // 1.00 a big sea chart: coloured cable routes draw themselves across the oceans one after another; counter rolls to ~600; camera pulls out
  { plate: 'worldmap', cam: { z: [1.7, 1.02], x: [1120, 1280], y: [640, 720] }, bed: [['ocean_loop', .06], ['hum_loop', .05]], light: { dir: -1, key: 'rgba(255,220,160,.08)' },
    init: S => { const tFi = at(S, 'First,'), tGo = at(S, 'Good'), tSi = at(S, 'six'), tPu = at(S, 'public'), tMa = at(S, 'maps');
      const d0 = Math.max(.6, tGo - .3), d1 = tMa + .3;
      S.D.live = [(c, lt) => { TW.glow(c, 1280, 700, 1300, '255,230,180', .08 + .03 * Math.sin(lt)); ROUTES.forEach((r, k) => { const a = d0 + (d1 - d0) * k / ROUTES.length; const p = E.io(K.seg(lt, a, a + 1.1)); if (p > 0) route(c, k, p, lt); });
          for (const [x, y] of [[1180, 470], [760, 540], [1860, 820], [2080, 570], [510, 540], [2300, 1000]]) { c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 9 + Math.sin(lt * 4 + x) * 2, 0, 7); c.fill(); c.stroke(); } }];
      S.D.over = [(c, lt) => { if (lt < tSi - .4) return; const v = 600 * E.io(K.seg(lt, tSi - .4, tSi + 1.2)); c.save(); c.fillStyle = 'rgba(20,20,30,.75)'; rr(c, 1460, 170, 400, 170, 18); c.fill(); JD.counter(c, 1660, 240, 90, v); txt(c, 'CABLES ON THE SEABED', 1660, 312, 28, '#fff', 'center', 'Oswald'); c.restore(); },
        (c, lt) => K.card(c, '~600 CABLES', lt, { at: tSi, x: 560, y: 120, px: 60, rot: -2, bg: GOLD }),
        (c, lt) => K.card(c, 'STEP 1: FIND ONE', lt, { at: tFi, x: 960, y: 120, px: 44, rot: 1.5, until: tSi }),
        (c, lt) => K.card(c, 'PUBLIC MAPS', lt, { at: tPu, x: 520, y: 240, px: 36, rot: 2, bg: '#fff' })];
      S.D.sfx = [[tFi, 'paper', .35], [tGo, 'pop', .2], ...ROUTES.map((r, k) => [d0 + (d1 - d0) * k / ROUTES.length, 'tick', .15]), [tSi, 'chime', .3], [tPu, 'pop', .25], [tMa, 'whoosh_soft', .2]]; } },

  // 1.01 Earth in space: one cable winds round it lap after lap, a tally counts to 35; then an iris opens on a cable crawling up a beach
  { plate: 'space_globe', cam: { z: [1.0, 1.15], x: [1280, 1500], y: [720, 740] }, bed: [['drone', .08]], light: {},
    init: S => { const tLa = at(S, 'Laid'), tWr = at(S, 'wrap'), tTh = at(S, 'thirty-five'), tEv = at(S, 'every'), tBe = at(S, 'beach.');
      const w0 = tWr - .3, w1 = tTh + .6;
      S.D.live = [(c, lt) => { TW.glow(c, 1900, 760, 760, '100,180,255', .12); const p = E.io(K.seg(lt, w0, w1)); UC.globe(c, 1900, 760, 600, lt, { draw: 1, laps: 35, lapP: 35 * p }); }];
      S.D.over = [(c, lt) => { if (lt < w0) return; const n = Math.floor(35 * E.io(K.seg(lt, w0, w1))); c.fillStyle = 'rgba(10,16,30,.75)'; rr(c, 120, 300, 520, 300, 22); c.fill(); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 3; c.stroke();
          txt(c, 'LAPS OF THE EARTH', 380, 360, 34, '#9ae8ff', 'center', 'Anton'); JD.counter(c, 380, 470, 130, n); },
        (c, lt) => K.card(c, '35x ROUND THE EARTH', lt, { at: tTh, x: 560, y: 160, px: 54, rot: -2, bg: GOLD, until: tEv }),
        (c, lt) => K.card(c, 'END TO END', lt, { at: tLa, x: 380, y: 680, px: 34, rot: 2, until: tEv }),
        (c, lt) => { const a = E.io(K.seg(lt, tEv - .3, tEv + .5)); if (a <= 0) return; c.save(); c.beginPath(); c.arc(960, 540, 1150 * a, 0, 7); c.clip(); subPlate(c, 'landing_station', 2.0, 520, 1000);
          const g = c.createLinearGradient(0, 760, 0, 1000); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,240,220,.25)'); c.fillStyle = g; c.fillRect(0, 760, 1100, 300);
          for (let k = 0; k < 4; k++) { const ph = (lt * .35 + k / 4) % 1; c.strokeStyle = `rgba(255,255,255,${.7 * (1 - ph)})`; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 860 + ph * 60); c.quadraticCurveTo(400, 880 + ph * 60, 900, 850 + ph * 70); c.stroke(); }
          UC.cable(c, -20, 800, 1000, 1180, lt, { flow: 1.5, w: 16, sag: -40, n: 8 }); K.screen(c); c.restore(); K.card(c, 'EVERY ONE ENDS ON A BEACH', lt, { at: tEv + .2, x: 960, y: 130, px: 50, rot: -1.5, bg: '#fff' }); }];
      S.D.sfx = [[tLa, 'whoosh_soft', .2], [w0, 'riser', .2], ...Array.from({ length: 10 }, (_, k) => [w0 + (w1 - w0) * k / 10, 'whoosh_soft', .12]), [tTh, 'chime', .3], [tEv - .3, 'whoosh', .3], [tBe, 'pop', .25]]; } },

  // 1.02 Porthcurno 1870 at golden hour: three labourers walk up the sand hauling a thick telegraph cable out of the surf; gulls cross; the hut waits
  { plate: 'cove_1870', cam: { z: [1.3, 1.36], x: [1000, 1300], y: [920, 900] }, bed: [['ocean_loop', .14], ['wind_loop', .06], ['birds_loop', .05]], light: { dir: 1, key: 'rgba(255,200,120,.12)' },
    init: S => { const tBr = at(S, 'Britain'), tEi = at(S, 'eighteen'), tPo = at(S, 'Portugal'), tHa = at(S, 'hauled'), tCo = at(S, 'Cornwall'), tPc = at(S, 'Porthcurno.');
      const FL = 1240, X = [0, 0, 0], dur = S.end - S.start;
      S.D.live = [(c, lt) => { TW.glow(c, 1490, 600, 500, '255,210,140', .2); for (let k = 0; k < 5; k++) { const ph = (lt * .25 + k / 5) % 1, y = 880 + ph * 150; c.strokeStyle = `rgba(255,255,255,${.6 * Math.sin(ph * Math.PI)})`; c.lineWidth = 5; c.beginPath(); c.moveTo(1100 + k * 40, y); c.quadraticCurveTo(1500, y + 20, 2000, y - 10); c.stroke(); }
          A.birds(300, 300, 5, 70, 1.4)(c, lt); A.birds(1600, 220, 3, -40, 1.1)(c, lt); }];
      const man = (k, x0, s) => ({ x: x0, y: FL + k * 12, s, ...UC.LABOURER(k), facing: -1, mood: k === 1 ? 'angry' : 'neutral', walk: { x0, x1: x0 - 380, t0: 0, dur }, arms: () => ({ shL: 40, elL: -80, shR: 48, elR: -80 }), anim: (o) => { X[k] = o.x; } });
      S.D.figs = [man(0, 900, 1.3), man(1, 1220, 1.3), man(2, 1540, 1.32)];
      S.D.front = [(c, lt) => { const pts = [[X[0] - 320, FL - 250], ...X.map((x, k) => [x - 30, FL + k * 12 - 205 + Math.sin(lt * 5.4 + k) * 4]), [2000, 980], [2300, 1000]]; c.strokeStyle = INK; c.lineWidth = 30; c.lineCap = 'round'; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.strokeStyle = '#3a3026'; c.lineWidth = 22; c.stroke(); c.strokeStyle = 'rgba(255,220,160,.35)'; c.lineWidth = 4; c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y - 6) : c.moveTo(x, y - 6)); c.stroke();
          for (let k = 0; k < 6; k++) { const ph = (lt * .8 + k / 6) % 1; c.fillStyle = `rgba(255,255,255,${.7 * (1 - ph)})`; c.beginPath(); c.arc(1990 + k * 20 - ph * 20, 975 - ph * 40, 6 + ph * 6, 0, 7); c.fill(); } }];
      S.D.over = [(c, lt) => dateTag(c, 'PORTHCURNO 1870', 360, 110, lt, tEi, 46), (c, lt) => K.card(c, 'FROM PORTUGAL', lt, { at: tPo, x: 1500, y: 150, px: 40, rot: 2, bg: GOLD }), (c, lt) => K.card(c, 'CORNWALL', lt, { at: tCo, x: 1500, y: 250, px: 34, rot: -2 })];
      S.D.sfx = [[.2, 'footsteps', .2], [tBr, 'swell', .15], [tEi, 'pop', .3], [tPo, 'whoosh_soft', .2], [tHa, 'creak', .35], [tHa + .6, 'scrape', .3], [tPc, 'thud', .3]]; } },

  // 1.03 inside the station: two clerks tap brass keys; a panel shows the cables multiplying into a fan to far ports, counter to 14
  { plate: 'telegraph_office', cam: { z: [1.25, 1.12], x: [1280, 1280], y: [820, 800] }, bed: [['office_loop', .08], ['night_loop', .05]], light: { dir: -1, key: 'rgba(255,200,120,.1)' },
    init: S => { const tWi = at(S, 'Within'), tBu = at(S, 'busiest'), tEm = at(S, 'Empire,'), tDo = at(S, 'dozen'), tSe = at(S, 'sea.');
      const PORTS = ['LISBON', 'GIBRALTAR', 'MALTA', 'ALEXANDRIA', 'ADEN', 'BOMBAY', 'MADEIRA', 'VIGO', 'BREST', 'SCILLY', 'CAPE VERDE', 'ST VINCENT', 'PERNAMBUCO', 'SUEZ'];
      S.D.live = [(c, lt, u) => { TW.glow(c, 600, 430, 260, '255,200,120', .3 + .05 * Math.sin(lt * 7)); TW.glow(c, 1960, 430, 260, '255,200,120', .3 + .05 * Math.sin(lt * 6 + 1));
          const tap = (k) => Math.max(0, Math.sin(lt * (9 + k * 2) + k)) > .6;
          A.figure(c, { x: 720, y: 1170, s: 1.45, ...UC.CLERK(), facing: -1, mood: 'neutral', shadowAlpha: 0, arms: () => ({ shR: 55, elR: tap(0) ? -55 : -40, shL: 20, elL: -60 }), anim: (o, tt) => { o.lean = 8 + Math.sin(tt * 1.3) * 2; } }, lt, u, S);
          A.figure(c, { x: 1980, y: 1170, s: 1.42, ...UC.CLERK(), look: Object.assign({}, UC.CLERK().look, { hairCol: '#2a1a10' }), facing: -1, mood: 'happy', shadowAlpha: 0, arms: () => ({ shR: 50, elR: tap(1) ? -58 : -42, shL: 15, elL: -55 }), anim: (o, tt) => { o.lean = 6 + Math.sin(tt * 1.1) * 2; } }, lt, u, S);
          for (const [x0, w] of [[190, 920], [1450, 920]]) c.drawImage(K.imgs.telegraph_office, x0, 985, w, 280, x0, 985, w, 280);
          for (const [x, k] of [[520, 0], [1800, 1]]) if (tap(k)) { c.fillStyle = 'rgba(255,240,180,.8)'; c.beginPath(); c.arc(x, 975, 8, 0, 7); c.fill(); }
          // paper tape curls out of the inkers
          for (const x of [380, 1660]) { c.strokeStyle = '#f2ead6'; c.lineWidth = 6; c.beginPath(); c.moveTo(x, 990); for (let i = 0; i < 12; i++) c.lineTo(x - 10 + Math.sin(lt * 2 + i) * 10, 1000 + i * 9); c.stroke(); } }];
      S.D.over = [(c, lt) => { const a = E.out(K.seg(lt, tWi, tWi + .5)); if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(14,26,40,.88)'; rr(c, 230, 60, 1460, 360, 20); c.fill(); c.strokeStyle = GOLD; c.lineWidth = 4; c.stroke();
          const hx = 380, hy = 240, n = Math.round(1 + 13 * E.io(K.seg(lt, tWi + .4, tDo + .4)));
          for (let k = 0; k < n; k++) { const ex = 1000 + (k % 2) * 380, ey = 92 + k * 22, p = E.out(K.seg(lt, tWi + .4 + k * .25, tWi + 1 + k * .25)); c.strokeStyle = COLS[k % 8]; c.lineWidth = 4; c.beginPath(); c.moveTo(hx, hy); c.quadraticCurveTo(700, hy, hx + (ex - hx) * p, hy + (ey - hy) * p); c.stroke(); if (p > .9) txt(c, PORTS[k], ex + 10, ey, 20, '#fff', 'left', 'Oswald'); }
          c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(hx, hy, 22, 0, 7); c.fill(); c.stroke(); txt(c, 'PORTHCURNO', hx, hy + 52, 30, GOLD, 'center', 'Anton'); JD.counter(c, 680, 370, 50, n); txt(c, 'CABLES', 760, 372, 30, '#fff', 'left', 'Anton'); c.restore(); },
        (c, lt) => K.card(c, 'HUB OF THE EMPIRE', lt, { at: tBu, x: 1000, y: 470, px: 44, rot: 2, bg: GOLD })];
      S.D.sfx = [...Array.from({ length: 16 }, (_, k) => [.4 + k * .55, 'tick', .18]), [tWi, 'whoosh_soft', .25], [tBu, 'chime', .25], [tEm, 'swell', .15], [tDo, 'pop', .3], [tSe, 'swell', .15]]; } },

  // 1.04 split: a satellite dribbles a trickle of data down to Earth | a seabed cable roars with a torrent; centre pie fills to 99%
  { draw: (c, lt) => { c.fillStyle = '#000'; c.fillRect(0, 0, 1920, 1080); }, cam: { z: [1, 1], x: [960, 960], y: [540, 540] }, bed: [['drone', .07], ['ocean_loop', .08]], sub: 'top',
    init: S => { const tSu = at(S, 'surprises'), tSa = at(S, 'satellites.'), tNi = at(S, 'ninety-nine'), tCa = at(S, 'cables');
      S.D.over = [(c, lt) => { const sl = 1 - E.io(K.seg(lt, 0, .6)) * 0; c.save(); c.beginPath(); c.rect(0, 0, 956, 1080); c.clip(); subPlate(c, 'space_globe', 1.05 + lt * .01, 1500, 760);
          UC.satellite(c, 900, 420, .55, lt); for (let k = 0; k < 4; k++) { const ph = (lt * .25 + k / 4) % 1; if (Math.sin(lt * 3 + k * 2) > -.2) { c.fillStyle = `rgba(255,240,150,${1 - ph})`; c.beginPath(); c.arc(900 + ph * 500, 470 + ph * 260, 7, 0, 7); c.fill(); } } K.screen(c); c.restore();
          c.save(); c.beginPath(); c.rect(964, 0, 956, 1080); c.clip(); subPlate(c, 'underwater', 1.6, 1500, 1060); UC.cable(c, 700, 1200, 2400, 1215, lt, { flow: 6, icons: true, n: 30, w: 30 }); TW.glow(c, 1500, 1205, 700, '120,230,255', .25 + .08 * Math.sin(lt * 5)); K.screen(c); UC.godrays(c, lt, .4); c.restore();
          c.fillStyle = '#fff'; c.fillRect(956, 0, 8, 1080);
          txt(c, 'SATELLITES', 480, 700, 52, '#fff', 'center', 'Anton'); txt(c, 'UNDER 1%', 480, 760, 40, '#9ab', 'center', 'Anton'); txt(c, 'SEA CABLES', 1440, 700, 52, '#fff', 'center', 'Anton'); },
        (c, lt) => { const p = .99 * E.io(K.seg(lt, tNi - .3, tNi + 1.2)); if (lt < tSa - .5) return; const a = E.back(K.seg(lt, tSa - .5, tSa)), X = 960, Y = 450, r = 180 * a; c.save(); c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.arc(X + 8, Y + 8, r, 0, 7); c.fill();
          c.fillStyle = '#d8dce4'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.arc(X, Y, r, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#1aa8d8'; c.beginPath(); c.moveTo(X, Y); c.arc(X, Y, r, -Math.PI / 2, -Math.PI / 2 + p * 7 / 1.114); c.closePath(); c.fill(); c.stroke();
          if (p > .01) { JD.counter(c, X, Y, 90, Math.round(p * 100)); txt(c, '%', X + 95, Y + 10, 50, '#fff', 'center', 'Anton'); } txt(c, lt > tNi ? 'OF DATA CROSSING AN OCEAN' : '', X, Y + r + 50, 30, '#fff', 'center', 'Anton'); c.restore(); },
        (c, lt) => K.card(c, "IT'S NOT SATELLITES", lt, { at: tSa - .3, x: 480, y: 590, px: 40, rot: -2, bg: '#fff', until: tCa }),
        (c, lt) => K.card(c, '99% THROUGH CABLES', lt, { at: tCa, x: 1440, y: 830, px: 48, rot: 2, bg: GOLD })];
      S.D.sfx = [[tSu, 'tension', .15], [tSa - .3, 'whoosh', .3], [tSa, 'tick', .2], [tNi - .3, 'riser', .25], [tNi + 1, 'chime', .35], [tCa, 'whoosh_soft', .3]]; } },

  // 1.05 a plain landing station in the dunes; data lines pulse inland; then cut to open sea: the frogman stands in a dinghy and dives in with a splash
  { plate: 'landing_station', cam: { z: [1.3, 1.45], x: [1450, 1520], y: [940, 950] }, bed: [['wind_loop', .08], ['ocean_loop', .1], ['hum_loop', .05]], light: { dir: 1, key: 'rgba(255,170,140,.08)' },
    init: S => { const tLa = at(S, 'landing'), tPl = at(S, 'plain-looking'), tPa = at(S, 'pass'), tPi = at(S, 'pick'), tDv = at(S, 'dive.'), tYou = Math.max(tPi + .8, tDv - .9);
      S.D.live = [(c, lt) => { TW.glow(c, 1720, 1010, 120, '255,220,150', .5 + .1 * Math.sin(lt * 3)); TW.glow(c, 2040, 380, 40, '255,60,40', Math.sin(lt * 4) > 0 ? .8 : .1);
          UC.cable(c, 200, 920, 1500, 1250, lt, { flow: 1.2, w: 18, sag: -30, n: 8 });
          const on = K.seg(lt, tPa - .3, tPa + .5); if (on > 0) for (const [x1, y1] of [[2560, 1180], [2560, 1320], [2560, 1080]]) { c.strokeStyle = `rgba(120,230,255,${.5 * on})`; c.lineWidth = 6; c.setLineDash([24, 18]); c.lineDashOffset = -lt * 120; c.beginPath(); c.moveTo(1900, 1250); c.lineTo(x1, y1); c.stroke(); c.setLineDash([]); } }];
      S.D.over = [(c, lt) => ntag(c, 'LANDING STATION', 960, 120, lt, tLa, 46), (c, lt) => K.card(c, 'PLAIN-LOOKING', lt, { at: tPl, x: 1500, y: 240, px: 36, rot: 2, bg: '#fff', until: tPi }), (c, lt) => K.card(c, 'DATA HEADS INLAND', lt, { at: tPa, x: 1480, y: 330, px: 32, rot: -2, bg: GOLD, until: tPi }),
        (c, lt, u) => { const a = E.io(K.seg(lt, tPi - .2, tPi + .4)); if (a <= 0) return; c.save(); c.beginPath(); c.rect(1920 * (1 - a), 0, 1920 * a, 1080); c.clip(); subPlate(c, 'ocean_day', 1.25 + .05 * K.seg(lt, tPi, tDv + 2), 1300, 760);
          const WL = 860, bob = Math.sin(lt * 1.6) * 6, k = K.seg(lt, tYou, tYou + 1.1);
          // frogman: stands in the dinghy, then a head-first dive arcing over the tube into the water
          const fx = 1300 + 520 * k, fy = 840 + bob - 300 * Math.sin(Math.PI * Math.min(1, k * 1.1)) + (k > .6 ? (k - .6) * 500 : 0), ang = 2.7 * E.io(k);
          if (k < 1) { c.save(); c.beginPath(); c.rect(0, 0, 2560, WL + bob); c.clip(); swimmer(c, lt, u, S, fx, fy, 1.15, ang, { mood: k > 0 ? 'happy' : 'smug', anim: (o, tt) => { if (k <= 0) { o.pose = 'stand'; o.lean = Math.sin(tt * 1.5) * 2; } else { o.pose = 'walk'; o.walkPhase = tt * 5; o.arms = () => ({ shL: -150, elL: -10, shR: 150, elR: -6 }); } } }); c.restore(); }
          // dinghy hull in front of his feet
          c.fillStyle = '#e8622a'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, 1000, 790 + bob, 660, 70, 35); c.fill(); c.stroke(); c.fillStyle = '#2a2e34'; rr(c, 1040, 840 + bob, 580, 30, 10); c.fill(); c.stroke(); txt(c, 'DIVE', 1330, 822 + bob, 30, '#fff', 'center', 'Anton');
          c.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 6; i++) c.fillRect(980 + i * 130 + Math.sin(lt * 2 + i) * 10, 875 + bob, 60, 5);
          if (k > .75) { const p = K.seg(lt, tYou + .85, tYou + 2); for (let i = 0; i < 14; i++) { const an = -Math.PI * (i + .5) / 14, d = 40 + p * 200; c.fillStyle = `rgba(255,255,255,${1 - p})`; c.beginPath(); c.arc(1820 + Math.cos(an) * d, WL + Math.sin(an) * d * (1.2 - p) + p * p * 120, 10 * (1 - p) + 3, 0, 7); c.fill(); }
            c.strokeStyle = `rgba(255,255,255,${.8 * (1 - p * .7)})`; c.lineWidth = 5; c.beginPath(); c.ellipse(1820, WL + 4, 60 + p * 260, 12 + p * 30, 0, 0, 7); c.stroke(); UC.bubbles(c, 1820, WL + 80, lt, 6); }
          K.screen(c); c.restore(); K.card(c, 'YOU DIVE', lt, { at: tDv, x: 960, y: 130, px: 56, rot: -2, bg: '#e2342e', color: '#fff' }); }];
      S.D.sfx = [[tLa, 'pop', .3], [tPl, 'tick', .2], [tPa, 'chime', .2], [tPi - .2, 'whoosh', .3], [tYou, 'breath', .25], [tYou + .9, 'thud', .35], [tYou + .95, 'swell', .3], [tDv, 'hit', .2]]; } },
];
