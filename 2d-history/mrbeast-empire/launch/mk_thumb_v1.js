// BE long-video thumbnail (in-house; ElevenLabs connector expired). Usage: node mk_thumb_v1.js OUT.jpg
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const [out] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.error('[pageerror]', e.message));
  await p.goto('file://' + path.resolve(__dirname, '../production/acts/act0/act.html')); await p.waitForFunction(() => window.KIT_READY === true, null, { timeout: 120000 });
  const logo = 'data:image/png;base64,' + fs.readFileSync(path.resolve(__dirname, '../../shared/brand/stormi-watermark.png')).toString('base64');
  const url = await p.evaluate(async ({ logo }) => {
    const cv = document.getElementById('c'); cv.width = 1920; cv.height = 1080; const c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0);
    const im = KIT.imgs['courtroom']; c.filter = 'blur(3px) brightness(.5) saturate(1.2)'; c.drawImage(im, 200, 80, 2160, 1215, 0, 0, 1920, 1080); c.filter = 'none';
    let g = c.createRadialGradient(620, 560, 60, 620, 560, 950); g.addColorStop(0, 'rgba(255,200,80,.22)'); g.addColorStop(1, 'rgba(0,0,0,.6)'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
    // Jimmy, shocked, behind the witness box, holding up a raw burger
    c.save(); ANIM.figure(c, { x: 600, y: 1500, s: 3.3, ...BE.JIMMY('court'), pose: 'shrug', facing: 1, mood: 'shocked' }, 1.2, 0, { start: 0, end: 5 }); c.restore();
    c.save(); BE.witnessBox(c, 600, 1180, 2.9); c.restore();
    c.save(); BE.burger(c, 1060, 760, 6.2, 1); c.restore();
    // gavel mid-swing, top right of the burger
    c.save(); c.translate(1500, 330); c.rotate(-.55); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30;
    c.fillStyle = '#6b3d1e'; c.strokeStyle = '#1a0e06'; c.lineWidth = 8; c.beginPath(); c.roundRect(-18, 0, 36, 360, 14); c.fill(); c.stroke();
    c.fillStyle = '#8a5028'; c.beginPath(); c.roundRect(-150, -80, 300, 120, 26); c.fill(); c.stroke(); c.fillStyle = '#c9a04a'; c.fillRect(-150, -48, 22, 56); c.fillRect(128, -48, 22, 56); c.restore();
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 10; c.lineCap = 'round'; for (const [a, r] of [[-.2, 330], [.05, 360], [.3, 330]]) { c.beginPath(); c.arc(1500, 640, r, -1.9 + a, -1.75 + a); c.stroke(); }
    // headline
    c.lineJoin = 'round'; c.textBaseline = 'alphabetic'; c.textAlign = 'left';
    c.font = '300px Anton'; c.lineWidth = 30; c.strokeStyle = '#0a0a0e'; c.strokeText('$270M', 1150, 1030); c.fillStyle = '#ffd84a'; c.fillText('$270M', 1150, 1030);
    c.font = '110px Anton'; c.lineWidth = 18; c.strokeText('BURGER TRIAL', 1180, 700); c.fillStyle = '#fff'; c.fillText('BURGER TRIAL', 1180, 700);
    // subject name highlighted, top-left
    c.save(); c.font = '120px Anton'; const nm = 'MRBEAST'; const w2 = c.measureText(nm).width + 60; c.fillStyle = '#ffd84a'; c.translate(60, 60); c.rotate(-.03); c.beginPath(); c.roundRect(0, 0, w2, 150, 14); c.fill(); c.lineWidth = 7; c.strokeStyle = '#0a0a0e'; c.stroke(); c.fillStyle = '#0a0a0e'; c.textBaseline = 'middle'; c.fillText(nm, 30, 82); c.restore();
    const L = new Image(); L.src = logo; await L.decode(); const lw = 150, lh = lw * L.height / L.width; c.globalAlpha = .95; c.drawImage(L, 1920 - lw - 36, 30, lw, lh); c.globalAlpha = 1;
    return cv.toDataURL('image/jpeg', .92);
  }, { logo });
  fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64')); await b.close(); console.log('wrote', out); })();
