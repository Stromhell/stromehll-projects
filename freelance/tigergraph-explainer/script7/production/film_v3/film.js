// v3 (review 19 Dec): no rails between scenes, slow zoom-out drift on every hold, acts (focus sets) so nothing is cut by the frame, 90% safe zone.
// TigerGraph Script 7 film engine v2 (Pushpam review 18 Dec: stable camera, no wobble/shake/float, no type blur, holds between clear eased moves). One page, one 3D world (#WORLD), one camera on one smooth curve, one GSAP master timeline.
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
    const mark = e => { e._a = 1; e.classList.add('an'); return e; }; const ent = (e, t) => { let c = e; while (c && c.parentElement !== el) c = c.parentElement; if (c && (c._t0 === undefined || t < c._t0)) c._t0 = t; };
    h.c = p => { const k = String(p).split('.').map(Number); let e = [...el.children].filter(c => !c.classList.contains('mini'))[k[0] - 1]; for (let j = 1; j < k.length; j++) e = e && e.children[k[j]]; if (!e) console.log('[missing]', s.id, p); return e; };
    h.q = (sel, root) => [...(root || el).querySelectorAll(sel)];
    h.at = (w, n = 0, off = 0) => { const m = s.words.filter(x => x[0].startsWith(w)); if (!m[n]) { console.log('[word?]', s.id, w, n); return s.t0 + 1 + off; } return s.t0 + m[n][1] + off; };
    const px = v => v + 'px';
    h.inn = (e, t, o = {}) => { if (!e) return; mark(e); ent(e, t); const op = e._op ?? (e._op = parseFloat(getComputedStyle(e).opacity)); TL.fromTo(e, {opacity: 0, '--tx': px(o.x ?? 0), '--ty': px(o.y ?? 80), '--tz': px(o.z ?? -280), '--sc': o.s ?? .86, '--rt': ((o.r ?? 0) * .3) + 'deg'}, {opacity: op, '--tx': '0px', '--ty': '0px', '--tz': '0px', '--sc': 1, '--rt': '0deg', duration: o.d ?? .95, ease: o.e ?? 'power3.out'}, t); return e; };
    h.pop = (e, t, o = {}) => { if (!e) return; mark(e); if (e.parentElement === el) ent(e, t); const op = e._op ?? (e._op = parseFloat(getComputedStyle(e).opacity)); TL.fromTo(e, {opacity: 0, '--sc': o.s ?? .5}, {opacity: op, '--sc': 1, duration: o.d ?? .55, ease: o.e ?? 'power3.out'}, t); return e; };
    h.fade = (e, t, d = .5, to) => { if (!e) return; e._a = 1; if (e.parentElement === el) ent(e, t); const op = to ?? e._op ?? (e._op = parseFloat(getComputedStyle(e).opacity)); TL.fromTo(e, {opacity: 0}, {opacity: op, duration: d, ease: 'power1.out'}, t); return e; };
    h.split = e => { const out = []; const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const parts = c.textContent.split(/(\s+)/), f = document.createDocumentFragment(); parts.forEach(p => { if (!p) return; if (/^\s+$/.test(p)) f.appendChild(document.createTextNode(p)); else { const w = document.createElement('span'); w.className = 'w an'; w.textContent = p; f.appendChild(w); out.push(w); } }); n.replaceChild(f, c); } else if (c.tagName !== 'BR' && c.tagName !== 'svg') walk(c); }); }; walk(e); e._a = 1; return out; };
    // kinetic type: words rise out of a blur, one after another (or at given times)
    h.kin = (e, t, o = {}) => { if (!e) return []; const ws = h.split(e); ent(e, Array.isArray(t) ? t[0] : t); ws.forEach((w, k) => TL.fromTo(w, {opacity: 0, '--ty': px(o.y ?? 26), '--sc': o.s ?? .96}, {opacity: 1, '--ty': '0px', '--sc': 1, duration: o.d ?? .5, ease: 'power3.out'}, Array.isArray(t) ? t[Math.min(k, t.length - 1)] + (k >= t.length ? (k - t.length + 1) * .08 : 0) : t + k * (o.gap ?? .085))); return ws; };
    h.wipe = (e, t, o = {}) => { if (!e) return; e._a = 1; const m = '-70px', f = {r: `inset(${m} 100% ${m} ${m})`, l: `inset(${m} ${m} ${m} 100%)`, u: `inset(100% ${m} ${m} ${m})`, d: `inset(${m} ${m} 100% ${m})`}[o.dir || 'r']; TL.fromTo(e, {clipPath: f}, {clipPath: `inset(${m} ${m} ${m} ${m})`, duration: o.d ?? .7, ease: o.e ?? 'power2.inOut'}, t); return e; };
    h.draw = (e, t, d = .7, ease = 'power2.inOut') => { if (!e) return; e._a = 1; e.setAttribute('pathLength', 1); e.style.strokeDasharray = '1 1'; TL.fromTo(e, {strokeDashoffset: 1}, {strokeDashoffset: 0, duration: d, ease}, t); return e; };
    h.flow = (e, t, d = .6) => { if (!e) return; h.fade(e, t, d); LIVE.push({i, fn: T => { e.style.strokeDashoffset = -(T * 34) % 160; }}); };
    h.float = () => {}; // v2: no idle floating (review: avoid constant floating)
    h.count = (e, t, a, b, fmt, d = 1.1) => { const o = {v: a}; TL.fromTo(o, {v: a}, {v: b, duration: d, ease: 'power2.out', onUpdate: () => { e.textContent = fmt(o.v); }}, t); };
    h.to = (e, v, t) => { if (e) TL.to(e, v, t); };
    h.fromTo = (e, a, b, t) => { if (e) { e._a = 1; TL.fromTo(e, a, b, t); } };
    h.live = fn => LIVE.push({i, fn});
    // camera key: look at (fx,fy) of this station's 1920x1080 frame, pushed in by d px, orbit offsets ry/rx in degrees
    h.cam = (t, fx = 960, fy = 540, d = 0, ry, rx, o = {}) => { const v = rot([fx - OX, fy - OY, 0], s.ry, s.rx); if (ry === undefined) ry = (fx - 960) / 960 * 2; if (rx === undefined) rx = 0; ry *= .35; rx *= .35; KEYS.push({t, v: [s.pos[0] + v[0], s.pos[1] + v[1], s.pos[2] + v[2], s.ry + ry, s.rx + rx, d], id: s.id, nh: o.nh, dr: o.dr}); };
    // frame a set of elements: m = share of the frame their union may fill; the union is centred on screen, never cropped
    h.fr = (t, els, m = .8, ry = 0, rx = 0, o = {}) => { const bs = [].concat(els).filter(Boolean).map(e => e._box || BOX.get(e)).filter(b => b && b[2] > b[0]); m = Math.min(m, .88); if (!bs.length) return h.cam(t, 960, 540, 0, ry, rx); const l = Math.min(...bs.map(b => b[0])), tp = Math.min(...bs.map(b => b[1])), r = Math.max(...bs.map(b => b[2])), bt = Math.max(...bs.map(b => b[3])); const k = Math.max(.8, Math.min(o.max ?? 1.7, 1920 * m / (r - l), 1080 * m / (bt - tp))); h.cam(t, (l + r) / 2 + (o.dx || 0), (tp + bt) / 2 - (540 - OY) / k + (o.dy || 0), P * (1 - 1 / k), ry, rx, o); };
    // act: these elements own the frame from t; everything else that is already on screen leaves, and comes back when a later act names it
    h.act = (t, els, m = .86, o = {}) => { els = [].concat(els).filter(Boolean); const tops = new Set(els.map(e => { let c = e; while (c && c.parentElement && c.parentElement !== el) c = c.parentElement; return c; }));
      [...el.children].forEach(c => { if (c._bg || c._keep) return; const op = c._rest ?? 1;
        if (!tops.has(c)) { if (!c._hid && (c._t0 === undefined || c._t0 < t - .05)) { c.classList.add('an'); const t1 = t - (o.lead ?? .6); TL.fromTo(c, {opacity: op}, {opacity: 0, duration: o.out ?? .45, ease: 'power1.in', immediateRender: false}, t1); TL.fromTo(c, {'--fx': '0px'}, {'--fx': (o.sx ?? -150) + 'px', duration: o.out ?? .45, ease: 'power2.in', immediateRender: false}, t1); c._hid = true; } }
        else if (c._hid) { TL.fromTo(c, {opacity: 0}, {opacity: op, duration: .6, ease: 'power1.out', immediateRender: false}, t - .3); TL.fromTo(c, {'--fx': (o.sx ?? -150) + 'px'}, {'--fx': '0px', duration: .7, ease: 'power3.out', immediateRender: false}, t - .3); c._hid = false; } });
      if (!o.nocam) h.fr(t, o.frame || els, m, 0, 0, o); };
    h.words = (e, a, b, o = {}) => { if (!e) return []; const n = e.textContent.trim().split(/\s+/).length; return h.kin(e, h.say(n, a, Math.max(a + .15 * n, b)), Object.assign({d: .42, y: 24}, o)); };
    h.emph = (w, t, col) => { if (!w) return; TL.fromTo(w, {'--sc': 1}, {'--sc': 1.16, duration: .22, ease: 'power2.out', yoyo: true, repeat: 1, immediateRender: false}, t); if (col) TL.fromTo(w, {color: '#ffffff'}, {color: col, duration: .3, immediateRender: false}, t); };
    h.box = (x0, y0, x1, y1) => ({_box: [x0, y0, x1, y1]});
    h.stay = e => { if (e) { e._a = 1; e._t0 = -1; } return e; };
    h.shake = () => {}; // v2: no camera shake
    h.mini = (x, y, w, hh, html = '', o = {}) => { const e = document.createElement('div'); e.className = 'mini' + (o.cls ? ' ' + o.cls : ''); e.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${hh}px;` + (o.css || ''); e.innerHTML = html; e._a = 1; const k = o.k || 1; if (k !== 1) { e.style.transformOrigin = '0 0'; e.style.scale = k; } e._box = [x, y, x + w * k, y + hh * k]; if (o.back) { el.insertBefore(e, el.firstChild); e._bg = 1; } else el.appendChild(e); return e; };
    h.say = (n, a, b) => Array.from({length: n}, (_, k) => a + (b - a) * (n > 1 ? k / (n - 1) : 0));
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
    const HK = []; KEYS.forEach((k, j) => { const p = KEYS[j - 1]; if (p) { const g = k.t - p.t; if (p.id === k.id && g > 1 && !k.nh) { const v = p.v.slice(); v[5] -= (p.dr ?? 34) * Math.min(1, g / 4); HK.push({t: k.t - Math.min(1.8, Math.max(.9, g * .5)), v, id: p.id}); } else if (p.id !== k.id && g > .3) HK.push({t: p.t + .06, v: p.v.slice(), id: p.id}); } HK.push(k); }); KEYS.length = 0; KEYS.push(...HK);
    const xs = KEYS.map(k => k.t); CAMF = [0, 1, 2, 3, 4, 5].map(j => pchip(xs, KEYS.map(k => k.v[j])));
    // v3: no light rail or dust between stations (review: the line between scenes looks bad); a soft whoosh marks the move
    for (let i = 0; i < S.length - 1; i++) { const a = KEYS.filter(k => k.id === S[i].id).pop(); CUES.push({t: +(a.t).toFixed(3), name: 'sweep', g: .45}); }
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
    let [x, y, z, a, b, d] = CAMF.map(f => f(t));
    CAM = {x, y, z, a, b, d};
    $('WORLD').style.transform = `translateZ(${d.toFixed(2)}px) rotateX(${(-b).toFixed(3)}deg) rotateY(${(-a).toFixed(3)}deg) translate3d(${(-x).toFixed(2)}px,${(-y).toFixed(2)}px,${(-z).toFixed(2)}px)`;
    S.forEach((s, i) => { const on = t > s.t0 - 1.7 && t < s.t1 + 1.3; const e = $('st' + s.id.slice(1)); if (e._on !== on) { e.style.display = on ? 'block' : 'none'; e._on = on; } });
    for (const l of LIVE) { const s = S[l.i]; if (t > s.t0 - 1.7 && t < s.t1 + 1.3) l.fn(t, t - s.t0); }
    // plates
    let base = S[0].th, top = null;
    for (const r of REV) { if (t >= r.t1) base = S[r.i].th; else if (t > r.t0) top = r; }
    for (const k in PL) { const on = k === base || (top && k === S[top.i].th); PL[k].style.display = on ? 'block' : 'none'; PL[k].style.zIndex = k === base ? 0 : 1; PL[k].style.webkitMaskImage = 'none'; }
    if (top) { const s = S[top.i], v0 = [s.pos[0] - x, s.pos[1] - y, s.pos[2] - z]; const c1 = Math.cos(-a * R), s1 = Math.sin(-a * R); let vx = v0[0] * c1 + v0[2] * s1, vz = -v0[0] * s1 + v0[2] * c1 + d, vy = v0[1]; const k = vz < P - 200 ? P / (P - vz) : 8; const cx = cl(OX + vx * k, -200, 2120), cy = cl(OY + vy * k, -200, 1280); const p = (t - top.t0) / (top.t1 - top.t0), rr = Math.pow(p, 1.7) * 2700; PL[s.th].style.webkitMaskImage = `radial-gradient(circle at ${cx.toFixed(0)}px ${cy.toFixed(0)}px,#000 ${Math.max(0, rr - 260).toFixed(0)}px,transparent ${rr.toFixed(0)}px)`; }
    const nf = ss(t / 1.4) * (.9 + .1 * Math.sin(t * .7)), w = x + z * .35 + a * 16;
    NETS.forEach(n => { const f = n.classList.contains('n2') ? .11 : .05; n.style.backgroundPosition = `${(-w * f).toFixed(1)}px ${(-y * f - b * 6).toFixed(1)}px`; n.style.opacity = nf.toFixed(3); });
    const A = document.querySelectorAll('.au'); A[0].style.transform = `translate(${(140 * Math.sin(t * .11) - a * 5).toFixed(1)}px,${(60 * Math.cos(t * .09)).toFixed(1)}px)`; A[1].style.transform = `translate(${(-160 * Math.sin(t * .08 + 1) - a * 8).toFixed(1)}px,${(70 * Math.sin(t * .1)).toFixed(1)}px)`;
  }
  window.BOXOF = e => e && (e._box || BOX.get(e));
  window.FILM = {scene: (id, fn) => { SCN[id] = fn; }, build, TL};
  window.seek = seek; window.camSpeed = t => { const f = u => CAMF.map(g => g(u)); const p = f(t), q = f(t + 1 / 60); return Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) * 60 + Math.abs(q[3] - p[3]) * 60 * 30 + Math.abs(q[5] - p[5]) * 60; };
})();
