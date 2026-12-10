import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { chromium } from 'playwright';
const ROOT = path.resolve('.'); const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.ttf': 'font/ttf' };
const server = http.createServer((req, res) => { const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0])); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(res); });
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
const lines = fs.readFileSync('script.txt', 'utf8').split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
await page.addInitScript((L) => { window.LINES = L; }, lines);
await page.goto(`http://127.0.0.1:${server.address().port}/index.html?render=1&fx=0&ao=0&dof=0`); await page.waitForFunction('window.__ready === true', null, { timeout: 120000 });
const total = await page.evaluate('window.total'); const step = 0.25; const res = {};
for (let t = 0; t < total; t += step) { const o = await page.evaluate((tt) => { window.renderAt(tt); return [window.__overlapsDetail()]; }, t); if ([20,30,38,55,62].some(q => Math.abs(t - q) < 0.13)) console.log(o[0]); for (const x of []) { const k = x.replace(/ [0-9.]+$/, ''); (res[k] ??= []).push(t.toFixed(1)); } }
for (const [k, v] of Object.entries(res)) console.log(k, v.length, v[0], '-', v[v.length - 1]);
console.log('OVERLAPDONE'); await browser.close(); server.close();
