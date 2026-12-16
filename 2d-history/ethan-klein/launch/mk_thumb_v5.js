// EK long-video thumbnail (in-house). Usage: node mk_thumb.js OUT.jpg [variant]
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const [out, variant = 'a'] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.error('[pageerror]', e.message));
  await p.goto('file://' + path.resolve(__dirname, '../production/acts/act0/act.html')); await p.waitForFunction(() => window.KIT_READY === true, null, { timeout: 120000 });
  const logo = 'data:image/png;base64,' + fs.readFileSync(path.resolve(__dirname, '../../shared/brand/stormi-watermark.png')).toString('base64');
  const [HX, HY, HR] = (process.env.HP || '528,300,170').split(',').map(Number);
  const url = await p.evaluate(async ({ variant, logo, HX, HY, HR }) => {
    const cv = document.getElementById('c'), c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0);
    // background: podcast plate, zoomed, cool night grade + red rim
    const im = KIT.imgs['podcast']; c.filter = 'blur(3px) brightness(.55) saturate(1.2)'; c.drawImage(im, 300, 120, 1960, 1102, 0, 0, 1920, 1080); c.filter = 'none';
    let g = c.createRadialGradient(560, 520, 50, 560, 520, 900); g.addColorStop(0, 'rgba(255,90,90,.28)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
    // Ethan big, shocked, left
    c.save(); ANIM.figure(c, { x: 1745, y: 1340, s: 2.7, ...EK.HILA(), pose: 'stand', facing: -1, mood: 'sad' }, 1.2, 0, { start: 0, end: 5 }); c.restore();
    c.save(); ANIM.figure(c, { x: 500, y: 1230, s: 3.0, ...EK.ETHAN(), pose: 'shrug', facing: 1, mood: 'shocked' }, 1.2, 0, { start: 0, end: 5 }); c.restore();
    // studio headphones (podcast host cue)
    c.save(); c.translate(HX, HY); c.lineCap = 'round'; c.strokeStyle = '#151515'; c.lineWidth = 30; c.beginPath(); c.arc(0, 30, HR, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
    for (const sx of [-1, 1]) { c.save(); c.translate(sx * HR * .93, 70); c.rotate(sx * .12); c.fillStyle = '#1c1c1c'; c.strokeStyle = '#000'; c.lineWidth = 6; c.beginPath(); c.roundRect(-28, -58, 56, 116, 22); c.fill(); c.stroke(); c.fillStyle = '#d42a2a'; c.fillRect(-28, -8, 56, 16); c.restore(); }
    c.restore();
    // H3-style podcast mic (generic, no logo) in front of Ethan
    c.save(); c.translate(760, 640); c.rotate(-.35); c.fillStyle = '#222'; c.strokeStyle = '#000'; c.lineWidth = 6; c.beginPath(); c.roundRect(-55, -130, 110, 230, 50); c.fill(); c.stroke();
    c.strokeStyle = '#555'; c.lineWidth = 4; for (let y = -105; y < 0; y += 18) { c.beginPath(); c.moveTo(-45, y); c.lineTo(45, y); c.stroke(); }
    c.fillStyle = '#d42a2a'; c.fillRect(-55, 20, 110, 26); c.fillStyle = '#333'; c.fillRect(-14, 100, 28, 300); c.restore();
    // notebook: big, tilted, right
    c.save(); c.translate(1250, 440); c.rotate(.05); c.scale(.92, .92); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40; c.shadowOffsetY = 18; c.fillStyle = '#2a3a5a'; c.beginPath(); c.roundRect(-300, -330, 600, 690, 18); c.fill(); c.shadowColor = 'transparent';
    c.fillStyle = '#f7f1e2'; c.beginPath(); c.roundRect(-288, -320, 576, 670, 10); c.fill();
    c.strokeStyle = 'rgba(80,120,190,.35)'; c.lineWidth = 2; for (let y = -190; y < 330; y += 62) { c.beginPath(); c.moveTo(-270, y); c.lineTo(270, y); c.stroke(); }
    c.strokeStyle = 'rgba(200,60,60,.5)'; c.beginPath(); c.moveTo(-220, -310); c.lineTo(-220, 340); c.stroke();
    for (let i = 0; i < 10; i++) { const rx = -260 + i * 58; c.strokeStyle = '#c0c4ce'; c.lineWidth = 6; c.beginPath(); c.ellipse(rx, -326, 8, 20, 0, Math.PI * .9, Math.PI * 2.1); c.stroke(); }
    c.fillStyle = '#1a1410'; c.font = '76px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('HIS CHEATING RULES', 0, -240);
    // six big marks: five red X, one green tick (rule 4 kept), readable at feed size
    for (let i = 0; i < 6; i++) { const cx = -150 + (i % 2) * 300, cy = -80 + Math.floor(i / 2) * 170; c.lineCap = 'round';
      c.strokeStyle = '#2a2a2a'; c.lineWidth = 8; c.strokeRect(cx - 70, cy - 70, 140, 140);
      if (i === 3) { c.strokeStyle = '#1f9a4a'; c.lineWidth = 26; c.beginPath(); c.moveTo(cx - 50, cy); c.lineTo(cx - 12, cy + 42); c.lineTo(cx + 60, cy - 55); c.stroke(); }
      else { c.strokeStyle = '#d42a2a'; c.lineWidth = 26; c.beginPath(); c.moveTo(cx - 52, cy - 52); c.lineTo(cx + 52, cy + 52); c.moveTo(cx + 52, cy - 52); c.lineTo(cx - 52, cy + 52); c.stroke(); } }
    c.restore();
    // headline bottom-left (not over face)
    const words = [['BROKE', '#fff'], ['5 OF 6', '#ffd84a']];
    c.font = '170px Anton'; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; let x = 70; const y = 1020;
    c.lineJoin = 'round'; for (const [w, col] of words) { c.lineWidth = 22; c.strokeStyle = '#0a0a0e'; c.strokeText(w, x, y); c.fillStyle = col; c.fillText(w, x, y); x += c.measureText(w + ' ').width; }
    // subject name highlighted
    c.save(); c.font = '104px Anton'; const nm = 'ETHAN KLEIN'; const w2 = c.measureText(nm).width + 50; c.fillStyle = '#ffd84a'; c.translate(60, 720); c.rotate(-.03); c.beginPath(); c.roundRect(0, 0, w2, 136, 12); c.fill(); c.lineWidth = 6; c.strokeStyle = '#0a0a0e'; c.stroke(); c.fillStyle = '#0a0a0e'; c.textBaseline = 'middle'; c.fillText(nm, 25, 74); c.restore();
    // logo top-right
    const L = new Image(); L.src = logo; await L.decode(); const lw = 150, lh = lw * L.height / L.width; c.globalAlpha = .95; c.drawImage(L, 1920 - lw - 36, 30, lw, lh); c.globalAlpha = 1;
    return cv.toDataURL('image/jpeg', .92);
  }, { variant, logo, HX, HY, HR });
  fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64')); await b.close(); console.log('wrote', out); })();
