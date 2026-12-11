/* Script 3 helpers on top of the Script 5 library (lib.js). Rules from ../../../LESSONS.md are marked [L n.n]. */
Object.assign(P, {
 shield: '<path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
 doc: '<path d="M6 2.5h8l4 4v15H6z"/><path d="M14 2.5v4h4M9 12h6M9 16h6"/>',
 user: '<circle cx="12" cy="7.5" r="4"/><path d="M4 21c.8-4.4 4-7 8-7s7.2 2.6 8 7"/>',
 gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M5.5 18.5l2.1-2.1M16.4 7.6l2.1-2.1"/>',
 db: '<ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/>',
 api: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M8 10l-2.5 2L8 14M16 10l2.5 2-2.5 2M13 9l-2 6"/>',
 cart: '<path d="M3 4h2.5l2.2 10.5h10l2-7.5H7"/><circle cx="9.5" cy="19" r="1.4"/><circle cx="16.5" cy="19" r="1.4"/>',
 refund: '<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4.5v4h4"/><path d="M12 8.5v7M10 10.6c0-1 4-1.2 4 .4s-4 .8-4 2.4 4 1.400 4 .4"/>',
 users: '<circle cx="9" cy="8" r="3.4"/><path d="M2.5 20c.6-3.6 3.2-5.8 6.500-5.800s5.900 2.200 6.500 5.800"/><path d="M16 4.800a3.400 3.400 0 0 1 0 6.400M18 14.600c1.900.8 3.100 2.600 3.500 5.400"/>',
 flag: '<path d="M5 21V4"/><path d="M5 4.500h12l-2.500 4 2.500 4H5"/>',
 lock: '<rect x="5" y="10.500" width="14" height="10" rx="2"/><path class="shk" d="M8 10.500V7.500a4 4 0 0 1 8 0v3"/>',
 bolt: '<path d="M13 2.500L5 13.500h6l-1 8 8-11h-6z"/>',
 play: '<path d="M8 5.500v13l11-6.500z"/>',
 block: '<circle cx="12" cy="12" r="8.500"/><path d="M6 6l12 12"/>',
 warn: '<path d="M12 3l9.500 17h-19z"/><path d="M12 10v4M12 17.500v.500"/>',
});
const MONO = "font-family:'JetBrains Mono','DejaVu Sans Mono',monospace";
/* a spoken word inside beat b of this station (stations can hold several VO beats) */
function atb(b, token, n = 1, fb) {
  const k = token.toLowerCase(); let c = 0;
  for (const x of window.W) if (x.b === b && x.w.toLowerCase().replace(/[^a-z0-9%-]/g, '').startsWith(k) && ++c === n) return x.t;
  console.warn('word not found', b, token); return fb ?? (window.BEATS[b] || 0) + 1;
}
function fadeIn(el, t, d = .4) { tl.fromTo(el, {opacity: 0}, {opacity: 1, duration: d, ease: 'sine.out'}, t); return el; }
function fadeOut(el, t, d = .4, to = {}) { tl.to(el, Object.assign({opacity: 0, duration: d, ease: 'sine.in'}, to), t); return el; }
/* opaque cards: 'dk' on dark and blue grounds (dark from the first frame [L 1.4]), 'lt' on light grounds */
function box(x, y, w, html, kind = 'dk', style = '', opt = {}) { return W_(`<div class="${kind}" style="position:relative;width:${w}px;${style}">${html}</div>`, x, y, opt); }
/* graph node chip, centred on (cx, cy). Fully opaque so no line can read through it [L 1.3] */
function gnode(cx, cy, ic, label, sub = '', opt = {}) {
  const col = opt.dark ? '#bfe6ff' : '#1f6fa3';
  const w = W_(`<div class="gn ${opt.dark ? 'gnd' : ''}" style="${opt.style || ''}"><div class="ic">${icon(ic, 24, opt.icol || col, 2)}</div><div><div class="t">${label}</div>${sub ? `<div class="sub">${sub}</div>` : ''}</div></div>`, cx, cy, opt);
  gsap.set(w, {xPercent: -50, yPercent: -50}); w.card = w.in.firstElementChild; w.cx = cx; w.cy = cy; return w;
}
/* curved or straight edge as an svg path with a soft glow copy; draw() trims it on, flow() keeps light packets travelling on it [L 1.6] */
function gedge(svg, d, col = BLUE, w = 3.5, opt = {}) {
  const glow = svgPath(svg, d, col, w * 3.4, .16), p = svgPath(svg, d, col, w, 1); if (opt.dash) { p.setAttribute('stroke-dasharray', opt.dash); }
  const o = {p, glow, d,
    draw(t, dur = .5, ease = 'power2.inOut') {
      if (opt.dash) { tl.fromTo([p, glow], {opacity: 0}, {opacity: (i) => i ? .16 : 1, duration: dur, ease}, t); }
      else { [p, glow].forEach(q => trim(q, t, dur, ease)); }
      return o; },
    flow(t0, t1, every = 1.6, col2 = '#ffffff', r = 5) {
      const c = svgDot(svg, 0, 0, r, col2, 0); c.style.filter = `drop-shadow(0 0 6px ${col2})`;
      const L = p.getTotalLength(), n = Math.max(1, Math.floor((t1 - t0) / every));
      for (let i = 0; i < n; i++) { const s = {u: 0}; tl.fromTo(s, {u: 0}, {u: 1, duration: every * .7, ease: 'sine.inOut', immediateRender: false, onUpdate: () => { const q = p.getPointAtLength(L * s.u); c.setAttribute('cx', q.x); c.setAttribute('cy', q.y); c.setAttribute('opacity', Math.sin(Math.PI * s.u)); }}, t0 + i * every); }
      tl.set(c, {attr: {opacity: 0}}, t0 + n * every);
      return o; }};
  return o;
}
/* ground change inside one station: a full-frame layer under the network and the stage, revealed from a point (same look as the film plates) */
function groundTo(theme, t, d, cx, cy) {
  const g = node(`<div class="gov ${theme}" style="--r:0;--cx:${cx}px;--cy:${cy}px;display:none"><div style="position:absolute;left:900px;top:-200px;width:1500px;height:1500px;border-radius:50%;background:radial-gradient(circle,${theme === 'dark' ? 'rgba(67,164,220,.30)' : 'rgba(140,205,242,.40)'} 0%,transparent 68%)" class="gb"></div></div>`, SC.bg);
  const M = 'radial-gradient(circle at var(--cx) var(--cy),#000 calc(var(--r) * 1px - 560px),transparent calc(var(--r) * 1px))';
  const R = Math.hypot(Math.max(cx, 1920 - cx), Math.max(cy, 1080 - cy)) + 640;
  tl.set(g, {display: 'block', webkitMaskImage: M, maskImage: M}, Math.max(0, t - .02));
  tl.fromTo(g, {'--r': 0}, {'--r': R, duration: d, ease: 'sine.inOut', immediateRender: false}, t);
  tl.set(g, {webkitMaskImage: 'none', maskImage: 'none'}, t + d + .02);
  tl.fromTo(g.querySelector('.gb'), {x: 0, y: 0}, {x: -420, y: 260, duration: 40, ease: 'sine.inOut'}, t);
  g.close = (t2, d2, x2, y2) => {   // the old ground comes back from a point: this layer opens a growing hole
    const M2 = 'radial-gradient(circle at var(--cx) var(--cy),transparent calc(var(--r) * 1px - 560px),#000 calc(var(--r) * 1px))';
    const R2 = Math.hypot(Math.max(x2, 1920 - x2), Math.max(y2, 1080 - y2)) + 640;
    tl.set(g, {'--cx': x2 + 'px', '--cy': y2 + 'px', '--r': 0, webkitMaskImage: M2, maskImage: M2}, t2 - .02);
    tl.fromTo(g, {'--r': 0}, {'--r': R2, duration: d2, ease: 'sine.inOut', immediateRender: false}, t2);
    tl.set(g, {display: 'none'}, t2 + d2 + .02);
  };
  return g;
}
/* a mouse cursor */
function cursor(x, y) { const c = W_(`<svg style="position:static" width="44" height="44" viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.500 4 7-2.500 1.300-3.800-7L6 18z" fill="#fff" stroke="#0a2647" stroke-width="1.300" stroke-linejoin="round"/></svg>`, x, y, {z: 60}); return c; }
/* small idle glow breathing on a card so holds are never dead [L 1.6] */
function breathe(el, t0, t1, col = '67,164,220', per = 2.4) {
  const n = Math.max(1, Math.round((t1 - t0) / per));
  tl.fromTo(el, {filter: `drop-shadow(0 0 0px rgba(${col},0))`}, {filter: `drop-shadow(0 0 18px rgba(${col},.75))`, duration: per / 2, ease: 'sine.inOut', repeat: n * 2 - 1, yoyo: true, immediateRender: false}, t0);
}
/* the evidence trail as a small diagram (stations 7 and 8): Alert - API - DB, Change above DB, three branches. Edges first, dots on top.
   returns {dots, edges, order} ; order = the sequence in which a replay re-lights it */
function miniTrail(svg, x, y, w, h, opt = {}) {
  const P = {A: [.06, .62], P: [.28, .62], D: [.52, .62], C: [.52, .16], K: [.9, .22], R: [.94, .62], M: [.9, .95]}, q = k => [x + P[k][0] * w, y + P[k][1] * h];
  const col = opt.col || '#7cc4ee', seg = [['A', 'P'], ['P', 'D'], ['C', 'D'], ['D', 'K'], ['D', 'R'], ['D', 'M']];
  const edges = seg.map(([a, b]) => { const A = q(a), Bq = q(b), mx = (A[0] + Bq[0]) / 2; return gedge(svg, a === 'D' && b !== 'R' ? `M${A} C${mx},${A[1]} ${mx},${Bq[1]} ${Bq}` : `M${A} L${Bq}`, b === 'M' ? ORANGE : col, opt.w || 3.5); });
  const dots = {}; Object.keys(P).forEach(k => { const [cx, cy] = q(k), c = svgDot(svg, cx, cy, opt.r || 10, opt.fill || '#0b2545'); c.setAttribute('stroke', k === 'M' ? ORANGE : col); c.setAttribute('stroke-width', 3.5); dots[k] = c; });
  const out = {dots, edges, q, order: [['A', null], ['P', 0], ['D', 1], ['C', 2], ['K', 3], ['R', 4], ['M', 5]]};
  if (opt.labels) {   /* v5 (client 10 Dec): the SAME labelled evidence trail as steps 1-5, with the policy check and the open Refunds question */
    const NS = 'http://www.w3.org/2000/svg', fs = opt.fs || 19;
    const tx = (X, Y, s, anc, fill, size = fs, wt = 600) => { const t = document.createElementNS(NS, 'text'); t.textContent = s; t.setAttribute('x', X); t.setAttribute('y', Y); t.setAttribute('text-anchor', anc); t.setAttribute('fill', fill); t.setAttribute('font-size', size); t.setAttribute('font-weight', wt); t.setAttribute('font-family', 'Urbane,sans-serif'); svg.appendChild(t); return t; };
    const L = {A: ['Alert', 0, 32, 'middle'], P: ['Payments API', 0, 32, 'middle'], D: ['DB cluster', -6, 32, 'middle'], C: ['Change #4471', -18, 6, 'end'], K: ['Checkout', 4, -18, 'end'], R: ['Refunds', 14, -18, 'end'], M: ['12 premium accounts', -20, 6, 'end']};
    out.labels = {}; Object.keys(L).forEach(k => { const [cx, cy] = q(k), [s, dx, dy, anc] = L[k]; out.labels[k] = tx(cx + dx, cy + dy, s, anc, k === 'M' ? '#ffc79a' : '#e6f4ff'); });
    const [rx, ry] = q('R'); dots.R.setAttribute('stroke', ORANGE); dots.R.setAttribute('stroke-dasharray', '5 4');
    out.flag = tx(rx + 14, ry + 30, '? not confirmed', 'end', ORANGE, fs - 2, 700);
    const [ax] = q('A'), py = y + h * .95, g = document.createElementNS(NS, 'g');
    g.innerHTML = `<rect x="${ax - 14}" y="${py - 17}" width="296" height="36" rx="17" fill="rgba(34,181,115,.16)" stroke="${GREEN}" stroke-width="1.5"/><text x="${ax + 2}" y="${py + 6}" font-family="Urbane,sans-serif" font-size="${fs - 1}" font-weight="700" fill="#7be0b0">\u2713 Policy check \u00b7 rollback-001</text>`;
    svg.appendChild(g); out.pill = g;
  }
  return out;
}
/* ---------- v2 station camera (Pushpam 30 Nov: zoom to each new card, follow the line, slow pull back; refs = pin clips) ----------
   camPath([[t, fx, fy, s, ease?], ...]) : at time t the point (fx, fy) of the station sits in the middle of the frame at zoom s.
   Sequential keys, one eased move between each pair; two equal keys = a hold. #world and #front move together, so text travels with the cards.
   The film-long background network counter-moves a little (subject grows, background recedes = the dolly-zoom feel). */
window.NETKEYS = window.NETKEYS || [];
function camPath(keys) {
  /* v3 (Pushpam 30 Nov, v2 review: "easy ease on every camera move", "camera must never stop"): ONE smooth curve through all keys
     (monotone cubic: eases in and out of every stop, glides through the keys in between without stopping, never overshoots),
     plus a very slow breathing zoom so even a hold is never a still frame. The camera is a pure function of time. */
  const els = [$('#world'), $('#front')]; gsap.set(els, {transformOrigin: '0 0'});
  for (let i = 1; i < keys.length; i++) if (keys[i][0] < keys[i - 1][0] + .12) keys[i][0] = keys[i - 1][0] + .12;
  SC.cam = keys;
  const n = keys.length, t = keys.map(k => k[0]);
  const ch = [keys.map(k => 960 - k[1] * k[3]), keys.map(k => 540 - k[2] * k[3]), keys.map(k => k[3])];
  /* v3b (Pushpam 30 Nov 22:33 UTC, refs): when the camera is pushed in it also TILTS in 3D (rotate Y / X about the point it looks at), so close
     shots are seen a little from the side; it levels out again on the full slate. Auto from zoom + side of frame; a key may give its own [.., ease, ry, rx]. */
  const tw = k => Math.max(0, Math.min(1, (k[3] - 1.12) / .45));
  ch.push(keys.map(k => k[5] !== undefined ? k[5] : -12 * tw(k) * Math.tanh((k[1] - 960) / 330)), keys.map(k => k[6] !== undefined ? k[6] : 7 * tw(k)));
  const camEl = $('#cam');
  const sl = ch.map(v => { const d = [], m = new Array(n).fill(0); for (let i = 0; i < n - 1; i++) d.push((v[i + 1] - v[i]) / (t[i + 1] - t[i]));
    for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]); return m; });
  const val = (c, T) => { if (T <= t[0]) return ch[c][0]; if (T >= t[n - 1]) return ch[c][n - 1]; let i = 0; while (T > t[i + 1]) i++;
    const h = t[i + 1] - t[i], u = (T - t[i]) / h, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * ch[c][i] + (u3 - 2 * u2 + u) * h * sl[c][i] + (-2 * u3 + 3 * u2) * ch[c][i + 1] + (u3 - u2) * h * sl[c][i + 1]; };
  const at_ = T => { const m = 1 + .016 * (.5 - .5 * Math.cos(T * 6.2832 / 10)); const x = val(0, T), y = val(1, T), s = val(2, T);
    return {x: 960 - (960 - x) * m, y: 540 - (540 - y) * m, scale: s * m}; };
  const netAt = T => { const c = at_(T), fx = (960 - c.x) / c.scale, fy = (540 - c.y) / c.scale; return {scale: 1 - (c.scale - 1) * .09, x: (960 - fx) * .07, y: (540 - fy) * .07}; };
  const tilt = T => { const c = at_(T); gsap.set(camEl, {rotationY: val(3, T), rotationX: val(4, T), transformOrigin: `${(960 - c.x) / c.scale}px ${(540 - c.y) / c.scale}px`}); };
  gsap.set(els, at_(t[0])); tilt(t[0]);
  const D = t[n - 1] - t[0];
  tl.to({p: 0}, {p: 1, duration: D, ease: 'none', onUpdate() { const T = t[0] + this.progress() * D; gsap.set(els, at_(T)); tilt(T); }}, t[0]);
  window.NETKEYS.push({t: window.T0 + t[0], d: D, fn: p => netAt(t[0] + p * D)});
}
/* camera shake when something lands: a short damped rattle on the 3D camera layer */
function shake(t, amp = 12, d = .42) {
  const c = $('#cam'), n = 7, kf = [];
  for (let i = 1; i <= n; i++) { const k = (1 - i / n) ** 1.6 * amp * (i % 2 ? 1 : -1); kf.push({x: k * (i % 3 ? 1 : -.6), y: -k * .7, duration: d / n, ease: 'sine.inOut'}); }
  kf[n - 1] = {x: 0, y: 0, duration: d / n, ease: 'sine.out'};
  tl.to(c, {keyframes: kf}, t); cue(t, 'thump', .45);
}
