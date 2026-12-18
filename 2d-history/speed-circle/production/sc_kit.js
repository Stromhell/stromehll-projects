// Speed Circle (SC) kit: cast + devices for "How $3.7 Million Cost Kai Cenat His Friends". Loaded after mb_kit.js. window.SC.
// All people are stylised Gumball-rig stand-ins: NO likeness, no real logos (Twitch, YouTube, AMP, FaZe, Clover = plain text in our fonts only).
// Everyone drawn is an adult. No children. Flicker is always a smooth sine (never a per-frame random hash).
// Figure size reference (gumball rig): standing figure at s 1 is ~390 px tall (feet y -> top of hair); seated hip (rig_v5) = y_feet - 47.6*s.
//
// CAST (each returns { look }; spread into a figure: { x, y, s, ...SC.KAI(), pose, mood, t }):
//   SC.KAI(v)       Kai Cenat stand-in: dark skin, locs tied up in a top knot with a few hanging at the back (look.sc.locs), thin moustache
//                   (look.sc.tache), oversized red hoodie, black joggers, white trainers. scale 1.04. v 'stream': + gaming headset (look.pr.headset).
//   SC.SPEED()      IShowSpeed stand-in: dark skin, short hair, slim (scale .98), white football-style shirt with a plain black 7 on the chest
//                   (look.sc.num, no crest), black shorts (look.pr.shorts) over bare legs, white trainers (socks not drawn: rig has no ankle hook).
//   SC.RAY(o)       young Taiwanese man: black straight hair with a fringe (look.sc.fringe), round glasses (o.glasses !== false), grey hoodie,
//                   dark jeans, backpack straps on the chest (look.sc.pack colour; o.pack === false removes it).
//   SC.REGGIE()     dark skin, short twists (look.sc.twists), green jacket over a white tee, dark jeans.
//   SC.FANUM()      dark skin, bald with buzz shading (look.mb.buzz), full short beard, black tee, bare arms, gold chain (look.pr.chain). scale 1.06.
//   SC.ADIN()       light skin, short dark hair, beard stubble, black tee, jeans.
//   SC.JAKEPAUL()   light skin, bleached blond short hair, white tank top (bare arms), grey joggers. scale 1.06.
//   SC.BANKS(o)     light skin, dark buzz cut, black hoodie, forearm tattoos (o.tattoo !== false, via look.mb.tattoo).
//   SC.CAMERAMAN()  Speed's cameraman: backwards-style dark cap (look.pr.cap), black tee, cargo trousers, small handheld camera rig drawn in
//                   the NEAR hand (look.sc.cam; works with any arms; your own hold.near is still drawn after it). Raise the arm to film: arms shR ~70.
//   SC.FRIEND(k, opts)  varied young-adult friends for Clover Boys / AMP / FaZe crowds. k cycles skin/hair/top (k%3==2 women).
//                   opts.clover: small plain four-leaf clover pin on the chest (look.sc.clover).
//   Extra look flags (look.sc, figure-local, drawn through the hat/hold hooks): locs (colour), tache (colour), twists (colour), fringe (colour),
//     num (string), pack (colour), clover (true), cam (true). MB flags (look.mb), PR flags (look.pr), WN flags (look.wn) still work.
//
// DEVICES (WORLD = plate px drawn in S.D.live / S.D.front; SCREEN = 1920x1080 drawn in S.D.over; "either" = whatever space you call it in):
//   SC.meter(c, lt, value, opts)   SCREEN. THE METER: panel top-right, right edge x 1880 (opts.x), top y 28 (opts.y), 380 wide (opts.w); height 124
//        + 46 per item row. Small label '$ CARRIED BY KAI' (opts.label), big gold Anton '$3,700,000' (Math.round(value), commas).
//        opts.items [{label, u 0..1, amt}] rows tick in (slide + coin pop at u>0; amt e.g. '$1.2M' shown on the right).
//        opts.crack 0..1: red crack lines across the panel + smooth sine red flicker on the digits. opts.alpha. lt = shot-local time (pulses).
//   SC.circle(c, x, y, r, opts)    either. THE CIRCLE: glowing ring CENTRE (x,y), radius r, n friend-head icons on it (icon radius r*.15, min 12).
//        The lead stands at the centre (draw him yourself, after this). opts {n (default 10), glow 'r,g,b' (default gold 255,200,80), leave [0..1 per
//        icon: drifts outward 1.2r and fades], dim 0..1 (whole ring greys), crack 0..1 (ring breaks into arcs that drift apart), t (slow rotation +
//        glow breathing), label (Anton text under the ring), alpha}.
//   SC.comments(c, x, y, w, items, t, opts)  SCREEN. column of plain comment cards TOP-LEFT (x,y), width w, card h 92 (+12 gap).
//        items [{user, text, likes}]; card i slides up + fades in at t = i*gap (opts.gap default .7 s); t = seconds since start. opts {alpha, max
//        (visible cards, default 4: older ones scroll off the top)}.
//   SC.phone(c, x, y, s, opts)     either. hand-sized phone CENTRE, 120x236 units * s. opts {mode 'call'|'chat', name, t, lines (chat: [[text, me?]]), rot}.
//        call: avatar, name, 'calling...', pulsing green answer button + red decline. chat: bubbles appear one per .6 s of t.
//   SC.suitcase(c, x, y, s, opts)  WORLD. rolling suitcase bottom-centre on the floor, body 130x180 units * s, handle up (+120); opts {col, t (tiny
//        wobble), handle 0..1 (extension), sticker text (default 'TOKYO')}.
//   SC.streamUI(c, x, y, w, h, opts) either. plain live-stream overlay frame TOP-LEFT (x,y) w x h: red LIVE pill, eye + viewer count rolling to
//        opts.viewers over opts.t (s), chat column on the right (opts.chat lines scroll; default generic lines), opts {alpha, title}.
//   SC.houseKey(c, x, y, s, t)     either. house key hanging from a ring at (x,y) (key ~150 units long * s), swings with t; tag 'HOUSE'.
//   SC.cloverSign(c, x, y, s, t)   WORLD. plain yard sign bottom-centre on the ground: two posts, board 300x150 units * s ('CLOVER BOYS' + a
//        four-leaf clover drawn in code), board top ~ y - 330*s; t sways it gently.
window.SC = (() => {
  const SC = {};
  const L = (o, add) => { const r = JSON.parse(JSON.stringify(o)); if (add) { if (add.look) Object.assign(r.look, add.look); for (const k of ['wn', 'pr', 'mb', 'sc']) if (add[k]) r.look[k] = Object.assign({}, r.look[k] || {}, add[k]); } return r; };
  const cl = (v) => Math.max(0, Math.min(1, v));
  const eo = (u) => 1 - Math.pow(1 - u, 3);
  const eback = (u) => { const c1 = 1.70158, c3 = c1 + 1; return u <= 0 ? 0 : 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); };
  const INK = '#1a1410', RED = '#c8262e', GOLD = '#f2c14a', GREEN = '#2fbf5a';
  const sh = (h, f) => RIG.shadeHex(h, f);
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const tx = (c, s, x, y, px, col = '#fff', al = 'left', fam = 'Oswald') => { c.font = `${px}px ${fam}`; c.fillStyle = col; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(s, x, y); };
  const fit = (c, s, maxW, px, fam) => { c.font = `${px}px ${fam}`; const w = c.measureText(s).width; return w > maxW ? px * maxW / w : px; };
  const drop = (c, blur = 18, oy = 8, a = .4) => { c.shadowColor = `rgba(0,0,0,${a})`; c.shadowBlur = blur; c.shadowOffsetY = oy; };
  const noDrop = (c) => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetY = 0; };
  const glow = (c, x, y, rad, col, a) => { if (a <= 0 || rad <= 0) return; c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x - rad, y - rad, rad * 2, rad * 2); c.restore(); };
  const ink = (c, w = 3) => { c.strokeStyle = INK; c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); };
  const shadow = (c, x, y, w, a = .32) => { c.save(); c.translate(x, y); c.scale(1, .2); const g = c.createRadialGradient(0, 0, 0, 0, 0, w); g.addColorStop(0, `rgba(20,14,10,${a})`); g.addColorStop(1, 'rgba(20,14,10,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, w, 0, 7); c.fill(); c.restore(); };
  const wrap = (c, s, maxW) => { const out = []; let cur = ''; for (const w of String(s).split(' ')) { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; } if (cur) out.push(cur); return out; };

  // four-leaf clover CENTRE, leaf radius r
  const clover = (c, x, y, r, col = '#2fa04a', rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot);
    c.strokeStyle = sh(col, -.35); c.lineWidth = r * .28; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(r * .5, r * 1.3, r * 1.1, r * 1.8); c.stroke();
    for (let k = 0; k < 4; k++) { c.save(); c.rotate(k * Math.PI / 2 + Math.PI / 4); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-r * 1.1, -r * .5, -r * .7, -r * 1.6, 0, -r * 1.05); c.bezierCurveTo(r * .7, -r * 1.6, r * 1.1, -r * .5, 0, 0);
      const g = c.createLinearGradient(0, 0, 0, -r * 1.4); g.addColorStop(0, sh(col, -.2)); g.addColorStop(1, sh(col, .2)); c.fillStyle = g; c.fill(); c.strokeStyle = INK; c.lineWidth = Math.max(1.2, r * .14); c.stroke(); c.restore(); }
    c.restore(); };

  // ======================= FIGURE EXTRAS (look.sc) =======================
  const R6 = window.RIG6, F0 = R6.figure;
  R6.figure = (ctx, o) => {
    const Lk = o.look, X = Lk && Lk.sc; if (!X) return F0(ctx, o);
    const o2 = Object.assign({}, o); o2.out = o.out || {}; const out = o2.out, userHat = o.hat;
    const sf = (o.s ?? 1) * ((Lk.pr && Lk.pr.scale) || 1) * ((Lk.wn && Lk.wn.scale) || 1);
    o2.hat = (c, hx, hy, r) => {
      const rx = 53, ry = 57, Xh = hx, Y = hy + ry * .08, hipY = (out.hipY ?? -154 * sf) / sf, ln = Math.max(-.5, Math.min(.5, (hx - 3) / 120)), nk = { x: ln * 104, y: hipY - 104 * Math.cos(ln) };
      c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
      const torso = () => { c.beginPath(); c.ellipse(nk.x * .5 + 4, (nk.y + hipY) / 2 + 2, 37, 60, ln * .5, 0, 7); };
      if (X.pack) { const col = X.pack; c.save(); torso(); c.clip(); for (const dx of [-14, 22]) { c.fillStyle = col; c.beginPath(); c.moveTo(nk.x * .5 + dx - 6, nk.y + 6); c.lineTo(nk.x * .5 + dx + 6, nk.y + 6); c.lineTo(nk.x * .3 + dx + 9, hipY - 10); c.lineTo(nk.x * .3 + dx - 3, hipY - 10); c.closePath(); c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); c.fillStyle = '#c8ccd4'; c.fillRect(nk.x * .4 + dx - 4, nk.y + 50, 10, 6); } c.restore(); }
      if (X.num) { const px0 = nk.x * .6 + 10, py0 = nk.y + 54; c.save(); c.translate(px0, py0); c.rotate(ln * .6); c.font = '44px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 4; c.strokeStyle = '#ffffff'; c.strokeText(X.num, 0, 0); c.fillStyle = '#16161c'; c.fillText(X.num, 0, 0); c.restore();
        c.save(); torso(); c.clip(); c.fillStyle = 'rgba(20,20,30,.85)'; c.fillRect(-60, nk.y - 2, 140, 7); c.restore(); }
      if (X.clover) clover(c, nk.x * .6 + 22, nk.y + 30, 5.5, '#36b04e', .3);
      if (X.twists) { const col = X.twists; c.save(); for (let k = 0; k < 15; k++) { const a = Math.PI * (1.02 + k * .062), px = Xh + Math.cos(a) * rx * 1.0, py = Y - ry * .08 + Math.sin(a) * ry * 1.02; c.fillStyle = k % 2 ? col : sh(col, .18); c.beginPath(); c.ellipse(px, py, 7, 11, a + Math.PI / 2, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 1.8; c.stroke(); } c.restore(); }
      if (X.locs) { const col = X.locs; c.save();
        const rope = (pts, w) => { c.beginPath(); pts.forEach(([px, py], i) => i ? c.lineTo(px, py) : c.moveTo(px, py)); c.strokeStyle = INK; c.lineWidth = w + 4; c.stroke(); c.strokeStyle = col; c.lineWidth = w; c.stroke(); c.strokeStyle = sh(col, .25); c.lineWidth = 2; c.setLineDash([4, 5]); c.stroke(); c.setLineDash([]); };
        for (let k = 0; k < 4; k++) rope([[Xh - rx * .7 - k * 4, Y - ry * .2], [Xh - rx * (.95 + k * .05), Y + ry * .4], [Xh - rx * (.9 + k * .08), Y + ry * (.95 + k * .06)]], 9);
        c.fillStyle = col; c.beginPath(); c.ellipse(Xh - 4, Y - ry * .55, rx * 1.03, ry * .62, 0, Math.PI, 0); c.fill(); ink(c, 3);
        for (let k = 0; k < 7; k++) { const a = Math.PI * (1.08 + k * .12); rope([[Xh + Math.cos(a) * rx * .95, Y - ry * .5 + Math.sin(a) * ry * .5], [Xh - 2 + Math.cos(a) * 12, Y - ry * 1.12]], 8); }
        c.fillStyle = sh(col, -.1); c.beginPath(); c.ellipse(Xh - 2, Y - ry * 1.3, 24, 18, 0, 0, 7); c.fill(); ink(c, 3);
        for (let k = 0; k < 3; k++) { c.strokeStyle = sh(col, .25); c.lineWidth = 2; c.beginPath(); c.arc(Xh - 2, Y - ry * 1.3, 8 + k * 5, 3.6, 5.8); c.stroke(); }
        c.fillStyle = RED; rr(c, Xh - 14, Y - ry * 1.12, 26, 7, 3); c.fill(); ink(c, 1.8);
        c.restore(); }
      if (X.fringe) { const col = X.fringe; c.save(); c.fillStyle = col; c.beginPath(); c.moveTo(Xh - rx * .9, Y - ry * .45); c.quadraticCurveTo(Xh, Y - ry * 1.25, Xh + rx * .98, Y - ry * .5);
        for (let k = 0; k <= 6; k++) { const fx = Xh + rx * .98 - k * rx * .3, fy = Y - ry * (.32 + (k % 2) * .1); c.lineTo(fx, fy); } c.closePath(); c.fill(); ink(c, 2.6);
        c.strokeStyle = sh(col, .35); c.lineWidth = 2; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(Xh - rx * .3 + k * 18, Y - ry * .95); c.lineTo(Xh - rx * .2 + k * 20, Y - ry * .5); c.stroke(); } c.restore(); }
      if (X.tache) { c.fillStyle = X.tache; c.beginPath(); c.ellipse(Xh + rx * .5, Y + ry * .42, 15, 3.2, -.05, 0, 7); c.fill(); }
      c.restore(); if (userHat) userHat(c, hx, hy, r);
    };
    if (X.cam) { const uh = o.hold || {};
      const cam = (c) => { c.save(); c.translate(4, -6); drop(c, 6, 3, .3); c.fillStyle = '#26262c'; rr(c, -16, -18, 44, 30, 6); c.fill(); noDrop(c); ink(c, 2.6);
        c.fillStyle = '#3a3a44'; c.beginPath(); c.arc(32, -3, 11, 0, 7); c.fill(); ink(c, 2.4); c.fillStyle = '#5a8ad0'; c.beginPath(); c.arc(32, -3, 5.5, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.arc(30, -5, 2, 0, 7); c.fill();
        c.fillStyle = '#1a1a1e'; rr(c, -6, 10, 12, 24, 3); c.fill(); ink(c, 2); c.fillStyle = '#3a3a44'; rr(c, -12, -30, 22, 12, 3); c.fill(); ink(c, 2); c.fillStyle = '#e8343a'; c.beginPath(); c.arc(20, -13, 2.6, 0, 7); c.fill(); c.restore(); };
      o2.hold = { near: (c, t) => { cam(c); uh.near && uh.near(c, t); }, far: uh.far }; }
    return F0(ctx, o2);
  };

  // ======================= CAST =======================
  const B = () => PR.LOGAN();
  SC.KAI = (v) => L(B(), { look: { hair: 'bald', hairCol: '#1a1210', streak: '#1a1210', skin: '#7a4a2e', top: 'hoodie', topCol: '#d8303a', inner: '#d8303a', innerStripe: '#a01e28', legs: '#1c1c22', cuff: '#2a2a30', shoes: '#f6f6f6', sole: '#dcdcdc', seed: 7000 }, pr: { stubble: null, scale: 1.04, headset: v === 'stream' ? '#22222a' : undefined }, sc: { locs: '#2a1c14', tache: '#1a1210' } });
  SC.SPEED = () => L(B(), { look: { hair: 'short', hairCol: '#141010', streak: '#2a2220', skin: '#6a4028', top: 'tee', topCol: '#f6f6f8', inner: '#f6f6f8', bareArms: true, bareLegs: true, legs: '#6a4028', shoes: '#f4f4f4', sole: '#cfcfcf', seed: 7010 }, pr: { stubble: null, scale: .98, shorts: '#18181e', band: '#18181e' }, sc: { num: '7' } });
  SC.RAY = (o = {}) => L(B(), { look: { hair: 'short', hairCol: '#121214', streak: '#2a2a30', skin: '#f2d2b0', glasses: o.glasses !== false, top: 'hoodie', topCol: '#8c9098', inner: '#8c9098', innerStripe: '#6a6e76', legs: '#2a3448', shoes: '#30343c', sole: '#e8e8e8', seed: 7020 }, pr: { stubble: null, scale: .99 }, sc: { fringe: '#121214', pack: o.pack === false ? undefined : '#2a4a7a' } });
  SC.REGGIE = () => L(B(), { look: { hair: 'short', hairCol: '#141010', streak: '#2a2220', skin: '#5e3a24', top: 'jacket', topCol: '#3a7a3e', inner: '#f2f2f2', tie: null, legs: '#24283a', shoes: '#f0f0f0', sole: '#d0d0d0', seed: 7030 }, pr: { stubble: null, scale: 1.02 }, sc: { twists: '#1c1410' } });
  SC.FANUM = () => L(B(), { look: { hair: 'bald', hairCol: '#1a1210', streak: '#1a1210', skin: '#6e4430', top: 'tee', topCol: '#16161a', inner: '#16161a', bareArms: true, legs: '#2a2e3a', shoes: '#f0f0f0', sole: '#d8d8d8', seed: 7040 }, pr: { stubble: null, chain: true, scale: 1.06 }, wn: { beard: 'short', beardCol: '#141010' }, mb: { buzz: '#1a1210' } });
  SC.ADIN = () => L(B(), { look: { hair: 'short', hairCol: '#2a1c14', streak: '#4a3424', skin: '#f0c8a2', top: 'tee', topCol: '#18181c', inner: '#18181c', legs: '#2c3a56', shoes: '#f0f0f0', sole: '#d8d8d8', seed: 7050 }, pr: { stubble: '#2a1c14', scale: 1.0 } });
  SC.JAKEPAUL = () => L(B(), { look: { hair: 'short', hairCol: '#f0dc8a', streak: '#fff2b8', skin: '#f0c4a0', top: 'tee', topCol: '#fafafa', inner: '#fafafa', bareArms: true, legs: '#8a8e96', shoes: '#f4f4f4', sole: '#d8d8d8', seed: 7060 }, pr: { stubble: null, scale: 1.06 } });
  SC.BANKS = (o = {}) => L(B(), { look: { hair: 'bald', hairCol: '#2a1c14', streak: '#2a1c14', skin: '#eebd98', top: 'hoodie', topCol: '#1a1a20', inner: '#1a1a20', innerStripe: '#30303a', legs: '#2a2a32', shoes: '#1a1a1e', sole: '#e8e8e8', seed: 7070 }, pr: { stubble: '#3a2a1a', scale: 1.04 }, mb: Object.assign({ buzz: '#2a1c14' }, o.tattoo === false ? {} : { tattoo: '#24405a' }) });
  SC.CAMERAMAN = () => L(B(), { look: { hair: 'short', hairCol: '#3a2a1a', streak: '#5a4430', skin: '#d9a57c', top: 'tee', topCol: '#1c1c22', inner: '#1c1c22', legs: '#5a5a44', shoes: '#2a2a2e', sole: '#e0e0e0', seed: 7080 }, pr: { stubble: '#3a2a1a', cap: '#2a2a32', scale: 1.0 }, sc: { cam: true } });
  const FSK = ['#8a5a3a', '#f2c6a0', '#5e3a24', '#c99068', '#7a4a2e', '#e6b48a', '#a8704a', '#6a4228'], FHC = ['#141010', '#3a2a1a', '#1a1210', '#6a4426', '#141010', '#c89a5a', '#2a1c14', '#141010'];
  const FTOP = ['#e8a32a', '#3a6ab0', '#2a9a6a', '#7a4ab0', '#c8462e', '#2a2a30', '#d86a9a', '#4a8a9a'];
  SC.FRIEND = (k = 0, op = {}) => { const col = FTOP[k % 8], sc = op.clover ? { clover: true } : {};
    if (k % 3 === 2) return L(JH.WOMAN(k), { look: { hair: ['long', 'bun', 'curly', 'long'][(k >> 1) % 4], bun: ((k >> 1) % 4) === 1, hairCol: FHC[k % 8], streak: sh(FHC[k % 8], .25), skin: FSK[k % 8], top: k % 2 ? 'hoodie' : 'tee', topCol: col, inner: col, legs: ['#1c1c22', '#2a3448', '#3a3a44'][k % 3], shoes: '#f0f0f0', sole: '#d0d0d0', seed: 7100 + k }, sc });
    return L(B(), { look: { hair: ['short', 'curly', 'bald', 'swept', 'short'][(k >> 1) % 5], hairCol: FHC[k % 8], streak: sh(FHC[k % 8], .25), skin: FSK[k % 8], top: k % 4 === 1 ? 'hoodie' : 'tee', topCol: col, inner: col, innerStripe: sh(col, -.2), legs: ['#1c1c22', '#2a3448', '#3a3a44'][k % 3], shoes: '#f0f0f0', sole: '#d0d0d0', seed: 7100 + k },
      pr: { stubble: k % 4 === 0 ? '#2a1c14' : null, scale: [1, 1.03, .98, 1.02][k % 4], cap: k % 5 === 3 ? '#1c1c22' : undefined }, wn: k % 6 === 4 ? { beard: 'short' } : {}, sc: Object.assign(sc, k % 7 === 5 ? { twists: FHC[k % 8] } : {}) }); };

  // ======================= THE METER (screen) =======================
  SC.meter = (c, lt, value, o = {}) => {
    const al = o.alpha ?? 1; if (al <= 0) return;
    const items = o.items || [], W = o.w || 380, H = 124 + items.length * 46, x1 = o.x ?? 1880, x0 = x1 - W, y0 = o.y ?? 28, cr = cl(o.crack || 0);
    c.save(); c.globalAlpha *= al;
    drop(c, 22, 8, .5); const g = c.createLinearGradient(0, y0, 0, y0 + H); g.addColorStop(0, 'rgba(30,34,30,.95)'); g.addColorStop(1, 'rgba(10,14,12,.95)'); c.fillStyle = g; rr(c, x0, y0, W, H, 14); c.fill(); noDrop(c);
    c.save(); rr(c, x0, y0, W, H, 14); c.clip(); c.fillStyle = cr > 0 ? RED : '#2fa04a'; c.fillRect(x0, y0, 10, H); c.fillStyle = 'rgba(255,255,255,.05)'; c.fillRect(x0, y0, W, 52);
    if (cr > 0) { const fl = .5 + .5 * Math.sin(lt * 7.3) * Math.sin(lt * 2.1 + 1); c.fillStyle = `rgba(200,30,30,${.22 * cr * fl})`; c.fillRect(x0, y0, W, H); } c.restore();
    c.strokeStyle = INK; c.lineWidth = 4; rr(c, x0, y0, W, H, 14); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 2; rr(c, x0 + 4, y0 + 4, W - 8, H - 8, 11); c.stroke();
    const lab = o.label || '$ CARRIED BY KAI'; tx(c, lab, x0 + 26, y0 + 22, fit(c, lab, W - 60, 19, 'Oswald'), 'rgba(255,255,255,.8)', 'left', 'Oswald');
    const s = '$' + Math.round(value).toLocaleString('en-US'), px = fit(c, s, W - 50, 62, 'Anton'), dy = y0 + 72;
    const fl = cr > 0 ? .5 + .5 * Math.sin(lt * 9) * Math.sin(lt * 3.3 + .7) : 0, dcol = cr > 0 ? `rgb(255,${Math.round(210 - 150 * cr * fl)},${Math.round(74 - 40 * cr * fl)})` : '#ffd24a';
    tx(c, s, x0 + 29, dy + 3, px, 'rgba(0,0,0,.5)', 'left', 'Anton'); c.save(); if (cr > 0) { c.shadowColor = '#ff2a2a'; c.shadowBlur = 18 * cr * fl; } tx(c, s, x0 + 26, dy, px, dcol, 'left', 'Anton'); c.restore();
    items.forEach((it, i) => { const u = cl(it.u ?? 1); if (u <= 0) return; const yy = y0 + 124 + i * 46 + 8, e = eo(cl(u * 1.4)), pp = eback(cl(u * 2.2));
      c.save(); c.globalAlpha *= e; c.translate((1 - e) * 40, 0); c.fillStyle = 'rgba(255,255,255,.06)'; rr(c, x0 + 22, yy - 4, W - 44, 38, 8); c.fill();
      c.save(); c.translate(x0 + 44, yy + 15); c.scale(pp, pp); c.fillStyle = GOLD; c.beginPath(); c.arc(0, 0, 13, 0, 7); c.fill(); ink(c, 2.4); tx(c, '$', 0, 1, 16, '#8a5a10', 'center', 'Anton'); c.restore();
      glow(c, x0 + 44, yy + 15, 34, '255,210,80', .5 * (1 - cl(u * 1.6)));
      tx(c, it.label, x0 + 68, yy + 16, fit(c, it.label, W - 190, 24, 'Anton'), '#f2f2f2', 'left', 'Anton'); if (it.amt) tx(c, it.amt, x1 - 32, yy + 16, 22, '#8ee0a0', 'right', 'Anton');
      c.restore(); });
    if (cr > 0) { c.save(); rr(c, x0, y0, W, H, 14); c.clip(); c.strokeStyle = `rgba(255,70,60,${.9})`; c.lineWidth = 3; c.lineJoin = 'miter';
      const cracks = [[x0 + W * .62, y0], [x0 + W * .2, y0 + H], [x1, y0 + H * .55]]; cracks.forEach(([sx, sy], j) => { const n = Math.ceil(7 * cr); c.beginPath(); c.moveTo(sx, sy); let px2 = sx, py2 = sy; const tx2 = x0 + W * .5, ty2 = y0 + H * .5;
        for (let k = 1; k <= n; k++) { const f = k / 7; px2 = sx + (tx2 - sx) * f + Math.sin(k * 3.1 + j) * 18; py2 = sy + (ty2 - sy) * f + Math.cos(k * 2.3 + j * 2) * 12; c.lineTo(px2, py2); } c.stroke();
        c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1; c.stroke(); c.strokeStyle = 'rgba(255,70,60,.9)'; c.lineWidth = 3; }); c.restore(); }
    c.restore();
  };

  // ======================= THE CIRCLE (either) =======================
  const ISK = ['#7a4a2e', '#f2c6a0', '#5e3a24', '#c99068', '#e6b48a', '#8a5a3a', '#f4d0b0', '#6a4228'], IHC = ['#141010', '#3a2a1a', '#1a1210', '#c89a5a', '#141010', '#6a4426', '#2a1c14', '#141010'];
  const headIcon = (c, x, y, r, k) => { const sk = ISK[k % 8], hc = IHC[k % 8];
    c.fillStyle = sh(FTOP[k % 8], -.1); c.beginPath(); c.ellipse(x, y + r * 1.25, r * 1.05, r * .6, 0, Math.PI, 0); c.fill(); ink(c, Math.max(1.5, r * .12));
    const g = c.createRadialGradient(x - r * .3, y - r * .3, r * .1, x, y, r); g.addColorStop(0, sh(sk, .2)); g.addColorStop(1, sh(sk, -.15)); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); ink(c, Math.max(1.5, r * .12));
    const st = k % 4; c.fillStyle = hc; if (st === 0) { c.beginPath(); c.arc(x, y - r * .1, r * 1.02, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); c.fill(); } else if (st === 1) { for (let j = 0; j < 6; j++) { c.beginPath(); c.arc(x + (j - 2.5) * r * .32, y - r * .82, r * .3, 0, 7); c.fill(); } } else if (st === 2) { c.beginPath(); c.arc(x, y, r * 1.06, Math.PI * .9, Math.PI * 2.1); c.lineTo(x + r * 1.05, y + r * .6); c.lineTo(x + r * .7, y - r * .2); c.lineTo(x - r * .7, y - r * .2); c.lineTo(x - r * 1.05, y + r * .6); c.closePath(); c.fill(); }
    if (st !== 3) { c.beginPath(); c.arc(x, y, r, 0, 7); ink(c, Math.max(1.5, r * .12)); }
    c.fillStyle = INK; for (const ex of [-.32, .32]) { c.beginPath(); c.arc(x + ex * r, y + r * .05, r * .1, 0, 7); c.fill(); } c.strokeStyle = INK; c.lineWidth = Math.max(1, r * .08); c.beginPath(); c.arc(x, y + r * .3, r * .28, .3, Math.PI - .3); c.stroke(); };
  SC.circle = (c, x, y, r, o = {}) => {
    const n = o.n ?? 10, t = o.t ?? 0, col = o.glow || '255,200,80', dim = cl(o.dim || 0), cr = cl(o.crack || 0), lv = o.leave || [], ir = Math.max(12, r * .15), al = o.alpha ?? 1; if (al <= 0) return;
    c.save(); c.globalAlpha *= al; const br = .8 + .2 * Math.sin(t * 1.7);
    glow(c, x, y, r * 1.4, col, .22 * br * (1 - dim * .8));
    const segs = 8, gap = cr * .5, rot = t * .08;
    for (let k = 0; k < segs; k++) { const a0 = rot + k * Math.PI * 2 / segs + gap * .5, a1 = rot + (k + 1) * Math.PI * 2 / segs - gap * .5, mid = (a0 + a1) / 2, dr = cr * r * .12 * (1 + (k % 3) * .5);
      const cx = x + Math.cos(mid) * dr, cy = y + Math.sin(mid) * dr;
      c.lineCap = 'round'; c.strokeStyle = `rgba(${col},${.25 * (1 - dim * .7)})`; c.lineWidth = Math.max(10, r * .1); c.beginPath(); c.arc(cx, cy, r, a0, a1); c.stroke();
      c.strokeStyle = dim > .5 ? 'rgba(160,160,170,.9)' : `rgba(${col},${.95 - dim * .4})`; c.lineWidth = Math.max(3, r * .03); c.beginPath(); c.arc(cx, cy, r, a0, a1); c.stroke(); }
    for (let i = 0; i < n; i++) { const a = rot + i * Math.PI * 2 / n - Math.PI / 2, u = eo(cl(lv[i] || 0)); const rr2 = r * (1 + 1.2 * u) + cr * r * .1 * Math.sin(i * 2.3), px = x + Math.cos(a) * rr2, py = y + Math.sin(a) * rr2 + Math.sin(t * 1.3 + i) * r * .015;
      c.save(); c.globalAlpha *= (1 - u) * (1 - dim * .55); if (dim > 0) c.filter = `saturate(${1 - dim * .8})`; glow(c, px, py, ir * 2, col, .35 * (1 - dim)); headIcon(c, px, py, ir, i); c.restore(); }
    if (o.label) { c.save(); drop(c, 10, 4, .5); tx(c, o.label, x, y + r + ir * 2.6, fit(c, o.label, r * 2.4, Math.max(22, r * .16), 'Anton'), dim > .5 ? '#c8c8d0' : '#fff6d8', 'center', 'Anton'); c.restore(); }
    c.restore();
  };

  // ======================= COMMENTS (screen) =======================
  const ACOL = ['#e8a32a', '#3a8ad0', '#2a9a6a', '#c8462e', '#7a4ab0', '#d86a9a'];
  SC.comments = (c, x, y, w, items, t, o = {}) => {
    const gap = o.gap ?? .7, CH = 92, max = o.max ?? 4, al = o.alpha ?? 1; if (al <= 0) return;
    const shown = items.filter((_, i) => t >= i * gap).length; if (!shown) return; const scroll = Math.max(0, shown - max) , sp = eo(cl((t - (shown - 1) * gap) / .4));
    c.save(); c.globalAlpha *= al; c.beginPath(); c.rect(x - 30, y - 20, w + 60, max * (CH + 12) + 40); c.clip();
    for (let i = 0; i < shown; i++) { const it = items[i], u = eo(cl((t - i * gap) / .4)), slot = i - scroll + (shown > max ? (1 - sp) : 0); const yy = y + slot * (CH + 12) + (1 - u) * 50; if (yy < y - CH) continue;
      c.save(); c.globalAlpha *= u; drop(c, 14, 6, .35); c.fillStyle = '#ffffff'; rr(c, x, yy, w, CH, 14); c.fill(); noDrop(c); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 2; rr(c, x, yy, w, CH, 14); c.stroke();
      const ac = ACOL[i % 6]; c.fillStyle = ac; c.beginPath(); c.arc(x + 42, yy + 46, 24, 0, 7); c.fill(); tx(c, (it.user || '?')[0].toUpperCase(), x + 42, yy + 47, 24, '#fff', 'center', 'Anton');
      tx(c, '@' + (it.user || 'user'), x + 80, yy + 22, 18, '#606068', 'left', 'Oswald'); tx(c, it.text, x + 80, yy + 52, fit(c, it.text, w - 110, 28, 'Anton'), '#16161a', 'left', 'Anton');
      const lk = String(it.likes ?? ''); c.save(); c.translate(x + 88, yy + 76); c.fillStyle = '#606068'; rr(c, -6, -2, 5, 9, 1); c.fill(); c.beginPath(); c.moveTo(0, -2); c.lineTo(4, -10); c.lineTo(7, -9); c.lineTo(6, -3); c.lineTo(12, -3); c.lineTo(11, 7); c.lineTo(0, 7); c.closePath(); c.fill(); c.restore();
      tx(c, lk, x + 106, yy + 79, 16, '#606068', 'left', 'Oswald'); c.restore(); }
    c.restore();
  };

  // ======================= PHONE (either) =======================
  SC.phone = (c, x, y, s, o = {}) => {
    const t = o.t ?? 0, mode = o.mode || 'call', name = o.name || 'KAI';
    c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s);
    drop(c, 12, 5, .45); c.fillStyle = '#16161c'; rr(c, -60, -118, 120, 236, 18); c.fill(); noDrop(c); c.beginPath(); c.roundRect(-60, -118, 120, 236, 18); ink(c, 4);
    const sg = c.createLinearGradient(0, -106, 0, 106); sg.addColorStop(0, mode === 'call' ? '#2a3a4a' : '#f2f4f8'); sg.addColorStop(1, mode === 'call' ? '#121a24' : '#e2e6ee'); c.fillStyle = sg; rr(c, -52, -106, 104, 212, 12); c.fill();
    c.fillStyle = '#16161c'; rr(c, -16, -102, 32, 8, 4); c.fill();
    if (mode === 'call') { const p = .5 + .5 * Math.sin(t * 5);
      c.fillStyle = '#5a6a7a'; c.beginPath(); c.arc(0, -46, 24, 0, 7); c.fill(); c.fillStyle = '#c8d0da'; c.beginPath(); c.arc(0, -52, 9, 0, 7); c.fill(); c.beginPath(); c.ellipse(0, -32, 15, 9, 0, Math.PI, 0); c.fill();
      tx(c, name, 0, -6, fit(c, name, 92, 20, 'Anton'), '#fff', 'center', 'Anton'); tx(c, 'calling...', 0, 14, 12, 'rgba(255,255,255,.7)', 'center', 'Oswald');
      glow(c, 24, 72, 34 + 10 * p, '60,230,110', .5 * p); for (const [bx, bc] of [[-24, '#e2343a'], [24, GREEN]]) { c.fillStyle = bc; c.beginPath(); c.arc(bx, 72, 15 + (bx > 0 ? 2 * p : 0), 0, 7); c.fill(); ink(c, 2); c.strokeStyle = '#fff'; c.lineWidth = 3.5; c.beginPath(); c.arc(bx, 74, 7, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } }
    else { const lines = o.lines || [['you good?', 0], ['need to talk', 1], ['call me', 0]]; tx(c, name, 0, -84, 13, '#16161c', 'center', 'Anton'); c.fillStyle = 'rgba(0,0,0,.1)'; c.fillRect(-52, -74, 104, 1.5);
      lines.forEach(([s2, me], i) => { const u = eo(cl((t - i * .6) / .3)); if (u <= 0) return; const yy = -56 + i * 34; c.save(); c.globalAlpha *= u; c.font = '12px Oswald'; const bw = Math.min(84, c.measureText(s2).width + 18), bx = me ? 46 - bw : -46; c.fillStyle = me ? '#2f8af0' : '#d8dce4'; rr(c, bx, yy - 12 + (1 - u) * 8, bw, 24, 10); c.fill(); tx(c, s2, bx + 9, yy + (1 - u) * 8, fit(c, s2, 70, 12, 'Oswald'), me ? '#fff' : '#16161c', 'left', 'Oswald'); c.restore(); }); }
    c.fillStyle = 'rgba(255,255,255,.08)'; c.beginPath(); c.moveTo(-52, -106); c.lineTo(10, -106); c.lineTo(-52, 0); c.closePath(); c.fill();
    c.restore();
  };

  // ======================= SUITCASE (world) =======================
  SC.suitcase = (c, x, y, s, o = {}) => {
    const col = o.col || '#2e6ab0', t = o.t ?? 0, hu = o.handle ?? 1, st = o.sticker ?? 'TOKYO';
    shadow(c, x, y, 95 * s, .35); c.save(); c.translate(x, y); c.scale(s, s); c.rotate(Math.sin(t * 2.2) * .012);
    for (const wx of [-44, 44]) { c.fillStyle = '#1a1a1e'; c.beginPath(); c.arc(wx, -10, 10, 0, 7); c.fill(); ink(c, 2.5); c.fillStyle = '#6a6a72'; c.beginPath(); c.arc(wx, -10, 3.5, 0, 7); c.fill(); }
    const H = 180, hh = 30 + 90 * hu; c.fillStyle = '#9aa0aa'; for (const hx of [-26, 20]) { c.fillRect(hx, -H - 14 - hh, 6, hh + 10); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(hx, -H - 14 - hh, 6, hh + 10); }
    c.fillStyle = '#26262c'; rr(c, -32, -H - 26 - hh, 64, 16, 7); c.fill(); ink(c, 3);
    const g = c.createLinearGradient(-65, 0, 65, 0); g.addColorStop(0, sh(col, .2)); g.addColorStop(.6, col); g.addColorStop(1, sh(col, -.3)); c.fillStyle = g; rr(c, -65, -H - 16, 130, H, 16); c.fill(); c.beginPath(); c.roundRect(-65, -H - 16, 130, H, 16); ink(c, 4);
    c.strokeStyle = sh(col, -.3); c.lineWidth = 3; for (const rx of [-30, 0, 30]) { c.beginPath(); c.moveTo(rx, -H - 6); c.lineTo(rx, -26); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.18)'; rr(c, -58, -H - 10, 18, H - 20, 8); c.fill();
    if (st) { c.save(); c.translate(18, -H * .55); c.rotate(-.18); c.fillStyle = '#fbecc0'; c.beginPath(); c.ellipse(0, 0, 34, 22, 0, 0, 7); c.fill(); ink(c, 2.5); tx(c, st, 0, 1, fit(c, st, 54, 18, 'Anton'), '#c8262e', 'center', 'Anton'); c.restore(); }
    c.restore();
  };

  // ======================= STREAM OVERLAY (either) =======================
  const DCHAT = ['W stream', 'LETS GOOO', 'no way bro', 'chat is he serious', 'W', 'this is crazy', 'clip that', 'bro said WHAT', 'HAHAHA', 'goated'];
  SC.streamUI = (c, x, y, w, h, o = {}) => {
    const t = o.t ?? 0, al = o.alpha ?? 1; if (al <= 0) return; const chat = o.chat || DCHAT, vw = Math.round((o.viewers ?? 120000) * (1 - Math.exp(-t * 1.4)));
    c.save(); c.globalAlpha *= al; c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 4; rr(c, x, y, w, h, 12); c.stroke(); c.strokeStyle = INK; c.lineWidth = 2; rr(c, x - 3, y - 3, w + 6, h + 6, 14); c.stroke();
    const p = .6 + .4 * Math.sin(t * 4); c.fillStyle = '#e2242e'; rr(c, x + 18, y + 18, 84, 34, 8); c.fill(); c.fillStyle = `rgba(255,255,255,${p})`; c.beginPath(); c.arc(x + 36, y + 35, 6, 0, 7); c.fill(); tx(c, 'LIVE', x + 48, y + 36, 22, '#fff', 'left', 'Anton');
    const vs = vw.toLocaleString('en-US'); c.font = '22px Anton'; const vwid = c.measureText(vs).width + 52; c.fillStyle = 'rgba(0,0,0,.6)'; rr(c, x + 112, y + 18, vwid, 34, 8); c.fill();
    c.strokeStyle = '#ff6a6a'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(x + 132, y + 35, 10, 6, 0, 0, 7); c.stroke(); c.fillStyle = '#ff6a6a'; c.beginPath(); c.arc(x + 132, y + 35, 3, 0, 7); c.fill(); tx(c, vs, x + 150, y + 36, 22, '#fff', 'left', 'Anton');
    if (o.title) tx(c, o.title, x + 24, y + h - 30, fit(c, o.title, w * .6, 26, 'Anton'), '#fff', 'left', 'Anton');
    const cw = Math.min(300, w * .3), cx0 = x + w - cw - 14, cy0 = y + 64, chh = h - 80; c.fillStyle = 'rgba(10,10,16,.55)'; rr(c, cx0, cy0, cw, chh, 10); c.fill();
    c.save(); rr(c, cx0, cy0, cw, chh, 10); c.clip(); const lh = 30, off = (t * 1.6) % 1, base = Math.floor(t * 1.6);
    for (let k = 0; k < Math.ceil(chh / lh) + 1; k++) { const idx = base + k, ly = cy0 + chh - 16 - (k + off) * lh; if (ly < cy0) continue; const nm = ['kai_fan', 'zzz', 'bigmo', 'lila', 'jt22', 'rex'][idx % 6], col = ACOL[idx % 6];
      tx(c, nm + ':', cx0 + 10, ly, 15, col, 'left', 'Oswald'); c.font = '15px Oswald'; const nw = c.measureText(nm + ': ').width; tx(c, chat[(idx * 7) % chat.length], cx0 + 10 + nw, ly, fit(c, chat[(idx * 7) % chat.length], cw - nw - 20, 15, 'Oswald'), '#f2f2f2', 'left', 'Oswald'); }
    c.restore(); c.restore();
  };

  // ======================= KEY + SIGN =======================
  SC.houseKey = (c, x, y, s, t = 0) => {
    c.save(); c.translate(x, y); c.scale(s, s); c.rotate(Math.sin(t * 2) * .18);
    c.strokeStyle = '#b8bcc4'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 16, 0, 7); c.stroke(); c.beginPath(); c.arc(0, 0, 18.5, 0, 7); c.strokeStyle = INK; c.lineWidth = 1.5; c.stroke();
    const g = c.createLinearGradient(-20, 0, 20, 0); g.addColorStop(0, '#f6dc7a'); g.addColorStop(1, '#c89a2a'); c.fillStyle = g;
    c.beginPath(); c.arc(0, 42, 22, 0, 7); c.fill(); ink(c, 3); c.fillStyle = 'rgba(0,0,0,.6)'; c.beginPath(); c.arc(0, 36, 6, 0, 7); c.fill();
    c.fillStyle = g; c.beginPath(); c.rect(-6, 62, 12, 88); c.fill(); ink(c, 3); c.beginPath(); c.moveTo(6, 112); c.lineTo(20, 112); c.lineTo(20, 122); c.lineTo(14, 126); c.lineTo(20, 132); c.lineTo(20, 142); c.lineTo(6, 142); c.closePath(); c.fill(); ink(c, 2.5);
    c.save(); c.translate(-26, 14); c.rotate(.5 + Math.sin(t * 2.3) * .1); c.strokeStyle = '#e8e0cc'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, 0); c.lineTo(-10, 18); c.stroke(); c.fillStyle = '#fbf2d8'; rr(c, -40, 18, 56, 26, 4); c.fill(); ink(c, 2); tx(c, 'HOUSE', -12, 32, 15, RED, 'center', 'Anton'); c.restore();
    c.restore();
  };
  SC.cloverSign = (c, x, y, s, t = 0) => {
    shadow(c, x, y, 190 * s, .32); c.save(); c.translate(x, y); c.scale(s, s);
    for (const px of [-120, 120]) { c.fillStyle = '#7a5a3a'; c.fillRect(px - 9, -250, 18, 250); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(px - 9, -250, 18, 250); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(px + 2, -250, 7, 250); }
    c.translate(0, -255); c.rotate(Math.sin(t * 1.1) * .012);
    drop(c, 12, 6, .35); const g = c.createLinearGradient(0, -75, 0, 75); g.addColorStop(0, '#fdfaf0'); g.addColorStop(1, '#e6e0cc'); c.fillStyle = g; rr(c, -150, -75, 300, 150, 12); c.fill(); noDrop(c); c.beginPath(); c.roundRect(-150, -75, 300, 150, 12); ink(c, 5);
    c.strokeStyle = '#2fa04a'; c.lineWidth = 4; rr(c, -138, -63, 276, 126, 8); c.stroke();
    clover(c, -88, -6, 20, '#2fa04a', Math.sin(t * .8) * .06);
    tx(c, 'CLOVER', 28, -22, 46, '#1e6a34', 'center', 'Anton'); tx(c, 'BOYS', 28, 30, 46, '#1e6a34', 'center', 'Anton');
    c.restore();
  };
  SC.clover = clover;
  return SC;
})();
