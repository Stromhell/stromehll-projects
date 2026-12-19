// Script 7 v2 mini-scenes (Pushpam review 18 Dec): small code-drawn demos that SHOW what the voice says.
// Each mini lives inside a station (h.mini box in storyboard pixels), so h.fr can frame it and the station hand-off fades it.
// The camera stays still; the objects, data and information move.
(function () {
  const F = window.FILM, TL = F.TL;
  const C = {b: '#43a4dc', l: '#8fd3ff', o: '#ff7a1f', w: '#ffffff', d: '#0b2a4a', g: '#5fe0b0', r: '#ff5a4a'};
  let sd = 11; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  const ss = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const q = (e, s) => [...e.querySelectorAll(s)];
  const SV = (w, h, inner) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inner}</svg>`;
  const show = (e, t, d = .4, to = 1) => { if (e && e.classList && e.classList.contains('mini') && (e._t0 === undefined || t < e._t0)) e._t0 = t; if (e) TL.fromTo(e, {opacity: 0}, {opacity: to, duration: d, ease: 'power1.out'}, t); };
  const hide = (e, t, d = .35) => { if (e) TL.to(e, {opacity: 0, duration: d, ease: 'power1.in'}, t); };
  const grow = (e, t, d = .45, s0 = .3) => { if (e) TL.fromTo(e, {opacity: 0, scale: s0, transformOrigin: '50% 50%'}, {opacity: 1, scale: 1, duration: d, ease: 'power3.out'}, t); };
  const draw = (e, t, d = .5) => { const L = Math.hypot(+e.getAttribute('x2') - +e.getAttribute('x1'), +e.getAttribute('y2') - +e.getAttribute('y1')) || 1; e.style.strokeDasharray = `${L} ${L}`; TL.fromTo(e, {strokeDashoffset: L}, {strokeDashoffset: 0, duration: d, ease: 'power2.inOut'}, t); };
  const color = (e, t, attr, to, d = .35) => { if (e) TL.fromTo(e, {attr: {[attr]: e.getAttribute(attr)}}, {attr: {[attr]: to}, duration: d, ease: 'power1.out', immediateRender: false}, t); };
  const knn = (P, k) => { const E = new Map(); P.forEach((p, i) => P.map((qq, j) => [(p[0] - qq[0]) ** 2 + (p[1] - qq[1]) ** 2, j]).sort((a, b) => a[0] - b[0]).slice(1, k + 1).forEach(([, j]) => { const a = Math.min(i, j), b = Math.max(i, j); E.set(a + '_' + b, [a, b]); })); return [...E.values()]; };
  // packets: small glowing dots that run along segments, looping, visible between t0 and t1
  const packets = (h, svg, segs, t0, t1, o = {}) => { const ns = 'http://www.w3.org/2000/svg', P = segs.map((sg, k) => { const c = document.createElementNS(ns, 'circle'); c.setAttribute('r', o.r || 5); c.setAttribute('fill', o.col || C.o); c.style.filter = `drop-shadow(0 0 6px ${o.col || C.o})`; c.style.opacity = 0; svg.appendChild(c); return {c, sg, per: o.per || (1.3 + rnd() * 1.1), ph: o.sync ? 0 : rnd()}; });
    h.live(T => P.forEach(p => { if (T < t0 || T > t1 + .4) { p.c.style.opacity = 0; return; } const u = ((T - t0) / p.per + p.ph) % 1, [x1, y1, x2, y2] = p.sg; p.c.setAttribute('cx', (x1 + (x2 - x1) * u).toFixed(1)); p.c.setAttribute('cy', (y1 + (y2 - y1) * u).toFixed(1)); p.c.style.opacity = (Math.min(1, u * 6, (1 - u) * 6) * ss((T - t0) / .4) * (1 - ss((T - t1) / .4))).toFixed(3); })); };
  const panel = (h, x, y, w, hh, lt, k) => h.mini(x, y, w, hh, `<div class="pn"></div>`, {cls: lt ? 'lt' : '', k});
  const label = (m, x, y, txt, o = {}) => { const e = document.createElement('div'); e.className = 'lb'; e.style.cssText = `left:${x}px;top:${y}px;font-size:${o.fs || 26}px;` + (o.css || ''); e.innerHTML = txt; m.appendChild(e); return e; };
  const addSvg = (m, w, hh, inner) => { m.insertAdjacentHTML('beforeend', SV(w, hh, inner)); return m.lastElementChild; };
  const M = {};

  // ---- background network that grows out of an origin, links given hub points, then carries data ----
  M.net = (h, o) => { sd = o.seed || 5; const {x, y, w, hh} = o, P = (o.hubs || []).map(p => [p[0] - x, p[1] - y]), nh = P.length;
    while (P.length < nh + o.n) { const p = [rnd() * w, rnd() * hh]; if ((o.avoid || []).some(a => p[0] + x > a[0] && p[0] + x < a[2] && p[1] + y > a[1] && p[1] + y < a[3])) continue; if (P.some(qq => (qq[0] - p[0]) ** 2 + (qq[1] - p[1]) ** 2 < (o.gap || 90) ** 2)) continue; P.push(p); }
    const E = knn(P, 2), org = [o.org[0] - x, o.org[1] - y], dm = Math.max(...P.map(p => Math.hypot(p[0] - org[0], p[1] - org[1])));
    const at = P.map((p, i) => i < nh ? o.hubT[i] : o.t0 + o.grow * Math.hypot(p[0] - org[0], p[1] - org[1]) / dm);
    let s = E.map(([a, b]) => `<line x1="${P[a][0].toFixed(0)}" y1="${P[a][1].toFixed(0)}" x2="${P[b][0].toFixed(0)}" y2="${P[b][1].toFixed(0)}" stroke="${o.col || C.l}" stroke-width="${o.sw || 2}" opacity="${o.op || .35}"/>`).join('');
    s += (o.links || []).map(([a, b]) => `<line class="hl" x1="${P[a][0].toFixed(0)}" y1="${P[a][1].toFixed(0)}" x2="${P[b][0].toFixed(0)}" y2="${P[b][1].toFixed(0)}" stroke="${C.o}" stroke-width="4" opacity=".85" style="filter:drop-shadow(0 0 8px ${C.o})"/>`).join('');
    s += P.map((p, i) => `<circle cx="${p[0].toFixed(0)}" cy="${p[1].toFixed(0)}" r="${i < nh ? 0 : (3 + rnd() * 4).toFixed(1)}" fill="${o.col || C.l}" opacity="${Math.min(1, (o.op || .35) * 2.2)}"/>`).join('');
    const m = h.mini(x, y, w, hh, SV(w, hh, s), {back: true}), svg = m.firstChild, L = q(svg, 'line:not(.hl)'), HL = q(svg, 'line.hl'), N = q(svg, 'circle');
    N.forEach((c, i) => { if (i >= nh) grow(c, at[i], .5); });
    L.forEach((l, k) => { const [a, b] = E[k]; draw(l, Math.max(at[a], at[b]) + .05, .6); });
    HL.forEach((l, k) => draw(l, o.links[k][2], .8));
    if (o.flow != null) packets(h, svg, E.filter((_, k) => k % 3 === 0).map(([a, b]) => rnd() < .5 ? [...P[a], ...P[b]] : [...P[b], ...P[a]]), o.flow, o.flowEnd || h.t1, {col: o.pcol || C.o, r: o.pr || 5});
    return m; };

  // ---- f03: one demo per question, in one panel; each takes the stage while its question is spoken ----
  M.questions = (h, box, T, tEnd) => { const [x, y, w, hh, k0] = box, m = panel(h, x, y, w, hh, false, k0), G = [];
    const head = (n, txt) => `<g class="hd"><circle cx="48" cy="46" r="22" fill="${C.o}"/><text x="48" y="54" text-anchor="middle" font-size="24" font-weight="700" fill="#fff">${n}</text><text x="84" y="56" font-size="30" font-weight="700" fill="#fff">${txt}</text></g>`;
    // 1 query depth: a query expands level by level
    sd = 21; const LV = [1, 2, 3, 3, 4, 4], P1 = LV.map((n, k) => Array.from({length: n}, (_, j) => [60 + k * 100, 215 + (j - (n - 1) / 2) * 62 + (k % 2 ? 10 : -6)]));
    let e1 = ''; const path1 = [0, 1, 1, 2, 2, 3]; P1.forEach((lv, k) => { if (!k) return; lv.forEach((p, j) => { const pa = P1[k - 1].reduce((b, qq) => Math.abs(qq[1] - p[1]) < Math.abs(b[1] - p[1]) ? qq : b); e1 += `<line class="l${k}" x1="${pa[0]}" y1="${pa[1]}" x2="${p[0]}" y2="${p[1]}" stroke="${C.l}" stroke-width="3" opacity=".55"/>`; }); });
    P1.forEach((lv, k) => lv.forEach((p, j) => { e1 += `<circle class="n${k}${path1[k] === j ? ' on' : ''}" cx="${p[0]}" cy="${p[1]}" r="${k ? 13 : 18}" fill="${k ? C.b : C.o}" stroke="#fff" stroke-width="2"/>`; }));
    e1 += `<text class="hop" x="${w - 40}" y="${hh - 30}" text-anchor="end" font-size="28" font-weight="700" fill="${C.l}">Hop 0</text>`;
    G.push(head(1, 'Query depth') + e1);
    // 2 size and change: a small graph grows into a large one, new data keeps arriving
    sd = 33; const P2 = [[300, 215]]; for (let k = 1; k < 52; k++) { const a = k * 2.399, r = 22 * Math.sqrt(k); P2.push([300 + Math.cos(a) * r * 1.55, 215 + Math.sin(a) * r * .95]); }
    let e2 = knn(P2, 2).map(([a, b]) => `<line data-a="${Math.max(a, b)}" x1="${P2[a][0].toFixed(0)}" y1="${P2[a][1].toFixed(0)}" x2="${P2[b][0].toFixed(0)}" y2="${P2[b][1].toFixed(0)}" stroke="${C.l}" stroke-width="2" opacity=".5"/>`).join('');
    e2 += P2.map((p, k) => `<circle data-k="${k}" cx="${p[0].toFixed(0)}" cy="${p[1].toFixed(0)}" r="${k < 6 ? 11 : 7}" fill="${C.b}" stroke="#fff" stroke-width="1.5"/>`).join('');
    e2 += `<text class="cap" x="${w - 40}" y="${hh - 30}" text-anchor="end" font-size="26" font-weight="600" fill="${C.l}">Small today</text><text class="cap2" x="${w - 40}" y="${hh - 30}" text-anchor="end" font-size="26" font-weight="600" fill="${C.o}">Bigger, and always changing</text>`;
    G.push(head(2, 'Size and change') + e2);
    // 3 AI retrieval: the model reaches into connected data and brings context back
    const P3 = [[290, 130], [380, 210], [300, 290], [470, 140], [500, 260], [410, 320], [560, 200]], E3 = [[0, 1], [1, 2], [1, 3], [1, 4], [4, 5], [3, 6], [4, 6], [2, 5]];
    let e3 = `<rect x="40" y="160" width="130" height="110" rx="22" fill="${C.o}"/><text x="105" y="230" text-anchor="middle" font-size="42" font-weight="700" fill="#fff">AI</text>`;
    e3 += `<line class="beam" x1="170" y1="215" x2="${P3[1][0]}" y2="${P3[1][1]}" stroke="${C.o}" stroke-width="4" stroke-dasharray="10 8"/>`;
    e3 += E3.map(([a, b]) => `<line x1="${P3[a][0]}" y1="${P3[a][1]}" x2="${P3[b][0]}" y2="${P3[b][1]}" stroke="${C.l}" stroke-width="3" opacity=".55"/>`).join('');
    e3 += P3.map((p, k) => `<circle class="d${k}" cx="${p[0]}" cy="${p[1]}" r="15" fill="${C.b}" stroke="#fff" stroke-width="2"/>`).join('');
    e3 += `<text class="cap" x="${w - 40}" y="${hh - 30}" text-anchor="end" font-size="26" font-weight="600" fill="${C.l}">Retrieves connected context</text>`;
    G.push(head(3, 'AI retrieval') + e3);
    // 4 query language: a query is typed and run
    const code = ['SELECT a FROM Customer:c', '  -(SHARES_DEVICE)- Device:d', '  -(USES)- Account:a'];
    let e4 = `<rect x="30" y="86" width="${w - 60}" height="160" rx="16" fill="rgba(2,12,28,.75)" stroke="rgba(143,211,255,.35)"/>`;
    e4 += code.map((c, k) => `<clipPath id="qc${k}"><rect class="cr${k}" x="52" y="${100 + k * 44}" width="0" height="44"/></clipPath><text clip-path="url(#qc${k})" x="56" y="${132 + k * 44}" font-family="Menlo,Consolas,monospace" font-size="25" fill="${k ? C.l : '#fff'}">${c}</text>`).join('');
    e4 += `<g class="run"><rect x="${w - 170}" y="100" width="118" height="46" rx="23" fill="${C.o}"/><text x="${w - 111}" y="131" text-anchor="middle" font-size="22" font-weight="700" fill="#fff">Run ▶</text></g>`;
    e4 += ['Acct 1042', 'Acct 2210', 'Acct 3175'].map((a, k) => `<g class="res"><rect x="${30 + k * 182}" y="268" width="168" height="56" rx="14" fill="rgba(67,164,220,.28)" stroke="${C.l}"/><text x="${114 + k * 182}" y="305" text-anchor="middle" font-size="24" font-weight="600" fill="#fff">${a}</text></g>`).join('');
    G.push(head(4, 'Query language') + e4);
    // 5 governance: allowed user passes, unknown user is stopped, the attempt is logged
    let e5 = `<line x1="300" y1="96" x2="300" y2="300" stroke="${C.l}" stroke-width="5" opacity=".7"/><circle class="gate" cx="300" cy="200" r="38" fill="${C.b}" stroke="#fff" stroke-width="3"/><path d="M288 196v-10a12 12 0 0 1 24 0v10" stroke="#fff" stroke-width="5" fill="none"/><rect x="282" y="194" width="36" height="28" rx="5" fill="#fff"/>`;
    e5 += `<g class="ua"><rect x="40" y="110" width="150" height="54" rx="27" fill="${C.b}" stroke="#fff" stroke-width="2"/><text x="115" y="145" text-anchor="middle" font-size="24" font-weight="600" fill="#fff">Analyst</text></g><text class="ok" x="560" y="146" text-anchor="end" font-size="34" font-weight="700" fill="${C.g}">✓</text>`;
    e5 += `<g class="ub"><rect x="40" y="236" width="150" height="54" rx="27" fill="rgba(255,255,255,.12)" stroke="${C.l}" stroke-width="2"/><text x="115" y="271" text-anchor="middle" font-size="24" font-weight="600" fill="#fff">Guest</text></g><g class="no"><circle cx="300" cy="200" r="46" fill="none" stroke="${C.o}" stroke-width="6"/><text x="330" y="276" font-size="26" font-weight="700" fill="${C.o}">✕ Access denied</text></g>`;
    e5 += `<text class="log" x="${w - 40}" y="${hh - 30}" text-anchor="end" font-size="26" font-weight="600" fill="${C.l}">Every attempt logged</text>`;
    G.push(head(5, 'Governance') + e5);
    const svg = addSvg(m, w, hh, G.map(g => `<g class="sc">${g}</g>`).join('')), SC = q(svg, 'g.sc');
    SC.forEach((g, k) => { show(g, T[k] - .1, .35); if (k < 4) hide(g, T[k + 1] - .3, .3); else if (tEnd) hide(g, tEnd, .3); });
    // 1
    { const g = SC[0], t = T[0]; for (let k = 0; k < 6; k++) { q(g, '.n' + k).forEach(c => grow(c, t + .25 + k * .42, .4)); q(g, '.l' + k).forEach(l => draw(l, t + .1 + k * .42, .4)); q(g, '.n' + k + '.on').forEach(c => color(c, t + .45 + k * .42, 'fill', C.o)); } const hop = g.querySelector('.hop'), o = {v: 0}; TL.fromTo(o, {v: 0}, {v: 5, duration: 2.1, ease: 'none', onUpdate: () => { hop.textContent = 'Hop ' + Math.round(o.v); }}, t + .3); h.sfx(t + .3, 'line', .6); }
    // 2
    { const g = SC[1], t = T[1], N = q(g, 'circle'), L = q(g, 'line'); N.forEach((c, k) => grow(c, k < 6 ? t + .15 + k * .06 : t + 1.1 + k * .03, .4)); L.forEach(l => { const a = +l.dataset.a; show(l, a < 6 ? t + .4 : t + 1.15 + a * .03, .3, .5); }); show(g.querySelector('.cap'), t + .3); hide(g.querySelector('.cap'), t + 1.6, .25); show(g.querySelector('.cap2'), t + 1.85);
      [9, 17, 26, 33, 41, 48].forEach((k, j) => { const c = N[k]; TL.fromTo(c, {attr: {fill: C.o, r: 12}}, {attr: {fill: C.b, r: 7}, duration: .8, ease: 'power1.out'}, t + 2.9 + j * .45); }); h.sfx(t + 1.1, 'sweep', .5); }
    // 3
    { const g = SC[2], t = T[2], bm = g.querySelector('.beam'); draw(bm, t + .4, .6); ['.d1', '.d4', '.d6'].forEach((c, k) => color(g.querySelector(c), t + 1.0 + k * .35, 'fill', C.o)); const P = [[P3[6][0], P3[6][1], P3[4][0], P3[4][1]], [P3[4][0], P3[4][1], P3[1][0], P3[1][1]], [P3[1][0], P3[1][1], 170, 215]]; packets(h, g, P, t + 2.1, T[3] - .3, {per: 1.2, sync: true, r: 7}); show(g.querySelector('.cap'), t + 2.2); h.sfx(t + .4, 'line', .6); }
    // 4
    { const g = SC[3], t = T[3]; code.forEach((c, k) => TL.fromTo(g.querySelector('.cr' + k), {attr: {width: 0}}, {attr: {width: 15 * c.length + 10}, duration: .55, ease: `steps(${c.length})`}, t + .1 + k * .6)); h.sfx(t + .1, 'type'); grow(g.querySelector('.run'), t + 1.95, .35, .6); h.sfx(t + 2.1, 'confirm', .5); q(g, '.res').forEach((r, k) => grow(r, t + 2.35 + k * .15, .35, .7)); }
    // 5
    { const g = SC[4], t = T[4], ua = g.querySelector('.ua'), ub = g.querySelector('.ub'); TL.fromTo(ua, {x: 0}, {x: 340, duration: 1.1, ease: 'power2.inOut'}, t + .2); show(g.querySelector('.ok'), t + 1.2, .3); TL.fromTo(ub, {x: 0}, {x: 70, duration: .7, ease: 'power2.out'}, t + .7); show(g.querySelector('.no'), t + 1.35, .25); h.sfx(t + 1.35, 'alert', .6); color(g.querySelector('.gate'), t + 1.35, 'fill', C.o, .2); show(g.querySelector('.log'), t + 1.9); }
    return m; };

  // ---- f04: what the vendor test really is: a lookup on a tiny dataset ----
  M.small = (h, box, t, t2) => { const [x, y, w, hh] = box, m = panel(h, x, y, w, hh, true), P = [[70, 92], [150, 58], [150, 128], [240, 92], [320, 70]];
    let s = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]].map(([a, b]) => `<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}" stroke="${C.b}" stroke-width="3" opacity=".5"/>`).join('');
    s += P.map((p, k) => `<circle class="c${k}" cx="${p[0]}" cy="${p[1]}" r="14" fill="${C.b}" stroke="#fff" stroke-width="2"/>`).join('');
    s += `<path class="ar" d="M70 92 Q110 20 150 58" stroke="${C.o}" stroke-width="4" fill="none"/><text x="${w - 30}" y="80" text-anchor="end" font-size="26" font-weight="700" fill="${C.d}">1 lookup</text><text class="sm" x="${w - 30}" y="120" text-anchor="end" font-size="26" font-weight="700" fill="#1a6da3">tiny test data</text>`;
    const svg = addSvg(m, w, hh, s); show(m, t - .2, .4); q(svg, 'circle').forEach((c, k) => grow(c, t + k * .07, .35)); const ar = svg.querySelector('.ar'); ar.setAttribute('pathLength', 1); ar.style.strokeDasharray = '1 1'; TL.fromTo(ar, {strokeDashoffset: 1}, {strokeDashoffset: 0, duration: .5}, t + .5); color(svg.querySelector('.c1'), t + .95, 'fill', C.o); show(svg.querySelector('.sm'), t2);
    return m; };

  // ---- f05: from test data to the real graph, then the query travels 5, 10, 15 steps out ----
  M.depth = (h, box, tg, tr, T5, T10, T15, tb) => { const [x, y, w, hh] = box, m = panel(h, x, y, w, hh), cx = w / 2, cy = 330, R = [72, 138, 200], NN = [8, 14, 20];
    sd = 51; const P = [[cx, cy, 0]]; R.forEach((r, k) => { for (let j = 0; j < NN[k]; j++) { const a = j / NN[k] * 6.283 + k * .3 + rnd() * .15; P.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * .98, k + 1]); } });
    let s = R.map((r, k) => `<circle class="ring r${k}" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.l}" stroke-width="2" stroke-dasharray="4 8" opacity=".35"/>`).join('');
    const E = []; P.forEach((p, i) => { if (!p[2]) return; const inner = P.filter(qq => qq[2] === p[2] - 1); const pa = inner.reduce((b, qq) => Math.hypot(qq[0] - p[0], qq[1] - p[1]) < Math.hypot(b[0] - p[0], b[1] - p[1]) ? qq : b); E.push([P.indexOf(pa), i]); });
    s += E.map(([a, b]) => `<line data-l="${P[b][2]}" x1="${P[a][0].toFixed(0)}" y1="${P[a][1].toFixed(0)}" x2="${P[b][0].toFixed(0)}" y2="${P[b][1].toFixed(0)}" stroke="${C.l}" stroke-width="2.5" opacity=".55"/>`).join('');
    let far = ''; for (let k = 0; k < 70; k++) { const a = rnd() * 6.283, r = 212 + rnd() * 30; far += `<circle cx="${(cx + Math.cos(a) * r * 1.0).toFixed(0)}" cy="${(cy + Math.sin(a) * r * 1.12).toFixed(0)}" r="${(2 + rnd() * 2.5).toFixed(1)}" fill="${C.l}" opacity=".6"/>`; }
    s += `<g class="far">${far}</g>` + P.map((p, i) => `<circle class="p p${p[2]}" cx="${p[0].toFixed(0)}" cy="${p[1].toFixed(0)}" r="${i ? 9 : 16}" fill="${i ? C.b : C.o}" stroke="#fff" stroke-width="2"/>`).join('');
    [5, 10, 15].forEach((n, k) => { s += `<text class="rl${k}" x="${cx + R[k] * .72}" y="${cy - R[k] * .72}" font-size="26" font-weight="700" fill="${C.o}">${n}</text>`; });
    const cap = ['Test data', 'Your real data', '5 steps out', '10 steps out', '15 steps out', 'Billions of connections'];
    s += cap.map((c, k) => `<text class="cp cp${k}" x="${cx}" y="62" text-anchor="middle" font-size="32" font-weight="700" fill="${k > 1 && k < 5 ? C.o : '#fff'}">${c}</text>`).join('');
    const svg = addSvg(m, w, hh, s), CP = q(svg, '.cp'), TT = [tg - .1, tr, T5, T10, T15, tb];
    CP.forEach((c, k) => { show(c, TT[k], .3); if (k < 5) hide(c, TT[k + 1] - .25, .22); });
    show(m, tg - .3, .4); q(svg, '.p').forEach((c, i) => { const l = P[i][2], idx = P.slice(0, i).filter(qq => qq[2] === l).length; grow(c, l === 0 || (l === 1 && idx < 5) ? tg + i * .08 : tr + l * .25 + idx * .02, .35); });
    q(svg, 'line').forEach(l => { const lv = +l.dataset.l, b = E.find(e => e[1] && P[e[1]][2] === lv); show(l, lv === 1 ? tg + .3 : tr + lv * .25 + .1, .4, .55); });
    q(svg, '.ring').forEach((r, k) => show(r, tr + .3, .5, .35));
    [T5, T10, T15].forEach((t, k) => { q(svg, '.p' + (k + 1)).forEach((c, j) => color(c, t - .1 + j * .01, 'fill', C.o, .3)); const ring = svg.querySelector('.r' + k); TL.fromTo(ring, {attr: {stroke: C.l, 'stroke-width': 2}, opacity: .35}, {attr: {stroke: C.o, 'stroke-width': 4}, opacity: .9, duration: .3, immediateRender: false}, t - .1); show(svg.querySelector('.rl' + k), t - .1, .3); h.sfx(t, 'confirm', .5); });
    show(svg.querySelector('.far'), tb - .1, .9); return m; };

  // ---- f06: three real-world conditions, each its own small scene under its gauge ----
  M.users = (h, box, t, t1) => { const [x, y, w, hh, k0] = box, m = panel(h, x, y, w, hh, false, k0); let s = ''; const U = [];
    for (let k = 0; k < 8; k++) { const ux = 44 + (k % 4) * 58, uy = 70 + Math.floor(k / 4) * 66; U.push([ux, uy]); s += `<g class="u"><circle cx="${ux}" cy="${uy - 12}" r="11" fill="${C.l}"/><path d="M${ux - 18} ${uy + 22}a18 16 0 0 1 36 0z" fill="${C.l}"/></g>`; }
    s += `<g><ellipse cx="${w - 90}" cy="62" rx="54" ry="16" fill="${C.b}" stroke="#fff" stroke-width="2"/><path d="M${w - 144} 62v74a54 16 0 0 0 108 0v-74" fill="${C.b}" stroke="#fff" stroke-width="2"/><ellipse cx="${w - 90}" cy="62" rx="54" ry="16" fill="#5bb8ec" stroke="#fff" stroke-width="2"/></g>`;
    s += `<text x="${w / 2 - 10}" y="${hh - 18}" text-anchor="middle" font-size="24" font-weight="600" fill="#fff">Requests at the same time</text>`;
    const svg = addSvg(m, w, hh, s); show(m, t - .2, .4); q(svg, '.u').forEach((u, k) => grow(u, t + .1 + k * .05, .35));
    packets(h, svg, U.map(([ux, uy]) => [ux + 22, uy, w - 146, 100]), t + .6, t1, {per: .9}); return m; };
  M.live = (h, box, t, t1) => { const [x, y, w, hh, k0] = box, m = panel(h, x, y, w, hh, false, k0), P = [[60, 70], [150, 110], [240, 60], [330, 110], [420, 70], [190, 150], [380, 150], [470, 140], [100, 140]], E = [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [3, 6], [4, 7], [0, 8], [5, 6], [6, 7]];
    let s = E.map(([a, b], k) => `<line class="${k > 6 ? 'nw' : ''}" x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}" stroke="${C.l}" stroke-width="3" opacity=".55"/>`).join('');
    s += P.map((p, k) => `<circle class="${k > 6 ? 'nw' : 'od'}" cx="${p[0]}" cy="${p[1]}" r="12" fill="${k > 6 ? C.o : C.b}" stroke="#fff" stroke-width="2"/>`).join('');
    s += `<text x="${w / 2}" y="${hh - 18}" text-anchor="middle" font-size="24" font-weight="600" fill="#fff">New data arrives mid-query</text>`;
    const svg = addSvg(m, w, hh, s); show(m, t - .2, .4); q(svg, 'circle.od').forEach((c, k) => grow(c, t + k * .05, .35)); q(svg, 'line:not(.nw)').forEach((l, k) => show(l, t + .2 + k * .04, .3, .55));
    q(svg, 'circle.nw').forEach((c, k) => grow(c, t + .9 + k * .55, .4)); q(svg, 'line.nw').forEach((l, k) => draw(l, t + 1.0 + k * .5, .4)); h.sfx(t + .9, 'pop', .5);
    packets(h, svg, [[60, 70, 150, 110], [150, 110, 240, 60], [240, 60, 330, 110], [330, 110, 420, 70]], t + .4, t1, {per: 1.6, sync: false}); return m; };
  M.latency = (h, box, t, t1) => { const [x, y, w, hh, k0] = box, m = panel(h, x, y, w, hh, false, k0);
    let s = `<rect x="34" y="44" width="110" height="56" rx="14" fill="rgba(255,255,255,.12)" stroke="${C.l}" stroke-width="2"/><text x="89" y="80" text-anchor="middle" font-size="22" font-weight="600" fill="#fff">Request</text>`;
    s += `<rect x="${w - 144}" y="34" width="110" height="76" rx="12" fill="${C.b}" stroke="#fff" stroke-width="2"/><line x1="${w - 128}" y1="58" x2="${w - 50}" y2="58" stroke="#fff" stroke-width="3"/><line x1="${w - 128}" y1="78" x2="${w - 50}" y2="78" stroke="#fff" stroke-width="3"/><line x1="${w - 128}" y1="96" x2="${w - 80}" y2="96" stroke="#fff" stroke-width="3"/>`;
    s += `<line x1="150" y1="64" x2="${w - 150}" y2="64" stroke="${C.l}" stroke-width="2" stroke-dasharray="6 6" opacity=".6"/><line x1="${w - 150}" y1="82" x2="150" y2="82" stroke="${C.l}" stroke-width="2" stroke-dasharray="6 6" opacity=".6"/>`;
    s += `<rect x="34" y="122" width="${w - 68}" height="14" rx="7" fill="rgba(255,255,255,.15)"/><rect class="bar" x="34" y="122" width="0" height="14" rx="7" fill="${C.g}"/><line x1="${34 + (w - 68) * .72}" y1="114" x2="${34 + (w - 68) * .72}" y2="144" stroke="#fff" stroke-width="3"/><text x="${34 + (w - 68) * .72 + 8}" y="112" font-size="18" font-weight="600" fill="#fff">target</text>`;
    s += `<text x="${w / 2}" y="${hh - 18}" text-anchor="middle" font-size="24" font-weight="600" fill="#fff">Response time under load</text>`;
    const svg = addSvg(m, w, hh, s); show(m, t - .2, .4); const bar = svg.querySelector('.bar');
    packets(h, svg, [[150, 64, w - 150, 64]], t + .3, t1, {per: 1.4, sync: true, r: 7}); packets(h, svg, [[w - 150, 82, 150, 82]], t + 1, t1, {per: 1.4, sync: true, r: 7, col: C.g});
    TL.fromTo(bar, {attr: {width: 0}}, {attr: {width: (w - 68) * .58}, duration: 1.6, ease: 'power2.out'}, t + .5); h.sfx(t + .5, 'sweep', .5); return m; };

  // ---- f14: the basics as three small scenes ----
  M.access = (h, box, t) => { const [x, y, w, hh, k0] = box, m = panel(h, x, y, w, hh, false, k0);
    let s = `<line x1="${w / 2}" y1="20" x2="${w / 2}" y2="${hh - 50}" stroke="${C.l}" stroke-width="5" opacity=".7"/>`;
    s += `<g class="a"><rect x="24" y="30" width="130" height="48" rx="24" fill="${C.b}" stroke="#fff" stroke-width="2"/><text x="89" y="62" text-anchor="middle" font-size="22" font-weight="600" fill="#fff">Analyst</text></g><text class="ok" x="${w - 30}" y="64" text-anchor="end" font-size="30" font-weight="700" fill="${C.g}">✓</text>`;
    s += `<g class="b"><rect x="24" y="96" width="130" height="48" rx="24" fill="rgba(255,255,255,.12)" stroke="${C.l}" stroke-width="2"/><text x="89" y="128" text-anchor="middle" font-size="22" font-weight="600" fill="#fff">No role</text></g><text class="no" x="${w / 2 + 16}" y="130" font-size="24" font-weight="700" fill="${C.o}">✕ Blocked</text>`;
    s += `<text x="${w / 2}" y="${hh - 16}" text-anchor="middle" font-size="22" font-weight="600" fill="#fff">Only the right roles get in</text>`;
    const svg = addSvg(m, w, hh, s); show(m, t - .2, .4); TL.fromTo(svg.querySelector('.a'), {x: 0}, {x: w - 200, duration: 1, ease: 'power2.inOut'}, t + .2); show(svg.querySelector('.ok'), t + 1.15, .3); TL.fromTo(svg.querySelector('.b'), {x: 0}, {x: w / 2 - 168, duration: .7, ease: 'power2.out'}, t + .6); show(svg.querySelector('.no'), t + 1.3, .25); h.sfx(t + 1.3, 'alert', .5); return m; };
  M.encrypt = (h, box, t) => { const [x, y, w, hh, k0] = box, m = panel(h, x, y, w, hh, false, k0), plain = 'Customer 48213', ciph = '9f#K2a!x7Q%mZ';
    let s = `<text class="tx" x="${w / 2}" y="78" text-anchor="middle" font-family="Menlo,Consolas,monospace" font-size="27" fill="#fff">${plain}</text><text x="${w / 2}" y="${hh - 16}" text-anchor="middle" font-size="22" font-weight="600" fill="#fff">Readable only with the key</text>`;
    s += `<g class="lk"><rect x="${w / 2 - 22}" y="104" width="44" height="34" rx="6" fill="${C.o}"/><path d="M${w / 2 - 13} 104v-10a13 13 0 0 1 26 0v10" stroke="${C.o}" stroke-width="5" fill="none"/></g>`;
    const svg = addSvg(m, w, hh, s), tx = svg.querySelector('.tx'); show(m, t - .2, .4); const o = {v: 0};
    TL.fromTo(o, {v: 0}, {v: 1, duration: 1.1, ease: 'none', onUpdate: () => { const n = Math.round(o.v * plain.length); tx.textContent = ciph.slice(0, n) + plain.slice(n); tx.setAttribute('fill', o.v > .5 ? C.l : '#fff'); }}, t + .5); grow(svg.querySelector('.lk'), t + 1.5, .35, .5); h.sfx(t + .5, 'type', .6); return m; };
  M.audit = (h, box, t) => { const [x, y, w, hh, k0] = box, m = panel(h, x, y, w, hh, false, k0), R = ['Record viewed', 'Query run', 'Data changed'];
    let s = `<line x1="40" y1="30" x2="40" y2="${hh - 50}" stroke="${C.l}" stroke-width="3" opacity=".6"/>` + R.map((r, k) => `<g class="r"><circle cx="40" cy="${42 + k * 40}" r="9" fill="${k === 2 ? C.o : C.b}" stroke="#fff" stroke-width="2"/><text x="64" y="${50 + k * 40}" font-size="23" font-weight="600" fill="#fff">${r}</text><text x="${w - 24}" y="${50 + k * 40}" text-anchor="end" font-size="20" fill="${C.l}">logged</text></g>`).join('');
    s += `<text x="${w / 2}" y="${hh - 16}" text-anchor="middle" font-size="22" font-weight="600" fill="#fff">Every action on the record</text>`;
    const svg = addSvg(m, w, hh, s); show(m, t - .2, .4); q(svg, '.r').forEach((r, k) => { TL.fromTo(r, {opacity: 0, x: -20}, {opacity: 1, x: 0, duration: .4, ease: 'power2.out'}, t + .3 + k * .45); h.sfx(t + .3 + k * .45, 'tick', .5); }); return m; };

  // ---- f17: the three customer stories, drawn inside each card in place of the static icon ----
  M.bank = (h, box, t, tf) => { const [x, y, w, hh] = box, m = h.mini(x, y, w, hh); sd = 71; const P = []; while (P.length < 16) { const p = [20 + rnd() * (w - 40), 16 + rnd() * (hh - 32)]; if (!P.some(qq => Math.hypot(qq[0] - p[0], qq[1] - p[1]) < 52)) P.push(p); }
    const E = knn(P, 2), bad = 9; let s = E.map(([a, b]) => `<line x1="${P[a][0].toFixed(0)}" y1="${P[a][1].toFixed(0)}" x2="${P[b][0].toFixed(0)}" y2="${P[b][1].toFixed(0)}" stroke="${C.l}" stroke-width="2.5" opacity=".5"/>`).join('');
    s += P.map((p, k) => `<circle class="${k === bad ? 'bad' : 'n'}" cx="${p[0].toFixed(0)}" cy="${p[1].toFixed(0)}" r="${k === bad ? 12 : 8}" fill="${C.b}" stroke="#fff" stroke-width="2"/>`).join('') + `<circle class="ring" cx="${P[bad][0].toFixed(0)}" cy="${P[bad][1].toFixed(0)}" r="26" fill="none" stroke="${C.o}" stroke-width="4"/>`;
    const svg = addSvg(m, w, hh, s); q(svg, 'circle.n,circle.bad').forEach((c, k) => grow(c, t + k * .04, .35)); q(svg, 'line').forEach((l, k) => show(l, t + .3 + k * .02, .3, .5));
    packets(h, svg, E.map(([a, b]) => [...P[a], ...P[b]]), t + .6, h.t1, {per: 1.1, r: 4, col: '#fff'}); color(svg.querySelector('.bad'), tf, 'fill', C.o); grow(svg.querySelector('.ring'), tf, .4, 1.6); h.sfx(tf, 'alert', .6); return m; };
  M.jlr = (h, box, t, t3, t45) => { const [x, y, w, hh] = box, m = h.mini(x, y, w, hh), bw = w - 40;
    let s = `<rect x="20" y="70" width="${bw}" height="34" rx="17" fill="rgba(255,255,255,.12)" stroke="${C.l}" stroke-width="2"/><rect class="bar" x="20" y="70" width="${bw}" height="34" rx="17" fill="${C.b}"/>`;
    for (let k = 0; k <= 21; k++) s += `<line class="dy" x1="${20 + bw * k / 21}" y1="112" x2="${20 + bw * k / 21}" y2="${k % 7 ? 122 : 132}" stroke="${C.l}" stroke-width="2" opacity=".7"/>`;
    s += `<text class="w3" x="20" y="52" font-size="28" font-weight="700" fill="#fff">3 weeks</text><text class="m45" x="20" y="52" font-size="28" font-weight="700" fill="${C.o}">45 min</text>`;
    const svg = addSvg(m, w, hh, s), bar = svg.querySelector('.bar'); show(svg.querySelector('.w3'), t3 - .2); TL.fromTo(bar, {attr: {width: 0}}, {attr: {width: bw}, duration: .8, ease: 'power2.out'}, t3 - .2); q(svg, '.dy').forEach((l, k) => show(l, t3 - .2 + k * .03, .2, .7));
    hide(svg.querySelector('.w3'), t45 - .1, .2); show(svg.querySelector('.m45'), t45 + .05, .3); TL.fromTo(bar, {attr: {width: bw, fill: C.b}}, {attr: {width: 40, fill: C.o}, duration: .9, ease: 'power3.inOut', immediateRender: false}, t45 - .15); h.sfx(t45, 'sweep', .7); show(m, t, .3); return m; };
  M.xandr = (h, box, t, t15) => { const [x, y, w, hh] = box, m = h.mini(x, y, w, hh), cx = w / 2, cy = hh / 2, P = [];
    for (let k = 0; k < 15; k++) { const a = k / 15 * 6.283 + .2; P.push([cx + Math.cos(a) * (w / 2 - 22), cy + Math.sin(a) * (hh / 2 - 16)]); }
    let s = P.map(p => `<line x1="${cx}" y1="${cy}" x2="${p[0].toFixed(0)}" y2="${p[1].toFixed(0)}" stroke="${C.o}" stroke-width="2.5" opacity=".8"/>`).join('') + P.map(p => `<circle class="pp" cx="${p[0].toFixed(0)}" cy="${p[1].toFixed(0)}" r="10" fill="${C.b}" stroke="#fff" stroke-width="2"/>`).join('') + `<circle class="hub" cx="${cx}" cy="${cy}" r="20" fill="${C.o}" stroke="#fff" stroke-width="3"/>`;
    const svg = addSvg(m, w, hh, s); q(svg, '.pp').forEach((c, k) => grow(c, t + k * .05, .35)); q(svg, 'line').forEach((l, k) => draw(l, t15 - .3 + k * .04, .4)); grow(svg.querySelector('.hub'), t15 - .4, .4); h.sfx(t15, 'confirm', .6); return m; };

  window.MINI = Object.assign(M, {show, hide, grow, draw, color, packets, panel, label, addSvg, C});
})();
