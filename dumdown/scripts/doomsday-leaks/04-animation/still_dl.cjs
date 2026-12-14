const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => { const [page, out, ...fr] = process.argv.slice(2); const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); await p.goto('file://' + path.resolve(page)); await p.evaluate(() => FILM.load());
  for (const f of fr) { const d = await p.evaluate(f => FILM.frame(+f), f); fs.writeFileSync(`${out}_${f}.jpg`, Buffer.from(d.split(',')[1], 'base64')); } await b.close(); })();
