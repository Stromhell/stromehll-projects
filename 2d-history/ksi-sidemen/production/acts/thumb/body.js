// KS thumbnail v1: KSI front-left, six Sidemen silhouettes walking away into stadium light, VERSION stamps, text TWO STORIES. Static frame (snap t=1).
K.load('stadium', PL + 'stadium.jpg');
const GOLD = '#f2c21a', RD = '#e8282e';
const big = (c, s, x, y, px, col, al = 'center') => { c.save(); c.font = `${px}px Anton`; c.textAlign = al; c.textBaseline = 'middle'; c.lineJoin = 'round';
  c.fillStyle = 'rgba(0,0,0,.75)'; c.fillText(s, x + 12, y + 14); c.strokeStyle = '#000'; c.lineWidth = px * .16; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); c.restore(); };
const tag = (c, s, x, y, px, bg, fg, rot) => { c.save(); c.font = `${px}px Anton`; const w = c.measureText(s).width + px * .9, h = px * 1.45; c.translate(x, y); c.rotate(rot); c.fillStyle = '#000'; TW.rr(c, -w / 2 + 8, -h / 2 + 8, w, h, 12); c.fill(); c.fillStyle = bg; TW.rr(c, -w / 2, -h / 2, w, h, 12); c.fill(); c.strokeStyle = '#000'; c.lineWidth = 6; c.stroke(); TW.txt(c, s, 0, -px * .05, px, fg, 'center', 'Anton'); c.restore(); };
window.SHOTS = [{ plate: 'stadium', sub: 'off', cam: { z: [1, 1], x: [1280, 1280], y: [720, 720] }, bed: [], light: {},
  init: S => {
    const walkers = [0, 1, 2, 3, 4, 5].map(k => ({ x: 1560 + k * 140, y: 1170, s: 1.15, ...KS.SIDEMAN(k), facing: 1, pose: 'walk', t: k * .3, mood: 'neutral', _sil: 1 }));
    S.D.figs = [...walkers, { x: 560, y: 2350, s: 6.2, ...KS.KSI(), facing: 1, mood: 'sad', pose: 'stand' }];
    S.D.live = [(c) => { c.save(); c.fillStyle = 'rgba(8,8,24,.45)'; c.fillRect(0, 0, 2560, 1440); c.restore(); TW.glow(c, 1900, 760, 900, '255,236,190', .55); }];
    S.D.over = [(c) => {
      c.save(); const g = c.createLinearGradient(1000, 0, 1920, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.5)'); c.fillStyle = g; c.fillRect(1000, 0, 920, 1080); c.restore();
      big(c, 'TWO', 1480, 170, 200, '#fff'); big(c, 'STORIES', 1480, 380, 210, RD);
      tag(c, 'KSI vs SIDEMEN', 1480, 580, 70, GOLD, '#111', -.04);
      }];
  } }];
