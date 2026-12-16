// BE Shorts face-card art (1080x1920, no text): cartoon MrBeast (Jimmy) big, face in the top half. Usage: node mk_art.js ID OUT.png
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const [id, out] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.error('[pageerror]', e.message));
  await p.goto('file://' + path.resolve(__dirname, '../production/acts/act0/act.html')); await p.waitForFunction(() => window.KIT_READY === true, null, { timeout: 120000 });
  const url = await p.evaluate(async ({ id, PL }) => {
    const cv = document.getElementById('c'); cv.width = 1080; cv.height = 1920; const c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0);
    const plate = { 1: 'sec_room', 2: 'stadium', 3: 'warehouse' }[id]; const im = new Image(); im.src = PL + '/' + plate + '.jpg'; await im.decode();
    const sw = im.height * 1080 / 1920; c.filter = 'blur(4px) brightness(.55) saturate(1.2)'; c.drawImage(im, (im.width - sw) / 2, 0, sw, im.height, 0, 0, 1080, 1920); c.filter = 'none';
    const glow = { 1: '230,240,255', 2: '255,200,80', 3: '255,90,60' }[id];
    let g = c.createRadialGradient(540, 640, 60, 540, 640, 900); g.addColorStop(0, `rgba(${glow},.28)`); g.addColorStop(1, 'rgba(0,0,0,.55)'); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920);
    const S = 4.4, X = 470, Y = 1930;
    if (id == 1) {
      c.save(); MB.lightPanels(c, 540, 40, 900, 4, 1, { drop: 700 }); c.restore();
      c.save(); ANIM.figure(c, { x: X, y: Y, s: S, ...MB.JAKE(), pose: 'stand', facing: 1, mood: 'worried', arms: () => ({ shR: 150, elR: -120, shL: 10, elL: -20 }) }, 1.2, 0, { start: 0, end: 5 }); c.restore();
    } else if (id == 2) {
      c.save(); ANIM.figure(c, { x: X, y: Y, s: S, ...MB.JIMMY(), pose: 'shrug', facing: 1, mood: 'shocked' }, 1.2, 0, { start: 0, end: 5 }); c.restore();
      c.save(); c.translate(540, 230); c.scale(2.6, 2.6); c.translate(-1715, -88); MB.counter(c, 0, 8450, { sub: 'PEOPLE INSIDE TODAY: 4.7' }); c.restore();
    } else {
      c.save(); MB.door(c, 770, 1500, 2.2, { t: 1, tag: '$5,000,000' }); c.restore();
      c.save(); ANIM.figure(c, { x: X, y: Y, s: S, ...MB.CONTESTANT(1, 256), pose: 'stand', facing: 1, mood: 'worried' }, 1.2, 0, { start: 0, end: 5 }); c.restore();
    }
    return cv.toDataURL('image/png');
  }, { id: +id, PL: 'file://' + path.resolve(__dirname, '../production/plates') });
  fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64')); await b.close(); console.log('wrote', out); })();
