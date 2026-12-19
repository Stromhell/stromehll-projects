// Animation Director automatic gates (D1 safe zone, D2 overlap, D3 readable text, D4 balance, D5 parked camera).
// usage: node director_check.js /abs/path/film.html [--step 0.5] [--from 0] [--to 999] [--out report.json]
// The page must expose window.seek(t), window.ready, window.DURATION, window.camSpeed(t) and stations as ".st" elements.
// Background layers are exempt: data-l = bg | net | floor, class "bgc" (deliberate clutter), or elements flagged _bg by the engine.
const {chromium} = require('playwright');
const fs = require('fs');
const a = process.argv.slice(2), page = a[0];
let STEP = .5, FROM = 0, TO = 1e9, OUT = null;
for (let i = 1; i < a.length; i++) { if (a[i] === '--step') STEP = +a[++i]; else if (a[i] === '--from') FROM = +a[++i]; else if (a[i] === '--to') TO = +a[++i]; else if (a[i] === '--out') OUT = a[++i]; }
(async () => {
  const b = await chromium.launch({args: ['--allow-file-access-from-files']});
  const p = await b.newPage({viewport: {width: 1920, height: 1080}});
  await p.goto('file://' + page); await p.waitForFunction(() => window.ready === true, null, {timeout: 120000});
  await p.evaluate(() => document.fonts.ready);
  const dur = Math.min(TO, await p.evaluate(() => window.DURATION));
  const issues = [], parked = [];
  // D5: parked camera runs
  const sp = await p.evaluate(([f, d]) => { const o = []; for (let t = f; t < d; t += .1) o.push(window.camSpeed(t)); return o; }, [FROM, dur]);
  let run = 0; sp.forEach((v, i) => { if (v < 1.5) run++; else { if (run * .1 > 2.5) parked.push({t: +(FROM + (i - run) * .1).toFixed(1), len: +(run * .1).toFixed(1)}); run = 0; } });
  for (let t = FROM; t < dur; t += STEP) {
    const r = await p.evaluate(t => new Promise(res => { window.seek(t); requestAnimationFrame(() => {
      const W = 1920, H = 1080, MX = 96, MY = 54, out = [], speed = window.camSpeed(t), CARDS = '.gt, .pn, .pill2, .vch, .qd, .card, [data-card]';
      const op = e => { let o = 1; for (let c = e; c && c.nodeType === 1 && !c.classList.contains('st'); c = c.parentElement) { const s = getComputedStyle(c); o *= parseFloat(s.opacity); if (s.visibility === 'hidden' || s.display === 'none') return 0; const f = /opacity\(([\d.]+)\)/.exec(s.filter); if (f) o *= +f[1]; } return o; };
      const exempt = e => { for (let c = e; c && c.nodeType === 1 && !c.classList.contains('st'); c = c.parentElement) { if (c._bg || c.classList.contains('bgc') || /^(bg|net|floor)$/.test(c.dataset.l || '')) return true; } return false; };
      const name = e => { let c = e, top = e; while (c && c.parentElement && !c.parentElement.classList.contains('st')) { c = c.parentElement; } top = c; const st = top && top.parentElement ? top.parentElement.id : '?'; const i = top && top.parentElement ? [...top.parentElement.children].filter(x => !x.classList.contains('mini')).indexOf(top) : -1; return st + (top.classList.contains('mini') ? '/mini' : '/c' + i) + ' "' + (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 28) + '"'; };
      const top = e => { let c = e; while (c && c.parentElement && !c.parentElement.classList.contains('st')) c = c.parentElement; return c; };
      const boxes = [], texts = [];
      document.querySelectorAll('.st').forEach(st => {
        const sr = st.getBoundingClientRect(); if (sr.right < -400 || sr.left > W + 400) { /* may still hold visible children; keep going, cheap enough */ }
        // cards / hero boxes: direct children and elements with a visible border box
        // cards: anything that paints a card surface (class names can be passed with --cards); plain containers are not objects
        st.querySelectorAll(CARDS).forEach(c => { if (exempt(c)) return; const o = op(c); if (o < .85) return; const q = c.getBoundingClientRect(); if (q.width < 8 || q.height < 8) return; if (q.right < 0 || q.left > W || q.bottom < 0 || q.top > H) return; boxes.push({e: c, q, n: name(c)}); });
        // text: leaf-ish elements that own text
        const tw = document.createTreeWalker(st, NodeFilter.SHOW_TEXT);
        const seen = new Set(); let n;
        while ((n = tw.nextNode())) { if (!n.nodeValue.trim()) continue; let e = n.parentElement; while (e && getComputedStyle(e).display === 'inline' && e.parentElement && !e.parentElement.classList.contains('st')) e = e.parentElement; if (!e || seen.has(e)) continue; seen.add(e); if (exempt(e)) continue; if (op(n.parentElement) < .85) continue;
          const rg = document.createRange(); rg.selectNodeContents(n); const q = rg.getBoundingClientRect(); if (q.width < 4 || q.height < 4) continue; if (q.right < 0 || q.left > W || q.bottom < 0 || q.top > H) continue;
          const lh = [...rg.getClientRects()].reduce((m, x) => Math.min(m, x.height), 1e9); texts.push({e, q, lh, n: name(n.parentElement), fs: parseFloat(getComputedStyle(n.parentElement).fontSize)}); }
      });
      const cut = q => q.left < -2 || q.top < -2 || q.right > W + 2 || q.bottom > H + 2;
      const unsafe = q => q.left < MX - 3 || q.top < MY - 3 || q.right > W - MX + 3 || q.bottom > H - MY + 3;
      const side = q => (q.left < MX ? 'L' + Math.round(q.left) : '') + (q.top < MY ? ' T' + Math.round(q.top) : '') + (q.right > W - MX ? ' R' + Math.round(W - q.right) : '') + (q.bottom > H - MY ? ' B' + Math.round(H - q.bottom) : '');
      if (speed < 120) {
        for (const x of texts) { if (cut(x.q)) out.push({g: 'D1', k: 'text cut by frame', n: x.n, d: side(x.q)}); else if (unsafe(x.q)) out.push({g: 'D1', k: 'text outside 90% safe zone', n: x.n, d: side(x.q)}); if (x.lh < 22) out.push({g: 'D3', k: 'text under 22 px', n: x.n, d: Math.round(x.lh) + 'px'}); }
        for (const x of boxes) { if (cut(x.q)) out.push({g: 'D1', k: 'object cut by frame', n: x.n, d: side(x.q)}); else if (unsafe(x.q)) out.push({g: 'D1', k: 'object outside 90% safe zone', n: x.n, d: side(x.q)}); }
        // D2: text overlapping text from a different owner
        for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) { const A = texts[i], B = texts[j]; if (A.e.contains(B.e) || B.e.contains(A.e)) continue; if (top(A.e) === top(B.e)) continue; const w = Math.min(A.q.right, B.q.right) - Math.max(A.q.left, B.q.left), h = Math.min(A.q.bottom, B.q.bottom) - Math.max(A.q.top, B.q.top); if (w > 6 && h > 6 && w * h > .2 * Math.min(A.q.width * A.q.height, B.q.width * B.q.height)) out.push({g: 'D2', k: 'text overlaps text', n: A.n + ' x ' + B.n, d: Math.round(w) + 'x' + Math.round(h)}); }
        // D4: balance of the visible boxes
        let m = 0, mx = 0; for (const x of boxes) { const l = Math.max(0, x.q.left), r = Math.min(W, x.q.right), tp = Math.max(0, x.q.top), bt = Math.min(H, x.q.bottom), ar = Math.max(0, r - l) * Math.max(0, bt - tp); m += ar; mx += ar * (l + r) / 2; }
        if (m > 0 && Math.abs(mx / m - W / 2) > .08 * W) out.push({g: 'D4', k: 'frame unbalanced', n: '', d: 'mass centre x ' + Math.round(mx / m)});
      }
      res({out, speed: Math.round(speed), nb: boxes.length, nt: texts.length});
    }); }), t);
    for (const x of r.out) issues.push({t: +t.toFixed(2), ...x});
  }
  await b.close();
  // merge consecutive samples of the same issue into spans
  const spans = []; const key = x => x.g + '|' + x.k + '|' + x.n;
  for (const x of issues) { const s = spans.find(s => s.key === key(x) && x.t - s.t1 <= STEP * 1.01); if (s) { s.t1 = x.t; s.d = x.d; } else spans.push({key: key(x), g: x.g, k: x.k, n: x.n, t0: x.t, t1: x.t, d: x.d}); }
  const by = {}; spans.forEach(s => by[s.g] = (by[s.g] || 0) + 1);
  console.log('DIRECTOR CHECK', FROM, 'to', dur.toFixed(1), 's, step', STEP);
  console.log('D1 safe zone:', by.D1 || 0, '| D2 overlap:', by.D2 || 0, '| D3 small text:', by.D3 || 0, '| D4 balance (warn):', by.D4 || 0, '| D5 parked camera over 2.5 s:', parked.length);
  for (const s of spans.sort((a, b) => a.t0 - b.t0)) console.log(' ', s.g, s.t0.toFixed(1) + (s.t1 > s.t0 ? '-' + s.t1.toFixed(1) : ''), s.k, s.n, s.d);
  for (const k of parked) console.log('  D5', k.t, 'camera parked for', k.len, 's');
  if (OUT) fs.writeFileSync(OUT, JSON.stringify({spans, parked}, null, 1));
  process.exit((by.D1 || 0) + (by.D2 || 0) + (by.D3 || 0) ? 1 : 0);
})();
