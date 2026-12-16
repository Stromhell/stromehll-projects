// BE Shorts face-card art (1080x1920, no text): cartoon MrBeast (Jimmy) big, face in the top half. Usage: node mk_art.js ID OUT.png
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const [id, out] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.error('[pageerror]', e.message));
  await p.goto('file://' + path.resolve(__dirname, '../production/acts/act0/act.html')); await p.waitForFunction(() => window.KIT_READY === true, null, { timeout: 120000 });
  const url = await p.evaluate(async ({ id, PL }) => {
    const cv = document.getElementById('c'); cv.width = 1080; cv.height = 1920; const c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0);
    const plate = { 1: 'boardroom', 2: 'kitchen_night', 3: 'courtroom' }[id]; const im = new Image(); im.src = PL + '/' + plate + '.jpg'; await im.decode();
    const sw = im.height * 1080 / 1920; c.filter = 'blur(4px) brightness(.55) saturate(1.2)'; c.drawImage(im, (im.width - sw) / 2, 0, sw, im.height, 0, 0, 1080, 1920); c.filter = 'none';
    const glow = { 1: '255,90,60', 2: '120,255,140', 3: '255,200,80' }[id];
    let g = c.createRadialGradient(540, 640, 60, 540, 640, 900); g.addColorStop(0, `rgba(${glow},.28)`); g.addColorStop(1, 'rgba(0,0,0,.55)'); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920);
    const S = 4.4, X = 470, Y = 1930;
    if (id == 1) {
      c.save(); ANIM.figure(c, { x: X, y: Y, s: S, ...BE.JIMMY(), pose: 'stand', facing: 1, mood: 'angry', arms: () => ({ shR: 150, elR: -30, shL: 10, elL: -20 }) }, 1.2, 0, { start: 0, end: 5 }); c.restore();
      c.save(); BE.hanger(c, 600, 330, 3.2, -.3); c.restore();
      c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 9; c.lineCap = 'round'; for (const [a, r] of [[-.25, 300], [0, 330], [.25, 300]]) { c.beginPath(); c.arc(560, 520, r, -1.2 + a, -1.02 + a); c.stroke(); }
    } else if (id == 2) {
      c.save(); ANIM.figure(c, { x: X, y: Y, s: S, ...BE.JIMMY(), pose: 'shrug', facing: 1, mood: 'shocked' }, 1.2, 0, { start: 0, end: 5 }); c.restore();
      c.save(); BE.burger(c, 830, 800, 5.2, 1); c.restore();
      c.save(); c.fillStyle = 'rgba(120,255,120,.55)'; for (const [x, y, r] of [[720, 600, 18], [900, 560, 14], [990, 650, 22], [650, 560, 12]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } c.restore();
    } else {
      c.save(); ANIM.figure(c, { x: X, y: Y, s: S, ...BE.JIMMY('court'), pose: 'shrug', facing: 1, mood: 'worried' }, 1.2, 0, { start: 0, end: 5 }); c.restore();
      c.save(); BE.witnessBox(c, X + 40, 1400, 3.3); c.restore();
    }
    return cv.toDataURL('image/png');
  }, { id: +id, PL: 'file://' + path.resolve(__dirname, '../production/plates') });
  fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64')); await b.close(); console.log('wrote', out); })();
