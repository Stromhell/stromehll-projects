// SC Shorts face-card art (1080x1920, no text): stylised Kai / Speed / Ray big, faces in the top half (text goes below y ~1080).
// Usage: node mk_art.js ID OUT.png   (adapted from mrbeast-files/reels/mk_art.js; loads the SC act0 page for the kits)
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const [id, out] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.error('[pageerror]', e.message));
  await p.goto('file://' + path.resolve(__dirname, '../production/acts/act0/act.html')); await p.waitForFunction(() => window.KIT_READY === true, null, { timeout: 120000 });
  const url = await p.evaluate(async ({ id, PL }) => {
    const cv = document.getElementById('c'); cv.width = 1080; cv.height = 1920; const c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0);
    const plate = { 1: 'living_room', 2: 'creator_room', 3: 'suburb' }[id]; const im = new Image(); im.src = PL + '/' + plate + '.jpg'; await im.decode();
    const sw = im.height * 1080 / 1920; c.filter = 'blur(5px) brightness(.85) saturate(1.25)'; c.drawImage(im, (im.width - sw) / 2, 0, sw, im.height, 0, 0, 1080, 1920); c.filter = 'none';
    const glow = { 1: '255,210,90', 2: '120,200,255', 3: '255,190,120' }[id];
    let g = c.createRadialGradient(540, 620, 60, 540, 620, 950); g.addColorStop(0, `rgba(${glow},.38)`); g.addColorStop(1, 'rgba(0,0,0,.35)'); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920);
    const F = (o) => { c.save(); ANIM.figure(c, Object.assign({ facing: 1 }, o), 1.2, 0, { start: 0, end: 5 }); c.restore(); };
    if (id == 1) {
      c.save(); MB.cash(c, 150, 1930, 4.2, 16); MB.cash(c, 960, 1930, 4.2, 16); c.restore();
      F({ x: 600, y: 1960, s: 4.4, ...SC.KAI(), pose: 'think', mood: 'worried' });
      c.save(); c.translate(36, 110); c.scale(1.12, 1.12); SC.meter(c, 2, 3700000, { x: 380, y: 0 }); c.restore();
    } else if (id == 2) {
      c.save(); SC.streamUI(c, 40, 300, 1000, 760, { t: 6, viewers: 1200000, title: 'FULL STREAM', alpha: .95 }); c.restore();
      F({ x: 470, y: 1960, s: 4.4, ...SC.SPEED(), pose: 'cheer', mood: 'happy', talk: true });
    } else {
      F({ x: 285, y: 1940, s: 3.9, ...SC.KAI(), pose: 'present', mood: 'happy', facing: 1 });
      F({ x: 805, y: 1940, s: 3.9, ...SC.RAY(), pose: 'wave', mood: 'happy', facing: -1 });
      c.save(); SC.houseKey(c, 540, 110, 2.0, .4); c.restore();
    }
    return cv.toDataURL('image/png');
  }, { id: +id, PL: 'file://' + path.resolve(__dirname, '../production/plates') });
  fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64')); await b.close(); console.log('wrote', out); })();
