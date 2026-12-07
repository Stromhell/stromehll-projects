// GZ thumbnail: sad boy (left) holding a QR leaflet; big Gaza map (right), greyed/cracked except a thin lit coastal strip of tent lights. Static frame (snap t=1).
// V = variant via URL hash (#1 = A 'OPTION C' / #2 = B before/after 'GAZA, REDRAWN').
const V = +(location.hash.slice(1) || 1);
K.load('beach_night', PL + 'beach_night.jpg');
const GOLD = '#ffe11f';
const big = (c, s, x, y, px, col, al = 'left') => { c.save(); c.font = `${px}px Anton`; c.textAlign = al; c.textBaseline = 'middle'; c.lineJoin = 'round';
  c.fillStyle = 'rgba(0,0,0,.8)'; c.fillText(s, x + 10, y + 12); c.strokeStyle = '#000'; c.lineWidth = px * .18; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); c.restore(); };
// words: [[text, colour], ...] laid left-to-right
const line = (c, words, x, y, px) => { c.save(); c.font = `${px}px Anton`; let cx = x; for (const [w, col] of words) { big(c, w, cx, y, px, col); cx += c.measureText(w + ' ').width; } c.restore(); };
// map drawn on an offscreen world-size canvas so cracks/lights clip to the land; full = untouched (before)
const map = (c, x, y, w, full) => {
  const off = document.createElement('canvas'); off.width = 2560; off.height = 1440; const o = off.getContext('2d');
  const m = GZ.gaza(o, x, y, w, { sea: false, labels: false, cities: false, wadi: false, glow: 0, zones: full ? [] : ['all_but_coast'] }); const H = m.h;
  const land = o.getImageData(0, 0, 2560, 1440).data, coastX = (py) => { py = Math.round(py); for (let px = Math.round(x - 10); px < x + w; px++) if (land[(py * 2560 + px) * 4 + 3] > 200) return px; return null; };
  if (!full) {
    o.save(); o.globalCompositeOperation = 'source-atop'; o.fillStyle = 'rgba(20,20,26,.45)'; o.fillRect(0, 0, 2560, 1440);
    o.strokeStyle = 'rgba(8,8,10,.95)'; o.lineWidth = w * .016; o.lineJoin = 'round'; let sd = 3; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    for (let k = 0; k < 11; k++) { let px = x + w * (.3 + .6 * r()), py = y + H * (.04 + .088 * k); o.beginPath(); o.moveTo(px, py); for (let j = 0; j < 6; j++) { px += w * (r() * .4 - .2); py += H * .02 * (.5 + r()); o.lineTo(px, py); } o.stroke(); }
    o.restore();
  }
  c.save(); if (!full) { c.shadowColor = 'rgba(0,0,0,.8)'; c.shadowBlur = 40; } else { c.shadowColor = 'rgba(255,220,150,.6)'; c.shadowBlur = 50; } c.drawImage(off, 0, 0); c.restore();
  if (!full) for (let k = 0; k < 26; k++) { const py = y + H * (.1 + k * .033), cx = coastX(py); if (cx == null) continue; const px = cx + w * (.05 + .03 * Math.sin(k * 2.3));
    TW.glow(c, px, py, w * .14, '255,180,80', .5); c.fillStyle = '#fff0c0'; const t = w * .028; c.beginPath(); c.moveTo(px - t, py + t * .7); c.lineTo(px, py - t); c.lineTo(px + t, py + t * .7); c.closePath(); c.fill(); }
  return m;
};
window.SHOTS = [{ plate: 'beach_night', sub: 'off', cam: { z: [1, 1], x: [1280, 1280], y: [720, 720] }, bed: [], light: {},
  init: S => {
    S.D.figs = [{ x: V === 1 ? 1330 : 700, y: V === 1 ? 2620 : 2840, s: V === 1 ? 10.5 : 10, ...GZ.BOY(), facing: 1, mood: 'sad', pose: 'stand', arms: () => ({ shR: 150, elR: -60 }) }];
    S.D.live = [(c) => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.filter = 'blur(10px) brightness(.4) saturate(1.2)'; c.drawImage(c.canvas, 0, 0); c.restore();
      c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = 'rgba(10,15,40,.35)'; c.fillRect(0, 0, c.canvas.width, c.canvas.height); c.restore();
      TW.glow(c, 640, 700, 800, '255,170,90', .45);
      if (V === 1) map(c, 1960, -20, 470, false);
      else { map(c, 1500, 200, 380, true); map(c, 2060, 200, 380, false); TW.glow(c, 2040, 820, 200, '255,255,255', .0); }
    }];
    S.D.front = [(c) => { if (V === 1) GZ.leaflet(c, 1690, 1180, 4, .1, 'qr'); else GZ.leaflet(c, 1180, 1250, 3.4, .1, 'qr'); }];
    S.D.over = [(c) => {
      if (V === 1) { c.save(); const g = c.createLinearGradient(0, 640, 0, 1080); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.55, 'rgba(0,0,0,.85)'); c.fillStyle = g; c.fillRect(0, 640, 1920, 440); c.restore(); big(c, 'OPTION C', 40, 840, 190, '#fff'); line(c, [['WHAT HAPPENED TO', '#fff'], ['GAZA', GOLD]], 44, 1000, 74); }
      else { big(c, '2023', 1195, 110, 96, '#fff', 'center'); big(c, 'TODAY', 1615, 110, 96, GOLD, 'center'); big(c, '→', 1450, 560, 120, '#fff', 'center'); big(c, 'GAZA,', 40, 130, 190, GOLD); big(c, 'REDRAWN', 40, 320, 190, '#fff'); }
    }];
  } }];
