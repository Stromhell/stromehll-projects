// KSI / Sidemen (KS) kit: cast + props for "Why KSI Really Left the Sidemen". Loaded after pr_kit, wn_kit, jd_kit, lt_kit. window.KS.
// All people are stylised Gumball-rig stand-ins: NO likeness of real people, no real logos (Sidemen, Prime, Misfits, BGT, YouTube = plain text only, our font).
// CAST (each returns { look }; spread into a figure: { x, y, s, ...KS.KSI(), pose, mood, t }):
//   KS.KSI(v)        v 'adult' (default = PR.KSI: short black hair, black tee, chain), 'box' (= PR.KSI_BOX, red shorts), 'young' (teen JJ: navy school jumper, no chain, scale .9),
//                    'hoodie' (black hoodie, later years), 'kit' (football kit: white shirt w/ red trim, captain armband), 'suit' (TV judge: black blazer over tee)
//   KS.LOGAN(v)      'adult' (= PR.LOGAN), 'box' (= PR.LOGAN_BOX)
//   KS.WELLER()      boxer: pale skin, short blond hair, blue shorts, bare arms (stylised)
//   KS.FURY()        boxer: tall (scale 1.1), dark short hair + dark beard, white shorts (stylised)
//   KS.SIDEMAN(k)    the six other members, k 0..5, each distinct (hair/skin/top colour), all ordinary young British men in hoodies/tees; k 5 = 'Toby' (glasses, beard)
//   KS.TOBY()        = KS.SIDEMAN(5)
//   KS.SIMON()       = KS.SIDEMAN(0) (young version with v='young' -> scale .9)
//   KS.PARENT(k)     k 0 dad (shirt + tie, glasses), k 1 mum (wrap dress, headwrap); Nigerian-British parents, stylised
//   KS.DEJI()        KSI's younger brother: shorter (scale .95), bleached short hair, grey hoodie
//   KS.EDITOR()      video editor: headphones round neck, dark hoodie, slim
//   KS.SENATOR()     = PR.SENATOR(); KS.KID(k) = PR.KID(k); KS.SHOPPER(k) = PR.SHOPPER(k); KS.FAN(k) crowd fan in a football shirt
// PROPS (implemented; optional trailing args: gloves col, phone opts.title, scarf cols, statement opts{title,rot}):
//   KS.recordHUD(c, lt, rows, opts)   THE RECORD: screen-space boxing scorecard, top-right (x 1500..1880, y 40..). rows = [{who:'WELLER', res:'W', t:2.1}, ...] each row slides in at its
//                                      own time t (seconds, same clock as lt) with a bell 'ding' flash; res 'W' green, 'L' red, 'D' grey, 'NC' gold 'NO CONTEST' (slot spins for ~1 s before settling).
//                                      opts {big: 0..1} grows it into a full-screen scoreboard at centre (act6 shot 3); opts.alpha
//   KS.stamp(c, x, y, s, which, t, crack)  story stamp, CENTRE: which 1 -> 'VERSION 1: NOTHING BAD HAPPENED' (blue-grey ink), 2 -> 'VERSION 2: TOXIC' (red ink); t 0..1 thump-in; crack 0..1 splits it
//   KS.claimTag(c, x, y, s, text, t)    small 'HIS CLAIM' / 'SIDEMEN: NO RESPONSE' pill tags, CENTRE
//   KS.subCounter(c, x, y, s, v, label) YouTube-style subscriber pill (no logo, generic red play triangle), CENTRE; v number, label e.g. 'SUBSCRIBERS'
//   KS.ringlight(c, x, y, s, on)        ring light on a stand, bottom-centre (~ head height of a standing figure at same s)
//   KS.camera(c, x, y, s, rec)          camera on tripod, bottom-centre; rec 0..1 blinks red light
//   KS.chairRow(c, x, y, s, n, t)       row of n empty mixed chairs with mic stands, bottom-centre of the row
//   KS.bottle(c, x, y, s, col)          = PR.bottle wrapper; KS.ball(c, x, y, r, spin) football; KS.gloves(c, x, y, s) pair of boxing gloves hanging (CENTRE)
//   KS.phone(c, x, y, s, msgs, t, opts?{title})       phone chat UI, CENTRE, msgs [{from:'LOGAN', text:'work or shoot?', side:'r', t:1.2}, ...], typing dots before each message
//   KS.scarf(c, x, y, s, text, cols?)          football scarf held out, CENTRE
//   KS.statement(c, x, y, s, sig, hi)   statement sheet with 6 signature lines, CENTRE; sig 0..6 signatures drawn; hi 0..1 highlight sweep on the key line
// Re-use: JD.post (social post card), JD.counter (rolling numbers), JD.stamp, LT.quote (quote card), LT.tag, WN.phone, PR.bottle, PR.counter, PR.priceTag.
window.KS = (() => {
  const KS = {};
  const L = (o, add) => { const r = JSON.parse(JSON.stringify(o)); if (add) { if (add.look) Object.assign(r.look, add.look); if (add.wn) r.look.wn = Object.assign({}, r.look.wn || {}, add.wn); if (add.pr) r.look.pr = Object.assign({}, r.look.pr || {}, add.pr); } return r; };
  KS.KSI = (v = 'adult') => {
    if (v === 'box') return PR.KSI_BOX();
    const b = PR.KSI();
    if (v === 'young') return L(b, { look: { top: 'hoodie', topCol: '#22305a', inner: '#22305a', innerStripe: '#1a2648', bareArms: false, seed: 2001 }, pr: { chain: false, stubble: null, scale: .9 } });
    if (v === 'hoodie') return L(b, { look: { top: 'hoodie', topCol: '#18181c', inner: '#18181c', innerStripe: '#101014', bareArms: false, seed: 2002 } });
    if (v === 'kit') return L(b, { look: { top: 'tee', topCol: '#f4f4f6', inner: '#f4f4f6', legs: '#c8262e', seed: 2003 }, pr: { chain: false } });
    if (v === 'suit') return L(b, { look: { top: 'jacket', topCol: '#141418', inner: '#1a1a1e', tie: null, bareArms: false, seed: 2004 } });
    return b; };
  KS.LOGAN = (v = 'adult') => v === 'box' ? PR.LOGAN_BOX() : PR.LOGAN();
  KS.WELLER = () => L(PR.LOGAN_BOX(), { look: { hairCol: '#e0c070', streak: '#f0d890', skin: '#f6d4b8', legs: '#f6d4b8', seed: 2010 }, pr: { stubble: null, scale: 1.0, gloves: '#2f6fd0', shorts: '#2f6fd0' } });
  KS.FURY = () => L(PR.LOGAN_BOX(), { look: { hairCol: '#1d1712', streak: '#2a2018', skin: '#ecc0a0', legs: '#ecc0a0', seed: 2011 }, pr: { stubble: '#1d1712', scale: 1.1, gloves: '#f4f4f4', shorts: '#f4f4f4' } });
  const SM = [
    { hair: 'short', hairCol: '#2a1a12', skin: '#f2c6a0', top: 'hoodie', topCol: '#3a5a8a', inner: '#3a5a8a' },
    { hair: 'swept', hairCol: '#c89a5a', skin: '#f4d0b0', top: 'tee', topCol: '#d84a3a', inner: '#d84a3a' },
    { hair: 'short', hairCol: '#141010', skin: '#c99068', top: 'hoodie', topCol: '#2a6a4a', inner: '#2a6a4a' },
    { hair: 'neat', hairCol: '#5a3a20', skin: '#f0c6a4', top: 'tee', topCol: '#e8e4da', inner: '#e8e4da' },
    { hair: 'short', hairCol: '#141010', skin: '#7a4a2e', top: 'hoodie', topCol: '#6a3a7a', inner: '#6a3a7a' },
    { hair: 'short', hairCol: '#3a2a1a', skin: '#e8b890', top: 'hoodie', topCol: '#4a4a50', inner: '#4a4a50' }];
  KS.SIDEMAN = (k = 0, v) => { const b = WN.VIEWER(k + 1); const r = L(b, { look: Object.assign({ bareArms: false, seed: 2020 + k }, SM[k % 6]), pr: k % 6 === 5 ? { stubble: '#3a2a1a' } : {}, wn: k % 6 === 5 ? { beard: 'short', beardCol: '#3a2a1a' } : {} }); if (k % 6 === 5) r.look.glasses = true; if (v === 'young') r.look.pr = Object.assign({}, r.look.pr || {}, { scale: .9 }); return r; };
  KS.TOBY = () => KS.SIDEMAN(5);
  KS.SIMON = (v) => KS.SIDEMAN(0, v);
  KS.PARENT = (k = 0) => { const dad = k % 2 === 0; if (!WN.PARENT) return PR.SHOPPER(k); const r = L(WN.PARENT(dad ? 1 : 0), { look: dad ? { skin: '#6a3e26', hairCol: '#141010', hair: 'short', top: 'shirt', topCol: '#e8e4da', inner: '#e8e4da', tie: '#7a1e2a', glasses: true, seed: 2030 + k } : { skin: '#74462a', hairCol: '#d8742a', hair: 'bun', bun: true, top: 'cardigan', topCol: '#2a7a6a', inner: '#e8a83a', seed: 2030 + k } }); return r; };
  KS.DEJI = () => L(PR.KSI(), { look: { hairCol: '#e8d8b0', top: 'hoodie', topCol: '#8a8a90', inner: '#8a8a90', bareArms: false, seed: 2040 }, pr: { chain: false, scale: .95 } });
  KS.EDITOR = () => L(WN.CREATOR(1), { look: { topCol: '#2a2a34', inner: '#2a2a34', skin: '#b07a50', seed: 2050 } });
  KS.SENATOR = () => PR.SENATOR(); KS.KID = (k) => PR.KID(k); KS.SHOPPER = (k) => PR.SHOPPER(k);
  KS.FAN = (k = 0) => L(WN.VIEWER(k + 3), { look: { top: 'tee', topCol: ['#c8262e', '#f4f4f6', '#2f5ab0', '#f2c14a'][k % 4], seed: 2060 + k } });
  // ---- PROPS ----
  const T = () => window.TW, KK = () => window.KIT;
  const cl = (v) => Math.max(0, Math.min(1, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const eo = (u) => 1 - Math.pow(1 - u, 3), eio = (u) => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  const eback = (u) => { const c1 = 1.70158, c3 = c1 + 1; return u <= 0 ? 0 : 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); };
  const INKC = '#1a1410';
  const sh = (h, a) => (window.RIG && RIG.shadeHex) ? RIG.shadeHex(h, a) : h;
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const tx = (c, s, x, y, px, col = '#fff', al = 'left', fam = 'Oswald') => { c.font = `${px}px ${fam}`; c.fillStyle = col; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(s, x, y); };
  const fit = (c, s, maxW, px, fam) => { c.font = `${px}px ${fam}`; const w = c.measureText(s).width; return w > maxW ? px * maxW / w : px; };
  const drop = (c, blur = 18, oy = 8, a = .4) => { c.shadowColor = `rgba(0,0,0,${a})`; c.shadowBlur = blur; c.shadowOffsetY = oy; };
  const noDrop = (c) => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetY = 0; };
  const vgrad = (c, y0, y1, a, b) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
  const rnd = (seed) => { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
  const RES = { W: ['#2fa84a', '#1e7a34', 'W'], L: ['#d8382e', '#9a1e18', 'L'], D: ['#8a8a92', '#5a5a62', 'D'], NC: ['#f2c14a', '#b8861a', 'NO CONTEST'] };

  // THE RECORD scorecard. Screen space, top-right; opts.big eases to a big centred board.
  KS.recordHUD = (c, lt, rows = [], opts = {}) => {
    const al = opts.alpha ?? 1, big = eio(cl(opts.big || 0)); if (al <= 0) return;
    const W = 380, HD = 64, RH = 54, vis = rows.filter(r => lt >= (r.t ?? 0));
    const n = Math.max(vis.length, big > 0 ? rows.length : 0), H = HD + Math.max(1, n) * RH + 50;
    const x0 = 1500, y0 = 40, cx0 = x0 + W / 2, cy0 = y0 + H / 2, sc1 = Math.min(2.3, 940 / H, 1500 / W);
    const sc = 1 + (sc1 - 1) * big, cx = cx0 + (960 - cx0) * big, cy = cy0 + (540 - cy0) * big;
    c.save(); c.globalAlpha = al;
    if (big > 0) { c.fillStyle = `rgba(6,6,10,${.6 * big})`; c.fillRect(0, 0, 1920, 1080); }
    c.translate(cx, cy); c.scale(sc, sc); c.translate(-W / 2, -H / 2);
    // panel
    c.save(); drop(c, 24, 10, .5); c.fillStyle = vgrad(c, 0, H, '#1d1c24', '#0c0c10'); rr(c, 0, 0, W, H, 16); c.fill(); c.restore();
    c.strokeStyle = '#c9a23a'; c.lineWidth = 3; rr(c, 1.5, 1.5, W - 3, H - 3, 15); c.stroke();
    c.fillStyle = vgrad(c, 0, HD, '#e8c25a', '#a8801e'); rr(c, 6, 6, W - 12, HD - 8, 11); c.fill();
    c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(12, 10, W - 24, 14);
    tx(c, 'THE RECORD', W / 2, HD / 2 + 3, 40, '#1a1208', 'center', 'Anton');
    // rows
    let w = 0, l = 0, d = 0, nc = 0;
    rows.forEach((r, k) => {
      const t0 = r.t ?? 0; if (lt < t0) return;
      const u = seg(lt, t0, t0 + .45), ry = HD + 8 + k * RH, off = (1 - eo(u)) * 440;
      c.save(); c.globalAlpha = al * cl(u * 2); c.translate(off, 0);
      c.fillStyle = k % 2 ? 'rgba(255,255,255,.04)' : 'rgba(255,255,255,.08)'; rr(c, 10, ry, W - 20, RH - 6, 8); c.fill();
      tx(c, String(k + 1).padStart(2, '0'), 24, ry + RH / 2 - 2, 22, '#8a8a96', 'left', 'Oswald');
      const who = String(r.who || '').toUpperCase(); tx(c, who, 62, ry + RH / 2 - 1, fit(c, who, 170, 30, 'Oswald'), '#f4f2ea', 'left', 'Oswald');
      // result chip
      const spin = r.res === 'NC' && lt < t0 + 1.2;
      let key = r.res in RES ? r.res : 'D';
      if (spin) key = ['W', 'L', 'D', 'W', 'L'][Math.floor(lt * 16) % 5];
      const [ca, cb, lab] = RES[key], cwid = key === 'NC' ? 150 : 56, chx = W - 18 - cwid, chy = ry + 6, chh = RH - 18;
      if (spin) { c.save(); rr(c, W - 168, chy, 150, chh, 8); c.clip(); c.fillStyle = '#26252e'; c.fillRect(W - 168, chy, 150, chh); const ph = (lt * 16) % 1; for (let j = -1; j < 2; j++) { const kk = ['W', 'L', 'D', 'W', 'L'][(Math.floor(lt * 16) + j + 5) % 5]; tx(c, kk, W - 93, chy + chh / 2 + (j + ph - .5) * chh * .9, 30, RES[kk][0], 'center', 'Anton'); } c.restore(); c.strokeStyle = '#c9a23a'; c.lineWidth = 2; rr(c, W - 168, chy, 150, chh, 8); c.stroke(); }
      else { const sp = r.res === 'NC' ? eback(seg(lt, t0 + 1.2, t0 + 1.6)) : 1; c.save(); c.translate(chx + cwid / 2, chy + chh / 2); c.scale(sp, sp); c.fillStyle = vgrad(c, -chh / 2, chh / 2, ca, cb); rr(c, -cwid / 2, -chh / 2, cwid, chh, 8); c.fill(); c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(-cwid / 2 + 4, -chh / 2 + 3, cwid - 8, 8); tx(c, lab, 0, 2, key === 'NC' ? 22 : 30, key === 'NC' ? '#2a1c04' : '#fff', 'center', 'Anton'); c.restore();
        if (r.res === 'NC') { const g = 1 - seg(lt, t0 + 1.2, t0 + 2.2); if (g > 0) { c.save(); c.globalCompositeOperation = 'lighter'; const rg = c.createRadialGradient(chx + 75, chy + chh / 2, 0, chx + 75, chy + chh / 2, 120); rg.addColorStop(0, `rgba(255,210,90,${.7 * g})`); rg.addColorStop(1, 'rgba(255,210,90,0)'); c.fillStyle = rg; c.fillRect(chx - 60, chy - 80, 280, 200); c.restore(); } } }
      // gold ding flash
      const f = 1 - seg(lt, t0, t0 + .7); if (f > 0) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,205,80,${.55 * f})`; rr(c, 10, ry, W - 20, RH - 6, 8); c.fill(); c.strokeStyle = `rgba(255,230,140,${f})`; c.lineWidth = 3; c.stroke();
        // bell rings
        for (let q = 0; q < 2; q++) { const rq = 10 + (1 - f) * 40 + q * 14; c.strokeStyle = `rgba(255,220,120,${f * .8})`; c.lineWidth = 2; c.beginPath(); c.arc(W - 4, ry + RH / 2 - 3, rq, -1.2, 1.2); c.stroke(); } c.restore(); }
      c.restore();
      if (!spin) { if (r.res === 'W') w++; else if (r.res === 'L') l++; else if (r.res === 'NC') nc++; else d++; }
    });
    // tally footer
    const fy = H - 30; c.fillStyle = 'rgba(201,162,58,.5)'; c.fillRect(16, fy - 22, W - 32, 2);
    const parts = [['W', w, RES.W[0]], ['L', l, RES.L[0]], ['D', d, RES.D[0]], ['NC', nc, RES.NC[0]]]; parts.forEach(([k, v, col], i) => { const px = 40 + i * 88; tx(c, k, px, fy, 22, col, 'left', 'Anton'); tx(c, String(v), px + (k === 'NC' ? 34 : 22), fy, 26, '#f4f2ea', 'left', 'Anton'); });
    c.restore();
  };

  // VERSION 1 / VERSION 2 story stamp, centre.
  KS.stamp = (c, x, y, s = 1, which = 1, t = 1, crack = 0) => {
    if (t <= 0) return; const u = cl(t), sc = s * (1 + (1 - eo(u)) * 1.6), a = cl(u * 2.5);
    const two = which === 2, col = two ? '#c8262e' : '#4a6078', L1 = two ? 'VERSION 2' : 'VERSION 1', L2 = two ? 'TOXIC' : 'NOTHING BAD HAPPENED';
    const W = 760, H = 250, R0 = rnd(two ? 77 : 55);
    const body = (cc) => { cc.strokeStyle = col; cc.lineWidth = 12; rr(cc, -W / 2, -H / 2, W, H, 18); cc.stroke(); cc.lineWidth = 4; rr(cc, -W / 2 + 16, -H / 2 + 16, W - 32, H - 32, 10); cc.stroke();
      tx(cc, L1, 0, -48, 78, col, 'center', 'Anton'); cc.fillStyle = col; cc.fillRect(-W / 2 + 60, -6, W - 120, 5); tx(cc, L2, 0, 58, fit(cc, L2, W - 110, two ? 110 : 72, 'Anton'), col, 'center', 'Anton');
      cc.save(); cc.globalCompositeOperation = 'destination-out'; for (let k = 0; k < 90; k++) { cc.globalAlpha = .25 + R0() * .6; cc.beginPath(); cc.arc((R0() - .5) * W, (R0() - .5) * H, 1 + R0() * 4, 0, 7); cc.fill(); } cc.restore(); };
    // zigzag crack line
    const zz = [[-30, -H / 2 - 20], [18, -70], [-22, -20], [26, 30], [-14, 80], [20, H / 2 + 20]];
    c.save(); c.translate(x, y); c.rotate(two ? .05 : -.07); c.scale(sc, sc); c.globalAlpha = a * .93;
    // impact dust
    if (u < 1) { c.save(); c.globalAlpha = (1 - u) * .5; c.strokeStyle = col; c.lineWidth = 6; for (let k = 0; k < 10; k++) { const an = k * .628, r0 = W * .5 + (1 - u) * 40; c.beginPath(); c.moveTo(Math.cos(an) * r0, Math.sin(an) * r0 * .5); c.lineTo(Math.cos(an) * (r0 + 40), Math.sin(an) * (r0 + 40) * .5); c.stroke(); } c.restore(); }
    // draw on an offscreen layer so destination-out speckles only eat the stamp
    const cv = KS._stampCv || (KS._stampCv = document.createElement('canvas')); cv.width = W + 40; cv.height = H + 40; const cc = cv.getContext('2d'); cc.clearRect(0, 0, cv.width, cv.height); cc.save(); cc.translate(cv.width / 2, cv.height / 2); body(cc); cc.restore();
    if (crack <= 0) c.drawImage(cv, -cv.width / 2, -cv.height / 2);
    else { const d = eo(cl(crack)) * 70, rot = eo(cl(crack)) * .12;
      for (const sd of [-1, 1]) { c.save(); c.translate(sd * d, sd * d * .3); c.rotate(sd * rot); c.beginPath(); zz.forEach(([px, py], i) => i ? c.lineTo(px, py) : c.moveTo(px, py)); c.lineTo(sd * (W / 2 + 60), H / 2 + 60); c.lineTo(sd * (W / 2 + 60), -H / 2 - 60); c.closePath(); c.clip(); c.drawImage(cv, -cv.width / 2, -cv.height / 2); c.restore(); }
      c.globalAlpha = a * (1 - cl(crack * 1.5)); c.strokeStyle = INKC; c.lineWidth = 5; c.beginPath(); zz.forEach(([px, py], i) => i ? c.lineTo(px, py) : c.moveTo(px, py)); c.stroke(); }
    c.restore();
  };

  // small pill tag, centre.
  KS.claimTag = (c, x, y, s = 1, text = 'HIS CLAIM', t = 1) => {
    if (t <= 0) return; const p = eback(cl(t)), str = String(text).toUpperCase(); c.save(); c.translate(x, y); c.scale(s * p, s * p); c.globalAlpha = cl(t * 3);
    c.font = '30px Oswald'; const w = c.measureText(str).width + 74, h = 54, warn = /NO |DENI|FALSE|TOXIC/.test(str), dot = warn ? '#e0433a' : '#f2c14a';
    c.save(); drop(c, 14, 6, .45); c.fillStyle = vgrad(c, -h / 2, h / 2, '#2a2932', '#141318'); rr(c, -w / 2, -h / 2, w, h, h / 2); c.fill(); c.restore();
    c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 2; rr(c, -w / 2 + 1, -h / 2 + 1, w - 2, h - 2, h / 2); c.stroke();
    c.fillStyle = dot; c.beginPath(); c.arc(-w / 2 + 28, 0, 9, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(-w / 2 + 25, -3, 3, 0, 7); c.fill();
    tx(c, str, -w / 2 + 48, 2, 30, '#f4f2ea', 'left', 'Oswald'); c.restore();
  };

  // subscriber pill, centre.
  KS.subCounter = (c, x, y, s = 1, v = 0, label = 'SUBSCRIBERS') => {
    const num = Math.round(v).toLocaleString('en-GB'); c.save(); c.translate(x, y); c.scale(s, s);
    c.font = '64px Anton'; const nw = c.measureText(num).width; c.font = '22px Oswald'; const lw = c.measureText(label).width; const w = Math.max(nw, lw) + 170, h = 116;
    c.save(); drop(c, 22, 10, .45); c.fillStyle = vgrad(c, -h / 2, h / 2, '#ffffff', '#e4e4ea'); rr(c, -w / 2, -h / 2, w, h, h / 2); c.fill(); c.restore();
    c.strokeStyle = INKC; c.lineWidth = 4; rr(c, -w / 2, -h / 2, w, h, h / 2); c.stroke();
    const ix = -w / 2 + 70; c.fillStyle = vgrad(c, -30, 30, '#ff3b30', '#c4121a'); rr(c, ix - 42, -30, 84, 60, 16); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(ix - 10, -16); c.lineTo(ix + 16, 0); c.lineTo(ix - 10, 16); c.closePath(); c.fill();
    tx(c, num, ix + 60, -10, 64, '#16161c', 'left', 'Anton'); tx(c, label, ix + 62, 36, 22, '#6a6a74', 'left', 'Oswald'); c.restore();
  };

  // ring light on a stand, bottom-centre.
  KS.ringlight = (c, x, y, s = 1, on = 1) => {
    on = typeof on === 'boolean' ? +on : cl(on); c.save(); c.translate(x, y); c.scale(s, s); PR.shadow && PR.shadow(c, 0, 0, 90);
    c.strokeStyle = '#26262c'; c.lineWidth = 7; c.lineCap = 'round'; for (const dx of [-70, 0, 70]) { c.beginPath(); c.moveTo(0, -60); c.lineTo(dx, dx ? 0 : -10); c.stroke(); }
    c.fillStyle = vgrad(c, -330, -60, '#4a4a52', '#2a2a30'); c.fillRect(-6, -330, 12, 270); c.fillStyle = '#1a1a1e'; c.fillRect(-10, -200, 20, 18);
    const cy = -390;
    if (on > 0) { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(0, cy, 40, 0, cy, 240); g.addColorStop(0, `rgba(255,250,235,${.55 * on})`); g.addColorStop(1, 'rgba(255,250,235,0)'); c.fillStyle = g; c.fillRect(-250, cy - 250, 500, 500); c.restore(); }
    c.lineWidth = 26; c.strokeStyle = '#1c1c20'; c.beginPath(); c.arc(0, cy, 70, 0, 7); c.stroke();
    c.lineWidth = 15; c.strokeStyle = on > 0 ? `rgb(${200 + 55 * on},${200 + 52 * on},${200 + 40 * on})` : '#8a8a90'; c.beginPath(); c.arc(0, cy, 70, 0, 7); c.stroke();
    c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.arc(0, cy, 64, 3.6, 4.6); c.stroke();
    c.fillStyle = '#2a2a30'; rr(c, -24, cy - 2, 48, 86, 8); c.fill(); c.fillStyle = '#0c0c10'; rr(c, -19, cy + 4, 38, 72, 5); c.fill(); // phone holder
    c.restore();
  };

  // camera on tripod, bottom-centre; rec 0..1 = red light intensity (pass a blinking value).
  KS.camera = (c, x, y, s = 1, rec = 0) => {
    c.save(); c.translate(x, y); c.scale(s, s); PR.shadow && PR.shadow(c, 0, 0, 90);
    c.strokeStyle = '#2a2a30'; c.lineWidth = 8; c.lineCap = 'round'; for (const dx of [-80, 0, 80]) { c.beginPath(); c.moveTo(0, -200); c.lineTo(dx, dx ? 0 : -12); c.stroke(); }
    c.fillStyle = '#3a3a42'; c.fillRect(-7, -250, 14, 60); c.fillStyle = '#1e1e24'; rr(c, -40, -262, 80, 16, 4); c.fill();
    c.save(); drop(c, 12, 6, .35); c.fillStyle = vgrad(c, -360, -262, '#3c3c44', '#1c1c22'); rr(c, -90, -360, 160, 98, 12); c.fill(); c.restore();
    c.strokeStyle = INKC; c.lineWidth = 3; rr(c, -90, -360, 160, 98, 12); c.stroke();
    c.fillStyle = '#2a2a30'; rr(c, -40, -382, 70, 24, 5); c.fill();
    c.fillStyle = vgrad(c, -350, -272, '#2a2a30', '#101014'); rr(c, 66, -346, 64, 72, 8); c.fill(); c.stroke();
    c.fillStyle = '#0a0a10'; c.beginPath(); c.ellipse(130, -310, 14, 34, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(120,170,255,.55)'; c.beginPath(); c.ellipse(132, -318, 5, 12, 0, 0, 7); c.fill();
    c.fillStyle = '#16161a'; rr(c, -130, -350, 44, 62, 6); c.fill(); c.fillStyle = '#3a5a7a'; rr(c, -125, -344, 34, 50, 4); c.fill();
    const r = cl(rec); c.fillStyle = r > 0 ? `rgb(${120 + 135 * r},${30 + 20 * r},${30})` : '#4a1a1a'; c.beginPath(); c.arc(-60, -340, 8, 0, 7); c.fill();
    if (r > 0) { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(-60, -340, 0, -60, -340, 40); g.addColorStop(0, `rgba(255,60,50,${.8 * r})`); g.addColorStop(1, 'rgba(255,60,50,0)'); c.fillStyle = g; c.fillRect(-100, -380, 80, 80); c.restore(); tx(c, 'REC', -44, -340, 16, `rgba(255,90,80,${r})`, 'left', 'Oswald'); }
    c.restore();
  };

  // row of n empty chairs with mic stands, bottom-centre of the row; t 0..1 pops them in one by one.
  const CH = ['#2a2a30', '#8a2a2e', '#2a4a7a', '#3a6a4a', '#5a3a6a', '#7a5a2a', '#4a4a52'];
  KS.chairRow = (c, x, y, s = 1, n = 7, t = 1) => {
    const gap = 200; c.save(); c.translate(x, y); c.scale(s, s);
    for (let k = 0; k < n; k++) { const p = eback(seg(t, k / (n + 2), k / (n + 2) + .3)); if (p <= 0) continue; const cx = (k - (n - 1) / 2) * gap, col = CH[k % CH.length];
      c.save(); c.translate(cx, 0); c.scale(p, p); PR.shadow && PR.shadow(c, 0, 0, 80);
      c.strokeStyle = '#1a1a1e'; c.lineWidth = 6; c.lineCap = 'round'; for (const dx of [-50, -20, 20, 50]) { c.beginPath(); c.moveTo(0, -20); c.lineTo(dx, -2); c.stroke(); }
      c.fillStyle = '#2a2a2e'; c.fillRect(-5, -110, 10, 92);
      c.save(); drop(c, 10, 5, .3); c.fillStyle = vgrad(c, -330, -120, sh(col, .2), col); rr(c, -52, -330, 104, 200, 26); c.fill(); c.fillStyle = vgrad(c, -140, -100, col, '#141418'); rr(c, -68, -142, 136, 38, 14); c.fill(); c.restore();
      c.strokeStyle = INKC; c.lineWidth = 3; rr(c, -52, -330, 104, 200, 26); c.stroke(); rr(c, -68, -142, 136, 38, 14); c.stroke();
      c.fillStyle = 'rgba(255,255,255,.12)'; rr(c, -40, -320, 30, 170, 14); c.fill();
      // mic stand in front-right
      c.strokeStyle = '#3a3a40'; c.lineWidth = 5; c.beginPath(); c.moveTo(62, 0); c.lineTo(62, -190); c.lineTo(30, -230); c.stroke(); c.fillStyle = '#2a2a30'; c.beginPath(); c.ellipse(62, 0, 24, 6, 0, 0, 7); c.fill();
      c.fillStyle = vgrad(c, -262, -222, '#5a5a62', '#22222a'); rr(c, 14, -262, 26, 44, 12); c.fill(); c.restore(); }
    c.restore();
  };

  KS.bottle = (c, x, y, s = 1, col) => PR.bottle(c, x, y, s, { col });

  // football, centred at x,y radius r; spin = rotation (radians).
  KS.ball = (c, x, y, r = 40, spin = 0) => {
    c.save(); c.translate(x, y); PR.shadow && PR.shadow(c, 0, r * 1.05, r * 1.1, .25);
    c.beginPath(); c.arc(0, 0, r, 0, 7); c.save(); c.clip(); c.fillStyle = '#f6f6f2'; c.fillRect(-r, -r, 2 * r, 2 * r);
    c.rotate(spin); c.fillStyle = '#1c1c22';
    const pent = (px, py, pr, ro) => { c.beginPath(); for (let i = 0; i < 5; i++) { const a = ro + i * 1.2566; c.lineTo(px + Math.cos(a) * pr, py + Math.sin(a) * pr); } c.closePath(); c.fill(); };
    pent(0, 0, r * .3, -1.5708); for (let i = 0; i < 5; i++) { const a = -1.5708 + i * 1.2566 + .628; pent(Math.cos(a) * r * .86, Math.sin(a) * r * .86, r * .28, a + 3.14); }
    c.strokeStyle = '#1c1c22'; c.lineWidth = r * .035; for (let i = 0; i < 5; i++) { const a = -1.5708 + i * 1.2566; c.beginPath(); c.moveTo(Math.cos(a) * r * .3, Math.sin(a) * r * .3); c.lineTo(Math.cos(a) * r * .62, Math.sin(a) * r * .62); c.stroke(); }
    c.restore(); c.rotate(0);
    const g = c.createRadialGradient(-r * .35, -r * .4, r * .1, 0, 0, r); g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(.6, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.35)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
    c.strokeStyle = INKC; c.lineWidth = Math.max(2, r * .06); c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); c.restore();
  };

  // pair of boxing gloves hanging from laces on a hook, centre of the pair.
  KS.gloves = (c, x, y, s = 1, col = '#c8262e') => {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#8a8a90'; c.beginPath(); c.arc(0, -150, 9, 0, 7); c.fill();
    c.strokeStyle = '#f0ece0'; c.lineWidth = 4; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(0, -150); c.quadraticCurveTo(sd * 30, -110, sd * 62, -64); c.stroke(); }
    for (const sd of [-1, 1]) { c.save(); c.translate(sd * 70, 10); c.rotate(sd * .12); c.scale(sd, 1);
      c.save(); drop(c, 14, 8, .4); c.fillStyle = vgrad(c, -70, 80, sh(col, .25), sh(col, -.3));
      c.beginPath(); c.moveTo(-40, -70); c.lineTo(40, -70); c.lineTo(46, -20); c.bezierCurveTo(70, 0, 66, 90, 10, 92); c.bezierCurveTo(-50, 96, -66, 40, -54, 0); c.closePath(); c.fill(); c.restore();
      c.strokeStyle = INKC; c.lineWidth = 3.5; c.stroke();
      c.fillStyle = sh(col, -.1); c.beginPath(); c.ellipse(-50, 30, 14, 30, -.3, 0, 7); c.fill(); c.stroke();
      c.fillStyle = '#f4f2ea'; rr(c, -44, -78, 88, 30, 6); c.fill(); c.stroke(); c.strokeStyle = '#c8c4b8'; c.lineWidth = 2; for (let k = -30; k <= 30; k += 15) { c.beginPath(); c.moveTo(k, -74); c.lineTo(k, -52); c.stroke(); }
      c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.ellipse(16, 20, 12, 34, .2, 0, 7); c.fill(); c.restore(); }
    c.restore();
  };

  // phone chat UI, centre. msgs [{from, text, side:'l'|'r', t}], typing dots 0.8 s before each message.
  KS.phone = (c, x, y, s = 1, msgs = [], t = 0, opts = {}) => {
    const W = 340, H = 680; c.save(); c.translate(x, y); c.scale(s, s);
    c.save(); drop(c, 30, 14, .5); c.fillStyle = '#16161c'; rr(c, -W / 2 - 14, -H / 2 - 14, W + 28, H + 28, 44); c.fill(); c.restore();
    c.strokeStyle = INKC; c.lineWidth = 4; rr(c, -W / 2 - 14, -H / 2 - 14, W + 28, H + 28, 44); c.stroke();
    c.save(); rr(c, -W / 2, -H / 2, W, H, 32); c.clip(); c.fillStyle = vgrad(c, -H / 2, H / 2, '#f4f3f8', '#e6e5ee'); c.fillRect(-W / 2, -H / 2, W, H);
    // header
    const other = (msgs.find(m => m.side !== 'r') || {}).from || opts.title || 'CHAT';
    c.fillStyle = 'rgba(255,255,255,.9)'; c.fillRect(-W / 2, -H / 2, W, 96); c.fillStyle = '#d4d4dc'; c.fillRect(-W / 2, -H / 2 + 96, W, 2);
    c.fillStyle = '#8a7ac8'; c.beginPath(); c.arc(0, -H / 2 + 46, 20, 0, 7); c.fill(); tx(c, String(other)[0] || '?', 0, -H / 2 + 47, 22, '#fff', 'center', 'Anton'); tx(c, String(other).toUpperCase(), 0, -H / 2 + 80, 16, '#3a3a44', 'center', 'Oswald');
    c.fillStyle = '#16161c'; rr(c, -50, -H / 2 + 6, 100, 22, 11); c.fill();
    // lay out bubbles
    const px = 21, lh = 27, maxW = 210, items = [];
    c.font = `${px}px Oswald`;
    msgs.forEach(m => { const mt = m.t ?? 0; if (t < mt - .8) return; const typing = t < mt; const words = String(m.text || '').split(' '), lines = []; let cur = '';
      words.forEach(wd => { const tt = cur ? cur + ' ' + wd : wd; if (c.measureText(tt).width > maxW && cur) { lines.push(cur); cur = wd; } else cur = tt; }); if (cur) lines.push(cur);
      const bw = typing ? 74 : Math.max(...lines.map(l => c.measureText(l).width)) + 32, bh = typing ? 44 : lines.length * lh + 20;
      items.push({ m, typing, lines, bw, bh, a: typing ? cl((t - mt + .8) / .2) : eback(seg(t, mt, mt + .3)) }); });
    const tot = items.reduce((a, it) => a + it.bh + 14, 0), top = -H / 2 + 112, room = H - 130;
    let yy = top - Math.max(0, tot - room);
    items.forEach(it => { const r = (it.m.side || 'l') === 'r', bx = r ? W / 2 - 14 - it.bw : -W / 2 + 14;
      c.save(); c.translate(bx + (r ? it.bw : 0), yy + it.bh / 2); c.scale(it.a, it.a); c.translate(-(bx + (r ? it.bw : 0)), -(yy + it.bh / 2));
      c.fillStyle = r ? vgrad(c, yy, yy + it.bh, '#3a8bff', '#1f6ae0') : '#ffffff'; rr(c, bx, yy, it.bw, it.bh, 20); c.fill(); if (!r) { c.strokeStyle = '#d0d0d8'; c.lineWidth = 1.5; c.stroke(); }
      if (it.typing) { for (let k = 0; k < 3; k++) { const b = Math.sin(t * 9 - k * .9); c.fillStyle = r ? 'rgba(255,255,255,.9)' : '#8a8a94'; c.beginPath(); c.arc(bx + 20 + k * 17, yy + it.bh / 2 - Math.max(0, b) * 5, 5.5, 0, 7); c.fill(); } }
      else it.lines.forEach((l, j) => tx(c, l, bx + 16, yy + 10 + lh / 2 + j * lh, px, r ? '#fff' : '#1a1a22', 'left', 'Oswald'));
      c.restore(); yy += it.bh + 14; });
    c.restore(); c.restore();
  };

  // football scarf held out, centre.
  KS.scarf = (c, x, y, s = 1, text = 'SIDEMEN FC', cols = ['#c8262e', '#f4f4f6']) => {
    const W = 860, H = 110, N = 40; c.save(); c.translate(x, y); c.scale(s, s);
    const wv = (u) => Math.sin(u * Math.PI * 2) * 10;
    // fringe
    c.strokeStyle = cols[0]; c.lineWidth = 4; for (const sd of [-1, 1]) for (let k = 0; k < 9; k++) { const fy = -H / 2 + 8 + k * (H - 16) / 8, ex = sd * W / 2; c.beginPath(); c.moveTo(ex, fy + wv(sd > 0 ? 1 : 0)); c.lineTo(ex + sd * 34, fy + 6 + wv(sd > 0 ? 1 : 0)); c.stroke(); }
    c.save(); drop(c, 16, 8, .35); c.beginPath(); for (let i = 0; i <= N; i++) { const u = i / N; c.lineTo(-W / 2 + u * W, -H / 2 + wv(u)); } for (let i = N; i >= 0; i--) { const u = i / N; c.lineTo(-W / 2 + u * W, H / 2 + wv(u)); } c.closePath(); c.fillStyle = cols[0]; c.fill(); c.restore();
    c.save(); c.clip ? 0 : 0;
    for (let i = 0; i < N; i++) { const u0 = i / N, u1 = (i + 1) / N, xa = -W / 2 + u0 * W, xb = -W / 2 + u1 * W + 1, endBand = u0 < .14 || u0 >= .86;
      const band = endBand ? (Math.floor(u0 * N / 2) % 2 ? cols[1] : cols[0]) : cols[0];
      c.fillStyle = band; c.beginPath(); c.moveTo(xa, -H / 2 + wv(u0)); c.lineTo(xb, -H / 2 + wv(u1)); c.lineTo(xb, H / 2 + wv(u1)); c.lineTo(xa, H / 2 + wv(u0)); c.closePath(); c.fill();
      if (!endBand) { c.fillStyle = cols[1]; c.fillRect(xa, -H / 2 + wv(u0) + 10, xb - xa, 8); c.fillRect(xa, H / 2 + wv(u0) - 18, xb - xa, 8); }
      c.fillStyle = `rgba(0,0,0,${.12 * (1 + Math.cos(u0 * Math.PI * 2)) / 2})`; c.beginPath(); c.moveTo(xa, -H / 2 + wv(u0)); c.lineTo(xb, -H / 2 + wv(u1)); c.lineTo(xb, H / 2 + wv(u1)); c.lineTo(xa, H / 2 + wv(u0)); c.closePath(); c.fill(); }
    c.restore();
    // text letters follow the wave
    const str = String(text).toUpperCase(); c.font = '62px Anton'; const tw = c.measureText(str).width, sc = Math.min(1, W * .66 / tw); let cx = -tw * sc / 2;
    for (const ch of str) { const cw = c.measureText(ch).width * sc, u = (cx + cw / 2 + W / 2) / W; c.save(); c.translate(cx + cw / 2, wv(u) + 4); c.rotate(Math.cos(u * Math.PI * 2) * .08); c.scale(sc, sc); tx(c, ch, 0, 0, 62, cols[1], 'center', 'Anton'); c.restore(); cx += cw; }
    // hands holding the ends
    for (const sd of [-1, 1]) { c.fillStyle = '#c8946a'; c.strokeStyle = INKC; c.lineWidth = 3; c.beginPath(); c.ellipse(sd * (W / 2 - 40), wv(sd > 0 ? 1 : 0) + 4, 30, 40, 0, 0, 7); c.fill(); c.stroke(); }
    c.restore();
  };

  // statement sheet with 6 signature lines, centre. sig 0..6 drawn, hi 0..1 highlight sweep on the key line.
  KS.statement = (c, x, y, s = 1, sig = 0, hi = 0, opts = {}) => {
    const W = 560, H = 760; c.save(); c.translate(x, y); c.scale(s, s); c.rotate(opts.rot ?? -.015);
    c.save(); drop(c, 26, 12, .45); c.fillStyle = vgrad(c, -H / 2, H / 2, '#fbf8f0', '#efe9da'); c.fillRect(-W / 2, -H / 2, W, H); c.restore();
    c.strokeStyle = 'rgba(60,50,30,.35)'; c.lineWidth = 2; c.strokeRect(-W / 2, -H / 2, W, H);
    tx(c, opts.title || 'STATEMENT', 0, -H / 2 + 62, 48, '#1a1a22', 'center', 'Anton'); c.fillStyle = '#c8262e'; c.fillRect(-60, -H / 2 + 96, 120, 4);
    const R1 = rnd(9); const ly0 = -H / 2 + 140; const KEY = 4;
    for (let k = 0; k < 9; k++) { const yy = ly0 + k * 34, w = k === 8 ? 220 : 400 + R1() * 60;
      if (k === KEY && hi > 0) { c.fillStyle = 'rgba(255,214,60,.75)'; c.fillRect(-W / 2 + 40, yy - 15, (W - 70) * eo(cl(hi)), 30); }
      c.fillStyle = k === KEY ? '#3a3a44' : '#9a968c'; let xx = -W / 2 + 50; while (xx < -W / 2 + 50 + w) { const ww = 20 + R1() * 50; c.fillRect(xx, yy - 4, Math.min(ww, -W / 2 + 50 + w - xx), 9); xx += ww + 10; } }
    // signatures 2 x 3
    for (let k = 0; k < 6; k++) { const col = k % 2, row = Math.floor(k / 2), sx = col ? 40 : -W / 2 + 50, sy = H / 2 - 210 + row * 74, sw = 190;
      c.fillStyle = '#5a564e'; c.fillRect(sx, sy, sw, 2); c.fillStyle = '#a8a49a'; c.fillRect(sx, sy + 12, 70, 5);
      const f = cl(sig - k); if (f <= 0) continue; const Rs = rnd(100 + k), pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([sx + 8 + u * (sw - 30), sy - 14 + Math.sin(u * (9 + Rs() * 2) + k) * (10 + Rs() * 6) * (1 - u * .4) - u * 6]); }
      c.strokeStyle = '#1a2a6a'; c.lineWidth = 3; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); const m = Math.max(1, Math.round(pts.length * f)); for (let i = 0; i < m; i++) i ? c.lineTo(pts[i][0], pts[i][1]) : c.moveTo(pts[i][0], pts[i][1]); c.stroke(); }
    c.restore();
  };
  return KS;
})();
