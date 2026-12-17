// LJ thumbnail: Logan (smug, left) holds a huge till receipt that trails down to sad George (right). Static frame (snap t=1). V = variant.
const V = 2;
K.load('podcast', PL + 'podcast.jpg');
const GOLD = '#ffd21a', INKT = '#1a1410';
const big = (c, s, x, y, px, col, al = 'left') => { c.save(); c.font = `${px}px Anton`; c.textAlign = al; c.textBaseline = 'middle'; c.lineJoin = 'round';
  c.fillStyle = 'rgba(0,0,0,.8)'; c.fillText(s, x + 10, y + 12); c.strokeStyle = '#000'; c.lineWidth = px * .18; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); c.restore(); };
const tag = (c, s, x, y, px, bg, fg, rot) => { c.save(); c.font = `${px}px Anton`; const w = c.measureText(s).width + px * .9, h = px * 1.45; c.translate(x, y); c.rotate(rot); c.fillStyle = '#000'; TW.rr(c, -w / 2 + 7, -h / 2 + 7, w, h, 10); c.fill(); c.fillStyle = bg; TW.rr(c, -w / 2, -h / 2, w, h, 10); c.fill(); c.strokeStyle = '#000'; c.lineWidth = 6; c.stroke(); TW.txt(c, s, 0, -px * .03, px, fg, 'center', 'Anton'); c.restore(); };
// receipt strip along a cubic bezier, world coords; rows = text printed along it
const strip = (c, P, W, rows) => {
  const pt = u => { const m = 1 - u; return [0, 1].map(k => m * m * m * P[0][k] + 3 * m * m * u * P[1][k] + 3 * m * u * u * P[2][k] + u * u * u * P[3][k]); };
  const N = 80, pts = []; for (let i = 0; i <= N; i++) pts.push(pt(i / N));
  const nrm = i => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [-dy / l, dx / l]; };
  c.save(); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 40; c.shadowOffsetY = 18;
  c.beginPath(); pts.forEach((p, i) => { const n = nrm(i), w = W * (1 - .1 * Math.sin(i * .35)); c[i ? 'lineTo' : 'moveTo'](p[0] + n[0] * w / 2, p[1] + n[1] * w / 2); });
  for (let i = N; i >= 0; i--) { const p = pts[i], n = nrm(i), w = W * (1 - .1 * Math.sin(i * .35)); c.lineTo(p[0] - n[0] * w / 2, p[1] - n[1] * w / 2); } c.closePath();
  c.fillStyle = '#fbf8ef'; c.fill(); c.shadowColor = 'transparent'; c.strokeStyle = INKT; c.lineWidth = 7; c.stroke(); c.restore();
  // twist shading bands
  for (let i = 0; i < N; i += 2) { const s = Math.sin(i * .35); if (s > .2) { const p = pts[i], q = pts[i + 2], n = nrm(i); c.save(); c.globalAlpha = .1 * s; c.strokeStyle = '#6a5a40'; c.lineWidth = 26; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); c.restore(); } }
  rows.forEach(r => { const i = Math.round(r.u * N), p = pts[i], q = pts[Math.min(N, i + 1)], a = Math.atan2(q[1] - p[1], q[0] - p[0]);
    c.save(); c.translate(p[0], p[1]); c.rotate(a + (r.rot ?? -Math.PI / 2)); if (Math.cos(a + (r.rot ?? 0)) < 0) c.rotate(Math.PI);
    if (r.hi) { c.fillStyle = GOLD; c.font = `${r.px}px Anton`; const w = c.measureText(r.t).width; c.fillRect(-w / 2 - 14, -r.px * .62, w + 28, r.px * 1.24); }
    TW.txt(c, r.t, 0, 0, r.px, r.col || INKT, 'center', r.fam || 'Anton'); c.restore(); });
};
window.SHOTS = [{ plate: 'podcast', sub: 'off', cam: { z: [1, 1], x: [1280, 1280], y: [720, 720] }, bed: [], light: {},
  init: S => {
    const LOG = LJ.LOGAN(), GEO = LJ.GEORGE();
    S.D.figs = [
      { x: 2060, y: 2150, s: 5.0, ...GEO, facing: -1, mood: 'sad', pose: 'stand', arms: () => ({ shR: 55, elR: -30 }) },
      { x: 560, y: 2300, s: 5.4, ...LOG, facing: 1, mood: 'happy', pose: 'stand', arms: () => ({ shR: 135, elR: -25 }) },
    ];
    S.D.live = [(c) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.filter = 'blur(14px) brightness(.45) saturate(1.5)'; c.drawImage(c.canvas, 0, 0); c.restore();
      c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = 'rgba(20,0,40,.25)'; c.fillRect(0, 0, c.canvas.width, c.canvas.height); c.restore();
      TW.glow(c, 600, 1000, 900, '90,170,255', .8); TW.glow(c, 2080, 1050, 850, '255,90,60', .7); }];
    S.D.front = [(c) => {
      LJ.cross(c, 2040, 1190, 5.0);
      const rows = V === 1 ? [{ u: .12, t: 'THE BILL', px: 100, rot: 0 }, { u: .5, t: '$$$$$$', px: 96, rot: 0, fam: 'Oswald' }, { u: .8, t: 'TOTAL', px: 88, col: '#c8262e', rot: 0 }]
        : [{ u: .1, t: 'THE BILL', px: 90, rot: 0 }, { u: .42, t: '$5,000/MONTH', px: 84, hi: 1, rot: 0 }, { u: .82, t: 'PAID', px: 88, col: '#c8262e', rot: 0 }];
      strip(c, [[945, 665], [1750, 420], [1150, 1500], [1545, 1300]], 175, rows);
    }];
    S.D.over = [(c) => {
      if (V === 1) { big(c, 'HE', 50, 185, 260, '#fff'); big(c, 'PAID', 380, 185, 260, GOLD); }
      else { big(c, 'HE WAS', 50, 175, 220, '#fff'); big(c, 'RIGHT', 720, 175, 220, GOLD); }
      tag(c, 'GEORGE JANKO', 1560, 1010, 54, GOLD, '#111', -.03);
    }];
  } }];
