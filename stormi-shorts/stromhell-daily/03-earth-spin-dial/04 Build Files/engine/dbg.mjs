// node dbg.mjs t "camExpr" out
import { chromium } from 'playwright'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const [t, expr, out] = process.argv.slice(2); const ROOT = path.resolve('.');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.ttf': 'font/ttf' };
const server = http.createServer((req, res) => { const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0])); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(res); });
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } }); page.on('pageerror', (e) => console.log('[pageerror]', e.message));
const lines = fs.readFileSync('script.txt', 'utf8').split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
await page.addInitScript((L) => { window.LINES = L; window.NOCAP = true; }, lines);
await page.goto(`http://127.0.0.1:${server.address().port}/index.html?render=1`); await page.waitForFunction('window.__ready === true', null, { timeout: 120000 });
const b = await page.evaluate(([tt, ex]) => { window.__DBGCAM = ex; window.renderAt(+tt); return document.getElementById('stage').toDataURL('image/jpeg', 0.9).split(',')[1]; }, [t, expr]);
fs.writeFileSync(out, Buffer.from(b, 'base64')); await browser.close(); server.close();
