// node render.mjs --stills=1,5,9 | --video --from --to --out
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process';
import { chromium } from 'playwright';
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true]; }));
const ROOT = path.resolve('.');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.ttf': 'font/ttf' };
const server = http.createServer((req, res) => { const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0])); if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(res); });
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
page.on('pageerror', (e) => console.log('[pageerror]', e.message)); page.on('console', (m) => { if (m.type() === 'error') console.log('[page]', m.text()); });
const lines = fs.readFileSync('script.txt', 'utf8').split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
await page.addInitScript(([L, nc]) => { window.LINES = L; window.NOCAP = nc; }, [lines, !!args.nocap]);
await page.goto(`http://127.0.0.1:${server.address().port}/index.html?render=1${args.fx === '0' ? '&fx=0&ao=0&dof=0' : ''}${args.sun ? '&sun=' + args.sun : ''}`);
await page.waitForFunction('window.__ready === true', null, { timeout: 120000 });
const total = await page.evaluate('window.total'); console.log('total', total);
const grab = async (t) => Buffer.from(await page.evaluate((tt) => { window.renderAt(tt); return document.getElementById('stage').toDataURL('image/jpeg', 0.95).split(',')[1]; }, t), 'base64');
if (args.mids) { const ts = await page.evaluate(() => { const S = window.TIMING.shots; return S.map((s, i) => { const a = i ? s.start : 0, b = S[i + 1] ? S[i + 1].start : s.end + 3; return [a + (b - a) * 0.3, a + (b - a) * 0.8]; }).flat(); }); args.stills = ts.map((x) => x.toFixed(2)).join(','); }
if (args.stills) { const out = args.out || 'stills'; fs.mkdirSync(out, { recursive: true }); for (const s of String(args.stills).split(',')) { const t0 = Date.now(); fs.writeFileSync(`${out}/t${(+s).toFixed(2).padStart(6, '0')}.jpg`, await grab(+s)); console.log(s, Date.now() - t0, 'ms'); } }
else if (args.video) {
  const fps = +(args.fps || 30), from = +(args.from || 0), to = +(args.to || total), n = Math.round((to - from) * fps); const outFile = args.out || 'out/video.mp4'; fs.mkdirSync(path.dirname(outFile), { recursive: true });
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(fps), outFile], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now(); for (let i = 0; i < n; i++) { const b = await grab(from + i / fps); if (!ff.stdin.write(b)) await new Promise((r) => ff.stdin.once('drain', r)); if (i % 60 === 0 && i) console.log(`frame ${i}/${n} ${((Date.now() - t0) / 1000).toFixed(0)}s, ~${(((n - i) * (Date.now() - t0)) / i / 1000).toFixed(0)}s left`); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r)); console.log('done', outFile);
}
await browser.close(); server.close();
