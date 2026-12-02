// UC act 5 - The Secret Fleet: repair ships, the route, ROV claw, grapnel, Tonga repair, fusion splicer, zap/test, storm + Tonga back online (~5 WEEKS clock stops), Hormuz pause.
// Plates: ship_deck (x2: wide deck, then A-frame close), bridge, seabed, deep, chart, splice_room, storm, worldmap (Hormuz).
const ink = (c, w = 3) => { c.strokeStyle = INK; c.lineWidth = w; c.lineJoin = 'round'; c.stroke(); };
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a', SNIPS = 22;
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const card = (c, t, lt, o = {}) => K.card(c, t, lt, Object.assign({}, o, { px: Math.min(48, o.px ?? 42), until: o.until ?? (o.at ?? 0) + 3.6 }));
const tag = (c, s, x, y, lt, t0, until = 99, px = 36) => { const a = E.back(K.seg(lt, t0, t0 + .35)) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.rotate(-.025); c.font = `${px}px Anton`; const w = c.measureText(s).width + 40, h = px * 1.5; c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, -w / 2 + 4, -h / 2 + 5, w, h, 10); c.fill(); c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -h / 2, w, h, 10); c.fill(); c.stroke(); txt(c, s, 0, 2, px, INK, 'center', 'Anton'); c.restore(); };
const panel = (c, x, y, w, h, a = 1, bg = 'rgba(8,16,26,.9)') => { c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, x + 6, y + 8, w, h, 18); c.fill(); c.fillStyle = bg; c.strokeStyle = '#fff'; c.lineWidth = 4; rr(c, x, y, w, h, 18); c.fill(); c.stroke(); };
const rain = (c, lt, n, a = .35, W = 2560, H = 1440) => { c.strokeStyle = `rgba(200,215,230,${a})`; c.lineWidth = 2; c.beginPath(); for (let k = 0; k < n; k++) { const x = (k * 197 + lt * 900) % (W + 300) - 150, y = (k * 331 + lt * 1900) % H; c.moveTo(x, y); c.lineTo(x - 18, y + 46); } c.stroke(); };
const spray = (c, lt, x, y, n = 14) => { for (let k = 0; k < n; k++) { const u = ((lt * .7 + k / n) % 1); c.fillStyle = `rgba(240,250,255,${.6 * (1 - u)})`; c.beginPath(); c.arc(x + (k * 53 % 300) - 150 + u * 120, y - Math.sin(u * Math.PI) * 140, 4 + 6 * (1 - u), 0, 7); c.fill(); } };
const puff = (c, x, y, lt, t0, d = .9, s = 1, col = '120,130,120') => { const u = K.seg(lt, t0, t0 + d); if (u <= 0 || u >= 1) return; for (let k = 0; k < 6; k++) { const a = k * 1.05, r = (18 + 50 * u) * s; c.fillStyle = `rgba(${col},${.5 * (1 - u)})`; c.beginPath(); c.arc(x + Math.cos(a) * 50 * u * s, y - 10 - Math.abs(Math.sin(a)) * 40 * u * s, r, 0, 7); c.fill(); } };
const SEAFX = (c, lt, a = 1) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); UC.godrays(c, lt, .5 * a); UC.snow(c, lt, 50); UC.marine(c, lt, 6); c.restore(); };
const caption = (c, s, x, y, px = 26, col = '#fff') => txt(c, s, x, y, px, col, 'center', 'Oswald');
for (const n of ['ship_deck', 'bridge', 'seabed', 'deep', 'chart', 'splice_room', 'storm', 'worldmap']) K.load(n, PL + n + '.jpg');

window.SHOTS = [
  // 5.0 the fleet: wide aft deck, captain on deck arms folded, crew coils cable; sea spray, gulls of spray
  { plate: 'ship_deck', cam: { z: [1.12, 1.3], x: [1180, 1100], y: [760, 820], ease: E.io }, bed: [['ocean_loop', .12], ['wind_loop', .06]], light: { dir: 1, key: 'rgba(255,240,210,.15)' },
    init: S => { const tFe = at(S, 'few'), tWo = at(S, 'world.'), tCr = at(S, 'crews'), tEm = at(S, 'emergency'), tHe = at(S, 'heard');
      S.D.figs = [{ x: 1080, y: 1250, s: 1.1, ...UC.CAPTAIN(), facing: 1, mood: 'neutral', arms: () => ({ shR: 30, elR: -120, shL: 30, elL: -120 }), anim: (o, lt) => { o.lean = Math.sin(lt * 1.1) * 2; if (lt > tEm) { o.mood = 'smug'; o.lean = 4 + Math.sin(lt * 5) * 3; } } },
        { x: 560, y: 1250, s: 1.06, ...UC.CREW(1), facing: 1, mood: 'neutral', pose: 'reach', anim: (o, lt) => { o.lean = 10 + Math.sin(lt * 2) * 6; } },
        { x: 1560, y: 1250, s: 1.06, ...UC.CREW(0), facing: -1, mood: 'happy', anim: (o, lt) => { o.lean = Math.sin(lt * 1.4) * 2; if (lt > tHe) o.pose = 'shrug'; } }];
      S.D.live = [(c, lt) => { spray(c, lt, 900, 900); spray(c, lt + .5, 1700, 880, 10); for (let k = 0; k < 4; k++) { const x = (300 + k * 520 + lt * 40) % 2600, y = 220 + k * 50 + Math.sin(lt * 3 + k) * 20; c.strokeStyle = '#f4f4f4'; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 24, y); c.quadraticCurveTo(x - 10, y - 14 * Math.abs(Math.sin(lt * 6 + k)), x, y); c.quadraticCurveTo(x + 10, y - 14 * Math.abs(Math.sin(lt * 6 + k)), x + 24, y); c.stroke(); } }];
      S.D.over = [(c, lt) => tag(c, 'THE SECRET FLEET', 960, 90, lt, .3, tCr, 50),
        (c, lt) => { const a = K.seg(lt, tFe, tFe + .4) * (1 - K.seg(lt, tCr - .3, tCr)); if (a <= 0) return; c.save(); panel(c, 560, 170, 800, 150, a); for (let k = 0; k < 12; k++) { const u = K.seg(lt, tFe + k * .12, tFe + k * .12 + .3); if (u > 0) UC.ship(c, 610 + k * 58, 268, .09 * E.back(u), lt + k, 'cable'); } txt(c, 'ONLY A FEW DOZEN WORLDWIDE', 960, 205, 34, GOLD, 'center', 'Anton'); c.restore(); },
        (c, lt) => card(c, '"THE EMERGENCY SERVICE NOBODY HAS EVER HEARD OF"', lt, { at: tEm, x: 960, y: 120, px: 40, rot: -1, bg: '#fff', until: 99 })];
      S.D.sfx = [[.3, 'pop', .3], [tFe, 'tick', .2], [tFe + .5, 'tick', .2], [tFe + 1, 'tick', .2], [tCr, 'creak', .2], [tEm, 'swell', .3], [tHe, 'chime', .25]]; } },

  // 5.1 bridge at night: the chart display draws the surveyed route around volcanoes, fishing grounds, trenches; sonar sweep
  { plate: 'bridge', cam: { z: [1.12, 1.22], x: [1280, 1270], y: [800, 770], ease: E.io }, bed: [['hum_loop', .08], ['ocean_loop', .05]], light: { dir: -1, key: 'rgba(120,255,200,.12)' },
    init: S => { const tBr = at(S, 'break'), tEn = at(S, 'enormous,'), tHo = at(S, 'hose.'), tRo = at(S, 'route,'), tSo = at(S, 'sonar'), tVo = at(S, 'volcanoes,'), tFi = at(S, 'fishing'), tTr = at(S, 'trenches.');
      const X0 = 420, Y0 = 190, W = 1720, H = 520, pts = []; for (let i = 0; i <= 80; i++) { const u = i / 80; pts.push([X0 + 80 + u * (W - 160), Y0 + H * .55 + Math.sin(u * 9) * 70 + (u > .3 && u < .45 ? -110 * Math.sin((u - .3) / .15 * Math.PI) : 0) + (u > .62 && u < .78 ? 120 * Math.sin((u - .62) / .16 * Math.PI) : 0)]); }
      S.D.figs = [{ x: 820, y: 1330, s: 1.15, ...UC.CAPTAIN(), facing: 1, mood: 'neutral', anim: (o, lt) => { o.lean = Math.sin(lt * 1.3) * 2; if (lt > tRo) o.pose = 'point'; if (lt > tTr) o.pose = 'stand'; } },
        { x: 1760, y: 1330, s: 1.1, ...UC.CREW(2), facing: -1, mood: 'neutral', anim: (o, lt) => { o.lean = Math.sin(lt * 1.6) * 2; if (lt > tEn) o.mood = 'shock'; if (lt > tRo) o.mood = 'happy'; } }];
      S.D.live = [(c, lt) => { // big chart display in the window bay
        c.save(); c.fillStyle = '#04140f'; c.strokeStyle = '#2a3a3a'; c.lineWidth = 10; rr(c, X0, Y0, W, H, 16); c.fill(); c.stroke(); rr(c, X0, Y0, W, H, 16); c.clip();
        const sa = K.seg(lt, tSo, tSo + .6); for (let r = 1; r <= 6; r++) { c.strokeStyle = `rgba(60,220,140,${.18 * sa})`; c.lineWidth = 2; c.beginPath(); c.arc(X0 + W / 2, Y0 + H, r * 120, Math.PI, 0); c.stroke(); }
        if (sa > 0) { const a = Math.PI + ((lt * .9) % 1) * Math.PI; const g = c.createRadialGradient(X0 + W / 2, Y0 + H, 0, X0 + W / 2, Y0 + H, 760); g.addColorStop(0, 'rgba(80,255,150,.35)'); g.addColorStop(1, 'rgba(80,255,150,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(X0 + W / 2, Y0 + H); c.arc(X0 + W / 2, Y0 + H, 760, a - .35, a); c.closePath(); c.fill(); }
        const icon = (x, y, t0, k, lab) => { const u = E.back(K.seg(lt, t0, t0 + .4)); if (u <= 0) return; c.save(); c.translate(x, y); c.scale(u, u);
          if (k === 0) { c.fillStyle = '#c85a2a'; c.beginPath(); c.moveTo(-46, 30); c.lineTo(-12, -34); c.lineTo(12, -34); c.lineTo(46, 30); c.closePath(); c.fill(); ink(c); c.fillStyle = `rgba(255,120,40,${.6 + .4 * Math.sin(lt * 8)})`; c.beginPath(); c.arc(0, -42, 12, 0, 7); c.fill(); }
          else if (k === 1) { c.fillStyle = 'rgba(80,160,255,.35)'; c.strokeStyle = '#6ab0ff'; c.lineWidth = 3; c.setLineDash([8, 6]); c.beginPath(); c.ellipse(0, 0, 80, 44, 0, 0, 7); c.fill(); c.stroke(); c.setLineDash([]); c.fillStyle = '#9ad0ff'; c.beginPath(); c.ellipse(0, 0, 22, 10, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(18, 0); c.lineTo(32, -10); c.lineTo(32, 10); c.fill(); }
          else { c.fillStyle = '#021008'; c.strokeStyle = '#3aa870'; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, 110, 36, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(0, 0, 60, 18, 0, 0, 7); c.stroke(); }
          txt(c, lab, 0, 64, 26, '#cfe', 'center', 'Oswald'); c.restore(); };
        icon(X0 + 80 + .37 * (W - 160), Y0 + H * .55 + 120, tVo, 0, 'VOLCANO'); icon(X0 + 80 + .55 * (W - 160), Y0 + 110, tFi, 1, 'FISHING'); icon(X0 + 80 + .7 * (W - 160), Y0 + H * .55 - 60, tTr, 2, 'TRENCH');
        const d = K.seg(lt, tRo, tTr + .8); c.strokeStyle = '#f2c14a'; c.lineWidth = 7; c.beginPath(); pts.slice(0, Math.max(1, Math.floor(d * 80) + 1)).forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
        const bk = pts[58]; if (lt > tBr) { const pu = .5 + .5 * Math.sin(lt * 6); c.strokeStyle = `rgba(255,70,60,${.9})`; c.lineWidth = 4; c.beginPath(); c.arc(bk[0], bk[1], 18 + pu * 16, 0, 7); c.stroke(); txt(c, 'BREAK', bk[0], bk[1] - 52, 28, '#ff6a5a', 'center', 'Anton'); }
        for (let k = 0; k < 30; k++) { c.fillStyle = 'rgba(80,255,150,.25)'; c.fillRect(X0 + (k * 157) % W, Y0 + (k * 89 + lt * 20) % H, 3, 3); }
        c.restore(); TW.glow(c, X0 + W / 2, Y0 + H / 2, 700, '80,255,160', .12 + .03 * Math.sin(lt * 3)); }];
      S.D.over = [(c, lt) => card(c, 'FOLLOW THE ROUTE', lt, { at: tRo - .2, x: 960, y: 70, px: 46, rot: -1, bg: GOLD, until: 99 }),
        (c, lt) => card(c, 'OCEAN: HUGE · CABLE: HOSE-WIDE', lt, { at: tEn, x: 960, y: 150, px: 34, rot: 1, bg: '#fff', until: tRo - .2 })];
      S.D.sfx = [[tBr, 'alarm', .1], [tEn, 'whoosh_soft', .25], [tRo, 'scrape', .15], [tSo, 'chime', .35], [tSo + 1.1, 'chime', .25], [tVo, 'pop', .25], [tFi, 'pop', .25], [tTr, 'pop', .25], [tTr + 1, 'chime', .2]]; } },

  // 5.2 seabed: ROV descends, claw misses once, then grips the cable; arcade claw-machine cut-in
  { plate: 'seabed', cam: { z: [1.3, 1.5], x: [1280, 1300], y: [880, 940], ease: E.io }, bed: [['ocean_loop', .1], ['hum_loop', .05]], light: { dir: 1, key: 'rgba(120,220,255,.12)' },
    init: S => { const tSh = at(S, 'shallower'), tRo = at(S, 'robot'), tFi = at(S, 'find'), tGr = at(S, 'grab'), tBa = at(S, 'basically'), tCl = at(S, 'claw'), tBo = at(S, 'bottom');
      const rovX = lt => 1200 + 120 * E.io(K.seg(lt, tFi, tGr - .3)) - 40 * Math.sin(Math.PI * K.seg(lt, tGr - .3, tGr + .5)), rovY = lt => 420 + 560 * E.out(K.seg(lt, tSh, tFi)) + 120 * Math.sin(Math.PI * K.seg(lt, tFi, tGr - .3)) - 220 * E.io(K.seg(lt, tBo, tBo + 2.5));
      const grip = lt => lt > tGr + .5;
      S.D.live = [(c, lt) => { UC.cable(c, -100, 1200 - (grip(lt) ? 0 : 0), 2700, 1210, lt, { w: 22, sag: grip(lt) ? -220 * E.io(K.seg(lt, tBo, tBo + 2.5)) - 40 : 10 }); }];
      S.D.front = [(c, lt) => { const x = rovX(lt), y = rovY(lt), cl = lt < tFi ? .2 : lt < tGr - .3 ? 1 : lt < tGr + .1 ? .1 : lt < tGr + .5 ? 1 : .05;
        TW.glow(c, x + 120, y + 60, 260, '255,250,200', .35); UC.rov(c, x, y, 1.1, lt, cl); UC.bubbles(c, x - 120, y - 40, lt, 8); puff(c, x, 1190, lt, tGr - .3, 1, 1.2); puff(c, x, 1190, lt, tGr + .4, 1, 1); }];
      S.D.over = [(c, lt) => SEAFX(c, lt), (c, lt) => card(c, "WORLD'S HARDEST CLAW GAME", lt, { at: tCl - .3, x: 640, y: 80, px: 44, rot: -1, bg: GOLD, until: 99 }),
        (c, lt) => card(c, 'ROV = ROBOT SUBMARINE', lt, { at: tRo, x: 520, y: 80, px: 36, rot: 1, bg: '#fff', until: tCl - .3 }),
        (c, lt) => { const a = E.back(K.seg(lt, tBa, tBa + .4)); if (a <= 0) return; c.save(); c.translate(1600, 470); c.scale(a, a); // arcade claw machine cut-in
          c.fillStyle = '#d8262a'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -190, -320, 380, 600, 24); c.fill(); c.stroke(); c.fillStyle = '#bfe8ff'; rr(c, -160, -250, 320, 320, 10); c.fill(); c.stroke(); txt(c, 'CLAW', 0, -285, 40, '#fff', 'center', 'Anton');
          const u = K.seg(lt, tBa + .4, tBa + 1.4), back = K.seg(lt, tBa + 1.6, tBa + 2.6), cy = -220 + 210 * Math.sin(Math.PI * Math.min(1, u + back) / 1) ; c.strokeStyle = '#555'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -250); c.lineTo(0, cy); c.stroke(); c.strokeStyle = '#888'; c.lineWidth = 6; c.beginPath(); c.moveTo(-30, cy + 40); c.lineTo(0, cy); c.lineTo(30, cy + 40); c.stroke();
          const ty = lt < tBa + 1.6 ? 20 : Math.min(20, cy + 50) + 110 * K.seg(lt, tBa + 2.1, tBa + 2.5); c.fillStyle = '#b07a4a'; c.beginPath(); c.arc(-60 + (lt > tBa + 1.6 && lt < tBa + 2.1 ? 60 : 0), ty, 30, 0, 7); c.fill(); ink(c, 3); c.beginPath(); c.arc(-80 + (lt > tBa + 1.6 && lt < tBa + 2.1 ? 60 : 0), ty - 26, 11, 0, 7); c.arc(-40 + (lt > tBa + 1.6 && lt < tBa + 2.1 ? 60 : 0), ty - 26, 11, 0, 7); c.fill();
          c.fillStyle = '#222'; rr(c, -160, 100, 320, 150, 10); c.fill(); c.fillStyle = '#f2c14a'; c.beginPath(); c.arc(-60, 170, 26, 0, 7); c.fill(); c.fillStyle = '#3a8aff'; c.beginPath(); c.arc(50, 170, 20, 0, 7); c.fill(); c.restore(); }];
      S.D.sfx = [[tSh, 'whoosh_soft', .3], [tRo, 'hum_loop', .05], [tFi, 'chime', .25], [tGr - .3, 'thud', .3], [tGr, 'drone', .1], [tGr + .5, 'hit', .35], [tBa + .4, 'tick', .3], [tBa + 1, 'tick', .3], [tBa + 2.2, 'pop', .3], [tCl, 'chime', .3], [tBo, 'swell', .2]]; } },

  // 5.3 deep: grapnel drags through silt, sand puffs; deck tension meter jumps when it snags
  { plate: 'deep', cam: { z: [1.4, 1.4], x: [900, 1500], y: [900, 900], ease: E.io }, bed: [['ocean_loop', .08], ['drone', .06]], light: { dir: 1, key: 'rgba(80,140,255,.1)' },
    init: S => { const tDe = at(S, 'deep'), tOl = at(S, 'old-school.'), tDr = at(S, 'drag'), tGr = at(S, 'grapnel'), tHo = at(S, 'hope'), tSn = at(S, 'snags.');
      const D = S.end - S.start, gx = lt => 820 + 640 * Math.min(K.seg(lt, 0, D), K.seg(tSn, 0, D)), flY = x => 1210 + (x / 2560) * 80;
      S.D.live = [(c, lt) => { UC.cable(c, -100, 1230, 2700, 1290, lt, { w: 20, sag: lt > tSn ? -80 * E.io(K.seg(lt, tSn, tSn + 1.5)) : 0 }); }];
      S.D.front = [(c, lt) => { const x = gx(lt), y = flY(x) - 30 - (lt > tSn ? 60 * E.io(K.seg(lt, tSn, tSn + 1.5)) : 0) + Math.sin(lt * 9) * (lt < tSn ? 4 : 0); TW.glow(c, x, y - 200, 400, '90,140,255', .2); UC.grapnel(c, x, y, 1, lt);
        for (let k = 0; k < 5; k++) puff(c, x - 40 - k * 50, flY(x - 40 - k * 50), lt, Math.floor(lt * 2) / 2 - k * .1, .9, .7, '140,130,110'); puff(c, x, flY(x), lt, tSn, 1.4, 1.6, '160,150,120'); }];
      S.D.over = [(c, lt) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); UC.snow(c, lt, 70); c.restore(); },
        (c, lt) => card(c, 'TOO DEEP FOR THE ROBOT', lt, { at: tDe - .3, x: 700, y: 80, px: 38, rot: -1, bg: '#fff', until: tGr }),
        (c, lt) => card(c, 'THE GRAPNEL', lt, { at: tGr, x: 620, y: 80, px: 48, rot: -1, bg: GOLD, until: 99 }),
        (c, lt) => { const a = K.seg(lt, tDr, tDr + .5); if (a <= 0) return; c.save(); panel(c, 1340, 140, 500, 330, a, 'rgba(30,24,18,.92)'); txt(c, 'DECK · LINE TENSION', 1590, 180, 28, GOLD, 'center', 'Oswald');
          const v = .2 + .05 * Math.sin(lt * 7) + (lt > tSn ? .65 * E.back(K.seg(lt, tSn, tSn + .5)) : 0); c.strokeStyle = '#ddd'; c.lineWidth = 6; c.beginPath(); c.arc(1590, 420, 170, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); c.strokeStyle = '#e2342e'; c.beginPath(); c.arc(1590, 420, 170, Math.PI * 1.75, Math.PI * 1.9); c.stroke();
          const an = Math.PI * (1.1 + .8 * v); c.strokeStyle = '#fff'; c.lineWidth = 7; c.beginPath(); c.moveTo(1590, 420); c.lineTo(1590 + Math.cos(an) * 150, 420 + Math.sin(an) * 150); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(1590, 420, 14, 0, 7); c.fill();
          if (lt > tSn) txt(c, 'SNAGGED!', 1590, 330, 44, '#7aff9a', 'center', 'Anton'); else if (lt > tHo) txt(c, '🤞 FINGERS CROSSED', 1590, 330, 30, '#fff', 'center', 'Oswald'); c.restore(); }];
      S.D.sfx = [[tDe, 'drone', .2], [tOl, 'creak', .3], [tDr, 'scrape', .35], [tDr + 1, 'scrape', .3], [tGr, 'thud', .3], [tHo, 'tension', .3], [tSn, 'hit', .45], [tSn + .1, 'chime', .25]]; } },

  // 5.4 Tonga repair: chart, original line vs shoved loop (~5 km) and silt; ship pays out ~90 km new section along a ruler
  { plate: 'chart', cam: { z: [1.0, 1.12], x: [1280, 1280], y: [720, 760], ease: E.io }, bed: [['hum_loop', .06], ['ocean_loop', .04]], light: { dir: 1, key: 'rgba(160,200,255,.12)' },
    init: S => { const tTo = at(S, 'Tonga,'), tSh = at(S, 'shoved'), tFi = at(S, 'five'), tBu = at(S, 'buried'), tSi = at(S, 'silt.'), tRe = at(S, 'replace'), tNi = at(S, 'ninety');
      const Y = 820, P = (u, d) => [260 + u * 2040, Y + Math.sin(u * 6) * 30 + d * 260 * Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (u - .2) / .35))))];
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(6,20,40,.35)'; c.fillRect(0, 0, 2560, 1440);
        const d = E.io(K.seg(lt, tSh, tSh + 1.4)); c.setLineDash([18, 14]); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 6; c.beginPath(); for (let i = 0; i <= 60; i++) { const p = P(i / 60, 0); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke(); c.setLineDash([]);
        c.strokeStyle = '#e8742a'; c.lineWidth = 12; c.beginPath(); for (let i = 0; i <= 60; i++) { const p = P(i / 60, d); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke();
        if (lt > tFi) { const u = K.seg(lt, tFi, tFi + .5); c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.moveTo(1080, Y + 10); c.lineTo(1080, Y + 10 + 250 * u); c.stroke(); txt(c, '~5 KM', 1180, Y + 140, 44, '#fff', 'left', 'Anton'); }
        const sa = K.seg(lt, tBu, tSi + .5); if (sa > 0) { c.fillStyle = `rgba(150,130,100,${.75 * sa})`; for (let k = 0; k < 9; k++) { c.beginPath(); c.ellipse(1700 + k * 50 - 200, Y + Math.sin(k) * 20, 90, 50 + 10 * Math.sin(lt + k), 0, 0, 7); c.fill(); } txt(c, 'SILT', 1700, Y - 90, 40, '#e8dcc0', 'center', 'Anton'); }
        const r = E.io(K.seg(lt, tRe, tNi + 2.5)); if (r > 0) { const x0 = 330, x1 = 330 + 1900 * r; c.strokeStyle = '#7aff9a'; c.lineWidth = 14; c.beginPath(); c.moveTo(x0, Y - 220); c.lineTo(x1, Y - 220); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 3; for (let x = x0; x < x1; x += 95) { c.beginPath(); c.moveTo(x, Y - 250); c.lineTo(x, Y - 236); c.stroke(); } UC.ship(c, x1, Y - 330, .45, lt, 'cable'); }
        for (let k = 0; k < 20; k++) TW.sparkle(c, (k * 331) % 2560, (k * 197) % 1440, lt * .4 + k, .3); }];
      S.D.over = [(c, lt) => tag(c, 'TONGA JAN 2022', 260, 80, lt, tTo, 99, 36),
        (c, lt) => { if (lt < tNi) return; c.save(); K.counter(c, 0, 90, lt, { at: tNi, dur: 1.8, x: 1560, y: 110, px: 96, pre: '~', post: ' KM REPLACED' }); c.restore(); }];
      S.D.sfx = [[tTo, 'pop', .3], [tSh, 'whoosh', .35], [tFi, 'tick', .25], [tBu, 'thud', .3], [tSi, 'scrape', .2], [tRe, 'creak', .3], [tNi, 'coins_cascade', .15], [tNi + 1, 'tick', .2]]; } },

  // 5.5 splice room: technician strips armour, diamond cleaver clicks, fibres align on the splicer screen
  { plate: 'splice_room', cam: { z: [1.35, 1.6], x: [1150, 1220], y: [820, 860], ease: E.io }, bed: [['hum_loop', .08]], light: { dir: 1, key: 'rgba(255,255,255,.12)' },
    init: S => { const tDe = at(S, 'deck,'), tDl = at(S, 'delicate'), tSt = at(S, 'strip'), tCu = at(S, 'cut'), tDi = at(S, 'diamond'), tLi = at(S, 'line'), tFu = at(S, 'fusion');
      S.D.figs = [{ x: 900, y: 1300, s: 1.05, ...UC.TECH(0), facing: 1, mood: 'neutral', pose: 'reach', anim: (o, lt) => { o.lean = 6 + Math.sin(lt * 4) * 2; if (lt > tLi) { o.pose = 'point'; o.mood = 'happy'; } } }];
      S.D.live = [(c, lt) => { UC.splicer(c, 1150, 812, 240, 140, lt, E.io(K.seg(lt, tLi, tFu + 1.5)) * .98); TW.glow(c, 1270, 880, 200, '160,220,255', .25); }];
      S.D.over = [(c, lt) => card(c, 'FUSION SPLICER', lt, { at: tFu, x: 960, y: 70, px: 48, rot: -1, bg: GOLD, until: 99 }),
        (c, lt) => card(c, 'BOTH ENDS ON DECK', lt, { at: tDe - .4, x: 960, y: 70, px: 38, rot: 1, bg: '#fff', until: tSt }),
        (c, lt) => { const a = K.seg(lt, tSt, tSt + .4); if (a <= 0) return; c.save(); panel(c, 1300, 170, 560, 400, a, 'rgba(240,244,248,.95)'); c.globalAlpha = a;
          const step = lt < tCu ? 0 : lt < tLi ? 1 : 2; txt(c, ['1 · STRIP THE ARMOUR', '2 · DIAMOND CLEAVE', '3 · LINE THEM UP'][step], 1580, 210, 32, INK, 'center', 'Anton');
          if (step === 0) { const u = K.seg(lt, tSt, tCu); UC.cutaway(c, 1580, 400, 120, u * 5.5, lt, {}); }
          else if (step === 1) { const u = K.seg(lt, tCu, tCu + .8), cut = lt > tDi + .3; c.fillStyle = '#9ad8ff'; c.fillRect(1360, 396, cut ? 210 : 440, 10); if (cut) { c.fillRect(1600, 396, 200, 10); } c.fillStyle = '#c8ccd2'; c.strokeStyle = INK; c.lineWidth = 3; rr(c, 1560, 260 + 100 * Math.min(1, u * 2), 40, 110, 6); c.fill(); c.stroke(); c.fillStyle = '#e8f4ff'; c.beginPath(); c.moveTo(1560, 370 + 100 * Math.min(1, u * 2) - 110 + 110); c.lineTo(1600, 370 + 100 * Math.min(1, u * 2)); c.lineTo(1580, 390 + 100 * Math.min(1, u * 2) - 10); c.fill(); if (cut) txt(c, 'PERFECTLY SQUARE', 1580, 500, 28, '#2a7a3a', 'center', 'Oswald'); }
          else { UC.splicer(c, 1340, 260, 480, 280, lt, E.io(K.seg(lt, tLi, tFu + 1.5)) * .98); } c.restore(); }];
      S.D.sfx = [[tDe, 'thud', .25], [tDl, 'whoosh_soft', .2], [tSt, 'scrape', .3], [tSt + .5, 'scrape', .2], [tCu, 'tick', .4], [tDi + .3, 'tick', .5], [tLi, 'whoosh_soft', .2], [tFu, 'chime', .3]]; } },

  // 5.6 A-frame close: arc flash, PASS, test/check/test again; sleeve-wrapped joint lowered over the stern; splash
  { plate: 'ship_deck', cam: { z: [1.5, 1.7], x: [1900, 2000], y: [820, 900], ease: E.io }, bed: [['ocean_loop', .12], ['wind_loop', .05]], light: { dir: -1, key: 'rgba(255,230,200,.12)' },
    init: S => { const tSp = at(S, 'spark'), tMe = at(S, 'melts'), tTe = at(S, 'Test.'), tCh = at(S, 'Check.'), tAg = at(S, 'again.'), tSe = at(S, 'sealed,'), tLo = at(S, 'lowered'), tSea = at(S, 'sea.');
      S.D.figs = [{ x: 1640, y: 1250, s: 1.05, ...UC.CREW(3), facing: 1, mood: 'neutral', anim: (o, lt) => { o.lean = Math.sin(lt * 1.5) * 2; if (lt > tTe) { o.pose = 'point'; } if (lt > tSe) { o.pose = 'reach'; o.mood = 'happy'; } } },
        { x: 1300, y: 1250, s: 1.02, ...UC.TECH(1), facing: 1, mood: 'neutral', anim: (o, lt) => { o.lean = Math.sin(lt * 1.2) * 2; if (lt > tAg) { o.pose = 'cheer'; o.mood = 'happy'; } } }];
      S.D.front = [(c, lt) => { const d = E.io(K.seg(lt, tLo, tLo + 2.2)), y = 980 + d * 700; c.strokeStyle = '#2a2a2e'; c.lineWidth = 4; c.beginPath(); c.moveTo(2180, 800); c.lineTo(2180, y - 30); c.stroke();
        if (lt > tSe - .2) { c.fillStyle = '#1e2228'; c.fillRect(2168, y - 30, 24, 140); c.fillStyle = '#f2c14a'; c.strokeStyle = INK; c.lineWidth = 3; rr(c, 2150, y, 60, 90, 18); c.fill(); c.stroke(); for (let k = 0; k < 4; k++) { c.strokeStyle = '#8a6a1a'; c.beginPath(); c.moveTo(2152, y + 14 + k * 20); c.lineTo(2208, y + 22 + k * 20); c.stroke(); } }
        puff(c, 2180, 1420, lt, tSea, 1.2, 1.6, '240,250,255'); spray(c, lt, 2100, 1250, 10); }];
      S.D.over = [(c, lt) => { const a = K.seg(lt, tSp - .2, tSp + .2) * (1 - K.seg(lt, tSe, tSe + .4)); if (a <= 0) return; c.save(); panel(c, 140, 160, 620, 400, a, '#0a1420'); c.globalAlpha = a;
          UC.splicer(c, 170, 190, 560, 300, lt, lt > tMe ? 1 : .98); const f = K.seg(lt, tMe, tMe + .5); if (f > 0 && f < 1) TW.glow(c, 450, 340, 200, '200,230,255', 1 - f);
          const pass = lt > tTe; c.fillStyle = pass ? '#3adc6a' : '#334'; c.beginPath(); c.arc(240, 525, 18, 0, 7); c.fill(); txt(c, pass ? 'PASS' : 'TESTING', 280, 525, 30, pass ? '#7aff9a' : '#aaa', 'left', 'Anton'); c.restore(); },
        (c, lt) => card(c, 'ZAP', lt, { at: tMe, x: 960, y: 70, px: 48, rot: -3, bg: GOLD, until: 99 }),
        (c, lt) => card(c, 'TEST ✓', lt, { at: tTe, x: 1180, y: 160, px: 36, rot: 2, bg: '#fff', until: 99 }),
        (c, lt) => card(c, 'CHECK ✓', lt, { at: tCh, x: 1420, y: 160, px: 36, rot: -2, bg: '#fff', until: 99 }),
        (c, lt) => card(c, 'TEST AGAIN ✓', lt, { at: tAg, x: 1680, y: 160, px: 36, rot: 1, bg: '#fff', until: 99 })];
      S.D.sfx = [[tSp, 'riser', .2], [tMe, 'hit', .4], [tMe + .05, 'pop', .4], [tTe, 'chime', .3], [tCh, 'chime', .3], [tAg, 'chime', .35], [tSe, 'paper', .3], [tLo, 'creak', .35], [tLo + .5, 'hum_loop', .05], [tSea, 'thud', .3], [tSea + .1, 'whoosh', .3]]; } },

  // 5.7 storm at night: ship pitches, rain; then Tonga back online, clock stops at ~5 WEEKS; outer islands still waiting
  { plate: 'storm', cam: { z: [1.35, 1.45], x: [1300, 1280], y: [800, 760] }, bed: [['rain_loop', .12], ['wind_loop', .1], ['ocean_loop', .08]], light: { dir: -1, key: 'rgba(160,190,255,.12)' },
    init: S => { const tWi = at(S, 'winter,'), tRo = at(S, 'rolling'), tGa = at(S, 'gale.'), tTo = at(S, 'Tonga,'), tBa = at(S, 'back'), tFv = at(S, 'five'), tOu = at(S, 'outer'), tLo = at(S, 'longer.');
      S.D.live = [(c, lt) => { const fl = Math.max(0, Math.sin(lt * 1.7) * Math.sin(lt * 5.3)) > .85 ? .5 : 0; if (fl) { c.fillStyle = `rgba(220,230,255,${fl * .4})`; c.fillRect(0, 0, 2560, 1440); }
        const roll = (lt > tRo ? .16 : .07) * Math.sin(lt * 1.6) * (lt > tBa ? 1 - .7 * K.seg(lt, tBa, tBa + 2) : 1); c.save(); c.translate(1300, 820 + Math.sin(lt * 1.6 + 1) * 40); c.rotate(roll); UC.ship(c, 0, 0, 1.3, lt, 'cable'); c.restore();
        c.fillStyle = 'rgba(30,60,60,.9)'; c.beginPath(); c.moveTo(0, 1440); for (let x = 0; x <= 2560; x += 40) c.lineTo(x, 860 + Math.sin(x / 140 + lt * 2.2) * 30); c.lineTo(2560, 1440); c.fill(); spray(c, lt, 900, 860, 18); spray(c, lt + .4, 1700, 860, 14); }];
      S.D.front = [(c, lt) => rain(c, lt, 220, .4)];
      S.D.over = [(c, lt) => card(c, 'WINTER · GALE · ROLLING', lt, { at: tWi, x: 700, y: 80, px: 40, rot: -1, bg: '#fff', until: tTo }),
        (c, lt) => { const a = K.seg(lt, tBa, tBa + .8); if (a <= 0) return; c.save(); c.globalAlpha = a * .85; const g = c.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, 'rgba(255,190,120,.55)'); g.addColorStop(1, 'rgba(255,230,170,0)'); c.fillStyle = g; c.fillRect(0, 0, 1920, 600); c.restore();
          c.save(); panel(c, 160, 210, 640, 430, a, 'rgba(255,248,232,.96)'); c.globalAlpha = a; txt(c, 'TONGA · DAWN', 480, 250, 30, '#8a2a1a', 'center', 'Anton'); for (let k = 0; k < 5; k++) { const pu = K.seg(lt, tBa + .3 + k * .25, tBa + .6 + k * .25), x = 230 + k * 120, y = 420 + Math.sin(lt * 4 + k) * 6 * pu; c.fillStyle = '#1a1a22'; rr(c, x, y - 70, 70, 130, 12); c.fill(); c.fillStyle = pu > 0 ? '#7ad8ff' : '#222'; rr(c, x + 7, y - 60, 56, 104, 6); c.fill(); if (pu > 0) txt(c, '✓', x + 35, y - 8, 40, '#1a6a2a', 'center', 'Anton'); }
          txt(c, 'BACK ONLINE', 480, 560, 52, '#1a6a2a', 'center', 'Anton'); if (lt > tOu) txt(c, 'OUTER ISLANDS: STILL WAITING…', 480, 614, 26, '#8a2a1a', 'center', 'Oswald'); c.restore(); },
        (c, lt) => { const stop = tFv + .3, d = lt < stop ? Math.floor(3 + (lt / stop) * 30) : 0; UC.snipHUD(c, SNIPS, lt, { clock: { label: 'TONGA', text: lt < stop ? `DAY ${d}` : '~5 WEEKS', on: 1 } }); if (lt > stop) { const p = K.seg(lt, stop, stop + .5); c.save(); c.globalAlpha = 1 - p; c.strokeStyle = '#7aff9a'; c.lineWidth = 6; rr(c, 1556 - p * 20, 140 - p * 20, 328 + p * 40, 70 + p * 40, 16); c.stroke(); c.restore(); } },
        (c, lt) => tag(c, 'BACK ONLINE · ~5 WEEKS', 1720, 290, lt, tFv + .3, 99, 34)];
      S.D.sfx = [[.2, 'tension', .2], [tRo, 'creak', .35], [tGa, 'whoosh', .35], [tGa + 1, 'thud', .3], [tTo, 'swell', .25], [tBa, 'phone_ring', .25], [tBa + .5, 'chime', .3], [tFv + .3, 'stamp', .4], [tFv + .5, 'crowd_cheer', .25], [tOu, 'tick', .2], [tLo, 'drone', .15]]; } },

  // 5.8 Strait of Hormuz map: toll barrier drops across the water; cable ship idles outside; PAUSED sign swings
  { plate: 'worldmap', cam: { z: [3.6, 4.0], x: [1600, 1590], y: [640, 620], ease: E.io }, bed: [['ocean_loop', .06], ['hum_loop', .05]], light: { dir: 1, key: 'rgba(255,230,190,.1)' },
    init: S => { const tCa = at(S, "can't"), tMa = at(S, 'May'), tFe = at(S, 'fees'), tHo = at(S, 'Hormuz,'), tPa = at(S, 'paused'), tSa = at(S, 'safe'), tAl = at(S, 'allowed');
      S.D.live = [(c, lt) => { // live cable lines through the strait into the Gulf
        c.strokeStyle = `rgba(40,110,200,${.75 + .2 * Math.sin(lt * 3)})`; c.lineWidth = 3; for (const o of [0, 8, -8]) { c.beginPath(); c.moveTo(1595, 700 + o); c.quadraticCurveTo(1600, 650 + o, 1585, 602 + o); c.quadraticCurveTo(1550, 580, 1520, 565 + o); c.stroke(); }
        const p = .5 + .5 * Math.sin(lt * 4); c.fillStyle = `rgba(226,52,46,${.3 + .3 * p})`; c.beginPath(); c.arc(1584, 602, 8 + 4 * p, 0, 7); c.fill();
        UC.toll(c, 1600, 640, .13, E.out(K.seg(lt, tFe, tFe + .6)));
        c.save(); c.translate(1590, 735 + Math.sin(lt * 1.3) * 2); c.rotate(Math.sin(lt * 1.3) * .02); UC.ship(c, 0, 0, .17, lt, 'cable'); c.restore(); for (let k = 0; k < 3; k++) { c.strokeStyle = `rgba(255,255,255,${.4 - .12 * k})`; c.lineWidth = 1.5; c.beginPath(); c.ellipse(1590, 737, 55 + k * 10 + Math.sin(lt * 2) * 3, 5 + k * 2, 0, 0, 7); c.stroke(); }
        if (lt > tPa) { const sw = Math.sin(lt * 2.2) * .15; c.save(); c.translate(1600, 662); c.rotate(sw); c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 14); c.stroke(); UC.pauseSign(c, 0, 30, .18 * E.back(K.seg(lt, tPa, tPa + .4))); c.restore(); } }];
      S.D.over = [(c, lt) => tag(c, 'STRAIT OF HORMUZ MAY 2026', 960, 70, lt, tMa, 99, 36),
        (c, lt) => card(c, 'FEES FOR CABLES', lt, { at: tFe, x: 1420, y: 220, px: 36, rot: 2, bg: '#fff', until: tPa }),
        (c, lt) => card(c, 'REPAIRS PAUSED', lt, { at: tPa, x: 1420, y: 220, px: 46, rot: -1, bg: '#e2342e', color: '#fff', until: 99 }),
        (c, lt) => card(c, 'ONLY AS SAFE AS THE WATERS SHIPS CAN REACH', lt, { at: tSa - .6, x: 960, y: 160, px: 34, rot: 0, bg: GOLD, until: 99 })];
      S.D.sfx = [[tCa, 'whoosh_soft', .25], [tMa, 'pop', .3], [tFe, 'coins', .3], [tFe + .6, 'thud', .45], [tHo, 'tick', .2], [tPa, 'creak', .35], [tPa + .2, 'pop', .3], [tSa, 'drone', .2], [tAl, 'swell', .2]]; } },
];

// QA fix v2: slideshow flag (camera still too long) -> every shot gets at least a gentle push-in + drift.
for (const S of window.SHOTS) { const m = S.cam; if (!m) continue; const dz = m.z[1] - m.z[0], dx = m.x[1] - m.x[0];
  if (Math.abs(dz) < .12) m.z = (dz < 0 && m.z[0] - .14 >= 1.02) ? [m.z[0], m.z[0] - .14] : [m.z[0], m.z[0] + .14];
  if (Math.abs(dx) < 60) m.x = [m.x[0], m.x[0] + (dx < 0 ? -70 : 70)]; }
