/* Script 5 v10 film runtime: ONE continuous shot.
   - Every scene is a STATION placed in one 3D space (#RIG). Nothing ever fades in or out as a layer: the film camera travels
     from station to station (pull back a little, glide with a slight turn, settle), or flies forward through a lens into the next one.
   - One animated gradient ground for the whole film (#BG): soft colour fields that never stop drifting. A station's own light
     arrives with the camera move as a soft-edged wash (same direction and timing as the move), never as a dissolve.
   - One network (#NET) that keeps joining up, lighter than v8.
   - One carry layer (#CARRY): an object leaving station N travels in one move onto the real element it becomes in station N+1. */
const FILM = {scenes: [], total: 0, moves: [], chipWin: []};
/* v10 camera path: no sideways slides. Z = fly forward through a lens point, B = pull back (the next station is around/behind the camera),
   O = orbit round a corner (the next station is a wall turned 30 degrees), D/U = crane. */
/* v11 (Pushpam's v10 notes): 0:29 and 1:16 now crane down-to-up (U); 1:35 is a left-to-right sweep (S) led by the magnifier;
   2:31 stays on the same dashboard (N, no camera move); 2:38 is a plain cross-fade (F). Lens moves at 0:39 and 1:28 open as an iris. */
/* v12 (client: 0:37 glitchy): scene 5 is kind I = no camera move at all; the schema opens out of the Graph lens as one circle. */
/* Script 3 v1 stations: 1 console+confidence, 2 title, 3 black/glass box, 4 predicts/proves, 5 evidence trail panel, 6 the five steps (one graph),
   7 approve+replay, 8 vector vs graph, 9 labelled path, 10 guardrails, 11 explainable hub, 12 checklist+logo, 13 end card.
   Hand-offs follow LESSONS.md: iris from a point, pull back, crane; no sideways slides, no colour-filling fly-through; plain fade into the end card. */
const DIRS = {2: 'B', 3: 'U', 4: 'D', 5: 'I', 6: 'I', 7: 'B', 8: 'U', 9: 'I', 10: 'D', 11: 'B', 12: 'U', 13: 'F'};
const IRIS = {};
const LENS = {5: [960, 510], 6: [520, 505], 9: [1420, 560]};
const REVEAL = {};
const RINGS = {};
let POS = [0, 0, 0], PHI = 0;
const PLATE = {};
function beginScene(p) {
  Object.assign(window, {TOTAL: p.dur, BEATS: p.beats, W: p.words, T0: p.start, TAIL: p.tail, XF: 1, PREV: p.prev, CLOSED: false,
    PORTAL: undefined, PORTAL_SLOW: undefined, PORTAL_EASE: undefined});
  if (!PLATE.dark) plates();
  const d = DIRS[p.n] || '', kind = d[0], sg = d[1] === '-' ? -1 : 1;
  let st = null;
  if (kind === 'D') st = [0, 1560, 0]; else if (kind === 'U') st = [0, -1560, 0];
  else if (kind === 'Z') { const l = LENS[p.n] || [960, 540]; st = [l[0] - 960, l[1] - 540, -2400]; }
  else if (kind === 'B') st = [0, 0, 800];
  else if (kind === 'O') st = [sg * 2100, 0, -350];
  if (st) { const a = PHI * Math.PI / 180, w = [st[0] * Math.cos(a) + st[2] * Math.sin(a), st[1], -st[0] * Math.sin(a) + st[2] * Math.cos(a)]; POS = POS.map((v, i) => v + w[i]); }
  if (kind === 'O') PHI -= sg * 38;
  const fg = document.createElement('div'), bg = document.createElement('div');
  fg.className = 'scn'; bg.className = 'scn bgl';
  fg.style.transform = `translate3d(${POS[0].toFixed(2)}px,${POS[1].toFixed(2)}px,${POS[2].toFixed(2)}px) rotateY(${PHI}deg)`;
  document.getElementById('RIG').appendChild(fg); document.getElementById('BG').appendChild(bg);
  SC = {n: p.n, fg, bg, p, pos: POS.slice(), phi: PHI, dir: d}; CUES = [];
  tl = gsap.timeline(); MASTER.add(tl, p.start);
  FILM.scenes.push(SC);
}
function endScene() { SC = null; }
/* soft colour fields for one ground layer; every layer of a theme moves identically (driven by film time), so two neighbours of the same theme are one ground */
const BLOBS = [];
const BL = {
  dark: [['rgba(67,164,220,.42)', 1500, 200, 60], ['rgba(30,96,170,.55)', 1300, 1500, 760], ['rgba(120,200,245,.20)', 1000, 900, 420], ['rgba(10,38,71,.9)', 1400, 300, 900]],
  light: [['rgba(67,164,220,.34)', 1500, 400, 900], ['rgba(255,255,255,.95)', 1300, 1400, 200], ['rgba(140,205,242,.40)', 1100, 1500, 820], ['rgba(190,226,246,.6)', 1000, 300, 200]],
  blue: [['rgba(255,255,255,.40)', 1400, 500, 120], ['rgba(20,90,150,.50)', 1400, 1500, 860], ['rgba(140,215,250,.50)', 1100, 1000, 480], ['rgba(31,111,163,.5)', 1200, 200, 800]]};
/* ONE ground for the whole film: three full-film plates (dark, light, blue) that never stop drifting and are never swapped;
   a colour change is one plate arriving over the other from a point, inside a soft edge */
function plates() {
  const host = document.getElementById('BG');
  ['dark', 'light', 'blue'].forEach(th => {
    const p = document.createElement('div'); p.className = 'plate ' + th; p.innerHTML = '<div class="bg"></div>';
    BL[th].forEach(([c, s, x, y], i) => {
      const b = document.createElement('div');
      b.style.cssText = `position:absolute;left:${x - s / 2}px;top:${y - s / 2}px;width:${s}px;height:${s}px;border-radius:50%;background:radial-gradient(circle,${c} 0%,transparent 68%);will-change:transform`;
      p.appendChild(b); BLOBS.push({b, i});
    });
    host.appendChild(p); PLATE[th] = p;
  });
  const r = document.createElement('div'); r.id = 'PRING'; host.appendChild(r);
}
function moveGround() {
  const t = MASTER.time();
  for (const {b, i} of BLOBS) {
    const x = Math.sin(t / (9 + i * 2.3) + i * 1.7) * 330 + Math.sin(t / (23 + i) + i) * 150, y = Math.cos(t / (11 + i * 1.9) + i * 2.1) * 210 + Math.sin(t / 19 + i * 3) * 90;
    b.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${(1.08 + Math.sin(t / (13 + i * 3) + i) * .16).toFixed(4)})`;
  }
}
/* the film-long graph pattern (v10): drawn on purpose, not scattered. Nine clusters sit round the edge of the frame and leave the
   middle clear for the content; each has one hub with a ring, a few satellites, thin inner links, and one heavier link to the next
   cluster. Three line weights, two accent nodes. It draws itself during the first third of the film, then only breathes. */
function globalNet(T) {
  let s = 4242; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const HUB = [[150, 190, 5], [640, 70, 4], [1260, 100, 6], [1770, 230, 5], [1840, 640, 4], [1500, 960, 6], [960, 1030, 4], [430, 930, 5], [110, 620, 6]];
  const ns = 'http://www.w3.org/2000/svg', host = document.getElementById('NET');
  const svg = document.createElementNS(ns, 'svg'); svg.setAttribute('width', 1920); svg.setAttribute('height', 1080); svg.style.cssText = 'position:absolute;left:0;top:0;overflow:visible';
  host.appendChild(svg);
  const el = (tag, at) => { const e = document.createElementNS(ns, tag); Object.entries(at).forEach(([k, v]) => e.setAttribute(k, v)); svg.appendChild(e); return e; };
  const C = '98,178,228', span = Math.min(T * .2, 30);   // Script 3: the background network starts drawing in scene 1 (LESSONS 1.2)
  const line = (a, b, w, op, t, d, dash) => {
    const l = el('line', {x1: a[0], y1: a[1], x2: a[0], y2: a[1], stroke: `rgba(${C},${op})`, 'stroke-width': w, 'stroke-linecap': 'round', ...(dash ? {'stroke-dasharray': dash} : {})});
    MASTER.fromTo(l, {attr: {x2: a[0], y2: a[1]}}, {attr: {x2: b[0], y2: b[1]}, duration: d, ease: 'sine.inOut', immediateRender: true}, t);
  };
  const dot = (p, r, fill, t) => { const c = el('circle', {cx: p[0], cy: p[1], r, fill}); MASTER.fromTo(c, {opacity: 0}, {opacity: 1, duration: 1.2, ease: 'sine.out', immediateRender: true}, t); return c; };
  HUB.forEach((h, k) => {
    const t = .35 + span * k / HUB.length, n = h[2], a0 = rnd() * 6.28, sats = [];
    // satellites fan away from the middle of the frame so the centre stays clear
    const out = Math.atan2(h[1] - 540, h[0] - 960);
    for (let i = 0; i < n; i++) { const a = out + (i - (n - 1) / 2) * (2.3 / n) + (rnd() - .5) * .35, r = 80 + rnd() * 130; sats.push([h[0] + Math.cos(a) * r, h[1] + Math.sin(a) * r * .8, 1.6 + rnd() * 1.6]); }
    const inner = [h[0] - Math.cos(out) * (70 + rnd() * 50), h[1] - Math.sin(out) * (60 + rnd() * 40), 2.2]; sats.push(inner);
    sats.forEach((p, i) => { line(h, p, 1.3, .30, t + i * .35, 1.6); dot(p, p[2], `rgba(150,208,242,.62)`, t + i * .35 + 1.3); });
    for (let i = 0; i + 1 < n; i += 2) line(sats[i], sats[i + 1], .7, .22, t + 2.4 + i * .3, 1.4);
    const nx = HUB[(k + 1) % HUB.length]; line(h, nx, 1.9, .16, t + 3, 3.4, '2 9');
    const ringEl = el('circle', {cx: h[0], cy: h[1], r: 11, fill: 'none', stroke: `rgba(${C},.42)`, 'stroke-width': 1.2});
    MASTER.fromTo(ringEl, {opacity: 0}, {opacity: 1, duration: 1.2, ease: 'sine.out', immediateRender: true}, t);
    const hub = dot(h, 4.6, k === 2 || k === 7 ? 'rgba(236,100,8,.72)' : 'rgba(160,214,245,.9)', t);
    // a quiet breath on each hub ring, out of step with the others
    gsap.set(ringEl, {transformOrigin: `${h[0]}px ${h[1]}px`, svgOrigin: `${h[0]} ${h[1]}`});
    const per = 5.5 + k * .7, reps = Math.ceil(T / per);
    MASTER.fromTo(ringEl, {scale: 1}, {scale: 1.45, duration: per / 2, ease: 'sine.inOut', repeat: reps, yoyo: true, immediateRender: false}, t + 1.3);
  });
  gsap.set(svg, {transformOrigin: '960px 540px'});
  MASTER.fromTo(svg, {scale: 1.0, x: 0, y: 0}, {scale: 1.08, x: -24, y: -14, duration: T, ease: 'none', immediateRender: true}, 0);
  return svg;
}
const samePose = (a, b) => a && b && !a.nodeType && !a.in && !b.nodeType && !b.in && Math.abs(a.x - b.x) < 3 && Math.abs(a.y - b.y) < 3;
/* scene N's outgoing chip + scene N+1's incoming chip (they meet on the same pose) become ONE object with ONE move */
function mergeCarries() {
  const out = [];
  for (let k = 0; k + 1 < FILM.scenes.length; k++) {
    const A = FILM.scenes[k], B = FILM.scenes[k + 1];
    const isPose = q => q && !q.nodeType && !q.in;
    const outs = CHIPS.filter(c => c.scene === A.n && c.segs.length), ins = CHIPS.filter(c => c.scene === B.n && c.segs.length && isPose(c.segs[0].A) && c.segs[0].t < 1);
    ins.forEach(ci => {
      const si = ci.segs[0];
      const co = outs.find(c => !c.used && samePose(c.segs[c.segs.length - 1].B, si.A));
      if (!co) { out.push(`sc${B.n}: incoming chip with no partner`); return; }
      co.used = true; ci.dead = true; const disp0 = ci.style.display; ci.style.display = 'none';
      const so = co.segs[co.segs.length - 1], dT = B.p.start - A.p.start;
      const tEnd = dT + si.t + si.d;                     // in scene A's clock
      // ONE move from where it left to where it lands; the rest of the incoming path follows
      so.B = si.B; so.d = tEnd - so.t; so.ez = gsap.parseEase('power2.inOut');
      ci.segs.slice(1).forEach(g => co.segs.push(Object.assign({}, g, {t: g.t + dT})));
      // the incoming look rides inside the carried object and takes over on the way
      const lay = ci.cloneNode(true); lay.style.cssText = ci.style.cssText; lay.style.left = '0px'; lay.style.top = '0px'; lay.style.width = '100%'; lay.style.height = '100%'; lay.style.display = disp0 || 'block'; lay.style.opacity = 0;
      if (!co.children.length && co.textContent.trim() && co.textContent.trim() === lay.textContent.trim()) { [...lay.childNodes].forEach(n => { if (n.nodeType === 3) n.textContent = ''; }); lay.style.zIndex = -1; co.style.isolation = 'isolate'; }   // same words: keep one copy
      co.appendChild(lay); if (!co.keepClip) co.style.overflow = 'visible';
      if (ci.fit) { const k2 = lay.lastElementChild; co.fit2 = {k: k2, W0: ci.fit.W0, H0: ci.fit.H0}; lay.style.overflow = 'visible'; }
      const a0 = A.p.start + so.t, a1 = A.p.start + tEnd;
      MASTER.fromTo(lay, {opacity: 0}, {opacity: 1, duration: (a1 - a0) * .55, ease: 'sine.inOut', immediateRender: false}, a0 + (a1 - a0) * .2);
      const own = [...co.children].filter(e => e !== lay);
      if (own.length && co.fit) MASTER.to(own, {opacity: 0, duration: (a1 - a0) * .55, ease: 'sine.inOut'}, a0 + (a1 - a0) * .2);
      // it disappears exactly when the incoming chip used to (the real element is in place by then)
      let tOff = null;
      const all = MASTER.getChildren(true, true, false).filter(t => t.targets && t.targets().includes(ci));
      const absT = t => t.startTime() + (t.parent && t.parent !== MASTER ? t.parent.startTime() : 0);
      all.forEach(t => {
        if (t.vars.opacity === 0) { const abs = absT(t); if (tOff === null || abs < tOff) tOff = abs; t.kill(); return; }
        // any other change the incoming chip made to itself (outline, radius, colour) now happens to the carried object
        const v = Object.assign({}, t.vars); ['onUpdate', 'onComplete', 'immediateRender', 'startAt', 'parent'].forEach(k => delete v[k]);
        if (Object.keys(v).some(k => !['duration', 'ease', 'delay'].includes(k)) && t.duration() > 0) { MASTER.to([co, lay], Object.assign(v, {duration: t.duration()}), absT(t)); }
        t.kill();
      });
      if (tOff === null) tOff = a1;
      tOff = Math.max(tOff, a1 - .05);
      MASTER.to(co, {opacity: 0, duration: .3, ease: 'sine.inOut'}, tOff);
      co.endAt = tOff + .35;
    });
  }
  return out;
}
/* the one camera */
function camera(net) {
  const rig = document.getElementById('RIG'), rigr = document.getElementById('RIGR'), dolly = document.getElementById('DOLLY'), S = FILM.scenes, nh = document.getElementById('NET'), ring = document.getElementById('PRING');
  gsap.set(rig, {x: 0, y: 0, z: 0}); gsap.set(rigr, {rotationY: 0, transformOrigin: '960px 540px 0px'}); gsap.set(dolly, {z: 0, rotationY: 0, rotationX: 0, transformOrigin: '960px 540px'});
  gsap.set(nh, {transformOrigin: '960px 540px'});
  let cur = S[0].theme, zc = 1;
  // only the plate(s) in use are painted: a hidden plate is display:none, and a fully arrived plate carries no mask
  const MASK = 'radial-gradient(circle at var(--cx) var(--cy),#000 calc(var(--r) * 1px - 620px),transparent calc(var(--r) * 1px))';
  Object.values(PLATE).forEach(p => gsap.set(p, {zIndex: 0, '--r': 5000, '--cx': '960px', '--cy': '540px', display: 'none', webkitMaskImage: 'none', maskImage: 'none'})); gsap.set(PLATE[cur], {zIndex: 1, display: 'block'});
  S.forEach((B, k) => {
    const {fg, bg} = B, t0s = B.p.start;
    MASTER.set([fg, bg], {display: k ? 'none' : 'block'}, 0);
    if (!k) return;
    const A = S[k - 1], d = B.dir, kind = d[0], sg = d[1] === '-' ? -1 : 1, lens = LENS[B.n] || [960, 540], ease = 'power2.inOut';
    let t0, du;
    if (kind === 'Z') { t0 = t0s - 1.15; du = 2.5; } else if (kind === 'B') { t0 = t0s - 1.15; du = 2.5; } else if (kind === 'O') { t0 = t0s - .95; du = 2.4; } else if (kind === 'S') { t0 = t0s - 1.4; du = 2.8; } else if (kind === 'N') { t0 = t0s - .5; du = 1.8; } else if (kind === 'F') { t0 = t0s - .85; du = 1.1; } else if (kind === 'I') { t0 = t0s - .55; du = 1.5; } else { t0 = t0s - .85; du = 2.3; }
    const on = Math.max(0, t0 - .05);
    MASTER.set([fg, bg], {display: 'block'}, on);
    B.on = on; A.off = kind === 'I' ? t0 + du + .1 : kind === 'Z' ? t0 + du * .72 : kind === 'B' ? t0 + du * .74 : kind === 'N' ? t0 + du + .1 : t0 + du + .3; FILM.moves.push({n: B.n, d, t0, du, from: A.pos, to: B.pos});
    MASTER.fromTo(rig, {x: -A.pos[0], y: -A.pos[1], z: -A.pos[2]}, {x: -B.pos[0], y: -B.pos[1], z: -B.pos[2], duration: du, ease, immediateRender: false}, t0);
    if (A.phi !== B.phi) MASTER.fromTo(rigr, {rotationY: -A.phi}, {rotationY: -B.phi, duration: du, ease, immediateRender: false}, t0);
    // station-specific ground extras arrive and leave softly with the move
    MASTER.set(bg, {opacity: 0}, on); MASTER.to(bg, {opacity: 1, duration: du * .6, ease: 'sine.inOut'}, t0 + du * .3);
    /* Script 3: a station that covered the ground itself (groundTo) keeps its cover for the whole hand-off; the next plate is put in
       underneath it at once, so the station's original ground never flashes through [L 1.11] */
    if (A.cover) { MASTER.to(A.bg, {opacity: 0, duration: du, ease: 'sine.inOut'}, t0); MASTER.set(A.bg, {display: 'none'}, t0 + du + .02);
      if (B.theme !== cur) { const P = PLATE[B.theme]; MASTER.set(P, {zIndex: ++zc, display: 'block', webkitMaskImage: 'none', maskImage: 'none', clipPath: 'none', '--r': 5000}, Math.max(0, t0 - .02)); MASTER.set(PLATE[cur], {display: 'none'}, t0); cur = B.theme; } }
    else { MASTER.to(A.bg, {opacity: 0, duration: du * .5, ease: 'sine.inOut'}, t0 + du * .1); MASTER.set(A.bg, {display: 'none'}, t0 + du * .62); }
    if (kind === 'Z') {
      // fly through: the old station passes the lens and is gone behind the camera; the new one comes out of the distance
      if (IRIS[B.n]) {
        // v11 iris: the lens opens as a circle and the next station is already inside it; the old station is only seen round the edge
        MASTER.set(fg, {opacity: 1, clipPath: 'circle(0px at 960px 540px)'}, on);
        MASTER.fromTo(fg, {clipPath: 'circle(0px at 960px 540px)'}, {clipPath: 'circle(1700px at 960px 540px)', duration: du * .62, ease: 'power2.in', immediateRender: false}, t0 + du * .08);
        MASTER.set(fg, {clipPath: 'none'}, t0 + du * .72);
        MASTER.to(A.fg, {opacity: 0, duration: du * .12, ease: 'sine.in'}, t0 + du * .58);
      } else {
      MASTER.set(fg, {opacity: 0}, on); MASTER.to(fg, {opacity: 1, duration: du * .26, ease: 'sine.inOut'}, t0 + du * .36);
      MASTER.to(A.fg, {opacity: 0, duration: du * .2, ease: 'sine.in'}, t0 + du * .5);
      }
      MASTER.set(A.fg, {display: 'none'}, t0 + du * .72);
      MASTER.to(nh, {scale: '+=0.05', duration: du, ease}, t0);
    } else if (kind === 'I') {
      const cp = r => `circle(${r}px at ${lens[0]}px ${lens[1]}px)`, RI = Math.hypot(Math.max(lens[0], 1920 - lens[0]), Math.max(lens[1], 1080 - lens[1])) + 60;
      MASTER.set(fg, {opacity: 1, clipPath: cp(0)}, on);
      MASTER.fromTo(fg, {clipPath: cp(0)}, {clipPath: cp(RI), duration: du, ease: 'power2.inOut', immediateRender: false}, t0);
      MASTER.to(A.fg, {opacity: 0, duration: du * .45, ease: 'sine.in'}, t0 + du * .12);   // Script 3: the old station is gone before the circle is wide, so it never shows through the new one
      MASTER.set(fg, {clipPath: 'none'}, t0 + du + .02); MASTER.set(A.fg, {display: 'none'}, t0 + du + .04);
      if (0) MASTER.to(nh, {scale: '+=0.05', duration: du, ease}, t0);   // v14: keeps the background network at the same size as before for the rest of the film
    } else if (kind === 'B') {
      // pull back: the old station drops into the distance while the wider one comes into view around the camera
      // Script 3, station 7: both stations are full of cards, so the old one is gone before the new one shows (no double exposure)
      const sq7 = B.n === 7;
      MASTER.set(fg, {opacity: 0}, on); MASTER.to(fg, {opacity: 1, duration: du * .26, ease: 'sine.out'}, t0 + du * (sq7 ? .5 : .42));
      MASTER.to(A.fg, {opacity: 0, duration: du * (sq7 ? .22 : .28), ease: 'sine.in'}, t0 + du * (sq7 ? .27 : .44));
      MASTER.set(A.fg, {display: 'none'}, t0 + du * .74);
      MASTER.to(nh, {scale: '-=0.04', duration: du, ease}, t0);
    } else if (kind === 'S') {
      // v11 sweep: the next station is wiped in from the left behind a soft edge (the magnifier of scene 10 leads it)
      const MN = 'linear-gradient(90deg,#000 calc(var(--sx) * 1px - 360px),transparent calc(var(--sx) * 1px))', MO = 'linear-gradient(90deg,transparent calc(var(--sx) * 1px - 360px),#000 calc(var(--sx) * 1px))';
      MASTER.set(fg, {opacity: 1, '--sx': -60, webkitMaskImage: MN, maskImage: MN}, on); MASTER.set(A.fg, {'--sx': -60, webkitMaskImage: MO, maskImage: MO}, on);
      MASTER.fromTo([fg, A.fg], {'--sx': -60}, {'--sx': 2340, duration: du, ease: 'sine.inOut', immediateRender: false}, t0);
      MASTER.set(fg, {webkitMaskImage: 'none', maskImage: 'none'}, t0 + du + .02); MASTER.set(A.fg, {display: 'none'}, t0 + du + .02);
      B.sweep = {t0, du};
    } else if (kind === 'N' || kind === 'F') {
      // v11: no camera move. N = the new station grows over the old one (2:31); F = a plain cross-fade (2:38)
      if (kind === 'F') { MASTER.set(fg, {opacity: 0}, on); MASTER.to(fg, {opacity: 1, duration: du, ease: 'sine.inOut'}, t0); }
      MASTER.to(A.fg, {opacity: 0, duration: kind === 'F' ? du : du * .6, ease: 'sine.inOut'}, kind === 'F' ? t0 : t0 + du * .25);
      MASTER.set(A.fg, {display: 'none'}, t0 + du + .05);
    } else {
      const sy = kind === 'D' ? 1 : kind === 'U' ? -1 : 0, h = du / 2;
      MASTER.to(dolly, {z: kind === 'O' ? -380 : -300, rotationX: -sy * 7, duration: h, ease: 'sine.inOut'}, t0);
      MASTER.to(dolly, {z: 0, rotationX: 0, duration: h, ease: 'sine.inOut'}, t0 + h);
      MASTER.to(nh, {x: `-=${kind === 'O' ? sg * 60 : 0}`, y: `-=${sy * 40}`, duration: du, ease}, t0);
      MASTER.set(A.fg, {display: 'none'}, t0 + du + .3);
    }
    // ground colour
    const rv = REVEAL[B.n], rt = rv ? t0s + rv.t : t0, rd = rv ? rv.d : du;
    if (B.theme !== cur) {
      const P = PLATE[B.theme], zin = kind === 'Z' && !rv;
      const c = rv ? rv.at : kind === 'Z' || kind === 'I' ? lens : kind === 'B' || kind === 'N' || kind === 'F' ? [960, 540] : kind === 'O' ? [sg > 0 ? 2500 : -580, 540] : [960, kind === 'D' ? 1700 : -620];
      if (kind === 'S' && !rv) {
        const ML = 'linear-gradient(90deg,#000 calc(var(--sx) * 1px - 360px),transparent calc(var(--sx) * 1px))';
        MASTER.set(P, {zIndex: ++zc, '--sx': -60, display: 'block', webkitMaskImage: ML, maskImage: ML}, Math.max(0, t0 - .03));
        MASTER.fromTo(P, {'--sx': -60}, {'--sx': 2340, duration: du, ease: 'sine.inOut', immediateRender: false}, t0);
        MASTER.set(P, {webkitMaskImage: 'none', maskImage: 'none'}, t0 + du + .02); MASTER.set(PLATE[cur], {display: 'none'}, t0 + du + .03);
        cur = B.theme; return;
      }
      if (kind === 'I' && !rv) {
        const cp = r => `circle(${r}px at ${c[0]}px ${c[1]}px)`, RI = Math.hypot(Math.max(c[0], 1920 - c[0]), Math.max(c[1], 1080 - c[1])) + 60;
        MASTER.set(P, {zIndex: ++zc, display: 'block', webkitMaskImage: 'none', maskImage: 'none', clipPath: cp(0)}, Math.max(0, t0 - .03));
        MASTER.fromTo(P, {clipPath: cp(0)}, {clipPath: cp(RI), duration: du, ease: 'power2.inOut', immediateRender: false}, t0);
        MASTER.set(P, {clipPath: 'none'}, t0 + du + .02); MASTER.set(PLATE[cur], {display: 'none'}, t0 + du + .03);
        cur = B.theme; return;
      }
      const R = Math.hypot(Math.max(c[0], 1920 - c[0]), Math.max(c[1], 1080 - c[1])) + 700;
      const ts = rt + (zin ? du * .12 : 0), td = rd * (zin ? .7 : 1), ez = zin ? 'power2.in' : 'sine.inOut';
      MASTER.set(P, {zIndex: ++zc, '--cx': c[0] + 'px', '--cy': c[1] + 'px', '--r': 0, display: 'block', webkitMaskImage: MASK, maskImage: MASK}, Math.max(0, ts - .03));
      MASTER.set(P, {webkitMaskImage: 'none', maskImage: 'none'}, ts + td + .02); MASTER.set(PLATE[cur], {display: 'none'}, ts + td + .03);
      MASTER.fromTo(P, {'--r': 0}, {'--r': R, duration: td, ease: ez, immediateRender: false}, ts);
      if (RINGS[B.n]) {
        MASTER.set(ring, {display: 'block', zIndex: zc + 1, '--cx': c[0] + 'px', '--cy': c[1] + 'px', '--q': 0, borderColor: RINGS[B.n], opacity: 0}, Math.max(0, ts - .03));
        MASTER.fromTo(ring, {'--q': 0}, {'--q': R - 330, duration: td, ease: ez, immediateRender: false}, ts);
        MASTER.to(ring, {opacity: 1, duration: td * .25, ease: 'sine.out'}, ts); MASTER.to(ring, {opacity: 0, duration: td * .3, ease: 'sine.in'}, ts + td * .62);
        MASTER.set(ring, {display: 'none'}, ts + td);
      }
      cur = B.theme;
    }
  });
}
function finalizeFilm() {
  FILM.total = Math.max(...FILM.scenes.map(s => s.p.start + s.p.dur + s.p.tail));
  const net = globalNet(FILM.total);
  /* v2: the stations' camera paths also move the background network a little the other way (parallax / dolly feel) */
  { const nsv = document.querySelector('#NET svg'); if (nsv && window.NETKEYS && !/mode=/.test(location.hash)) { gsap.set(nsv, {transformOrigin: '960px 540px'});
    window.NETKEYS.forEach(k => { if (!k.same) MASTER.fromTo(nsv, k.from, Object.assign({}, k.to, {duration: k.d, ease: k.ease, immediateRender: false}), k.t); }); } }
  camera(net);
  const report = mergeCarries();
  CHIPS.forEach(c => {
    if (c.dead) return;
    const sc = FILM.scenes.find(s => s.n === c.scene), t0 = sc.p.start + Math.max(0, c.segs.length ? c.segs[0].t - .02 : 0);
    const d0 = c.style.display && c.style.display !== 'none' ? c.style.display : 'block';   // keep flex chips flex (their text stays centred)
    MASTER.set(c, {display: 'none'}, 0); MASTER.set(c, {display: d0}, Math.max(.001, t0));
    MASTER.set(c, {display: 'none'}, c.endAt || (sc.p.start + sc.p.dur + sc.p.tail + .05));
    FILM.chipWin.push([Math.max(.001, t0), c.endAt || (sc.p.start + sc.p.dur + sc.p.tail + .05)]);
  });
  MASTER.set({}, {}, FILM.total);
  LIVE.unshift(moveGround);
  /* v11: a gentle camera breath in every scene (Pushpam: subtle zoom in / out all over the video). Each station gets one slow
     push in and ease back (or pull out and back), zero at both ends so hand-offs and carried objects are untouched.
     Scene 1 is left exactly as the reference clip. */
  const camw = document.getElementById('CAMW'), noDrift = /mode=/.test(location.hash);
  LIVE.push(() => {
    if (noDrift) return;
    const t = MASTER.time(); let s = 1;
    FILM.scenes.forEach((S, k) => {
      const a = S.p.start + .6, b = S.p.start + S.p.dur - .5;
      if (t > a && t < b) { const u = (t - a) / (b - a), bump = Math.sin(Math.PI * u); s = 1 + (k % 2 ? .034 : -.026) * bump * bump * (3 - 2 * bump); }
    });
    camw.style.transform = s === 1 ? '' : `scale(${s.toFixed(5)})`;
  });
  window.CUESBY = CUESBY; window.FILM_REPORT = report; window.DURATION = FILM.total;
  // After Effects layer passes: #mode=bg | net | carry | st&k=N  (one layer of the film at a time, on a transparent page)
  const hp = new URLSearchParams(location.hash.slice(1)), mode = hp.get('mode');
  window.AE = {total: FILM.total, moves: FILM.moves, chipWin: FILM.chipWin, stations: FILM.scenes.map((s, i) => ({n: s.n, pos: s.pos, on: i ? s.on : 0, off: s.off ?? FILM.total, start: s.p.start}))};
  if (mode) {
    const css = {bg: '#NET,#STAGE,#CARRY{display:none!important}',
      net: '#BG,#STAGE,#CARRY{display:none!important}',
      carry: '#BG,#NET{display:none!important}#STAGE{visibility:hidden!important}',
      st: `#BG,#NET,#CARRY{display:none!important}#RIG,#DOLLY{transform:none!important}#RIG .scn{transform:none!important;opacity:1!important}#RIG .scn:not(.st${hp.get("k")}){display:none!important}.super,.super *{-webkit-text-fill-color:transparent!important;text-shadow:none!important}`,
      scene: `#BG,#NET,#CARRY{display:none!important}#RIG,#RIGR,#DOLLY{transform:none!important}#RIG .scn{transform:none!important;opacity:1!important}#RIG .scn:not(.st${hp.get('k')}){display:none!important}`,
      text: `#BG,#NET,#CARRY{display:none!important}#RIG,#DOLLY{transform:none!important}#RIG .scn{transform:none!important;opacity:1!important}#RIG .scn:not(.st${hp.get('k')}){display:none!important}`}[mode];
    FILM.scenes.forEach(s => s.fg.classList.add('st' + s.n));
    const st = document.createElement('style'); st.textContent = css + 'html,body{background:transparent!important}'; document.head.appendChild(st);
  }
  window.seek = t => { MASTER.seek(t, false); LIVE.forEach(f => f()); };
  window.__seek = window.seek;
  window.seek(0);
  window.ready = true;
}
