// LT thumbnail: shot 0 = v1 TRUST ME BRO. Static frame for snap (t=1). World 2560x1440, over = screen 1920x1080.
K.load('hangar', PL + 'hangar.jpg');
const GOLD = '#f2c21a', RD = '#e8282e';
const big = (c, s, x, y, px, col, al = 'center') => { c.save(); c.font = `${px}px Anton`; c.textAlign = al; c.textBaseline = 'middle'; c.lineJoin = 'round';
  c.fillStyle = 'rgba(0,0,0,.75)'; c.fillText(s, x + 12, y + 14); c.strokeStyle = '#000'; c.lineWidth = px * .16; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); c.restore(); };
const tag = (c, s, x, y, px, bg, fg, rot) => { c.save(); c.font = `${px}px Anton`; const w = c.measureText(s).width + px * .9, h = px * 1.45; c.translate(x, y); c.rotate(rot); c.fillStyle = '#000'; TW.rr(c, -w / 2 + 8, -h / 2 + 8, w, h, 12); c.fill(); c.fillStyle = bg; TW.rr(c, -w / 2, -h / 2, w, h, 12); c.fill(); c.strokeStyle = '#000'; c.lineWidth = 6; c.stroke(); TW.txt(c, s, 0, -px * .05, px, fg, 'center', 'Anton'); c.restore(); };
// cracks across the meter glass (meter-local coords, s 1 ~260x200, centre 0,0)
const cracks = (c, x, y, s, rot) => { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(rot); c.lineJoin = 'miter'; c.lineCap = 'round';
  const P = [[[-8, 10], [-40, -20], [-58, -30], [-90, -70]], [[-8, 10], [20, -30], [30, -45], [60, -95]], [[-8, 10], [40, 18], [72, 6], [118, 30]], [[-8, 10], [-30, 40], [-70, 52], [-120, 40]], [[-40, -20], [-30, -60], [-20, -92]], [[40, 18], [60, 55], [70, 90]], [[20, -30], [55, -20], [100, -60]]];
  for (const [w, col] of [[6, 'rgba(0,0,0,.6)'], [2.5, 'rgba(255,255,255,.95)']]) { c.strokeStyle = col; c.lineWidth = w; for (const p of P) { c.beginPath(); c.moveTo(...p[0]); for (const q of p.slice(1)) c.lineTo(...q); c.stroke(); } }
  c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(-8, 10, 6, 0, 7); c.fill(); c.restore(); };
window.SHOTS = [{ plate: 'hangar', sub: 'off', cam: { z: [1, 1], x: [1280, 1280], y: [720, 720] }, bed: [], light: {},
  init: S => { S.D.figs = [{ x: 620, y: 2380, s: 6.6, ...LT.LINUS(), facing: 1, mood: 'happy', eyesClosed: 0, pose: 'present' }];
    S.D.live = [(c) => { c.save(); c.fillStyle = 'rgba(8,8,20,.55)'; c.fillRect(0, 0, 2560, 1440); c.restore(); TW.glow(c, 1500, 700, 1200, '255,236,190', .3);
      LT.jet(c, 1560, 1130, 1.35, 0, 0); TW.glow(c, 600, 1500, 700, '255,200,90', .25); }];
    S.D.over = [(c) => { // screen space 1920x1080
      c.save(); const g = c.createLinearGradient(1100, 0, 1920, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.45)'); c.fillStyle = g; c.fillRect(1100, 0, 820, 1080); c.restore();
      TW.glow(c, 1580, 840, 600, '255,30,20', .75);
      LT.meter(c, 1580, 830, 2.05, 0, 0, 1); cracks(c, 1580, 830, 2.05, 0);
      big(c, 'TRUST ME', 1440, 150, 170, '#fff'); big(c, 'BRO', 1440, 345, 230, RD);
      tag(c, 'LINUS TECH TIPS', 1450, 545, 62, GOLD, '#111', -.04); }];
  } }];
