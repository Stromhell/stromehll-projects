// MrBeast Empire (BE) kit: cast + props for "MrBeast's $270 Million Burger Trial". Loaded LAST (after ek_kit.js). window.BE.
// All people are stylised Gumball-rig stand-ins: NO likeness of real people. NO real logos: only plain chunky type in our font
// ('BEAST', 'BEAST BURGER', 'LUNCHLY'), never the MrBeast logo. The judge is LJ.JUDGE (draw from behind/side or small).
// Working example of every item: mrbeast-empire/production/acts/kit_test/body.js.
//
// CAST (each returns { look }; spread into a figure: { x, y, s, ...BE.JIMMY(), pose, mood, t }). A standing figure at s 1 is ~390 px tall.
//   BE.JIMMY(v)     Jimmy (MrBeast stand-in) = WN.BEAST: tall (scale 1.06), short brown hair, light beard, blue hoodie with a plain white
//                   'BEAST' word on the chest. v 'court' = same face, navy blazer over the blue hoodie (blue inner + hood at the collar), dark trousers.
//   BE.EARL()       Robert Earl stand-in (VDC founder): 60s-70s, swept white-grey hair, tan, forehead lines, dark suit, open collar (no tie)
//   BE.LAWYER(k)    = WN.LAWYER(k): k%4 0 man light skin, 1 woman dark skin, 2 man dark skin, 3 woman light skin
//   BE.JUDGE()      = LJ.JUDGE() (black robe, grey hair, glasses)
//   BE.COOK(k)      line cook: white tee, dark apron; k%2 0 black cap, 1 white hairnet; k varies skin/hair
//   BE.RIDER()      delivery rider: teal hoodie, dark cap, teal box backpack (plain colour, no brand) drawn behind the back
//   BE.FAN(k)       teen/young fan (scale .92): k%3 0 = WN.VIEWER(k), 1 = KS.FAN(k), 2 = fan in a blue merch hoodie with the 'BEAST' chest word
//   BE.GUEST(k)     adult hotel guest: k%2 0 man (polo shirt, chinos), 1 woman (cardigan); k varies skin/hair/colours
//   BE.BAKER()      Rosanna Pansino stand-in: woman, long dark hair, cream top, pink apron
//   BE.WARREN()     senator stand-in: older woman, short white-grey hair, glasses, blue blazer, light forehead lines
//   BE.CEO()        Beast Industries CEO stand-in: 50s, salt-and-pepper hair, short grey beard, glasses, charcoal suit, blue tie
//   BE.LOGAN() = PR.LOGAN()   BE.KSI() = PR.KSI()   BE.COFFEE() = LJ.COFFEE() (Coffeezilla stand-in)
//   Extra look flags (look.be, merge with BE.L(base, {look:{...}, be:{...}, wn:{...}, pr:{...}})): print (chest word, e.g. 'BEAST'), printCol,
//     hood (hood colour at the collar, for a jacket over a hoodie), wrinkles (0..1 forehead + cheek lines), hairnet (colour), box (backpack box colour)
//   WN flags (look.wn: beard, apron, scale ...) and PR flags (look.pr: cap, stubble, chain ...) still work.
//
// PROPS. World props: x,y = BOTTOM-CENTRE on the floor/table unless said; s = the same scale number you give figures.
//   BE.burger(c, x, y, s, raw)        burger, bottom-centre, ~48x40 px at s 1 (hand-sized). raw 0..1: patty turns pink, sags and droops over the bun
//   BE.burgerBox(c, x, y, s, open, raw) takeaway clamshell, bottom-centre, ~84x52 px closed, plain 'BEAST BURGER' type on the front;
//                                     open 0..1 swings the lid up and shows the burger inside (raw passed to it); steam above when open
//   BE.bag(c, x, y, s)                paper delivery bag, bottom-centre, ~70x96 px, folded top, round 'BEAST BURGER' sticker
//   BE.hanger(c, x, y, s, rot)        wire clothes hanger, CENTRE (hook top), ~100 px wide; rot radians. Held: put x,y at the hand
//   BE.lunchTray(c, x, y, s, mould)   plain yellow 'LUNCHLY' tray kit, bottom-centre, ~130x80 px: crackers / cheese / meat / bun compartments;
//                                     mould 0..1 green fuzz grows on the bun
//   BE.sack(c, x, y, s, open)         burlap goodie sack, bottom-centre, ~90x110 px; open 0..1 loosens the drawstring, mouth opens dark
//   BE.shirt(c, x, y, s, size, label, type)  garment CENTRE, size multiplier (e.g. .45 tiny, 1.9 huge; 1 = ~110 px wide adult shirt at s 1),
//                                     label tag text ('XXS', '3XL'), type 'shirt' (default) | 'shorts'. The label stays readable at any size
//   BE.witnessBox(c, x, y, s)         wooden witness-stand front panel, bottom-centre at the floor y, ~300 px wide, top rail at y - 118*s (+ mic).
//                                     Draw it in S.D.front over a figure seated at the same x, y, s (pose 'sit'): the figure shows from the chest up.
//   BE.evidence(c, x, y, s)           small evidence table, bottom-centre, ~230 px wide, table top at y - 150*s (put props there), 'EXHIBIT A' tag
//   BE.mapPin(c, x, y, s, t, col)     burger map pin, CENTRE of the round head (the tip is at y + 34*s); t 0..1 drops + pops in; col default red
//   BE.stars(c, x, y, s, n, col)      5 rating stars CENTRE (~260 px wide at s 1); n 0..5 filled (fractions fill part of a star)
//   BE.tower(c, x, y, s, floors, crack, t) gold skyscraper, bottom-centre, ~240 px wide, 70 px per floor + crown with a plain 'BEAST' sign;
//                                     floors 1..12 (fractions: the top floor rises in), crack 0..1 a jagged crack creeps up from the base; t = lt (lit windows)
//   BE.bubble(c, x, y, s, text, t, side) speech bubble CENTRE (white, ink outline, Anton, '\n' = new line), t 0..1 pop.
//                                     Tail tip at (x + side*28*s, y + 70*s) for a 1-line bubble (side -1 | 0 | 1, default 0). Returns { tx, ty } tail tip.
// SCREEN-SPACE DEVICES (draw them in S.D.over):
//   BE.badge(c, lt, opts)             THE RUNNING DEVICE, top-right (inside x 1560..1880, y 30..230).
//        opts.mode 'gavel' (small gavel + '$270M TRIAL' pill) | 'box' (cardboard box printed 'BEAST' + 'CRACK n/4' pill)
//        opts.cracks 0..4 cracks shown; opts.crackAt = time (lt) the newest crack (number opts.cracks) stamps across: before it n-1 show,
//          at it the crack slams in with a thump + white flash and the label flips to the new number (put a 'stamp' sfx there)
//        opts.dotted true draws the cracks still to come as faint dotted lines; opts.alpha (fade to .5 when a face is top-right)
//        opts.flipAt = time of the gavel -> box flip (card flip; before it gavel, after it box; ignores opts.mode)
//        opts.big 0..1 eases it to a big version centred at (960, 470) and dims the frame; opts.label overrides the pill text
//   BE.tag(c, x, y, s, text, col)     claim/label pill CENTRE (EK.claim look). col 'amber' (default) | 'blue' | 'grey' | 'red' | 'green' | '#hex'.
//                                     Pop it with s: BE.tag(c, x, y, TW.pop(lt, at), 'IN COURT')
//   BE.nameTile(c, lt, text, t0, sub) lower-third name tile (left, y 760..842: above the subtitle band); slides in at t0, out after 3.5 s.
//                                     sub optional small second line
(function (G) {
  const K = G.KIT, E = K.E, TW = G.TW, R6 = G.RIG6, R = G.RIG, sh = (h, f) => R.shadeHex(h, f), D = Math.PI / 180;
  const BE = G.BE = {};
  const INK = '#1d1712', GOLD = '#f2c14a', GOLD_D = '#a8781e', GOLD_L = '#fff0b0', RED = '#d8302a', BLUE = '#2f7ae0', KRAFT = '#c99a5e';
  const cl = (v) => Math.max(0, Math.min(1, v));
  const ink = (c, w = 3) => { c.strokeStyle = INK; c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); };
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const txt = (c, s, x, y, px, col, al = 'center', fam = 'Anton') => { c.font = `${px}px ${fam}`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); };
  const fitPx = (c, s, maxW, px, fam = 'Anton') => { c.font = `${px}px ${fam}`; const w = c.measureText(s).width; return w > maxW ? px * maxW / w : px; };
  const lin = (c, x0, y0, x1, y1, stops) => { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); return g; };
  const shadow = (c, x, y, w, a = .3) => { c.save(); c.translate(x, y); c.scale(1, .22); const g = c.createRadialGradient(0, 0, 0, 0, 0, w); g.addColorStop(0, `rgba(30,18,8,${a})`); g.addColorStop(1, 'rgba(30,18,8,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, w, 0, 7); c.fill(); c.restore(); };
  const glow = (c, x, y, rad, col, a) => { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x - rad, y - rad, rad * 2, rad * 2); c.restore(); };
  const back = (u) => E.back(cl(u));
  const star = (c, x, y, r) => { c.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); };
  const hash = (k) => { const v = Math.sin(k * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  BE.ease = (lt, t0, a, b, d = 1) => a + (b - a) * E.io(K.seg(lt, t0, t0 + d));
  BE.L = (o, add) => { const r = JSON.parse(JSON.stringify(o)); if (add) { if (add.look) Object.assign(r.look, add.look); for (const k of ['be', 'wn', 'pr']) if (add[k]) r.look[k] = Object.assign({}, r.look[k] || {}, add[k]); } return r; };
  const L = BE.L;

  // ---------------------------------------------------------------- figure wrapper (look.be)
  const F0 = R6.figure;
  R6.figure = (ctx, o) => { const Lk = o.look, X = Lk && Lk.be; if (!X) return F0(ctx, o);
    const F = o.facing ?? 1, sEff = (o.s ?? 1) * ((Lk.wn && Lk.wn.scale) || 1) * ((Lk.pr && Lk.pr.scale) || 1);
    // backpack box behind the back (needs the pose geometry)
    if (X.box) { const P = o.P || R.poseAngles(o, o.t ?? 0), thigh = 72, shin = 70, walking = o.pose === 'walk' || o.pose === 'run';
      const fr = (h, k) => thigh * Math.cos(h * D) + shin * Math.cos((h + k) * D);
      const hipY = -12 - Math.max(fr(P.hipL, P.kneeL), fr(P.hipR, P.kneeR)) + (walking ? P.bob * 1.4 : P.bob * .5), lean = ((P.lean || 0) + (o.lean || 0)) * D;
      ctx.save(); ctx.translate(o.x, o.y); ctx.scale(F * sEff, sEff); ctx.translate(0, hipY); ctx.rotate(lean);
      const col = X.box; rr(ctx, -96, -122, 78, 92, 8); ctx.fillStyle = col; ctx.fill(); ink(ctx, 3.2);
      ctx.fillStyle = sh(col, -.2); ctx.fillRect(-96 + 3, -122 + 3, 14, 86); ctx.fillStyle = sh(col, .2); rr(ctx, -92, -132, 70, 14, 5); ctx.fill(); ink(ctx, 2.6);
      ctx.strokeStyle = sh(col, -.35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-90, -92); ctx.lineTo(-24, -92); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(-70, -116, 8, 70); ctx.restore(); }
    const o2 = Object.assign({}, o), userHat = o.hat;
    o2.hat = (c, hx, hy, r) => { const rx = 53, ry = 57, Y = hy + ry * .08, nkx = hx - 3, nky = hy + 71.6, cx = nkx * .55 + 6;
      c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
      if (X.box) { c.strokeStyle = '#26262c'; c.lineWidth = 6; c.beginPath(); c.moveTo(nkx - 14, nky + 2); c.quadraticCurveTo(nkx - 22, nky + 40, nkx - 30, nky + 70); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 1.5; c.stroke(); }
      if (X.hood) { const col = X.hood; c.fillStyle = sh(col, -.1); c.beginPath(); c.ellipse(nkx - 14, nky - 3, 19, 12, -.3, 0, 7); c.fill(); ink(c, 2.8); c.fillStyle = sh(col, -.3); c.beginPath(); c.ellipse(nkx - 10, nky - 2, 9, 5, -.3, 0, 7); c.fill(); }
      if (X.print) { const w = X.print, px = 17; c.save(); c.translate(cx + 5, nky + 57); c.scale(F < 0 ? -1 : 1, 1); c.font = `${px}px Anton`; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.lineWidth = 3.2; c.strokeStyle = 'rgba(20,20,40,.55)'; c.strokeText(w, 0, 0); c.fillStyle = X.printCol || '#ffffff'; c.fillText(w, 0, 0); c.restore(); }
      if (X.wrinkles) { const a = .35 + .4 * X.wrinkles; c.strokeStyle = `rgba(90,50,40,${a})`; c.lineWidth = 2;
        for (const k of [0, 1]) { c.beginPath(); c.moveTo(hx + rx * (.02 + k * .06), Y - ry * (.36 - k * .1)); c.quadraticCurveTo(hx + rx * .35, Y - ry * (.42 - k * .1), hx + rx * (.66 - k * .04), Y - ry * (.36 - k * .1)); c.stroke(); }
        c.beginPath(); c.moveTo(hx + rx * .62, Y + ry * .34); c.quadraticCurveTo(hx + rx * .5, Y + ry * .5, hx + rx * .56, Y + ry * .64); c.stroke();
        c.beginPath(); c.moveTo(hx + rx * .02, Y + ry * .05); c.lineTo(hx - rx * .08, Y + ry * .0); c.moveTo(hx + rx * .02, Y + ry * .12); c.lineTo(hx - rx * .08, Y + ry * .14); c.stroke(); }
      if (X.hairnet) { const col = X.hairnet; const dome = () => { c.beginPath(); c.moveTo(hx - rx * 1.08, Y - ry * .2); c.bezierCurveTo(hx - rx * 1.1, Y - ry * 1.5, hx + rx * 1.1, Y - ry * 1.5, hx + rx * 1.02, Y - ry * .42); c.quadraticCurveTo(hx, Y - ry * .62, hx - rx * 1.08, Y - ry * .2); c.closePath(); };
        dome(); c.fillStyle = 'rgba(245,245,250,.6)'; c.fill(); c.save(); dome(); c.clip(); c.strokeStyle = col; c.lineWidth = 1.2; c.globalAlpha = .8;
        for (let k = -8; k < 9; k++) { c.beginPath(); c.moveTo(hx + k * 12 - 60, Y - ry * 1.6); c.lineTo(hx + k * 12 + 60, Y); c.stroke(); c.beginPath(); c.moveTo(hx + k * 12 + 60, Y - ry * 1.6); c.lineTo(hx + k * 12 - 60, Y); c.stroke(); } c.restore();
        dome(); c.strokeStyle = sh(col, -.25); c.lineWidth = 2.2; c.stroke(); c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.moveTo(hx - rx * 1.08, Y - ry * .2); c.quadraticCurveTo(hx, Y - ry * .62, hx + rx * 1.02, Y - ry * .42); c.stroke(); }
      c.restore(); if (userHat) userHat(c, hx, hy, r); };
    return F0(ctx, o2); };

  // ---------------------------------------------------------------- cast
  const SK = ['#f2c6a0', '#8a5a3a', '#e2ae84', '#c99068', '#f6d2b4', '#6a4228', '#e9bc94', '#a8724c'];
  const HC = ['#3b2a20', '#141010', '#c89a5a', '#1d1712', '#a85a2a', '#141010', '#6a4a30', '#2a1a12'];
  const look = (base, o, ex) => Object.assign({ look: Object.assign({}, R6.LOOKS[base], { style: 'gumball' }, o) }, ex ? {} : {});
  const withX = (lk, be, wn, pr) => { if (be) lk.look.be = be; if (wn) lk.look.wn = wn; if (pr) lk.look.pr = pr; return lk; };
  BE.JIMMY = (v) => v === 'court'
    ? L(WN.BEAST(), { look: { top: 'jacket', topCol: '#1c2440', inner: BLUE, tie: null, legs: '#1e2230', cuff: '#1e2230', shoes: '#18181c', sole: '#3a3a40', seed: 5001 }, be: { hood: BLUE } })
    : L(WN.BEAST(), { look: { seed: 5000 }, be: { print: 'BEAST' } });
  BE.EARL = () => withX(look('banker', { hair: 'swept', hairCol: '#dedad4', streak: '#ffffff', skin: '#d39a6a', top: 'jacket', topCol: '#1f2129', inner: '#f2f2f4', tie: null, legs: '#1f2129', shoes: '#141414', sole: '#2a2a2a', seed: 5010 }), { wrinkles: 1 }, { scale: .98 });
  BE.LAWYER = (k = 0) => WN.LAWYER(k);
  BE.JUDGE = () => LJ.JUDGE();
  BE.COOK = (k = 0) => { const skin = SK[(k * 3 + 2) % 8], net = k % 2 === 1;
    return withX(look(k % 3 === 2 ? 'woman' : 'banker', { hair: net ? 'bun' : 'short', bun: net, hairCol: HC[(k + 1) % 8], skin, top: 'tee', topCol: '#f6f6f2', inner: '#f6f6f2', bareArms: true, tie: null, legs: '#2a2a30', cuff: '#2a2a30', shoes: '#1e1e1e', sole: '#3a3a3a', seed: 5020 + k }),
      net ? { hairnet: '#c8ccd8' } : null, { apron: ['#33343c', '#5a3a2a', '#2a3a4a'][k % 3] }, net ? { stubble: k % 3 !== 2 ? true : null } : { cap: '#1a1a20', stubble: k % 3 !== 2 ? true : null }); };
  BE.RIDER = () => withX(look('teen', { hair: 'short', hairCol: '#1d1712', skin: '#c99068', top: 'hoodie', topCol: '#1fa3a0', inner: '#1fa3a0', innerStripe: '#14807e', legs: '#2a2a30', cuff: '#2a2a30', shoes: '#f2f2f0', sole: '#1fa3a0', seed: 5030 }), { box: '#1fb3ad' }, null, { cap: '#1a1a20' });
  BE.FAN = (k = 0) => { const m = k % 3;
    if (m === 0) return L(WN.VIEWER(k), { look: { seed: 5040 + k }, wn: { scale: .92 } });
    if (m === 1) return L(KS.FAN(k), { look: { seed: 5040 + k }, wn: { scale: .92 } });
    return L(WN.VIEWER(k + 2), { look: { top: 'hoodie', topCol: BLUE, inner: BLUE, innerStripe: '#1e5ab0', bareArms: false, seed: 5040 + k }, wn: { scale: .92 }, be: { print: 'BEAST' } }); };
  BE.GUEST = (k = 0) => { const skin = SK[(k * 5 + 3) % 8];
    if (k % 2 === 0) return withX(look('banker', { hair: ['short', 'neat', 'swept'][(k >> 1) % 3], hairCol: HC[(k + 3) % 8], skin, top: 'shirt', topCol: ['#e0763a', '#4a8ac8', '#6aa86a'][(k >> 1) % 3], sleeveCol: ['#e0763a', '#4a8ac8', '#6aa86a'][(k >> 1) % 3], tie: null, legs: '#c8b48a', cuff: '#c8b48a', shoes: '#6a4a30', sole: '#f2f0ea', seed: 5060 + k }), null, null, { stubble: true });
    return look('woman', { hair: ['long', 'bun'][(k >> 1) % 2], bun: (k >> 1) % 2 === 1, hairCol: ['#c8964a', '#2a1a12', '#8a3a22'][(k >> 1) % 3], skin, top: 'cardigan', topCol: ['#d84a7a', '#3aa0a0', '#e8b84a'][(k >> 1) % 3], inner: '#f8f4ec', legs: '#2c3446', shoes: '#f2f0ea', seed: 5060 + k }); };
  BE.BAKER = () => withX(look('woman', { hair: 'long', hairCol: '#2a1812', streak: '#4a2e22', skin: '#f0c8a4', top: 'tee', topCol: '#f6efe6', inner: '#f6efe6', bareArms: true, legs: '#3a3a48', shoes: '#f08ab0', sole: '#f2f0ea', lashes: true, seed: 5070 }), null, { apron: '#f27aaa' });
  BE.WARREN = () => withX(look('woman', { hair: 'short', hairCol: '#e8e4de', streak: '#ffffff', skin: '#f2c6a8', glasses: true, top: 'jacket', topCol: '#2e5aa8', inner: '#f4f4f6', tie: null, legs: '#1e2433', cuff: '#1e2433', shoes: '#141414', sole: '#2a2a2a', lashes: true, seed: 5080 }), { wrinkles: .6 });
  BE.CEO = () => withX(look('banker', { hair: 'neat', hairCol: '#5e5852', streak: '#a8a29a', skin: '#efc39c', glasses: true, top: 'jacket', topCol: '#383c46', inner: '#eef2f8', tie: '#2a5a8a', legs: '#383c46', shoes: '#141414', seed: 5090 }), { wrinkles: .3 }, { beard: 'short', beardCol: '#8a847a' });
  BE.LOGAN = () => PR.LOGAN();
  BE.KSI = () => PR.KSI();
  BE.COFFEE = () => LJ.COFFEE();

  // ---------------------------------------------------------------- food + takeaway
  const bunTop = (c, w, h, y, col = '#d8913a') => { c.beginPath(); c.moveTo(-w / 2, y); c.bezierCurveTo(-w / 2, y - h * 1.3, w / 2, y - h * 1.3, w / 2, y); c.closePath(); c.fillStyle = lin(c, 0, y - h, 0, y, [sh(col, .25), col, sh(col, -.2)]); c.fill(); ink(c, 2.4);
    c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(-w * .18, y - h * .7, w * .16, h * .16, -.3, 0, 7); c.fill();
    c.fillStyle = '#fbf0d0'; for (let k = 0; k < 7; k++) { const sx = -w * .34 + k * w * .11, sy = y - h * (.45 + .3 * Math.sin(k * 2.1) * .5) - (k % 2) * 3; c.beginPath(); c.ellipse(sx, sy, 2.2, 1.3, k * .7, 0, 7); c.fill(); } };
  BE.burger = (c, x, y, s = 1, raw = 0) => { const u = cl(raw); c.save(); shadow(c, x, y, 40 * s); c.translate(x, y); c.scale(s, s); const w = 48, droop = u * 7;
    // bottom bun
    rr(c, -w / 2 + 1, -11, w - 2, 11, 5); c.fillStyle = '#c98232'; c.fill(); ink(c, 2.4);
    // patty (brown -> raw pink, sagging edges)
    const pc = u < .5 ? '#5a3220' : '#e8868a', pc2 = '#5a3220';
    c.beginPath(); c.moveTo(-w / 2 - 2, -12); c.quadraticCurveTo(-w / 2 - 4, -12 + droop + 4, -w / 2 + 4, -10 + droop); c.lineTo(w / 2 - 4, -10 + droop); c.quadraticCurveTo(w / 2 + 4, -12 + droop + 4, w / 2 + 2, -12); c.lineTo(w / 2 + 1, -20); c.lineTo(-w / 2 - 1, -20); c.closePath();
    const pg = lin(c, 0, -20, 0, -10, u > 0 ? [sh('#f2a0a4', -.1 * (1 - u)), '#d86a72'] : ['#6a3e26', '#3e2214']); c.fillStyle = u > 0 ? pg : pc2; c.globalAlpha = 1; c.fill();
    if (u > 0 && u < 1) { c.save(); c.globalAlpha = 1 - u; c.fillStyle = lin(c, 0, -20, 0, -10, ['#6a3e26', '#3e2214']); c.fill(); c.restore(); }
    ink(c, 2.4);
    if (u > .3) { c.fillStyle = `rgba(200,60,70,${(u - .3)})`; c.beginPath(); c.ellipse(-8, -10 + droop + 3, 3, 4 + u * 3, 0, 0, 7); c.fill(); }
    if (u < .5) { c.strokeStyle = 'rgba(30,14,6,.5)'; c.lineWidth = 1.5; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(-18 + k * 11, -18); c.lineTo(-12 + k * 11, -13); c.stroke(); } }
    // cheese
    c.fillStyle = '#f6c234'; c.beginPath(); c.moveTo(-w / 2 + 1, -20); c.lineTo(w / 2 - 1, -20); c.lineTo(w / 2 - 6, -15 + droop * .5); c.lineTo(w / 2 - 12, -20); c.lineTo(-6, -20); c.lineTo(-12, -13 + droop * .6); c.lineTo(-18, -20); c.closePath(); c.fill(); ink(c, 1.8);
    // lettuce + tomato
    c.fillStyle = '#6ac04a'; c.beginPath(); c.moveTo(-w / 2 - 3, -22); for (let k = 0; k <= 8; k++) c.lineTo(-w / 2 - 3 + k * (w + 6) / 8, -22 + (k % 2 ? 4 : -1)); c.lineTo(w / 2 + 3, -25); c.lineTo(-w / 2 - 3, -25); c.closePath(); c.fill(); ink(c, 1.8);
    rr(c, -w / 2 + 3, -29, w - 6, 5, 2); c.fillStyle = '#e2432e'; c.fill(); ink(c, 1.6);
    // top bun (tilts when raw)
    c.save(); c.translate(0, -29); c.rotate(-u * .12); bunTop(c, w + 2, 15, 0); c.restore();
    c.restore(); };
  BE.burgerBox = (c, x, y, s = 1, open = 0, raw = 0) => { const u = cl(open), W = 84, Hb = 30, Hl = 22; c.save(); shadow(c, x, y, 60 * s); c.translate(x, y); c.scale(s, s);
    const col = '#f4ede0', edge = '#d8cdb8';
    // lid inside when open (behind the burger)
    if (u > 0) { const h = Hl + 34 * u; c.beginPath(); c.moveTo(-W / 2 + 4, -Hb - 4); c.lineTo(W / 2 - 4, -Hb - 4); c.lineTo(W / 2 - 8 + 6 * u, -Hb - 4 - h); c.quadraticCurveTo(0, -Hb - 4 - h - 10 * u, -W / 2 + 8 - 6 * u, -Hb - 4 - h); c.closePath(); c.fillStyle = lin(c, 0, -Hb - h, 0, -Hb, ['#fffaf0', '#e8dcc6']); c.fill(); ink(c, 2.6);
      c.save(); c.globalAlpha = u; BE.burger(c, 0, -Hb + 6, .95, raw); c.restore();
      if (u > .6) { c.strokeStyle = `rgba(255,255,255,${(u - .6) * 1.2})`; c.lineWidth = 3; for (const k of [-1, 0, 1]) { c.beginPath(); const sx = k * 12; c.moveTo(sx, -Hb - 34); c.bezierCurveTo(sx - 8, -Hb - 46, sx + 8, -Hb - 56, sx, -Hb - 68); c.stroke(); } } }
    // base tray
    c.beginPath(); c.moveTo(-W / 2, -Hb); c.lineTo(W / 2, -Hb); c.lineTo(W / 2 - 6, 0); c.lineTo(-W / 2 + 6, 0); c.closePath(); c.fillStyle = lin(c, 0, -Hb, 0, 0, [col, edge]); c.fill(); ink(c, 2.8);
    c.fillStyle = BLUE; c.fillRect(-W / 2 + 4, -9, W - 8, 4);
    const px = fitPx(c, 'BEAST BURGER', W - 18, 15); txt(c, 'BEAST BURGER', 0, -Hb / 2 - 2, px, '#1a1a22');
    // closed lid on top (shrinks away as it opens)
    if (u < .5) { const k = 1 - u * 2; c.beginPath(); c.moveTo(-W / 2 - 2, -Hb); c.lineTo(W / 2 + 2, -Hb); c.lineTo(W / 2 - 4, -Hb - Hl * k); c.quadraticCurveTo(0, -Hb - Hl * k - 8 * k, -W / 2 + 4, -Hb - Hl * k); c.closePath(); c.fillStyle = lin(c, 0, -Hb - Hl, 0, -Hb, ['#fffaf2', col]); c.fill(); ink(c, 2.8);
      c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(-W / 2 + 10, -Hb - Hl * k + 4, 22 * k, 3); }
    c.restore(); };
  BE.bag = (c, x, y, s = 1) => { const W = 70, H = 96; c.save(); shadow(c, x, y, 52 * s); c.translate(x, y); c.scale(s, s);
    c.beginPath(); c.moveTo(-W / 2, 0); c.lineTo(-W / 2 + 3, -H + 14); c.lineTo(W / 2 - 3, -H + 14); c.lineTo(W / 2, 0); c.closePath(); c.fillStyle = lin(c, -W / 2, 0, W / 2, 0, [sh(KRAFT, -.18), KRAFT, sh(KRAFT, .12), sh(KRAFT, -.1)]); c.fill(); ink(c, 2.8);
    // folded top
    c.beginPath(); c.moveTo(-W / 2 + 3, -H + 14); c.lineTo(-W / 2 + 5, -H); c.lineTo(W / 2 - 5, -H); c.lineTo(W / 2 - 3, -H + 14); c.closePath(); c.fillStyle = sh(KRAFT, -.12); c.fill(); ink(c, 2.4);
    c.strokeStyle = sh(KRAFT, -.35); c.lineWidth = 1.5; c.beginPath(); c.moveTo(-W / 2 + 6, -H + 7); c.lineTo(W / 2 - 6, -H + 7); c.moveTo(-W / 2 + 10, -8); c.lineTo(-W / 2 + 8, -H + 20); c.stroke();
    // sticker
    c.beginPath(); c.arc(0, -H / 2 + 4, 23, 0, 7); c.fillStyle = BLUE; c.fill(); ink(c, 2.4); c.beginPath(); c.arc(0, -H / 2 + 4, 19, 0, 7); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1.5; c.stroke();
    txt(c, 'BEAST', 0, -H / 2 - 2, 13, '#fff'); txt(c, 'BURGER', 0, -H / 2 + 11, 9.5, '#fff');
    c.restore(); };

  // ---------------------------------------------------------------- held props
  BE.hanger = (c, x, y, s = 1, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); const W = 100;
    const path = () => { c.beginPath(); c.moveTo(-4, -20); c.bezierCurveTo(-4, -34, 12, -34, 12, -24); c.quadraticCurveTo(12, -16, 0, -12); c.lineTo(0, -6); c.lineTo(-W / 2, 30); c.quadraticCurveTo(-W / 2 - 4, 36, -W / 2 + 4, 36); c.lineTo(W / 2 - 4, 36); c.quadraticCurveTo(W / 2 + 4, 36, W / 2, 30); c.lineTo(0, -6); };
    path(); c.strokeStyle = INK; c.lineWidth = 6; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); path(); c.strokeStyle = '#c8ccd4'; c.lineWidth = 3; c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-W / 2 + 8, 35); c.lineTo(-10, 35); c.stroke();
    c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(-5, -3); c.lineTo(5, -3); c.stroke(); c.restore(); };
  BE.lunchTray = (c, x, y, s = 1, mould = 0) => { const W = 130, H = 80, u = cl(mould); c.save(); shadow(c, x, y, 80 * s); c.translate(x, y); c.scale(s, s);
    // tray body (slight top-down tilt)
    c.beginPath(); c.moveTo(-W / 2, -H + 22); c.lineTo(W / 2, -H + 22); c.lineTo(W / 2 - 4, 0); c.lineTo(-W / 2 + 4, 0); c.closePath(); c.fillStyle = '#fbf6ea'; c.fill(); ink(c, 2.8);
    // compartments
    const comp = (cx, cy, w, h) => { rr(c, cx - w / 2, cy - h / 2, w, h, 5); c.fillStyle = '#ece4d2'; c.fill(); c.strokeStyle = '#b8ae98'; c.lineWidth = 1.6; c.stroke(); };
    const top = -H + 26;
    comp(-38, top + 25, 46, 44); comp(4, top + 25, 30, 44); comp(36, top + 13, 44, 20); comp(36, top + 36, 44, 22);
    // crackers
    for (let k = 0; k < 4; k++) { const cx = -50 + (k % 2) * 22, cy = top + 14 + Math.floor(k / 2) * 22; c.beginPath(); c.arc(cx, cy, 9.5, 0, 7); c.fillStyle = '#e2b468'; c.fill(); ink(c, 1.6); c.fillStyle = '#b8823a'; for (const d of [[-3, -2], [3, 1], [0, 4]]) { c.beginPath(); c.arc(cx + d[0], cy + d[1], 1.1, 0, 7); c.fill(); } }
    // cheese squares
    for (let k = 0; k < 3; k++) { rr(c, -6, top + 6 + k * 13, 20, 11, 2); c.fillStyle = '#f2a628'; c.fill(); ink(c, 1.4); }
    // meat rounds
    for (let k = 0; k < 3; k++) { c.beginPath(); c.ellipse(24 + k * 12, top + 13, 7, 6, 0, 0, 7); c.fillStyle = '#e88a8e'; c.fill(); ink(c, 1.4); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(22 + k * 12, top + 11, 1.6, 0, 7); c.fill(); }
    // bun (mould grows here)
    const bx = 36, by = top + 37; c.beginPath(); c.ellipse(bx, by, 18, 8.5, 0, 0, 7); c.fillStyle = '#d89a4a'; c.fill(); ink(c, 1.8); c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(bx - 6, by - 3, 6, 2, 0, 0, 7); c.fill();
    if (u > 0) { for (let k = 0; k < 16; k++) { if (hash(k) > u * 1.05) continue; const mx = bx - 13 + hash(k + 9) * 26, my = by - 5 + hash(k + 21) * 9, r = 2 + hash(k + 33) * 3.5 * (.4 + u);
      c.fillStyle = k % 3 ? `rgba(110,160,70,${.6 + .4 * u})` : `rgba(170,200,120,${.6 + .4 * u})`; c.beginPath(); c.arc(mx, my, r, 0, 7); c.fill(); c.fillStyle = 'rgba(240,250,230,.55)'; c.beginPath(); c.arc(mx - r * .3, my - r * .3, r * .35, 0, 7); c.fill(); } }
    // yellow header band with the name
    c.beginPath(); c.moveTo(-W / 2 - 3, -H); c.lineTo(W / 2 + 3, -H); c.lineTo(W / 2 + 1, -H + 24); c.lineTo(-W / 2 - 1, -H + 24); c.closePath(); c.fillStyle = lin(c, 0, -H, 0, -H + 24, ['#ffe04a', '#f2c414']); c.fill(); ink(c, 2.8);
    txt(c, 'LUNCHLY', 0, -H + 12.5, 19, '#1a1a22');
    c.restore(); };
  BE.sack = (c, x, y, s = 1, open = 0) => { const u = cl(open), W = 90, H = 110; c.save(); shadow(c, x, y, 62 * s); c.translate(x, y); c.scale(s, s);
    const nw = 12 + 22 * u, ny = -H + 18; // neck half-width, neck y
    const body = () => { c.beginPath(); c.moveTo(-nw, ny); c.bezierCurveTo(-W / 2 - 8, ny + 22, -W / 2 - 4, -6, -W / 2 + 8, 0); c.quadraticCurveTo(0, 6, W / 2 - 8, 0); c.bezierCurveTo(W / 2 + 4, -6, W / 2 + 8, ny + 22, nw, ny); c.closePath(); };
    body(); c.fillStyle = lin(c, -W / 2, 0, W / 2, 0, ['#9a7a48', '#c8a46a', '#b89458', '#8a6a3e']); c.fill();
    c.save(); body(); c.clip(); c.strokeStyle = 'rgba(80,56,26,.35)'; c.lineWidth = 1; for (let k = -60; k < 60; k += 5) { c.beginPath(); c.moveTo(k, -H); c.lineTo(k, 10); c.stroke(); } for (let k = -H; k < 10; k += 5) { c.beginPath(); c.moveTo(-60, k); c.lineTo(60, k); c.stroke(); } c.restore();
    body(); ink(c, 3);
    // mouth / ruffle
    if (u > .05) { c.beginPath(); c.ellipse(0, ny - 2, nw + 4, 4 + 8 * u, 0, 0, 7); c.fillStyle = '#2a1e12'; c.fill(); ink(c, 2.4); }
    c.fillStyle = '#b8945a'; c.beginPath(); c.moveTo(-nw - 4, ny); for (let k = 0; k <= 6; k++) c.lineTo(-nw - 4 + k * (nw * 2 + 8) / 6, ny - (u > .05 ? 2 : 14) - (k % 2 ? 6 : 0)); c.lineTo(nw + 4, ny); c.closePath(); if (u <= .05) { c.fill(); ink(c, 2.2); }
    // drawstring
    c.strokeStyle = '#e8dcb8'; c.lineWidth = 3; c.beginPath(); c.moveTo(-nw - 2, ny + 3); c.quadraticCurveTo(0, ny + 7, nw + 2, ny + 3); c.stroke(); c.beginPath(); c.moveTo(nw, ny + 4); c.quadraticCurveTo(nw + 10 + 8 * u, ny + 16, nw + 4 + 14 * u, ny + 28); c.stroke();
    c.restore(); };
  BE.shirt = (c, x, y, s = 1, size = 1, label = '', type = 'shirt') => { c.save(); c.translate(x, y); c.scale(s, s); const k = size;
    const col = type === 'shorts' ? '#3a5aa8' : '#f2f0ea';
    c.save(); c.scale(k, k);
    if (type === 'shorts') { c.beginPath(); c.moveTo(-50, -34); c.lineTo(50, -34); c.lineTo(58, 30); c.lineTo(6, 34); c.lineTo(0, 0); c.lineTo(-6, 34); c.lineTo(-58, 30); c.closePath(); c.fillStyle = col; c.fill(); ink(c, 3 / k * 1.2);
      c.fillStyle = sh(col, -.2); c.fillRect(-50, -34, 100, 10); c.strokeStyle = '#f4f4f4'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-6, -24); c.quadraticCurveTo(-4, -12, -10, -8); c.moveTo(6, -24); c.quadraticCurveTo(4, -12, 10, -8); c.stroke();
      c.strokeStyle = '#f4f4f4'; c.lineWidth = 3; c.beginPath(); c.moveTo(-56, 20); c.lineTo(-36, 22); c.moveTo(56, 20); c.lineTo(36, 22); c.stroke(); }
    else { c.beginPath(); c.moveTo(-18, -40); c.quadraticCurveTo(0, -30, 18, -40); c.lineTo(52, -26); c.lineTo(42, -4); c.lineTo(30, -10); c.lineTo(32, 42); c.lineTo(-32, 42); c.lineTo(-30, -10); c.lineTo(-42, -4); c.lineTo(-52, -26); c.closePath(); c.fillStyle = col; c.fill(); ink(c, 3 / k * 1.2);
      c.strokeStyle = 'rgba(0,0,0,.15)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-20, 0); c.quadraticCurveTo(-14, 20, -22, 38); c.stroke(); c.fillStyle = BLUE; c.beginPath(); c.moveTo(-18, -40); c.quadraticCurveTo(0, -30, 18, -40); c.quadraticCurveTo(0, -24, -18, -40); c.fill(); }
    c.restore();
    if (label) { const ly = type === 'shorts' ? -34 * k + 6 : -36 * k + 8, px = 18; c.font = `${px}px Anton`; const w = c.measureText(label).width + 14; c.save(); c.translate(type === 'shorts' ? 0 : 0, ly); c.rotate(.06);
      rr(c, -w / 2, 0, w, 26, 3); c.fillStyle = '#ffffff'; c.fill(); ink(c, 2.2); txt(c, label, 0, 13.5, px, '#c8262e'); c.restore(); }
    c.restore(); };

  // ---------------------------------------------------------------- courtroom
  BE.witnessBox = (c, x, y, s = 1) => { const W = 300, H = 112; c.save(); shadow(c, x, y, 190 * s, .4); c.translate(x, y); c.scale(s, s);
    const wood = '#7a4a26';
    // mic on a gooseneck, behind the rail
    c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(W * .3, -H - 4); c.quadraticCurveTo(W * .3, -H - 50, W * .18, -H - 62); c.stroke(); c.strokeStyle = '#3a3a40'; c.lineWidth = 2.5; c.stroke();
    rr(c, W * .18 - 9, -H - 76, 18, 22, 8); c.fillStyle = '#26262c'; c.fill(); ink(c, 2.2); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(W * .18 - 5, -H - 72, 3, 12);
    // panel
    rr(c, -W / 2, -H, W, H, 4); c.fillStyle = lin(c, 0, -H, 0, 0, [sh(wood, .12), wood, sh(wood, -.25)]); c.fill(); ink(c, 3.4);
    for (const px of [-W / 2 + 14, -W / 6 + 6, W / 6 - 2]) { const pw = W / 3 - 22; rr(c, px, -H + 34, pw, H - 52, 4); c.fillStyle = sh(wood, -.1); c.fill(); c.strokeStyle = sh(wood, -.4); c.lineWidth = 2.4; c.stroke();
      c.strokeStyle = 'rgba(255,220,170,.18)'; c.lineWidth = 2; c.beginPath(); c.moveTo(px + 4, -H + 40); c.lineTo(px + pw - 4, -H + 40); c.stroke();
      c.strokeStyle = 'rgba(40,20,8,.18)'; c.lineWidth = 1.2; for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(px + k * pw / 4, -H + 40); c.quadraticCurveTo(px + k * pw / 4 + 4, -H + 80, px + k * pw / 4 - 2, -24); c.stroke(); } }
    // top rail
    rr(c, -W / 2 - 10, -H - 6, W + 20, 18, 5); c.fillStyle = lin(c, 0, -H - 6, 0, -H + 12, [sh(wood, .35), sh(wood, .05)]); c.fill(); ink(c, 3);
    c.fillStyle = 'rgba(255,240,210,.35)'; c.fillRect(-W / 2 - 4, -H - 3, W + 8, 3);
    rr(c, -W / 2 - 4, -16, W + 8, 16, 3); c.fillStyle = sh(wood, -.3); c.fill(); ink(c, 2.6);
    c.restore(); };
  BE.evidence = (c, x, y, s = 1) => { const W = 230, H = 150; c.save(); shadow(c, x, y, 140 * s); c.translate(x, y); c.scale(s, s); const wood = '#8a5a32';
    for (const lx of [-W / 2 + 14, W / 2 - 26]) { rr(c, lx, -H + 10, 12, H - 10, 3); c.fillStyle = sh(wood, -.25); c.fill(); ink(c, 2.4); }
    rr(c, -W / 2, -H, W, 16, 4); c.fillStyle = lin(c, 0, -H, 0, -H + 16, [sh(wood, .25), wood]); c.fill(); ink(c, 3);
    rr(c, -W / 2 + 8, -H + 16, W - 16, 14, 2); c.fillStyle = sh(wood, -.15); c.fill(); ink(c, 2.2);
    // hanging tag
    c.strokeStyle = '#e8dcb8'; c.lineWidth = 2; c.beginPath(); c.moveTo(W / 2 - 40, -H + 24); c.lineTo(W / 2 - 46, -H + 44); c.stroke();
    c.save(); c.translate(W / 2 - 46, -H + 44); c.rotate(.12); rr(c, -36, 0, 72, 30, 4); c.fillStyle = '#f6e6a8'; c.fill(); ink(c, 2.2); c.fillStyle = INK; c.beginPath(); c.arc(0, 5, 2.5, 0, 7); c.fill(); txt(c, 'EXHIBIT A', 0, 18, 14, '#8a1e1e'); c.restore();
    c.restore(); };

  // ---------------------------------------------------------------- map / ratings / tower
  BE.mapPin = (c, x, y, s = 1, t = 1, col = RED) => { const u = cl(t); if (u <= 0) return; const drop = (1 - E.out(K.seg(u, 0, .6))) * -60, sc = back(K.seg(u, 0, 1));
    c.save(); c.translate(x, y + 34 * s); c.globalAlpha *= Math.min(1, u * 4);
    c.save(); c.scale(1, .3); c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.arc(0, 0, 12 * s * sc, 0, 7); c.fill(); c.restore();
    c.translate(0, drop * s); c.scale(s * sc, s * sc);
    c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-8, -14, -24, -22, -24, -34); c.arc(0, -34, 24, Math.PI, 0); c.bezierCurveTo(24, -22, 8, -14, 0, 0); c.closePath(); c.fillStyle = lin(c, -24, -58, 24, 0, [sh(col, .25), col, sh(col, -.25)]); c.fill(); ink(c, 2.8);
    c.beginPath(); c.arc(0, -34, 17, 0, 7); c.fillStyle = '#fff8ec'; c.fill(); ink(c, 1.8);
    // mini burger icon
    c.fillStyle = '#d8913a'; c.beginPath(); c.moveTo(-11, -36); c.bezierCurveTo(-11, -48, 11, -48, 11, -36); c.closePath(); c.fill(); ink(c, 1.4);
    c.fillStyle = '#6ac04a'; c.fillRect(-12, -36, 24, 3); c.fillStyle = '#5a3220'; rr(c, -11, -33, 22, 5, 2); c.fill(); c.fillStyle = '#d8913a'; rr(c, -10, -28, 20, 5, 2); c.fill(); ink(c, 1.2);
    c.restore(); };
  BE.stars = (c, x, y, s = 1, n = 5, col = '#ffc83a') => { c.save(); c.translate(x, y); c.scale(s, s); const r = 24, gap = 52;
    for (let k = 0; k < 5; k++) { const sx = (k - 2) * gap, f = cl(n - k); star(c, sx, 0, r); c.fillStyle = '#3a3640'; c.fill();
      if (f > 0) { c.save(); star(c, sx, 0, r); c.clip(); c.fillStyle = col; c.fillRect(sx - r, -r, r * 2 * f, r * 2); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(sx - r, -r, r * 2 * f, r * .7); c.restore(); }
      star(c, sx, 0, r); ink(c, 3); }
    c.restore(); };
  BE.tower = (c, x, y, s = 1, floors = 6, crack = 0, t = 0) => { const W = 240, FH = 70, nf = Math.max(0, Math.min(12, floors)), full = Math.floor(nf), part = nf - full, Ht = (full + E.out(part)) * FH;
    c.save(); c.translate(x, y); c.scale(s, s); shadow(c, 0, 0, 200);
    const body = () => { c.beginPath(); c.rect(-W / 2, -Ht, W, Ht); };
    body(); c.fillStyle = lin(c, -W / 2, 0, W / 2, 0, [GOLD_D, GOLD, GOLD_L, GOLD, '#8a5a14']); c.fill();
    c.save(); body(); c.clip();
    for (let f = 0; f < Math.ceil(nf); f++) { const fy = -f * FH - FH; c.fillStyle = 'rgba(90,60,10,.35)'; c.fillRect(-W / 2, fy + FH - 6, W, 6);
      for (let k = 0; k < 5; k++) { const wx = -W / 2 + 18 + k * 44, on = .5 + .5 * Math.sin(t * 1.3 + f * 1.7 + k * 2.3) > .3; rr(c, wx, fy + 14, 28, 38, 3); c.fillStyle = on ? '#fff2b8' : '#5a4220'; c.fill(); c.strokeStyle = 'rgba(60,40,8,.6)'; c.lineWidth = 2; c.stroke(); if (on) glow(c, wx + 14, fy + 33, 26, '255,230,150', .18); } }
    c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(-W / 2 + 30, -Ht, 16, Ht);
    c.restore(); body(); ink(c, 3.4);
    // crown + sign on top
    c.save(); c.translate(0, -Ht);
    c.beginPath(); c.moveTo(-W / 2 - 8, 0); c.lineTo(W / 2 + 8, 0); c.lineTo(W / 2 - 14, -26); c.lineTo(-W / 2 + 14, -26); c.closePath(); c.fillStyle = GOLD_D; c.fill(); ink(c, 3);
    rr(c, -86, -86, 172, 56, 8); c.fillStyle = '#151520'; c.fill(); ink(c, 3); c.save(); c.shadowColor = 'rgba(120,180,255,.9)'; c.shadowBlur = 14; txt(c, 'BEAST', 0, -57, 42, '#ffffff'); c.restore();
    c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -86); c.lineTo(0, -130); c.stroke(); c.fillStyle = '#ff4a3a'; c.beginPath(); c.arc(0, -132, 6, 0, 7); c.fill(); glow(c, 0, -132, 24, '255,80,60', .4 + .3 * Math.sin(t * 4));
    c.restore();
    // crack from the base
    if (crack > 0) { const hTop = Math.min(Ht, (Ht + 30) * cl(crack)); c.beginPath(); c.moveTo(-20, 2); let cx = -20, cy = 0, k = 0; const pts = [[-20, 0]];
      while (cy > -hTop) { k++; cy = Math.max(-hTop, cy - 22 - hash(k) * 18); cx = -20 + (hash(k + 50) - .5) * 60 + Math.sin(k * 1.3) * 18; pts.push([cx, cy]); }
      c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.strokeStyle = '#1a0e04'; c.lineWidth = 6; c.lineJoin = 'miter'; c.stroke(); c.strokeStyle = 'rgba(255,240,200,.4)'; c.lineWidth = 1.5; c.stroke();
      pts.forEach((p, i) => { if (i % 3 === 2) { c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[0] + (i % 2 ? 1 : -1) * 22, p[1] - 10); c.strokeStyle = '#1a0e04'; c.lineWidth = 3; c.stroke(); } }); }
    c.restore(); };

  // ---------------------------------------------------------------- text devices
  BE.bubble = (c, x, y, s = 1, text = '', t = 1, side = 0) => { const lines = String(text).split('\n'), px = 34, lh = 40; c.save(); c.font = `${px}px Anton`;
    const w = Math.max(...lines.map(l => c.measureText(l).width)) + 44, h = lines.length * lh + 26, tx = x + side * 28 * s, ty = y + (h / 2 + 37) * s, u = back(t);
    if (u <= 0) { c.restore(); return { tx, ty }; }
    c.translate(tx, ty); c.scale(u * s, u * s); const bx = (x - tx) / s, by = (y - ty) / s;
    const path = () => { c.beginPath(); c.roundRect(bx - w / 2, by - h / 2, w, h, 26); const ax = bx + side * 18; c.moveTo(ax - 18, by + h / 2 - 2); c.lineTo(0, 0); c.lineTo(ax + 14, by + h / 2 - 2); };
    c.fillStyle = 'rgba(0,0,0,.25)'; c.save(); c.translate(5, 6); path(); c.fill(); c.restore();
    path(); c.fillStyle = '#ffffff'; c.fill(); c.strokeStyle = INK; c.lineWidth = 4.5; c.lineJoin = 'round'; c.stroke();
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(bx + side * 18 - 15, by + h / 2 - 4); c.lineTo(bx + side * 18 + 11, by + h / 2 - 4); c.lineTo(bx + side * 18, by + h / 2 + 4); c.closePath(); c.fill();
    lines.forEach((l, i) => txt(c, l, bx, by - (lines.length - 1) * lh / 2 + i * lh + 2, px, INK));
    c.restore(); return { tx, ty }; };
  const TAGC = { amber: '#e8a32a', blue: '#3a7ad0', grey: '#8a8e98', red: '#e0342e', green: '#2fa85a' };
  BE.tag = (c, x, y, s = 1, text = '', col = 'amber') => { if (s <= 0) return; const cc = TAGC[col] || col; c.save(); c.translate(x, y); c.scale(s, s); c.font = '28px Oswald'; const w = c.measureText(text).width + 56;
    c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 10; c.shadowOffsetY = 4; rr(c, -w / 2, -24, w, 48, 24); c.fillStyle = 'rgba(20,18,24,.92)'; c.fill(); c.shadowColor = 'transparent';
    c.strokeStyle = cc; c.lineWidth = 3; c.stroke(); c.fillStyle = cc; c.beginPath(); c.arc(-w / 2 + 23, 0, 7, 0, 7); c.fill();
    txt(c, text, 12, 1, 28, '#ffffff', 'center', 'Oswald'); c.restore(); };
  BE.nameTile = (c, lt, text, t0 = 0, sub) => { const a = lt - t0; if (a < 0 || a > 4.1) return; const inn = E.out(K.seg(a, 0, .4)), out = E.inn(K.seg(a, 3.5, 3.9)), dx = (1 - inn) * -700 - out * 700;
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.translate(70 + dx, 760); c.font = '40px Anton'; const w = Math.max(c.measureText(text).width, sub ? (c.font = '22px Oswald', c.measureText(sub).width) : 0) + 64, h = sub ? 82 : 64;
    c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 16; c.shadowOffsetY = 6; c.fillStyle = 'rgba(18,20,30,.94)'; c.fillRect(0, 0, w, h); c.shadowColor = 'transparent';
    c.fillStyle = BLUE; c.fillRect(0, 0, 12, h); c.fillStyle = GOLD; c.fillRect(12, h - 5, (w - 12) * K.seg(a, .2, .8), 5);
    txt(c, text, 34, sub ? 30 : 33, 40, '#ffffff', 'left'); if (sub) txt(c, sub, 34, 63, 22, '#c8d0e0', 'left', 'Oswald'); c.restore(); };

  // ---------------------------------------------------------------- THE RUNNING DEVICE
  const CRACKS = [ // jagged polylines in box-local coords (front face x -62..48, y -40..44; top face above)
    [[-62, -6], [-44, -2], [-38, 10], [-20, 6], [-12, 18]],
    [[48, -30], [34, -22], [36, -8], [20, -2], [24, 12], [10, 18]],
    [[-30, -40], [-26, -26], [-34, -16], [-22, -8]],
    [[-6, 44], [-2, 30], [10, 32], [12, 20], [26, 22], [30, 44]],
  ];
  const gavelIcon = (c, lt) => { c.save(); c.translate(0, 0);
    rr(c, -46, 24, 92, 16, 6); c.fillStyle = '#6a4020'; c.fill(); ink(c, 2.6); rr(c, -36, 16, 72, 10, 4); c.fillStyle = '#8a5a2e'; c.fill(); ink(c, 2.2);
    const a = -.5 + .18 * Math.max(0, Math.sin(lt * 2.2)) ; c.save(); c.translate(8, 8); c.rotate(a);
    rr(c, -4, -60, 8, 62, 4); c.fillStyle = '#a8703e'; c.fill(); ink(c, 2.2);
    rr(c, -30, -80, 60, 28, 7); c.fillStyle = lin(c, 0, -80, 0, -52, ['#c08048', '#6a3a18']); c.fill(); ink(c, 2.6); c.fillStyle = '#e8b870'; c.fillRect(-26, -76, 4, 20); c.fillRect(22, -76, 4, 20);
    c.restore(); c.restore(); };
  const boxIcon = (c, n, lt, crackAt, dotted) => { const col = '#c89458';
    // top face
    c.beginPath(); c.moveTo(-62, -40); c.lineTo(48, -40); c.lineTo(72, -58); c.lineTo(-38, -58); c.closePath(); c.fillStyle = sh(col, .18); c.fill(); ink(c, 2.8);
    c.strokeStyle = 'rgba(80,50,20,.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-12, -40); c.lineTo(12, -58); c.stroke(); c.fillStyle = 'rgba(220,200,150,.8)'; c.beginPath(); c.moveTo(-18, -40); c.lineTo(-6, -40); c.lineTo(18, -58); c.lineTo(6, -58); c.closePath(); c.fill();
    // side face
    c.beginPath(); c.moveTo(48, -40); c.lineTo(72, -58); c.lineTo(72, 26); c.lineTo(48, 44); c.closePath(); c.fillStyle = sh(col, -.22); c.fill(); ink(c, 2.8);
    // front face
    rr(c, -62, -40, 110, 84, 2); c.fillStyle = lin(c, 0, -40, 0, 44, [sh(col, .06), sh(col, -.06)]); c.fill(); ink(c, 2.8);
    txt(c, 'BEAST', -7, 4, 34, '#1a1a22');
    const drawCrack = (pts, p, style) => { const n2 = Math.max(1, Math.ceil((pts.length - 1) * p)); c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i <= n2; i++) { const f = Math.min(1, (pts.length - 1) * p - (i - 1)); const [ax, ay] = pts[i - 1], [bx, by] = pts[i]; c.lineTo(ax + (bx - ax) * f, ay + (by - ay) * f); }
      if (style === 'dot') { c.setLineDash([3, 5]); c.strokeStyle = 'rgba(40,20,10,.45)'; c.lineWidth = 2; c.stroke(); c.setLineDash([]); return; }
      c.strokeStyle = '#1a0e06'; c.lineWidth = 4.5; c.lineJoin = 'miter'; c.stroke(); c.strokeStyle = 'rgba(255,235,200,.5)'; c.lineWidth = 1.2; c.stroke(); };
    for (let k = 0; k < 4; k++) { if (k < n - 1) drawCrack(CRACKS[k], 1); else if (k === n - 1) { const p = crackAt == null ? 1 : E.out(K.seg(lt, crackAt, crackAt + .22)); if (p > 0) drawCrack(CRACKS[k], p); else if (dotted) drawCrack(CRACKS[k], 1, 'dot'); } else if (dotted) drawCrack(CRACKS[k], 1, 'dot'); } };
  const pill = (c, text, y, col = '#c8262e') => { c.font = '30px Anton'; const w = c.measureText(text).width + 36; rr(c, -w / 2, y - 22, w, 44, 22); c.fillStyle = col; c.fill(); c.lineWidth = 3.5; c.strokeStyle = INK; c.stroke(); txt(c, text, 0, y + 1, 30, '#ffffff'); };
  BE.badge = (c, lt, o = {}) => { const al = o.alpha ?? 1; if (al <= 0) return; const big = E.io(cl(o.big || 0));
    let mode = o.mode || 'gavel', flipS = 1; if (o.flipAt != null) { const u = K.seg(lt, o.flipAt - .2, o.flipAt + .2); mode = lt < o.flipAt ? 'gavel' : 'box'; flipS = Math.abs(Math.cos(u * Math.PI)); }
    const n = Math.max(0, Math.min(4, o.cracks ?? 0)), ca = o.crackAt, shown = ca != null && lt < ca ? n - 1 : n;
    const thump = ca != null && lt >= ca && lt < ca + .5 ? Math.sin(K.seg(lt, ca, ca + .5) * Math.PI) * (1 - K.seg(lt, ca, ca + .5)) : 0;
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha *= al;
    if (big > 0) { c.fillStyle = `rgba(8,8,14,${.55 * big})`; c.fillRect(0, 0, 1920, 1080); }
    const cx = 1720 + (960 - 1720) * big, cy = 118 + (470 - 118) * big, sc = 1 + 1.9 * big;
    c.translate(cx, cy); c.scale(sc * flipS * (1 + thump * .18), sc * (1 + thump * .18)); if (thump) c.rotate(Math.sin(lt * 60) * .04 * thump);
    c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; c.shadowOffsetY = 5;
    if (mode === 'gavel') { c.save(); c.translate(0, -8); gavelIcon(c, lt); c.restore(); c.shadowColor = 'transparent'; pill(c, o.label || '$270M TRIAL', 78); }
    else { c.save(); c.translate(0, -16); boxIcon(c, n, lt, ca ?? null, o.dotted); c.restore(); c.shadowColor = 'transparent';
      const lbl = o.label || `CRACK ${Math.max(0, shown)}/4`; const fl = ca != null ? Math.abs(Math.cos(K.seg(lt, ca - .1, ca + .1) * Math.PI)) : 1;
      c.save(); c.translate(0, 78); c.scale(1, lt > ca - .1 && lt < ca + .1 ? fl : 1); pill(c, lbl, 0, shown > 0 ? '#c8262e' : '#5a5e68'); c.restore();
      if (ca != null && lt >= ca && lt < ca + .45) { const f = 1 - K.seg(lt, ca, ca + .45); glow(c, -6, -16, 150, '255,255,240', .9 * f);
        c.strokeStyle = `rgba(255,250,220,${f})`; c.lineWidth = 4; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + .3; c.beginPath(); c.moveTo(Math.cos(a) * 90, -16 + Math.sin(a) * 70); c.lineTo(Math.cos(a) * (110 + 30 * (1 - f)), -16 + Math.sin(a) * (86 + 24 * (1 - f))); c.stroke(); } } }
    c.restore(); };
  // ---------------------------------------------------------------- COURTROOM FURNITURE (for plate courtroom_v2: clean room, floor line y 900)
  // All bottom-centre on the floor y, s = the figure scale used nearby. Contact shadow included. Use with plate 'courtroom2'.
  //   BE.judgeBench(c, x, y, s, o)  raised bench + dais, ~800x250 at s 1 (top at y - 250*s). o.items false = bare top; o.lamp, o.papers (default on), o.plate text ('JUDGE')
  //   BE.judgeChair(c, x, y, s)     tall leather chair back, drawn BEHIND the judge figure (x = judge x, y = bench y): S.D.live
  //   BE.lawTable(c, x, y, s, o)    counsel table ~420 wide, top at y - 120*s, solid front panel; o.w width, o.label nameplate, o.items list of
  //                                 'papers' | 'files' | 'jug' | 'mic' | 'laptop' | 'glass' (default papers, files, jug, mic)
  //   BE.courtChair(c, x, y, s, f)  leather chair, seat top at y - 47.6*s (a 'sit' rig figure at x, y, s sits on it); f = the sitter's facing
  //   BE.clerkDesk(c, x, y, s, lt)  clerk / stenographer desk ~300 wide, top at y - 112*s: monitor (flicker), steno machine, papers, mug
  //   BE.easel(c, x, y, s, w, h, fn) evidence easel, board w x h (default 300x220) with its bottom edge at y - 150*s; fn(c, w, h) draws the board
  //                                 content in board-local coords (0,0 = board top-left). Returns the board's top-left [x, y]
  //   BE.jug(c, x, y, s) / BE.glass(c, x, y, s) / BE.deskMic(c, x, y, s, f)  table-top props, bottom-centre on the table top
  const WD = '#7a4a26', WDL = '#9a6236', WDD = '#5a341a';
  BE.jug = (c, x, y, s = 1) => { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(-14, 0); c.lineTo(-17, -34); c.quadraticCurveTo(-16, -44, -8, -46); c.lineTo(10, -46); c.lineTo(14, -40); c.lineTo(17, -34); c.lineTo(14, 0); c.closePath();
    c.fillStyle = 'rgba(200,230,245,.75)'; c.fill(); ink(c, 2.2); c.fillStyle = 'rgba(120,180,220,.55)'; c.fillRect(-15, -24, 29, 22); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(-11, -40, 3, 30);
    c.beginPath(); c.moveTo(15, -36); c.quadraticCurveTo(28, -30, 15, -12); c.strokeStyle = INK; c.lineWidth = 2.2; c.stroke(); c.restore(); };
  BE.glass = (c, x, y, s = 1) => { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(-8, 0); c.lineTo(-10, -24); c.lineTo(10, -24); c.lineTo(8, 0); c.closePath(); c.fillStyle = 'rgba(210,235,250,.7)'; c.fill(); ink(c, 2); c.fillStyle = 'rgba(120,180,220,.5)'; c.fillRect(-8, -13, 16, 12); c.restore(); };
  BE.deskMic = (c, x, y, s = 1, f = 1) => { c.save(); c.translate(x, y); c.scale(s * f, s); rr(c, -14, -6, 28, 6, 3); c.fillStyle = '#2a2a30'; c.fill(); ink(c, 2); c.beginPath(); c.moveTo(0, -6); c.quadraticCurveTo(0, -40, -22, -50); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); c.strokeStyle = '#4a4a52'; c.lineWidth = 2; c.stroke();
    rr(c, -34, -58, 16, 14, 6); c.fillStyle = '#26262c'; c.fill(); ink(c, 2); c.fillStyle = '#ff4030'; c.beginPath(); c.arc(8, -3, 2, 0, 7); c.fill(); c.restore(); };
  const papers = (c, x, y, n = 4, seed = 1) => { for (let k = 0; k < n; k++) { c.save(); c.translate(x + (hash(seed + k) - .5) * 10, y - k * 3); c.rotate((hash(seed * 3 + k) - .5) * .12); c.fillStyle = k % 3 === 2 ? '#f2ecd8' : '#fbf8ee'; c.fillRect(-34, -4, 68, 5); c.strokeStyle = INK; c.lineWidth = 1.6; c.strokeRect(-34, -4, 68, 5); c.restore(); } };
  const files = (c, x, y, n = 3) => { const cols = ['#d8b66a', '#c8735a', '#6a8ac0', '#8ab06a']; for (let k = 0; k < n; k++) { c.save(); c.translate(x + (k % 2 ? 4 : -3), y - k * 9); rr(c, -44, -9, 88, 9, 2); c.fillStyle = cols[k % 4]; c.fill(); ink(c, 2); c.fillStyle = '#fbf8ee'; c.fillRect(-40, -7, 80, 2); c.restore(); } };
  const laptop = (c, x, y) => { c.save(); c.translate(x, y); c.beginPath(); c.moveTo(-34, 0); c.lineTo(34, 0); c.lineTo(28, -6); c.lineTo(-28, -6); c.closePath(); c.fillStyle = '#9aa0aa'; c.fill(); ink(c, 2); c.beginPath(); c.moveTo(-28, -6); c.lineTo(-22, -46); c.lineTo(26, -46); c.lineTo(28, -6); c.closePath(); c.fillStyle = '#3a3e48'; c.fill(); ink(c, 2); c.fillStyle = '#bcd8f0'; c.fillRect(-19, -42, 40, 30); c.restore(); };
  const plaque = (c, text, x, y, px = 15) => { c.font = `${px}px Anton`; const w = c.measureText(text).width + 18; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x + w / 2, y); c.lineTo(x + w / 2 - 4, y - px - 8); c.lineTo(x - w / 2 + 4, y - px - 8); c.closePath(); c.fillStyle = '#2a1a10'; c.fill(); ink(c, 2); txt(c, text, x, y - px / 2 - 4, px, GOLD); };
  const panelFront = (c, x0, y0, w, h, n, wood) => { for (let k = 0; k < n; k++) { const pw = (w - 16 * (n + 1)) / n, px = x0 + 16 + k * (pw + 16); rr(c, px, y0 + 14, pw, h - 28, 4); c.fillStyle = sh(wood, -.1); c.fill(); c.strokeStyle = sh(wood, -.42); c.lineWidth = 2.2; c.stroke();
    c.strokeStyle = 'rgba(255,225,180,.22)'; c.lineWidth = 2; c.beginPath(); c.moveTo(px + 3, y0 + h - 17); c.lineTo(px + 3, y0 + 17); c.lineTo(px + pw - 3, y0 + 17); c.stroke(); } };
  BE.judgeChair = (c, x, y, s = 1) => { c.save(); c.translate(x, y); c.scale(s, s); rr(c, -76, -480, 152, 300, [60, 60, 10, 10]); c.fillStyle = lin(c, -76, 0, 76, 0, ['#4a1416', '#7a2428', '#4a1416']); c.fill(); ink(c, 3);
    c.fillStyle = 'rgba(30,8,8,.45)'; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { c.beginPath(); c.arc(-40 + i * 40, -430 + j * 50, 4, 0, 7); c.fill(); } c.restore(); };
  BE.judgeBench = (c, x, y, s = 1, o = {}) => { const W = 800, H = 250; c.save(); shadow(c, x, y, (W / 2 + 60) * s, .4); c.translate(x, y); c.scale(s, s);
    // dais step
    rr(c, -W / 2 - 40, -28, W + 80, 28, 4); c.fillStyle = lin(c, 0, -28, 0, 0, [sh(WD, .1), WDD]); c.fill(); ink(c, 3); c.fillStyle = 'rgba(255,230,190,.25)'; c.fillRect(-W / 2 - 36, -26, W + 72, 3);
    // body
    rr(c, -W / 2, -H + 10, W, H - 38, 4); c.fillStyle = lin(c, 0, -H, 0, -28, [sh(WDL, .05), WD, sh(WD, -.2)]); c.fill(); ink(c, 3.4); panelFront(c, -W / 2, -H + 22, W, H - 54, 4, WD);
    // seal medallion
    c.save(); c.translate(0, -H / 2 - 4); c.fillStyle = lin(c, -38, -38, 38, 38, ['#f6d27a', '#a8781e']); c.beginPath(); c.arc(0, 0, 38, 0, 7); c.fill(); ink(c, 2.6); c.fillStyle = '#20345e'; c.beginPath(); c.arc(0, 0, 28, 0, 7); c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -16); c.lineTo(0, 14); c.moveTo(-16, -8); c.lineTo(16, -8); c.moveTo(-9, 16); c.lineTo(9, 16); c.stroke(); for (const d of [-1, 1]) { c.beginPath(); c.arc(d * 14, 2, 6, 0, Math.PI); c.stroke(); } c.restore();
    // top + lip
    rr(c, -W / 2 - 18, -H - 6, W + 36, 24, 5); c.fillStyle = lin(c, 0, -H - 6, 0, -H + 18, [sh(WDL, .3), sh(WD, .05)]); c.fill(); ink(c, 3); c.fillStyle = 'rgba(255,240,210,.35)'; c.fillRect(-W / 2 - 12, -H - 3, W + 24, 3);
    if (o.items !== false) { if (o.papers !== false) { papers(c, -W * .32, -H - 6, 5, 3); files(c, -W * .2, -H - 6, 2); }
      if (o.lamp !== false) { c.save(); c.translate(W * .34, -H - 6); rr(c, -16, -6, 32, 6, 2); c.fillStyle = GOLD_D; c.fill(); ink(c, 2); c.fillStyle = GOLD; c.fillRect(-3, -40, 6, 34); c.beginPath(); c.moveTo(-34, -40); c.lineTo(34, -40); c.lineTo(24, -60); c.lineTo(-24, -60); c.closePath(); c.fillStyle = '#2a7a4a'; c.fill(); ink(c, 2.2); c.restore(); glow(c, W * .34, -H - 30, 90, '255,230,160', .35); }
      BE.deskMic(c, -W * .06, -H - 6, 1, 1); BE.glass(c, W * .2, -H - 6, 1); }
    plaque(c, o.plate || 'JUDGE', 0, -H + 46, 16);
    c.restore(); };
  BE.courtChair = (c, x, y, s = 1, f = 1) => { c.save(); c.translate(x, y); c.scale(s * f, s); const sy = -47.6; c.fillStyle = 'rgba(30,18,8,.25)'; c.beginPath(); c.ellipse(0, 0, 70, 10, 0, 0, 7); c.fill();
    c.fillStyle = '#2a2a30'; c.fillRect(-5, sy + 14, 10, -sy - 20); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(-5, sy + 14, 10, -sy - 20); c.beginPath(); c.moveTo(-48, -2); c.lineTo(0, -10); c.lineTo(48, -2); c.lineWidth = 6; c.strokeStyle = '#2a2a30'; c.stroke(); for (const d of [-48, 48]) { c.fillStyle = '#111'; c.beginPath(); c.arc(d, -2, 5, 0, 7); c.fill(); }
    rr(c, -62, -190 + sy + 30, 34, 186, 14); c.fillStyle = lin(c, -62, 0, -28, 0, ['#3a1e14', '#5e3022']); c.fill(); ink(c, 2.6);
    rr(c, -58, sy - 4, 116, 20, 8); c.fillStyle = '#5e3022'; c.fill(); ink(c, 2.6); c.restore(); };
  BE.lawTable = (c, x, y, s = 1, o = {}) => { const W = o.w || 420, H = 120; c.save(); shadow(c, x, y, (W / 2 + 50) * s, .38); c.translate(x, y); c.scale(s, s);
    for (const lx of [-W / 2 + 8, W / 2 - 22]) { rr(c, lx, -H + 6, 14, H - 6, 3); c.fillStyle = sh(WD, -.3); c.fill(); ink(c, 2.4); }
    rr(c, -W / 2 + 10, -H + 8, W - 20, H - 26, 3); c.fillStyle = lin(c, 0, -H, 0, -16, [WD, sh(WD, -.18)]); c.fill(); ink(c, 2.6); panelFront(c, -W / 2 + 10, -H + 8, W - 20, H - 26, 2, WD);
    rr(c, -W / 2 - 8, -H - 8, W + 16, 18, 4); c.fillStyle = lin(c, 0, -H - 8, 0, -H + 10, [sh(WDL, .28), sh(WD, .05)]); c.fill(); ink(c, 3); c.fillStyle = 'rgba(255,240,210,.3)'; c.fillRect(-W / 2 - 4, -H - 5, W + 8, 3);
    const T = -H - 8, it = o.items || ['papers', 'files', 'jug', 'mic']; const slot = { papers: -.3, files: -.12, laptop: -.05, mic: .08, jug: .26, glass: .38 };
    for (const k of it) { const ix = (o.at && o.at[k] != null ? o.at[k] : slot[k]) * W;
      if (k === 'papers') papers(c, ix, T, 4, 5); else if (k === 'files') files(c, ix, T, 3); else if (k === 'laptop') laptop(c, ix, T); else if (k === 'mic') BE.deskMic(c, ix, T, 1, o.micF || 1); else if (k === 'jug') { BE.jug(c, ix, T, 1); BE.glass(c, ix + 34, T, 1); } else if (k === 'glass') BE.glass(c, ix, T, 1); }
    if (o.label) plaque(c, o.label, 0, -H + 36, 15);
    c.restore(); };
  BE.clerkDesk = (c, x, y, s = 1, lt = 0) => { const W = 300, H = 112; c.save(); shadow(c, x, y, (W / 2 + 40) * s, .36); c.translate(x, y); c.scale(s, s);
    // monitor (behind the top)
    c.fillStyle = '#2a2a30'; c.fillRect(46, -H - 30, 10, 26); rr(c, 6, -H - 92, 92, 64, 6); c.fillStyle = '#22242c'; c.fill(); ink(c, 2.4); c.fillStyle = `rgb(${190 + 20 * Math.sin(lt * 7)},${215 + 10 * Math.sin(lt * 5)},240)`; c.fillRect(13, -H - 85, 78, 50);
    c.fillStyle = 'rgba(40,60,90,.5)'; for (let k = 0; k < 5; k++) c.fillRect(19, -H - 79 + k * 9, 40 + ((k * 23 + Math.floor(lt * 3) * 7) % 26), 3);
    rr(c, -W / 2, -H + 6, W, H - 6, 3); c.fillStyle = lin(c, 0, -H, 0, 0, [WD, sh(WD, -.22)]); c.fill(); ink(c, 2.8); panelFront(c, -W / 2, -H + 6, W, H - 6, 2, WD);
    rr(c, -W / 2 - 8, -H - 6, W + 16, 16, 4); c.fillStyle = lin(c, 0, -H - 6, 0, -H + 10, [sh(WDL, .28), sh(WD, .05)]); c.fill(); ink(c, 2.8);
    // steno machine + papers + mug
    c.save(); c.translate(-60, -H - 6); c.fillStyle = '#3a3e48'; rr(c, -30, -16, 60, 16, 4); c.fill(); ink(c, 2); c.fillStyle = '#d8dce4'; for (let k = 0; k < 6; k++) c.fillRect(-24 + k * 8.5, -13, 6, 5); c.fillStyle = '#fbf8ee'; c.fillRect(-12, -30, 24, 14); c.strokeStyle = INK; c.lineWidth = 1.5; c.strokeRect(-12, -30, 24, 14); c.restore();
    papers(c, -118, -H - 6, 3, 9); c.save(); c.translate(-6, -H - 6); rr(c, -9, -20, 18, 20, 3); c.fillStyle = '#e8e2d4'; c.fill(); ink(c, 2); c.beginPath(); c.arc(11, -11, 5, -1.4, 1.4); c.stroke(); c.restore();
    plaque(c, 'CLERK', 0, -H + 40, 14); c.restore(); };
  BE.easel = (c, x, y, s = 1, w = 300, h = 220, fn) => { c.save(); shadow(c, x, y, (w / 2 + 20) * s, .3); c.translate(x, y); c.scale(s, s); const by = -150;
    c.strokeStyle = INK; c.lineWidth = 3; c.fillStyle = WDL; for (const [a, b] of [[-w * .32, -w * .22], [w * .32, w * .22]]) { c.beginPath(); c.moveTo(a - 7, 0); c.lineTo(b - 5, by - h - 20); c.lineTo(b + 5, by - h - 20); c.lineTo(a + 7, 0); c.closePath(); c.fill(); c.stroke(); }
    c.beginPath(); c.moveTo(-5, -10); c.lineTo(-3, by - h - 34); c.lineTo(3, by - h - 34); c.lineTo(5, -10); c.closePath(); c.fillStyle = sh(WDL, -.25); c.fill(); c.stroke();
    rr(c, -w / 2 - 14, by - 4, w + 28, 14, 3); c.fillStyle = WD; c.fill(); c.stroke();
    rr(c, -w / 2, by - h, w, h, 6); c.fillStyle = '#fbf8ee'; c.fill(); ink(c, 3.4); c.save(); c.translate(-w / 2, by - h); if (fn) fn(c, w, h); c.restore(); c.restore(); return [x - w / 2 * s, y + (by - h) * s]; };

  // BE.courtSet(c, lt, u, S, o): the back-of-room furniture for plate courtroom2, drawn in ONE S.D.live layer (world space), back to front:
  //   judge chair -> judge (seated rig, optional) -> judge bench -> clerk desk (+ seated clerk) -> counsel tables (chairs, seated people, table).
  //   o.bench {x, y, s, judge: false | true | {mood, facing, talk, anim}} (default x 1280, y 960, s .85, judge true)  |  o.bench false = no bench
  //   o.clerk {x, y, s, person} (default none)    o.tables [{x, y, s, w, label, items, at, chairs: [dx..], seat: [{dx, who: BE.X(), facing, mood, anim}]}]
  //   Figures in S.D.figs are drawn after this layer, so they stand in front of it.
  BE.courtSet = (c, lt, u, S, o = {}) => { const A = G.ANIM; const fig = (key, f) => (o['_' + key] = o['_' + key] || f);
    const b = o.bench === false ? null : Object.assign({ x: 1280, y: 960, s: .85, judge: true }, o.bench || {});
    if (b) { const top = b.y - 250 * b.s; BE.judgeChair(c, b.x + 10 * b.s, b.y - 30 * b.s, b.s);
      if (b.judge) { const j = typeof b.judge === 'object' ? b.judge : {}; const f = fig('judge', Object.assign({ x: b.x - 20 * b.s, y: top + 92 * b.s, s: b.s, ...BE.JUDGE(), pose: 'sit', facing: 1, mood: 'neutral', talk: [99, 99], anim: (q, t) => { q.lean = 3 + Math.sin(t * .9) * 1.5; } }, j)); c.save(); A.figure(c, f, lt, u, S); c.restore(); }
      BE.judgeBench(c, b.x, b.y, b.s, b); }
    if (o.clerk) { const k = Object.assign({ x: 760, y: 1000, s: .85, person: true }, o.clerk); if (k.person) { BE.courtChair(c, k.x - 70 * k.s, k.y - 20 * k.s, k.s, 1); const f = fig('clerk', { x: k.x - 70 * k.s, y: k.y - 20 * k.s, s: k.s, ...BE.LAWYER(3), pose: 'sit', facing: 1, mood: 'neutral', talk: [99, 99], anim: (q, t) => { q.lean = 8 + Math.sin(t * 6) * 1; q.arms = () => ({ shR: 40, elR: -70 + 8 * Math.sin(t * 14), shL: 30, elL: -70 + 8 * Math.sin(t * 13 + 1) }); } }); c.save(); A.figure(c, f, lt, u, S); c.restore(); }
      BE.clerkDesk(c, k.x, k.y, k.s, lt); }
    (o.tables || []).forEach((t, i) => { const s = t.s || 1; for (const dx of t.chairs || []) BE.courtChair(c, t.x + dx * s, t.y - 26 * s, s, dx < 0 ? 1 : -1);
      (t.seat || []).forEach((p, k) => { BE.courtChair(c, t.x + p.dx * s, t.y - 26 * s, s, p.facing ?? 1); const f = fig('t' + i + '_' + k, Object.assign({ x: t.x + p.dx * s, y: t.y - 26 * s, s, ...(p.who || BE.LAWYER(k + i)), pose: 'sit', facing: 1, mood: 'neutral', talk: [99, 99], anim: (q, tt) => { q.lean = 6 + Math.sin(tt * 1.1 + k) * 2; } }, p)); c.save(); A.figure(c, f, lt, u, S); c.restore(); });
      BE.lawTable(c, t.x, t.y, s, t); });
    };

  // ---------------------------------------------------------------- SUBTITLES + POST for THIS video (reviewer: lighter subtitle box, weaker vignette)
  // Overrides shared/kit.js K.drawSubs / K.post for BE only (other videos keep the shared look). Box alpha .22 + dark text stroke; vignette .18.
  (() => { const W = 1920, H = 1080, FPS = K.FPS || 30;
    K.drawSubs = (c, t, sc) => { const pos = sc && K.SUBPOS[sc.id]; if (pos === 'off') return; const sub = K.subs.find(s => t >= s.s && t < s.e); if (!sub) return;
      c.save(); K.screen(c); c.font = K.font(50, 'Oswald'); c.textBaseline = 'middle'; const txt2 = sub.words.map(w => w.w).join(' '), y = pos === 'top' ? 120 : H - 90, w = c.measureText(txt2).width;
      c.fillStyle = 'rgba(20,14,10,.22)'; c.beginPath(); c.roundRect(W / 2 - w / 2 - 24, y - 36, w + 48, 72, 14); c.fill();
      let x = W / 2 - w / 2; c.textAlign = 'left'; c.lineJoin = 'round'; c.lineWidth = 7; c.strokeStyle = 'rgba(16,10,6,.85)';
      for (const wd of sub.words) { const ww = c.measureText(wd.w + ' ').width; c.strokeText(wd.w, x, y + 2); c.fillStyle = t >= wd.s ? '#fffaf0' : 'rgba(255,250,240,.72)'; c.fillText(wd.w, x, y + 2); x += ww; } c.restore(); };
    const grains = []; for (let g = 0; g < 6; g++) { const gc = document.createElement('canvas'); gc.width = 480; gc.height = 270; const gx = gc.getContext('2d'), id = gx.createImageData(480, 270); for (let i = 0; i < id.data.length; i += 4) { const v = Math.random() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 34; } gx.putImageData(id, 0, 0); grains.push(gc); }
    K.post = (c, t) => { K.screen(c); c.save(); c.globalCompositeOperation = 'overlay'; c.globalAlpha = .5; c.imageSmoothingEnabled = true; c.drawImage(grains[Math.floor(t * FPS) % grains.length], 0, 0, W, H); c.restore();
      const v = c.createRadialGradient(W / 2, H / 2, H * .6, W / 2, H / 2, H * 1.15); v.addColorStop(0, 'rgba(20,12,6,0)'); v.addColorStop(1, 'rgba(20,12,6,.18)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }; })();

})(window);
