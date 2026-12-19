// Script 5 v9 renderer: one page (pages/film.html), one clock. 4 workers each render a contiguous frame range, then they are joined.
// usage: node render_film.js OUTDIR [--still t1,t2,...] [--scale 0.5]   -> OUTDIR/video.mp4 + scNN.cues.json
const {chromium} = require('playwright');
const {spawn, execFileSync} = require('child_process');
const fs = require('fs'), path = require('path');
const FPS = 30, a = process.argv.slice(2), out = a[0], SHUT = +(process.env.SHUT || .25); // v2: 90 degree shutter (review: less motion blur / ghosting)
let still = null, scale = 1, SUB = 1, FROM = 0, TO = null, HASH = '', ALPHA = false, DUMP = null;
for (let i = 1; i < a.length; i++) { if (a[i] === '--still') still = a[++i].split(',').map(Number); else if (a[i] === '--scale') scale = +a[++i]; else if (a[i] === '--sub') SUB = +a[++i]; else if (a[i] === '--from') FROM = +a[++i]; else if (a[i] === '--to') TO = +a[++i]; else if (a[i] === '--hash') HASH = a[++i]; else if (a[i] === '--alpha') ALPHA = true; else if (a[i] === '--dump') DUMP = a[++i]; }
fs.mkdirSync(out, {recursive: true});
const page = 'file://' + path.join(__dirname, 'pages', 'film.html') + (HASH ? '#' + HASH : '');
(async () => {
  const b = await chromium.launch({args: ['--allow-file-access-from-files', '--run-all-compositor-stages-before-draw', '--disable-checker-imaging', '--disable-new-content-rendering-timeout', '--disable-partial-raster']});
  const open = async () => {
    const p = await b.newPage({viewport: {width: 1920, height: 1080}, deviceScaleFactor: scale});
    p.on('pageerror', e => console.log('  [pageerror]', e.message)); if (!global.__c) { global.__c = 1; p.on('console', m => { if (m.text().startsWith('[')) console.log('  ' + m.text()); }); }
    await p.goto(page); await p.waitForFunction(() => window.ready === true, null, {timeout: 120000});
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400); return p;
  };
  const p0 = await open();
  const cues = await p0.evaluate(() => window.CUESBY), dur = await p0.evaluate(() => window.DURATION);
  for (const [n, c] of Object.entries(cues)) fs.writeFileSync(path.join(out, 'sc' + String(n).padStart(2, '0') + '.cues.json'), JSON.stringify(c));
  if (DUMP) { fs.writeFileSync(DUMP, JSON.stringify(await p0.evaluate(() => window.AE))); await b.close(); return; }
  if (still) {
    for (const w of [1, 0]) { await p0.evaluate(t => new Promise(r => { window.seek(t); requestAnimationFrame(() => requestAnimationFrame(r)); }), w); await p0.screenshot({type: "jpeg", quality: 30}); await p0.waitForTimeout(150); }
    for (const t of still) { await p0.evaluate(t => new Promise(r => { window.seek(t); requestAnimationFrame(() => requestAnimationFrame(r)); }), t); await p0.screenshot({path: path.join(out, `f_${t.toFixed(2).padStart(7, '0')}.jpg`), type: 'jpeg', quality: 85}); }
    await b.close(); return;
  }
  const F0 = Math.round(FROM * FPS), N = Math.round((TO ?? dur) * FPS) - F0, K = 4, parts = [];
  const work = async (k, p) => {
    const i0 = F0 + Math.floor(N * k / K), i1 = F0 + Math.floor(N * (k + 1) / K), f = path.join(out, `part${k}.${ALPHA ? 'mov' : 'mp4'}`); parts[k] = f;
    const blur = SUB > 1 ? `tmix=frames=${SUB},select='not(mod(n-${SUB - 1}\\,${SUB}))',setpts=N/(${FPS}*TB),` : '';
    const ff = ALPHA
      ? spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS * SUB), '-c:v', 'png', '-i', '-',
          '-vf', 'format=rgba,' + blur + 'format=yuva444p10le', '-c:v', 'prores_ks', '-profile:v', '4444', '-q:v', '11', '-alpha_bits', '16', '-vendor', 'apl0', '-r', String(FPS), f])
      : spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS * SUB), '-c:v', 'mjpeg', '-i', '-',
          '-vf', blur + 'scale=1920:1080:flags=lanczos', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', '-r', String(FPS), f]);
    // warm up a little before the range so anything time-dependent has been passed through
    // warm up: the first captures after a big jump can miss tiles, so paint the start of the range twice and throw it away
    // v15: also paint a moment AFTER the start, then come back, so frame 0 of the file is not a stale paint (Pushpam: ghost first frame)
    for (const w of [-.6, 1, .3, 0, 0]) { await p.evaluate(t => new Promise(r => { window.seek(t); requestAnimationFrame(() => requestAnimationFrame(r)); }), Math.max(0, i0 / FPS - w)); await p.screenshot({type: 'jpeg', quality: 50, timeout: 180000}); await p.waitForTimeout(250); }
    for (let i = i0; i < i1; i++) {
      // v9 motion blur: SUB sub-frames across a 180 degree shutter, averaged into one frame
      const slow = SUB >= 8 && await p.evaluate(t => window.camSpeed ? window.camSpeed(t) < 400 : false, i / FPS); let buf = null;
      for (let s = 0; s < SUB; s++) {
        await p.evaluate(([t, two]) => new Promise(r => { window.seek(t); requestAnimationFrame(() => two ? requestAnimationFrame(() => r()) : r()); }), [i / FPS + s * SHUT / FPS / SUB, i - i0 < 3]).catch(e => { throw e; });
        // Script 7: on slow frames every second sub-frame reuses the previous capture (same look as half the sub-frames, half the cost)
        if (!(s % 2 && slow && buf)) buf = await p.screenshot(ALPHA ? {type: 'png', omitBackground: true, timeout: 180000} : {type: 'jpeg', quality: 96, timeout: 180000});
        if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      }
      if ((i - i0) % 600 === 0) console.log(`  worker ${k}: frame ${i}/${i1}`);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
    console.log('part', k, i1 - i0, 'frames');
  };
  const pages = [p0, await open(), await open(), await open()];
  await Promise.all(pages.map((p, k) => work(k, p)));
  fs.writeFileSync(path.join(out, 'parts.txt'), parts.map(f => `file '${f}'`).join('\n'));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(out, 'parts.txt'), '-c', 'copy', path.join(out, ALPHA ? 'video.mov' : 'video.mp4')]);
  console.log('video', N, 'frames');
  await b.close();
})();
