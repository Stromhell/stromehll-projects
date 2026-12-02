// QA fix v2: Finnish judges wear no wig (Helsinki District Court).
const FIJUDGE = () => { const o = UC.JUDGE(); o.look = Object.assign({}, o.look, { uc: Object.assign({}, o.look.uc, { wig: false }) }); return o; };
// UC act 0 - Cold open: the internet is a hose on the seabed; you swim down with bolt-cutters; a Finnish court jailed a captain for this; who finds you?; title.
// Plates: underwater (x2, different framing), courtroom (flags repainted Finnish), title.
for (const n of ['underwater', 'courtroom', 'title']) K.load(n, PL + n + '.jpg');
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

window.SHOTS = [
  // 0.00 camera sinks from just under the waves down to the seabed; a hose-thin cable runs along the sand with bank / chat / play icons streaming inside it
  { plate: 'underwater', cam: { z: [1.0, 1.9], x: [1280, 1180], y: [720, 1090] }, bed: [['ocean_loop', .16], ['drone', .05]], light: {},
    init: S => { const tCa = at(S, 'cable'), tGa = at(S, 'garden'), tBa = at(S, 'bank,'), tGr = at(S, 'group'), tVi = at(S, 'video'), tSq = at(S, 'squeezing');
      const CY = 1222;
      S.D.live = [(c, lt) => { caustics(c, lt, 500, 1600, 1150, 200, .1); UC.fish(c, 700 + lt * 40, 560 + Math.sin(lt) * 20, .9, lt, 9); UC.fish(c, 1900 - lt * 25, 880, .55, lt + 2, 6);
          for (const bx of [380, 2200, 2380]) UC.bubbles(c, bx, 1180, lt, 6);
          // kelp sway highlight + glow along the cable
          TW.glow(c, 1280, CY, 900, '90,220,255', .05 + .04 * Math.sin(lt * 2)); UC.cable(c, -40, CY - 6, 2600, CY + 4, lt, { flow: lt > tCa ? 1.6 : .6, icons: lt > tBa, n: 14 });
          // icons riding inside the hose once named
          const S3 = [[0, tBa], [1, tGr], [2, tVi]]; for (const [k, t0] of S3) if (lt > t0) { const x = 300 + ((lt - t0) * 260 + k * 80) % 2000; icon(c, k, x, CY - 2, 13); TW.glow(c, x, CY, 50, '255,255,200', .35); } }];
      S.D.over = [seaOver(0, .7, 40, 8), (c, lt, u) => { const d = .35 * u; c.fillStyle = `rgba(2,14,26,${d})`; c.fillRect(0, 0, 1920, 1080); },
        (c, lt) => K.card(c, 'THE INTERNET IS UNDER THE SEA', lt, { at: tCa - .2, x: 960, y: 120, px: 54, rot: -1.5 }),
        (c, lt) => label(c, 'GARDEN-HOSE THIN', 1500, 250, lt, tGa, GOLD),
        (c, lt) => { if (lt < tBa) return; const k = lt > tVi ? 2 : lt > tGr ? 1 : 0; const a = pop(lt, [tBa, tGr, tVi][k], .35); c.save(); c.translate(560, 300); c.scale(a, a); icon(c, k, 0, 0, 56); c.restore(); txt(c, ['YOUR BANK', 'GROUP CHATS', 'THIS VIDEO'][k], 560, 395, 40, '#fff', 'center', 'Anton'); },
        (c, lt) => K.card(c, 'ALL SQUEEZING THROUGH', lt, { at: tSq, x: 1460, y: 360, px: 36, rot: 2, bg: GOLD })];
      S.D.sfx = [[.2, 'whoosh_soft', .3], [.8, 'swell', .2], [tCa, 'chime', .25], [tGa, 'pop', .25], [tBa, 'tick', .3], [tGr, 'pop', .3], [tVi, 'tick', .3], [tSq, 'whoosh', .25]]; } },

  // 0.01 the frogman swims down from the top with giant red bolt-cutters, lands on the sand by the cable, grins, opens the jaws round it
  { plate: 'underwater', cam: { z: [1.45, 1.6], x: [1150, 1180], y: [960, 1000] }, bed: [['ocean_loop', .16], ['tension', .06]], light: {},
    init: S => { const tSo = at(S, 'So'), tTe = at(S, 'terrible.'), tSw = at(S, 'swim'), tCu = at(S, 'cut'), tIt = at(S, 'it.');
      const FL = 1250, CY = 1222, land = Math.max(tSw + .4, 2.6), FX = 1080, s = 1.4;
      S.D.live = [(c, lt) => { caustics(c, lt, 600, 1300, 1160, 160, .1); UC.fish(c, 1500 - lt * 30, 760, .5, lt, 5); UC.bubbles(c, 2200, 1180, lt, 6);
          UC.cable(c, -40, CY - 4, 2600, CY + 2, lt, { flow: .8, icons: true, n: 12 }); }];
      S.D.front = [(c, lt, u) => { // swim in on a diagonal, flutter-kicking, then rotate upright and settle on the sand
          if (lt < land) { const k = E.out(K.seg(lt, 0, land)), x = 520 + (FX - 520) * k, y = 420 + (FL - 190 - 420) * k + 190 * E.io(K.seg(lt, land - .9, land)), ang = 1.35 * (1 - E.io(K.seg(lt, land - .9, land)));
            swimmer(c, lt, u, S, x - 200 * s * Math.sin(ang), y, s, ang, { arms: () => ({ shL: -150, elL: -10, shR: 150, elR: -6 }), hold: HCUT(.5) }); UC.bubbles(c, x + 60, y - 380 * s, lt, 8); return; }
          const op = () => lt > tCu - .6 ? .5 + .5 * E.out(K.seg(lt, tCu - .6, tCu - .1)) : 0; WN.shadow(c, FX, FL, 90, .25);
          A.figure(c, { x: FX, y: FL, s, ...FROG, facing: 1, mood: lt > tTe ? 'smug' : 'happy', hold: HCUT(.5, op), arms: () => ({ shR: lt > tCu - .8 ? 30 : 70, elR: lt > tCu - .8 ? -5 : -50, shL: 20, elL: -60 }), anim: (o, tt) => { o.lean = Math.sin(tt * 1.4) * 3 + (tt > tCu - .8 ? 10 : 0); } }, lt, u, S);
          UC.bubbles(c, FX + 40, FL - 420 * s, lt, 6); }];
      S.D.over = [seaOver(.12, .55, 50, 5), (c, lt) => K.card(c, "LET'S CUT IT", lt, { at: tCu - .3, x: 960, y: 120, px: 64, rot: -2, bg: '#e2342e', color: '#fff' }),
        (c, lt) => K.card(c, 'SOMETHING TERRIBLE', lt, { at: tTe - .3, x: 1460, y: 260, px: 36, rot: 3, bg: GOLD, until: tCu - .3 })];
      S.D.sfx = [[.1, 'whoosh', .3], [.4, 'breath', .25], [tSo, 'whoosh_soft', .2], [land, 'thud', .25], [tTe, 'tension', .2], [tCu - .5, 'scrape', .35], [tCu, 'hit', .3], [tIt, 'pop', .2]]; } },

  // 0.02 a stylised Helsinki courtroom: the gavel slams; the merchant captain hangs his head as a newspaper spins in 'JAILED: 3.5 YEARS'; the dripping frogman gulps
  { plate: 'courtroom', cam: { z: [1.35, 1.5], x: [1280, 1290], y: [890, 900] }, bed: [['office_loop', .08], ['hum_loop', .06]], light: { dir: 1, key: 'rgba(255,230,190,.08)' },
    init: S => { const tFa = at(S, 'Fair'), tNo = at(S, 'November'), tFi = at(S, 'Finland'), tCap = at(S, "captain"), tPr = at(S, 'prison'), tTh = at(S, 'three'), tEx = at(S, 'exactly');
      const BENCH = [830, 632, 900, 312];
      const fin = (c, x, y, lt, k) => { const w = 120, h = 80; c.save(); c.translate(x, y); for (let i = 0; i < 12; i++) { const sx = i * w / 12, dy = Math.sin(lt * 2.4 + i * .5 + k) * 4; c.fillStyle = '#f4f4f0'; c.fillRect(sx, dy, w / 12 + 1, h);
          c.fillStyle = '#1a4aa0'; if (sx >= 30 && sx < 52) c.fillRect(sx, dy, w / 12 + 1, h); else c.fillRect(sx, dy + 30, w / 12 + 1, 20); } c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 2; c.strokeRect(0, 0, w, h); c.restore(); };
      S.D.live = [(c, lt, u) => { // repaint the plate's flags as Finnish ones, then the judge behind the bench (bench front redrawn over him)
          c.fillStyle = '#4a3020'; c.fillRect(1010, 325, 150, 170); c.fillRect(1525, 325, 150, 170); c.fillStyle = '#c9a54a'; c.fillRect(1018, 330, 6, 330); c.fillRect(1533, 330, 6, 330);
          fin(c, 1026, 340, lt, 0); fin(c, 1541, 340, lt, 2);
          const sl = K.seg(lt, tPr - .45, tPr), raise = lt < tPr - .45 ? K.seg(lt, tFi, tFi + .6) : 1 - E.back(sl);
          A.figure(c, { x: 1280, y: 905, s: 1.5, ...FIJUDGE(), facing: -1, mood: lt > tPr ? 'angry' : 'neutral', shadowAlpha: 0,
            hold: { near: cc => { cc.save(); unscale(cc); cc.fillStyle = '#6a3e1e'; cc.strokeStyle = INK; cc.lineWidth = 3; rr(cc, -6, -8, 64, 14, 5); cc.fill(); cc.stroke(); rr(cc, 52, -26, 26, 50, 6); cc.fill(); cc.stroke(); cc.restore(); } },
            arms: () => ({ shR: 40 + 70 * raise, elR: -60 - 30 * raise, shL: 20, elL: -70 }), anim: (o, tt) => { o.lean = Math.sin(tt * 1.2) * 2; } }, lt, u, S);
          c.drawImage(K.imgs.courtroom, BENCH[0], BENCH[1], BENCH[2], BENCH[3], BENCH[0], BENCH[1], BENCH[2], BENCH[3]);
          c.fillStyle = '#5a3a1e'; c.strokeStyle = INK; c.lineWidth = 3; rr(c, 1130, 636, 70, 22, 5); c.fill(); c.stroke();
          if (lt > tPr) { const p = K.seg(lt, tPr, tPr + .5); c.strokeStyle = `rgba(255,240,200,${1 - p})`; c.lineWidth = 5; for (let k = 0; k < 8; k++) { const a = -Math.PI + k * Math.PI / 7; c.beginPath(); c.moveTo(1165 + Math.cos(a) * 40, 640 + Math.sin(a) * 40); c.lineTo(1165 + Math.cos(a) * (60 + p * 60), 640 + Math.sin(a) * (60 + p * 60)); c.stroke(); } }
          TW.glow(c, 1280, 420, 500, '255,230,180', .1); }];
      S.D.figs = [{ x: 1160, y: 1330, s: 1.5, ...UC.CAPTAIN2(), facing: 1, mood: 'neutral', anim: (o, lt) => { o.lean = Math.sin(lt * 1.3) * 1.5; if (lt > tPr) { o.mood = 'sad'; o.lean = 12; o.arms = () => ({ shL: 25, elL: -100, shR: 25, elR: -100 }); } } },
        { x: 1430, y: 1380, s: 1.55, ...FROG, facing: -1, mood: 'neutral', anim: (o, lt) => { o.lean = Math.sin(lt * 1.6) * 2; if (lt > tCap) o.mood = 'worried'; if (lt > tTh) { o.mood = 'surprised'; o.sweat = true; } if (lt > tEx) o.pose = 'shrug'; } }];
      S.D.front = [(c, lt) => { for (let k = 0; k < 4; k++) { const ph = (lt * .9 + k / 4) % 1; c.fillStyle = `rgba(150,210,255,${.8 * (1 - ph)})`; c.beginPath(); c.ellipse(1400 + k * 22, 1100 + ph * 270, 5, 8, 0, 0, 7); c.fill(); }
          if (lt > tEx) { const p = K.seg(lt, tEx, tEx + .6); c.fillStyle = 'rgba(255,255,255,.9)'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(1530, 900 - p * 30, 14 + p * 10, 0, 7); c.fill(); c.stroke(); txt(c, 'GULP', 1610, 860 - p * 30, 36, '#fff', 'center', 'Anton'); } }];
      S.D.over = [(c, lt) => dateTag(c, 'HELSINKI NOV 2026', 300, 110, lt, tNo, 40),
        (c, lt) => { const a = K.seg(lt, tTh - .3, tTh + .4); if (a <= 0) return; const e = E.back(a); c.save(); c.translate(420, 470); c.rotate((1 - e) * 6 - .06); c.scale(e, e);
          c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(-250 + 10, -170 + 10, 500, 340); c.fillStyle = '#efe8d8'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(-250, -170, 500, 340); c.strokeRect(-250, -170, 500, 340);
          txt(c, 'THE DAILY CABLE', 0, -135, 30, INK, 'center', 'SourceSerif'); c.fillStyle = INK; c.fillRect(-230, -112, 460, 3); txt(c, 'JAILED:', 0, -60, 64, INK, 'center', 'Anton'); txt(c, '3.5 YEARS', 0, 20, 78, '#c0281e', 'center', 'Anton');
          c.fillStyle = 'rgba(40,40,40,.35)'; for (let k = 0; k < 4; k++) c.fillRect(-220, 80 + k * 18, k % 2 ? 300 : 440, 8); c.restore(); },
        (c, lt) => K.card(c, 'FAIR WARNING', lt, { at: tFa, x: 1460, y: 120, px: 46, rot: 2, bg: GOLD, until: tTh })];
      S.D.sfx = [[tFa, 'tension', .2], [tNo, 'pop', .25], [tFi, 'swell', .15], [tPr, 'hit', .5], [tPr + .05, 'thud', .3], [tTh - .3, 'whoosh', .35], [tTh + .3, 'paper', .3], [tEx, 'pop', .25]]; } },

  // 0.03 back on the seabed, frozen on the snip: three cards fan out (sonar ping, a ship on the horizon, a map still glowing); the snip counter appears at 0
  { plate: 'underwater', cam: { z: [1.7, 1.78], x: [760, 780], y: [1080, 1090] }, bed: [['ocean_loop', .12], ['drone', .07]], light: {},
    init: S => { const tSt = at(S, 'stranger'), tOf = at(S, 'offline.'), tWh = at(S, 'Who'), tFa = at(S, 'fast,'), tIn = at(S, 'internet');
      const FL = 1250, CY = 1222, FX = 430;
      S.D.live = [(c, lt) => { caustics(c, lt, 300, 1100, 1170, 120, .08); UC.cable(c, -40, CY - 4, 2600, CY + 2, lt, { flow: .5, n: 10 }); UC.bubbles(c, 300, 1180, lt, 5); }];
      S.D.figs = [{ x: FX, y: FL, s: 1.3, ...FROG, facing: 1, mood: 'smug', pose: 'squat', hold: HCUT(.5, () => .55), anim: (o, lt) => { o.workSpeed = .8; o.arms = () => ({ shR: 30, elR: -8 }); } }];
      S.D.front = [(c, lt) => UC.bubbles(c, FX + 50, FL - 330, lt, 6)];
      const card = (c, lt, t0, x, y, rot, title, fn) => { const a = K.seg(lt, t0, t0 + .45); if (a <= 0) return; const e = E.back(a); c.save(); c.translate(x + (1 - e) * 600, y); c.rotate(rot * e); c.globalAlpha = Math.min(1, a * 2);
        c.fillStyle = 'rgba(0,0,0,.4)'; rr(c, -180 + 10, -170 + 10, 360, 340, 18); c.fill(); c.fillStyle = '#0d1e2c'; c.strokeStyle = '#fff'; c.lineWidth = 5; rr(c, -180, -170, 360, 340, 18); c.fill(); c.stroke();
        c.save(); rr(c, -165, -155, 330, 250, 12); c.clip(); fn(c, lt); c.restore(); txt(c, title, 0, 130, 38, GOLD, 'center', 'Anton'); c.restore(); };
      S.D.over = [seaOver(.25, .3, 50, 4), (c, lt) => { c.fillStyle = 'rgba(10,30,60,.18)'; c.fillRect(0, 0, 1920, 1080); },
        (c, lt) => UC.snipHUD(c, 0, lt, { a: E.out(K.seg(lt, 0, .5)) }),
        (c, lt) => card(c, lt, tWh, 900, 470, -.05, 'A PING', (c, lt) => { c.fillStyle = '#062a1a'; c.fillRect(-165, -155, 330, 250); c.strokeStyle = 'rgba(80,255,140,.5)'; c.lineWidth = 2; for (const r of [40, 80, 120]) { c.beginPath(); c.arc(0, -30, r, 0, 7); c.stroke(); }
          const a = lt * 2.4; c.fillStyle = 'rgba(80,255,140,.25)'; c.beginPath(); c.moveTo(0, -30); c.arc(0, -30, 125, a, a + .6); c.fill(); const bl = .5 + .5 * Math.sin(lt * 6); c.fillStyle = `rgba(255,80,60,${bl})`; c.beginPath(); c.arc(50, -60, 9, 0, 7); c.fill(); }),
        (c, lt) => card(c, lt, tFa - .3, 1290, 450, .02, 'A SHIP', (c, lt) => { const g = c.createLinearGradient(0, -155, 0, 95); g.addColorStop(0, '#8ac4e6'); g.addColorStop(.55, '#d8ecf4'); g.addColorStop(.56, '#2a6a90'); g.addColorStop(1, '#123a56'); c.fillStyle = g; c.fillRect(-165, -155, 330, 250);
          UC.ship(c, 40 - K.seg(lt, tFa - .3, tFa + 4) * 70, -18, .32, lt, 'cable'); }),
        (c, lt) => card(c, lt, tIn - .3, 1680, 480, .06, 'STILL ONLINE', (c, lt) => { c.fillStyle = '#081420'; c.fillRect(-165, -155, 330, 250); UC.globe(c, 0, -30, 105, lt, { draw: 1, laps: 0 }); TW.glow(c, 0, -30, 160, '120,220,255', .3 + .15 * Math.sin(lt * 3)); }),
        (c, lt) => K.card(c, 'WHO FINDS YOU?', lt, { at: tWh, x: 1290, y: 150, px: 60, rot: -2, bg: GOLD }),
        (c, lt) => K.card(c, 'STRANGER THAN GOING OFFLINE', lt, { at: tSt, x: 760, y: 150, px: 36, rot: 1.5, until: tWh })];
      S.D.sfx = [[.2, 'pop', .3], [.3, 'tick', .3], [tSt, 'tension', .2], [tWh, 'chime', .3], [tWh + .05, 'whoosh', .3], [tFa - .3, 'whoosh', .3], [tIn - .3, 'whoosh', .3], [tIn + .2, 'chime', .2]]; } },

  // 0.04 TITLE: CUT THE INTERNET rises out of the sand; a glowing cable runs behind it; the bolt-cutters snap shut; counter sits at 0
  { plate: 'title', cam: { z: [1.0, 1.1], x: [1280, 1280], y: [720, 700] }, bed: [['drone', .08], ['ocean_loop', .08]], light: {},
    init: S => { const tHi = at(S, 'hidden'), tPl = at(S, 'plumbing'), tBr = at(S, 'break');
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(0,30,50,.35)'; c.fillRect(0, 0, 2560, 1440); const g = c.createLinearGradient(0, 1100, 0, 1440); g.addColorStop(0, 'rgba(200,170,110,0)'); g.addColorStop(.3, 'rgba(190,160,100,.85)'); g.addColorStop(1, 'rgba(120,96,60,1)'); c.fillStyle = g; c.fillRect(0, 1100, 2560, 340);
          TW.glow(c, 1280, 1160, 1100, '80,220,255', .14 + .06 * Math.sin(lt * 2)); UC.cable(c, -40, 1160, 2600, 1175, lt, { flow: 2, icons: true, n: 16, w: 30, cut: lt > tBr ? E.out(K.seg(lt, tBr, tBr + .5)) : 0 }); }];
      S.D.over = [seaOver(0, .45, 60, 5), (c, lt) => { const a = E.out(K.seg(lt, tHi - .4, tHi + .9)); if (a <= 0) return; c.save(); c.beginPath(); c.rect(0, 0, 1920, 770); c.clip(); c.translate(960, 460 + (1 - a) * 420);
          txt(c, 'CUT THE', 8, -82, 120, 'rgba(0,0,0,.5)', 'center', 'Anton'); txt(c, 'CUT THE', 0, -90, 120, '#fff', 'center', 'Anton'); txt(c, 'INTERNET', 10, 98, 190, 'rgba(0,0,0,.5)', 'center', 'Anton'); txt(c, 'INTERNET', 0, 88, 190, GOLD, 'center', 'Anton'); c.restore(); },
        (c, lt) => label(c, 'THE HIDDEN PLUMBING', 960, 780, lt, tPl, '#9ae8ff'),
        (c, lt) => { const a = E.out(K.seg(lt, tBr - .8, tBr - .2)); if (a <= 0) return; UC.cutters(c, 330 - (1 - a) * 700, 640, .45, lt < tBr ? .9 : .9 * (1 - K.seg(lt, tBr, tBr + .15)), .15); },
        (c, lt) => UC.snipHUD(c, 0, lt)];
      S.D.sfx = [[.2, 'swell', .2], [tHi - .4, 'riser', .3], [tHi + .5, 'hit', .4], [tPl, 'pop', .25], [tBr - .8, 'whoosh', .3], [tBr, 'scrape', .4], [tBr + .1, 'hit', .45]]; } },
];
