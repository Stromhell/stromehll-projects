// Logan Paul / George Janko (LJ) kit: cast + props for "Logan Paul Proved George Janko Right". Loaded after pr_kit, wn_kit, jd_kit, lt_kit, ks_kit. window.LJ.
// All people are stylised Gumball-rig stand-ins: NO likeness, no real logos (Impaulsive, Prime, Celsius, CryptoZoo = plain text only, our font).
// CAST (each returns { look }; spread into a figure: { x, y, s, ...LJ.GEORGE(), pose, mood, t }):
//   LJ.LOGAN(v)   = PR.LOGAN() (swept light-brown hair, white hoodie); v 'blue' blue hoodie; 'young' slimmer vlog-era (scale 1.0, grey tee)
//   LJ.GEORGE(v)  George Janko: dark curly hair, short dark beard, olive-tan skin, cream hoodie; v 'young' (no beard, scale .98)
//   LJ.MIKE()     Mike Majlak: dark slicked hair, stubble, black tee, bare tattooed arms (stylised)
//   LJ.BOBBY()    Bobby Lee (comedian): short black hair, round glasses, loud orange patterned shirt, shorter (scale .94)
//   LJ.MARK()     Mark Dohner: curly blond hair, grey tee, slim, young
//   LJ.JAKE()     Jake Paul: short dark-blond hair, black tee, stubble
//   LJ.COFFEE()   Coffeezilla (investigator): shaved head, dark suit, white shirt, dark tie
//   LJ.JUDGE()    federal judge: grey hair, glasses, black robe
//   LJ.GUEST()    young Christian creator: neat brown hair, denim jacket
//   LJ.KSI()      = PR.KSI();  LJ.BUYER(k) crowd/buyer (= WN.VIEWER), LJ.PASSER(k) street passer-by
// PROPS (all implemented). World props take the SAME s as the figures beside them (figure at s 1 ~ 250 px tall; adult ~600 px on plates means s ~2.4):
//   LJ.bill(c, lt, lines, opts)   THE BILL: screen-space thermal till receipt hanging from a printer slot, top-right (x 1520..1880, y 30.., max height 560 then older lines scroll up).
//                                  lines [{text, t, red, flash}]: each prints at its t (same clock as lt; t <= 0 = already printed) with paper feed + typewriter reveal + yellow highlight flash;
//                                  'LABEL: VALUE' splits into label left / dotted leader / value right; red:true = red ink; flash: time to re-flash an old line.
//                                  opts {alpha, big 0..1 (eases to a centred full-screen receipt, dims bg), scroll 0..1 (extra scroll in big view), tear: s (paper rips free of the printer,
//                                  jagged top edge, drops + tilts), total: {text, t} (double rule + red boxed stamped TOTAL)}. Add 'tick'/'paper' sfx at the line t values yourself.
//   LJ.claim(c, x, y, s, who, t)  pill CENTRE: 'GEORGE' -> GEORGE'S ACCOUNT (amber), 'MARK' -> MARK'S ACCOUNT (amber), 'LOGAN' -> LOGAN'S VERSION (blue), else text as is (grey); t 0..1 pop
//   LJ.invoice(c, x, y, s, rows, t, opts?)  invoice card CENTRE; rows [{l, r, t, red}] tick in when t >= row.t (t = clock); dashed STAMP slot bottom-right; opts {title, no, date, stamp:{text,col,t}}
//   LJ.stamp(c, x, y, s, text, col, t) = LJ.receiptStamp   rubber stamp thump CENTRE (QUIT, FIRED, FRAUD, CANCELLED, SORRY...), t 0..1; col default red
//   LJ.mattress(c, x, y, s)       blue air mattress bottom-centre (length ~ figure height), crumpled sheet, pillow at LEFT end
//   LJ.stick(c, x, y, s, glow)    hockey stick in a glass case on a plinth, bottom-centre (case top ~ head height), glow 0..1 spotlight
//   LJ.egg(c, x, y, s, crack, kind)  fantasy NFT egg on a glowing pedestal, bottom-centre (~ waist high at same s); crack 0..1; kind 'animal' (cute hybrid pops up) | 'empty' (dust puff)
//   LJ.can(c, x, y, s, text)      hand-sized plain silver can CENTRE (34x70 at s 1), text vertical in Anton
//   LJ.form(c, x, y, s, hi, scroll)  long release form CENTRE (520x640 window), 'I GIVE UP MY RIGHT TO SUE' highlighted red with hi 0..1 (line sits at scroll ~.55 centre); scroll 0..1
//   LJ.gavel(c, x, y, s, a)       gavel + block bottom-centre, a 0..1 swing (1 = struck, with impact lines)
//   LJ.bible(c, x, y, s)          closed Bible bottom-centre;  LJ.cross(c, x, y, s) gold cross pendant CENTRE with chain going up (s ~ figure s)
//   LJ.eggScreen(c, x, y, w, h, t)  wall screen, x,y = TOP-LEFT, w x h: purple fantasy zoo, eggs hatching on a loop, plain CRYPTOZOO title
//   LJ.chat(c, x, y, s, msgs, t, opts?{title})  group chat phone CENTRE (KS.phone look); msgs [{from, text, side 'l'|'r', t, img:'graph'}], img bubble draws a rising green graph + text in Anton
window.LJ = (() => {
  const LJ = {};
  const L = (o, add) => { const r = JSON.parse(JSON.stringify(o)); if (add) { if (add.look) Object.assign(r.look, add.look); if (add.wn) r.look.wn = Object.assign({}, r.look.wn || {}, add.wn); if (add.pr) r.look.pr = Object.assign({}, r.look.pr || {}, add.pr); } return r; };
  LJ.LOGAN = (v) => v === 'blue' ? PR.LOGAN({ blue: true }) : v === 'young' ? L(PR.LOGAN(), { look: { top: 'tee', topCol: '#9aa0aa', inner: '#9aa0aa', seed: 3001 }, pr: { scale: 1.0, stubble: null } }) : PR.LOGAN();
  LJ.GEORGE = (v) => L(PR.LOGAN(), { look: { hair: 'curly', hairCol: '#1e1612', streak: '#2e2218', skin: '#d6a27a', top: 'hoodie', topCol: '#e8dcc4', inner: '#e8dcc4', innerStripe: '#cbbda0', legs: '#3a3a40', seed: 3010 }, wn: v === 'young' ? {} : { beard: 'short', beardCol: '#1e1612' }, pr: { stubble: v === 'young' ? null : '#1e1612', scale: v === 'young' ? .98 : 1.02 } });
  LJ.MIKE = () => L(PR.KSI(), { look: { hair: 'swept', hairCol: '#16120e', streak: '#2a221a', skin: '#e8b890', top: 'tee', topCol: '#141418', inner: '#141418', seed: 3020 }, pr: { chain: false, stubble: '#2a2018', scale: 1.04 } });
  LJ.BOBBY = () => L(PR.LOGAN(), { look: { hair: 'short', hairCol: '#0e0c0c', streak: '#1e1a1a', skin: '#e6c08e', glasses: true, top: 'shirt', topCol: '#e8742a', inner: '#e8742a', tie: null, legs: '#2a2a30', seed: 3030 }, pr: { stubble: null, scale: .94 } });
  LJ.MARK = () => L(PR.LOGAN(), { look: { hair: 'curly', hairCol: '#e2c070', streak: '#f2d890', skin: '#f4d0b0', top: 'tee', topCol: '#8a8e96', inner: '#8a8e96', legs: '#2a3040', seed: 3040 }, pr: { stubble: null, scale: .98 } });
  LJ.JAKE = () => L(PR.LOGAN(), { look: { hair: 'short', hairCol: '#b89a62', streak: '#d0b47a', top: 'tee', topCol: '#16161a', inner: '#16161a', seed: 3050 }, pr: { stubble: '#8a7040', scale: 1.04 } });
  LJ.COFFEE = () => L(PR.SENATOR(), { look: { hair: 'bald', hairCol: '#2a2018', skin: '#f0c4a0', glasses: false, topCol: '#1a1c22', legs: '#1a1c22', tie: '#2a2a34', seed: 3060 } });
  LJ.JUDGE = () => L(PR.SENATOR(), { look: { topCol: '#101014', inner: '#101014', tie: null, legs: '#101014', seed: 3070 } });
  LJ.GUEST = () => L(PR.LOGAN(), { look: { hair: 'neat', hairCol: '#5a3a22', streak: '#7a5232', skin: '#f2c8a4', top: 'jacket', topCol: '#4a6a9a', inner: '#f0f0ee', tie: null, seed: 3080 }, pr: { stubble: null, scale: 1.0 } });
  LJ.KSI = () => PR.KSI();
  LJ.BUYER = (k = 0) => WN.VIEWER(k);
  LJ.PASSER = (k = 0) => KS.FAN(k);
  // ======================= PROPS =======================
  const cl = (v) => Math.max(0, Math.min(1, v));
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const eo = (u) => 1 - Math.pow(1 - u, 3), eio = (u) => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  const eback = (u) => { const c1 = 1.70158, c3 = c1 + 1; return u <= 0 ? 0 : 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); };
  const INK = '#1a1410', RED = '#c8262e', FH = 450; // design units; props rescale so they match figures drawn at the SAME s (a figure at s = 1 is ~250 px tall)
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const tx = (c, s, x, y, px, col = '#fff', al = 'left', fam = 'Oswald') => { c.font = `${px}px ${fam}`; c.fillStyle = col; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(s, x, y); };
  const fit = (c, s, maxW, px, fam) => { c.font = `${px}px ${fam}`; const w = c.measureText(s).width; return w > maxW ? px * maxW / w : px; };
  const drop = (c, blur = 18, oy = 8, a = .4) => { c.shadowColor = `rgba(0,0,0,${a})`; c.shadowBlur = blur; c.shadowOffsetY = oy; };
  const vgrad = (c, y0, y1, ...cols) => { const g = c.createLinearGradient(0, y0, 0, y1); (cols.length > 1 ? cols : [cols[0], cols[0]]).forEach((k, i, a) => g.addColorStop(i / (a.length - 1), k)); return g; };
  const hgrad = (c, x0, x1, ...cols) => { const g = c.createLinearGradient(x0, 0, x1, 0); (cols.length > 1 ? cols : [cols[0], cols[0]]).forEach((k, i, a) => g.addColorStop(i / (a.length - 1), k)); return g; };
  const rnd = (seed) => { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
  const glow = (c, x, y, rad, col, a) => { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(x - rad, y - rad, rad * 2, rad * 2); c.restore(); };
  const shadow = (c, x, y, w, a = .35) => { if (window.PR && PR.shadow) PR.shadow(c, x, y, w, a); };
  const jag = (c, x0, x1, y, amp, step, r, dir = 1) => { for (let x = x0; step > 0 ? x <= x1 + .1 : x >= x1 - .1; x += step) c.lineTo(x, y + (((x - x0) / step) % 2 ? amp : 0) * dir + (r ? (r() - .5) * amp * .4 : 0)); };

  // ---- THE BILL: screen-space thermal receipt, top-right ----
  LJ.bill = (c, lt, lines = [], opts = {}) => {
    const al = opts.alpha ?? 1; if (al <= 0) return; const big = eio(cl(opts.big || 0));
    const W = 360, HD = 92, LH = 42, PADB = 40, MAXH = 560 + (720 - 560) * big;
    const tot = opts.total, totOn = tot && lt >= (tot.t ?? 0), totU = totOn ? seg(lt, tot.t ?? 0, (tot.t ?? 0) + .35) : 0;
    // content height with smooth paper feed for the newest lines
    let feed = 0; const vis = []; lines.forEach(l => { const t0 = l.t ?? 0; if (t0 > 0 && lt < t0) return; const u = t0 <= 0 ? 1 : seg(lt, t0, t0 + .3); vis.push({ l, u, t0 }); feed += LH * eo(u); });
    const totH = totOn ? 118 * eo(totU) : 0, content = feed + totH, H = Math.min(MAXH, HD + content + PADB), over = Math.max(0, HD + content + PADB - MAXH) + (opts.scroll || 0) * feed * big;
    const tear = opts.tear != null && lt >= opts.tear ? seg(lt, opts.tear, opts.tear + .45) : 0;
    const x0 = 1520, y0 = 30, sc1 = 1.55, sc = 1 + (sc1 - 1) * big, cx = x0 + W / 2 + (960 - x0 - W / 2) * big, ty = y0 + (540 - (y0 + (MAXH * .5) * sc1) + 30) * big;
    c.save(); c.globalAlpha = al;
    if (big > 0) { c.fillStyle = `rgba(8,6,10,${.62 * big})`; c.fillRect(0, 0, 1920, 1080); }
    c.translate(cx, ty); c.scale(sc, sc); c.translate(-W / 2, 0);
    // printer head (the slot the paper comes out of)
    c.save(); c.globalAlpha = al * (1 - tear); drop(c, 16, 6, .5); c.fillStyle = vgrad(c, -26, 14, '#3a3a42', '#16161a'); rr(c, -16, -26, W + 32, 40, 10); c.fill(); c.restore();
    c.save(); c.globalAlpha = al * (1 - tear); c.fillStyle = '#060608'; c.fillRect(-4, 4, W + 8, 6); c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(-10, -22, W + 20, 4);
    const busy = vis.some(v => v.u > 0 && v.u < 1); c.fillStyle = busy && Math.floor(lt * 12) % 2 ? '#5aff7a' : '#2a6a3a'; c.beginPath(); c.arc(W + 2, -6, 5, 0, 7); c.fill(); c.restore();
    // paper (drops + tilts when torn)
    c.save(); c.translate(0, 10 + eo(tear) * 46); if (tear) { c.translate(W / 2, 0); c.rotate(eo(tear) * .035); c.translate(-W / 2, 0); }
    const r = rnd(911); c.save(); drop(c, 22, 12, .45); c.beginPath(); if (tear) { c.moveTo(0, 6); jag(c, 0, W, 0, 8, 12, rnd(5)); } else { c.moveTo(0, 0); c.lineTo(W, 0); } c.lineTo(W, H); jag(c, W, 0, H, 10, -12, null); c.closePath(); c.fillStyle = vgrad(c, 0, H, '#f2efe6', '#fbf9f3', '#ece7da'); c.fill(); c.restore();
    c.save(); c.clip(); // thermal texture + curl shading
    c.fillStyle = hgrad(c, 0, W, 'rgba(120,100,70,.12)', 'rgba(255,255,255,0)', 'rgba(255,255,255,0)', 'rgba(120,100,70,.14)'); c.fillRect(0, 0, W, H);
    for (let k = 0; k < 40; k++) { c.fillStyle = `rgba(120,100,80,${.03 + r() * .04})`; c.fillRect(0, r() * H, W, 1); }
    // header (pinned)
    tx(c, 'THE BILL', W / 2, 40, 46, INK, 'center', 'Anton'); tx(c, 'STAND NEXT TO LOGAN · NO REFUNDS', W / 2, 72, 13, '#6a6258', 'center', 'Oswald');
    c.fillStyle = INK; for (let x = 14; x < W - 14; x += 9) c.fillRect(x, HD - 6, 4, 3);
    // lines area
    c.save(); c.beginPath(); c.rect(0, HD, W, H - HD - 14); c.clip(); c.translate(0, -over);
    let yy = HD + 6;
    vis.forEach(({ l, u, t0 }) => { const h = LH * eo(u); if (h < 1) return; const ink = l.red ? RED : INK, cy = yy + h - LH / 2 - 2, str = String(l.text || '');
      const fl = Math.max(t0 > 0 ? 1 - seg(lt, t0, t0 + .9) : 0, l.flash != null && lt >= l.flash ? 1 - seg(lt, l.flash, l.flash + 1) : 0);
      if (fl > 0) { c.fillStyle = `rgba(255,214,60,${.55 * fl})`; c.fillRect(8, cy - LH / 2 + 3, W - 16, LH - 4); }
      const rev = t0 > 0 ? seg(lt, t0, t0 + .45) : 1; c.save(); c.beginPath(); c.rect(0, cy - LH, 22 + (W - 22) * rev, LH * 2); c.clip();
      const ci = str.indexOf(':'); if (ci > 0 && ci < str.length - 1) { const a = str.slice(0, ci + 1), b = str.slice(ci + 1).trim(); const pb = fit(c, b, W - 150, 25, 'Oswald'); c.font = `${pb}px Oswald`; const bw = c.measureText(b).width;
        const pa = fit(c, a, W - 54 - bw, 21, 'Oswald'); tx(c, a, 18, cy, pa, ink, 'left', 'Oswald'); c.font = `${pa}px Oswald`; const aw = c.measureText(a).width; c.fillStyle = l.red ? 'rgba(200,38,46,.5)' : 'rgba(26,20,16,.35)'; for (let x = 24 + aw; x < W - 24 - bw; x += 7) c.fillRect(x, cy + 6, 2, 2);
        tx(c, b, W - 18, cy, pb, ink, 'right', 'Oswald'); }
      else tx(c, str, 18, cy, fit(c, str, W - 36, 24, 'Oswald'), ink, 'left', 'Oswald');
      c.restore(); yy += h; });
    if (totOn) { const h = 118 * eo(totU); c.save(); c.beginPath(); c.rect(0, yy, W, h); c.clip(); c.fillStyle = INK; c.fillRect(14, yy + 10, W - 28, 3); c.fillRect(14, yy + 16, W - 28, 1.5); tx(c, 'TOTAL', 18, yy + 36, 20, '#6a6258', 'left', 'Oswald'); c.restore();
      const su = seg(lt, (tot.t ?? 0) + .2, (tot.t ?? 0) + .6); if (su > 0) { const p = 1 + (1 - eo(su)) * 1.2; c.save(); c.translate(W / 2, yy + 78); c.rotate(-.04); c.scale(p, p); c.globalAlpha = al * cl(su * 3); const s2 = String(tot.text || ''), px = fit(c, s2, W - 50, 34, 'Anton');
        c.strokeStyle = RED; c.lineWidth = 4; rr(c, -W / 2 + 14, -26, W - 28, 52, 6); c.stroke(); tx(c, s2, 0, 2, px, RED, 'center', 'Anton'); c.restore(); } yy += h; }
    c.restore(); c.restore();
    // bottom scroll fade under header when overflowing
    if (over > 0) { c.fillStyle = vgrad(c, HD, HD + 30, 'rgba(242,239,230,1)', 'rgba(242,239,230,0)'); c.fillRect(0, HD - 2, W, 30); }
    c.restore(); c.restore();
  };

  // ---- claim tag pill, CENTRE ----
  LJ.claim = (c, x, y, s = 1, who = 'GEORGE', t = 1) => {
    if (t <= 0) return; const W0 = String(who).toUpperCase(); const map = { GEORGE: ["GEORGE'S ACCOUNT", '#f2a83a', '#3a2a12'], MARK: ["MARK'S ACCOUNT", '#f2a83a', '#3a2a12'], LOGAN: ["LOGAN'S VERSION", '#4a9aff', '#12223a'] };
    const [str, dot, tint] = map[W0] || [W0, '#a8a8b0', '#26262c']; const p = eback(cl(t));
    c.save(); c.translate(x, y); c.scale(s * p, s * p); c.globalAlpha *= cl(t * 3); c.font = '30px Oswald'; const w = c.measureText(str).width + 78, h = 56;
    c.save(); drop(c, 14, 6, .45); c.fillStyle = vgrad(c, -h / 2, h / 2, tint, '#121116'); rr(c, -w / 2, -h / 2, w, h, h / 2); c.fill(); c.restore();
    c.strokeStyle = dot; c.globalAlpha *= .9; c.lineWidth = 2.5; rr(c, -w / 2 + 1, -h / 2 + 1, w - 2, h - 2, h / 2); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.08)'; rr(c, -w / 2 + 6, -h / 2 + 4, w - 12, h * .38, h / 3); c.fill();
    glow(c, -w / 2 + 29, 0, 26, dot === '#4a9aff' ? '74,154,255' : dot === '#f2a83a' ? '242,168,58' : '170,170,180', .5);
    c.fillStyle = dot; c.beginPath(); c.arc(-w / 2 + 29, 0, 9, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.arc(-w / 2 + 26, -3, 3, 0, 7); c.fill();
    tx(c, str, -w / 2 + 50, 2, 30, '#f6f2ea', 'left', 'Oswald'); c.restore();
  };

  // ---- rubber stamp thump, CENTRE ----
  LJ.stamp = (c, x, y, s = 1, text = 'FRAUD', col = RED, t = 1) => {
    if (t <= 0) return; const u = cl(t), sc = s * (1 + (1 - eo(u)) * 1.4), str = String(text).toUpperCase();
    c.save(); c.font = '110px Anton'; const tw = Math.min(900, c.measureText(str).width); c.restore(); const W = tw + 90, H = 170, R0 = rnd(str.length * 97 + 13);
    const cv = document.createElement('canvas'); cv.width = W + 40; cv.height = H + 40; const cc = cv.getContext('2d'); cc.translate(cv.width / 2, cv.height / 2);
    cc.strokeStyle = col; cc.lineWidth = 11; rr(cc, -W / 2, -H / 2, W, H, 14); cc.stroke(); cc.lineWidth = 3.5; rr(cc, -W / 2 + 14, -H / 2 + 14, W - 28, H - 28, 8); cc.stroke();
    tx(cc, str, 0, 4, fit(cc, str, W - 70, 110, 'Anton'), col, 'center', 'Anton');
    cc.globalCompositeOperation = 'destination-out'; for (let k = 0; k < 110; k++) { cc.globalAlpha = .2 + R0() * .6; cc.beginPath(); cc.arc((R0() - .5) * W, (R0() - .5) * H, 1 + R0() * 4, 0, 7); cc.fill(); }
    for (let k = 0; k < 6; k++) { cc.globalAlpha = .25; cc.fillRect(-W / 2 + R0() * W, -H / 2, 2 + R0() * 5, H); }
    c.save(); c.translate(x, y); c.rotate(-.08 + (str.length % 3) * .03); c.scale(sc, sc); c.globalAlpha *= cl(u * 2.5) * .94;
    if (u < 1) { c.save(); c.globalAlpha *= (1 - u) * .55; c.strokeStyle = col; c.lineWidth = 6; for (let k = 0; k < 12; k++) { const an = k * .5236, r0 = W * .5 + (1 - u) * 30; c.beginPath(); c.moveTo(Math.cos(an) * r0, Math.sin(an) * r0 * .45); c.lineTo(Math.cos(an) * (r0 + 46), Math.sin(an) * (r0 + 46) * .45); c.stroke(); } c.restore(); }
    c.drawImage(cv, -cv.width / 2, -cv.height / 2); c.restore();
  };
  LJ.receiptStamp = LJ.stamp;

  // ---- clean invoice card, CENTRE; rows [{l, r, t}] tick in when t >= row.t; opts {title, no, stamp:{text,col,t}} ----
  LJ.invoice = (c, x, y, s = 1, rows = [], t = 99, opts = {}) => {
    const W = 560, RH = 52, HD = 150, H = HD + Math.max(3, rows.length) * RH + 180;
    c.save(); c.translate(x, y); c.scale(s, s); c.translate(-W / 2, -H / 2);
    c.save(); drop(c, 28, 14, .45); c.fillStyle = vgrad(c, 0, H, '#fdfcf8', '#efebe2'); rr(c, 0, 0, W, H, 10); c.fill(); c.restore();
    c.fillStyle = vgrad(c, 0, 14, '#2a2a34', '#1a1a22'); rr(c, 0, 0, W, 14, [10, 10, 0, 0]); c.fill();
    tx(c, opts.title || 'INVOICE', 34, 62, 50, INK, 'left', 'Anton'); tx(c, opts.no || 'No. 0001', W - 34, 52, 20, '#7a7468', 'right', 'Oswald'); tx(c, opts.date || 'DUE ON RECEIPT', W - 34, 80, 16, '#9a9488', 'right', 'Oswald');
    c.fillStyle = '#d8d2c4'; c.fillRect(34, 112, W - 68, 2); tx(c, 'ITEM', 34, 134, 16, '#8a8478', 'left', 'Oswald'); tx(c, 'AMOUNT', W - 34, 134, 16, '#8a8478', 'right', 'Oswald');
    rows.forEach((rw, k) => { const t0 = rw.t ?? 0; if (t < t0) return; const u = seg(t, t0, t0 + .35), ry = HD + k * RH;
      c.save(); c.globalAlpha *= eo(u); c.translate((1 - eo(u)) * -30, 0); if (k % 2 === 0) { c.fillStyle = 'rgba(0,0,0,.03)'; c.fillRect(20, ry, W - 40, RH); }
      const fl = 1 - seg(t, t0, t0 + .8); if (fl > 0) { c.fillStyle = `rgba(255,214,60,${.45 * fl})`; c.fillRect(20, ry + 2, W - 40, RH - 4); }
      tx(c, String(rw.l || ''), 34, ry + RH / 2, fit(c, String(rw.l || ''), W * .58, 26, 'Oswald'), rw.red ? RED : INK, 'left', 'Oswald'); tx(c, String(rw.r || ''), W - 34, ry + RH / 2, fit(c, String(rw.r || ''), W * .32, 28, 'Anton'), rw.red ? RED : INK, 'right', 'Anton');
      c.fillStyle = '#e4dfd2'; c.fillRect(34, ry + RH - 1, W - 68, 1); c.restore(); });
    const sy = H - 150; c.setLineDash([8, 6]); c.strokeStyle = '#b8b0a0'; c.lineWidth = 2; rr(c, W - 250, sy, 216, 120, 8); c.stroke(); c.setLineDash([]); tx(c, 'STAMP', W - 142, sy + 60, 18, '#c8c0b0', 'center', 'Oswald');
    tx(c, 'THANK YOU FOR YOUR BUSINESS', 34, H - 40, 15, '#9a9488', 'left', 'Oswald');
    if (opts.stamp && t >= (opts.stamp.t ?? 0)) LJ.stamp(c, W - 142, sy + 60, .62, opts.stamp.text, opts.stamp.col || RED, seg(t, opts.stamp.t ?? 0, (opts.stamp.t ?? 0) + .3));
    c.restore();
  };

  // ---- inflatable air mattress, bottom-centre on floor; length ~ figure height ----
  LJ.mattress = (c, x, y, s = 1) => { s *= .556;
    const L = FH * 1.05, D = 150, Ht = 58; c.save(); c.translate(x, y); c.scale(s, s); shadow(c, 0, 4, L * .62, .5);
    // side wall with ribs
    c.fillStyle = vgrad(c, -Ht, 0, '#5a7ab8', '#2e4a80'); rr(c, -L / 2, -Ht, L, Ht, 26); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 2; for (let k = 1; k < 12; k++) { const xx = -L / 2 + k * L / 12; c.beginPath(); c.moveTo(xx, -Ht + 8); c.lineTo(xx, -6); c.stroke(); }
    // top surface (perspective ellipse-ish slab)
    const tp = -Ht - D * .32; c.fillStyle = vgrad(c, tp - 10, -Ht + 10, '#8aa6d8', '#6a8ac4'); rr(c, -L / 2 + 4, tp, L - 8, D * .32 + 14, 30); c.fill();
    c.strokeStyle = 'rgba(30,50,90,.35)'; c.lineWidth = 2; for (let k = 1; k < 9; k++) { const xx = -L / 2 + k * L / 9; c.beginPath(); c.moveTo(xx, tp + 6); c.lineTo(xx, -Ht + 6); c.stroke(); }
    // crumpled sheet
    c.fillStyle = vgrad(c, tp, -Ht + 18, '#f4f2ec', '#d8d4ca'); c.beginPath(); c.moveTo(-L * .2, tp + 4); c.quadraticCurveTo(L * .05, tp - 8, L * .3, tp + 2); c.quadraticCurveTo(L * .46, tp + 10, L * .47, -Ht + 4); c.quadraticCurveTo(L * .5, -Ht + 30, L * .44, -Ht + 34); c.lineTo(-L * .12, -Ht + 30); c.quadraticCurveTo(-L * .24, -Ht + 12, -L * .2, tp + 4); c.fill();
    c.strokeStyle = 'rgba(120,110,90,.35)'; c.lineWidth = 2.5; for (const [a, b, d] of [[-.1, .1, 8], [.05, .3, -6], [.2, .4, 10]]) { c.beginPath(); c.moveTo(L * a, tp + 10); c.quadraticCurveTo(L * (a + b) / 2, tp + 18 + d, L * b, tp + 28); c.stroke(); }
    // pillow
    c.fillStyle = vgrad(c, tp - 26, tp + 30, '#ffffff', '#dcd8d0'); c.beginPath(); c.ellipse(-L * .37, tp + 4, 62, 26, -.08, 0, 7); c.fill(); c.strokeStyle = 'rgba(140,130,110,.4)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-L * .42, tp - 4); c.quadraticCurveTo(-L * .37, tp + 8, -L * .32, tp - 2); c.stroke();
    // valve + highlight
    c.fillStyle = '#e8e8ea'; c.beginPath(); c.arc(L / 2 - 30, -Ht / 2, 9, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; rr(c, -L / 2 + 20, -Ht + 6, L - 40, 8, 4); c.fill();
    c.restore();
  };

  // ---- hockey stick in tall glass display case, bottom-centre ----
  LJ.stick = (c, x, y, s = 1, glow0 = 1) => { s *= .556;
    const g = cl(glow0), CH = FH * .97, CW = 150; c.save(); c.translate(x, y); c.scale(s, s); shadow(c, 0, 2, 130, .55);
    // plinth
    c.fillStyle = vgrad(c, -120, 0, '#2a2420', '#120e0c'); c.fillRect(-CW / 2 - 16, -120, CW + 32, 120); c.fillStyle = '#c9a23a'; c.fillRect(-CW / 2 - 16, -124, CW + 32, 6); c.fillRect(-40, -70, 80, 26); tx(c, 'GAME-USED', 0, -57, 13, '#2a1c04', 'center', 'Oswald');
    // spotlight
    if (g > 0) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = vgrad(c, -CH - 60, -124, `rgba(255,236,190,${.28 * g})`, 'rgba(255,236,190,0)'); c.beginPath(); c.moveTo(-20, -CH - 60); c.lineTo(20, -CH - 60); c.lineTo(CW / 2 + 10, -124); c.lineTo(-CW / 2 - 10, -124); c.fill(); c.restore(); glow(c, 0, -CH * .55, 220, '255,226,160', .22 * g); }
    // back of case
    c.fillStyle = 'rgba(40,40,50,.35)'; c.fillRect(-CW / 2, -CH, CW, CH - 124);
    // stick (blade at bottom, shaft up)
    c.save(); c.translate(6, -140); c.rotate(.06); c.fillStyle = hgrad(c, -9, 9, '#3a2614', '#c89a5a', '#6a4626'); c.fillRect(-9, -CH + 190, 18, CH - 190); c.fillStyle = '#16161a'; c.fillRect(-10, -CH + 190, 20, 70); c.fillStyle = '#f4f2ea'; for (let k = 0; k < 4; k++) c.fillRect(-10, -CH + 290 + k * 10, 20, 4);
    c.fillStyle = vgrad(c, -10, 20, '#2a1a10', '#16100a'); c.beginPath(); c.moveTo(-10, -20); c.lineTo(10, -14); c.quadraticCurveTo(14, 10, -6, 12); c.lineTo(-70, 14); c.quadraticCurveTo(-80, 4, -66, -4); c.closePath(); c.fill(); c.fillStyle = '#f4f2ea'; c.fillRect(-58, -2, 46, 6); c.restore();
    // glass
    c.fillStyle = 'rgba(190,220,240,.12)'; c.fillRect(-CW / 2, -CH, CW, CH - 124); c.strokeStyle = 'rgba(220,240,255,.6)'; c.lineWidth = 3; c.strokeRect(-CW / 2, -CH, CW, CH - 124);
    c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.moveTo(-CW / 2 + 10, -CH + 10); c.lineTo(-CW / 2 + 34, -CH + 10); c.lineTo(-CW / 2 + 10, -CH + 140); c.fill(); c.fillRect(CW / 2 - 18, -CH + 20, 5, CH - 170);
    c.fillStyle = '#1a1612'; c.fillRect(-CW / 2 - 6, -CH - 12, CW + 12, 14); c.fillStyle = '#c9a23a'; c.fillRect(-CW / 2 - 6, -CH - 14, CW + 12, 3);
    c.restore();
  };

  // ---- NFT fantasy egg on pedestal, bottom-centre; crack 0..1; kind 'animal' | 'empty' ----
  LJ.egg = (c, x, y, s = 1, crack = 0, kind = 'animal') => { s *= .5;
    const k = cl(crack), R = 62, ey = -110 - R * 1.25; c.save(); c.translate(x, y); c.scale(s, s); shadow(c, 0, 2, 90, .45);
    c.fillStyle = vgrad(c, -100, 0, '#6a5ab8', '#2a2258'); c.beginPath(); c.moveTo(-50, -100); c.lineTo(50, -100); c.lineTo(70, 0); c.lineTo(-70, 0); c.fill(); c.fillStyle = '#a89aff'; c.fillRect(-58, -108, 116, 12); glow(c, 0, -104, 110, '150,120,255', .45);
    const shell = (cc) => { cc.fillStyle = 'rgba(0,0,0,0)'; const g = cc.createRadialGradient(-20, ey - 30, 6, 0, ey, R * 1.4); g.addColorStop(0, '#fff4d0'); g.addColorStop(.5, '#f2a8d8'); g.addColorStop(1, '#7a4ac8'); cc.fillStyle = g; cc.beginPath(); cc.ellipse(0, ey, R, R * 1.25, 0, 0, 7); cc.fill();
      cc.fillStyle = 'rgba(90,220,255,.5)'; for (const [dx, dy, rr2] of [[-26, -10, 12], [20, 24, 15], [8, -46, 9], [-14, 40, 8], [34, -18, 7]]) { cc.beginPath(); cc.arc(dx, ey + dy, rr2, 0, 7); cc.fill(); } };
    // creature / dust (behind front shell)
    if (k > .35) { const u = seg(k, .35, 1);
      if (kind === 'animal') { c.save(); c.translate(0, ey + 30 - eo(u) * 60); c.scale(eo(u), eo(u)); // cute hybrid: cat-owl-dragon
        c.fillStyle = '#7ad0a0'; c.beginPath(); c.ellipse(0, 0, 44, 40, 0, 0, 7); c.fill(); c.fillStyle = '#5ab080'; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 30, -26); c.lineTo(sd * 44, -58); c.lineTo(sd * 14, -36); c.fill(); c.beginPath(); c.ellipse(sd * 50, 4, 22, 12, sd * .6, 0, 7); c.fill(); }
        c.fillStyle = '#c8f0d8'; c.beginPath(); c.ellipse(0, 14, 24, 20, 0, 0, 7); c.fill(); for (const sd of [-1, 1]) { c.fillStyle = '#fff'; c.beginPath(); c.arc(sd * 15, -8, 11, 0, 7); c.fill(); c.fillStyle = '#16121a'; c.beginPath(); c.arc(sd * 15, -7, 6.5, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(sd * 13, -9, 2.4, 0, 7); c.fill(); }
        c.fillStyle = '#f2a83a'; c.beginPath(); c.moveTo(-5, 2); c.lineTo(5, 2); c.lineTo(0, 9); c.fill(); c.restore(); glow(c, 0, ey, 120, '160,255,200', .35 * u); }
      else { const pr = rnd(77); c.save(); for (let q = 0; q < 18; q++) { const a = pr() * 6.28, d = eo(u) * (30 + pr() * 70); c.fillStyle = `rgba(170,160,150,${.45 * (1 - u * .7)})`; c.beginPath(); c.arc(Math.cos(a) * d, ey - 20 + Math.sin(a) * d * .6 - u * 40, 10 + pr() * 18 * u, 0, 7); c.fill(); } c.restore(); } }
    if (k <= 0) shell(c);
    else { const sp = eo(seg(k, .3, 1)); // split along zigzag, halves tilt apart
      const zz = [[-R - 4, ey + 4], [-40, ey - 14], [-22, ey + 6], [-4, ey - 16], [14, ey + 6], [32, ey - 14], [R + 4, ey + 2]];
      for (const top of [1, 0]) { c.save(); if (top) { c.translate(sp * 30, -sp * 70); c.rotate(sp * .5); } else { c.translate(0, 0); }
        c.beginPath(); zz.forEach(([px, py], i) => i ? c.lineTo(px, py) : c.moveTo(px, py)); c.lineTo(R + 10, top ? ey - R * 2 : ey + R * 2); c.lineTo(-R - 10, top ? ey - R * 2 : ey + R * 2); c.closePath(); c.clip(); shell(c); c.restore(); }
      if (sp < .05) { c.strokeStyle = '#3a1a5a'; c.lineWidth = 3; c.beginPath(); zz.slice(0, 2 + Math.floor(k * 18)).forEach(([px, py], i) => i ? c.lineTo(px, py) : c.moveTo(px, py)); c.stroke(); } }
    glow(c, -18, ey - 36, 40, '255,255,255', .25);
    c.restore();
  };

  // ---- hand-sized energy drink can, CENTRE ----
  LJ.can = (c, x, y, s = 1, text = 'PRIME') => { s *= .42;
    const w = 34, h = 70; c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = hgrad(c, -w / 2, w / 2, '#7a7e86', '#e8eaee', '#b8bcc4', '#f6f7f9', '#6a6e76'); rr(c, -w / 2, -h / 2, w, h, 5); c.fill();
    c.fillStyle = hgrad(c, -w / 2, w / 2, '#8a8e96', '#d8dade', '#7a7e86'); c.beginPath(); c.ellipse(0, -h / 2 + 2, w / 2 - 2, 4, 0, 0, 7); c.fill(); c.fillStyle = '#5a5e66'; c.fillRect(-4, -h / 2, 8, 2);
    c.save(); c.translate(0, 2); c.rotate(-Math.PI / 2); tx(c, String(text).toUpperCase(), 0, 0, fit(c, String(text).toUpperCase(), h - 12, 15, 'Anton'), '#1a1a22', 'center', 'Anton'); c.restore();
    c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-w / 2 + 6, -h / 2 + 6, 3, h - 12); c.restore();
  };

  // ---- long legal release form, CENTRE; hi 0..1 highlights the sue line; scroll 0..1 ----
  LJ.form = (c, x, y, s = 1, hi = 0, scroll = 0) => {
    const W = 520, VH = 640, DOC = 1500, KEY = 980; c.save(); c.translate(x, y); c.scale(s, s);
    c.save(); drop(c, 28, 14, .45); c.fillStyle = '#fbfaf6'; c.fillRect(-W / 2, -VH / 2, W, VH); c.restore();
    c.save(); c.beginPath(); c.rect(-W / 2, -VH / 2, W, VH); c.clip(); c.translate(-W / 2, -VH / 2 - scroll * (DOC - VH));
    tx(c, 'RELEASE AND WAIVER', W / 2, 52, 34, INK, 'center', 'Anton'); tx(c, 'OF ALL CLAIMS', W / 2, 88, 20, '#5a5448', 'center', 'Oswald');
    const r = rnd(4242); for (let yy = 130; yy < DOC - 120; yy += 24) { if (Math.abs(yy - KEY) < 30) continue; if (r() < .08) { yy += 14; tx(c, `SECTION ${Math.floor(yy / 160) + 1}.`, 34, yy, 15, INK, 'left', 'Anton'); continue; } const w2 = (W - 68) * (r() < .15 ? .4 + r() * .4 : .86 + r() * .14); c.fillStyle = 'rgba(40,36,30,.42)'; c.fillRect(34, yy - 3, w2, 6); }
    const hu = eo(cl(hi)); if (hu > 0) { c.fillStyle = 'rgba(255,90,80,.28)'; c.fillRect(24, KEY - 22, (W - 48) * hu, 44); c.strokeStyle = RED; c.lineWidth = 3; c.strokeRect(24, KEY - 22, (W - 48) * hu, 44); }
    tx(c, 'I GIVE UP MY RIGHT TO SUE', W / 2, KEY, fit(c, 'I GIVE UP MY RIGHT TO SUE', W - 70, 30, 'Oswald'), hu > 0 ? RED : INK, 'center', 'Oswald');
    c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(40, DOC - 70); c.lineTo(260, DOC - 70); c.stroke(); tx(c, 'SIGNATURE', 40, DOC - 50, 14, '#7a7468', 'left', 'Oswald'); tx(c, 'X', 30, DOC - 84, 22, RED, 'left', 'Anton');
    c.restore(); c.fillStyle = vgrad(c, VH / 2 - 50, VH / 2, 'rgba(251,250,246,0)', 'rgba(220,214,200,.9)'); c.fillRect(-W / 2, VH / 2 - 50, W, 50);
    c.fillStyle = '#d8d2c4'; c.fillRect(W / 2 - 10, -VH / 2 + 8 + scroll * (VH - 120), 5, 100); c.restore();
  };

  // ---- gavel + block on desk, bottom-centre; a 0..1 swing (1 = struck) ----
  LJ.gavel = (c, x, y, s = 1, a = 1) => { s *= .32;
    const u = cl(a); c.save(); c.translate(x, y); c.scale(s, s); shadow(c, 0, 0, 80, .45);
    c.fillStyle = vgrad(c, -26, 0, '#8a5a32', '#4a2c16'); c.beginPath(); c.ellipse(0, -10, 62, 16, 0, 0, 7); c.fill(); c.fillRect(-62, -26, 124, 16); c.fillStyle = '#a8703e'; c.beginPath(); c.ellipse(0, -26, 62, 14, 0, 0, 7); c.fill();
    if (u > .9) { c.strokeStyle = `rgba(255,230,160,${(u - .9) * 8})`; c.lineWidth = 4; for (let k = 0; k < 6; k++) { const an = Math.PI + .3 + k * .5; c.beginPath(); c.moveTo(Math.cos(an) * 60, -30 + Math.sin(an) * 30); c.lineTo(Math.cos(an) * 90, -30 + Math.sin(an) * 50); c.stroke(); } }
    c.save(); c.translate(70, -36); c.rotate(-1.1 * (1 - eo(u))); // pivot at handle end (right)
    c.fillStyle = vgrad(c, -6, 6, '#b07a46', '#5a3418'); rr(c, -120, -6, 130, 12, 6); c.fill();
    c.fillStyle = vgrad(c, -30, 30, '#c08048', '#5a3418', '#3a200c'); rr(c, -150, -30, 64, 60, 8); c.fill(); c.fillStyle = '#d8a860'; c.fillRect(-150, -24, 64, 5); c.fillRect(-150, 19, 64, 5); c.restore();
    c.restore();
  };

  // ---- small closed Bible on a desk, bottom-centre ----
  LJ.bible = (c, x, y, s = 1) => { s *= .36;
    c.save(); c.translate(x, y); c.scale(s, s); shadow(c, 0, 0, 70, .4);
    c.fillStyle = '#f0e8d0'; c.beginPath(); c.moveTo(-60, -6); c.lineTo(56, -6); c.lineTo(70, -26); c.lineTo(-46, -26); c.fill(); c.strokeStyle = 'rgba(160,140,100,.6)'; c.lineWidth = 1; for (let k = 1; k < 5; k++) { c.beginPath(); c.moveTo(-60 + k * 2, -6 - k * 4); c.lineTo(56 + k * 2, -6 - k * 4); c.stroke(); }
    c.fillStyle = vgrad(c, -40, 0, '#3a1a14', '#1e0c08'); c.beginPath(); c.moveTo(-64, 0); c.lineTo(58, 0); c.lineTo(58, -8); c.lineTo(-64, -8); c.fill(); c.beginPath(); c.moveTo(-50, -26); c.lineTo(72, -26); c.lineTo(76, -32); c.lineTo(-46, -32); c.closePath(); c.fill();
    c.fillStyle = '#4a2218'; c.beginPath(); c.moveTo(-46, -32); c.lineTo(76, -32); c.lineTo(60, -10); c.lineTo(-62, -10); c.closePath(); c.fill();
    c.strokeStyle = '#d8b050'; c.lineWidth = 3; c.beginPath(); c.moveTo(8, -28); c.lineTo(2, -14); c.moveTo(-6, -22); c.lineTo(12, -21); c.stroke(); c.fillStyle = '#c82a2a'; c.fillRect(40, -12, 5, 22); c.restore();
  };

  // ---- small gold cross pendant on chain, CENTRE (pendant centre) ----
  LJ.cross = (c, x, y, s = 1) => { s *= .55;
    c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#d8b050'; c.lineWidth = 1.6; c.setLineDash([2.5, 1.5]); c.beginPath(); c.moveTo(-18, -34); c.quadraticCurveTo(-8, -14, 0, -13); c.quadraticCurveTo(8, -14, 18, -34); c.stroke(); c.setLineDash([]);
    c.fillStyle = vgrad(c, -12, 14, '#fff0a8', '#d8a830', '#8a6418'); c.fillRect(-2.5, -12, 5, 26); c.fillRect(-8, -6, 16, 5); c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(-1.5, -11, 1.5, 10); glow(c, 0, -2, 12, '255,220,120', .5); c.restore();
  };

  // ---- big wall screen showing bright fantasy digital zoo, x,y = top-left ----
  LJ.eggScreen = (c, x, y, w = 800, h = 450, t = 0) => {
    c.save(); c.translate(x, y); c.save(); drop(c, 30, 12, .5); c.fillStyle = '#0c0c10'; rr(c, -14, -14, w + 28, h + 28, 12); c.fill(); c.restore();
    c.save(); rr(c, 0, 0, w, h, 4); c.clip(); c.fillStyle = vgrad(c, 0, h, '#3a1a8a', '#8a3ac8', '#f2a8d8'); c.fillRect(0, 0, w, h);
    const r = rnd(321); for (let k = 0; k < 60; k++) { const sx = r() * w, sy = r() * h * .6, tw = .5 + .5 * Math.sin(t * 3 + k); c.fillStyle = `rgba(255,255,255,${.25 + .5 * tw})`; c.fillRect(sx, sy, 2, 2); }
    c.fillStyle = '#2a8a5a'; c.beginPath(); c.moveTo(0, h); for (let xx = 0; xx <= w; xx += 10) c.lineTo(xx, h * .74 - Math.sin(xx / 70) * h * .04); c.lineTo(w, h); c.fill(); c.fillStyle = 'rgba(160,255,200,.25)'; c.fillRect(0, h * .72, w, 4);
    const n = 4; for (let i = 0; i < n; i++) { const ex = w * (i + .5) / n, es = Math.min(w / 900, h / 500) * .9, ph = ((t * .35 + i * .27) % 1); LJ.egg(c, ex, h * .86, es, cl(ph * 1.6 - .2), 'animal'); }
    tx(c, 'CRYPTOZOO', w / 2, h * .13, Math.min(h * .14, w * .1), '#fff', 'center', 'Anton'); c.fillStyle = 'rgba(255,255,255,.12)'; for (let yy = 0; yy < h; yy += 4) c.fillRect(0, yy, w, 1);
    c.fillStyle = 'rgba(255,255,255,.08)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(w * .4, 0); c.lineTo(w * .15, h); c.lineTo(0, h); c.fill(); c.restore();
    glow(c, w / 2, h / 2, Math.max(w, h) * .7, '200,140,255', .12 + .04 * Math.sin(t * 5)); c.restore();
  };

  // ---- group chat phone card, CENTRE; msgs as KS.phone plus {img:'graph', text, side, t} image bubbles ----
  LJ.chat = (c, x, y, s = 1, msgs = [], t = 0, opts = {}) => {
    const W = 340, H = 680; c.save(); c.translate(x, y); c.scale(s, s);
    c.save(); drop(c, 30, 14, .5); c.fillStyle = '#16161c'; rr(c, -W / 2 - 14, -H / 2 - 14, W + 28, H + 28, 44); c.fill(); c.restore();
    c.save(); rr(c, -W / 2, -H / 2, W, H, 32); c.clip(); c.fillStyle = vgrad(c, -H / 2, H / 2, '#f4f3f8', '#e6e5ee'); c.fillRect(-W / 2, -H / 2, W, H);
    c.fillStyle = 'rgba(255,255,255,.95)'; c.fillRect(-W / 2, -H / 2, W, 96); c.fillStyle = '#d4d4dc'; c.fillRect(-W / 2, -H / 2 + 96, W, 2);
    for (let k = 0; k < 3; k++) { c.fillStyle = ['#8a7ac8', '#e8742a', '#3a8bff'][k]; c.beginPath(); c.arc(-22 + k * 22, -H / 2 + 46, 17, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke(); }
    tx(c, (opts.title || 'GROUP CHAT').toUpperCase(), 0, -H / 2 + 80, 16, '#3a3a44', 'center', 'Oswald'); c.fillStyle = '#16161c'; rr(c, -50, -H / 2 + 6, 100, 22, 11); c.fill();
    const px = 20, lh = 26, maxW = 214, items = []; c.font = `${px}px Oswald`;
    msgs.forEach(m => { const mt = m.t ?? 0; if (t < mt - .8) return; const typing = t < mt; const words = String(m.text || '').split(' '), lines = []; let cur = '';
      words.forEach(wd => { const tt = cur ? cur + ' ' + wd : wd; if (c.measureText(tt).width > maxW && cur) { lines.push(cur); cur = wd; } else cur = tt; }); if (cur) lines.push(cur);
      const img = !!m.img, bw = typing ? 74 : img ? 250 : Math.max(...lines.map(l => c.measureText(l).width)) + 32, bh = typing ? 44 : (img ? 150 : 0) + lines.length * lh + 20 + (m.from && m.side !== 'r' ? 20 : 0);
      items.push({ m, typing, lines, bw, bh, img, a: typing ? cl((t - mt + .8) / .2) : eback(seg(t, mt, mt + .3)) }); });
    const tot = items.reduce((a, it) => a + it.bh + 12, 0), top = -H / 2 + 110, room = H - 126; let yy = top - Math.max(0, tot - room);
    items.forEach(it => { const r = (it.m.side || 'l') === 'r', bx = r ? W / 2 - 14 - it.bw : -W / 2 + 14;
      c.save(); c.translate(bx + (r ? it.bw : 0), yy + it.bh / 2); c.scale(it.a, it.a); c.translate(-(bx + (r ? it.bw : 0)), -(yy + it.bh / 2));
      c.fillStyle = r ? vgrad(c, yy, yy + it.bh, '#3a8bff', '#1f6ae0') : '#ffffff'; rr(c, bx, yy, it.bw, it.bh, 18); c.fill(); if (!r) { c.strokeStyle = '#d0d0d8'; c.lineWidth = 1.5; c.stroke(); }
      if (it.typing) { for (let k = 0; k < 3; k++) { const b = Math.sin(t * 9 - k * .9); c.fillStyle = r ? 'rgba(255,255,255,.9)' : '#8a8a94'; c.beginPath(); c.arc(bx + 20 + k * 17, yy + it.bh / 2 - Math.max(0, b) * 5, 5.5, 0, 7); c.fill(); } }
      else { let iy = yy + 10; if (it.m.from && !r) { tx(c, String(it.m.from).toUpperCase(), bx + 14, iy + 8, 14, '#e8742a', 'left', 'Oswald'); iy += 20; }
        if (it.img) { const gx = bx + 10, gw = it.bw - 20, gh = 140; c.fillStyle = '#10141c'; rr(c, gx, iy, gw, gh, 10); c.fill(); c.strokeStyle = 'rgba(255,255,255,.08)'; c.lineWidth = 1; for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(gx, iy + k * gh / 4); c.lineTo(gx + gw, iy + k * gh / 4); c.stroke(); }
          const gu = seg(t, it.m.t ?? 0, (it.m.t ?? 0) + .9), pts = [.92, .88, .9, .8, .82, .66, .6, .42, .3, .12]; c.strokeStyle = '#3ad07a'; c.lineWidth = 4; c.lineJoin = 'round'; c.beginPath(); const nn = Math.max(2, Math.ceil(pts.length * gu)); pts.slice(0, nn).forEach((p, k) => { const px2 = gx + 12 + k * (gw - 24) / (pts.length - 1), py2 = iy + 10 + p * (gh - 20); k ? c.lineTo(px2, py2) : c.moveTo(px2, py2); }); c.stroke();
          c.fillStyle = 'rgba(58,208,122,.18)'; c.lineTo(gx + 12 + (nn - 1) * (gw - 24) / (pts.length - 1), iy + gh); c.lineTo(gx + 12, iy + gh); c.fill(); iy += gh + 4; }
        it.lines.forEach((l, j) => tx(c, l, bx + 16, iy + lh / 2 + j * lh, px, r ? '#fff' : '#1a1a22', 'left', it.img ? 'Anton' : 'Oswald')); }
      c.restore(); yy += it.bh + 12; });
    c.restore(); c.restore();
  };
  return LJ;
})();
