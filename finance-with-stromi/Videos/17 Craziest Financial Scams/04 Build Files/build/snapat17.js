// node snapat17.js ACT SHOTID FRAC OUT.png -> 1280x720 frame (no post overlays if NOPOST)
const { chromium } = require('playwright');
(async () => { const [act, id, fr, out] = process.argv.slice(2); const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
 await p.goto('file://' + __dirname + '/act17.html?act=' + act + '#render'); await p.evaluate(() => window.ready);
 const s = (await p.evaluate(() => window.SHOTLIST)).find(x => x.id === id); await p.evaluate(t => renderAt(t), s.start + s.d * +fr);
 const d = await p.evaluate(() => document.getElementById('out').toDataURL('image/png')); require('fs').writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); await b.close(); })();
