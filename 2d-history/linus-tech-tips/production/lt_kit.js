// Linus Tech Tips (LT) kit: cast + props for "Trust Me, Bro: How Linus Tech Tips Lost Its Fans". Loaded after wn_kit.js and jd_kit.js. window.LT.
// All people are stylised Gumball-rig stand-ins: NO likeness of real people, no real logos (LTT, Gamers Nexus, Billet Labs, Honey, Dassault = plain text only, our font).
// CAST (each returns { look }; spread into a figure: { x, y, s, ...LT.LINUS(), pose, mood, t }):
//   LT.LINUS(v)      the presenter. v 'adult' (default: short swept brown hair, light stubble, grey hoodie, jeans), 'tee' (black tee), 'young' (2008: younger, no stubble, blue hoodie, scale .95)
//   LT.STAFF(k)      company staff (k cycles: camera op in black tee, woman in company-red hoodie, man in flannel, woman with headset)
//   LT.LABTECH(k)    test-lab technician: white lab coat over tee, lanyard
//   LT.STEVE()       long-haired hardware reviewer (stylised): long dark hair, black tee, dark jeans
//   LT.FELIX()       small British start-up founder: short ginger hair, beard, navy work apron
//   LT.MEGALAG()     YouTuber in a dark-green hoodie and beanie
//   LT.ROSSMAN()     repair-shop campaigner: shaved head, full dark beard, black tee
//   LT.BUYER()       suited investor, slicked hair
//   LT.MANAGER(k)    office manager in shirt + lanyard
//   LT.VISITOR(k)    expo visitor in a gamer tee (= WN.VIEWER)
//   LT.AUCTIONEER()  = WN.AUCTIONEER(); LT.LAWYER(k) = WN.LAWYER(k)
// PROPS (written by the kit agent below the cast; until then they are no-op stubs, so code against the API):
//   LT.meter(c, x, y, s, v, t, glow)        THE TRUST METER: chunky analogue gauge, x,y = CENTRE (~260x200 at s 1); v 0..1 needle (1 full, green; 0 empty, red), t time for needle jitter. Label 'TRUST'.
//   LT.meterHUD(c, lt, v0, v1, t0, d)   screen-space meter top-right (x 1720, y 150, s .8): needle eases v0 -> v1 from t0 over d s with a wobble, red flash when it drops
//   LT.jet(c, x, y, s, t, roll)         white 1990s business jet, side view, nose to the RIGHT, bottom-centre at wheels; ~1500 px long at s 1 (real ~20 m: at s 1 a 600 px standing person is to scale); t spins wheels / blinks lights; roll 0..1 retracts nothing, just gear bounce
//   LT.backpack(c, x, y, s, rot)        grey tech backpack (no logo), bottom-centre, ~140x190 at s 1
//   LT.tshirt(c, x, y, s, text)         grey T-shirt on a hanger, CENTRE; text printed on chest (e.g. 'TRUST ME BRO')
//   LT.waterblock(c, x, y, s, glint)    shiny copper GPU water block, CENTRE, ~260x120 at s 1, glint 0..1
//   LT.gpu(c, x, y, s, fans, t)         graphics card, CENTRE, ~320x130 at s 1; with t: fans 0..1 = spin speed (blades turn fans*t*30 rad, >.5 blurs); without t: fans = rotation phase
//   LT.mouse(c, x, y, s, film)          gaming mouse top view, CENTRE, film 0..1 plastic film on the feet (shown as a peeling clear sheet)
//   LT.cheque(c, x, y, s, amount, rot)  big cheque, CENTRE, amount string like '$100,000,000'
//   LT.browser(c, x, y, s, title, body) browser window UI overlay, TOP-LEFT, ~900x560 at s 1; title string; body(c,w,h) draws content
//   LT.tag(c, x, y, s, text, col)       small affiliate tag / label pill, CENTRE (col default '#2fa8c8')
//   LT.quote(c, x, y, s, text, who, t)  quote card (cream paper, big quote marks, attribution line), CENTRE, ~760 wide at s 1, t 0..1 pop-in
//   LT.trustStamp(c, x, y, s, t)        = JD.stamp(c, x, y, s, 'TRUST ME, BRO', t)
// Re-use from JD/WN kits: JD.post (social post card), JD.counter (rolling numbers), JD.stamp, JD.briefcase, WN.phone, WN.heart.
window.LT = (() => {
  const LT = {}, INK = '#1a1a22';
  const L = (o, add) => { const r = JSON.parse(JSON.stringify(o)); if (add) { if (add.look) Object.assign(r.look, add.look); if (add.wn) r.look.wn = Object.assign({}, r.look.wn || {}, add.wn); if (add.pr) r.look.pr = Object.assign({}, r.look.pr || {}, add.pr); } return r; };
  LT.LINUS = (v = 'adult') => { const b = WN.SEAN('adult');
    if (v === 'young') return L(b, { look: { hair: 'swept', hairCol: '#6a4a2a', top: 'hoodie', topCol: '#2f5ab0', inner: '#2f5ab0', innerStripe: '#244a90', bareArms: false, seed: 1001 }, wn: { scale: .95 }, pr: { stubble: null } });
    if (v === 'tee') return L(b, { look: { hair: 'swept', hairCol: '#6a4a2a', top: 'tee', topCol: '#202024', inner: '#202024', bareArms: true, seed: 1002 } });
    return L(b, { look: { hair: 'swept', hairCol: '#6a4a2a', top: 'hoodie', topCol: '#7a7e86', inner: '#7a7e86', innerStripe: '#6a6e76', bareArms: false, legs: '#2a3a5a', seed: 1000 } }); };
  LT.STAFF = (k = 0) => [() => L(WN.VIEWER(4), { look: { top: 'tee', topCol: '#16161a', inner: '#16161a', hair: 'short', hairCol: '#1d1712', skin: '#c99068', seed: 1010 } }),
    () => L(WN.VIEWER(1), { look: { top: 'hoodie', topCol: '#d8402a', inner: '#d8402a', bareArms: false, seed: 1011 } }),
    () => L(WN.COLLECTOR(3), { look: { seed: 1012 } }),
    () => L(WN.CREATOR(1), { look: { topCol: '#3a6a8a', inner: '#3a6a8a', seed: 1013 } })][k % 4]();
  LT.LABTECH = (k = 0) => L(WN.LEISER(), { look: { topCol: '#f4f4f2', inner: '#9ac0e0', skin: ['#f2c6a0', '#c99068', '#8a5a3a'][k % 3], hair: 'short', hairCol: ['#2a1a12', '#5a3a20', '#141010'][k % 3], seed: 1020 + k }, wn: { tweed: false, beard: null, lanyard: '#2fa8c8' } });
  LT.STEVE = () => L(WN.VIEWER(2), { look: { hair: 'long', hairCol: '#1d1712', top: 'tee', topCol: '#141418', inner: '#141418', legs: '#22262e', skin: '#f2c6a0', seed: 1030 } });
  LT.FELIX = () => L(WN.PACKER(), { look: { hair: 'short', hairCol: '#b85a2a', skin: '#f6d0b0', topCol: '#4a5a6a', inner: '#4a5a6a', seed: 1040 }, wn: { apron: '#1e2a48', beard: 'short', beardCol: '#a8502a' } });
  LT.MEGALAG = () => L(WN.CREATOR(0), { look: { topCol: '#2a5a3a', inner: '#2a5a3a', innerStripe: '#1e4a2e', seed: 1050 } });
  LT.ROSSMAN = () => L(WN.PACKER(), { look: { hair: 'bald', hairCol: '#141010', skin: '#f0c6a4', topCol: '#16161a', inner: '#16161a', seed: 1060 }, wn: { apron: null, beard: 'short', beardCol: '#2a1a12' } });
  LT.BUYER = () => L(WN.LAWYER(0), { look: { hair: 'swept', hairCol: '#141010', topCol: '#2a2a34', seed: 1070 } });
  LT.MANAGER = (k = 0) => L(WN.OFFICIAL(1), { look: { topCol: ['#e8e8e4', '#bcd0e8'][k % 2], skin: ['#f2c6a0', '#c99068'][k % 2], hair: 'swept', hairCol: ['#8a8a8e', '#141010'][k % 2], seed: 1080 + k } });
  LT.VISITOR = (k = 0) => WN.VIEWER(k + 5);
  LT.AUCTIONEER = () => WN.AUCTIONEER(); LT.LAWYER = (k) => WN.LAWYER(k);
  // ---- PROPS ----
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const T = (c, s, x, y, px, col, al = 'left', f = 'Anton') => { c.font = `${px}px ${f}`; c.fillStyle = col; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(s, x, y); };
  const fit = (c, s, maxW, px, f = 'Anton') => { c.font = `${px}px ${f}`; const w = c.measureText(s).width; return w > maxW ? px * maxW / w : px; };
  const shadow = (c, x, y, rx, ry, a = .3) => { c.fillStyle = `rgba(0,0,0,${a})`; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); };
  const clamp = v => Math.max(0, Math.min(1, v));
  const mix = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`; };
  const trustCol = v => v > .5 ? mix('#f2c14a', '#3fae4a', (v - .5) * 2) : mix('#d8262a', '#f2c14a', v * 2);
  // THE TRUST METER: centre x,y; ~260x200
  LT.meter = (c, x, y, s, v = 1, t = 0, glow = 0) => { v = clamp(v); c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round';
    c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -122, -88, 260, 200, 26); c.fill();
    if (glow > 0) { c.save(); c.shadowColor = `rgba(255,40,30,${glow})`; c.shadowBlur = 50; c.fillStyle = `rgba(255,40,30,${.6 * glow})`; rr(c, -134, -104, 268, 208, 30); c.fill(); c.restore(); }
    const bg = c.createLinearGradient(0, -100, 0, 100); bg.addColorStop(0, '#4a4e58'); bg.addColorStop(1, '#25272e'); c.fillStyle = bg; rr(c, -130, -100, 260, 200, 26); c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke();
    c.fillStyle = 'rgba(255,255,255,.12)'; rr(c, -118, -90, 236, 18, 9); c.fill();
    for (const [sx, sy] of [[-112, -82], [112, -82], [-112, 82], [112, 82]]) { c.fillStyle = '#8a8e98'; c.beginPath(); c.arc(sx, sy, 6, 0, 7); c.fill(); c.lineWidth = 2; c.stroke(); c.beginPath(); c.moveTo(sx - 4, sy); c.lineTo(sx + 4, sy); c.stroke(); }
    const cy = 38, R0 = 104; c.fillStyle = '#f6f0de'; c.beginPath(); c.arc(0, cy, R0, Math.PI, 0); c.closePath(); c.fill(); c.lineWidth = 5; c.stroke();
    for (let i = 0; i < 40; i++) { const a0 = Math.PI + i / 40 * Math.PI, a1 = Math.PI + (i + 1.05) / 40 * Math.PI; c.strokeStyle = trustCol(i / 39); c.lineWidth = 18; c.beginPath(); c.arc(0, cy, 82, a0, a1); c.stroke(); }
    c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.arc(0, cy, 91, Math.PI, 0); c.stroke(); c.beginPath(); c.arc(0, cy, 73, Math.PI, 0); c.stroke();
    for (let i = 0; i <= 10; i++) { const a = Math.PI + i / 10 * Math.PI, r1 = i % 5 ? 64 : 58; c.lineWidth = i % 5 ? 2 : 3.5; c.beginPath(); c.moveTo(Math.cos(a) * 72, cy + Math.sin(a) * 72); c.lineTo(Math.cos(a) * r1, cy + Math.sin(a) * r1); c.stroke(); }
    T(c, '0', -50, cy - 8, 16, INK, 'center', 'Oswald'); T(c, '100', 48, cy - 8, 16, INK, 'center', 'Oswald');
    const jit = Math.sin(t * 23) * .012 + Math.sin(t * 7.1) * .008, a = Math.PI + clamp(v + jit) * Math.PI;
    c.save(); c.translate(0, cy); c.rotate(a); c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.moveTo(-14, 7); c.lineTo(96, 4); c.lineTo(-14, 13); c.fill();
    c.fillStyle = '#d8262a'; c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-18, -6); c.lineTo(94, 0); c.lineTo(-18, 6); c.closePath(); c.fill(); c.stroke(); c.restore();
    c.fillStyle = '#2a2c34'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(0, cy, 14, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#9aa0aa'; c.beginPath(); c.arc(-3, cy - 3, 5, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.moveTo(-96, cy - 6); c.quadraticCurveTo(-90, cy - 90, -10, cy - 100); c.quadraticCurveTo(-70, cy - 80, -76, cy - 6); c.closePath(); c.fill();
    c.fillStyle = '#16161c'; rr(c, -64, 58, 128, 34, 8); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); T(c, 'TRUST', 0, 76, 28, '#f6f0de', 'center');
    c.fillStyle = trustCol(v); c.beginPath(); c.arc(-96, 75, 8, 0, 7); c.fill(); c.lineWidth = 2; c.stroke();
    c.restore(); };
  // screen-space HUD meter: eases v0 -> v1 from t0 over d, overshoot wobble, red glow when dropping
  LT.meterHUD = (c, lt, v0 = 1, v1 = 1, t0 = 0, d = 1) => { const K = window.KIT, Ez = (K && K.E) || {}; const io = Ez.io || (u => u * u * (3 - 2 * u));
    const u = lt < t0 ? 0 : K ? K.seg(lt, t0, t0 + d) : clamp((lt - t0) / d); let v = v0 + (v1 - v0) * io(u);
    const after = lt - t0 - d; if (after > 0) v += (v1 - v0) * .1 * Math.sin(after * 16) * Math.exp(-after * 4.5);
    else if (u > 0) v += (v1 - v0) * .06 * Math.sin(u * Math.PI);
    let glow = 0; if (v1 < v0 && lt >= t0) { const g = lt - t0; glow = g < d + .9 ? Math.min(1, g * 5) * (1 - clamp((g - d) / .9)) * (.65 + .35 * Math.sin(g * 18)) : 0; }
    c.save(); K ? K.screen(c) : c.setTransform(1, 0, 0, 1, 0, 0); LT.meter(c, 1720, 150, .8, v, lt, glow); c.restore(); };
  // white 1990s three-engine business jet, nose right, bottom-centre at wheels, ~1500 long at s 1
  LT.jet = (c, x, y, s, t = 0, roll = 0) => { c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round'; c.lineCap = 'round';
    shadow(c, 0, 4, 720, 26, .28);
    const bob = -roll * 7 * Math.abs(Math.sin(t * 8)), WH = 30;
    // landing gear (drawn before body)
    const gear = (gx, len, twin) => { c.strokeStyle = INK; c.lineWidth = 5; c.fillStyle = '#9aa0aa'; rr(c, gx - 8, -WH - len + bob, 16, len, 4); c.fill(); c.stroke(); c.fillStyle = '#c8ccd2'; rr(c, gx - 5, -WH - len * .45 + bob, 10, len * .45, 3); c.fill(); c.lineWidth = 3; c.stroke();
      c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(gx, -WH - len * .7 + bob); c.lineTo(gx + (twin ? -34 : 30), -WH - len + 6 + bob); c.stroke();
      for (const dx of twin ? [-14, 14] : [0]) { c.save(); c.translate(gx + dx, -WH); c.fillStyle = '#1c1c22'; c.beginPath(); c.arc(0, 0, WH, 0, 7); c.fill(); c.lineWidth = 5; c.stroke();
        c.fillStyle = '#a8aeb8'; c.beginPath(); c.arc(0, 0, 15, 0, 7); c.fill(); c.lineWidth = 3; c.stroke(); c.rotate(t * 9); c.strokeStyle = '#4a4e58'; c.lineWidth = 3.5; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(k * 1.2566) * 14, Math.sin(k * 1.2566) * 14); c.stroke(); }
        c.fillStyle = '#2a2a30'; c.beginPath(); c.arc(0, 0, 4, 0, 7); c.fill(); c.restore(); } };
    gear(560, 112, false); gear(-110, 105, true);
    c.save(); c.translate(0, bob);
    const yT = -330, yB = -150, yM = (yT + yB) / 2;
    // far wing hint
    c.fillStyle = '#c4c8d0'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-180, yB + 18); c.lineTo(-300, yB + 4); c.lineTo(-250, yB - 2); c.lineTo(120, yB + 10); c.closePath(); c.fill(); c.stroke();
    // vertical fin
    const fin = c.createLinearGradient(0, -760, 0, yT); fin.addColorStop(0, '#e6e8ee'); fin.addColorStop(1, '#f8f8fa'); c.fillStyle = fin; c.lineWidth = 6;
    c.beginPath(); c.moveTo(-500, yT + 8); c.quadraticCurveTo(-560, -500, -640, -650); c.lineTo(-735, -650); c.quadraticCurveTo(-730, -480, -700, yT + 40); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(26,26,34,.35)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-712, -620); c.quadraticCurveTo(-712, -480, -690, -360); c.stroke();
    // centre engine S-duct intake on top of fuselage at fin root
    c.fillStyle = '#eef0f4'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-430, yT + 10); c.quadraticCurveTo(-445, yT - 52, -500, yT - 58); c.lineTo(-560, yT - 50); c.lineTo(-540, yT + 4); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#2a2c34'; c.beginPath(); c.ellipse(-432, yT - 26, 9, 30, -.25, 0, 7); c.fill(); c.lineWidth = 3; c.stroke();
    // fuselage
    const fg = c.createLinearGradient(0, yT, 0, yB); fg.addColorStop(0, '#ffffff'); fg.addColorStop(.55, '#f2f3f6'); fg.addColorStop(1, '#c6cad2');
    const body = () => { c.beginPath(); c.moveTo(-760, yM - 30); c.quadraticCurveTo(-720, yT + 20, -560, yT); c.lineTo(520, yT); c.bezierCurveTo(640, yT, 720, yT + 40, 770, yM + 10); c.quadraticCurveTo(790, yB - 10, 740, yB); c.lineTo(-420, yB); c.quadraticCurveTo(-600, yB - 20, -760, yM - 30); c.closePath(); };
    body(); c.fillStyle = fg; c.fill(); c.save(); body(); c.clip();
    c.fillStyle = 'rgba(255,255,255,.75)'; rr(c, -500, yT + 14, 1080, 16, 8); c.fill();
    c.fillStyle = '#9aa2ae'; c.fillRect(-800, yM + 24, 1600, 5); c.fillStyle = '#3a5a8a'; c.fillRect(-800, yM + 31, 1600, 7);
    c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(-800, yB - 26, 1600, 30);
    c.restore(); c.strokeStyle = INK; c.lineWidth = 6; body(); c.stroke();
    // cockpit glazing
    c.fillStyle = '#1e2a3a'; c.beginPath(); c.moveTo(600, yT + 22); c.quadraticCurveTo(680, yT + 28, 728, yT + 70); c.lineTo(690, yT + 74); c.lineTo(612, yT + 56); c.closePath(); c.fill(); c.lineWidth = 4; c.stroke();
    c.strokeStyle = '#c8ccd2'; c.lineWidth = 3; c.beginPath(); c.moveTo(660, yT + 34); c.lineTo(652, yT + 64); c.stroke(); c.fillStyle = 'rgba(160,200,240,.5)'; c.beginPath(); c.moveTo(618, yT + 30); c.lineTo(645, yT + 31); c.lineTo(632, yT + 50); c.closePath(); c.fill();
    // cabin door (front left)
    c.strokeStyle = 'rgba(26,26,34,.55)'; c.lineWidth = 3; rr(c, 480, yT + 28, 70, 140, 16); c.stroke(); c.fillStyle = '#8a8e98'; rr(c, 532, yT + 96, 10, 4, 2); c.fill();
    // oval windows
    for (let i = 0; i < 10; i++) { const wx = -330 + i * 78; c.fillStyle = '#1e2a3a'; c.beginPath(); c.ellipse(wx, yM - 18, 15, 22, 0, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); c.fillStyle = 'rgba(170,210,240,.55)'; c.beginPath(); c.ellipse(wx - 5, yM - 26, 4, 8, 0, 0, 7); c.fill(); }
    // horizontal stabiliser (low on the fin)
    c.fillStyle = '#e8eaee'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-580, -405); c.quadraticCurveTo(-640, -428, -700, -432); c.lineTo(-820, -408); c.lineTo(-812, -390); c.lineTo(-700, -388); c.quadraticCurveTo(-630, -390, -580, -405); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = 'rgba(26,26,34,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-700, -396); c.lineTo(-800, -400); c.stroke();
    // side engines (near pod) on pylon
    c.fillStyle = '#d8dce2'; c.lineWidth = 4; c.beginPath(); c.moveTo(-430, yM - 20); c.lineTo(-470, yM - 46); c.lineTo(-540, yM - 46); c.lineTo(-520, yM - 20); c.closePath(); c.fill(); c.stroke();
    const eg = c.createLinearGradient(0, yM - 130, 0, yM - 20); eg.addColorStop(0, '#ffffff'); eg.addColorStop(1, '#c2c6ce'); c.fillStyle = eg; c.lineWidth = 6;
    c.beginPath(); c.moveTo(-345, yM - 120); c.quadraticCurveTo(-330, yM - 76, -345, yM - 34); c.lineTo(-560, yM - 46); c.quadraticCurveTo(-590, yM - 76, -560, yM - 110); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#c8ccd2'; c.beginPath(); c.ellipse(-342, yM - 77, 14, 43, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#2a2c34'; c.beginPath(); c.ellipse(-340, yM - 77, 8, 34, 0, 0, 7); c.fill();
    c.fillStyle = '#5a5e68'; c.beginPath(); c.ellipse(-566, yM - 78, 10, 28, 0, 0, 7); c.fill(); c.lineWidth = 3; c.stroke(); c.fillStyle = '#9aa2ae'; c.fillRect(-470, yM - 116, 60, 5);
    // centre-engine exhaust at tail
    c.fillStyle = '#5a5e68'; c.beginPath(); c.ellipse(-768, yM - 34, 10, 26, 0, 0, 7); c.fill(); c.lineWidth = 3; c.stroke();
    // near wing: swept, root under fuselage, tip toward viewer and back
    const wg = c.createLinearGradient(0, yB - 10, 0, yB + 60); wg.addColorStop(0, '#f4f5f8'); wg.addColorStop(1, '#b8bcc6'); c.fillStyle = wg; c.strokeStyle = INK; c.lineWidth = 6;
    c.beginPath(); c.moveTo(220, yB - 6); c.quadraticCurveTo(80, yB + 4, -160, yB + 52); c.lineTo(-330, yB + 70); c.lineTo(-345, yB + 58); c.lineTo(-210, yB + 26); c.lineTo(-200, yB - 4); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(26,26,34,.35)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-90, yB + 34); c.lineTo(-270, yB + 56); c.stroke();
    c.fillStyle = '#e2e4ea'; c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(-330, yB + 70); c.lineTo(-350, yB + 20); c.lineTo(-362, yB + 22); c.lineTo(-345, yB + 72); c.closePath(); c.fill(); c.stroke();
    // nav lights
    const blink = (p, ph = 0) => ((t * p + ph) % 1) < .09;
    const lamp = (lx, ly, col, on, r = 7) => { c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.arc(lx, ly, r, 0, 7); c.fill(); c.stroke(); if (on) { const g = c.createRadialGradient(lx, ly, 0, lx, ly, r * 7); g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,255,255,0)'); c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .85; c.fillStyle = g; c.beginPath(); c.arc(lx, ly, r * 7, 0, 7); c.fill(); c.restore(); } };
    lamp(-342, yB + 66, '#ff3a30', true, 6); lamp(-742, -650, '#ffffff', blink(1.1), 6); lamp(60, yT - 4, '#ff3a30', blink(1.1, .5), 7); lamp(60, yB + 4, '#ff3a30', blink(1.1, .55), 6);
    c.restore(); c.restore(); };
  // grey tech backpack, bottom-centre, ~140x190
  LT.backpack = (c, x, y, s, rot = 0) => { c.save(); c.translate(x, y); shadow(c, 0, 2, 80 * s, 10 * s, .25); c.rotate(rot); c.scale(s, s); c.lineJoin = 'round'; c.strokeStyle = INK;
    c.fillStyle = '#2a2c32'; c.lineWidth = 5; rr(c, -84, -150, 22, 120, 10); c.fill(); c.stroke(); rr(c, 62, -150, 22, 120, 10); c.fill(); c.stroke();
    c.fillStyle = '#3a3d44'; rr(c, -26, -208, 52, 30, 12); c.fill(); c.stroke(); c.fillStyle = '#5a5e66'; rr(c, -14, -200, 28, 14, 7); c.fill();
    const g = c.createLinearGradient(-70, 0, 70, 0); g.addColorStop(0, '#6a6e76'); g.addColorStop(1, '#50535a'); c.fillStyle = g; c.lineWidth = 6; rr(c, -70, -190, 140, 190, 28); c.fill(); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.12)'; rr(c, -58, -180, 30, 150, 14); c.fill();
    c.strokeStyle = '#2a2c32'; c.lineWidth = 3; c.setLineDash([6, 5]); rr(c, -58, -176, 116, 160, 20); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#5c6068'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -52, -92, 104, 80, 16); c.fill(); c.stroke();
    c.strokeStyle = '#1e1e24'; c.lineWidth = 3; c.beginPath(); c.moveTo(-40, -78); c.lineTo(40, -78); c.stroke(); c.fillStyle = '#c8ccd2'; rr(c, 22, -84, 8, 18, 3); c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    c.strokeStyle = '#1e1e24'; c.lineWidth = 3; c.beginPath(); c.moveTo(-58, -160); c.quadraticCurveTo(0, -178, 58, -160); c.stroke(); c.fillStyle = '#c8ccd2'; rr(c, -40, -170, 8, 18, 3); c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#2fa8c8'; rr(c, -30, -122, 60, 6, 3); c.fill();
    c.restore(); };
  // grey T-shirt on a hanger, centre
  LT.tshirt = (c, x, y, s, text = 'TRUST ME BRO') => { c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round'; c.strokeStyle = INK;
    c.lineWidth = 5; c.beginPath(); c.moveTo(0, -150); c.lineTo(0, -178); c.arc(14, -178, 14, Math.PI, Math.PI * 1.9); c.stroke();
    c.fillStyle = '#8a5a30'; c.beginPath(); c.moveTo(-120, -110); c.lineTo(0, -152); c.lineTo(120, -110); c.lineTo(112, -102); c.lineTo(0, -140); c.lineTo(-112, -102); c.closePath(); c.fill(); c.lineWidth = 4; c.stroke();
    c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.moveTo(-60, -124); c.lineTo(-160, -86); c.lineTo(-138, -14); c.lineTo(-100, -26); c.lineTo(-100, 172); c.lineTo(112, 172); c.lineTo(112, -26); c.lineTo(150, -14); c.lineTo(172, -86); c.lineTo(72, -124); c.closePath(); c.fill();
    const g = c.createLinearGradient(-150, 0, 150, 0); g.addColorStop(0, '#8e929a'); g.addColorStop(.5, '#a2a6ae'); g.addColorStop(1, '#868a92');
    const shirt = () => { c.beginPath(); c.moveTo(-60, -130); c.quadraticCurveTo(0, -100, 60, -130); c.lineTo(160, -92); c.lineTo(138, -20); c.lineTo(100, -32); c.lineTo(104, 160); c.quadraticCurveTo(0, 170, -104, 160); c.lineTo(-100, -32); c.lineTo(-138, -20); c.lineTo(-160, -92); c.closePath(); };
    shirt(); c.fillStyle = g; c.fill(); c.lineWidth = 6; c.stroke();
    c.strokeStyle = '#6a6e76'; c.lineWidth = 6; c.beginPath(); c.moveTo(-56, -126); c.quadraticCurveTo(0, -96, 56, -126); c.stroke();
    c.strokeStyle = 'rgba(26,26,34,.3)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-100, -32); c.lineTo(-96, -76); c.moveTo(100, -32); c.lineTo(96, -76); c.moveTo(-40, 120); c.quadraticCurveTo(-20, 140, -30, 158); c.stroke();
    const words = String(text).split(' '); const lines = words.length > 2 ? [words.slice(0, Math.ceil(words.length / 2)).join(' '), words.slice(Math.ceil(words.length / 2)).join(' ')] : [String(text)];
    const px = Math.min(...lines.map(l => fit(c, l, 170, 48))); lines.forEach((l, i) => T(c, l, 0, -10 + (i - (lines.length - 1) / 2) * px * 1.05, px, '#1a1a22', 'center'));
    c.restore(); };
  // copper GPU water block, centre, ~260x120
  LT.waterblock = (c, x, y, s, glint = 0) => { c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round'; c.strokeStyle = INK;
    c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, -124, -50, 260, 120, 14); c.fill();
    const g = c.createLinearGradient(0, -60, 0, 60); g.addColorStop(0, '#f0a060'); g.addColorStop(.5, '#c8682a'); g.addColorStop(1, '#8a4018'); c.fillStyle = g; c.lineWidth = 6; rr(c, -130, -60, 260, 120, 14); c.fill(); c.stroke();
    c.fillStyle = 'rgba(200,230,245,.35)'; rr(c, -112, -46, 224, 92, 10); c.fill(); c.lineWidth = 3; c.stroke();
    c.save(); rr(c, -100, -36, 140, 72, 6); c.clip(); for (let i = 0; i < 24; i++) { c.fillStyle = i % 2 ? '#b85a22' : '#e8945a'; c.fillRect(-100 + i * 6, -36, 3, 72); } c.restore(); c.lineWidth = 2.5; rr(c, -100, -36, 140, 72, 6); c.stroke();
    for (const [fx, fy] of [[78, -22], [78, 22]]) { c.fillStyle = '#2a2c32'; c.lineWidth = 3; c.beginPath(); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; c.lineTo(fx + Math.cos(a) * 17, fy + Math.sin(a) * 17); } c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#5a5e68'; c.beginPath(); c.arc(fx, fy, 9, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#16161c'; c.beginPath(); c.arc(fx, fy, 4, 0, 7); c.fill(); }
    for (const [sx, sy] of [[-120, -50], [120, -50], [-120, 50], [120, 50]]) { c.fillStyle = '#c8ccd2'; c.beginPath(); c.arc(sx, sy, 4.5, 0, 7); c.fill(); c.lineWidth = 1.5; c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.35)'; rr(c, -118, -56, 236, 8, 4); c.fill();
    if (glint > 0) { c.save(); rr(c, -130, -60, 260, 120, 14); c.clip(); const gx = -220 + glint * 440; const gg = c.createLinearGradient(gx - 40, 0, gx + 40, 0); gg.addColorStop(0, 'rgba(255,255,255,0)'); gg.addColorStop(.5, 'rgba(255,250,230,.85)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gg; c.transform(1, 0, -.5, 1, 0, 0); c.fillRect(gx - 40, -70, 80, 140); c.restore();
      const sa = Math.sin(glint * Math.PI); c.save(); c.translate(-220 + glint * 440, -50); c.fillStyle = `rgba(255,255,240,${sa})`; c.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? 4 : 22 * sa; c.lineTo(Math.cos(k * Math.PI / 4) * r, Math.sin(k * Math.PI / 4) * r); } c.closePath(); c.fill(); c.restore(); }
    c.restore(); };
  // graphics card, centre, ~320x130; fans = rotation (pass lt*speed), or speed 0..1 with optional t
  LT.gpu = (c, x, y, s, fans = 0, t) => { const ang = t === undefined ? fans * 6 : fans * t * 30, fast = t !== undefined && fans > .5; c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round'; c.strokeStyle = INK;
    c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, -152, -56, 320, 130, 14); c.fill();
    c.fillStyle = '#2a7a3a'; c.lineWidth = 4; c.fillRect(-120, 58, 170, 12); c.strokeRect(-120, 58, 170, 12); c.fillStyle = '#e8c040'; for (let i = 0; i < 16; i++) c.fillRect(-114 + i * 10, 62, 6, 8);
    c.fillStyle = '#b8bcc4'; c.lineWidth = 4; rr(c, -176, -66, 18, 128, 3); c.fill(); c.stroke(); c.fillStyle = '#4a4e58'; for (let i = 0; i < 4; i++) rr(c, -172, -52 + i * 26, 10, 18, 3), c.fill();
    const g = c.createLinearGradient(0, -65, 0, 65); g.addColorStop(0, '#4a4e58'); g.addColorStop(1, '#22242a'); c.fillStyle = g; c.lineWidth = 6; rr(c, -160, -65, 320, 130, 16); c.fill(); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.12)'; rr(c, -150, -58, 300, 10, 5); c.fill(); c.fillStyle = '#2fa8c8'; rr(c, -150, 50, 300, 5, 2); c.fill();
    for (const fx of [-78, 78]) { c.save(); c.translate(fx, 0); c.fillStyle = '#16161c'; c.beginPath(); c.arc(0, 0, 56, 0, 7); c.fill(); c.lineWidth = 4; c.stroke(); c.rotate(ang);
      c.fillStyle = fast ? 'rgba(90,96,108,.5)' : '#4a4e58'; c.strokeStyle = 'rgba(26,26,34,.8)'; c.lineWidth = 2; for (let k = 0; k < 9; k++) { c.save(); c.rotate(k * Math.PI * 2 / 9); c.beginPath(); c.moveTo(12, -4); c.quadraticCurveTo(40, -18, 52, -4); c.quadraticCurveTo(36, 4, 12, 6); c.closePath(); c.fill(); if (!fast) c.stroke(); c.restore(); }
      if (fast) { c.fillStyle = 'rgba(120,126,138,.25)'; c.beginPath(); c.arc(0, 0, 52, 0, 7); c.fill(); }
      c.fillStyle = '#2a2c34'; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 14, 0, 7); c.fill(); c.stroke(); c.restore(); }
    c.restore(); };
  // gaming mouse top view, centre, film 0..1 clear film on (1 = flat, peels as it drops)
  LT.mouse = (c, x, y, s, film = 0) => { c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round'; c.strokeStyle = INK;
    c.lineWidth = 6; c.strokeStyle = '#1e1e24'; c.beginPath(); c.moveTo(0, -112); c.bezierCurveTo(0, -170, 50, -180, 40, -240); c.stroke(); c.strokeStyle = INK;
    const shape = () => { c.beginPath(); c.moveTo(0, -112); c.bezierCurveTo(52, -112, 66, -60, 64, 0); c.bezierCurveTo(62, 70, 40, 112, 0, 112); c.bezierCurveTo(-40, 112, -62, 70, -64, 0); c.bezierCurveTo(-66, -60, -52, -112, 0, -112); c.closePath(); };
    c.save(); c.translate(8, 10); shape(); c.fillStyle = 'rgba(0,0,0,.3)'; c.fill(); c.restore();
    const g = c.createRadialGradient(-18, -10, 10, 0, 0, 120); g.addColorStop(0, '#4a4e58'); g.addColorStop(1, '#1c1e24'); shape(); c.fillStyle = g; c.fill(); c.lineWidth = 6; c.stroke();
    c.lineWidth = 3; c.beginPath(); c.moveTo(0, -112); c.lineTo(0, -34); c.moveTo(-60, -30); c.quadraticCurveTo(0, -18, 60, -30); c.stroke();
    c.fillStyle = '#5a5e68'; rr(c, -9, -92, 18, 40, 8); c.fill(); c.stroke(); c.strokeStyle = '#2a2c34'; c.lineWidth = 2; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-7, -86 + i * 7); c.lineTo(7, -86 + i * 7); c.stroke(); }
    c.strokeStyle = '#2fa8c8'; c.lineWidth = 5; c.beginPath(); c.moveTo(-30, 70); c.quadraticCurveTo(0, 86, 30, 70); c.stroke(); c.strokeStyle = 'rgba(47,168,200,.35)'; c.lineWidth = 12; c.stroke();
    c.fillStyle = 'rgba(255,255,255,.14)'; c.beginPath(); c.ellipse(-28, -4, 12, 50, -.1, 0, 7); c.fill();
    if (film > 0) { const peel = 1 - film; c.save(); c.save(); c.scale(1.06, 1.04); shape(); c.restore(); c.clip(); const top = -100 + peel * 170; c.fillStyle = 'rgba(220,240,255,.28)'; c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2.5; rr(c, -68, top, 136, 112 + 4 - top, 8); c.fill(); c.stroke(); c.restore(); c.save();
      if (peel > .02) { const h = 30 + peel * 70; c.fillStyle = 'rgba(230,245,255,.5)'; c.strokeStyle = 'rgba(26,26,34,.5)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-68, top); c.quadraticCurveTo(-60, top - h * .9, -20 - peel * 40, top - h); c.lineTo(68 - peel * 30, top - h * .7); c.quadraticCurveTo(70, top - h * .5, 68, top); c.closePath(); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(-40, top - h * .6, 70, 3); }
      c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.moveTo(-50, top + 20); c.lineTo(-30, top + 20); c.lineTo(-60, top + 70); c.lineTo(-64, top + 50); c.closePath(); c.fill(); c.restore(); }
    c.restore(); };
  // big cheque, centre, ~720x320
  LT.cheque = (c, x, y, s, amount = '$100,000,000', rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.lineJoin = 'round'; c.strokeStyle = INK;
    c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, -350, -148, 720, 320, 12); c.fill();
    const g = c.createLinearGradient(0, -160, 0, 160); g.addColorStop(0, '#f4f8ec'); g.addColorStop(1, '#dfead2'); c.fillStyle = g; c.lineWidth = 6; rr(c, -360, -160, 720, 320, 12); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(60,120,80,.18)'; c.lineWidth = 2; for (let i = 0; i < 14; i++) { c.beginPath(); for (let k = 0; k <= 36; k++) { const xx = -340 + k * 19; c.lineTo(xx, -140 + i * 20 + Math.sin(k * .5 + i) * 5); } c.stroke(); }
    c.fillStyle = '#2a6a4a'; c.fillRect(-360, -160, 720, 34); c.strokeStyle = INK; c.lineWidth = 6; rr(c, -360, -160, 720, 320, 12); c.stroke(); T(c, 'BANK OF EVERYWHERE', -336, -142, 22, '#f4f8ec', 'left', 'Oswald'); T(c, 'No. 000417', 336, -142, 20, '#f4f8ec', 'right', 'Oswald');
    T(c, 'DATE', 150, -92, 22, '#2a3a2e', 'left', 'Oswald'); c.strokeStyle = '#2a3a2e'; c.lineWidth = 2; c.beginPath(); c.moveTo(210, -82); c.lineTo(336, -82); c.stroke();
    T(c, 'PAY TO THE', -336, -50, 20, '#2a3a2e', 'left', 'Oswald'); T(c, 'ORDER OF', -336, -28, 20, '#2a3a2e', 'left', 'Oswald'); c.beginPath(); c.moveTo(-236, -24); c.lineTo(110, -24); c.stroke();
    c.fillStyle = '#ffffff'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, 130, -66, 206, 58, 6); c.fill(); c.stroke(); const apx = fit(c, amount, 186, 38); T(c, amount, 233, -36, apx, '#1a1a22', 'center');
    c.strokeStyle = '#2a3a2e'; c.lineWidth = 2; c.beginPath(); c.moveTo(-336, 40); c.lineTo(250, 40); c.stroke(); T(c, 'DOLLARS', 262, 32, 20, '#2a3a2e', 'left', 'Oswald');
    T(c, 'MEMO', -336, 112, 20, '#2a3a2e', 'left', 'Oswald'); c.beginPath(); c.moveTo(-276, 120); c.lineTo(-60, 120); c.moveTo(60, 120); c.lineTo(336, 120); c.stroke();
    c.strokeStyle = '#1a2a6a'; c.lineWidth = 3.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(90, 108); for (let k = 0; k < 9; k++) c.quadraticCurveTo(110 + k * 24, 70 + (k % 2) * 50, 122 + k * 24, 104); c.lineTo(330, 96); c.stroke();
    T(c, '⑈0417⑈ ⑆000000⑆ 0000000', -336, 144, 18, '#2a3a2e', 'left', 'Oswald');
    c.restore(); };
  // browser window, TOP-LEFT, 900x560; body(c,w,h) draws content area (origin at content top-left)
  LT.browser = (c, x, y, s, title = '', body) => { const W = 900, H = 560, TB = 86; c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round'; c.strokeStyle = INK;
    c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, 12, 16, W, H, 16); c.fill();
    c.fillStyle = '#dde0e6'; c.lineWidth = 5; rr(c, 0, 0, W, H, 16); c.fill(); c.stroke();
    for (const [i, col] of [['#ff5f57', 0], ['#febc2e', 1], ['#28c840', 2]].map(([cc], i) => [i, cc])) { c.fillStyle = col; c.beginPath(); c.arc(26 + i * 24, 22, 8, 0, 7); c.fill(); c.lineWidth = 1.5; c.stroke(); }
    c.fillStyle = '#ffffff'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(108, 40); c.lineTo(108, 14); c.quadraticCurveTo(108, 6, 116, 6); c.lineTo(400, 6); c.quadraticCurveTo(408, 6, 408, 14); c.lineTo(408, 40); c.closePath(); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.rect(116, 6, 270, 34); c.clip(); T(c, title, 124, 24, 20, '#1a1a22', 'left', 'Oswald'); c.restore(); T(c, '×', 392, 23, 20, '#5a5e68', 'center', 'Oswald');
    c.fillStyle = '#ffffff'; c.fillRect(3, 40, W - 6, TB - 40); c.strokeStyle = 'rgba(26,26,34,.25)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, TB); c.lineTo(W, TB); c.stroke();
    c.strokeStyle = '#6a6e78'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(30, 63); c.lineTo(20, 63); c.moveTo(25, 57); c.lineTo(19, 63); c.lineTo(25, 69); c.moveTo(48, 63); c.lineTo(58, 63); c.moveTo(53, 57); c.lineTo(59, 63); c.lineTo(53, 69); c.stroke(); c.beginPath(); c.arc(86, 63, 8, -1, 4.6); c.stroke();
    c.fillStyle = '#eef0f4'; rr(c, 110, 49, W - 140, 28, 14); c.fill(); c.strokeStyle = 'rgba(26,26,34,.2)'; c.lineWidth = 1.5; c.stroke(); c.fillStyle = '#7a8290'; rr(c, 124, 58, 8, 10, 2); c.fill(); c.strokeStyle = '#7a8290'; c.lineWidth = 2; c.beginPath(); c.arc(128, 58, 3.5, Math.PI, 0); c.stroke();
    T(c, 'https://' + (String(title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'page') + '.example', 142, 63, 17, '#5a5e68', 'left', 'Oswald');
    c.save(); c.beginPath(); c.roundRect(3, TB, W - 6, H - TB - 3, [0, 0, 13, 13]); c.clip(); c.fillStyle = '#ffffff'; c.fillRect(3, TB, W - 6, H - TB); c.translate(3, TB); if (body) body(c, W - 6, H - TB - 3); c.restore();
    c.strokeStyle = INK; c.lineWidth = 5; rr(c, 0, 0, W, H, 16); c.stroke(); c.restore(); };
  // small label pill, centre
  LT.tag = (c, x, y, s, text = 'AFFILIATE', col = '#2fa8c8') => { c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round'; c.font = '28px Oswald'; const w = c.measureText(text).width + 58, h = 46;
    c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, -w / 2 + 4, -h / 2 + 6, w, h, h / 2); c.fill(); c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -h / 2, w, h, h / 2); c.fill(); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.25)'; rr(c, -w / 2 + 12, -h / 2 + 5, w - 24, 8, 4); c.fill();
    c.fillStyle = '#fffaf0'; c.beginPath(); c.arc(-w / 2 + 20, 0, 6, 0, 7); c.fill(); c.lineWidth = 2.5; c.stroke();
    c.lineWidth = 4; c.strokeStyle = 'rgba(26,26,34,.55)'; c.font = '28px Oswald'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.strokeText(text, -w / 2 + 36, 1); T(c, text, -w / 2 + 36, 1, 28, '#ffffff', 'left', 'Oswald');
    c.restore(); };
  // quote card, centre, 760 wide, t 0..1 pop-in
  LT.quote = (c, x, y, s, text = '', who = '', t = 1) => { if (t <= 0) return; const K = window.KIT, back = (K && K.E && K.E.back) || (u => u); const u = clamp(t), sc = .6 + .4 * back(u);
    c.save(); c.translate(x, y); c.scale(s * sc, s * sc); c.rotate(-.015); c.globalAlpha = Math.min(1, u * 3); c.lineJoin = 'round';
    const W = 760, px = 40; c.font = `italic ${px}px SourceSerif`; const lines = []; let line = ''; for (const w of String(text).split(' ')) { const tt = line ? line + ' ' + w : w; if (c.measureText(tt).width > W - 150 && line) { lines.push(line); line = w; } else line = tt; } if (line) lines.push(line);
    const H = 90 + lines.length * px * 1.3 + (who ? 60 : 10), top = -H / 2;
    c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -W / 2 + 12, top + 16, W, H, 14); c.fill();
    c.fillStyle = '#f6efdc'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -W / 2, top, W, H, 14); c.fill(); c.stroke();
    c.fillStyle = 'rgba(120,90,40,.06)'; for (let i = 0; i < 40; i++) c.fillRect(-W / 2 + (i * 137) % W, top + (i * 71) % H, 3, 2);
    c.fillStyle = '#d8262a'; c.font = '150px Anton'; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillText('“', -W / 2 + 22, top + 130); c.textAlign = 'right'; c.fillText('”', W / 2 - 22, top + H + 70);
    lines.forEach((l, i) => { c.font = `italic ${px}px SourceSerif`; c.fillStyle = '#1a1a22'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(l, -W / 2 + 92, top + 70 + i * px * 1.3); });
    if (who) { const yy = top + H - 42; c.strokeStyle = '#1a1a22'; c.lineWidth = 3; c.beginPath(); c.moveTo(-W / 2 + 92, yy); c.lineTo(-W / 2 + 132, yy); c.stroke(); T(c, who.toUpperCase(), -W / 2 + 146, yy + 1, 26, '#5a4a3a', 'left', 'Oswald'); }
    c.restore(); };
  LT.trustStamp = (c, x, y, s, t) => JD.stamp(c, x, y, s, 'TRUST ME, BRO', t);
  return LT;
})();
