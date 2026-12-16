// MrBeast Files (MB) kit: cast + props for "MrBeast's Contestants Spent 23 Years in His Rooms. Would You Stay?". Loaded after ek_kit.js. window.MB.
// All people are stylised Gumball-rig stand-ins: NO likeness, no real logos (YouTube, Prime Video, Amazon, Wired, Beast Games = plain text only, our font).
// Contestants are adults. No children are ever drawn. No gore (flames are a controlled stunt).
// Figure size reference (gumball rig): a standing figure at s 1 is ~390 px tall (feet y -> top of hair); seated hip (rig_v5) = y_feet - 47.6*s.
//
// CAST (each returns { look }; spread into a figure: { x, y, s, ...MB.JAKE(), pose, mood, t }):
//   MB.JIMMY(v)      MrBeast stand-in (stylised, no likeness): lanky/tall (scale 1.1), short brown hair, short brown beard, bright blue hoodie,
//                    dark jeans, white trainers. v 'young' (2017 teen): no beard, slimmer (scale 1.02), messier hair, same blue hoodie.
//   MB.JAKE()        Jake Weddle stand-in: curly dark hair, glasses, light stubble, plain grey tee, dark jeans.
//   MB.JOSH()        editor (Josh Rock stand-in): red beanie, dark teal hoodie, jeans.
//   MB.CONTESTANT(k, num)  varied adult contestants (k%2==1 women; k cycles skin/hair/top colour) wearing a plain white numbered bib on the chest.
//                    Bib number = num (default 100 + k*37 % 900). The bib is drawn by the look flag look.mb.bib (works in any pose).
//   MB.PRISONER()    former prisoner: shaved head (buzz shading), stubble, orange tee, bare arms with forearm tattoo sleeves (look.mb.tattoo).
//                    The rig has no upper-arm hook: tattoos cover the FOREARMS only (drawn via the hand/hold hook). If you pass your own
//                    hold:{near,far} it still works (wrapped).
//   MB.OFFICER()     police-style officer: dark blue uniform jacket + tie, peaked cap, gold chest badge (no real insignia).
//   MB.INVESTIGATOR() grey suit, white shirt, dark tie, glasses.
//   MB.STAFF(k)      = EK.CREW(k) (crew / camera / production staff, k 0..7; some with headsets or caps)
//   MB.STUNTMAN()    silver fire-proximity suit: silver top + legs, silver hood framing the face (look.mb.hood), dark boots.
//   MB.MEDIC()       paramedic: green jacket with a reflective hi-vis band (look.mb.stripe) and a white chest patch with a green cross, dark trousers.
//   Extra look flags (look.mb, figure-local, drawn through the hat/hold hooks): bib (number|string), tattoo (ink colour|true), hood (colour), buzz (colour),
//     stripe (colour), patch (true). PR flags (look.pr: stubble, cap, beanie, headset, scale) and WN flags (look.wn: beard, peak, badge) still work.
//
// PROPS / DEVICES (world space = plate px, drawn in S.D.live / S.D.front; screen space = 1920x1080, drawn in S.D.over). s = SAME number as the figures beside it.
//   MB.counter(c, lt, value, opts)   SCREEN. THE COUNTER: panel top-right, right edge x 1880 (opts.x), top y 28 (opts.y), 330x120 (opts.w).
//        Small label 'PERSON-DAYS INSIDE' (opts.label), big Anton digits Math.round(value) with thousands commas, sub-line opts.sub
//        (e.g. 'PEOPLE INSIDE TODAY: 4.7'), pulsing red LIVE dot. opts {alpha, spin 0..1 (digits blur + flicker as if spinning fast), sub, label, x, y, w}
//   MB.door(c, x, y, s, opts)        WORLD. THE DOOR, bottom-centre on the floor at (x,y). 200x450 units * s (~1.15x a standing figure at the same s).
//        Red door, push bar, lit 'LEAVE' sign above (top of sign ~ y - 545*s; glow pulses with opts.t). opts {open 0..1 (swings toward camera,
//        hinge on the left, reveals warm daylight + light spill on the floor), tag (price-tag text e.g. '$500,000', 'EVERYTHING'), tagSwing (time t,
//        drives the swing of the tag on its string; default opts.t), t (time for sign pulse), sign:false (no sign), facing -1 (hinge on the right)}
//   MB.glassRoom(c, x, y, w, h, opts) WORLD. glass cube room, bottom-centre (x,y) = FRONT floor edge, w x h px (front face). Depth inset d = min(w,h)*.14:
//        back wall floor line = y - d*.5 (stand figures inside with feet between y - d*.5 and y; a door on the back wall stands at y - d*.5).
//        Harsh white padded walls, ceiling light panels, inner glow. opts {lit 0..1 (default 1), flicker 0..1 (amount), t (time), n (panels, default 4), tint 'warm'|'cold'}
//        Draw BEFORE the figures inside; then MB.glassFront(c, x, y, w, h, opts) AFTER the figures (aluminium frame posts, glass sheen, reflections; opts {t, alpha}).
//   MB.lightPanels(c, x, y, w, n, t, opts) WORLD. row of n buzzing ceiling light panels CENTRED on x, top at y, spread over width w; glow cone below
//        (opts.drop = cone length px, default 320; opts.lit 0..1) + tiny random flicker per panel.
//   MB.tripodCam(c, x, y, s, rec, facing)  WORLD. camera on a tripod, bottom-centre on the floor; camera body at ~y - 300*s, lens toward +x (facing -1 flips).
//        rec = time in s (REC light blinks ~1 Hz) | true (solid) | false/null (off). Small 'TIME-LAPSE' sticker on the body.
//   MB.bed(c, x, y, s)               WORLD. single bed, bottom-centre on the floor (x,y), ~440 units long * s (headboard + pillow at LEFT), crumpled sheet.
//        Mattress top = y - 52*s. Seated figure: { x: bedX +-150*s, y: y, s, pose: 'sit' } -> rig_v5 hip y = y - 47.6*s sits on the mattress.
//   MB.cash(c, x, y, s, n)           WORLD. stacks of banknote bundles, bottom-centre; n bundles (fractional n = last bundle drops in), 8 per column,
//        columns grow left->right centred on x (bundle ~40x12 units * s).
//   MB.cashBlow(c, x, y, s, u)       WORLD. ~26 loose bills blowing away up and to the right from (x,y), u 0..1 (staggered; gone by u 1). Mirror with a negative s.
//   MB.tiles(c, x, y, w, h, n, ticked, red, opts)  either space. grid of n small plain video tiles fitted inside the rect TOP-LEFT (x,y) size w x h;
//        the first `ticked` get a green tick (fractional = last tick pops in), the first `red` glow red. opts {t (shimmer time)}
//   MB.bars(c, x, y, s, rows, lt)    either space (normally SCREEN). bar chart CENTRE (900x(rows*110+40) * s). rows [{label, value, max, t, col, suf, text}]
//        each bar fills from its t over 1.2 s with little person icons; number rolls up (1 decimal if value isn't whole).
//   MB.globe(c, x, y, r, t)          either space. spinning globe CENTRE radius r, plain green land blobs + plain single-colour flags on pins (no real flags).
//   MB.playBtn(c, x, y, r, pulse)    either space. giant plain play button CENTRE radius r (red disc, white triangle); pulse = time (pump + ripple rings), 0 = still.
//   MB.flames(c, x, y, w, t, h)      WORLD. row of controlled stylised flames on a steel burner trough, bottom-centre (x,y), width w, flame height h (default w/n*2.4);
//        flicker, glow and rising embers (no gore).
//   MB.card(c, x, y, w, text, t, opts)  SCREEN. bold info card CENTRE, width w, Anton text wraps, t 0..1 unfolds. opts {col (bg, default gold), ink (text colour),
//        sub (small line under), px (font, default 48), rot}
//   MB.dateTag(c, x, y, text, t)     SCREEN. cream date tag CENTRE (red Anton text), t 0..1 pops in.
//   MB.bib(c, x, y, s, num)          either space. the plain numbered bib CENTRE, 46x40 units * s (use for silhouettes / custom figures; cast bibs are automatic).
window.MB = (() => {
  const MB = {};
  const L = (o, add) => { const r = JSON.parse(JSON.stringify(o)); if (add) { if (add.look) Object.assign(r.look, add.look); if (add.wn) r.look.wn = Object.assign({}, r.look.wn || {}, add.wn); if (add.pr) r.look.pr = Object.assign({}, r.look.pr || {}, add.pr); if (add.mb) r.look.mb = Object.assign({}, r.look.mb || {}, add.mb); } return r; };
  const cl = (v) => Math.max(0, Math.min(1, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const eo = (u) => 1 - Math.pow(1 - u, 3), eio = (u) => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  const eback = (u) => { const c1 = 1.70158, c3 = c1 + 1; return u <= 0 ? 0 : 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); };
  const INK = '#1a1410', RED = '#c8262e', GREEN = '#1f8a4a', GOLD = '#f2c14a';
  const sh = (h, f) => RIG.shadeHex(h, f);
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const tx = (c, s, x, y, px, col = '#fff', al = 'left', fam = 'Oswald') => { c.font = `${px}px ${fam}`; c.fillStyle = col; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(s, x, y); };
  const fit = (c, s, maxW, px, fam) => { c.font = `${px}px ${fam}`; const w = c.measureText(s).width; return w > maxW ? px * maxW / w : px; };
  const drop = (c, blur = 18, oy = 8, a = .4) => { c.shadowColor = `rgba(0,0,0,${a})`; c.shadowBlur = blur; c.shadowOffsetY = oy; };
  const noDrop = (c) => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetY = 0; };
  const glow = (c, x, y, rad, col, a) => { if (a <= 0 || rad <= 0) return; c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x - rad, y - rad, rad * 2, rad * 2); c.restore(); };
  const wrap = (c, s, maxW) => { const out = []; let cur = ''; for (const w of String(s).split(' ')) { const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; } if (cur) out.push(cur); return out; };
  const hash = (n) => { const v = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return v - Math.floor(v); };
  const ink = (c, w = 3) => { c.strokeStyle = INK; c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); };
  const poly = (c, pts) => { c.beginPath(); pts.forEach(([px, py], i) => i ? c.lineTo(px, py) : c.moveTo(px, py)); c.closePath(); };
  const shadow = (c, x, y, w, a = .32) => { c.save(); c.translate(x, y); c.scale(1, .2); const g = c.createRadialGradient(0, 0, 0, 0, 0, w); g.addColorStop(0, `rgba(20,14,10,${a})`); g.addColorStop(1, 'rgba(20,14,10,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, w, 0, 7); c.fill(); c.restore(); };

  // ======================= FIGURE EXTRAS (look.mb) =======================
  // bib CENTRE in local units (46x40)
  const bibAt = (c, x, y, num, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot);
    const g = c.createLinearGradient(0, -20, 0, 20); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#e4e6ea'); c.fillStyle = g; rr(c, -23, -20, 46, 40, 4); c.fill(); ink(c, 2.4);
    c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(-23, 12, 46, 6);
    const s = String(num), px = fit(c, s, 38, 25, 'Anton'); tx(c, s, 0, 1, px, INK, 'center', 'Anton');
    c.fillStyle = '#9aa0aa'; for (const sx of [-17, 17]) { c.beginPath(); c.arc(sx, -14, 2.2, 0, 7); c.fill(); }
    c.restore(); };
  MB.bib = (c, x, y, s, num) => { c.save(); c.translate(x, y); c.scale(s, s); bibAt(c, 0, 0, num); c.restore(); };

  const R6 = window.RIG6, F0 = R6.figure;
  R6.figure = (ctx, o) => {
    const Lk = o.look, X = Lk && Lk.mb; if (!X) return F0(ctx, o);
    const o2 = Object.assign({}, o); o2.out = o.out || {}; const out = o2.out, userHat = o.hat;
    const sf = (o.s ?? 1) * ((Lk.pr && Lk.pr.scale) || 1) * ((Lk.wn && Lk.wn.scale) || 1);
    o2.hat = (c, hx, hy, r) => {
      const rx = 53, ry = 57, Xh = hx, Y = hy + ry * .08, hipY = (out.hipY ?? -154 * sf) / sf, ln = Math.max(-.5, Math.min(.5, (hx - 3) / 120)), nk = { x: ln * 104, y: hipY - 104 * Math.cos(ln) };
      c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
      const torso = () => { c.beginPath(); c.ellipse(nk.x * .5 + 4, (nk.y + hipY) / 2 + 2, 37, 60, ln * .5, 0, 7); };
      if (X.stripe) { c.save(); torso(); c.clip(); const yy = nk.y + 66; c.fillStyle = X.stripe; c.fillRect(-60, yy, 140, 16); c.fillStyle = '#e8ecf0'; c.fillRect(-60, yy + 5, 140, 5); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(-60, yy, 140, 16); c.restore(); }
      if (X.patch) { const px0 = nk.x * .6 + 18, py0 = nk.y + 36; c.fillStyle = '#f4f4f0'; rr(c, px0 - 11, py0 - 11, 22, 22, 4); c.fill(); ink(c, 2); c.fillStyle = '#1f8a4a'; c.fillRect(px0 - 3, py0 - 8, 6, 16); c.fillRect(px0 - 8, py0 - 3, 16, 6); }
      if (X.bib != null) bibAt(c, nk.x * .6 + 8, nk.y + 54, X.bib, ln * .6);
      if (X.buzz) { c.save(); c.beginPath(); c.ellipse(Xh, Y, rx, ry, 0, 0, 7); c.clip(); c.beginPath(); c.rect(Xh - rx * 1.2, Y - ry * 1.3, rx * 2.4, ry * .88); c.clip(); c.fillStyle = X.buzz; c.globalAlpha = .28; c.beginPath(); c.ellipse(Xh - rx * .1, Y - ry * .1, rx * 1.02, ry * .98, 0, 0, 7); c.fill();
        c.globalAlpha = .4; for (let k = 0; k < 60; k++) { const a = k * 2.399, rd = Math.sqrt(k / 60); c.fillRect(Xh - rx * .1 + Math.cos(a) * rx * .95 * rd, Y - ry * .2 + Math.sin(a) * ry * .9 * rd, 1.5, 1.5); } c.restore(); }
      if (X.hood) { const col = X.hood; c.save();
        c.beginPath(); c.ellipse(Xh - 4, Y + 4, rx * 1.22, ry * 1.2, 0, 0, 7); c.ellipse(Xh + rx * .32, Y + ry * .14, rx * .66, ry * .74, 0, 0, 7);
        const g = c.createLinearGradient(Xh - rx, Y - ry, Xh + rx, Y + ry); g.addColorStop(0, sh(col, .25)); g.addColorStop(.5, col); g.addColorStop(1, sh(col, -.3)); c.fillStyle = g; c.fill('evenodd'); ink(c, 3);
        c.strokeStyle = sh(col, -.35); c.lineWidth = 2.2; c.beginPath(); c.ellipse(Xh + rx * .32, Y + ry * .14, rx * .74, ry * .82, 0, -2.6, 2.6); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 4; c.beginPath(); c.ellipse(Xh - 4, Y + 4, rx * 1.08, ry * 1.06, 0, 3.6, 4.5); c.stroke();
        c.restore(); }
      c.restore(); if (userHat) userHat(c, hx, hy, r);
    };
    if (X.tattoo) { const uh = o.hold || {}, col = X.tattoo === true ? '#24405a' : X.tattoo;
      const tat = (c) => { c.save(); c.beginPath(); c.roundRect(-7.2, -52, 14.4, 42, 6); c.clip(); c.strokeStyle = col; c.globalAlpha = .78; c.lineWidth = 2.2; c.lineCap = 'round';
        for (let k = 0; k < 4; k++) { const yy = -18 - k * 9; c.beginPath(); c.moveTo(-8, yy); c.quadraticCurveTo(0, yy - 7, 8, yy + 1); c.stroke(); }
        c.fillStyle = col; c.beginPath(); c.arc(-2, -30, 2.6, 0, 7); c.fill(); c.beginPath(); c.moveTo(3, -44); c.lineTo(6, -38); c.lineTo(0, -40); c.closePath(); c.fill(); c.restore(); };
      o2.hold = { near: (c, t) => { tat(c); uh.near && uh.near(c, t); }, far: (c, t) => { tat(c); uh.far && uh.far(c, t); } }; }
    return F0(ctx, o2);
  };

  // ======================= CAST =======================
  MB.JIMMY = (v) => v === 'young'
    ? L(PR.LOGAN(), { look: { hair: 'messy', hairCol: '#6a4426', streak: '#8a6040', skin: '#f2c6a0', top: 'hoodie', topCol: '#2f7ae0', inner: '#2f7ae0', innerStripe: '#1e5ab0', legs: '#2a3448', shoes: '#f4f4f4', sole: '#dcdcdc', seed: 5001 }, pr: { stubble: null, scale: 1.02 } })
    : L(PR.LOGAN(), { look: { hair: 'short', hairCol: '#6a4426', streak: '#8a6040', skin: '#f2c6a0', top: 'hoodie', topCol: '#2f7ae0', inner: '#2f7ae0', innerStripe: '#1e5ab0', legs: '#232a3a', shoes: '#f4f4f4', sole: '#dcdcdc', seed: 5000 }, wn: { beard: 'short', beardCol: '#6a4a30' }, pr: { stubble: null, scale: 1.1 } });
  MB.JAKE = () => L(PR.LOGAN(), { look: { hair: 'curly', hairCol: '#1e1612', streak: '#3a2a20', skin: '#efc29c', glasses: true, top: 'tee', topCol: '#8a8e96', inner: '#8a8e96', legs: '#25304a', shoes: '#3a3a42', sole: '#e8e8e8', seed: 5010 }, pr: { stubble: '#3a2a1a', scale: 1.04 } });
  MB.JOSH = () => L(PR.LOGAN(), { look: { hair: 'short', hairCol: '#3a2a1a', streak: '#5a4430', skin: '#e9bc94', top: 'hoodie', topCol: '#2e5a62', inner: '#2e5a62', innerStripe: '#1e3e44', legs: '#2c3446', shoes: '#22222a', sole: '#e8e8e8', seed: 5020 }, pr: { stubble: '#4a3424', beanie: '#c8262e', scale: 1.02 } });
  const CSK = ['#f2c6a0', '#8a5a3a', '#e6b48a', '#c99068', '#f4d0b0', '#6a4228', '#d9a57c', '#a8704a'], CHC = ['#3a2a1a', '#141010', '#c89a5a', '#1d1712', '#a85a2a', '#141010', '#6a4426', '#2a1c14'];
  const CTOP = ['#e8a32a', '#3a8a6a', '#7a4ab0', '#c8462e', '#4a6ab0', '#2a9aa0', '#a8545e', '#6a7a3a'];
  MB.CONTESTANT = (k = 0, num) => { const n = num ?? (100 + (k * 37) % 900), col = CTOP[k % 8];
    if (k % 2 === 1) return L(JH.WOMAN(k), { look: { hair: ['long', 'bun', 'short', 'long'][(k >> 1) % 4], bun: ((k >> 1) % 4) === 1, hairCol: CHC[k % 8], streak: sh(CHC[k % 8], .25), skin: CSK[k % 8], top: 'tee', topCol: col, inner: col, legs: ['#2a3040', '#3a3a44', '#4a4030'][k % 3], shoes: '#f0f0f0', sole: '#d0d0d0', seed: 5100 + k }, mb: { bib: n } });
    return L(PR.LOGAN(), { look: { hair: ['short', 'spiky', 'bald', 'curly', 'neat'][(k >> 1) % 5], hairCol: CHC[k % 8], streak: sh(CHC[k % 8], .25), skin: CSK[k % 8], top: k % 4 === 2 ? 'hoodie' : 'tee', topCol: col, inner: col, legs: ['#2a3040', '#3a3a44', '#4a4030'][k % 3], shoes: '#f0f0f0', sole: '#d0d0d0', seed: 5100 + k }, pr: { stubble: k % 4 === 0 ? '#3a2a1a' : null, scale: [1, 1.04, .98, 1.02][(k >> 1) % 4] }, wn: k % 6 === 4 ? { beard: 'short' } : {}, mb: { bib: n } }); };
  MB.PRISONER = () => L(PR.LOGAN(), { look: { hair: 'bald', hairCol: '#5a4434', streak: '#5a4434', skin: '#e2ae84', top: 'tee', topCol: '#ee7a2a', inner: '#ee7a2a', bareArms: true, legs: '#ee7a2a', shoes: '#f0f0f0', sole: '#d8d8d8', seed: 5200 }, pr: { stubble: '#4a3424', scale: 1.06 }, mb: { tattoo: '#24405a', buzz: '#4a3a2e' } });
  MB.OFFICER = () => L(PR.LOGAN(), { look: { hair: 'short', hairCol: '#2a1c14', skin: '#c99068', top: 'jacket', topCol: '#1c2a4a', inner: '#b8cce4', tie: '#141a2a', legs: '#1c2a4a', shoes: '#141414', sole: '#2a2a2a', seed: 5210 }, pr: { stubble: null, scale: 1.04 }, wn: { peak: '#1a2340', badge: true } });
  MB.INVESTIGATOR = () => L(PR.LOGAN(), { look: { hair: 'neat', hairCol: '#4a3a2e', skin: '#f0c4a0', glasses: true, top: 'jacket', topCol: '#6a6e78', inner: '#f2f4f8', tie: '#2a3048', legs: '#5a5e68', shoes: '#1e1a18', sole: '#2a2420', seed: 5220 }, pr: { stubble: null, scale: 1.02 } });
  MB.STAFF = (k = 0) => EK.CREW(k);
  MB.STUNTMAN = () => L(PR.LOGAN(), { look: { hair: 'bald', hairCol: '#c8ccd4', streak: '#c8ccd4', skin: '#efc29c', top: 'hoodie', topCol: '#c4c8d0', inner: '#c4c8d0', innerStripe: '#9aa0aa', legs: '#b4b8c2', cuff: '#9aa0aa', shoes: '#2a2a30', sole: '#4a4a50', seed: 5230 }, pr: { stubble: null, scale: 1.04 }, mb: { hood: '#c4c8d0' } });
  MB.MEDIC = () => L(JH.WOMAN(2), { look: { hair: 'bun', bun: true, hairCol: '#2a1c14', skin: '#d9a57c', top: 'jacket', topCol: '#2e8a4a', inner: '#e8f0e8', tie: null, legs: '#24303a', shoes: '#1a1a1e', sole: '#3a3a3a', seed: 5240 }, mb: { stripe: '#e8e030', patch: true } });

  // ======================= THE COUNTER (screen) =======================
  MB.counter = (c, lt, value, o = {}) => {
    const al = o.alpha ?? 1; if (al <= 0) return;
    const W = o.w || 330, H = 120, x1 = o.x ?? 1880, x0 = x1 - W, y0 = o.y ?? 28, spin = cl(o.spin || 0);
    c.save(); c.globalAlpha *= al;
    drop(c, 22, 8, .5); const g = c.createLinearGradient(0, y0, 0, y0 + H); g.addColorStop(0, 'rgba(34,30,44,.95)'); g.addColorStop(1, 'rgba(12,12,18,.95)'); c.fillStyle = g; rr(c, x0, y0, W, H, 14); c.fill(); noDrop(c);
    c.save(); rr(c, x0, y0, W, H, 14); c.clip(); c.fillStyle = RED; c.fillRect(x0, y0, 10, H); c.fillStyle = 'rgba(255,255,255,.05)'; c.fillRect(x0, y0, W, H * .42); c.restore();
    c.strokeStyle = INK; c.lineWidth = 4; rr(c, x0, y0, W, H, 14); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 2; rr(c, x0 + 4, y0 + 4, W - 8, H - 8, 11); c.stroke();
    const lab = o.label || 'PERSON-DAYS INSIDE'; tx(c, lab, x0 + 26, y0 + 22, fit(c, lab, W - 110, 19, 'Oswald'), 'rgba(255,255,255,.78)', 'left', 'Oswald');
    const pu = .5 + .5 * Math.sin(lt * 5), lx = x1 - 62, ly = y0 + 22; glow(c, lx, ly, 20, '255,60,60', .55 * pu); c.fillStyle = `rgba(255,${50 + 30 * pu},${50 + 30 * pu},${.55 + .45 * pu})`; c.beginPath(); c.arc(lx, ly, 6, 0, 7); c.fill(); tx(c, 'LIVE', lx + 12, ly + 1, 15, '#ff8a80', 'left', 'Oswald');
    let s = Math.round(value).toLocaleString('en-US');
    if (spin > 0) { const fr = Math.floor(lt * 24); s = s.split('').map((ch, i) => /\d/.test(ch) && hash(fr * 13 + i * 7) < spin * .9 ? String(Math.floor(hash(fr * 31 + i) * 10)) : ch).join(''); }
    const px = fit(c, s, W - 50, 62, 'Anton'), dy = y0 + 64;
    if (spin > 0) for (const k of [-2, -1, 1, 2]) { c.globalAlpha = al * .2 * spin; tx(c, s, x0 + 26, dy + k * 9 * spin, px, '#ffd24a', 'left', 'Anton'); }
    c.globalAlpha = al; tx(c, s, x0 + 29, dy + 3, px, 'rgba(0,0,0,.5)', 'left', 'Anton'); c.globalAlpha = al * (1 - .3 * spin); tx(c, s, x0 + 26, dy, px, '#ffd24a', 'left', 'Anton'); c.globalAlpha = al;
    if (o.sub) tx(c, o.sub, x0 + 26, y0 + H - 17, fit(c, o.sub, W - 44, 18, 'Oswald'), '#9fd0ff', 'left', 'Oswald');
    c.restore();
  };

  // ======================= THE DOOR (world) =======================
  MB.door = (c, x, y, s, o = {}) => {
    const W = 200, H = 450, open = eio(cl(o.open || 0)), t = o.t ?? 0, ts = o.tagSwing ?? t, F = o.facing ?? 1;
    c.save(); c.translate(x, y); c.scale(s * F, s);
    // light spill on the floor + glow from the doorway
    if (open > 0) { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createLinearGradient(0, 0, 0, 120); g.addColorStop(0, `rgba(255,220,150,${.5 * open})`); g.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = g; poly(c, [[-W / 2, 0], [W / 2, 0], [W * .95, 120], [-W * .8, 120]]); c.fill(); c.restore();
      glow(c, 0, -H * .45, H * .9, '255,214,150', .32 * open); }
    shadow(c, 0, 0, W * .8, .3);
    // frame
    c.save(); drop(c, 16, 6, .4); c.fillStyle = '#4a4a54'; rr(c, -W / 2 - 18, -H - 18, W + 36, H + 18, 6); c.fill(); noDrop(c); c.restore();
    c.beginPath(); c.roundRect(-W / 2 - 18, -H - 18, W + 36, H + 18, 6); ink(c, 5);
    c.fillStyle = '#6a6a76'; c.fillRect(-W / 2 - 18, -H - 18, W + 36, 6);
    // doorway: warm daylight outside
    const dg = c.createLinearGradient(0, -H, 0, 0); dg.addColorStop(0, '#fff6d8'); dg.addColorStop(.62, '#ffe0a0'); dg.addColorStop(.63, '#c8d890'); dg.addColorStop(1, '#8ab868'); c.fillStyle = dg; c.fillRect(-W / 2, -H, W, H);
    glow(c, W * .1, -H * .7, 120, '255,255,230', .6);
    c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(-W / 2, -H, W, 10); c.fillRect(-W / 2, -H, 8, H);
    // leaf (hinged on the left, swings toward the viewer)
    const a = open * 1.32, ww = W * Math.cos(a), k = 34 * Math.sin(a), q = (u, v) => [-W / 2 + u * ww, -H * v + (v > .5 ? -1 : 1) * 0 - k * u * (2 * v - 1)];
    const quad = (u0, v0, u1, v1) => poly(c, [q(u0, v1), q(u1, v1), q(u1, v0), q(u0, v0)]);
    quad(0, 0, 1, 1); const lg = c.createLinearGradient(-W / 2, 0, -W / 2 + Math.max(10, ww), 0); lg.addColorStop(0, '#d8343a'); lg.addColorStop(.55, '#c42a30'); lg.addColorStop(1, '#8e1a20'); c.fillStyle = lg; c.fill();
    c.fillStyle = `rgba(0,0,0,${.35 * open})`; c.fill(); ink(c, 4.5);
    for (const [v0, v1] of [[.56, .92], [.08, .44]]) { quad(.14, v0, .86, v1); c.fillStyle = 'rgba(0,0,0,.14)'; c.fill(); c.strokeStyle = 'rgba(255,170,170,.35)'; c.lineWidth = 2.5; c.stroke(); }
    quad(.04, .9, .2, .97); c.fillStyle = 'rgba(255,255,255,.16)'; c.fill();
    // push bar
    quad(.1, .49, .9, .53); const bg = c.createLinearGradient(0, -H * .53, 0, -H * .49); bg.addColorStop(0, '#f2f2f6'); bg.addColorStop(1, '#8a8e98'); c.fillStyle = bg; c.fill(); ink(c, 2.6);
    for (const u of [.13, .87]) { const [hx, hy] = q(u, .51); c.fillStyle = '#6a6e78'; c.beginPath(); c.arc(hx, hy, 6, 0, 7); c.fill(); ink(c, 2); }
    // hinges
    for (const v of [.15, .85]) { const [hx, hy] = q(0, v); c.fillStyle = '#8a8e98'; c.fillRect(hx - 4, hy - 14, 10, 28); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(hx - 4, hy - 14, 10, 28); }
    // LEAVE sign
    if (o.sign !== false) { const sy = -H - 70, pu = .78 + .22 * Math.sin(t * 3.2); c.strokeStyle = '#3a3a42'; c.lineWidth = 4; c.beginPath(); c.moveTo(-50, sy + 28); c.lineTo(-50, -H - 18); c.moveTo(50, sy + 28); c.lineTo(50, -H - 18); c.stroke();
      glow(c, 0, sy, 190, '255,60,40', .38 * pu);
      c.save(); c.scale(F, 1); drop(c, 12, 5, .45); c.fillStyle = '#1c1416'; rr(c, -92, sy - 30, 184, 60, 8); c.fill(); noDrop(c); c.beginPath(); c.roundRect(-92, sy - 30, 184, 60, 8); ink(c, 4);
      c.fillStyle = `rgba(255,70,50,${.12 * pu})`; rr(c, -86, sy - 24, 172, 48, 5); c.fill();
      c.shadowColor = '#ff3a2a'; c.shadowBlur = 22 * pu; tx(c, 'LEAVE', 0, sy + 2, 44, `rgba(255,${80 + 60 * pu},${60 + 40 * pu},1)`, 'center', 'Anton'); noDrop(c);
      tx(c, 'LEAVE', 0, sy + 2, 44, `rgba(255,235,220,${.35 * pu})`, 'center', 'Anton');
      c.restore(); }
    // price tag on a string, hung from the push bar
    if (o.tag) { const [px0, py0] = q(.78, .51), ang = Math.sin(ts * 2.3) * .22 + Math.sin(ts * 5.1) * .04, L0 = 64;
      c.save(); c.translate(px0, py0); c.rotate(ang); c.scale(F, 1);
      c.strokeStyle = '#f4f0e6'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(3, L0 * .5, 0, L0); c.stroke();
      const px = fit(c, o.tag, 128, 34, 'Anton'); c.font = `${px}px Anton`; const tw = Math.max(110, c.measureText(o.tag).width + 40), th = 58;
      c.translate(0, L0 + th / 2); c.rotate(-.06);
      drop(c, 10, 5, .45); poly(c, [[-tw / 2 + 16, -th / 2], [tw / 2, -th / 2], [tw / 2, th / 2], [-tw / 2 + 16, th / 2], [-tw / 2, 0]]);
      const tg = c.createLinearGradient(0, -th / 2, 0, th / 2); tg.addColorStop(0, '#fbecc0'); tg.addColorStop(1, '#e8cf8a'); c.fillStyle = tg; c.fill(); noDrop(c); ink(c, 3);
      c.fillStyle = '#3a3a42'; c.beginPath(); c.arc(-tw / 2 + 14, 0, 5, 0, 7); c.fill();
      c.translate(0, 0); tx(c, o.tag, 8, 2, px, '#8a1a1a', 'center', 'Anton'); c.restore(); }
    c.restore();
  };

  // ======================= LIGHT PANELS (world) =======================
  MB.lightPanels = (c, x, y, w, n = 4, t = 0, o = {}) => {
    const step = w / n, pw = step * .74, ph = 18, lit = o.lit ?? 1, dl = o.drop ?? 320;
    for (let i = 0; i < n; i++) { const px = x - w / 2 + step * (i + .5), fr = Math.floor(t * 18) + i * 97, f = lit * (hash(fr) > .93 ? .55 : .92 + .08 * Math.sin(t * 40 + i * 2.1));
      c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createLinearGradient(0, y, 0, y + dl); g.addColorStop(0, `rgba(235,245,255,${.22 * f})`); g.addColorStop(1, 'rgba(235,245,255,0)'); c.fillStyle = g; poly(c, [[px - pw / 2, y + ph], [px + pw / 2, y + ph], [px + pw * .95, y + dl], [px - pw * .95, y + dl]]); c.fill(); c.restore();
      c.fillStyle = '#8a8e98'; rr(c, px - pw / 2 - 6, y - 4, pw + 12, ph + 8, 4); c.fill(); ink(c, 2.5);
      const pg = c.createLinearGradient(0, y, 0, y + ph); pg.addColorStop(0, `rgba(255,255,255,${.6 + .4 * f})`); pg.addColorStop(1, `rgba(214,232,255,${.5 + .5 * f})`); c.fillStyle = pg; c.fillRect(px - pw / 2, y, pw, ph);
      c.strokeStyle = 'rgba(150,170,200,.5)'; c.lineWidth = 1.5; for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(px - pw / 2 + pw * k / 4, y); c.lineTo(px - pw / 2 + pw * k / 4, y + ph); c.stroke(); }
      glow(c, px, y + ph * .5, pw * .9, '225,238,255', .5 * f); }
  };

  // ======================= GLASS ROOM (world) =======================
  MB.glassRoom = (c, x, y, w, h, o = {}) => {
    const d = Math.min(w, h) * .14, lit = cl(o.lit ?? 1), t = o.t ?? 0, fl = 1 - (o.flicker || 0) * (hash(Math.floor(t * 14)) > .8 ? .45 : .06 * Math.sin(t * 50)), L1 = lit * fl;
    const xl = x - w / 2, xr = x + w / 2, yt = y - h, bx0 = xl + d, bx1 = xr - d, by0 = yt + d * .7, byB = y - d * .5;
    const warm = o.tint === 'warm';
    c.save(); shadow(c, x, y + 6, w * .62, .35);
    // back wall (padded)
    const bw = c.createLinearGradient(0, by0, 0, byB); bw.addColorStop(0, warm ? '#fbf4e8' : '#f6f9fd'); bw.addColorStop(1, warm ? '#e6dccb' : '#d6dde8'); c.fillStyle = bw; c.fillRect(bx0, by0, bx1 - bx0, byB - by0);
    c.strokeStyle = 'rgba(120,135,160,.22)'; c.lineWidth = 2; const pw = (bx1 - bx0) / Math.max(3, Math.round((bx1 - bx0) / 90));
    for (let xx = bx0 + pw; xx < bx1 - 2; xx += pw) { c.beginPath(); c.moveTo(xx, by0); c.lineTo(xx, byB); c.stroke(); }
    for (let yy = by0 + 90; yy < byB - 20; yy += 90) { c.beginPath(); c.moveTo(bx0, yy); c.lineTo(bx1, yy); c.stroke(); }
    c.fillStyle = 'rgba(120,135,160,.3)'; for (let xx = bx0 + pw; xx < bx1 - 2; xx += pw) for (let yy = by0 + 90; yy < byB - 20; yy += 90) { c.beginPath(); c.arc(xx, yy, 3, 0, 7); c.fill(); }
    // side walls, ceiling, floor
    const sw = (pts, c0, c1, gx0, gx1) => { poly(c, pts); const g = c.createLinearGradient(gx0, 0, gx1, 0); g.addColorStop(0, c0); g.addColorStop(1, c1); c.fillStyle = g; c.fill(); };
    sw([[xl, yt], [bx0, by0], [bx0, byB], [xl, y]], '#c4ccd8', '#e8edf4', xl, bx0); sw([[xr, yt], [bx1, by0], [bx1, byB], [xr, y]], '#c4ccd8', '#e8edf4', xr, bx1);
    poly(c, [[xl, yt], [xr, yt], [bx1, by0], [bx0, by0]]); { const cg = c.createLinearGradient(0, yt, 0, by0); cg.addColorStop(0, '#9aa4b2'); cg.addColorStop(1, '#c4ccd8'); c.fillStyle = cg; c.fill(); }
    poly(c, [[xl, y], [xr, y], [bx1, byB], [bx0, byB]]); const fg = c.createLinearGradient(0, byB, 0, y); fg.addColorStop(0, '#c8ced8'); fg.addColorStop(1, '#e6eaf0'); c.fillStyle = fg; c.fill();
    c.strokeStyle = 'rgba(90,100,120,.35)'; c.lineWidth = 2; for (const [ax, ay, bx, by] of [[xl, yt, bx0, by0], [xr, yt, bx1, by0], [xl, y, bx0, byB], [xr, y, bx1, byB]]) { c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke(); }
    c.strokeRect(bx0, by0, bx1 - bx0, byB - by0);
    // ceiling light panels + harsh inner glow
    MB.lightPanels(c, x, yt + d * .25, w * .66, o.n ?? 4, t, { lit: L1, drop: h * .75 });
    glow(c, x, y - h * .45, w * .55, warm ? '255,240,215' : '235,244,255', .3 * L1);
    if (lit < 1) { c.fillStyle = `rgba(8,12,22,${(1 - lit) * .72})`; c.fillRect(xl, yt, w, h); }
    else if (fl < .9) { c.fillStyle = `rgba(8,12,22,${(1 - fl) * .5})`; c.fillRect(xl, yt, w, h); }
    c.restore();
  };
  MB.glassFront = (c, x, y, w, h, o = {}) => {
    const t = o.t ?? 0, al = o.alpha ?? 1, xl = x - w / 2, yt = y - h; c.save(); c.globalAlpha *= al;
    c.fillStyle = 'rgba(200,228,255,.07)'; c.fillRect(xl, yt, w, h);
    c.save(); c.beginPath(); c.rect(xl, yt, w, h); c.clip(); c.globalCompositeOperation = 'lighter';
    const sx = ((t * 40) % (w + h)) - h * .5;
    for (const [off, bw, a] of [[w * .12, w * .08, .1], [w * .26, w * .025, .14], [w * .62, w * .05, .07], [w * .7, w * .014, .12]]) { const x0 = xl + off + sx * .15; c.fillStyle = `rgba(255,255,255,${a})`; poly(c, [[x0, yt], [x0 + bw, yt], [x0 + bw - h * .45, y], [x0 - h * .45, y]]); c.fill(); }
    c.restore();
    // aluminium frame: posts, top beam, sill
    const post = (px, py, pw2, ph2) => { const g = c.createLinearGradient(px, 0, px + pw2, 0); g.addColorStop(0, '#9aa2ae'); g.addColorStop(.4, '#eef2f6'); g.addColorStop(1, '#7a828e'); c.fillStyle = g; c.fillRect(px, py, pw2, ph2); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(px, py, pw2, ph2); };
    post(xl - 8, yt - 8, 16, h + 8); post(x + w / 2 - 8, yt - 8, 16, h + 8);
    const tg = c.createLinearGradient(0, yt - 12, 0, yt + 6); tg.addColorStop(0, '#eef2f6'); tg.addColorStop(1, '#8a929e'); c.fillStyle = tg; c.fillRect(xl - 8, yt - 12, w + 16, 16); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(xl - 8, yt - 12, w + 16, 16);
    c.fillStyle = '#7a828e'; c.fillRect(xl - 8, y - 6, w + 16, 8); c.strokeRect(xl - 8, y - 6, w + 16, 8);
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(xl + 14, yt + 10); c.lineTo(xl + 14, y - 14); c.stroke();
    c.restore();
  };

  // ======================= TRIPOD CAMERA (world) =======================
  MB.tripodCam = (c, x, y, s, rec = false, facing = 1) => {
    c.save(); c.translate(x, y); shadow(c, 0, 0, 90 * s, .3); c.scale(s * facing, s);
    const leg = (x0, y0, x1, y1, col) => { c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 11; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.strokeStyle = col; c.lineWidth = 6; c.stroke(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x0 - 1, y0); c.lineTo(x1 - 1, y1); c.stroke(); };
    leg(4, -240, 18, 0, '#3a3a44'); leg(0, -240, -72, 0, '#4e4e5a'); leg(0, -240, 66, 0, '#4e4e5a');
    c.fillStyle = '#2a2a32'; rr(c, -9, -272, 18, 40, 3); c.fill(); ink(c, 2.4); c.fillStyle = '#3a3a44'; rr(c, -30, -280, 60, 12, 4); c.fill(); ink(c, 2.4);
    // body
    drop(c, 12, 5, .4); const bg = c.createLinearGradient(0, -348, 0, -280); bg.addColorStop(0, '#3a3a46'); bg.addColorStop(1, '#1e1e26'); c.fillStyle = bg; rr(c, -58, -350, 112, 70, 10); c.fill(); noDrop(c); c.beginPath(); c.roundRect(-58, -350, 112, 70, 10); ink(c, 3);
    c.fillStyle = '#2a2a32'; rr(c, -34, -368, 52, 18, 5); c.fill(); ink(c, 2.4); // top handle
    c.fillStyle = '#1a1a20'; rr(c, -76, -340, 20, 30, 4); c.fill(); ink(c, 2.4); // viewfinder
    // lens
    const lg = c.createLinearGradient(0, -342, 0, -288); lg.addColorStop(0, '#4a4a56'); lg.addColorStop(1, '#16161c'); c.fillStyle = lg; rr(c, 52, -340, 38, 50, 6); c.fill(); ink(c, 2.6);
    c.fillStyle = '#20202a'; c.beginPath(); c.ellipse(92, -315, 10, 27, 0, 0, 7); c.fill(); ink(c, 2.6);
    const gg = c.createRadialGradient(90, -322, 2, 92, -315, 22); gg.addColorStop(0, '#9ad0ff'); gg.addColorStop(.5, '#2a4a7a'); gg.addColorStop(1, '#101828'); c.fillStyle = gg; c.beginPath(); c.ellipse(93, -315, 6, 20, 0, 0, 7); c.fill();
    // sticker
    c.fillStyle = '#f4f0e2'; rr(c, -48, -306, 84, 20, 4); c.fill(); ink(c, 1.8); c.save(); c.scale(facing, 1); tx(c, 'TIME-LAPSE', facing * -6, -296, fit(c, 'TIME-LAPSE', 76, 15, 'Oswald'), INK, 'center', 'Oswald'); c.restore();
    // REC
    const on = rec === true || (typeof rec === 'number' && (rec % 1) < .58);
    c.fillStyle = on ? '#ff2a2a' : '#5a1a1a'; c.beginPath(); c.arc(-40, -334, 7, 0, 7); c.fill(); ink(c, 1.6);
    if (on) { glow(c, -40, -334, 30, '255,50,50', .7); c.save(); c.scale(facing, 1); tx(c, 'REC', facing * -24, -334, 15, '#ff6a6a', facing > 0 ? 'left' : 'right', 'Oswald'); c.restore(); }
    c.restore();
  };

  // ======================= BED (world) =======================
  MB.bed = (c, x, y, s) => {
    c.save(); c.translate(x, y); shadow(c, 0, 0, 260 * s, .35); c.scale(s, s);
    const metal = (x0, y0, w, h) => { const g = c.createLinearGradient(x0, 0, x0 + w, 0); g.addColorStop(0, '#6a707c'); g.addColorStop(.45, '#b4bac4'); g.addColorStop(1, '#5a606a'); c.fillStyle = g; rr(c, x0, y0, w, h, 4); c.fill(); ink(c, 2.6); };
    // headboard (left) and footboard (right)
    metal(-228, -158, 18, 158); metal(-228, -158, 60, 14); metal(-178, -158, 10, 120); for (let k = 0; k < 2; k++) metal(-208 + k * 14, -144, 6, 100);
    metal(206, -100, 16, 100);
    // rail + legs
    metal(-212, -34, 424, 14); metal(-206, -22, 10, 22); metal(196, -22, 10, 22);
    // mattress
    const mg = c.createLinearGradient(0, -62, 0, -30); mg.addColorStop(0, '#f6f7f8'); mg.addColorStop(1, '#cfd4da'); c.fillStyle = mg; rr(c, -208, -62, 414, 30, 10); c.fill(); ink(c, 3);
    c.strokeStyle = 'rgba(120,130,145,.5)'; c.lineWidth = 1.6; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(-200, -40); c.lineTo(198, -40); c.stroke(); c.setLineDash([]);
    // pillow
    c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(-158, -70, 46, 15, -.06, 0, 7); c.fill(); ink(c, 2.6); c.strokeStyle = 'rgba(140,150,165,.5)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-176, -72); c.quadraticCurveTo(-158, -66, -140, -73); c.stroke();
    // crumpled sheet
    c.beginPath(); c.moveTo(-104, -64); c.quadraticCurveTo(-80, -74, -56, -63); c.quadraticCurveTo(-20, -70, 16, -62); c.quadraticCurveTo(56, -76, 94, -63); c.quadraticCurveTo(140, -70, 188, -62); c.quadraticCurveTo(204, -60, 206, -46);
    c.lineTo(208, -20); c.quadraticCurveTo(170, -12, 140, -22); c.quadraticCurveTo(100, -10, 60, -20); c.quadraticCurveTo(10, -14, -30, -24); c.quadraticCurveTo(-70, -16, -98, -26); c.quadraticCurveTo(-112, -44, -104, -64); c.closePath();
    const sg = c.createLinearGradient(0, -74, 0, -12); sg.addColorStop(0, '#dfe7f2'); sg.addColorStop(1, '#a8b8cc'); c.fillStyle = sg; c.fill(); ink(c, 2.8);
    c.strokeStyle = 'rgba(80,100,130,.45)'; c.lineWidth = 2; for (const [a0, b0, a1, b1] of [[-70, -58, -40, -30], [10, -56, 30, -24], [80, -58, 70, -26], [150, -56, 170, -26], [-20, -60, -60, -40]]) { c.beginPath(); c.moveTo(a0, b0); c.quadraticCurveTo((a0 + a1) / 2 + 8, (b0 + b1) / 2, a1, b1); c.stroke(); }
    c.restore();
  };

  // ======================= CASH (world) =======================
  const bundle = (c, x, y, a = 1) => { c.save(); c.globalAlpha *= a; c.translate(x, y);
    const g = c.createLinearGradient(0, -12, 0, 0); g.addColorStop(0, '#8ac88a'); g.addColorStop(1, '#3e7a44'); c.fillStyle = g; rr(c, -20, -12, 40, 12, 2); c.fill(); c.strokeStyle = '#163a1c'; c.lineWidth = 1.6; c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-18, -4); c.lineTo(18, -4); c.moveTo(-18, -7.5); c.lineTo(18, -7.5); c.stroke();
    c.fillStyle = '#f2e6c0'; c.fillRect(-5, -12.5, 10, 13); c.strokeStyle = '#8a7a4a'; c.lineWidth = 1; c.strokeRect(-5, -12.5, 10, 13); c.restore(); };
  MB.cash = (c, x, y, s, n = 1) => {
    if (n <= 0) return; const full = Math.floor(n), fr = n - full, tot = Math.ceil(n), cols = Math.ceil(tot / 8);
    c.save(); c.translate(x, y); shadow(c, 0, 0, (cols * 24 + 30) * s, .32); c.scale(s, s);
    for (let i = 0; i < tot; i++) { const col = Math.floor(i / 8), row = i % 8, bx = (col - (cols - 1) / 2) * 44 + ((row * 7 + col * 3) % 5 - 2), by = -row * 12.5;
      if (i < full) bundle(c, bx, by); else { const u = eo(fr); bundle(c, bx, by - (1 - u) * 90, Math.min(1, fr * 3)); } }
    c.restore();
  };
  MB.cashBlow = (c, x, y, s, u = 0) => {
    if (u <= 0) return; c.save(); c.translate(x, y); c.scale(s, Math.abs(s));
    for (let i = 0; i < 26; i++) { const d0 = (i / 26) * .45, p = cl((u - d0) / .55); if (p <= 0) continue; const r1 = hash(i * 3.1), r2 = hash(i * 7.7), r3 = hash(i * 1.3);
      const px = p * (420 + r1 * 700) + Math.sin(p * 9 + i) * 30, py = -p * (160 + r2 * 360) + Math.sin(p * 6 + i * 2) * 26 - 20, a = 1 - seg(p, .7, 1);
      c.save(); c.translate(px, py); c.rotate(p * (4 + r3 * 8) * (i % 2 ? 1 : -1)); c.scale(Math.cos(p * 14 + i), 1); c.globalAlpha *= a;
      const g = c.createLinearGradient(0, -10, 0, 10); g.addColorStop(0, '#9ad09a'); g.addColorStop(1, '#4e8a54'); c.fillStyle = g; rr(c, -22, -10, 44, 20, 2); c.fill(); c.strokeStyle = '#163a1c'; c.lineWidth = 1.6; c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 1; c.strokeRect(-18, -7, 36, 14); c.fillStyle = 'rgba(30,70,36,.5)'; c.beginPath(); c.ellipse(0, 0, 6, 5, 0, 0, 7); c.fill(); c.restore(); }
    c.restore();
  };

  // ======================= VIDEO TILES =======================
  MB.tiles = (c, x, y, w, h, n, ticked = 0, red = 0, o = {}) => {
    const t = o.t ?? 0; let cols = Math.max(1, Math.ceil(Math.sqrt(n * (w / h) / (16 / 9)))), rows = Math.ceil(n / cols);
    while (rows * (w / cols) * 9 / 16 > h && cols < n) { cols++; rows = Math.ceil(n / cols); }
    const cw = w / cols, chh = Math.min(h / rows, cw * 9 / 16), tw = cw * .88, th = chh * .84;
    c.save();
    for (let i = 0; i < n; i++) { const cx = x + (i % cols + .5) * cw, cy = y + (Math.floor(i / cols) + .5) * chh, isR = i < red, tu = i < Math.floor(ticked) ? 1 : i < ticked ? eback(ticked - Math.floor(ticked)) : 0;
      if (isR) glow(c, cx, cy, tw * .9, '255,50,40', .45 + .1 * Math.sin(t * 4 + i));
      const hue = (i * 47) % 360; const g = c.createLinearGradient(cx - tw / 2, cy - th / 2, cx + tw / 2, cy + th / 2); g.addColorStop(0, `hsl(${hue},45%,${isR ? 42 : 34}%)`); g.addColorStop(1, `hsl(${(hue + 40) % 360},40%,${isR ? 26 : 18}%)`);
      c.fillStyle = g; rr(c, cx - tw / 2, cy - th / 2, tw, th, Math.min(6, tw * .08)); c.fill(); c.strokeStyle = isR ? '#ff5a4a' : INK; c.lineWidth = isR ? Math.max(1.5, tw * .04) : Math.max(1, tw * .025); c.stroke();
      if (isR) { c.fillStyle = 'rgba(255,40,30,.28)'; c.fill(); }
      c.fillStyle = 'rgba(255,255,255,.7)'; const ps = th * .18; c.beginPath(); c.moveTo(cx - ps * .7, cy - ps); c.lineTo(cx + ps, cy); c.lineTo(cx - ps * .7, cy + ps); c.closePath(); c.fill();
      if (tu > 0) { c.save(); c.translate(cx + tw * .26, cy + th * .16); c.scale(tu, tu); const r = th * .3; c.fillStyle = GREEN; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = Math.max(1, r * .14); c.stroke();
        c.strokeStyle = '#fff'; c.lineWidth = Math.max(1.4, r * .26); c.lineCap = 'round'; c.beginPath(); c.moveTo(-r * .45, 0); c.lineTo(-r * .1, r * .38); c.lineTo(r * .5, -r * .38); c.stroke(); c.restore(); } }
    c.restore();
  };

  // ======================= BAR CHART =======================
  const person = (c, x, y, h, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y - h * .78, h * .2, 0, 7); c.fill(); rr(c, x - h * .22, y - h * .56, h * .44, h * .56, h * .16); c.fill(); };
  MB.bars = (c, x, y, s, rows = [], lt = 0) => {
    const W = 900, RH = 110, H = rows.length * RH + 40; c.save(); c.translate(x, y); c.scale(s, s);
    drop(c, 24, 10, .5); const bg = c.createLinearGradient(0, -H / 2, 0, H / 2); bg.addColorStop(0, '#1e2230'); bg.addColorStop(1, '#10121a'); c.fillStyle = bg; rr(c, -W / 2, -H / 2, W, H, 16); c.fill(); noDrop(c); c.beginPath(); c.roundRect(-W / 2, -H / 2, W, H, 16); ink(c, 4);
    rows.forEach((r, i) => { const yy = -H / 2 + 20 + i * RH, u = eo(seg(lt, r.t ?? 0, (r.t ?? 0) + 1.2)), col = r.col || GOLD, tx0 = -W / 2 + 250, tw = W - 250 - 150, fw = tw * cl((r.value ?? 0) / (r.max || 1)) * u;
      const lp = fit(c, r.label || '', 220, 34, 'Anton'); tx(c, r.label || '', -W / 2 + 28, yy + RH / 2, lp, '#e8e8ee', 'left', 'Anton');
      c.fillStyle = '#2a2e3a'; rr(c, tx0, yy + 18, tw, RH - 36, 10); c.fill();
      if (fw > 2) { c.save(); rr(c, tx0, yy + 18, fw, RH - 36, 10); c.clip(); const g = c.createLinearGradient(0, yy + 18, 0, yy + RH - 18); g.addColorStop(0, sh(col, .15)); g.addColorStop(1, sh(col, -.3)); c.fillStyle = g; c.fillRect(tx0, yy + 18, fw, RH - 36);
        for (let px = tx0 + 18; px < tx0 + fw - 6; px += 30) person(c, px, yy + RH - 24, 46, 'rgba(255,255,255,.82)'); c.restore(); glow(c, tx0 + fw, yy + RH / 2, 50, '255,230,160', .3 * (1 - u)); }
      const v = (r.value ?? 0) * u, vs = r.text && u >= 1 ? r.text : ((r.value ?? 0) % 1 ? v.toFixed(1) : Math.round(v).toLocaleString('en-US')) + (r.suf || '');
      tx(c, vs, W / 2 - 24, yy + RH / 2, fit(c, vs, 130, 46, 'Anton'), col, 'right', 'Anton'); });
    c.restore();
  };

  // ======================= GLOBE =======================
  const LAND = [[40, -100, .55], [10, -60, .35], [-15, -58, .4], [50, 15, .4], [5, 20, .5], [-20, 25, .35], [45, 90, .6], [25, 80, .3], [-25, 135, .35], [60, 60, .4], [65, -40, .25], [35, 140, .18]];
  const FLAGS = [[45, -95, '#e8473c'], [0, 25, '#f2c14a'], [50, 70, '#3a7ad0'], [-20, -55, '#9ccf34'], [-25, 135, '#8c4fd2'], [30, 10, '#ee5a3a'], [60, -30, '#2aa0b0'], [15, 100, '#e86aa8']];
  MB.globe = (c, x, y, r, t = 0) => {
    const rot = t * .6, D = Math.PI / 180, P = (la, lo) => { const L0 = la * D, l = lo * D + rot; return { x: x + r * Math.cos(L0) * Math.sin(l), y: y - r * Math.sin(L0) * .98, z: Math.cos(L0) * Math.cos(l), fx: Math.abs(Math.cos(l)) }; };
    c.save(); glow(c, x, y, r * 1.5, '90,170,255', .35);
    drop(c, 26, 12, .45); const og = c.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); og.addColorStop(0, '#6ac0ff'); og.addColorStop(.6, '#2a74c8'); og.addColorStop(1, '#123a78'); c.fillStyle = og; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); noDrop(c);
    c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip();
    c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = Math.max(1, r * .01); for (let la = -60; la <= 60; la += 30) { c.beginPath(); c.ellipse(x, y - r * Math.sin(la * D), r * Math.cos(la * D), r * .06 * Math.cos(la * D), 0, 0, 7); c.stroke(); }
    for (const [la, lo, sz] of LAND) { const p = P(la, lo); if (p.z <= -.05) continue; const rr2 = r * sz * .45; c.fillStyle = `rgba(${86 + 40 * p.z},${170 + 30 * p.z},${92},1)`; c.beginPath(); c.ellipse(p.x, p.y, rr2 * Math.max(.12, p.fx), rr2 * .8, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(20,60,30,.6)'; c.lineWidth = Math.max(1, r * .012); c.stroke();
      c.beginPath(); c.ellipse(p.x + rr2 * .5 * p.fx, p.y + rr2 * .5, rr2 * .55 * Math.max(.12, p.fx), rr2 * .45, 0, 0, 7); c.fill(); c.stroke(); }
    const sg = c.createRadialGradient(x + r * .4, y + r * .3, r * .2, x, y, r * 1.05); sg.addColorStop(0, 'rgba(0,0,30,0)'); sg.addColorStop(1, 'rgba(0,0,30,.45)'); c.fillStyle = sg; c.fillRect(x - r, y - r, r * 2, r * 2);
    c.restore();
    c.beginPath(); c.arc(x, y, r, 0, 7); ink(c, Math.max(2, r * .025)); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(x - r * .38, y - r * .45, r * .22, r * .12, -.6, 0, 7); c.fill();
    // flags on pins (front side only), plain single colours
    for (const [la, lo, col] of FLAGS) { const p = P(la, lo); if (p.z <= .05) continue; const ph = r * .32 * (.6 + .4 * p.z), fw = r * .2 * Math.max(.3, p.fx), wv = Math.sin(t * 6 + la) * r * .015;
      c.strokeStyle = INK; c.lineWidth = Math.max(1.5, r * .015); c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x, p.y - ph); c.stroke();
      c.fillStyle = col; c.beginPath(); c.moveTo(p.x, p.y - ph); c.quadraticCurveTo(p.x + fw * .5, p.y - ph - wv, p.x + fw, p.y - ph + wv * .5); c.lineTo(p.x + fw, p.y - ph + r * .12); c.quadraticCurveTo(p.x + fw * .5, p.y - ph + r * .12 - wv, p.x, p.y - ph + r * .12); c.closePath(); c.fill(); c.lineWidth = Math.max(1, r * .01); c.stroke();
      c.fillStyle = '#f4f4f4'; c.beginPath(); c.arc(p.x, p.y, Math.max(2, r * .02), 0, 7); c.fill(); }
    c.restore();
  };

  // ======================= PLAY BUTTON =======================
  MB.playBtn = (c, x, y, r, pulse = 0) => {
    const pk = pulse ? 1 + .05 * Math.sin(pulse * 6) : 1; c.save();
    if (pulse) for (let k = 0; k < 2; k++) { const ph = (pulse * .8 + k * .5) % 1; c.strokeStyle = `rgba(255,90,80,${.6 * (1 - ph)})`; c.lineWidth = r * .08; c.beginPath(); c.arc(x, y, r * (1 + ph * .7), 0, 7); c.stroke(); }
    glow(c, x, y, r * 1.8, '255,70,60', .35 + (pulse ? .15 * Math.sin(pulse * 6) : 0));
    c.translate(x, y); c.scale(pk, pk);
    drop(c, 24, 10, .5); const g = c.createRadialGradient(-r * .3, -r * .35, r * .1, 0, 0, r); g.addColorStop(0, '#ff6a5a'); g.addColorStop(.7, '#d8262e'); g.addColorStop(1, '#8e121a'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); noDrop(c);
    c.beginPath(); c.arc(0, 0, r, 0, 7); ink(c, Math.max(3, r * .05));
    c.fillStyle = 'rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(-r * .3, -r * .5, r * .45, r * .2, -.4, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-r * .28, -r * .42); c.lineTo(r * .48, 0); c.lineTo(-r * .28, r * .42); c.closePath(); c.fill(); ink(c, Math.max(2, r * .035));
    c.restore();
  };

  // ======================= FLAMES (world) =======================
  MB.flames = (c, x, y, w, t = 0, hh) => {
    const n = Math.max(3, Math.round(w / 70)), step = w / n, H0 = hh ?? step * 2.4;
    c.save();
    glow(c, x, y - H0 * .5, w * .7, '255,140,40', .45 + .08 * Math.sin(t * 9));
    // trough
    const tg = c.createLinearGradient(0, y - 22, 0, y); tg.addColorStop(0, '#b8bec8'); tg.addColorStop(1, '#5a606a'); c.fillStyle = tg; rr(c, x - w / 2 - 14, y - 22, w + 28, 22, 5); c.fill(); ink(c, 3);
    const tongue = (fx, by, fw, fh, sway, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(fx - fw, by); c.bezierCurveTo(fx - fw * 1.1, by - fh * .45, fx - fw * .2 + sway * .5, by - fh * .7, fx + sway, by - fh); c.bezierCurveTo(fx + fw * .3 + sway * .5, by - fh * .65, fx + fw * 1.1, by - fh * .4, fx + fw, by); c.closePath(); c.fill(); };
    for (let i = 0; i < n; i++) { const fx = x - w / 2 + step * (i + .5), fh = H0 * (.82 + .14 * Math.sin(t * 7 + i * 1.7) + .07 * Math.sin(t * 13.3 + i * 2.9)), sway = Math.sin(t * 5 + i) * step * .25, fw = step * .55, by = y - 20;
      tongue(fx, by, fw, fh, sway, '#d8361a'); tongue(fx, by, fw * .72, fh * .78, sway * .9, '#ff7a1e'); tongue(fx, by, fw * .48, fh * .55, sway * .7, '#ffc840'); tongue(fx, by, fw * .25, fh * .3, sway * .5, '#fff4c0');
      c.strokeStyle = 'rgba(120,20,10,.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(fx - fw, by); c.bezierCurveTo(fx - fw * 1.1, by - fh * .45, fx - fw * .2 + sway * .5, by - fh * .7, fx + sway, by - fh); c.stroke(); }
    c.save(); c.globalCompositeOperation = 'lighter'; for (let k = 0; k < 18; k++) { const p = (t * .6 + hash(k) ) % 1, ex = x - w / 2 + hash(k * 2.3) * w + Math.sin(t * 3 + k) * 20, ey = y - 20 - p * H0 * 1.6; c.fillStyle = `rgba(255,${150 + 80 * hash(k)},60,${.8 * (1 - p)})`; c.beginPath(); c.arc(ex, ey, 2 + 2 * (1 - p), 0, 7); c.fill(); } c.restore();
    c.restore();
  };

  // ======================= CARDS =======================
  MB.card = (c, x, y, w, text, t = 1, o = {}) => {
    const u = eo(cl(t)); if (u <= 0) return; const px = o.px ?? 48, col = o.col || GOLD;
    c.save(); c.translate(x, y); c.rotate(o.rot ?? -.015); c.scale(1, .2 + .8 * u); c.globalAlpha *= Math.min(1, u * 1.6);
    c.font = `${px}px Anton`; const ls = wrap(c, String(text), w - 56), sub = o.sub, h = ls.length * px * 1.12 + 40 + (sub ? 44 : 0);
    drop(c, 20, 10, .5); c.fillStyle = sh(col, -.35); rr(c, -w / 2, -h / 2 + 8, w, h, 14); c.fill(); noDrop(c);
    const g = c.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, sh(col, .12)); g.addColorStop(1, sh(col, -.08)); c.fillStyle = g; rr(c, -w / 2, -h / 2, w, h, 14); c.fill();
    c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 14); ink(c, 5); c.fillStyle = 'rgba(255,255,255,.18)'; rr(c, -w / 2 + 8, -h / 2 + 6, w - 16, 10, 5); c.fill();
    const icol = o.ink || INK; ls.forEach((l, i) => tx(c, l, 0, -h / 2 + 22 + px * .6 + i * px * 1.12, fit(c, l, w - 40, px, 'Anton'), icol, 'center', 'Anton'));
    if (sub) tx(c, sub, 0, h / 2 - 30, fit(c, sub, w - 50, 26, 'Oswald'), o.ink ? o.ink : 'rgba(26,20,16,.75)', 'center', 'Oswald');
    c.restore();
  };
  MB.dateTag = (c, x, y, text, t = 1) => {
    const a = eback(cl(t)); if (a <= 0) return; const px = 40; c.save(); c.translate(x, y); c.scale(a, a); c.rotate(-.03);
    c.font = `${px}px Anton`; const w = c.measureText(text).width + 40; drop(c, 10, 5, .4); c.fillStyle = '#f4ead2'; rr(c, -w / 2, -px * .75, w, px * 1.5, 6); c.fill(); noDrop(c);
    c.beginPath(); c.roundRect(-w / 2, -px * .75, w, px * 1.5, 6); ink(c, 4); c.fillStyle = '#c8262e'; c.fillRect(-w / 2 + 4, -px * .75 + 4, 8, px * 1.5 - 8);
    tx(c, text, 6, 1, px, '#8a2a1a', 'center', 'Anton'); c.restore();
  };
  return MB;
})();
