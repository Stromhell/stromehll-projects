import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { chromium } from 'playwright';
const ROOT = path.resolve('.'); const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.ttf': 'font/ttf' };
const server = http.createServer((req, res) => { const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0])); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(res); });
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); const page = await browser.newPage({ viewport: { width: 540, height: 960 } });
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
const lines = fs.readFileSync('script.txt', 'utf8').split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
await page.addInitScript((L) => { window.LINES = L; }, lines);
await page.goto(`http://127.0.0.1:${server.address().port}/index.html?render=1&fx=0&ao=0&dof=0`); await page.waitForFunction('window.__ready === true', null, { timeout: 120000 });
const TS=process.argv.slice(2).map(Number);
page.on('console',(m)=>{if(m.text().startsWith('OVD'))console.log(m.text());}); await page.evaluate(()=>{window.OVD=1;});
for (const t of TS) { const o = await page.evaluate((tt) => { window.renderAt(tt); return window.__ov(); }, t); console.log(t, o.join(' ')); }
console.log('OVDONE'); await browser.close(); server.close();
