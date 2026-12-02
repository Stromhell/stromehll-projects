// UC act 2 - Inside the Hose: lift the hose-thin cable, cut through the layers (plastic, steel, shark), insulation/copper/steel wire to the glass core,
// hair-thin glass + invisible infrared laser, torch in a corridor fades, straw bends in water, total internal reflection zigzag, repeaters every ~80 km powered by the copper.
// Plates: seabed (x2: centre close with the frogman, long pan along the cable), deep (x2: cutaway backdrop, darker + tighter second time), lab_wb, corridor, kitchen_night (blurred backdrop), underwater (blurred backdrop).
for (const n of ['seabed', 'deep', 'lab_wb', 'corridor', 'kitchen_night', 'underwater']) K.load(n, PL + n + '.jpg');
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/), i = Math.max(0, T.indexOf(w.split(' ')[0])), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const ease = (lt, t0, a, b, d = .8) => a + (b - a) * E.io(K.seg(lt, t0, t0 + d));
const ntag = (c, name, x, y, lt, t0, opts = {}) => { const a = pop(lt, t0, .4), o = 1 - K.seg(lt, (opts.until ?? 999) - .3, opts.until ?? 999); if (a <= 0 || o <= 0) return; const px = opts.px ?? 38; c.save(); c.globalAlpha = o; c.translate(x, y); c.scale(a, a); c.rotate(opts.rot ?? 0); c.font = `${px}px Anton`;
  const w = c.measureText(name).width + px * .9, h = px * 1.45; c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -w / 2 + 6, -h / 2 + 6, w, h, 10); c.fill(); c.fillStyle = opts.bg || GOLD; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -h / 2, w, h, 10); c.fill(); c.stroke(); txt(c, name, 0, 2, px, opts.col || INK, 'center', 'Anton'); c.restore(); };
const topc = (c, s, lt, t0, o = {}) => K.card(c, s, lt, Object.assign({ at: t0, x: 960, y: 96, px: 50, rot: -1.5, bg: GOLD }, o));
const sea = (c, lt, a = .5) => { UC.snow(c, lt, 70); UC.godrays(c, lt, a); };
const dark = (c, a) => { c.save(); K.screen(c); c.fillStyle = `rgba(2,8,16,${a})`; c.fillRect(0, 0, SW, SH); c.restore(); };
const puff = (c, x, y, lt, t0, n = 10, sc = 1) => { const u = lt - t0; if (u < 0 || u > 1.8) return; for (let k = 0; k < n; k++) { const a = Math.PI + (k / (n - 1)) * Math.PI, d = (40 + k % 3 * 25) * E.out(Math.min(1, u / 1.2)) * sc; c.fillStyle = `rgba(200,210,190,${.45 * (1 - u / 1.8)})`; c.beginPath(); c.arc(x + Math.cos(a) * d * 2, y + Math.sin(a) * d * .5 - u * 20, (16 + k % 4 * 6) * sc * (1 + u * .6), 0, 7); c.fill(); } };
const spark = (c, x, y, lt, t0, r = 80, col = '255,240,180') => { const u = (lt - t0) / .6; if (u < 0 || u > 1) return; c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = `rgba(${col},${1 - u})`; c.lineWidth = 5; c.lineCap = 'round'; for (let k = 0; k < 10; k++) { const a = k * .628 + .3, d0 = r * u * .4, d1 = r * (.3 + u); c.beginPath(); c.moveTo(x + Math.cos(a) * d0, y + Math.sin(a) * d0); c.lineTo(x + Math.cos(a) * d1, y + Math.sin(a) * d1); c.stroke(); } c.restore(); };
const motes = (c, lt, n, x0, w, y0, h, col = '255,240,200', a = .25) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263.7 + lt * 9 * (1 + k % 3)) % w, y = y0 + (k * 151.3 + Math.sin(lt * .7 + k) * 30 + 4000) % h; c.fillStyle = `rgba(${col},${a * (.5 + .5 * Math.sin(lt * 2 + k))})`; c.beginPath(); c.arc(x, y, 2 + k % 3, 0, 7); c.fill(); } };
const arrow = (c, pts, col, w = 10, head = 26) => { c.save(); c.strokeStyle = INK; c.lineWidth = w + 6; c.lineJoin = 'round'; c.lineCap = 'round'; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); c.strokeStyle = col; c.lineWidth = w; c.stroke();
  const [a, b] = [pts[pts.length - 2], pts[pts.length - 1]], ang = Math.atan2(b[1] - a[1], b[0] - a[0]); c.translate(b[0], b[1]); c.rotate(ang); c.fillStyle = col; c.beginPath(); c.moveTo(head * .6, 0); c.lineTo(-head * .6, -head * .6); c.lineTo(-head * .6, head * .6); c.closePath(); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); c.restore(); };
// shark flipped to face left (kit draws it facing right)
const sharkL = (c, x, y, s, lt, bite) => { c.save(); c.translate(x, y); c.scale(-1, 1); UC.shark(c, 0, 0, s, lt, bite); c.restore(); };
const FROG = { ...UC.FROGMAN('dive') }, FL = 1205;

window.SHOTS = [
  // 2.00 seabed, centre: the frogman bends and lifts the hose-thin cable off the sand (sand puffs); fish pass; inset: an armful of Atlantic cables like garden hoses
  { plate: 'seabed', cam: { z: [1.12, 1.26], x: [1260, 1300], y: [820, 860] }, bed: [['ocean_loop', .3], ['drone', .06]], light: { dir: -1, key: 'rgba(160,240,230,.16)' },
    init: S => { const tPi = at(S, 'pick'), tBa = at(S, 'barely'), tGa = at(S, 'garden'), tCa = at(S, 'carry'), tAt = at(S, 'Atlantic'), X = 1290;
      const lift = lt => E.io(K.seg(lt, tPi - .1, tPi + .9));
      S.D.live = [(c, lt) => { UC.fish(c, ((lt * 60) % 3400) - 500, 520, .9, lt, 10); UC.bubbles(c, X - 40, FL - 560, lt, 6); puff(c, X - 260, FL, lt, tPi, 10); puff(c, X + 300, FL, lt, tPi + .1, 10); }];
      // cable: lies on the sand, then rises into both hands at chest height
      S.D.front = [(c, lt) => { const u = lift(lt), hy = FL - 8 - u * 300; c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
        const path = () => { c.beginPath(); c.moveTo(-100, FL + 4); c.bezierCurveTo(500, FL + 6, X - 420, FL, X - 200, FL - u * 40); c.bezierCurveTo(X - 120, hy + 60 * u, X - 60, hy, X + 10, hy + 10 * u); c.bezierCurveTo(X + 90, hy + 20 * u, X + 160, hy + 90 * u, X + 260, FL - u * 30); c.bezierCurveTo(X + 500, FL + 6, 2200, FL + 2, 2700, FL + 6); };
        path(); c.strokeStyle = INK; c.lineWidth = 22; c.stroke(); path(); c.strokeStyle = '#2a3038'; c.lineWidth = 15; c.stroke(); path(); c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 3; c.stroke(); c.restore(); }];
      S.D.figs = [{ x: X, y: FL, s: 1.5, ...FROG, facing: 1, mood: 'happy', anim: (o, lt) => { o.lean = Math.sin(lt * 1.3) * 2; const u = lift(lt); if (lt < tPi - .1) o.pose = 'squat'; else if (u < 1) o.pose = 'reach'; else { o.pose = 'stand'; o.arms = CARRY; o.mood = lt > tBa ? 'shocked' : 'happy'; } } }];
      S.D.over = [(c, lt) => { sea(c, lt, .45); }, (c, lt) => topc(c, 'GARDEN-HOSE SIZE', lt, tGa - .2),
        (c, lt) => ntag(c, '~4 CM ACROSS', 640, 640, lt, tBa + .3, { px: 34, rot: -.04 }),
        // inset: a bundle of hoses (every Atlantic cable) held in two arms
        (c, lt) => { const a = pop(lt, tCa - .1, .5); if (a <= 0) return; c.save(); c.translate(1580, 400); c.scale(a, a); c.rotate(.02 + Math.sin(lt * 1.2) * .01);
          c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -232, -192, 470, 400, 22); c.fill(); c.fillStyle = '#0e2a36'; c.strokeStyle = '#fff'; c.lineWidth = 5; rr(c, -240, -200, 470, 400, 22); c.fill(); c.stroke();
          for (let k = 0; k < 14; k++) { const cx = -150 + (k % 5) * 70 + (Math.floor(k / 5) % 2) * 35, cy = -60 + Math.floor(k / 5) * 60; c.fillStyle = '#1e2228'; c.beginPath(); c.arc(cx, cy, 30, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); c.fillStyle = '#c87a3a'; c.beginPath(); c.arc(cx, cy, 13, 0, 7); c.fill(); c.fillStyle = `rgba(200,250,255,${.6 + .4 * Math.sin(lt * 5 + k)})`; c.beginPath(); c.arc(cx, cy, 5, 0, 7); c.fill(); }
          // two arms hugging the bundle
          for (const sg of [-1, 1]) { c.strokeStyle = INK; c.lineWidth = 46; c.lineCap = 'round'; c.beginPath(); c.moveTo(sg * 220, 160); c.quadraticCurveTo(sg * 210, 40, sg * 40, 30); c.stroke(); c.strokeStyle = '#17191e'; c.lineWidth = 38; c.stroke(); c.fillStyle = '#f2c6a0'; c.beginPath(); c.arc(sg * 40, 30, 22, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); }
          c.restore(); ntag(c, 'EVERY ATLANTIC CABLE', 1580, 640, lt, tAt, { px: 32 }); }];
      S.D.sfx = [[tPi - .1, 'scrape', .3], [tPi + .2, 'whoosh_soft', .3], [tBa, 'pop', .25], [tGa, 'pop', .3], [tCa, 'swell', .25], [tAt, 'chime', .3]]; } },

  // 2.01 cutaway on a dark deep-sea backdrop: bolt-cutters bite through the PLASTIC jacket, then the STEEL armour; a shark swims in, bites a cable stub and gets toothache
  { plate: 'deep', cam: { z: [1.15, 1.3], x: [1200, 1360], y: [700, 720] }, bed: [['ocean_loop', .2], ['drone', .08]], light: { dir: -1 },
    init: S => { const tCu = at(S, 'cutting,'), tFi = at(S, 'fights'), tPl = at(S, 'plastic'), tSe = at(S, 'sea'), tSt = at(S, 'steel'), tAn = at(S, 'anchors,'), tOc = at(S, 'occasionally,'), tSh = at(S, 'shark.');
      const peel = lt => ease(lt, tSe - .2, 0, 1, .8) + ease(lt, tAn - .1, 0, 1, .8), CX = 600, CY = 560;
      const bite = [tSe - .5, tAn - .4], open = lt => { let v = .9; for (const b of bite) { const u = lt - b; if (u > -1 && u < 0) v = .9 - .2 * (1 + u); if (u >= 0 && u < .35) v = .7 * (1 - u / .35); if (u >= .35 && u < 1.1) v = .9 * K.seg(u, .35, 1.1); } return Math.max(0, v); };
      S.D.over = [(c, lt) => { dark(c, .45); UC.snow(c, lt, 60); motes(c, lt, 20, 0, SW, 0, 860, '120,200,255', .2); },
        (c, lt) => { const k = 1 + .05 * K.seg(lt, 0, S.end - S.start); c.save(); c.translate(CX, CY); c.scale(k, k); TW.glow(c, 0, 0, 420, '60,140,200', .25); UC.cutaway(c, 0, 0, 290, peel(lt), lt, { labels: true }); c.restore();
          spark(c, CX - 200, CY - 200, lt, bite[0] + .3, 90); spark(c, CX - 170, CY - 170, lt, bite[1] + .3, 90, '230,240,255'); },
        (c, lt) => { const u = E.out(K.seg(lt, tCu - .6, tCu + .4)); UC.cutters(c, 170 - 300 * (1 - u), 250 - 200 * (1 - u), .55, open(lt), .78); },
        (c, lt) => { const sx = ease(lt, tOc - .8, 2300, 1640, 1.4); UC.cable(c, 1290, 470, 1500, 470, lt, { w: 34, sag: 6 }); c.fillStyle = '#c87a3a'; c.beginPath(); c.arc(1500, 470, 9, 0, 7); c.fill(); if (lt > tOc - .8) { sharkL(c, sx + Math.sin(lt * 2) * 6, 470, .58, lt, K.seg(lt, tSh - .3, tSh + .1) * (lt > tSh + .1 ? 1 : .9)); } },
        (c, lt) => topc(c, 'PLASTIC', lt, tPl - .2, { until: tSt - .1 }), (c, lt) => topc(c, 'PLASTIC · STEEL', lt, tSt - .1),
        (c, lt) => ntag(c, 'KEEPS THE SEA OUT', 1560, 260, lt, tSe, { px: 30, until: tAn - .2 }), (c, lt) => ntag(c, 'STOPS ANCHORS', 1560, 260, lt, tAn, { px: 30, until: tOc - .5 }), (c, lt) => ntag(c, '...AND SHARKS', 1640, 300, lt, tSh + .2, { px: 32, bg: '#e2342e', col: '#fff' })];
      S.D.sfx = [[tCu - .5, 'whoosh', .3], [tFi, 'creak', .3], [bite[0], 'scrape', .4], [bite[0] + .3, 'hit', .35], [bite[1], 'scrape', .4], [bite[1] + .3, 'hit', .4], [tOc - .8, 'whoosh_soft', .3], [tSh - .2, 'thud', .4], [tSh + .1, 'pop', .4], [tSh + .3, 'tick', .3]]; } },

  // 2.02 tighter, darker deep cutaway: insulation peels, copper ring glints, steel wire peels; camera pushes into the bare glass core: '?'
  { plate: 'deep', cam: { z: [1.6, 1.8], x: [1900, 1800], y: [820, 840] }, bed: [['drone', .1], ['ocean_loop', .15]], light: { dir: 1 },
    init: S => { const tIn = at(S, 'insulation.'), tCo = at(S, 'copper.'), tSt = at(S, 'strength.'), tFi = at(S, 'finally,'), tMi = at(S, 'middle,'), tNo = at(S, 'nothing');
      const peel = lt => 2 + ease(lt, tIn - .2, 0, 1, .7) + ease(lt, tCo + .6, 0, 1, .7) + ease(lt, tSt - .1, 0, 1, .7), CX = 640, CY = 540;
      S.D.over = [(c, lt) => { dark(c, .55); UC.snow(c, lt, 50); motes(c, lt, 16, 0, SW, 0, 860, '255,200,140', .15); },
        (c, lt) => { const k = ease(lt, tFi - .2, 1, 2.1, tNo - tFi + .6), dx = ease(lt, tFi - .2, 0, 320, tNo - tFi + .6); c.save(); c.translate(CX + dx, CY); c.scale(k, k); TW.glow(c, 0, 0, 380, '255,180,90', .18 + .15 * K.seg(lt, tCo - .2, tCo) * (1 - K.seg(lt, tCo + .6, tCo + 1.2)));
          UC.cutaway(c, 0, 0, 300, peel(lt), lt, { labels: k < 1.3 }); c.restore(); spark(c, CX + 140, CY - 130, lt, tCo - .1, 120, '255,210,140'); },
        (c, lt) => { const v = .7 * (1 + Math.sin(lt * 7)) / 2, u = 1 - K.seg(lt, tFi, tFi + .5); if (u > 0) { c.save(); c.globalAlpha = u; UC.cutters(c, 1500, 820, .5, v, -2.6); c.restore(); } },
        (c, lt) => topc(c, 'INSULATION', lt, tIn - .2, { until: tCo - .1 }), (c, lt) => topc(c, 'COPPER · STEEL · ?', lt, tCo - .1),
        (c, lt) => { const a = pop(lt, tNo, .5); if (a <= 0) return; c.save(); c.translate(1440, 470); c.scale(a, a); c.rotate(Math.sin(lt * 2) * .06); txt(c, '?', 0, 0, 260, '#ffffff', 'center', 'Anton'); c.restore(); }];
      S.D.sfx = [[tIn - .2, 'scrape', .35], [tIn + .1, 'pop', .25], [tCo - .1, 'chime', .35], [tCo + .6, 'scrape', .3], [tSt - .1, 'scrape', .35], [tSt + .2, 'hit', .3], [tFi, 'riser', .25], [tNo, 'pop', .35]]; } },

  // 2.03 lab whiteboard: a human hair beside a glass fibre (same width), faint glow; laser pulses run down it invisibly; spectrum marker slides past red into INFRARED
  { plate: 'lab_wb', cam: { z: [1.0, 1.06], x: [1280, 1300], y: [720, 720] }, bed: [['hum_loop', .12], ['office_loop', .05]], light: { dir: -1, key: 'rgba(200,240,255,.14)' },
    init: S => { const tFe = at(S, 'few'), tUl = at(S, 'ultra-pure'), tHa = at(S, 'hair.'), tLa = at(S, 'laser'), tSe = at(S, 'see'), tIn = at(S, 'infrared,'), tOu = at(S, 'outside'), tEy = at(S, 'eyes');
      S.D.live = [(c, lt) => { const dr = E.io(K.seg(lt, tFe - .3, tFe + 1)); c.save(); c.beginPath(); c.rect(560, 230, 1440, 600); c.clip();
          // hair: wavy brown strand
          if (lt > tHa - .4) { const u = E.out(K.seg(lt, tHa - .4, tHa + .5)); c.strokeStyle = '#4a2a14'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); for (let x = 640; x <= 640 + 1240 * u; x += 8) c.lineTo(x, 330 + Math.sin(x / 90 + lt * .6) * 10); c.stroke(); }
          // glass fibres: three thin glowing strands, pulses running along
          for (let j = 0; j < 3; j++) { const y = 430 + j * 46, x1 = 640 + 1240 * dr; c.strokeStyle = 'rgba(30,60,80,.55)'; c.lineWidth = 14; c.beginPath(); c.moveTo(640, y); c.lineTo(x1, y); c.stroke(); c.strokeStyle = `rgba(160,230,255,${.5 + .2 * Math.sin(lt * 3 + j)})`; c.lineWidth = 8; c.stroke();
            if (lt > tLa) for (let p = 0; p < 4; p++) { const px = 640 + ((lt * 380 + p * 310 + j * 90) % 1240); if (px > x1) continue; c.fillStyle = 'rgba(255,90,90,.35)'; c.fillRect(px - 30, y - 4, 60, 8); } }
          c.restore(); if (lt > tFe) txt(c, 'GLASS FIBRE', 1900, 400, 34, '#1a3a5a', 'right', 'Oswald'); if (lt > tHa - .2) txt(c, 'HUMAN HAIR', 1900, 290, 34, '#4a2a14', 'right', 'Oswald');
          UC.spectrum(c, 640, 640, 1280, lt > tIn - 1 ? ease(lt, tIn - 1, .3, .88, 1.4) : null);
          // laser box at the fibre ends, beam unseen
          UC.laser(c, 560, 476, .45, 0); if (lt > tLa) { c.fillStyle = `rgba(80,255,120,${.6 + .4 * Math.sin(lt * 9)})`; c.beginPath(); c.arc(590, 452, 5, 0, 7); c.fill(); } }];
      S.D.figs = [{ x: 2200, y: 1330, s: 1.45, ...UC.TECH(0), facing: -1, mood: 'happy', anim: (o, lt) => { o.lean = Math.sin(lt * 1.4) * 2; o.pose = lt > tIn ? 'point' : lt > tLa ? 'present' : 'stand'; if (lt > tSe && lt < tIn) o.mood = 'shocked'; } }];
      S.D.over = [(c, lt) => topc(c, 'GLASS THINNER THAN HAIR', lt, tUl), (c, lt) => ntag(c, 'LASER: ON', 330, 330, lt, tLa, { px: 34, bg: '#4ae060' }),
        (c, lt) => { const a = pop(lt, tSe, .4); if (a <= 0) return; c.save(); c.translate(250, 640); c.scale(a, a); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.ellipse(0, 0, 70, 38, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#3a6ab0'; c.beginPath(); c.arc(0, 0, 22, 0, 7); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(0, 0, 10, 0, 7); c.fill(); c.strokeStyle = '#e2342e'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(-70, -50); c.lineTo(70, 50); c.stroke(); c.restore(); },
        (c, lt) => ntag(c, 'INFRARED: INVISIBLE', 1500, 790, lt, tOu, { px: 32, bg: '#e2342e', col: '#fff' })];
      S.D.sfx = [[tFe - .3, 'whoosh_soft', .3], [tHa - .3, 'pop', .3], [tLa, 'tick', .3], [tSe, 'pop', .3], [tIn - 1, 'tick', .25], [tIn - .4, 'tick', .25], [tIn, 'chime', .3], [tEy, 'pop', .2]]; } },

  // 2.04 Victorian corridor: a walker comes in, clicks on a torch; the beam cone widens and fades to nothing down the hall; dust motes in the beam
  { plate: 'corridor', cam: { z: [1.1, 1.22], x: [1100, 1320], y: [780, 760] }, bed: [['night_loop', .12], ['wind_loop', .05]], light: { dir: 1, key: 'rgba(255,220,160,.14)' },
    init: S => { const tHo = at(S, 'how'), tTh = at(S, 'thousands'), tSh = at(S, 'Shine'), tTo = at(S, 'torch'), tSp = at(S, 'spreads'), tFa = at(S, 'fades.'), X = 820, Y = 1340;
      const on = lt => K.seg(lt, tTo, tTo + .15), HX = X + 150, HY = Y - 420;
      S.D.live = [(c, lt) => { motes(c, lt, 20, 400, 1800, 500, 800, '255,220,160', .2); }];
      S.D.figs = [{ x: X, y: Y, s: 1.5, ...UC.LOCAL(4), facing: 1, mood: 'happy', walk: { x0: -260, x1: X, t0: .2, dur: Math.max(1.4, tSh - .6) }, hold: { near: cc => { cc.save(); const m = cc.getTransform(); cc.setTransform(Math.hypot(m.a, m.b), 0, 0, Math.hypot(m.c, m.d), m.e, m.f); cc.fillStyle = '#3a3e46'; cc.strokeStyle = INK; cc.lineWidth = 3; rr(cc, -10, -34, 20, 50, 5); cc.fill(); cc.stroke(); cc.fillStyle = '#c8ccd2'; rr(cc, -14, -44, 28, 14, 4); cc.fill(); cc.stroke(); cc.restore(); } },
        anim: (o, lt) => { if (o.pose === 'walk') return; o.lean = Math.sin(lt * 1.4) * 2; o.pose = lt > tTo - .3 ? 'point' : 'stand'; if (lt > tFa) o.mood = 'shocked'; } }];
      S.D.front = [(c, lt) => { const a = on(lt); if (a <= 0) return; const sp = E.out(K.seg(lt, tTo, tSp + 1)); c.save(); c.globalCompositeOperation = 'screen'; const L = 260 + 300 * sp, ex = HX + (1280 - HX) * .98, ey = HY + (720 - HY) * .98, w = 40 + 260 * sp;
          const g = c.createLinearGradient(HX, HY, ex, ey); g.addColorStop(0, `rgba(255,240,190,${.75 * a})`); g.addColorStop(.45, `rgba(255,230,170,${.25 * a})`); g.addColorStop(1, 'rgba(255,230,170,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(HX, HY - 8); c.lineTo(ex, ey - w); c.lineTo(ex, ey + w); c.lineTo(HX, HY + 8); c.closePath(); c.fill();
          TW.glow(c, HX, HY, 70, '255,240,200', .7 * a); for (let k = 0; k < 16; k++) { const f = ((k * .37 + lt * .08) % 1), mx = HX + (ex - HX) * f, my = HY + (ey - HY) * f + Math.sin(k * 3 + lt) * w * f * .8; c.fillStyle = `rgba(255,250,220,${.5 * (1 - f) * a})`; c.beginPath(); c.arc(mx, my, 3, 0, 7); c.fill(); } c.restore(); }];
      S.D.over = [(c, lt) => topc(c, "WHY DOESN'T IT FADE?", lt, tHo), (c, lt) => ntag(c, 'THOUSANDS OF KM', 1500, 250, lt, tTh, { px: 32, until: tSp }),
        (c, lt) => ntag(c, 'SPREADS...', 1360, 420, lt, tSp, { px: 34, rot: -.04 }), (c, lt) => ntag(c, '...FADES', 1640, 520, lt, tFa, { px: 34, bg: '#5a5e68', col: '#fff', rot: .04 })];
      S.D.sfx = [[.3, 'footsteps', .3], [tTo, 'tick', .4], [tTo + .05, 'pop', .2], [tSp, 'whoosh_soft', .3], [tFa, 'swell', .15]]; } },

  // 2.05 kitchen at night, close on the table: a straw in a glass of water 'breaks' at the waterline; a light arrow bends as it enters the water
  { draw: (c, lt, u) => { c.save(); const k = 1 + .16 * u; c.translate(960 - 60 * u, 540); c.scale(k, k); c.translate(-960, -540); backdrop('kitchen_night', .55, 10)(c); c.restore(); }, bed: [['night_loop', .1], ['hum_loop', .06]], inSfx: 'whoosh_soft',
    init: S => { const tLi = at(S, 'light'), tSp = at(S, 'speed'), tWh = at(S, 'what'), tSt = at(S, 'straw'), tBe = at(S, 'bent'), tWa = at(S, 'water.');
      const GX = 860, GT = 330, GB = 800, WL = 500;
      S.D.over = [(c, lt, u) => { const k = 1 + .14 * u; c.save(); c.translate(960 - 50 * u, 600); c.scale(k, k); c.translate(-960, -600);
          // table top
          const g = c.createLinearGradient(0, 760, 0, 1080); g.addColorStop(0, '#7a5434'); g.addColorStop(1, '#3a2414'); c.fillStyle = g; c.fillRect(-100, 770, 2120, 400); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 3; for (let k2 = 0; k2 < 6; k2++) { c.beginPath(); c.moveTo(-100, 800 + k2 * 40); c.lineTo(2020, 800 + k2 * 40 + 8); c.stroke(); }
          WN.shadow(c, GX, GB, 220, .5);
          // water
          c.save(); c.beginPath(); c.moveTo(GX - 170, WL + Math.sin(lt * 2) * 4); for (let x = -170; x <= 170; x += 10) c.lineTo(GX + x, WL + Math.sin(lt * 2 + x / 40) * 5); c.lineTo(GX + 140, GB - 10); c.lineTo(GX - 140, GB - 10); c.closePath(); c.fillStyle = 'rgba(90,170,220,.55)'; c.fill(); c.restore();
          // straw: upper part on the true line, lower part shifted at the waterline
          const wob = Math.sin(lt * 1.5) * 4, sx0 = GX + 230, sy0 = 200, sx1 = GX - 40, sy1 = GB - 30, f = (WL - sy0) / (sy1 - sy0), wx = sx0 + (sx1 - sx0) * f, br = 60 * E.out(K.seg(lt, tSt - .2, tSt + .6));
          const straw = (a, b, dx) => { c.lineCap = 'butt'; c.strokeStyle = INK; c.lineWidth = 34; c.beginPath(); c.moveTo(a[0] + dx, a[1]); c.lineTo(b[0] + dx, b[1]); c.stroke(); c.strokeStyle = '#e2342e'; c.lineWidth = 26; c.stroke(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 6; c.beginPath(); c.moveTo(a[0] + dx - 6, a[1]); c.lineTo(b[0] + dx - 6, b[1]); c.stroke(); };
          c.save(); c.beginPath(); c.rect(0, 0, 1920, WL); c.clip(); straw([sx0 + wob, sy0], [wx + wob, WL + 20], 0); c.restore();
          c.save(); c.beginPath(); c.rect(0, WL, 1920, 1080); c.clip(); straw([wx + wob, WL], [sx1 + wob - br, sy1], -br * .5); c.restore();
          // glass
          c.fillStyle = 'rgba(220,240,255,.18)'; c.beginPath(); c.moveTo(GX - 180, GT); c.lineTo(GX + 180, GT); c.lineTo(GX + 145, GB); c.lineTo(GX - 145, GB); c.closePath(); c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 8; c.beginPath(); c.moveTo(GX - 150, GT + 40); c.lineTo(GX - 125, GB - 50); c.stroke(); c.beginPath(); c.ellipse(GX, GT, 180, 24, 0, 0, 7); c.strokeStyle = INK; c.lineWidth = 4; c.stroke();
          for (let k2 = 0; k2 < 6; k2++) { const p = (lt * .4 + k2 / 6) % 1; c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(GX - 90 + k2 * 32, GB - 30 - p * (GB - WL - 40), 4, 0, 7); c.fill(); }
          // light ray bends at the waterline
          if (lt > tLi - .2) { const u2 = E.out(K.seg(lt, tLi - .2, tLi + .8)), A0 = [1380, 160], A1 = [1060, WL], A2 = [920, 760]; const ex = [A0[0] + (A1[0] - A0[0]) * Math.min(1, u2 * 1.6), A0[1] + (A1[1] - A0[1]) * Math.min(1, u2 * 1.6)];
            if (u2 < .62) arrow(c, [A0, ex], GOLD, 10); else { const v = (u2 - .62) / .38; arrow(c, [A0, A1, [A1[0] + (A2[0] - A1[0]) * v, A1[1] + (A2[1] - A1[1]) * v]], GOLD, 10); }
            if (lt > tSp) { c.setLineDash([12, 10]); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 4; c.beginPath(); c.moveTo(A1[0], A1[1]); c.lineTo(A1[0] - 320 * .9, A1[1] + 340 * 1.08 * .74); c.stroke(); c.setLineDash([]); } }
          c.restore(); },
        (c, lt) => topc(c, 'LIGHT BENDS', lt, tSp - .2), (c, lt) => ntag(c, 'AIR: FAST', 1480, 330, lt, tSp + .2, { px: 34 }), (c, lt) => ntag(c, 'WATER: SLOWER', 1480, 660, lt, tSp + .7, { px: 34, bg: '#5ab0e0' }), (c, lt) => ntag(c, 'LOOKS BENT!', 420, 420, lt, tBe, { px: 38, rot: -.05, bg: '#e2342e', col: '#fff' })];
      S.D.sfx = [[tLi - .2, 'whoosh_soft', .3], [tSp, 'pop', .25], [tSp + .7, 'pop', .25], [tSt - .2, 'drum', .2], [tBe, 'pop', .35], [tWa, 'tick', .2]]; } },

  // 2.06 big fibre diagram over a blurred sea: pulse zigzags down the core, pinging off the cladding; shallow angle bounces, a steep ray escapes; camera tracks right
  { draw: (c, lt) => { backdrop('underwater', .3, 8)(c); }, bed: [['drone', .1], ['hum_loop', .06]],
    init: S => { const tHi = at(S, 'Hit'), tSh = at(S, 'shallow'), tEs = at(S, 'escape'), tBo = at(S, 'bounces'), tMi = at(S, 'mirror.'), tGl = at(S, 'glass'), tZi = at(S, 'zigzags'), tMil = at(S, 'mile');
      S.D.over = [(c, lt, u) => { UC.snow(c, lt, 40); const dx = -700 * E.io(u); c.save(); c.translate(dx, 0); UC.fibre(c, -60, 2700, 520, 380, lt, { speed: .22 }); c.restore();
          // angle demo: a steep ray leaks out (red X), a shallow ray bounces back
          const bx = 820, by = 520 - 80; if (lt > tHi - .3) { const a = E.out(K.seg(lt, tHi - .3, tHi + .5)); c.save(); c.globalAlpha = a; arrow(c, [[bx - 260, by + 150], [bx, by], [bx + 150, by - 230 * a]], 'rgba(255,120,100,.9)', 7, 20); c.restore(); if (lt > tEs) { c.save(); c.strokeStyle = '#e2342e'; c.lineWidth = 12; c.lineCap = 'round'; const u2 = K.seg(lt, tEs - .4, tEs - .1), cx = bx + 110, cy = by - 170; c.beginPath(); c.moveTo(cx - 30, cy - 30); c.lineTo(cx - 30 + 60 * u2, cy - 30 + 60 * u2); c.moveTo(cx + 30, cy - 30); c.lineTo(cx + 30 - 60 * u2, cy - 30 + 60 * u2); c.stroke(); c.restore(); } }
          if (lt > tSh - .2) { const a = E.out(K.seg(lt, tSh - .2, tSh + .6)), x0 = 1180; arrow(c, [[x0, 600], [x0 + 260, 442], [x0 + 260 + 260 * a, 600 - (1 - a) * 158]], '#ffffff', 7, 20); c.strokeStyle = GOLD; c.lineWidth = 5; c.beginPath(); c.arc(x0 + 260, 442, 70, Math.PI * .82, Math.PI * .99); c.stroke(); } },
        (c, lt) => topc(c, 'TOTAL INTERNAL REFLECTION', lt, tHi - .2, { px: 46 }), (c, lt) => ntag(c, 'TOO STEEP: ESCAPES', 960, 230, lt, tEs - .2, { px: 30, bg: '#e2342e', col: '#fff', until: tBo + .4 }),
        (c, lt) => ntag(c, 'SHALLOW: BOUNCES', 1480, 230, lt, tBo, { px: 30 }), (c, lt) => ntag(c, 'LIKE A MIRROR', 1480, 800, lt, tMi, { px: 30, bg: '#d8f0fa' }), (c, lt) => ntag(c, 'MILE AFTER MILE →', 600, 800, lt, tMil, { px: 30 })];
      const pings = []; for (let t = .6; t < S.end - S.start; t += .55) pings.push([t, 'tick', .12]);
      S.D.sfx = [...pings, [tHi - .3, 'whoosh_soft', .3], [tEs - .3, 'hit', .3], [tBo, 'chime', .3], [tMi, 'pop', .25], [tZi, 'whoosh', .2]]; } },

  // 2.07 long seabed pan along the cable: repeater bulges; current crackles along the copper into each one, it lights and the travelling pulses brighten
  { plate: 'seabed', cam: { z: [1.2, 1.2], x: [820, 1760], y: [900, 900] }, bed: [['ocean_loop', .25], ['hum_loop', .1]], light: { dir: -1, key: 'rgba(160,240,230,.12)' },
    init: S => { const tWe = at(S, 'weakens.'), tEi = at(S, 'eighty'), tAm = at(S, 'amplifier'), tBo = at(S, 'boosts'), tPl = at(S, 'plugs'), tCo = at(S, 'copper'), tPo = at(S, 'power');
      const AX = [520, 1300, 2080], CYW = 1196;
      const glow = (lt, k) => K.seg(lt, tAm - .4 + k * .9, tAm - .1 + k * .9) * (.75 + .25 * Math.sin(lt * 4 + k));
      S.D.live = [(c, lt) => { UC.marine(c, lt, 6); UC.fish(c, 1900 - ((lt * 50) % 2600), 640, .7, lt, 9);
          UC.cable(c, -100, CYW, 2700, CYW, lt * .3, { w: 16, sag: 0 }); for (let k = 0; k < 3; k++) UC.amp(c, AX[k], CYW, .62, glow(lt, k));
          // light pulses inside the cable: fade with distance from the last repeater, refresh after each lit repeater
          c.save(); c.globalCompositeOperation = 'lighter'; for (let p = 0; p < 26; p++) { const x = ((lt * 220 + p * 113) % 2800) - 120; let last = -400; for (let k = 0; k < 3; k++) if (x > AX[k] && glow(lt, k) > .2) last = AX[k]; const st = Math.max(.12, 1 - (x - last) / 900); c.fillStyle = `rgba(255,120,110,${.85 * st})`; c.fillRect(x - 12, CYW - 3, 24, 6); } c.restore();
          // copper power crackle along the top of the cable
          if (lt > tCo - .3) { c.save(); c.strokeStyle = `rgba(255,200,110,${.6 + .4 * Math.sin(lt * 30)})`; c.lineWidth = 3; for (let s2 = 0; s2 < 3; s2++) { const x0 = ((lt * 600 + s2 * 900) % 2800) - 100; c.beginPath(); for (let k = 0; k < 10; k++) c.lineTo(x0 + k * 18, CYW - 10 + ((k * 7 + Math.floor(lt * 20)) % 3 - 1) * 8); c.stroke(); } c.restore(); }
          // 80 km bracket between the first two repeaters
          if (lt > tEi - .2) { const a = K.seg(lt, tEi - .2, tEi + .3); c.save(); c.globalAlpha = a; c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.moveTo(AX[0], 1060); c.lineTo(AX[0], 1030); c.lineTo(AX[1], 1030); c.lineTo(AX[1], 1060); c.stroke(); txt(c, '~80 KM', (AX[0] + AX[1]) / 2, 990, 54, '#fff', 'center', 'Anton'); c.restore(); } }];
      S.D.over = [(c, lt) => { UC.snow(c, lt, 60); UC.godrays(c, lt, .35); }, (c, lt) => topc(c, 'BOOST EVERY ~80 KM', lt, tEi - .2), (c, lt) => ntag(c, 'REPEATER', 520, 300, lt, tAm, { px: 34 }),
        (c, lt) => ntag(c, 'NO PLUGS DOWN HERE', 1400, 300, lt, tPl, { px: 32, bg: '#5a5e68', col: '#fff', until: tPo }), (c, lt) => ntag(c, 'COPPER CARRIES THE POWER', 1360, 300, lt, tPo, { px: 32, bg: '#c87a3a', col: '#fff' })];
      S.D.sfx = [[tWe, 'swell', .15], [tEi, 'tick', .3], [tAm - .4, 'chime', .3], [tAm + .5, 'chime', .3], [tAm + 1.4, 'chime', .3], [tBo, 'riser', .2], [tPl, 'pop', .25], [tCo - .3, 'drone', .25], [tPo, 'pop', .3]]; } },
];

// QA fix v2: slideshow flag (camera still too long) -> every shot gets at least a gentle push-in + drift.
for (const S of window.SHOTS) { const m = S.cam; if (!m) continue; const dz = m.z[1] - m.z[0], dx = m.x[1] - m.x[0];
  if (Math.abs(dz) < .12) m.z = (dz < 0 && m.z[0] - .14 >= 1.02) ? [m.z[0], m.z[0] - .14] : [m.z[0], m.z[0] + .14];
  if (Math.abs(dx) < 60) m.x = [m.x[0], m.x[0] + (dx < 0 ? -70 : 70)]; }
