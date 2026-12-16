// Ethan Klein / Hila Klein (EK) kit: cast + props for "Hila Klein Was Right About Ethan Klein". Loaded after lj_kit.js. window.EK.
// All people are stylised Gumball-rig stand-ins: NO likeness, no real logos (H3, YouTube, Instagram, Twitch, TMZ = plain text only, our font).
// The woman in the affair is NEVER drawn or named. No children are ever drawn.
// CAST (each returns { look }; spread into a figure: { x, y, s, ...EK.ETHAN(), pose, mood, t }):
//   EK.ETHAN(v)   Ethan: big build (scale 1.12), dark curly hair, short dark beard, black tee. v 'young' (2010s: slimmer scale 1.02, grey hoodie, lighter beard)
//                 v 'wig' adds nothing to the look: draw EK.wig(c, headX, headY, r) yourself on top if you want the judge-wig gag.
//   EK.HILA(v)    Hila: long dark hair, warm beige cardigan, dark jeans. v 'army' olive uniform top; v 'young' scale .96
//   EK.CREW(k)    show crew (k 0..7): varied hoodies/tees, men and women, some with headsets or caps
//   EK.STREAMER(k) streamer at a desk: headset, varied looks (k 0..2)
//   EK.JUDGE()    = LJ.JUDGE()
// PROPS / DEVICES (screen-space unless said):
//   EK.rulebook(c, lt, rules, opts)  THE RULEBOOK: spiral notebook top-right (right edge x 1880, y 26.., max ~400 px tall: shrinks as rules pile up; opts.maxH). rules [{n:'1', text, t, stamp:{text, col, t}, circle: t}]
//        each rule handwrites itself in from its t (t <= 0 = already written); stamp thumps a small rubber stamp (BROKEN red / PASSED green) over the line at stamp.t;
//        circle draws a red pen ring around the line from circle t. opts {alpha, big 0..1 (eases to a centred full-screen notebook, dims bg), total:{text,t} (double rule + boxed line at the bottom), title}
//        Keep it clear of faces: where a face sits top-right set opts.alpha .5 or leave it out.
//   EK.claim(c, x, y, s, text, t, kind)  pill tag CENTRE (e.g. "HILA'S ACCOUNT", "ETHAN'S STATEMENT", "CREW STATEMENT", "TMZ REPORT"); kind 'amber' (default) | 'blue' | 'grey'; t 0..1 pop
//   EK.silhouette(c, x, y, s, label, opts)  faceless dark figure, bottom-centre at (x,y) (same s scale as figures), optional label pill above head; opts {col, alpha, sit}
//   EK.story(c, x, y, s, idx, lines, lit)  phone-story card CENTRE (~300x530 at s 1): top progress bars (7 segments, idx lit), plain text lines in Anton; lit 0..1 brightens + glow
//   EK.quote(c, x, y, w, text, t, opts)  quote card CENTRE, width w, wraps text in Anton, t 0..1 unfold; opts {who, col}
//   EK.tier(c, x, y, s, t)  tier-list board CENTRE (S A B C D rows, ~760x520 at s 1); heart icons drop into rows over t 0..1 (no faces, no names)
//   EK.scoreboard(c, x, y, s, rows, lt)  3-row scoreboard CENTRE; rows [{l, r, t, col}] flip in at t
//   EK.camcorder(c, x, y, s, rec)  handheld 2010s camcorder CENTRE (hand-sized at the same s as a figure), rec 0..1 blinking red light
//   EK.wig(c, x, y, r)  white curly barrister wig drawn over a head centre (x,y) of radius r
//   EK.mapRoute(c, lt, t0)  screen-space route card ISRAEL -> NEW YORK -> LOS ANGELES with a small plane flying from t0 (~2.4 s)
window.EK = (() => {
  const EK = {};
  const L = (o, add) => { const r = JSON.parse(JSON.stringify(o)); if (add) { if (add.look) Object.assign(r.look, add.look); if (add.wn) r.look.wn = Object.assign({}, r.look.wn || {}, add.wn); if (add.pr) r.look.pr = Object.assign({}, r.look.pr || {}, add.pr); } return r; };
  EK.ETHAN = (v) => v === 'young'
    ? L(PR.LOGAN(), { look: { hair: 'curly', hairCol: '#1c1410', streak: '#2c2018', skin: '#efc29c', top: 'hoodie', topCol: '#7c818a', inner: '#7c818a', innerStripe: '#62666e', legs: '#2e3442', seed: 4001 }, wn: { beard: 'short', beardCol: '#3a2a20' }, pr: { stubble: null, scale: 1.02 } })
    : L(PR.LOGAN(), { look: { hair: 'curly', hairCol: '#1a120e', streak: '#2a1e16', skin: '#efc29c', top: 'tee', topCol: '#17171b', inner: '#17171b', legs: '#2a2e38', shoes: '#22222a', sole: '#e8e8e8', seed: 4000 }, wn: { beard: 'short', beardCol: '#1a120e' }, pr: { stubble: null, scale: 1.12 } });
  EK.HILA = (v) => {
    const base = L(JH.ALICE(), { look: { hair: 'long', hairCol: '#1a120e', streak: '#33241a', skin: '#ecc19c', top: 'cardigan', topCol: '#cdb796', inner: '#f2ece2', legs: '#2c3446', shoes: '#2a2020', lashes: true, seed: 4010 } });
    if (v === 'army') return L(base, { look: { top: 'jacket', topCol: '#5f6a3e', inner: '#4e5832', legs: '#4e5832', shoes: '#2a2418', seed: 4011 }, pr: { scale: .96 } });
    if (v === 'young') return L(base, { pr: { scale: .96 } });
    return base;
  };
  const CREWC = ['#3a5a8a', '#8a3a3a', '#3a6a4a', '#6a4a8a', '#c8862a', '#2a2a30', '#5a6a72', '#a8545e'];
  EK.CREW = (k = 0) => {
    const col = CREWC[k % 8];
    if (k % 3 === 1) return L(JH.WOMAN(k), { look: { topCol: col, inner: col, seed: 4100 + k } });
    const hair = ['short', 'messy', 'neat', 'curly', 'swept'][k % 5];
    return L(PR.LOGAN(), { look: { hair, hairCol: ['#2a1c14', '#6a4426', '#141010', '#3a2a1a', '#8a6a44'][k % 5], streak: '#4a3a2a', skin: ['#f0c4a0', '#c99068', '#e6b48a', '#8a5a3a', '#f4d0b0'][k % 5], top: k % 2 ? 'tee' : 'hoodie', topCol: col, inner: col, legs: ['#2a3040', '#3a3a40', '#4a4030'][k % 3], seed: 4100 + k }, pr: { stubble: k % 4 === 0 ? '#3a2a1a' : null, scale: [1, .98, 1.03, 1.01][k % 4], headset: k % 4 === 2 ? '#26262e' : undefined, cap: k === 5 ? '#c8262e' : undefined } });
  };
  EK.STREAMER = (k = 0) => k % 3 === 1
    ? L(JH.WOMAN(k + 1), { look: { hair: 'long', hairCol: ['#d8b070', '#141010', '#8a3a2a'][k % 3], topCol: ['#7a4ab0', '#2a2a30', '#2a7a8a'][k % 3], seed: 4200 + k }, pr: { headset: '#e6e6ee' } })
    : L(PR.LOGAN(), { look: { hair: ['long', 'bun', 'short'][k % 3], hairCol: ['#c86a3a', '#141010', '#e0c080'][k % 3], skin: ['#f2c8a4', '#d6a27a', '#f4d0b0'][k % 3], top: 'hoodie', topCol: ['#e06a9a', '#3a8a6a', '#4a5ab0'][k % 3], inner: '#f0f0f0', seed: 4200 + k }, pr: { headset: '#26262e', stubble: null, scale: .98 } });
  EK.JUDGE = () => LJ.JUDGE();

  // ======================= PROPS =======================
  const cl = (v) => Math.max(0, Math.min(1, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const eo = (u) => 1 - Math.pow(1 - u, 3), eio = (u) => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  const eback = (u) => { const c1 = 1.70158, c3 = c1 + 1; return u <= 0 ? 0 : 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); };
  const INK = '#1a1410', RED = '#c8262e', GREEN = '#1f8a4a', AMBER = '#e8a32a', BLUE = '#3a7ad0';
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const tx = (c, s, x, y, px, col = '#fff', al = 'left', fam = 'Oswald') => { c.font = `${px}px ${fam}`; c.fillStyle = col; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(s, x, y); };
  const fit = (c, s, maxW, px, fam) => { c.font = `${px}px ${fam}`; const w = c.measureText(s).width; return w > maxW ? px * maxW / w : px; };
  const drop = (c, blur = 18, oy = 8, a = .4) => { c.shadowColor = `rgba(0,0,0,${a})`; c.shadowBlur = blur; c.shadowOffsetY = oy; };
  const noDrop = (c) => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetY = 0; };
  const glow = (c, x, y, rad, col, a) => { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x - rad, y - rad, rad * 2, rad * 2); c.restore(); };
  const wrap = (c, s, maxW) => { const out = []; let cur = ''; for (const w of String(s).split(' ')) { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; } if (cur) out.push(cur); return out; };

  // small rubber stamp, CENTRE, u 0..1 thump
  const rstamp = (c, x, y, sc, text, col, u, rot = -.12) => {
    if (u <= 0) return; const k = 1 + 1.4 * (1 - eo(u)); c.save(); c.translate(x, y); c.rotate(rot); c.scale(sc * k, sc * k); c.globalAlpha *= Math.min(1, u * 2.2);
    c.font = '40px Anton'; const w = c.measureText(text).width + 34; c.strokeStyle = col; c.lineWidth = 5; rr(c, -w / 2, -30, w, 60, 8); c.stroke(); c.lineWidth = 2; rr(c, -w / 2 + 6, -24, w - 12, 48, 5); c.stroke();
    c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 0, 2);
    c.globalCompositeOperation = 'destination-out'; const r = (n => () => (n = (n * 16807) % 2147483647) / 2147483647)(text.length * 977 + 13); for (let i = 0; i < 26; i++) { c.globalAlpha = .35; c.beginPath(); c.arc((r() - .5) * w, (r() - .5) * 56, 1 + r() * 3, 0, 7); c.fill(); }
    c.restore();
  };
  EK.stamp = (c, x, y, s, text, col, u) => rstamp(c, x, y, s, text, col || RED, u);

  // ---- THE RULEBOOK ----
  EK.rulebook = (c, lt, rules = [], opts = {}) => {
    const al = opts.alpha ?? 1; if (al <= 0) return; const big = eio(cl(opts.big || 0));
    const W = 380, LH = 58, HD = 86, PAD = 34;
    const vis = rules.filter(r => (r.t ?? 0) <= 0 || lt >= r.t);
    const tot = opts.total, totOn = tot && lt >= (tot.t ?? 0), totU = totOn ? seg(lt, tot.t ?? 0, (tot.t ?? 0) + .4) : 0;
    let lines = 0; const lay = vis.map(r => { c.font = '30px Caveat'; const L2 = wrap(c, `${r.n ? r.n + '. ' : ''}${r.text}`, W - 70); const o = { r, L: L2, y: HD + lines * LH * .62 + 16 }; lines += Math.max(1, L2.length) + .45; return o; });
    const H = Math.max(240, HD + lines * LH * .62 + PAD + (totOn ? 80 * eo(totU) : 0));
    const MAXH = opts.maxH || 400, sc0 = Math.min(1, MAXH / H), x0 = 1880 - W * sc0, y0 = 26, sc1 = Math.min(1.6, 790 / H), sc = sc0 + (sc1 - sc0) * big; // v2: small book capped at ~400 px tall; big view stays above the subtitle band
    const cx = x0 + W * sc0 / 2 + (960 - x0 - W * sc0 / 2) * big, cy = y0 + (450 - H * sc1 / 2 - y0) * big;
    c.save(); c.globalAlpha *= al;
    if (big > 0) { c.fillStyle = `rgba(8,6,10,${.6 * big})`; c.fillRect(0, 0, 1920, 1080); }
    c.translate(cx, cy); c.scale(sc, sc); c.translate(-W / 2, 0); c.rotate(.012);
    // cover edge + page
    c.save(); drop(c, 22, 10, .5); c.fillStyle = '#2a3a5a'; rr(c, -8, -4, W + 16, H + 12, 14); c.fill(); c.restore();
    c.fillStyle = '#f7f1e2'; rr(c, 0, 0, W, H, 8); c.fill();
    c.strokeStyle = 'rgba(80,120,190,.28)'; c.lineWidth = 1.5; for (let y = HD - 4; y < H - 10; y += LH * .62) { c.beginPath(); c.moveTo(14, y + 30); c.lineTo(W - 12, y + 30); c.stroke(); }
    c.strokeStyle = 'rgba(200,60,60,.45)'; c.lineWidth = 2; c.beginPath(); c.moveTo(54, 10); c.lineTo(54, H - 8); c.stroke();
    // spiral rings on top
    for (let i = 0; i < 9; i++) { const rx = 26 + i * (W - 52) / 8; c.fillStyle = '#1e1e24'; c.beginPath(); c.arc(rx, 4, 6, 0, 7); c.fill(); c.strokeStyle = '#b8bcc6'; c.lineWidth = 4; c.beginPath(); c.ellipse(rx, -4, 5, 13, 0, Math.PI * .9, Math.PI * 2.1); c.stroke(); }
    // title
    c.font = '38px Anton'; c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(opts.title || 'THE RULEBOOK', W / 2, 44);
    c.font = '20px Caveat'; c.fillStyle = 'rgba(26,20,16,.55)'; c.fillText('by Ethan, on camera', W / 2, 70);
    // rules
    for (const o of lay) {
      const r = o.r, t0 = r.t ?? 0, u = t0 <= 0 ? 1 : seg(lt, t0, t0 + Math.max(.6, o.L.join(' ').length * .028));
      c.font = '30px Caveat'; c.fillStyle = '#1d2a6a'; c.textAlign = 'left';
      let chars = Math.floor(o.L.join(' ').length * u);
      o.L.forEach((ln, i) => { const part = ln.slice(0, Math.max(0, chars)); chars -= ln.length + 1; c.fillText(part, 64, o.y + i * LH * .62 + 14); });
      if (u > 0 && u < 1) { const g = Math.floor(lt * 30) % 2; c.fillStyle = g ? '#1d2a6a' : 'transparent'; }
      const lineW = Math.min(W - 80, Math.max(...o.L.map(l => { c.font = '30px Caveat'; return c.measureText(l).width; })));
      const yc = o.y + 14 + (o.L.length - 1) * LH * .31;
      if (r.circle != null && lt >= r.circle) { const cu = eo(seg(lt, r.circle, r.circle + .5)); c.strokeStyle = RED; c.lineWidth = 3.5; c.beginPath(); c.ellipse(64 + lineW / 2, yc, lineW / 2 + 18, o.L.length * LH * .36 + 6, -.02, -Math.PI * .6, -Math.PI * .6 + Math.PI * 2.08 * cu); c.stroke(); }
      if (r.stamp && lt >= r.stamp.t) { const su = seg(lt, r.stamp.t, r.stamp.t + .3); rstamp(c, W - 108, yc, .62, r.stamp.text, r.stamp.col || (r.stamp.text === 'PASSED' ? GREEN : RED), su, r.stamp.text === 'PASSED' ? .08 : -.14); }
    }
    if (totOn) { const y = H - PAD - 70 * eo(totU) + 10; c.globalAlpha *= eo(totU); c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(20, y); c.lineTo(W - 20, y); c.moveTo(20, y + 6); c.lineTo(W - 20, y + 6); c.stroke();
      const px = fit(c, tot.text, W - 60, 34, 'Anton'); c.font = `${px}px Anton`; c.fillStyle = RED; c.textAlign = 'center'; c.fillText(tot.text, W / 2, y + 40); c.strokeStyle = RED; c.lineWidth = 3; const tw = c.measureText(tot.text).width; rr(c, W / 2 - tw / 2 - 14, y + 16, tw + 28, 48, 6); c.stroke(); }
    c.restore();
  };

  // ---- claim tag ----
  EK.claim = (c, x, y, s, text, t = 1, kind = 'amber') => {
    const u = eback(cl(t)); if (u <= 0) return; const col = kind === 'blue' ? BLUE : kind === 'grey' ? '#6a6e78' : AMBER;
    c.save(); c.translate(x, y); c.scale(s * u, s * u); c.font = '26px Oswald'; const w = c.measureText(text).width + 52;
    drop(c, 10, 4, .35); c.fillStyle = 'rgba(20,18,24,.9)'; rr(c, -w / 2, -22, w, 44, 22); c.fill(); noDrop(c);
    c.strokeStyle = col; c.lineWidth = 3; rr(c, -w / 2, -22, w, 44, 22); c.stroke();
    c.fillStyle = col; c.beginPath(); c.arc(-w / 2 + 22, 0, 7, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, 12, 1); c.restore();
  };

  // ---- faceless silhouette ----
  EK.silhouette = (c, x, y, s, label, o = {}) => {
    c.save(); c.globalAlpha *= o.alpha ?? 1; c.translate(x, y); c.scale(s, s); const col = o.col || '#24222c';
    if (window.PR && PR.shadow) PR.shadow(c, 0, 0, 60, .3);
    c.fillStyle = col; const by = o.sit ? -150 : -210;
    c.beginPath(); c.moveTo(-48, o.sit ? -40 : 0); c.lineTo(-52, by + 40); c.quadraticCurveTo(-50, by, 0, by - 6); c.quadraticCurveTo(50, by, 52, by + 40); c.lineTo(48, o.sit ? -40 : 0); c.closePath(); c.fill();
    if (!o.sit) { c.fillRect(-40, -70, 30, 70); c.fillRect(10, -70, 30, 70); }
    c.beginPath(); c.arc(0, by - 52, 46, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.arc(-14, by - 66, 16, 0, 7); c.fill();
    c.font = '54px Anton'; c.fillStyle = 'rgba(255,255,255,.55)'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 0, by - 50);
    if (label) { c.font = '26px Oswald'; const w = c.measureText(label).width + 30; c.fillStyle = 'rgba(20,18,24,.88)'; rr(c, -w / 2, by - 150, w, 40, 20); c.fill(); c.fillStyle = '#fff'; c.fillText(label, 0, by - 129); }
    c.restore();
  };

  // ---- phone story card ----
  EK.story = (c, x, y, s, idx = 0, lines = [], lit = 1) => {
    c.save(); c.translate(x, y); c.scale(s, s); const W = 300, H = 530;
    glow(c, 0, 0, 380, '255,200,140', .18 * lit);
    drop(c, 26, 12, .5); c.fillStyle = '#121216'; rr(c, -W / 2 - 10, -H / 2 - 10, W + 20, H + 20, 34); c.fill(); noDrop(c);
    const g = c.createLinearGradient(0, -H / 2, 0, H / 2); g.addColorStop(0, lit > .5 ? '#3a2a5a' : '#1e1a2a'); g.addColorStop(1, lit > .5 ? '#c8564a' : '#2a1e26'); c.fillStyle = g; rr(c, -W / 2, -H / 2, W, H, 26); c.fill();
    for (let i = 0; i < 7; i++) { const sw = (W - 40) / 7; c.fillStyle = i < idx ? 'rgba(255,255,255,.9)' : i === idx ? `rgba(255,255,255,${.45 + .5 * lit})` : 'rgba(255,255,255,.3)'; rr(c, -W / 2 + 16 + i * sw + 2, -H / 2 + 14, sw - 4, 5, 2); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.arc(-W / 2 + 34, -H / 2 + 46, 15, 0, 7); c.fill(); tx(c, 'ethan', -W / 2 + 58, -H / 2 + 46, 20, 'rgba(255,255,255,.85)');
    let yy = -H / 2 + 120; c.globalAlpha *= .35 + .65 * lit;
    for (const L0 of lines) { c.font = '30px Anton'; const ws = wrap(c, L0, W - 50); for (const w of ws) { tx(c, w, 0, yy, 30, '#fff', 'center', 'Anton'); yy += 40; } yy += 14; }
    c.restore();
  };

  // ---- quote card ----
  EK.quote = (c, x, y, w, text, t = 1, o = {}) => {
    const u = eo(cl(t)); if (u <= 0) return; c.save(); c.translate(x, y); c.scale(1, .2 + .8 * u); c.globalAlpha *= Math.min(1, u * 1.6);
    c.font = '44px Anton'; const ls = wrap(c, `“${text}”`, w - 60); const h = ls.length * 54 + (o.who ? 70 : 40);
    drop(c, 18, 8, .45); c.fillStyle = '#fbf7ee'; rr(c, -w / 2, -h / 2, w, h, 12); c.fill(); noDrop(c);
    c.fillStyle = o.col || RED; c.fillRect(-w / 2, -h / 2, 10, h);
    ls.forEach((l, i) => tx(c, l, 0, -h / 2 + 46 + i * 54, 44, INK, 'center', 'Anton'));
    if (o.who) tx(c, o.who, w / 2 - 24, h / 2 - 26, 24, '#6a6460', 'right', 'Oswald');
    c.restore();
  };

  // ---- tier list ----
  EK.tier = (c, x, y, s, t = 1) => {
    c.save(); c.translate(x, y); c.scale(s, s); const W = 760, RH = 96, cols = ['#e85a5a', '#f0a03a', '#f0d84a', '#8ad05a', '#5ab0e8'], names = ['S', 'A', 'B', 'C', 'D'];
    drop(c, 20, 10, .45); c.fillStyle = '#1a1a20'; rr(c, -W / 2 - 10, -RH * 2.5 - 10, W + 20, RH * 5 + 20, 12); c.fill(); noDrop(c);
    names.forEach((n, i) => { const yy = -RH * 2.5 + i * RH; c.fillStyle = cols[i]; c.fillRect(-W / 2, yy + 2, 100, RH - 4); tx(c, n, -W / 2 + 50, yy + RH / 2, 54, INK, 'center', 'Anton'); c.fillStyle = '#2a2a32'; c.fillRect(-W / 2 + 104, yy + 2, W - 104, RH - 4); });
    const drops = [[0, 0], [1, 1], [3, 0], [0, 1], [2, 0], [4, 0], [1, 2], [2, 1]];
    drops.forEach(([row, k], i) => { const ti = i / drops.length; const du = seg(t, ti, ti + .14); if (du <= 0) return; const tx0 = -W / 2 + 160 + k * 110, ty = -RH * 2.5 + row * RH + RH / 2, yy = ty - (1 - eback(du)) * 160;
      c.save(); c.translate(tx0, yy); c.fillStyle = '#e8384a'; c.beginPath(); c.moveTo(0, 22); c.bezierCurveTo(-40, -6, -22, -34, 0, -16); c.bezierCurveTo(22, -34, 40, -6, 0, 22); c.fill();
      c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(-4, -18); c.lineTo(4, -4); c.lineTo(-4, 6); c.lineTo(3, 18); c.stroke(); c.restore(); });
    c.restore();
  };

  // ---- scoreboard ----
  EK.scoreboard = (c, x, y, s, rows = [], lt = 0) => {
    c.save(); c.translate(x, y); c.scale(s, s); const W = 900, RH = 96, H = rows.length * RH + 40;
    drop(c, 24, 10, .5); c.fillStyle = '#121418'; rr(c, -W / 2, -H / 2, W, H, 14); c.fill(); noDrop(c);
    rows.forEach((r, i) => { const yy = -H / 2 + 20 + i * RH, u = (r.t ?? 0) <= 0 ? 1 : seg(lt, r.t, r.t + .35); c.fillStyle = '#1e2128'; rr(c, -W / 2 + 16, yy + 4, W - 32, RH - 8, 8); c.fill();
      tx(c, r.l, -W / 2 + 40, yy + RH / 2, 40, '#e8e8ee', 'left', 'Anton');
      if (u > 0) { c.save(); c.translate(W / 2 - 40, yy + RH / 2); c.scale(1, Math.abs(Math.cos((1 - u) * Math.PI / 2)) || .01); tx(c, r.r, 0, 0, 40, r.col || '#f0c84a', 'right', 'Anton'); c.restore(); } });
    c.restore();
  };

  // ---- camcorder ----
  EK.camcorder = (c, x, y, s, rec = 0) => {
    c.save(); c.translate(x, y); c.scale(s * .5, s * .5);
    drop(c, 10, 5, .4); c.fillStyle = '#2a2a30'; rr(c, -70, -36, 130, 72, 12); c.fill(); noDrop(c);
    c.fillStyle = '#16161a'; rr(c, 56, -28, 46, 56, 10); c.fill(); c.fillStyle = '#3a4a6a'; c.beginPath(); c.arc(100, 0, 22, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.arc(94, -7, 7, 0, 7); c.fill();
    c.fillStyle = '#3a3a42'; rr(c, -60, -64, 60, 30, 6); c.fill();
    if (rec > 0 && Math.floor(performance.now ? 0 : 0) === 0) { c.fillStyle = `rgba(255,40,40,${rec})`; c.beginPath(); c.arc(-48, -20, 7, 0, 7); c.fill(); glow(c, -48, -20, 24, '255,60,60', .5 * rec); }
    c.restore();
  };

  // ---- barrister wig ----
  EK.wig = (c, x, y, r) => {
    c.save(); c.fillStyle = '#f2efe6'; c.strokeStyle = INK; c.lineWidth = 2.5;
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1.02 + i * .12); const px = x + Math.cos(a) * r * 1.02, py = y + Math.sin(a) * r * 1.0; c.beginPath(); c.arc(px, py, r * .26, 0, 7); c.fill(); c.stroke(); }
    for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(x + sd * r * 1.05, y + r * (.05 + k * .3), r * .2, 0, 7); c.fill(); c.stroke(); }
    c.restore();
  };

  // ---- route card ----
  EK.mapRoute = (c, lt, t0 = 0) => {
    const u = seg(lt, t0, t0 + .4); if (u <= 0) return; c.save(); c.globalAlpha *= eo(u);
    const x = 360, y = 150, W = 1200, H = 150; drop(c, 20, 8, .45); c.fillStyle = 'rgba(16,20,32,.86)'; rr(c, x, y, W, H, 18); c.fill(); noDrop(c);
    const pts = [[x + 140, y + 92, 'ISRAEL'], [x + W / 2, y + 92, 'NEW YORK'], [x + W - 140, y + 92, 'LOS ANGELES']];
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.setLineDash([10, 10]); c.lineWidth = 4; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); c.lineTo(pts[2][0], pts[2][1]); c.stroke(); c.setLineDash([]);
    const pu = eio(seg(lt, t0 + .4, t0 + 2.4)), px = pts[0][0] + (pts[2][0] - pts[0][0]) * pu;
    pts.forEach(([px2, py, n], i) => { const on = px >= px2 - 4; c.fillStyle = on ? '#f0c84a' : '#6a6e78'; c.beginPath(); c.arc(px2, py, 12, 0, 7); c.fill(); tx(c, n, px2, py - 44, 34, on ? '#fff' : '#9a9ea8', 'center', 'Anton'); });
    c.save(); c.translate(px, y + 92 - Math.sin(pu * Math.PI * 2) * 6); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(26, 0); c.lineTo(-18, -8); c.lineTo(-24, 0); c.lineTo(-18, 8); c.closePath(); c.fill(); c.fillRect(-6, -22, 8, 44); c.restore();
    c.restore();
  };
  return EK;
})();
