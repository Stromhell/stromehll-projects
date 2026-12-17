// HB long-video thumbnail (in-house, ElevenLabs credits empty). Usage: node mk_thumb_v1.js OUT.jpg [a|b]
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const [out, variant = 'a'] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.error('[pageerror]', e.message));
  await p.goto('file://' + path.resolve(__dirname, '../production/acts/act6/act.html')); await p.waitForFunction(() => window.KIT_READY === true, null, { timeout: 120000 });
  const logo = 'data:image/png;base64,' + fs.readFileSync(path.resolve(__dirname, '../../shared/brand/stormi-watermark.png')).toString('base64');
  const url = await p.evaluate(async ({ variant, logo, CX, CY }) => {
    const cv = document.getElementById('c'), c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0);
    // sunset sky + sea
    let g = c.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#1d1a3a'); g.addColorStop(.38, '#c8502e'); g.addColorStop(.6, '#f2a640'); g.addColorStop(.62, '#2a4a6a'); g.addColorStop(1, '#10223a'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
    const sg = c.createRadialGradient(1500, 640, 10, 1500, 640, 520); sg.addColorStop(0, 'rgba(255,230,150,.9)'); sg.addColorStop(1, 'rgba(255,160,60,0)'); c.fillStyle = sg; c.fillRect(900, 200, 1020, 880);
    // rock right with flag
    c.save(); HB.rock(c, 1380, 720, 1.05, { era: 1704, flag: 1, t: 2 }); c.restore();
    c.save(); HB.ship(c, 1180, 860, .38, 1.2, { flag: 'en', facing: 1, fire: .6 }); c.restore();
    // dark vignette left for the king
    g = c.createLinearGradient(0, 0, 900, 0); g.addColorStop(0, 'rgba(0,0,0,.75)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 900, 1080);
    // Charles big, shocked
    c.save(); ANIM.figure(c, { x: 470, y: 1560, s: 3.7, ...HB.CHARLES('adult'), pose: 'shrug', facing: 1, mood: 'shocked' }, 1.2, 0, { start: 0, end: 5 }); c.restore();
    // crown slipping
    c.save(); HB.crown(c, CX, CY, 1.9, -.35); c.restore();
    // meter (red)
    if (variant !== 'd') { c.save(); HB.meter(c, 1530, 300, .9, .254, { lt: 9 }); c.restore(); }
    // text
    const T = (s, x, y, px, col, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.font = `${px}px Anton`; c.textAlign = 'center'; c.lineJoin = 'round'; c.lineWidth = px * .16; c.strokeStyle = '#000'; c.strokeText(s, 0, 0); c.fillStyle = col; c.fillText(s, 0, 0); c.restore(); };
    if (variant === 'a') { T('BROTHER + SISTER', 1190, 560, 118, '#ffffff', -.03); T('GIBRALTAR', 1420, 1010, 130, '#ffe14a', -.02); }
    else if (variant === 'd') { T('200 YEARS OF COUSINS', 1290, 330, 112, '#ffffff', -.03); T('= GIBRALTAR', 1390, 1010, 160, '#ffe14a', -.02); }
    else if (variant === 'c') { T('INBRED KING', 1240, 700, 170, '#ffffff', -.03); }
    else { T('INBRED KING', 1190, 560, 140, '#ffffff', -.03); T('GIBRALTAR', 1420, 1010, 130, '#ffe14a', -.02); }
    const im = new Image(); im.src = logo; await new Promise(r => im.onload = r); c.globalAlpha = .9; c.drawImage(im, 1920 - 190, 24, 160, 160 * im.height / im.width); c.globalAlpha = 1;
    return cv.toDataURL('image/jpeg', .92);
  }, { variant, logo, CX: Number(process.env.CX||450), CY: Number(process.env.CY||395) });
  fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64')); await b.close(); })();
