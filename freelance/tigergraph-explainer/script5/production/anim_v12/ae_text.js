// v9: sample every headline word (text, style, position, opacity) per frame, per station, for live After Effects text layers.
// usage: node ae_text.js AE_JSON OUT_JSON
const {chromium} = require('playwright'); const fs = require('fs'), path = require('path');
const AE = JSON.parse(fs.readFileSync(process.argv[2])), FPS = 30, out = [];
(async () => {
  const b = await chromium.launch({args: ['--allow-file-access-from-files']});
  for (const st of AE.stations) {
    const p = await b.newPage({viewport: {width: 1920, height: 1080}});
    await p.goto('file://' + path.join(__dirname, 'pages', 'film.html') + `#mode=text&k=${st.n}`);
    await p.waitForFunction(() => window.ready === true, null, {timeout: 120000}); await p.evaluate(() => document.fonts.ready);
    const n = await p.evaluate(k => {
      window.WDS = [...document.querySelectorAll(`.st${k} .super .wd`)].filter(e => e.textContent.trim());
      window.WDS.forEach(e => { const s = document.createElement('span'); s.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; e.appendChild(s); e._bp = s; });
      return window.WDS.length;
    }, st.n);
    if (!n) { await p.close(); continue; }
    const meta = await p.evaluate(() => window.WDS.map(e => { const t = e.querySelector('em') || e, c = getComputedStyle(t); return {text: e.textContent.replace(/\s+/g, ' ').trim(), color: c.color, weight: c.fontWeight, size: parseFloat(c.fontSize), ls: parseFloat(c.letterSpacing) || 0, ow: e.offsetWidth}; }));
    const f0 = Math.floor(st.on * FPS), f1 = Math.ceil(st.off * FPS), S = meta.map(() => []);
    for (let f = f0; f <= f1; f++) {
      const r = await p.evaluate(t => { window.seek(t); return window.WDS.map(e => { let o = 1; for (let x = e; x && !x.classList.contains('scn'); x = x.parentElement) { const c = getComputedStyle(x); o *= +c.opacity; if (c.display === 'none' || c.visibility === 'hidden') o = 0; } const q = e.getBoundingClientRect(), bq = e._bp.getBoundingClientRect(); return [+o.toFixed(3), +q.left.toFixed(1), +bq.top.toFixed(1), +q.width.toFixed(1)]; }); }, f / FPS);
      r.forEach((v, i) => S[i].push(v));
    }
    meta.forEach((m, i) => out.push(Object.assign(m, {scene: st.n, f0, s: S[i]})));
    console.log('station', st.n, n, 'words'); await p.close();
  }
  fs.writeFileSync(process.argv[3], JSON.stringify(out)); await b.close();
})();
