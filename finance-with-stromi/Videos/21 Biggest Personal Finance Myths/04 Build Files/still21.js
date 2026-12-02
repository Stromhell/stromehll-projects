// node still21.js ACT ID frac out.png
const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const [act, id, fr, out] = process.argv.slice(2);
 const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }); const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
 await p.goto('file://' + __dirname + '/act21.html?act=' + act + '#render'); await p.evaluate(() => window.ready);
 const s = (await p.evaluate(() => window.SHOTLIST)).find(x => x.id === id);
 const d = await p.evaluate(t => { renderAt(t); return document.getElementById('out').toDataURL('image/png'); }, s.start + s.d * +fr);
 fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); await b.close(); })();
