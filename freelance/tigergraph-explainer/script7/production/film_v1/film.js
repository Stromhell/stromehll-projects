// TigerGraph Script 7 film engine v1. One page, one 3D world (#WORLD), one camera on one smooth curve, one GSAP master timeline.
// Stations = the 20 storyboard frames placed in space by gen_film.py. Scenes (cues.js) only add: element cues + camera keys.
(function () {
  const P = 1700, OX = 960, OY = 453.6, R = Math.PI / 180;
  const S = window.STN, DUR = window.DURATION, TL = gsap.timeline({paused: true});
  const KEYS = [], SHK = [], FL = [], LIVE = [], CUES = [], SCN = {}, RAIL = [];
  const $ = id => document.getElementById(id), cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const ss = x => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
  const rot = (v, ry, rx) => { let [x, y, z] = v; const a = ry * R, b = rx * R; [y, z] = [y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; [x, z] = [x * Math.cos(a) + z * Math.sin(a), -x * Math.sin(a) + z * Math.cos(a)]; return [x, y, z]; };
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  function helper(s, i) {
    const el = $('st' + s.id.slice(1)), h = {el, s, i, t0: s.t0, t1: s.t1, end: s.t1 - s.rest, A: s.t0 + .7, E: s.t1 - s.rest + .15};
    const mark = e => { e._a = 1; e.classList.add('an'); return e; };
    h.c = p => { const k = String(p).split('.').map(Number); let e = el.children[k[0] - 1]; for (let j = 1; j < k.length; j++) e = e && e.children[k[j]]; if (!e) console.log('[missing]', s.id, p); return e; };
    h.q = (sel, root) => [...(root || el).querySelectorAll(sel)];
    h.at = (w, n = 0, off = 0) => { const m = s.words.filter(x => x[0].startsWith(w)); if (!m[n]) { console.log('[word?]', s.id, w, n); return s.t0 + 1 + off; } return s.t0 + m[n][1] + off; };
    const px = v => v + 'px';
    h.inn = (e, t, o = {}) => { if (!e) return; mark(e); const op = e._op ?? (e._op = parseFloat(getComputedStyle(e).opacity)); TL.fromTo(e, {opacity: 0, '--tx': px(o.x ?? 0), '--ty': px(o.y ?? 80), '--tz': px(o.z ?? -280), '--sc': o.s ?? .86, '--rt': (o.r ?? 0) + 'deg'}, {opacity: op, '--tx': '0px', '--ty': '0px', '--tz': '0px', '--sc': 1, '--rt': '0deg', duration: o.d ?? .95, ease: o.e ?? 'power3.out'}, t); if (o.f !== 0) h.float(e, t + .5, o.f || 5); return e; };
    h.pop = (e, t, o = {}) => { if (!e) return; mark(e); const op = e._op ?? (e._op = parseFloat(getComputedStyle(e).opacity)); TL.fromTo(e, {opacity: 0, '--sc': o.s ?? .2}, {opacity: op, '--sc': 1, duration: o.d ?? .55, ease: o.e ?? 'back.out(2.2)'}, t); return e; };
    h.fade = (e, t, d = .5, to) => { if (!e) return; e._a = 1; const op = to ?? e._op ?? (e._op = parseFloat(getComputedStyle(e).opacity)); TL.fromTo(e, {opacity: 0}, {opacity: op, duration: d, ease: 'power1.out'}, t); return e; };
    h.split = e => { const out = []; const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const parts = c.textContent.split(/(\s+)/), f = document.createDocumentFragment(); parts.forEach(p => { if (!p) return; if (/^\s+$/.test(p)) f.appendChild(document.createTextNode(p)); else { const w = document.createElement('span'); w.className = 'w an'; w.textContent = p; f.appendChild(w); out.push(w); } }); n.replaceChild(f, c); } else if (c.tagName !== 'BR' && c.tagName !== 'svg') walk(c); }); }; walk(e); e._a = 1; return out; };
    // kinetic type: words rise out of a blur, one after another (or at given times)
    h.kin = (e, t, o = {}) => { if (!e) return []; const ws = h.split(e); ws.forEach((w, k) => TL.fromTo(w, {opacity: 0, '--ty': px(o.y ?? 44), '--sc': o.s ?? .9, filter: 'blur(12px)'}, {opacity: 1, '--ty': '0px', '--sc': 1, filter: 'blur(0px)', duration: o.d ?? .55, ease: 'power3.out'}, Array.isArray(t) ? t[Math.min(k, t.length - 1)] + (k >= t.length ? (k - t.length + 1) * .08 : 0) : t + k * (o.gap ?? .085))); return ws; };
    h.wipe = (e, t, o = {}) => { if (!e) return; e._a = 1; const m = '-70px', f = {r: `inset(${m} 100% ${m} ${m})`, l: `inset(${m} ${m} ${m} 100%)`, u: `inset(100% ${m} ${m} ${m})`, d: `inset(${m} ${m} 100% ${m})`}[o.dir || 'r']; TL.fromTo(e, {clipPath: f}, {clipPath: `inset(${m} ${m} ${m} ${m})`, duration: o.d ?? .7, ease: o.e ?? 'power2.inOut'}, t); return e; };
    h.draw = (e, t, d = .7, ease = 'power2.inOut') => { if (!e) return; e._a = 1; e.setAttribute('pathLength', 1); e.style.strokeDasharray = '1 1'; TL.fromTo(e, {strokeDashoffset: 1}, {strokeDashoffset: 0, duration: d, ease}, t); return e; };
    h.flow = (e, t, d = .6) => { if (!e) return; h.fade(e, t, d); LIVE.push({i, fn: T => { e.style.strokeDashoffset = -(T * 34) % 160; }}); };
    h.float = (e, t, ay = 5, o = {}) => { e.classList.add('an'); FL.push({i, e, t, ay, ax: o.ax || 0, az: o.az || 0, sp: o.sp || (.9 + rnd() * .5), ph: rnd() * 6.28}); };
    h.count = (e, t, a, b, fmt, d = 1.1) => { const o = {v: a}; TL.fromTo(o, {v: a}, {v: b, duration: d, ease: 'power2.out', onUpdate: () => { e.textContent = fmt(o.v); }}, t); };
    h.to = (e, v, t) => { if (e) TL.to(e, v, t); };
    h.fromTo = (e, a, b, t) => { if (e) { e._a = 1; TL.fromTo(e, a, b, t); } };
    h.live = fn => LIVE.push({i, fn});
    // camera key: look at (fx,fy) of this station's 1920x1080 frame, pushed in by d px, orbit offsets ry/rx in degrees
    h.cam = (t, fx = 960, fy = 540, d = 0, ry, rx) => { const v = rot([fx - OX, fy - OY, 0], s.ry, s.rx); if (ry === undefined) ry = d > 120 ? (fx - 960) / 960 * 7 : (fx - 960) / 960 * 2.5; if (rx === undefined) rx = d > 120 ? -(fy - 540) / 540 * 4.5 : 0; KEYS.push({t, v: [s.pos[0] + v[0], s.pos[1] + v[1], s.pos[2] + v[2], s.ry + ry, s.rx + rx, d], id: s.id}); };
    // frame a set of elements: m = share of the frame their union may fill; the union is centred on screen, never cropped
    h.fr = (t, els, m = .8, ry = 0, rx = 0, o = {}) => { const bs = [].concat(els).filter(Boolean).map(e => BOX.get(e)).filter(b => b && b[2] > b[0]); if (!bs.length) return h.cam(t, 960, 540, 0, ry, rx); const l = Math.min(...bs.map(b => b[0])), tp = Math.min(...bs.map(b => b[1])), r = Math.max(...bs.map(b => b[2])), bt = Math.max(...bs.map(b => b[3])); const k = Math.max(.8, Math.min(o.max ?? 1.7, 1920 * m / (r - l), 1080 * m / (bt - tp))); h.cam(t, (l + r) / 2 + (o.dx || 0), (tp + bt) / 2 - (540 - OY) / k + (o.dy || 0), P * (1 - 1 / k), ry, rx); };
    h.shake = (t, amp = 9) => SHK.push({t, amp});
    h.sfx = (t, name, g = 1) => CUES.push({t: +t.toFixed(3), name, g});
    return h;
  }

  function pchip(xs, ys) { // monotone cubic through all keys: eases into and out of every stop, glides through the rest
    const n = xs.length, d = [], m = new Array(n);
    for (let i = 0; i < n - 1; i++) d[i] = (ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]);
    m[0] = 0; m[n - 1] = 0;
    for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (() => { const w1 = 2 * (xs[i + 1] - xs[i]) + (xs[i] - xs[i - 1]), w2 = (xs[i + 1] - xs[i]) + 2 * (xs[i] - xs[i - 1]); return (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]); })();
    return x => { if (x <= xs[0]) return ys[0]; if (x >= xs[n - 1]) return ys[n - 1]; let i = 0, j = n - 1; while (j - i > 1) { const k = (i + j) >> 1; if (xs[k] <= x) i = k; else j = k; } const hh = xs[i + 1] - xs[i], u = (x - xs[i]) / hh, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * ys[i] + (u3 - 2 * u2 + u) * hh * m[i] + (-2 * u3 + 3 * u2) * ys[i + 1] + (u3 - u2) * hh * m[i + 1]; };
  }

  function netTile(col, n, w, hgt, sw, op) { // seamless graph tile
    const pts = []; for (let k = 0; k < n; k++) pts.push([rnd() * w, rnd() * hgt, 2.2 + rnd() * 2.6]);
    let s = ''; const dd = (a, b) => { let dx = Math.abs(a[0] - b[0]), dy = Math.abs(a[1] - b[1]); dx = Math.min(dx, w - dx); dy = Math.min(dy, hgt - dy); return dx * dx + dy * dy; };
    pts.forEach((p, i) => { pts.map((q, j) => [dd(p, q), j]).sort((a, b) => a[0] - b[0]).slice(1, 4).forEach(([, j]) => { if (j < i) return; let q = pts[j].slice(); if (q[0] - p[0] > w / 2) q[0] -= w; if (p[0] - q[0] > w / 2) q[0] += w; if (q[1] - p[1] > hgt / 2) q[1] -= hgt; if (p[1] - q[1] > hgt / 2) q[1] += hgt; for (const [ox, oy] of [[0, 0], [w, 0], [-w, 0], [0, hgt], [0, -hgt]]) s += `<line x1="${(p[0] + ox).toFixed(0)}" y1="${(p[1] + oy).toFixed(0)}" x2="${(q[0] + ox).toFixed(0)}" y2="${(q[1] + oy).toFixed(0)}" stroke="${col}" stroke-width="${sw}" opacity="${op}"/>`; }); });
    pts.forEach(p => { s += `<circle cx="${p[0].toFixed(0)}" cy="${p[1].toFixed(0)}" r="${p[2].toFixed(1)}" fill="${col}" opacity="${Math.min(1, op * 2.1)}"/>`; });
    return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${hgt}">${s}</svg>`)}")`;
  }

  const BOX = new Map();
  let CAMF, NETS, PL, REV = [], EF = [];
  function build() {
    // storyboard boxes: every element's box as seen from its own station pose, measured before any tween touches it (used by h.fr)
    S.forEach((s, i) => { $('WORLD').style.transform = `rotateX(${-s.rx}deg) rotateY(${-s.ry}deg) translate3d(${-s.pos[0]}px,${-s.pos[1]}px,${-s.pos[2]}px)`; const k = 1920 / innerWidth, se = $('st' + s.id.slice(1)); se.style.display = 'block'; se.querySelectorAll('*').forEach(e => { const r = e.getBoundingClientRect(); BOX.set(e, [r.left * k, r.top * k, r.right * k, r.bottom * k]); }); se.style.display = ''; });
    $('WORLD').style.transform = '';
    const H = S.map(helper);
    S.forEach((s, i) => { const h = H[i], fn = SCN[s.id]; if (fn) fn(h); else { h.cam(h.A, 960, 540, -60); h.cam(h.E, 960, 540, 60); }
      [...h.el.children].forEach((c, k) => { if (!c._a) h.inn(c, s.t0 + .25 + k * .09); });
      if (i < S.length - 1) { const tr = S[i + 1].t0 + .7 - h.E, thru = /[FGZ]/.test(s.mv); [...h.el.children].forEach(c => TL.to(c, {opacity: 0, duration: tr * (thru ? .3 : .42), ease: 'power1.in'}, h.E + tr * (thru ? .12 : .5))); } });
    S.forEach((s, i) => [...H[i].el.children].forEach(c => { if (c.dataset.l === 'text') EF.push({i, e: c}); }));
    KEYS.sort((a, b) => a.t - b.t); for (let k = 1; k < KEYS.length; k++) if (KEYS[k].t - KEYS[k - 1].t < .05) { console.log('[cam keys too close]', KEYS[k].id, KEYS[k].t); KEYS[k].t = KEYS[k - 1].t + .05; }
    const xs = KEYS.map(k => k.t); CAMF = [0, 1, 2, 3, 4, 5].map(j => pchip(xs, KEYS.map(k => k.v[j])));
    // light rails: an orange line runs ahead of the camera from one station to the next (graph edge between two nodes)
    for (let i = 0; i < S.length - 1; i++) { const a = KEYS.filter(k => k.id === S[i].id).pop(), b = KEYS.find(k => k.id === S[i + 1].id); const vert = Math.abs(b.v[1] - a.v[1]) > 900, lift = rot(vert ? [-760, 0, 0] : [0, 330, 0], (a.v[3] + b.v[3]) / 2, 0), p1 = [0, 1, 2].map(j => a.v[j] + lift[j]), p2 = [0, 1, 2].map(j => b.v[j] + lift[j]), v = [0, 1, 2].map(j => p2[j] - p1[j]), L = Math.hypot(...v); const e = document.createElement('div'); e.className = 'rail'; e.innerHTML = '<i></i>'; e.style.width = L + 'px'; $('RAILS').appendChild(e); const g = document.createElement('div'); g.className = 'dust'; let dh = ''; const mid = (a.v[3] + b.v[3]) / 2, pts = []; for (let k = 0; k < 16; k++) { const u = .12 + .8 * rnd(), sx = (rnd() < .5 ? -1 : 1) * (560 + rnd() * 800), sy = (rnd() - .5) * 1100, o = rot([sx, sy, (rnd() - .5) * 500], mid, 0), q = [0, 1, 2].map(j => a.v[j] + v[j] * u + o[j]), r = 6 + rnd() * 9; pts.push(q); dh += `<i style="width:${r.toFixed(0)}px;height:${r.toFixed(0)}px;transform:translate3d(${q[0].toFixed(0)}px,${q[1].toFixed(0)}px,${q[2].toFixed(0)}px) rotateY(${mid}deg)"></i>`; } g.innerHTML = dh; $('RAILS').appendChild(g);
      RAIL.push({e, g, t0: a.t - .15, t1: b.t - .1, tf: `translate3d(${p1[0]}px,${p1[1]}px,${p1[2]}px) rotateY(${Math.atan2(-v[2], v[0]) / R}deg) rotateZ(${Math.asin(v[1] / L) / R}deg)`}); CUES.push({t: +(a.t).toFixed(3), name: 'travel', g: 1}); }
    // ground plates: one per theme, soft iris when the theme changes
    PL = {d: $('plD'), l: $('plL'), b: $('plB')};
    PL.d.querySelector('.n1').style.backgroundImage = netTile('#8fd3ff', 46, 1920, 1080, 1.5, .26); PL.d.querySelector('.n2').style.backgroundImage = netTile('#8fd3ff', 22, 2400, 1350, 2.2, .15);
    PL.l.querySelector('.n1').style.backgroundImage = netTile('#43a4dc', 46, 1920, 1080, 1.5, .30); PL.l.querySelector('.n2').style.backgroundImage = netTile('#43a4dc', 22, 2400, 1350, 2.2, .18);
    PL.b.querySelector('.n1').style.backgroundImage = netTile('#ffffff', 40, 1920, 1080, 1.5, .22);
    NETS = [...document.querySelectorAll('.nt')];
    for (let i = 1; i < S.length; i++) if (S[i].th !== S[i - 1].th) REV.push({i, t0: H[i - 1].E + .2, t1: S[i].t0 + .85});
    window.CUESBY = {1: CUES.sort((a, b) => a.t - b.t)}; window.KEYS = KEYS;
    seek(0); window.ready = true;
  }

  let CAM = {};
  function seek(t) {
    t = cl(t, 0, DUR); TL.time(t);
    const br = ss((DUR - 1.2 - t) / 2.2); let [x, y, z, a, b, d] = CAMF.map(f => f(t));
    d += 14 * Math.sin(t * .83) * br; a += .75 * Math.sin(t * .47 + 1) * br; b += .5 * Math.sin(t * .39 + 2) * br; x += 9 * Math.sin(t * .31) * br; y += 6 * Math.sin(t * .43 + .5) * br;
    for (const k of SHK) { const u = t - k.t; if (u > 0 && u < .6) { const e = Math.exp(-u * 8) * k.amp; x += e * Math.sin(u * 71); y += e * Math.cos(u * 59); a += e * .03 * Math.sin(u * 47); } }
    CAM = {x, y, z, a, b, d};
    $('WORLD').style.transform = `translateZ(${d.toFixed(2)}px) rotateX(${(-b).toFixed(3)}deg) rotateY(${(-a).toFixed(3)}deg) translate3d(${(-x).toFixed(2)}px,${(-y).toFixed(2)}px,${(-z).toFixed(2)}px)`;
    S.forEach((s, i) => { const on = t > s.t0 - 1.7 && t < s.t1 + 1.3; const e = $('st' + s.id.slice(1)); if (e._on !== on) { e.style.display = on ? 'block' : 'none'; e._on = on; } });
    for (const f of FL) { const s = S[f.i]; if (t < s.t0 - 1.7 || t > s.t1 + 1.3) continue; const k = ss((t - f.t) / 1.2), w = t * f.sp + f.ph; f.e.style.setProperty('--fy', (Math.sin(w) * f.ay * k).toFixed(2) + 'px'); if (f.ax) f.e.style.setProperty('--fx', (Math.cos(w * .8) * f.ax * k).toFixed(2) + 'px'); if (f.az) f.e.style.setProperty('--fz', (Math.sin(w * .8) * f.az * k).toFixed(2) + 'px'); }
    // text never sits half out of frame: it fades out as its box nears the frame edge and comes back on the pull back
    for (const f of EF) { const s = S[f.i]; if (t < s.t0 - 1.7 || t > s.t1 + 1.3) continue; const r = f.e.getBoundingClientRect(), m = Math.min(r.left, 1920 - r.right, r.top, 1080 - r.bottom), k = ss((m + 6) / 70); if (f.k !== k) { f.e.style.filter = k < 1 ? `opacity(${k.toFixed(3)})` : ''; f.k = k; } }
    for (const l of LIVE) { const s = S[l.i]; if (t > s.t0 - 1.7 && t < s.t1 + 1.3) l.fn(t, t - s.t0); }
    for (const r of RAIL) { const on = t > r.t0 && t < r.t1 + .7; r.e.style.display = on ? 'block' : 'none'; r.g.style.display = on ? 'block' : 'none'; if (on) { r.g.style.opacity = (ss((t - r.t0) / .35) * (1 - ss((t - r.t1 + .15) / .5))).toFixed(3); const p = ss((t - r.t0) / (r.t1 - r.t0)); r.e.style.transform = r.tf + ` scaleX(${Math.max(.001, p).toFixed(4)})`; r.e.style.opacity = (1 - ss((t - r.t1 + .1) / .7)).toFixed(3); r.e.firstChild.style.transform = `scaleX(${(1 / Math.max(.02, p)).toFixed(3)})`; } }
    // plates
    let base = S[0].th, top = null;
    for (const r of REV) { if (t >= r.t1) base = S[r.i].th; else if (t > r.t0) top = r; }
    for (const k in PL) { const on = k === base || (top && k === S[top.i].th); PL[k].style.display = on ? 'block' : 'none'; PL[k].style.zIndex = k === base ? 0 : 1; PL[k].style.webkitMaskImage = 'none'; }
    if (top) { const s = S[top.i], v0 = [s.pos[0] - x, s.pos[1] - y, s.pos[2] - z]; const c1 = Math.cos(-a * R), s1 = Math.sin(-a * R); let vx = v0[0] * c1 + v0[2] * s1, vz = -v0[0] * s1 + v0[2] * c1 + d, vy = v0[1]; const k = vz < P - 200 ? P / (P - vz) : 8; const cx = cl(OX + vx * k, -200, 2120), cy = cl(OY + vy * k, -200, 1280); const p = (t - top.t0) / (top.t1 - top.t0), rr = Math.pow(p, 1.7) * 2700; PL[s.th].style.webkitMaskImage = `radial-gradient(circle at ${cx.toFixed(0)}px ${cy.toFixed(0)}px,#000 ${Math.max(0, rr - 260).toFixed(0)}px,transparent ${rr.toFixed(0)}px)`; }
    const nf = ss(t / 1.4) * (.9 + .1 * Math.sin(t * .7)), w = x + z * .35 + a * 16;
    NETS.forEach(n => { const f = n.classList.contains('n2') ? .11 : .05; n.style.backgroundPosition = `${(-w * f).toFixed(1)}px ${(-y * f - b * 6).toFixed(1)}px`; n.style.opacity = nf.toFixed(3); });
    const A = document.querySelectorAll('.au'); A[0].style.transform = `translate(${(140 * Math.sin(t * .11) - a * 5).toFixed(1)}px,${(60 * Math.cos(t * .09)).toFixed(1)}px)`; A[1].style.transform = `translate(${(-160 * Math.sin(t * .08 + 1) - a * 8).toFixed(1)}px,${(70 * Math.sin(t * .1)).toFixed(1)}px)`;
  }
  window.FILM = {scene: (id, fn) => { SCN[id] = fn; }, build, TL};
  window.seek = seek; window.camSpeed = t => { const f = u => CAMF.map(g => g(u)); const p = f(t), q = f(t + 1 / 60); return Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) * 60 + Math.abs(q[3] - p[3]) * 60 * 30; };
})();
