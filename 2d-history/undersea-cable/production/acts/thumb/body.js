// UC thumbnail: v1 = CUT THE INTERNET (frogman squatting with red bolt-cutters over a glowing seabed cable, cut spraying light). Static frame for snap (t=1). Also v1b = WHAT IF I CUT IT? (t=3).
K.load('underwater', PL + 'underwater.jpg');
const GOLD = '#f2c21a', RD = '#e8282e', INK2 = '#000';
const unscale = cc => { const m = cc.getTransform(); cc.setTransform(Math.hypot(m.a, m.b), 0, 0, Math.hypot(m.c, m.d), m.e, m.f); };
const HCUT = (s, open) => ({ near: (cc) => { cc.save(); unscale(cc); UC.cutters(cc, 175 * s, 0, s, open, -.25); cc.restore(); } });
const big = (c, s, x, y, px, col, al = 'center') => { c.save(); c.font = `${px}px Anton`; c.textAlign = al; c.textBaseline = 'middle'; c.lineJoin = 'round';
  c.fillStyle = 'rgba(0,0,0,.75)'; c.fillText(s, x + 12, y + 14); c.strokeStyle = '#000'; c.lineWidth = px * .16; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); c.restore(); };
const tag = (c, s, x, y, px, bg, fg, rot) => { c.save(); c.font = `${px}px Anton`; const w = c.measureText(s).width + px * .9, h = px * 1.45; c.translate(x, y); c.rotate(rot); c.fillStyle = '#000'; TW.rr(c, -w / 2 + 8, -h / 2 + 8, w, h, 12); c.fill(); c.fillStyle = bg; TW.rr(c, -w / 2, -h / 2, w, h, 12); c.fill(); c.strokeStyle = '#000'; c.lineWidth = 6; c.stroke(); TW.txt(c, s, 0, -px * .05, px, fg, 'center', 'Anton'); c.restore(); };
const FROG = UC.FROGMAN('dive');
const shot = (l1, l2) => ({ plate: 'underwater', sub: 'off', cam: { z: [1.9, 1.9], x: [1250, 1250], y: [1000, 1000] }, bed: [], light: {},
  init: S => { const FL = 1250, CY = 1218;
    S.D.live = [(c, lt) => { UC.cable(c, -240, CY, 2600, CY + 4, 1.2, { flow: .6, n: 14, icons: true, w: 34, cut: .5 }); TW.glow(c, 1180, CY, 320, '120,220,255', .6); UC.bubbles(c, 700, 950, 1.4, 8); }];
    S.D.front = [(c) => { UC.cutters(c, 1125, 1150, .6, .85, .78); }];
    S.D.figs = [{ x: 760, y: FL, s: 1.75, ...FROG, facing: 1, mood: 'smug', pose: 'squat', anim: (o) => { o.arms = () => ({ shR: 55, elR: -20, shL: 45, elL: -15 }); o.lean = 8; } }];
    S.D.over = [(c) => { UC.godrays(c, 1.3, .35); c.fillStyle = 'rgba(5,20,45,.25)'; c.fillRect(0, 0, 1920, 1080);
      big(c, l1, 1470, 150, 150, '#fff'); big(c, l2, 1470, 330, 190, GOLD);
      tag(c, '99% OF THE INTERNET', 1490, 500, 56, RD, '#fff', -.04); }];
  } });
window.SHOTS = [shot('CUT THE', 'INTERNET'), shot('WHAT IF I', 'CUT IT?')];
