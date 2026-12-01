// Undersea Cable (UC) kit: cast + props for "What Happens If You Cut an Undersea Internet Cable?". Loaded after jd_kit.js. window.UC.
// All people are stylised Gumball-rig stand-ins: NO likeness of real people, no real logos (ships, cable owners = plain text only). British spelling.
// CAST (each returns { look }; spread into a figure: { x, y, s, ...UC.FROGMAN(), pose, mood, t }):
//   UC.FROGMAN(v)     the viewer's saboteur: black wetsuit (teal seams), yellow air tank on the back, mask pushed up on the forehead,
//                     red ninja headband with flapping tails. v 'land' (default, black boots) | 'dive' (adds black flippers; best standing/swimming, not walking)
//   UC.CAPTAIN()      cable-ship captain: weathered, grey beard, orange overalls, navy cap
//   UC.CREW(k)        deck crew: hi-vis orange overalls with reflective bands, hard hat (k cycles skin, hat colour, woman on k%3==1)
//   UC.TECH(k)        splicing technician: white coat, hairnet, glasses (k%2 1 = woman)
//   UC.CLERK()        Victorian telegraph clerk: waistcoat, white shirt, moustache, centre parting
//   UC.LABOURER(k)    1870 cable hauler: flat cap, rolled sleeves (bare forearms), braces (k varies skin/shirt/cap)
//   UC.OPERATOR(k)    control-room engineer: fleece with zip, headset (k%2 1 = woman)
//   UC.LOCAL(k)       islander / Shetlander / Tongan etc. (k%6 varies skin, hair, knitwear, rain jacket, beanie)
//   UC.PROFESSOR()    1940s mathematician: tweed jacket, tie, neat side-parted hair (generic, no likeness)
//   UC.SAILOR()       navy signal-lamp sailor: white round cap, blue square collar
//   UC.CAPTAIN2()     merchant ship captain for the court scene: peaked cap, dark uniform jacket (stylised)
//   UC.JUDGE()        judge: black robe, white wig with side lappets, glasses
//   Extra look flags (look.uc): hardhat (col), overalls (col), hivis, maskUp, headband (col), tank (col), flippers, hairnet, moustache (col),
//     waistcoat (col), braces (col), flatcap (col), fleece, sailor, wig, robe, coat (lab coat lapels).
// PROPS (s = scale; anchors as noted; t = time in seconds):
//   UC.cable(c, x0, y0, x1, y1, t, opts)   seabed cable, thick dark hose with sag/wiggle. opts { w 22, sag 30, flow 0 (beads speed, 0 = none), icons, n 10 beads,
//                                           cut 0..1 (splits at the middle with light spraying from both ends), col }
//   UC.cutaway(c, x, y, r, peel, t, opts)  cross-section, CENTRE. layers PLASTIC/STEEL/INSULATION/COPPER/STEEL WIRE/GLASS. peel 0..6 slides layers out
//                                           outer-first; opts { labels } leader lines to the right (labels need ~r*1.1 + 230 px clear on the right)
//   UC.cutters(c, x, y, s, open, rot)      giant red bolt-cutters, CENTRE = pivot, jaws point right (rot rotates). ~620 px long at s 1. open 0..1
//   UC.snipHUD(c, n, t, opts)              screen-space HUD top-right (x 1560-1880, y 36-200). n snips (fractional rolls). opts { clock: { label 'TONGA', text '5 WEEKS', on 0..1 }, a }
//   UC.fibre(c, x0, x1, y, h, t, opts)     side-view optical fibre CENTRED on y, height h. light pulse zigzags (total internal reflection).
//                                           opts { colours n parallel coloured beams, hollow (air core), speed .35 }
//   UC.amp(c, x, y, s, glow)               repeater bulge, CENTRE (~300x90 at s 1), sits on a horizontal cable. glow 0..1
//   UC.ship(c, x, y, s, t, kind, opts)     side view, x,y = waterline centre, bobs with t. kind 'cable' (red, bow sheave, A-frame, ~560 px at s 1),
//                                           'tanker' (~820 px; opts.anchor 0..1 drops chain + anchor to opts.seabedY, dragging behind), 'trawler' (~300 px, net),
//                                           'cargo' (~520 px, containers). Real scale: a cable ship is ~100 m long; only put people ON deck at ship scale.
//   UC.rov(c, x, y, s, t, claw)            yellow ROV, CENTRE (~260x170), headlights, bubbling thrusters, claw 0..1
//   UC.grapnel(c, x, y, s, t)              grapnel hook, x,y = hook crown; line runs up off the top of the screen, slight swing
//   UC.satellite(c, x, y, s, t)            satellite, CENTRE (~420 wide)
//   UC.laser(c, x, y, s, on)               laser emitter box + shutter/modulator, CENTRE of box, beam goes right ~700 px; on 0..1 beam power
//   UC.wave(c, x0, x1, y, amp, t, opts)    light-wave ribbon. opts { phase (0..1 shift), rot (0..1 polarisation twist), col, len (wavelength px 160), w }
//   UC.spectrum(c, x, y, w, marker)        rainbow bar, TOP-LEFT, h 70 + labels below; last 25% is INFRARED. marker 0..1 position (null hides)
//   UC.splicer(c, x, y, w, h, t, align)    splicer screen, TOP-LEFT. two fibres glide together; align 1 = arc flash
//   UC.globe(c, x, y, r, t, opts)          stylised Earth, CENTRE. opts { draw 0..1 (cable lines draw on), laps n (cable wraps n times), lapP (laps drawn, default laps*draw), spin }
//   UC.bubbles(c, x, y, t, n)              rising bubble stream from x,y
//   UC.snow(c, t, n)                       marine snow over the full 1920x1080 screen
//   UC.marine(c, t, n)                     small distant fish drifting across the screen
//   UC.godrays(c, t, a)                    sunlight rays from the top of the screen, alpha a
//   UC.fish(c, x, y, s, t, n)              fish school, CENTRE, swimming right
//   UC.shark(c, x, y, s, t, bite)          cartoon shark facing right, CENTRE (~520 px). bite 0..1 jaw; bite >= 1 adds toothache star + wobble
//   UC.toll(c, x, y, s, down)              toll barrier on a buoy over water, x,y = waterline at the post. arm ~620 px right; down 0 up .. 1 closed
//   UC.pauseSign(c, x, y, s)               round pause sign, CENTRE (r 90)
//   UC.ladder(c, x, y, steps, t, opts)     speed ladder / bar race, TOP-LEFT. steps [{ label, v, col?, txt? }], bars grow with t 0..1 (staggered).
//                                           opts { w 900, rowH 90, log }
// Reuse: WN.gavel, WN.lectern, WN.envelope, WN.files, WN.laptop, JD.stamp, JD.counter, TW.monitor, TW.phone, WN.shadow for contact shadows.
window.UC = (() => {
  const UC = {}, TWK = window.TW, INK = TWK.INK, R6 = window.RIG6, sh = (h, f) => window.RIG.shadeHex(h, f);
  const txt = (c, s, x, y, px, col, al = 'center', fam = 'Anton') => TWK.txt(c, s, x, y, px, col, al, fam);
  const ink = (c, w = 3) => { c.strokeStyle = INK; c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); };
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const ease = (k) => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  const hash = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const shadow = (c, x, y, w, a) => window.WN ? WN.shadow(c, x, y, w, a) : 0;
  const look = (base, o, uc, wn, pr) => ({ look: Object.assign({}, R6.LOOKS[base], { style: 'gumball' }, o, uc ? { uc } : {}, wn ? { wn } : {}, pr ? { pr } : {}) });

  // ---- figure extras (look.uc), drawn through the hat hook in figure-local coords (same frame as WN/PR extras)
  const F0 = R6.figure;
  R6.figure = (ctx, o) => { const L = o.look, X = L && L.uc; if (!X) return F0(ctx, o);
    const o2 = Object.assign({}, o); o2.out = o.out || {}; const out = o2.out, userHat = o.hat, tt = o.t ?? 0;
    const s = (o.s ?? 1) * ((L.wn && L.wn.scale) || 1) * ((L.pr && L.pr.scale) || 1);
    o2.hat = (c, hx, hy, r) => { const rx = 53, ry = 57, Xh = hx, Y = hy + ry * .08, hipY = (out.hipY ?? -200 * s) / s, nk = { x: 0, y: hipY - 104 }, cx = 6;
      c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
      const torso = () => { c.beginPath(); c.ellipse(cx - 2, (nk.y + hipY) / 2 + 2, 37, 60, 0, 0, 7); };
      if (X.tank) { const col = X.tank; c.fillStyle = col; rr(c, -66, nk.y + 6, 30, 92, 13); c.fill(); ink(c, 2.8); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-60, nk.y + 16, 5, 70); c.fillStyle = '#6a6e76'; rr(c, -58, nk.y - 8, 14, 16, 3); c.fill(); ink(c, 2);
        c.strokeStyle = '#2a2e34'; c.lineWidth = 5; c.beginPath(); c.moveTo(-40, nk.y + 10); c.quadraticCurveTo(cx + 10, nk.y + 30, cx + 34, nk.y + 6); c.moveTo(-40, hipY - 10); c.lineTo(cx + 36, hipY - 14); c.stroke();
        c.strokeStyle = '#1a1a1e'; c.lineWidth = 3; c.beginPath(); c.moveTo(-50, nk.y - 6); c.bezierCurveTo(-70, nk.y - 40, Xh - rx * .9, Y + ry * .9, Xh + rx * .2, Y + ry * .95); c.stroke(); }
      if (X.wetsuit) { c.save(); torso(); c.clip(); c.strokeStyle = X.wetsuit; c.lineWidth = 4; c.beginPath(); c.moveTo(cx - 30, nk.y + 20); c.quadraticCurveTo(cx, nk.y + 40, cx + 40, nk.y + 18); c.moveTo(cx + 10, nk.y + 2); c.lineTo(cx + 12, hipY); c.stroke(); c.restore(); }
      if (X.overalls) { const col = X.overalls; c.fillStyle = col; c.beginPath(); c.moveTo(cx - 24, nk.y + 36); c.lineTo(cx + 30, nk.y + 36); c.lineTo(cx + 36, hipY + 6); c.lineTo(cx - 32, hipY + 6); c.closePath(); c.fill(); ink(c, 2.6);
        c.strokeStyle = sh(col, -.25); c.lineWidth = 6; c.beginPath(); c.moveTo(cx - 18, nk.y + 38); c.lineTo(nk.x - 10, nk.y + 2); c.moveTo(cx + 24, nk.y + 38); c.lineTo(nk.x + 22, nk.y + 2); c.stroke();
        c.fillStyle = sh(col, -.15); rr(c, cx - 10, nk.y + 48, 26, 20, 3); c.fill(); ink(c, 1.8); c.fillStyle = '#d8d8d8'; for (const bx of [cx - 18, cx + 24]) { c.beginPath(); c.arc(bx, nk.y + 40, 3.5, 0, 7); c.fill(); } }
      if (X.hivis) { c.save(); torso(); c.clip(); for (const yy of [nk.y + 70, hipY - 14]) { c.fillStyle = '#d8dce0'; c.fillRect(-60, yy, 140, 9); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(-60, yy + 2, 140, 2); } c.restore(); }
      if (X.coat) { c.strokeStyle = '#b8bcc4'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(nk.x - 6, nk.y + 4); c.lineTo(cx + 4, nk.y + 58); c.lineTo(nk.x + 22, nk.y + 4); c.moveTo(cx + 4, nk.y + 58); c.lineTo(cx + 6, hipY + 30); c.stroke(); c.fillStyle = '#3a6ab0'; c.fillRect(cx + 16, nk.y + 30, 3, 14); c.fillStyle = '#c8302a'; c.fillRect(cx + 21, nk.y + 32, 3, 12); }
      if (X.waistcoat) { const col = X.waistcoat; c.fillStyle = col; c.beginPath(); c.moveTo(cx - 26, nk.y + 10); c.lineTo(cx + 4, nk.y + 54); c.lineTo(cx + 30, nk.y + 10); c.lineTo(cx + 34, hipY - 2); c.lineTo(cx + 6, hipY + 8); c.lineTo(cx - 30, hipY - 2); c.closePath(); c.fill(); ink(c, 2.4);
        c.fillStyle = '#d8b860'; for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(cx + 5, nk.y + 64 + k * 15, 3, 0, 7); c.fill(); } c.strokeStyle = '#d8b860'; c.lineWidth = 2; c.beginPath(); c.moveTo(cx + 5, nk.y + 80); c.quadraticCurveTo(cx + 20, nk.y + 92, cx + 28, nk.y + 80); c.stroke(); }
      if (X.braces) { c.strokeStyle = X.braces; c.lineWidth = 5; c.beginPath(); c.moveTo(nk.x - 12, nk.y + 4); c.lineTo(cx - 14, hipY + 2); c.moveTo(nk.x + 24, nk.y + 4); c.lineTo(cx + 22, hipY + 2); c.stroke(); }
      if (X.fleece) { c.strokeStyle = sh(L.topCol, -.35); c.lineWidth = 2.6; c.beginPath(); c.moveTo(cx + 6, nk.y + 4); c.lineTo(cx + 8, hipY); c.stroke(); c.fillStyle = L.topCol; c.beginPath(); c.ellipse(nk.x + 6, nk.y + 2, 28, 12, 0, 0, 7); c.fill(); ink(c, 2.4); c.fillStyle = '#c8ccd2'; rr(c, cx + 3, nk.y + 8, 7, 12, 2); c.fill(); }
      if (X.sailor) { c.fillStyle = '#1e3a7a'; c.beginPath(); c.moveTo(nk.x - 30, nk.y - 2); c.lineTo(nk.x + 34, nk.y - 2); c.lineTo(cx + 6, nk.y + 44); c.closePath(); c.fill(); ink(c, 2.4); c.strokeStyle = '#f4f4f4'; c.lineWidth = 2; c.beginPath(); c.moveTo(nk.x - 22, nk.y + 2); c.lineTo(cx + 6, nk.y + 34); c.lineTo(nk.x + 28, nk.y + 2); c.stroke();
        c.fillStyle = '#1a1a1e'; c.beginPath(); c.moveTo(cx + 6, nk.y + 40); c.lineTo(cx - 4, nk.y + 58); c.lineTo(cx + 16, nk.y + 58); c.closePath(); c.fill(); }
      if (X.robe) { c.save(); torso(); c.clip(); c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 3; for (let k = -2; k < 3; k++) { c.beginPath(); c.moveTo(cx + k * 14, nk.y + 20); c.lineTo(cx + k * 16, hipY + 10); c.stroke(); } c.restore();
        c.fillStyle = '#f6f6f2'; c.beginPath(); c.moveTo(nk.x - 2, nk.y + 6); c.lineTo(nk.x + 18, nk.y + 6); c.lineTo(nk.x + 14, nk.y + 30); c.lineTo(nk.x + 2, nk.y + 30); c.closePath(); c.fill(); ink(c, 1.8); }
      // face extras
      const fx = Xh + rx * .3, fy = Y + ry * .06, mx = fx + 8, my = fy + 30;
      if (X.moustache) { c.fillStyle = X.moustache; c.beginPath(); c.moveTo(mx - 26, my - 2); c.quadraticCurveTo(mx - 10, my - 16, mx + 4, my - 8); c.quadraticCurveTo(mx + 18, my - 16, mx + 32, my - 2); c.quadraticCurveTo(mx + 18, my - 4, mx + 4, my - 2); c.quadraticCurveTo(mx - 10, my - 4, mx - 26, my - 2); c.fill(); ink(c, 2); }
      // headwear
      if (X.hairnet) { c.save(); c.beginPath(); c.moveTo(Xh - rx * 1.12, Y - ry * .1); c.bezierCurveTo(Xh - rx * 1.15, Y - ry * 1.6, Xh + rx * 1.15, Y - ry * 1.6, Xh + rx * 1.1, Y - ry * .45); c.quadraticCurveTo(Xh, Y - ry * .62, Xh - rx * 1.12, Y - ry * .1); c.closePath(); c.fillStyle = 'rgba(240,244,250,.55)'; c.fill(); ink(c, 2.2); c.clip();
        c.strokeStyle = 'rgba(160,170,190,.7)'; c.lineWidth = 1; for (let k = -12; k < 12; k++) { c.beginPath(); c.moveTo(Xh + k * 9, Y - ry * 1.6); c.lineTo(Xh + k * 9 + 60, Y); c.moveTo(Xh + k * 9, Y - ry * 1.6); c.lineTo(Xh + k * 9 - 60, Y); c.stroke(); } c.restore(); }
      if (X.headband) { const col = X.headband, by = Y - ry * .55; c.fillStyle = col; c.beginPath(); c.moveTo(Xh - rx * 1.08, by + 4); c.quadraticCurveTo(Xh, by - 12, Xh + rx * 1.08, by - 6); c.lineTo(Xh + rx * 1.06, by + 10); c.quadraticCurveTo(Xh, by + 4, Xh - rx * 1.08, by + 20); c.closePath(); c.fill(); ink(c, 2.4);
        for (const [k, len] of [[0, 1], [1, .8]]) { const w1 = Math.sin(tt * 9 + k * 1.7) * 10, w2 = Math.sin(tt * 9 + k * 1.7 + 1.4) * 14; c.fillStyle = col; c.beginPath(); c.moveTo(Xh - rx * 1.02, by + 6); c.bezierCurveTo(Xh - rx * 1.4, by + 2 + w1 + k * 10, Xh - rx * (1.4 + .5 * len), by + 20 + w2 + k * 16, Xh - rx * (1.5 + .7 * len), by + 26 + w2 + k * 22); c.lineTo(Xh - rx * (1.42 + .6 * len), by + 36 + w2 + k * 22); c.bezierCurveTo(Xh - rx * 1.4, by + 26 + w1 + k * 14, Xh - rx * 1.2, by + 18, Xh - rx * 1.02, by + 18); c.closePath(); c.fill(); ink(c, 2); }
        c.fillStyle = sh(col, -.25); c.beginPath(); c.arc(Xh - rx * 1.02, by + 12, 7, 0, 7); c.fill(); ink(c, 1.8); }
      if (X.maskUp) { const my2 = Y - ry * .95; c.strokeStyle = '#1a1a1e'; c.lineWidth = 6; c.beginPath(); c.ellipse(Xh, my2 + 8, rx * 1.02, ry * .28, -.08, Math.PI * .95, Math.PI * 2.05); c.stroke();
        c.fillStyle = '#2a2e36'; rr(c, Xh - 6, my2 - 18, 70, 38, 14); c.fill(); ink(c, 2.6); const g = c.createLinearGradient(Xh, my2 - 14, Xh + 60, my2 + 16); g.addColorStop(0, '#bfeaf2'); g.addColorStop(1, '#5aa8c0'); c.fillStyle = g; rr(c, Xh, my2 - 12, 58, 26, 10); c.fill(); ink(c, 1.8);
        c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 3; c.beginPath(); c.moveTo(Xh + 10, my2 - 6); c.lineTo(Xh + 22, my2 - 6); c.stroke(); }
      if (X.hardhat) { const col = X.hardhat; c.fillStyle = col; c.beginPath(); c.moveTo(Xh - rx * 1.05, Y - ry * .45); c.bezierCurveTo(Xh - rx * 1.05, Y - ry * 1.7, Xh + rx * 1.1, Y - ry * 1.7, Xh + rx * 1.08, Y - ry * .48); c.closePath(); c.fill(); ink(c, 3);
        c.fillStyle = sh(col, -.12); rr(c, Xh - rx * 1.22, Y - ry * .6, rx * 2.55, 13, 6); c.fill(); ink(c, 2.4); c.strokeStyle = sh(col, -.25); c.lineWidth = 6; c.beginPath(); c.moveTo(Xh - 4, Y - ry * 1.5); c.lineTo(Xh - 2, Y - ry * .66); c.stroke();
        c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(Xh + rx * .35, Y - ry * 1.15, rx * .25, ry * .12, -.4, 0, 7); c.fill(); }
      if (X.flatcap) { const col = X.flatcap; c.fillStyle = col; c.beginPath(); c.moveTo(Xh - rx * 1.1, Y - ry * .45); c.bezierCurveTo(Xh - rx * 1.1, Y - ry * 1.35, Xh + rx * .9, Y - ry * 1.4, Xh + rx * 1.45, Y - ry * .7); c.quadraticCurveTo(Xh + rx * 1.6, Y - ry * .45, Xh + rx * 1.2, Y - ry * .42); c.quadraticCurveTo(Xh, Y - ry * .58, Xh - rx * 1.1, Y - ry * .45); c.closePath(); c.fill(); ink(c, 2.8);
        c.strokeStyle = sh(col, -.25); c.lineWidth = 2; c.beginPath(); c.moveTo(Xh - rx * .6, Y - ry * 1.1); c.quadraticCurveTo(Xh + rx * .5, Y - ry * 1.05, Xh + rx * 1.1, Y - ry * .62); c.stroke(); c.fillStyle = 'rgba(0,0,0,.1)'; for (let k = 0; k < 30; k++) c.fillRect(Xh - rx * .9 + hash(k) * rx * 1.9, Y - ry * (.55 + hash(k + 9) * .7), 2, 2); }
      if (X.sailor) { c.fillStyle = '#f6f6f2'; c.beginPath(); c.moveTo(Xh - rx * .85, Y - ry * .7); c.quadraticCurveTo(Xh - rx * .8, Y - ry * 1.35, Xh, Y - ry * 1.38); c.quadraticCurveTo(Xh + rx * .8, Y - ry * 1.35, Xh + rx * .85, Y - ry * .74); c.closePath(); c.fill(); ink(c, 2.6);
        c.beginPath(); c.ellipse(Xh, Y - ry * .7, rx * .98, ry * .14, -.05, 0, 7); c.fill(); ink(c, 2.4); }
      if (X.wig) { c.fillStyle = '#eeece4'; for (const side of [-1]) { rr(c, Xh + side * rx * 1.1 - 12, Y - ry * .4, 26, ry * 1.35, 10); c.fill(); ink(c, 2); for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(Xh + side * rx * 1.1 - 12, Y - ry * .2 + k * 16); c.lineTo(Xh + side * rx * 1.1 + 14, Y - ry * .2 + k * 16); c.strokeStyle = '#b8b4a8'; c.lineWidth = 1.6; c.stroke(); } }
        for (let k = 0; k < 9; k++) { const a = Math.PI * (1.02 + k * .12), px = Xh + Math.cos(a) * rx * 1.02, py = Y - ry * .2 + Math.sin(a) * ry * 1.05; c.fillStyle = '#f4f2ea'; c.beginPath(); c.arc(px, py, 14, 0, 7); c.fill(); ink(c, 2); }
        c.fillStyle = '#f4f2ea'; c.beginPath(); c.ellipse(Xh, Y - ry * .95, rx * .8, ry * .38, 0, 0, 7); c.fill(); ink(c, 2.2); c.strokeStyle = '#c8c4b8'; c.lineWidth = 1.6; for (let k = -2; k <= 2; k++) { c.beginPath(); c.arc(Xh + k * 18, Y - ry * .95, 7, 0, Math.PI); c.stroke(); } }
      c.restore(); if (userHat) userHat(c, hx, hy, r); };
    if (X.flippers) { const userFront = o2.front; } // flippers drawn below (after body) via wrapper
    const res = F0(ctx, o2);
    if (X.flippers) { const fs = (o.s ?? 1), F = o.facing ?? 1; ctx.save(); ctx.translate(o.x, o.y); ctx.scale(fs * F, fs);
      for (const [dx, k] of [[-14, .9], [18, 1]]) { ctx.fillStyle = k < 1 ? '#1e6a74' : '#2a8a96'; ctx.beginPath(); ctx.moveTo(dx - 10, -14); ctx.lineTo(dx + 70 * k, -10); ctx.quadraticCurveTo(dx + 86 * k, -4, dx + 74 * k, 2); ctx.lineTo(dx - 10, 2); ctx.closePath(); ctx.fill(); ink(ctx, 2.4); ctx.strokeStyle = 'rgba(90,200,210,.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(dx + 20, -8); ctx.lineTo(dx + 64 * k, -5); ctx.stroke(); }
      ctx.restore(); }
    return res; };

  // ---- cast
  const SK = ['#f2c6a0', '#8a5a3a', '#e2ae84', '#c99068', '#f6d2b4', '#6a4228', '#e9bc94', '#a8724c'];
  const HC = ['#3b2a20', '#141010', '#c89a5a', '#1d1712', '#a85a2a', '#141010', '#6a4a30', '#2a1a12'];
  UC.FROGMAN = (v = 'land') => look('banker', { hair: 'messy', hairCol: '#2a1a12', streak: '#4a3020', skin: '#f2c6a0', top: 'sweater', topCol: '#17191e', sleeveCol: '#17191e', collarCol: '#17191e', tie: null, legs: '#17191e', cuff: '#17191e', shoes: '#101114', sole: '#2a8a96', seed: 1001 },
    { wetsuit: '#2a8a96', tank: '#f2c14a', headband: '#d8262a', maskUp: true, flippers: v === 'dive' });
  UC.CAPTAIN = () => look('banker', { hair: 'neat', hairCol: '#a8a6a0', streak: '#d8d6d0', skin: '#d9a07a', top: 'sweater', topCol: '#2a3a5a', sleeveCol: '#2a3a5a', collarCol: '#2a3a5a', tie: null, legs: '#e8742a', shoes: '#2a2a2e', sole: '#141414', seed: 1010 },
    { overalls: '#e8742a' }, { beard: 'short', beardCol: '#c8c6c0', scale: 1.02 }, { cap: '#1e2a48' });
  UC.CREW = (k = 0) => { const w = k % 3 === 1, skin = SK[(k * 3 + 1) % 8], hat = ['#f2f2ee', '#f2c14a', '#f2f2ee', '#3a7ad8'][k % 4];
    return look(w ? 'woman' : 'banker', { hair: w ? 'bun' : 'short', bun: w, hairCol: HC[(k * 5) % 8], skin, top: 'tee', topCol: '#3a3e46', inner: '#3a3e46', bareArms: false, tie: null, legs: '#f07a1a', shoes: '#3a2a1a', sole: '#141414', lashes: w, seed: 1020 + k },
      { overalls: '#f07a1a', hivis: true, hardhat: hat }); };
  UC.TECH = (k = 0) => { const w = k % 2 === 1; return look(w ? 'woman' : 'banker', { hair: w ? 'bun' : 'short', bun: w, hairCol: w ? '#1d1712' : '#6a4a30', skin: w ? '#8a5a3a' : '#f0c6a4', glasses: true, top: 'jacket', topCol: '#f4f6f8', inner: '#8ab4d8', tie: null, legs: '#4a5260', shoes: '#f2f2f0', sole: '#d8d8d8', lashes: w, seed: 1030 + k }, { coat: true, hairnet: true }); };
  UC.CLERK = () => look('banker', { hair: 'neat', hairCol: '#2a1a12', streak: '#4a3020', skin: '#f0c6a4', top: 'shirt', topCol: '#f4f0e4', sleeveCol: '#f4f0e4', collarCol: '#f4f0e4', tie: '#1a1a22', legs: '#3a3632', shoes: '#141414', sole: '#2a2a2a', seed: 1040 },
    { waistcoat: '#5a3a2a', moustache: '#2a1a12' });
  UC.LABOURER = (k = 0) => look('banker', { hair: 'short', hairCol: HC[(k * 3 + 6) % 8], skin: SK[[0, 3, 6, 4][k % 4]], top: 'shirt', topCol: ['#e8e2d0', '#8aa0b8', '#c8b898'][k % 3], sleeveCol: ['#e8e2d0', '#8aa0b8', '#c8b898'][k % 3], collarCol: '#d8d2c0', bareArms: true, tie: null, legs: ['#4a4038', '#3a3e46', '#5a4a36'][k % 3], shoes: '#3a2a1a', sole: '#2a1a10', seed: 1050 + k },
    { braces: ['#6a2a22', '#2a2a30', '#5a4a30'][k % 3], flatcap: ['#5a5048', '#3a3a3e', '#6a5a40'][k % 3], moustache: k % 2 ? HC[(k * 3 + 6) % 8] : null }, k % 2 ? null : { beard: null }, { stubble: true });
  UC.OPERATOR = (k = 0) => { const w = k % 2 === 1; return look(w ? 'woman' : 'banker', { hair: w ? 'long' : 'short', hairCol: w ? '#a85a2a' : '#141010', skin: w ? '#f2c6a0' : '#a8724c', top: 'sweater', topCol: '#3a5a7a', sleeveCol: '#3a5a7a', collarCol: '#3a5a7a', tie: null, legs: '#2a2e36', shoes: '#2a2a2e', sole: '#d8d8d8', lashes: w, seed: 1060 + k }, { fleece: true }, null, { headset: '#26262e' }); };
  UC.LOCAL = (k = 0) => { const i = k % 6, w = i % 2 === 1, skin = [SK[0], SK[7], SK[4], SK[5], SK[2], SK[1]][i], tops = ['#3a6a8a', '#c8462e', '#e8c040', '#4a7a4a', '#7a5a8a', '#2a4a6a'];
    return look(w ? 'woman' : 'banker', { hair: ['short', 'long', 'neat', 'bun', 'swept', 'long'][i], bun: i === 3, hairCol: ['#a85a2a', '#141010', '#d8d4cc', '#1d1712', '#6a4a30', '#3b2a20'][i], skin, top: ['sweater', 'cardigan', 'jacket', 'sweater', 'hoodie', 'jacket'][i], topCol: tops[i], sleeveCol: tops[i], collarCol: '#f4f0e4', inner: '#f4f0e4', tie: null, legs: ['#3a4a66', '#2a2a30', '#5a5048', '#3a4a66', '#4a4a52', '#2a3a4a'][i], shoes: '#3a2a1a', lashes: w, glasses: i === 2, seed: 1070 + i },
      null, i === 2 ? { beard: 'short', beardCol: '#d8d4cc' } : null, i === 0 ? { beanie: '#2a5a7a' } : null); };
  UC.PROFESSOR = () => look('banker', { hair: 'neat', hairCol: '#3a2a1e', streak: '#5a4030', skin: '#f2c8a6', top: 'jacket', topCol: '#7a6448', inner: '#eee8da', tie: '#5a2a2a', legs: '#5a5048', shoes: '#3a2418', sole: '#2a1a10', seed: 1080 }, null, { tweed: true });
  UC.SAILOR = () => look('banker', { hair: 'short', hairCol: '#6a4a30', skin: '#e2ae84', top: 'shirt', topCol: '#f4f4f0', sleeveCol: '#f4f4f0', collarCol: '#1e3a7a', tie: null, legs: '#1e2a4a', shoes: '#141414', sole: '#141414', seed: 1090 }, { sailor: true });
  UC.CAPTAIN2 = () => look('banker', { hair: 'short', hairCol: '#5a5048', streak: '#8a8078', skin: '#f0c6a4', top: 'jacket', topCol: '#1a2238', inner: '#f4f4f4', tie: '#1a1a22', legs: '#1a2238', shoes: '#141414', seed: 1100 }, null, { peak: '#f4f4f0', beard: 'short', beardCol: '#6a6058' });
  UC.JUDGE = () => look('banker', { hair: 'neat', hairCol: '#d8d4cc', skin: '#eebf9a', glasses: true, top: 'jacket', topCol: '#141418', inner: '#f4f4f0', tie: null, legs: '#141418', shoes: '#141414', seed: 1110 }, { robe: true, wig: true });

  // ---- props
  const icon = (c, k, x, y, r) => { c.save(); c.translate(x, y); c.fillStyle = '#fff'; c.strokeStyle = '#fff'; c.lineWidth = 2;
    if (k === 0) { c.beginPath(); c.moveTo(-r, -r * .3); c.lineTo(0, -r); c.lineTo(r, -r * .3); c.closePath(); c.fill(); for (let i = -1; i <= 1; i++) c.fillRect(i * r * .6 - 2, -r * .2, 4, r); c.fillRect(-r, r * .8, 2 * r, 3); }
    else if (k === 1) { rr(c, -r, -r * .8, 2 * r, r * 1.3, r * .4); c.fill(); c.beginPath(); c.moveTo(-r * .4, r * .4); c.lineTo(-r * .7, r); c.lineTo(0, r * .4); c.fill(); }
    else { c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.beginPath(); c.moveTo(-r * .35, -r * .5); c.lineTo(r * .55, 0); c.lineTo(-r * .35, r * .5); c.closePath(); c.fill(); }
    c.restore(); };
  UC.cable = (c, x0, y0, x1, y1, t, o = {}) => { const w = o.w ?? 22, sag = o.sag ?? 30, cut = o.cut ?? 0, col = o.col || '#1e2228', gap = cut * .035;
    const P = (u) => { const L = Math.hypot(x1 - x0, y1 - y0); return [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + sag * Math.sin(Math.PI * u) + Math.sin(u * L / 140 + t * .6) * w * .25]; };
    const seg = (a, b) => { c.beginPath(); for (let i = 0; i <= 60; i++) { const p = P(a + (b - a) * i / 60); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } };
    const parts = cut > 0 ? [[0, .5 - gap], [.5 + gap, 1]] : [[0, 1]];
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    for (const [a, b] of parts) { seg(a, b); c.strokeStyle = INK; c.lineWidth = w + 6; c.stroke(); c.strokeStyle = col; c.lineWidth = w; c.stroke(); c.save(); c.translate(0, -w * .22); seg(a, b); c.strokeStyle = 'rgba(255,255,255,.16)'; c.lineWidth = w * .22; c.stroke(); c.restore(); }
    if (o.flow) { const n = o.n ?? 10; c.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const u = ((i / n + t * o.flow * .08) % 1 + 1) % 1; if (cut > 0 && u > .5 - gap - .01 && u < .5 + gap + .01) continue; if (cut > .5 && u > .5) continue; const p = P(u);
        const g = c.createRadialGradient(p[0], p[1], 0, p[0], p[1], w * 1.1); g.addColorStop(0, 'rgba(150,240,255,.95)'); g.addColorStop(1, 'rgba(60,180,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(p[0], p[1], w * 1.1, 0, 7); c.fill(); }
      c.globalCompositeOperation = 'source-over'; if (o.icons) for (let i = 0; i < n; i += 2) { const u = ((i / n + t * o.flow * .08) % 1 + 1) % 1; if (cut > 0 && u > .5 - gap - .02 && (cut > .5 || u < .5 + gap + .02)) continue; const p = P(u); icon(c, (i / 2) % 3, p[0], p[1], w * .32); } }
    if (cut > 0) { c.globalCompositeOperation = 'lighter'; for (const [u, dir] of [[.5 - gap, -1], [.5 + gap, 1]]) { const p = P(u), q = P(u + dir * .01), a0 = Math.atan2(p[1] - q[1], p[0] - q[0]) + (dir < 0 ? Math.PI : 0);
        const g = c.createRadialGradient(p[0], p[1], 0, p[0], p[1], w * 2.2); g.addColorStop(0, `rgba(255,255,255,${cl(cut * 2)})`); g.addColorStop(.3, `rgba(140,230,255,${.7 * cl(cut * 2)})`); g.addColorStop(1, 'rgba(60,160,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(p[0], p[1], w * 2.2, 0, 7); c.fill();
        for (let k = 0; k < 14; k++) { const a = a0 + (hash(k * 3 + dir) - .5) * 1.4, L = w * (2 + 4 * hash(k + 7)) * (.6 + .4 * Math.sin(t * 8 + k)) * cl(cut * 1.5); c.strokeStyle = `rgba(${k % 3 ? '160,240,255' : '255,250,210'},${.75})`; c.lineWidth = 1.5 + hash(k) * 2; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[0] + Math.cos(a) * L, p[1] + Math.sin(a) * L); c.stroke(); } } }
    c.restore(); };
  const LAY = [['PLASTIC', 1, '#17191e'], ['STEEL', .86, '#8a9098'], ['INSULATION', .72, '#e8e4d6'], ['COPPER', .6, '#c87a3a'], ['STEEL WIRE', .48, '#b8bec6'], ['GLASS', .3, '#1a3a5a']];
  UC.cutaway = (c, x, y, r, peel = 0, t = 0, o = {}) => { c.save(); c.translate(x, y); shadow(c, 0, r * 1.05, r * .9, .3);
    for (let i = 0; i < 6; i++) { const [name, f, col] = LAY[i], r0 = r * f, r1 = i < 5 ? r * LAY[i + 1][1] : 0, e = ease(cl(peel - i)); if (e >= 1) continue;
      c.save(); c.globalAlpha = 1 - e; c.translate(e * r * 1.8, -e * r * .3); c.rotate(e * .5);
      c.beginPath(); c.arc(0, 0, r0, 0, 7); if (r1) c.arc(0, 0, r1, 0, 7, true); c.fillStyle = col; c.fill('evenodd');
      if (i === 1 || i === 4) { const n = i === 1 ? 26 : 14, rm = (r0 + r1) / 2, rw = (r0 - r1) * .44; for (let k = 0; k < n; k++) { const a = k / n * 6.283; const g = c.createRadialGradient(Math.cos(a) * rm - rw * .3, Math.sin(a) * rm - rw * .3, 0, Math.cos(a) * rm, Math.sin(a) * rm, rw); g.addColorStop(0, '#f4f6f8'); g.addColorStop(1, sh(col, -.25)); c.fillStyle = g; c.beginPath(); c.arc(Math.cos(a) * rm, Math.sin(a) * rm, rw, 0, 7); c.fill(); c.strokeStyle = 'rgba(26,26,34,.6)'; c.lineWidth = 1.2; c.stroke(); } }
      if (i === 3) { const g = c.createLinearGradient(-r0, -r0, r0, r0); g.addColorStop(0, '#f0b070'); g.addColorStop(.5, '#a85a24'); g.addColorStop(1, '#f2c088'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r0, 0, 7); c.arc(0, 0, r1, 0, 7, true); c.fill('evenodd'); const ga = (t * .8) % 6.283; c.strokeStyle = 'rgba(255,250,220,.9)'; c.lineWidth = (r0 - r1) * .35; c.beginPath(); c.arc(0, 0, (r0 + r1) / 2, ga, ga + .4); c.stroke(); }
      if (i === 0) { c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = r * .03; c.beginPath(); c.arc(0, 0, r * .93, 3.6, 4.6); c.stroke(); }
      if (i === 5) { for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283 + .2, d = k % 3 ? r0 * .55 : r0 * .2, px = Math.cos(a) * d, py = Math.sin(a) * d, tw = .6 + .4 * Math.sin(t * 4 + k * 1.7); const g = c.createRadialGradient(px, py, 0, px, py, r0 * .16); g.addColorStop(0, `rgba(220,255,255,${tw})`); g.addColorStop(1, 'rgba(80,200,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(px, py, r0 * .16, 0, 7); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(px, py, r0 * .035, 0, 7); c.fill(); } }
      c.beginPath(); c.arc(0, 0, r0, 0, 7); ink(c, Math.max(2, r * .012)); c.restore(); }
    if (o.labels) { for (let i = 0; i < 6; i++) { const e = ease(cl(peel - i)); if (e >= 1) continue; const [name, f] = LAY[i], rm = r * (f + (i < 5 ? LAY[i + 1][1] : 0)) / 2, a = -.9 + i * .36, px = Math.cos(a) * rm, py = Math.sin(a) * rm, ly = -r * .85 + i * r * .34, lx = r * 1.12;
        c.globalAlpha = 1 - e; c.strokeStyle = '#ffffff'; c.lineWidth = 3; c.beginPath(); c.moveTo(px, py); c.lineTo(lx - 20, ly); c.lineTo(lx, ly); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(px, py, 5, 0, 7); c.fill(); ink(c, 1.5);
        c.lineJoin = 'round'; c.font = '34px Oswald'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.strokeStyle = INK; c.lineWidth = 6; c.strokeText(name, lx + 10, ly); c.fillStyle = '#fff'; c.fillText(name, lx + 10, ly); } c.globalAlpha = 1; }
    c.restore(); };
  UC.cutters = (c, x, y, s = 1, open = 0, rot = 0) => { const a = open * .32; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
    for (const sg of [1, -1]) { c.save(); c.rotate(sg * a); // handle (behind) + jaw
      c.fillStyle = '#d8262a'; c.beginPath(); c.moveTo(-40, sg * 8); c.lineTo(-380, sg * 30); c.quadraticCurveTo(-400, sg * 40, -380, sg * 50); c.lineTo(-40, sg * 26); c.closePath(); c.fill(); ink(c, 3.5); c.fillStyle = '#a81a1e'; rr(c, -390, sg > 0 ? 26 : -52, 150, 26, 12); c.fill(); ink(c, 3);
      c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(-330, sg * 30 - 3, 220, 4);
      c.fillStyle = '#8a9098'; c.beginPath(); c.moveTo(-50, sg * 2); c.lineTo(-50, sg * 34); c.lineTo(150, sg * 18); c.quadraticCurveTo(205, sg * 8, 210, sg * -2); c.lineTo(60, sg * -2); c.closePath(); c.fill(); ink(c, 3.5);
      c.fillStyle = '#d8dce2'; c.beginPath(); c.moveTo(60, sg * -2); c.lineTo(205, sg * -2); c.lineTo(150, sg * 8); c.closePath(); c.fill(); c.restore(); }
    c.fillStyle = '#5a6068'; c.beginPath(); c.arc(-40, 0, 20, 0, 7); c.fill(); ink(c, 3); c.fillStyle = '#c8ccd2'; c.beginPath(); c.arc(-40, 0, 8, 0, 7); c.fill(); c.restore(); };
  UC.snipHUD = (c, n = 0, t = 0, o = {}) => { const x = 1560, y = 36, A = o.a ?? 1; c.save(); c.globalAlpha = A;
    c.fillStyle = 'rgba(10,18,28,.78)'; rr(c, x, y, 320, 96, 18); c.fill(); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3; c.stroke();
    UC.cutters(c, x + 58, y + 50, .12, .5 + .5 * Math.max(0, Math.sin((n % 1) * Math.PI)), -.5); txt(c, 'SNIPS', x + 112, y + 50, 32, '#ff5a50', 'left', 'Oswald');
    const i0 = Math.floor(n), f = ease(n - i0); c.save(); rr(c, x + 196, y + 12, 112, 72, 10); c.fillStyle = '#05080c'; c.fill(); c.clip(); c.lineJoin = 'round';
    for (const [v, dy] of [[i0, -f * 72], [i0 + 1, 72 - f * 72]]) { c.font = '62px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ffffff'; c.fillText(String(v), x + 252, y + 50 + dy); } c.restore();
    const ck = o.clock; if (ck && (ck.on ?? 1) > 0) { const a2 = ck.on ?? 1, yy = y + 108; c.globalAlpha = A * a2; c.fillStyle = 'rgba(120,14,18,.88)'; rr(c, x, yy, 320, 62, 14); c.fill(); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2.5; c.stroke();
      c.fillStyle = Math.sin(t * 6) > 0 ? '#ff4a3a' : '#5a1010'; c.beginPath(); c.arc(x + 24, yy + 31, 8, 0, 7); c.fill(); txt(c, 'OFFLINE', x + 42, yy + 20, 20, '#ffb0a8', 'left', 'Oswald'); txt(c, ck.label || '', x + 42, yy + 44, 22, '#ffffff', 'left', 'Oswald'); txt(c, ck.text || '', x + 304, yy + 32, 34, '#ffffff', 'right', 'Anton'); }
    c.restore(); };
  UC.fibre = (c, x0, x1, y, h, t, o = {}) => { const ch = h * .42, sp = o.speed ?? .35; c.save();
    const g = c.createLinearGradient(0, y - h / 2, 0, y + h / 2); g.addColorStop(0, '#9fd0e6'); g.addColorStop(.5, '#d8f0fa'); g.addColorStop(1, '#7ab4d0'); c.fillStyle = g; rr(c, x0, y - h / 2, x1 - x0, h, h * .2); c.fill(); ink(c, 3);
    c.fillStyle = o.hollow ? '#0c1620' : 'rgba(240,252,255,.9)'; c.fillRect(x0 + 4, y - ch / 2, x1 - x0 - 8, ch); c.strokeStyle = 'rgba(40,90,120,.7)'; c.lineWidth = 2; c.strokeRect(x0 + 4, y - ch / 2, x1 - x0 - 8, ch);
    if (o.hollow) txt(c, 'AIR', x0 + 50, y, ch * .4, 'rgba(200,230,255,.5)', 'left', 'Oswald');
    txt(c, 'CORE', x1 - 14, y - ch / 2 - 14, 18, '#1a3a5a', 'right', 'Oswald'); txt(c, 'CLADDING', x1 - 14, y + h / 2 - 12, 18, '#1a3a5a', 'right', 'Oswald');
    const cols = o.colours ? ['#ff3a3a', '#ffa020', '#f0f040', '#40e060', '#30b0ff', '#a060ff'].slice(0, o.colours) : ['#ffffff']; c.globalCompositeOperation = 'lighter'; c.lineJoin = 'miter';
    cols.forEach((col, j) => { const per = 120 + j * 26, amp = ch / 2 - 4, head = x0 + ((t * sp + j * .13) % 1) * (x1 - x0), tail = Math.max(x0, head - (x1 - x0) * .35), yy = (xx) => { const p = ((xx - x0) / per + j * .3) % 2; return y + amp * (p < 1 ? 2 * p - 1 : 3 - 2 * p); };
      for (const [lw, al] of [[10, .25], [4, .9]]) { c.strokeStyle = col; c.globalAlpha = al; c.lineWidth = lw; c.beginPath(); for (let xx = tail; xx <= head; xx += 3) { const v = yy(xx); xx === tail ? c.moveTo(xx, v) : c.lineTo(xx, v); } c.stroke(); }
      c.globalAlpha = 1; const gg = c.createRadialGradient(head, yy(head), 0, head, yy(head), 26); gg.addColorStop(0, col); gg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gg; c.beginPath(); c.arc(head, yy(head), 26, 0, 7); c.fill(); });
    c.restore(); };
  UC.amp = (c, x, y, s = 1, glow = 0) => { c.save(); c.translate(x, y); c.scale(s, s);
    if (glow > 0) { const g = c.createRadialGradient(0, 0, 20, 0, 0, 220); g.addColorStop(0, `rgba(120,230,255,${.6 * glow})`); g.addColorStop(1, 'rgba(60,160,255,0)'); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, 230, 130, 0, 0, 7); c.fill(); }
    c.fillStyle = '#5a6068'; c.beginPath(); c.moveTo(-150, -12); c.bezierCurveTo(-90, -14, -80, -46, 0, -46); c.bezierCurveTo(80, -46, 90, -14, 150, -12); c.lineTo(150, 12); c.bezierCurveTo(90, 14, 80, 46, 0, 46); c.bezierCurveTo(-80, 46, -90, 14, -150, 12); c.closePath(); c.fill(); ink(c, 3.5);
    c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.ellipse(0, -26, 70, 9, 0, 0, 7); c.fill(); c.strokeStyle = '#3a3e46'; c.lineWidth = 3; for (const bx of [-50, 0, 50]) { c.beginPath(); c.moveTo(bx, -44); c.quadraticCurveTo(bx + 8, 0, bx, 44); c.stroke(); }
    if (glow > 0) { c.fillStyle = `rgba(160,240,255,${glow})`; for (const bx of [-25, 25]) { c.beginPath(); c.arc(bx, 0, 7, 0, 7); c.fill(); } } c.restore(); };
  UC.ship = (c, x, y, s = 1, t = 0, kind = 'cable', o = {}) => { const bob = Math.sin(t * 1.3) * 4, roll = Math.sin(t * 1.1 + .5) * .012; c.save();
    if (kind === 'tanker' && o.anchor > 0) { const sy = o.seabedY ?? y + 500, d = o.anchor, ax = x + 300 * s - (sy - y) * .9 * d, ay = y + (sy - y) * d, hx = x + 330 * s, hy = y - 30 * s + bob; c.strokeStyle = '#3a3e46'; c.lineWidth = 6 * s; c.setLineDash([10 * s, 5 * s]); c.beginPath(); c.moveTo(hx, hy); c.quadraticCurveTo(hx - 20 * s, (hy + ay) / 2 + 40 * s, ax, ay - 30 * s); c.stroke(); c.setLineDash([]);
      c.save(); c.translate(ax, ay); c.scale(s, s); c.fillStyle = '#4a4e56'; c.beginPath(); c.moveTo(-6, -60); c.lineTo(6, -60); c.lineTo(6, -6); c.quadraticCurveTo(30, -4, 44, -26); c.lineTo(52, -20); c.quadraticCurveTo(36, 10, 0, 10); c.quadraticCurveTo(-36, 10, -52, -20); c.lineTo(-44, -26); c.quadraticCurveTo(-30, -4, -6, -6); c.closePath(); c.fill(); ink(c, 3); c.beginPath(); c.arc(0, -66, 9, 0, 7); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); c.restore();
      if (sy - y > 0 && d >= 1) { c.fillStyle = 'rgba(120,100,70,.5)'; for (let k = 0; k < 6; k++) { c.beginPath(); c.arc(ax + 40 * s + k * 22 * s, sy - 10 * s - hash(k) * 30 * s, (14 + k * 4) * s, 0, 7); c.fill(); } } }
    c.translate(x, y + bob); c.rotate(roll); c.scale(s, s);
    const hull = (L, H, col, bowLift = 30) => { c.fillStyle = col; c.beginPath(); c.moveTo(-L / 2, -H); c.lineTo(L / 2 + 30, -H - bowLift); c.quadraticCurveTo(L / 2, 0, L / 2 - 40, 18); c.lineTo(-L / 2 + 20, 18); c.quadraticCurveTo(-L / 2 - 6, 0, -L / 2, -H); c.closePath(); c.fill(); ink(c, 3.5);
      c.fillStyle = '#7a2a22'; c.beginPath(); c.moveTo(-L / 2 + 2, 0); c.lineTo(L / 2 - 14, 0); c.quadraticCurveTo(L / 2 - 30, 14, L / 2 - 40, 18); c.lineTo(-L / 2 + 20, 18); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(-L / 2 + 10, -H + 6, L - 20, 5); };
    const win = (x0, y0, n, dx = 22) => { c.fillStyle = '#bfe4f2'; for (let k = 0; k < n; k++) { rr(c, x0 + k * dx, y0, 14, 12, 2); c.fill(); } };
    if (kind === 'cable') { hull(560, 70, '#c8302a', 40); c.fillStyle = '#f4f4f0'; rr(c, 40, -170, 180, 104, 6); c.fill(); ink(c, 3); rr(c, 70, -220, 120, 54, 6); c.fill(); ink(c, 3); win(84, -206, 5); win(56, -150, 7); c.fillStyle = '#e8c040'; c.fillRect(120, -246, 10, 26);
      c.strokeStyle = '#3a3e46'; c.lineWidth = 9; c.beginPath(); c.moveTo(-250, -70); c.lineTo(-300, -200); c.lineTo(-210, -200); c.lineTo(-200, -70); c.stroke(); c.lineWidth = 3; c.strokeStyle = INK; c.beginPath(); c.moveTo(-255, -200); c.lineTo(-255, -100); c.stroke();
      c.fillStyle = '#3a3e46'; c.beginPath(); c.arc(300, -112, 30, 0, 7); c.fill(); ink(c, 3); c.save(); c.translate(300, -112); c.rotate(t * 2); c.strokeStyle = '#9aa0aa'; c.lineWidth = 4; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(k * 1.57) * 22, Math.sin(k * 1.57) * 22); c.stroke(); } c.restore(); c.strokeStyle = '#3a3e46'; c.lineWidth = 8; c.beginPath(); c.moveTo(270, -96); c.lineTo(240, -70); c.stroke();
      c.strokeStyle = '#1e2228'; c.lineWidth = 8; c.beginPath(); c.moveTo(325, -110); c.quadraticCurveTo(340, -40, 330, 30); c.stroke(); txt(c, 'CABLE SHIP', -60, -40, 26, '#f4f4f0', 'center', 'Oswald'); }
    else if (kind === 'tanker') { hull(820, 60, '#2a2e3a', 16); c.fillStyle = '#c8302a'; c.fillRect(-380, -64, 700, 8); c.strokeStyle = '#5a5e66'; c.lineWidth = 4; for (let k = 0; k < 9; k++) { c.beginPath(); c.moveTo(-260 + k * 60, -60); c.lineTo(-260 + k * 60, -74); c.stroke(); } c.beginPath(); c.moveTo(-270, -74); c.lineTo(260, -74); c.stroke();
      c.fillStyle = '#f0ece2'; rr(c, -400, -170, 120, 112, 4); c.fill(); ink(c, 3); win(-390, -156, 5); win(-390, -126, 5); c.fillStyle = '#3a3e46'; rr(c, -350, -210, 30, 42, 3); c.fill(); ink(c, 2.5); }
    else if (kind === 'trawler') { hull(300, 50, '#2a5a9a', 30); c.fillStyle = '#f4f4f0'; rr(c, 20, -130, 90, 82, 6); c.fill(); ink(c, 3); win(32, -114, 3, 26); c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-60, -50); c.lineTo(-60, -200); c.lineTo(-170, -60); c.stroke();
      c.strokeStyle = 'rgba(40,40,50,.8)'; c.lineWidth = 1.6; const nx = -160, ny = -40; for (let k = 0; k <= 6; k++) { c.beginPath(); c.moveTo(nx - k * 14, ny + k * 18); c.lineTo(nx - 120 - k * 4, ny + 40 + k * 22); c.stroke(); c.beginPath(); c.moveTo(nx - k * 20, ny + k * 4); c.lineTo(nx - 40 - k * 16, ny + 150); c.stroke(); } }
    else { hull(520, 60, '#2a6a4a', 24); const cc = ['#c8462e', '#2a6ab0', '#e8a83a', '#7a7e86', '#3a8a5a']; for (let k = 0; k < 7; k++) for (let j = 0; j < 2 + (k % 2); j++) { c.fillStyle = cc[(k * 3 + j) % 5]; c.fillRect(-180 + k * 52, -104 - j * 40, 50, 40); c.strokeStyle = INK; c.lineWidth = 2.4; c.strokeRect(-180 + k * 52, -104 - j * 40, 50, 40); }
      c.fillStyle = '#f0ece2'; rr(c, -250, -180, 64, 120, 4); c.fill(); ink(c, 3); win(-244, -166, 3, 20); }
    c.restore(); };
  UC.rov = (c, x, y, s = 1, t = 0, claw = 0) => { c.save(); c.translate(x, y + Math.sin(t * 2) * 5 * s); c.scale(s, s);
    for (const [bx, by] of [[-120, -50], [-120, 40]]) UC.bubbles(c, x / s - x / s + bx - 20, by, t, 4);
    c.save(); c.globalCompositeOperation = 'lighter'; for (const ly of [-34, 10]) { const g = c.createLinearGradient(120, 0, 520, 0); g.addColorStop(0, 'rgba(255,250,210,.55)'); g.addColorStop(1, 'rgba(255,250,210,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(120, ly - 6); c.lineTo(520, ly - 80); c.lineTo(520, ly + 80); c.lineTo(120, ly + 6); c.closePath(); c.fill(); } c.restore();
    c.fillStyle = '#f2c14a'; rr(c, -110, -80, 220, 110, 14); c.fill(); ink(c, 3.5); c.fillStyle = '#d89a20'; c.fillRect(-110, -12, 220, 14); c.fillStyle = '#f4f4f0'; rr(c, -60, -70, 90, 30, 6); c.fill(); ink(c, 2); txt(c, 'ROV', -15, -55, 20, '#1a1a22', 'center', 'Oswald');
    c.strokeStyle = '#3a3e46'; c.lineWidth = 7; c.strokeRect(-104, 30, 208, 40); c.fillStyle = '#2a2e34'; for (const [tx, ty] of [[-140, -50], [-140, 40], [0, -96]]) { rr(c, tx - 20, ty - 16, 40, 32, 10); c.fill(); ink(c, 2.4); c.save(); c.translate(tx, ty); c.rotate(t * 20); c.strokeStyle = '#9aa0aa'; c.lineWidth = 3; c.beginPath(); c.moveTo(-10, 0); c.lineTo(10, 0); c.stroke(); c.restore(); }
    for (const ly of [-34, 10]) { c.fillStyle = '#fffbe0'; c.beginPath(); c.arc(112, ly, 11, 0, 7); c.fill(); ink(c, 2.4); }
    c.fillStyle = '#1a2a3a'; c.beginPath(); c.arc(90, -12, 16, 0, 7); c.fill(); ink(c, 2.4); c.fillStyle = 'rgba(150,220,255,.8)'; c.beginPath(); c.arc(85, -17, 5, 0, 7); c.fill();
    c.strokeStyle = '#5a6068'; c.lineWidth = 9; c.beginPath(); c.moveTo(70, 60); c.lineTo(130, 90); c.lineTo(170, 86); c.stroke(); ink(c, 2);
    for (const sg of [1, -1]) { c.save(); c.translate(172, 86); c.rotate(sg * (.15 + claw * .5)); c.fillStyle = '#8a9098'; c.beginPath(); c.moveTo(0, sg * 3); c.quadraticCurveTo(30, sg * 10, 44, sg * -2); c.lineTo(36, sg * -4); c.quadraticCurveTo(24, sg * 2, 0, sg * -4); c.closePath(); c.fill(); ink(c, 2.4); c.restore(); }
    c.restore(); };
  UC.grapnel = (c, x, y, s = 1, t = 0) => { const sw = Math.sin(t * 1.2) * .04; c.save(); c.translate(x, y); c.rotate(sw); c.scale(s, s);
    c.strokeStyle = '#6a5a40'; c.lineWidth = 6; c.setLineDash([12, 4]); c.beginPath(); c.moveTo(0, -150); c.lineTo(0, -3000 / s); c.stroke(); c.setLineDash([]); c.beginPath(); c.arc(0, -158, 12, 0, 7); c.strokeStyle = INK; c.lineWidth = 6; c.stroke();
    c.fillStyle = '#4a4e56'; rr(c, -9, -150, 18, 160, 5); c.fill(); ink(c, 3);
    for (const [sg, k] of [[1, 1], [-1, 1], [1, .6], [-1, .6]]) { c.fillStyle = k < 1 ? '#3a3e46' : '#5a5e66'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(sg * 70 * k, 30, sg * 76 * k, -40); c.lineTo(sg * 86 * k, -36); c.lineTo(sg * 70 * k, -66); c.lineTo(sg * 60 * k, -36); c.quadraticCurveTo(sg * 56 * k, 10, 0, 18); c.closePath(); c.fill(); ink(c, 3); }
    c.restore(); };
  UC.satellite = (c, x, y, s = 1, t = 0) => { c.save(); c.translate(x, y); c.rotate(Math.sin(t * .5) * .08); c.scale(s, s);
    for (const sg of [-1, 1]) { c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(sg * 50, 0); c.lineTo(sg * 80, 0); c.stroke(); c.fillStyle = '#2a4a9a'; c.fillRect(sg > 0 ? 80 : -210, -40, 130, 80); c.strokeStyle = '#8ab4f0'; c.lineWidth = 1.5; for (let k = 1; k < 5; k++) { c.beginPath(); c.moveTo((sg > 0 ? 80 : -210) + k * 26, -40); c.lineTo((sg > 0 ? 80 : -210) + k * 26, 40); c.stroke(); } c.beginPath(); c.moveTo(sg > 0 ? 80 : -210, 0); c.lineTo(sg > 0 ? 210 : -80, 0); c.stroke(); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(sg > 0 ? 80 : -210, -40, 130, 80); }
    const g = c.createLinearGradient(-50, -50, 50, 50); g.addColorStop(0, '#f6d870'); g.addColorStop(.5, '#c8962a'); g.addColorStop(1, '#f0c050'); c.fillStyle = g; rr(c, -50, -50, 100, 100, 8); c.fill(); ink(c, 3.5);
    c.fillStyle = '#e8e8e4'; c.beginPath(); c.ellipse(0, 72, 34, 14, 0, 0, 7); c.fill(); ink(c, 2.6); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 50); c.lineTo(0, 64); c.stroke();
    c.fillStyle = Math.sin(t * 5) > 0 ? '#ff4a3a' : '#5a1010'; c.beginPath(); c.arc(30, -36, 5, 0, 7); c.fill(); c.restore(); };
  UC.laser = (c, x, y, s = 1, on = 0) => { c.save(); c.translate(x, y); c.scale(s, s);
    if (on > 0) { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createLinearGradient(0, -30, 0, 30); g.addColorStop(0, 'rgba(255,40,40,0)'); g.addColorStop(.5, `rgba(255,70,60,${on})`); g.addColorStop(1, 'rgba(255,40,40,0)'); c.fillStyle = g; c.fillRect(150, -12 - 14 * on, 700, 24 + 28 * on); c.fillStyle = `rgba(255,230,220,${on})`; c.fillRect(150, -3, 700, 6); c.restore(); }
    shadow(c, 0, 72, 150, .3); c.fillStyle = '#3a3e46'; rr(c, -130, -60, 220, 120, 12); c.fill(); ink(c, 3.5); c.fillStyle = '#5a5e66'; rr(c, -120, -50, 200, 20, 6); c.fill(); txt(c, 'LASER', -20, 18, 34, '#f2c14a', 'center', 'Oswald');
    c.fillStyle = '#f2c14a'; c.beginPath(); c.moveTo(-100, 34); c.lineTo(-84, 6); c.lineTo(-68, 34); c.closePath(); c.fill(); c.fillStyle = '#5a5e66'; rr(c, 90, -26, 40, 52, 6); c.fill(); ink(c, 3);
    c.fillStyle = '#2a2e34'; rr(c, 134, -44 + 30 * on, 18, 88 - 60 * on, 3); c.fill(); ink(c, 2.4); c.fillStyle = '#1a1a1e'; rr(c, 134, -48, 18, 10, 2); c.fill(); rr(c, 134, 38, 18, 10, 2); c.fill();
    c.fillStyle = on > 0 ? '#4ae060' : '#5a1a1a'; c.beginPath(); c.arc(60, -40, 6, 0, 7); c.fill(); c.restore(); };
  UC.wave = (c, x0, x1, y, amp, t, o = {}) => { const len = o.len ?? 160, ph = (o.phase ?? 0) * 6.283 - t * 4, rot = o.rot ?? 0, col = o.col || '#ffde3a', w = o.w ?? 6; c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
    const pts = (scale, tilt) => { c.beginPath(); for (let xx = x0; xx <= x1; xx += 4) { const a = (xx - x0) / len * 6.283 + ph, u = (xx - x0) / (x1 - x0), tw = Math.cos(rot * Math.PI / 2 * u * 2); const v = Math.sin(a) * amp * scale * (tilt ? Math.sin(rot * Math.PI / 2 * u * 2) * .45 : tw); xx === x0 ? c.moveTo(xx + (tilt ? v * .5 : 0), y + v) : c.lineTo(xx + (tilt ? v * .5 : 0), y + v); } };
    c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 2; c.setLineDash([8, 8]); c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); c.setLineDash([]);
    if (rot > 0) { pts(1, true); c.strokeStyle = sh(col, -.3); c.globalAlpha = .7; c.lineWidth = w * .7; c.stroke(); c.globalAlpha = 1; }
    pts(1, false); c.strokeStyle = INK; c.lineWidth = w + 4; c.stroke(); c.strokeStyle = col; c.lineWidth = w; c.stroke(); c.restore(); };
  UC.spectrum = (c, x, y, w, marker = null) => { const h = 70, vw = w * .75; c.save(); const g = c.createLinearGradient(x, 0, x + vw, 0); ['#7a2aff', '#2a5aff', '#20c8f0', '#30d050', '#f0e030', '#ff9a20', '#ff2a2a'].forEach((cc, i) => g.addColorStop(i / 6, cc)); c.fillStyle = g; c.fillRect(x, y, vw, h);
    const g2 = c.createLinearGradient(x + vw, 0, x + w, 0); g2.addColorStop(0, '#8a1010'); g2.addColorStop(1, '#1a0606'); c.fillStyle = g2; c.fillRect(x + vw, y, w - vw, h); c.strokeStyle = 'rgba(255,255,255,.3)'; c.setLineDash([6, 6]); c.lineWidth = 2; c.beginPath(); c.moveTo(x + vw, y - 10); c.lineTo(x + vw, y + h + 10); c.stroke(); c.setLineDash([]);
    c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(x, y, w, h); txt(c, 'VISIBLE LIGHT', x + vw / 2, y + h + 32, 30, '#ffffff', 'center', 'Oswald'); txt(c, 'INFRARED', x + vw + (w - vw) / 2, y + h + 32, 30, '#ff7a6a', 'center', 'Oswald');
    if (marker != null) { const mx = x + marker * w; c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(mx, y - 4); c.lineTo(mx - 16, y - 30); c.lineTo(mx + 16, y - 30); c.closePath(); c.fill(); ink(c, 2.5); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(mx, y); c.lineTo(mx, y + h); c.stroke(); }
    c.restore(); };
  UC.splicer = (c, x, y, w, h, t, align = 0) => { const a = cl(align); c.save(); shadow(c, x + w / 2, y + h + 30, w * .55, .3); c.fillStyle = '#2a2e36'; rr(c, x - 24, y - 24, w + 48, h + 70, 20); c.fill(); ink(c, 3.5);
    c.fillStyle = '#0a1a26'; rr(c, x, y, w, h, 8); c.fill(); c.save(); rr(c, x, y, w, h, 8); c.clip(); c.strokeStyle = 'rgba(80,200,255,.12)'; c.lineWidth = 1; for (let k = 0; k < w; k += 40) { c.beginPath(); c.moveTo(x + k, y); c.lineTo(x + k, y + h); c.stroke(); } for (let k = 0; k < h; k += 40) { c.beginPath(); c.moveTo(x, y + k); c.lineTo(x + w, y + k); c.stroke(); }
    const cy = y + h / 2, gap = (1 - ease(a)) * w * .3, off = (1 - ease(a)) * h * .12, fh = h * .14;
    for (const [sg, dy] of [[-1, -off], [1, off]]) { const ex = x + w / 2 + sg * gap / 2; c.fillStyle = '#bfe4f2'; c.fillRect(sg < 0 ? x : ex, cy + dy - fh / 2, sg < 0 ? ex - x : x + w - ex, fh); c.fillStyle = '#ffffff'; c.fillRect(sg < 0 ? x : ex, cy + dy - fh * .15, sg < 0 ? ex - x : x + w - ex, fh * .3); }
    if (a >= 1) { const f = .6 + .4 * Math.sin(t * 40); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x + w / 2, cy, 0, x + w / 2, cy, h * .45); g.addColorStop(0, `rgba(255,255,255,${f})`); g.addColorStop(.25, `rgba(160,200,255,${.8 * f})`); g.addColorStop(1, 'rgba(80,120,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(x + w / 2, cy, h * .45, 0, 7); c.fill();
      c.strokeStyle = `rgba(220,230,255,${f})`; c.lineWidth = 3; c.beginPath(); c.moveTo(x + w / 2, y + 10); for (let k = 1; k < 8; k++) c.lineTo(x + w / 2 + (hash(k + Math.floor(t * 30)) - .5) * 30, y + 10 + k * (cy - y - 10) / 8); c.stroke(); c.globalCompositeOperation = 'source-over'; }
    c.restore(); txt(c, `ALIGN ${(a * 100).toFixed(1)}%`, x + 16, y + 30, 26, a >= 1 ? '#4ae060' : '#f2c14a', 'left', 'Oswald'); txt(c, a >= 1 ? 'FUSING' : 'SPLICER', x + w - 16, y + 30, 26, '#8ad0f0', 'right', 'Oswald');
    c.fillStyle = '#4a4e56'; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(x + w / 2 - 60 + k * 60, y + h + 24, 10, 0, 7); c.fill(); ink(c, 2); } c.restore(); };
  const LAND = [[-100, 40, .9, .6], [-80, 15, .5, .8], [-60, -15, .45, .9], [15, 50, .8, .45], [20, 5, .55, .9], [80, 50, 1.2, .55], [100, 30, .7, .5], [135, -25, .55, .4], [-40, 72, .5, .25]];
  const ROUTES = [[[-75, 40], [-5, 50]], [[-75, 35], [-10, 38], [10, 40]], [[-120, 35], [-160, 25], [140, 35]], [[10, 37], [35, 28], [55, 15], [75, 10], [105, 2]], [[-70, -10], [-35, -8], [10, -20], [20, -34]], [[-80, 25], [-60, 10], [-45, -20]], [[115, -32], [125, -10], [140, 30]], [[-150, 20], [175, -20], [150, -30]]];
  UC.globe = (c, x, y, r, t = 0, o = {}) => { const spin = o.spin ?? t * .25, draw = o.draw ?? 1, D = Math.PI / 180, tilt = .35;
    const pr = (lon, lat) => { const L = lon * D + spin, la = lat * D, x3 = Math.cos(la) * Math.sin(L), y3 = Math.sin(la), z3 = Math.cos(la) * Math.cos(L); const yy = y3 * Math.cos(tilt) - z3 * Math.sin(tilt) * 0, zz = z3; return [x + x3 * r, y - yy * r, zz]; };
    c.save(); const g = c.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r); g.addColorStop(0, '#3aa0e0'); g.addColorStop(1, '#123a7a'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip();
    for (const [lon, lat, sx, sy] of LAND) { c.fillStyle = '#4aa860'; c.strokeStyle = '#2a6a3a'; c.lineWidth = 2; c.beginPath(); let first = true; for (let k = 0; k <= 16; k++) { const a = k / 16 * 6.283, p = pr(lon + Math.cos(a) * 30 * sx * (1 + .2 * Math.sin(a * 3 + lon)), lat + Math.sin(a) * 30 * sy); if (p[2] < 0) continue; first ? c.moveTo(p[0], p[1]) : c.lineTo(p[0], p[1]); first = false; } c.closePath(); c.fill(); c.stroke(); }
    c.lineCap = 'round'; const pathOn = (pts, frac, col, lw) => { let prev = null; const N = 40 * (pts.length - 1), M = Math.floor(N * frac); for (let i = 0; i <= M; i++) { const sg = Math.min(pts.length - 2, Math.floor(i / 40)), u = i / 40 - sg, lon = pts[sg][0] + (pts[sg + 1][0] - pts[sg][0] + (Math.abs(pts[sg + 1][0] - pts[sg][0]) > 180 ? -Math.sign(pts[sg + 1][0] - pts[sg][0]) * 360 : 0)) * u, lat = pts[sg][1] + (pts[sg + 1][1] - pts[sg][1]) * u, p = pr(lon, lat);
        if (prev && p[2] > 0 && prev[2] > 0) { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.moveTo(prev[0], prev[1]); c.lineTo(p[0], p[1]); c.stroke(); } prev = p; } };
    if (draw > 0) ROUTES.forEach((R, i) => pathOn(R, cl(draw * ROUTES.length - i * .6, 0, 1), ['#ffde3a', '#ff6a4a', '#4af0e0', '#ff8ad0', '#ffffff', '#ffb040', '#8aff6a', '#ffde3a'][i], Math.max(2, r * .012)));
    c.restore();
    if (o.laps) { const n = o.laps, lp = o.lapP ?? n * draw, M = Math.floor(lp * 120); let prev = null; for (let i = 0; i <= M; i++) { const th = i / 120 * 6.283, lat = -70 + 140 * (i / (n * 120)), lon = th / D, L = lon * D + spin * 0 + t * .0, x3 = Math.cos(lat * D) * Math.sin(L), z3 = Math.cos(lat * D) * Math.cos(L), p = [x + x3 * r * 1.03, y - Math.sin(lat * D) * r * 1.03, z3];
        if (prev) { c.strokeStyle = p[2] > 0 ? '#ffde3a' : 'rgba(255,222,58,.25)'; c.lineWidth = p[2] > 0 ? Math.max(3, r * .02) : 2; c.beginPath(); c.moveTo(prev[0], prev[1]); c.lineTo(p[0], p[1]); c.stroke(); } prev = p; }
      if (prev) { c.fillStyle = '#fff'; c.beginPath(); c.arc(prev[0], prev[1], Math.max(5, r * .025), 0, 7); c.fill(); } }
    const hl = c.createRadialGradient(x - r * .4, y - r * .45, 0, x - r * .4, y - r * .45, r * .6); hl.addColorStop(0, 'rgba(255,255,255,.3)'); hl.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = hl; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.beginPath(); c.arc(x, y, r, 0, 7); ink(c, Math.max(3, r * .015)); c.restore(); };
  UC.bubbles = (c, x, y, t, n = 8) => { c.save(); for (let i = 0; i < n; i++) { const p = ((t * .5 + hash(i) ) % 1), yy = y - p * 260, xx = x + Math.sin(t * 3 + i * 2) * 10 * p + (hash(i + 3) - .5) * 20, r = 3 + hash(i + 5) * 7;
      c.globalAlpha = 1 - p; c.strokeStyle = 'rgba(220,250,255,.9)'; c.lineWidth = 2; c.beginPath(); c.arc(xx, yy, r, 0, 7); c.stroke(); c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.arc(xx - r * .35, yy - r * .35, r * .25, 0, 7); c.fill(); } c.restore(); };
  UC.snow = (c, t, n = 80) => { c.save(); for (let i = 0; i < n; i++) { const xx = (hash(i) * 1920 + Math.sin(t * .3 + i) * 30 + t * 6) % 1920, yy = (hash(i + 99) * 1080 + t * (8 + hash(i + 7) * 14)) % 1080, r = .8 + hash(i + 3) * 2.2; c.fillStyle = `rgba(220,240,235,${.25 + hash(i + 5) * .4})`; c.beginPath(); c.arc(xx, yy, r, 0, 7); c.fill(); } c.restore(); };
  UC.marine = (c, t, n = 8) => { c.save(); for (let i = 0; i < n; i++) { const sp = 30 + hash(i) * 50, dir = hash(i + 4) > .3 ? 1 : -1, xx = ((hash(i + 1) * 2200 + dir * t * sp) % 2200 + 2200) % 2200 - 140, yy = 120 + hash(i + 2) * 760 + Math.sin(t + i) * 10, sz = 10 + hash(i + 3) * 16;
      c.save(); c.translate(xx, yy); c.scale(dir, 1); c.fillStyle = `rgba(20,60,70,${.35 + hash(i + 6) * .3})`; c.beginPath(); c.ellipse(0, 0, sz, sz * .4, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-sz * .8, 0); c.lineTo(-sz * 1.5, -sz * .4 * (1 + .3 * Math.sin(t * 8 + i))); c.lineTo(-sz * 1.5, sz * .4); c.closePath(); c.fill(); c.restore(); } c.restore(); };
  UC.godrays = (c, t, a = .5) => { c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 7; i++) { const x0 = 200 + i * 260 + Math.sin(t * .4 + i * 1.3) * 60, w = 60 + hash(i) * 90, al = a * (.12 + .1 * Math.sin(t * .6 + i * 2)); const g = c.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, `rgba(200,250,240,${al})`); g.addColorStop(1, 'rgba(200,250,240,0)'); c.fillStyle = g;
      c.beginPath(); c.moveTo(x0, -10); c.lineTo(x0 + w, -10); c.lineTo(x0 + w * 2.6 - 300, 1080); c.lineTo(x0 - 300 + w * .4, 1080); c.closePath(); c.fill(); } c.restore(); };
  const fishOne = (c, x, y, sz, t, col) => { c.save(); c.translate(x, y); c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, sz, sz * .45, 0, 0, 7); c.fill(); ink(c, 1.6); const tw = Math.sin(t * 10) * .3; c.beginPath(); c.moveTo(-sz * .85, 0); c.lineTo(-sz * 1.5, -sz * .5 + tw * sz); c.lineTo(-sz * 1.5, sz * .5 + tw * sz); c.closePath(); c.fill(); ink(c, 1.6); c.fillStyle = '#fff'; c.beginPath(); c.arc(sz * .5, -sz * .1, sz * .16, 0, 7); c.fill(); c.fillStyle = INK; c.beginPath(); c.arc(sz * .55, -sz * .1, sz * .08, 0, 7); c.fill(); c.restore(); };
  UC.fish = (c, x, y, s = 1, t = 0, n = 12) => { c.save(); c.translate(x, y); c.scale(s, s); for (let i = 0; i < n; i++) { const a = i * 2.399, d = Math.sqrt(i / n) * 140, fx = Math.cos(a) * d * 1.4 + Math.sin(t * 1.5 + i) * 8, fy = Math.sin(a) * d * .6 + Math.cos(t * 1.2 + i) * 6; fishOne(c, fx, fy, 18 + hash(i) * 8, t + i * .3, ['#f2c14a', '#ff8a4a', '#8ad0f0'][i % 3]); } c.restore(); };
  UC.shark = (c, x, y, s = 1, t = 0, bite = 0) => { const ouch = bite >= 1, wob = ouch ? Math.sin(t * 30) * .05 : 0, sw = Math.sin(t * 4) * .18; c.save(); c.translate(x, y); c.rotate(wob); c.scale(s, s);
    c.fillStyle = '#7a8ea0'; c.save(); c.translate(-220, -10); c.rotate(sw); c.beginPath(); c.moveTo(20, 0); c.lineTo(-70, -80); c.quadraticCurveTo(-40, 0, -60, 70); c.closePath(); c.fill(); ink(c, 3); c.restore();
    c.beginPath(); c.moveTo(-60, -60); c.quadraticCurveTo(-30, -150, 30, -158); c.quadraticCurveTo(10, -100, 40, -60); c.closePath(); c.fill(); ink(c, 3);
    const jaw = bite * 50; c.beginPath(); c.moveTo(-230, -10); c.quadraticCurveTo(-100, -90, 120, -64); c.quadraticCurveTo(250, -50, 270, 0); c.lineTo(170, 8); c.lineTo(170, 14); c.quadraticCurveTo(0, 90, -230, -10); c.closePath(); c.fill(); ink(c, 3.5);
    c.fillStyle = '#e8eef2'; c.beginPath(); c.moveTo(-200, 6); c.quadraticCurveTo(0, 80, 170, 14); c.quadraticCurveTo(0, 52, -200, 6); c.fill();
    c.save(); c.translate(170, 12); c.rotate(bite * .35); c.fillStyle = '#7a8ea0'; c.beginPath(); c.moveTo(0, 0); c.lineTo(90, -8); c.quadraticCurveTo(80, 20, 0, 34); c.closePath(); c.fill(); ink(c, 3); c.fillStyle = '#fff'; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(10 + k * 16, -4 + k * -1); c.lineTo(18 + k * 16, -18 + k * 0); c.lineTo(26 + k * 16, -5); c.closePath(); c.fill(); } c.restore();
    if (bite > .05) { c.fillStyle = '#5a1a2a'; c.beginPath(); c.moveTo(170, 10); c.lineTo(262, 2); c.lineTo(250, 10 + jaw * .3); c.closePath(); c.fill(); }
    c.fillStyle = '#fff'; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(180 + k * 16, 8); c.lineTo(188 + k * 16, 22); c.lineTo(196 + k * 16, 8); c.closePath(); c.fill(); }
    c.fillStyle = '#6a7e90'; c.beginPath(); c.moveTo(-10, 30); c.lineTo(-70, 100); c.lineTo(40, 36); c.closePath(); c.fill(); ink(c, 2.6); c.strokeStyle = '#5a6e80'; c.lineWidth = 3; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(90 + k * 14, -30); c.quadraticCurveTo(84 + k * 14, -10, 90 + k * 14, 10); c.stroke(); }
    if (ouch) { c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(178, -48); c.lineTo(198, -36); c.moveTo(198, -48); c.lineTo(178, -36); c.stroke(); c.save(); c.translate(250, -110); c.rotate(t * 3); c.fillStyle = '#ffde3a'; c.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5, r2 = k % 2 ? 14 : 34; c.lineTo(Math.cos(a) * r2, Math.sin(a) * r2); } c.closePath(); c.fill(); ink(c, 2.6); c.restore(); }
    else { c.fillStyle = '#fff'; c.beginPath(); c.arc(188, -42, 11, 0, 7); c.fill(); ink(c, 2); c.fillStyle = INK; c.beginPath(); c.arc(192, -42, 5, 0, 7); c.fill(); }
    c.restore(); };
  UC.toll = (c, x, y, s = 1, down = 0) => { const a = -Math.PI / 2 * (1 - ease(cl(down))); c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#e8742a'; c.beginPath(); c.ellipse(0, 0, 70, 22, 0, 0, Math.PI); c.lineTo(-70, -10); c.lineTo(70, -10); c.closePath(); c.fill(); ink(c, 3); c.fillStyle = '#f4f4f0'; rr(c, -16, -200, 32, 196, 4); c.fill(); ink(c, 3); c.fillStyle = '#c8302a'; for (let k = 0; k < 4; k++) c.fillRect(-16, -190 + k * 48, 32, 22);
    c.save(); c.translate(0, -180); c.rotate(a); for (let k = 0; k < 10; k++) { c.fillStyle = k % 2 ? '#f4f4f0' : '#d8262a'; c.fillRect(10 + k * 61, -12, 61, 24); } c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(10, -12, 610, 24); c.fillStyle = '#f2c14a'; rr(c, 220, 16, 150, 54, 8); c.fill(); ink(c, 3); txt(c, 'TOLL', 295, 44, 36, '#1a1a22', 'center', 'Anton'); c.restore();
    c.fillStyle = '#3a3e46'; c.beginPath(); c.arc(0, -180, 18, 0, 7); c.fill(); ink(c, 3); c.restore(); };
  UC.pauseSign = (c, x, y, s = 1) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.arc(6, 8, 90, 0, 7); c.fill(); c.fillStyle = '#f2c14a'; c.beginPath(); c.arc(0, 0, 90, 0, 7); c.fill(); ink(c, 5); c.fillStyle = '#1a1a22'; rr(c, -36, -46, 24, 92, 6); c.fill(); rr(c, 12, -46, 24, 92, 6); c.fill(); c.restore(); };
  UC.ladder = (c, x, y, steps, t = 1, o = {}) => { const W = o.w ?? 900, H = o.rowH ?? 90, mx = Math.max(...steps.map(s2 => o.log ? Math.log10(s2.v + 1) : s2.v)); c.save();
    steps.forEach((st, i) => { const k = ease(cl(t * (steps.length + 1) - i * .8)), v = o.log ? Math.log10(st.v + 1) : st.v, bw = Math.max(8, (W - 260) * v / mx * k), yy = y + i * H;
      txt(c, st.label, x + 240, yy + H * .4, H * .32, '#ffffff', 'right', 'Oswald'); c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, x + 262, yy + H * .12 + 6, bw, H * .56, 10); c.fill(); c.fillStyle = st.col || ['#4af0e0', '#ffde3a', '#ff8a4a', '#ff4a6a', '#a07aff'][i % 5]; rr(c, x + 256, yy + H * .12, bw, H * .56, 10); c.fill(); ink(c, 3);
      if (st.txt && k > .6) txt(c, st.txt, x + 270 + bw, yy + H * .4, H * .3, '#ffffff', 'left', 'Anton'); }); c.restore(); };
  return UC;
})();
