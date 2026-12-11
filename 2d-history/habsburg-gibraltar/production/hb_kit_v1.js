// Habsburg / Gibraltar (HB) kit: cast + props for "Spain's Most Inbred King Died at 38. Britain Got Gibraltar." Loaded after gm_kit.js. window.HB.
// All people are stylised Gumball-rig stand-ins: NO likeness of real people, no real logos. National flags are simple shapes.
// No baby is ever drawn (HB.cradle is always empty).
//
// CAST (each returns { look }; spread into a figure: { x, y, s, ...HB.CHARLES('adult'), pose, mood, t }):
//   HB.CHARLES(age)   Charles II: pale, long light-brown hair, THE HABSBURG JAW, heavy lids, black doublet + golilla + gold chain/fleece.
//                     age 'toddler' (scale .55) | 'boy' (.72) | 'teen' (.9) | 'adult' (default) | 'old' (thin, grey streaks, sunken eyes, stooped)
//   HB.PHILIP4()      upturned moustache, black + golilla, jaw          HB.MARIANA(v)   young queen, wide farthingale; v 'widow' black gown + veil + wimple
//   HB.PHILIP2()      black, white ruff, grey pointed beard, jaw        HB.ANNA()       blonde, pearl gown + pearl headband
//   HB.CHARLES5()     breastplate, black flat cap, short beard, big jaw HB.PHILIP_H()    blond, feathered cap, gold doublet
//   HB.JOANNA()       dark hair, red-gold gown, pearl hood              HB.MARIE_LOUISE() blue-gold gown, dark hair
//   HB.MARIA_ANNA()   red hair, purple gown                             HB.PRIEST(k)    black cassock (k varies age/skin; k%3==2 friar brown)
//   HB.POPE()         white robe, red cape, mitre                       HB.ENVOY(n)     n 'fr' | 'at' | 'en' | 'nl' period coat + wig / hat
//   HB.LOUIS14()      huge black curled wig, ermine cloak               HB.PHILIP5()    young, powdered brown wig, blue coat, sash
//   HB.MARLBOROUGH()  red coat, long brown wig, tricorne                HB.REDCOAT(k)   British soldier c.1704, tricorne, cross belts
//   HB.VICTORIA()     1840: dark bun, white gown, small tiara           HB.ALBERT()     side-whiskers, red uniform
//   HB.SURGEON(k) / HB.SCIENTIST(k)  modern white coats                 HB.PAINTER()    17th c. painter, brown, beret, palette-ready
//   HB.DOCTOR()       17th c. physician: black robe, wide black hat, golilla
//   HB.SERVANT(k)     plain brown/grey doublet                          HB.NURSE()      grey gown, white wimple       HB.DIPLOMAT(k) wigged 1713 coat
//   Look flags (look.hb, merge with HB.L(base, {look:{...}, hb:{...}})): scale, stoop (deg), jaw 0..1+, lids, sunken, golilla, ruff, chain, fleece,
//     trunk (puffed breeches col), gown {col, trim, w}, robe col, cloak {col, ermine}, cape col, coat {col, cuff}, sash col, belts, breast (breastplate),
//     epaulettes, head ('cap'|'feather'|'mitre'|'tricorne'|'crown'|'tiara'|'veil'|'hood'|'pearls'|'brim'|'beret'|'surgcap'), hcol, wig {kind 'huge'|'long'|'powder'|'bag', col},
//     tash 'up' (upturned), beard 'point'|'short' + beardCol, whiskers, wimple, collar ('band' falling white collar)
//
// PROPS / DEVICES. World props: x,y = BOTTOM-CENTRE on the floor/waterline, s = the same scale number you give figures (a figure at s 1 is ~300 px tall).
//   HB.meter(c, x, y, s, value, opts)  THE BLOOD METER. x,y = centre of the dial's base line, s 1 = ~380x270 panel. value 0..0.3 (draw it already eased:
//        use HB.ease(lt, t0, from, to, dur)). Marks COUSINS 0.0625, BROTHER + SISTER 0.25, red zone .22-.30, big readout (3 decimals).
//        opts {big 0..1 (glides from x,y,s to screen centre 960,600 at s 2.4 and dims bg), kings:[{name, v}] small labels on the arc, alpha, title, lt (needle shiver)}
//   HB.meterCorner(c, lt, value, opts)  screen top-right widget (right edge 1880, top 30, 274 px wide). Same opts (big works here too).
//   HB.portrait(c, x, y, w, h, opts)    ornate gold frame CENTRE x,y, outer size w x h, painted bust of opts.look inside. opts {look, label, glow 0..1, alive 0..1, t, mood, bg, alpha}
//   HB.tree(c, lt, nodes, links, opts)  gold family tree, SCREEN coords. nodes [{id, x, y, label, sub, t, col, hl}] (box centre); links [{a, b, t, red, d}] draw on
//        from t over d (.6 s) as elbow lines a->b; red = inbred loop (red glow, thicker). opts {alpha, w (box width 190), h (box h 64)}
//   HB.rock(c, x, y, s, opts)           Rock of Gibraltar from the west, x,y = sea-level centre, ~1500 x 460 px at s 1. opts {era 1704|'today', flag 0..1, white 0..1, t}
//   HB.ship(c, x, y, s, t, opts)        three-masted warship, waterline centre, ~560 px long / 520 tall at s 1. opts {fire 0..1, flag 'en'|'es'|'fr'|'nl', facing, sails 0..1}
//   HB.galleon(c, x, y, s, t, opts)     Spanish treasure galleon with silver chests on deck. opts {chests, facing}
//   HB.boat(c, x, y, s, t, opts)        rowing boat with 4 sailors rowing. opts {facing, n}
//   HB.cannonSmoke(c, x, y, s, age)     cannon flash + rolling smoke puff, age 0..3 s since the shot
//   HB.candle(c, x, y, s, lit, label, t)  hand-sized candle on a holder (base x,y); lit 1 burning, eases out to 0 with a rising smoke wisp
//   HB.cradle(c, x, y, s, glow, t)      empty ornate royal cradle, knee-high, rockers (never a baby)
//   HB.crown(c, x, y, s, rot)           royal crown (base centre)   HB.ring(c, x, y, s, col)  wedding-ring icon (centre, ~60 px at s 1)
//   HB.scroll(c, x, y, w, t, text, opts) parchment CENTRE x,y, width w; t 0..1 unrolls downward; text string ('\n' lines). opts {h, stamp:{text, t, col}, title, px}
//   HB.treaty(c, x, y, w, t, opts)      scroll titled TREATY OF UTRECHT 1713 with wax seals; opts.text lines, opts.stamp
//   HB.easel(c, x, y, s, draw)          painter's easel with canvas; draw(c, cx, cy, w, h) paints on the canvas (canvas centre)
//   HB.bed(c, x, y, s, opts)            canopy bed (floor centre, ~420 wide). opts {col}. Lying figure: pose 'lie' at y - 95*s
//   HB.chair(c, x, y, s, facing, col)   carved throne chair; y = the floor line where the seated figure's y goes (seat top = y - 47.6*s, the rig sit rule)
//   HB.tag(c, x, y, text, t, kind)      date/label pill CENTRE; t 0..1 pop; kind 'gold' (default) | 'red' | 'dark' | 'paper'
//   HB.flag(c, x, y, s, nat, t)         small national flag on a short pole (base), nat 'en'|'es'|'fr'|'nl'|'at'|'white'
(function (G) {
  const TW = G.TW, R6 = G.RIG6, R = G.RIG, K = G.KIT, E = K.E, sh = (h, f) => R.shadeHex(h, f), D = Math.PI / 180;
  const INK = '#2b1e16', GOLD = '#e2b23a', GOLD_D = '#a8781e', GOLD_L = '#f6d872';
  const HB = G.HB = {};
  const ink = (c, w = 3) => { c.strokeStyle = INK; c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); };
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const txt = (c, s, x, y, px, col, al = 'center', fam = 'Anton') => { c.save(); c.font = `${px}px ${fam}`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); c.restore(); };
  const otxt = (c, s, x, y, px, col, al = 'center', fam = 'Anton', ow = .16) => { c.save(); c.font = `${px}px ${fam}`; c.textAlign = al; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = px * ow; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); c.restore(); };
  HB.ease = (lt, t0, a, b, d = 1.2) => a + (b - a) * E.io(K.seg(lt, t0, t0 + d));
  HB.L = (o, add) => { const r = JSON.parse(JSON.stringify(o)); if (add) { if (add.look) Object.assign(r.look, add.look); if (add.hb) r.look.hb = Object.assign({}, r.look.hb || {}, add.hb); } return r; };

  // ---------------------------------------------------------------- figure wrapper
  const geo = (P, o) => { const thigh = 72, shin = 70, hipW = 25, walking = o.pose === 'walk' || o.pose === 'run';
    const footRel = (h, k) => thigh * Math.cos(h * D) + shin * Math.cos((h + k) * D);
    const hipY = -12 - Math.max(footRel(P.hipL, P.kneeL), footRel(P.hipR, P.kneeR)) + (walking ? P.bob * 1.4 : P.bob * .5);
    const lean = (P.lean + (o.lean || 0)) * D, nk = { x: Math.sin(lean) * 104, y: hipY - Math.cos(lean) * 104 };
    const legs = [-1, 1].map(sd => { const hx = sd * hipW * .45, a1 = P[sd < 0 ? 'hipL' : 'hipR'] * D, a2 = a1 + P[sd < 0 ? 'kneeL' : 'kneeR'] * D; const kx = hx + Math.sin(a1) * thigh, ky = hipY + Math.cos(a1) * thigh; return { kx, ky, fx: kx + Math.sin(a2) * shin, fy: ky + Math.cos(a2) * shin }; });
    const folded = o.pose === 'sit' || o.pose === 'squat' || o.pose === 'work';
    return { hipY, lean, nk, legs, folded, hc: { x: nk.x + Math.sin(lean) * 16 + 3, y: nk.y - 18 - 57 * .86 } }; };
  const rx = 53, ry = 57;

  // long skirt / robe / gown (bell from the hips to the floor). w = half width at the hem
  const bell = (c, g, col, w, trim, lines = true) => { const top = g.hipY - 16, hw = 34; const ys = g.legs.map(l => Math.max(l.fy, l.ky)), bot = Math.max(...ys) - 2;
    const xs = g.legs.flatMap(l => [l.kx, l.fx]), xmin = Math.min(...xs), xmax = Math.max(...xs);
    const L0 = Math.min(-w, xmin - 26), R0 = Math.max(w, xmax + 26);
    const path = () => { c.beginPath(); c.moveTo(-hw, top); c.bezierCurveTo(-hw - 6, top + 40, L0 + 8, bot - 50, L0, bot); c.quadraticCurveTo((L0 + R0) / 2, bot + 12, R0, bot); c.bezierCurveTo(R0 - 8, bot - 50, hw + 6, top + 40, hw, top); c.closePath(); };
    path(); c.fillStyle = col; c.fill(); c.save(); path(); c.clip();
    c.fillStyle = sh(col, -.16); c.beginPath(); c.moveTo(-hw, top); c.lineTo(-6, top); c.lineTo(L0 * .35, bot + 20); c.lineTo(L0 - 20, bot + 20); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.14)'; c.beginPath(); c.moveTo(hw * .3, top); c.lineTo(hw * .6, top); c.lineTo(R0 * .62, bot + 20); c.lineTo(R0 * .4, bot + 20); c.closePath(); c.fill();
    if (lines) { c.strokeStyle = sh(col, -.3); c.lineWidth = 2; for (const f of [-.55, 0, .5]) { c.beginPath(); c.moveTo(hw * f, top + 14); c.quadraticCurveTo((f < 0 ? L0 : R0) * Math.abs(f) * .9, (top + bot) / 2, (f < 0 ? L0 : f > 0 ? R0 : 0) * Math.abs(f || .05) * 1.0, bot); c.stroke(); } }
    if (trim) { c.strokeStyle = trim; c.lineWidth = 7; c.beginPath(); c.moveTo(L0 - 4, bot - 8); c.quadraticCurveTo((L0 + R0) / 2, bot + 4, R0 + 4, bot - 8); c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(hw * .15, top); c.lineTo(R0 * .22, bot); c.stroke(); }
    c.restore(); path(); ink(c, 3); return { top, bot, L0, R0 }; };

  const gumNose = (c, X, Y, skin) => { c.fillStyle = sh(skin, -.18); c.beginPath(); c.arc(X + rx * .3 + 19, Y + ry * .06 + 14, 6.5, 0, 7); c.fill(); ink(c, 2.4); };

  // THE HABSBURG JAW: long jutting lower jaw + heavy drooping lower lip, drawn over the rig's lower face. j = strength (1 = full)
  const jaw = (c, X, Y, skin, j, open) => { const sk = skin, dy = open * 7;
    const fxj = X + rx * (1.04 + .34 * j), byj = Y + ry * (1.1 + .42 * j) + dy;
    // dark mouth gap when talking
    if (open > .05) { c.fillStyle = '#5a1a18'; c.beginPath(); c.ellipse(X + rx * .72, Y + ry * .55 + dy * .5, 15, 3 + dy * .6, 0, 0, 7); c.fill(); ink(c, 2); }
    const path = () => { c.beginPath(); c.moveTo(X - rx * .62, Y + ry * .42); c.bezierCurveTo(X - rx * .5, Y + ry * (1.0 + .3 * j) + dy, X + rx * .1, byj + 6, X + rx * .62, byj); c.bezierCurveTo(fxj + 4, byj - 2, fxj + 8, Y + ry * (.86 + .2 * j) + dy, fxj - 2, Y + ry * (.66 + .08 * j) + dy);
      c.lineTo(X + rx * .9, Y + ry * .58 + dy); c.quadraticCurveTo(X + rx * .4, Y + ry * .56 + dy, X - rx * .62, Y + ry * .42); c.closePath(); };
    path(); c.fillStyle = sk; c.fill();
    c.save(); path(); c.clip(); c.fillStyle = sh(sk, -.13); c.beginPath(); c.ellipse(X + rx * .2, byj + 4, rx * .9, ry * .3, -.08, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.ellipse(fxj - 14, Y + ry * (.95 + .25 * j) + dy, 9, 5, -.5, 0, 7); c.fill(); c.restore();
    // outer contour only (back of jaw -> chin -> lip)
    c.beginPath(); c.moveTo(X - rx * .62, Y + ry * .42); c.bezierCurveTo(X - rx * .5, Y + ry * (1.0 + .3 * j) + dy, X + rx * .1, byj + 6, X + rx * .62, byj); c.bezierCurveTo(fxj + 4, byj - 2, fxj + 8, Y + ry * (.86 + .2 * j) + dy, fxj - 2, Y + ry * (.66 + .08 * j) + dy); ink(c, 3.2);
    // chin dimple crease
    c.beginPath(); c.moveTo(fxj - 26, byj - 14); c.quadraticCurveTo(fxj - 14, byj - 22, fxj - 6, byj - 16); ink(c, 2);
    // heavy drooping lower lip
    const lx = X + rx * (.86 + .22 * j), ly = Y + ry * (.66 + .06 * j) + dy;
    c.fillStyle = '#d0706a'; c.beginPath(); c.moveTo(lx - 22, ly - 4); c.quadraticCurveTo(lx - 4, ly - 9, lx + 15, ly - 6); c.quadraticCurveTo(lx + 22, ly + 6, lx + 6, ly + 10); c.quadraticCurveTo(lx - 14, ly + 10, lx - 22, ly - 4); c.closePath(); c.fill(); ink(c, 2.6);
    c.fillStyle = 'rgba(255,230,220,.6)'; c.beginPath(); c.ellipse(lx + 2, ly - 1, 7, 2.4, -.1, 0, 7); c.fill();
    // upper mouth line (overbite gap)
    c.beginPath(); c.moveTo(X + rx * .45, Y + ry * .55 + dy * .3); c.quadraticCurveTo(X + rx * .7, Y + ry * .6 + dy * .3, lx + 10, ly - 7); ink(c, 2.6); };

  const lids = (c, X, Y, skin, depth = .55) => { const fx = X + rx * .3, fy = Y + ry * .06;
    for (const [ex, k] of [[fx - 9, .8], [fx + 14, 1]]) { const ew = 10.5 * k + 1, eh = 15; c.save(); c.beginPath(); c.ellipse(ex, fy - 2, ew, eh, 0, 0, 7); c.clip(); c.fillStyle = skin; c.fillRect(ex - ew - 2, fy - 2 - eh - 2, ew * 2 + 4, eh * 2 * depth + 2); c.restore();
      c.beginPath(); c.moveTo(ex - ew + 1, fy - 2 - eh + eh * 2 * depth); c.quadraticCurveTo(ex, fy - 2 - eh + eh * 2 * depth + 3, ex + ew - 1, fy - 2 - eh + eh * 2 * depth); ink(c, 3); } };
  const sunken = (c, X, Y) => { const fx = X + rx * .3, fy = Y + ry * .06; c.strokeStyle = 'rgba(110,70,80,.55)'; c.lineWidth = 3; for (const [ex, k] of [[fx - 9, .8], [fx + 14, 1]]) { c.beginPath(); c.arc(ex, fy + 6, 10 * k, .3, Math.PI - .3); c.stroke(); } c.beginPath(); c.moveTo(X + rx * .1, Y + ry * .3); c.quadraticCurveTo(X + rx * .2, Y + ry * .45, X + rx * .15, Y + ry * .55); c.stroke(); };

  const tashUp = (c, X, Y, col) => { const mx = X + rx * .3 + 22, my = Y + ry * .06 + 24; c.lineCap = 'round';
    for (const d of [-1, 1]) { c.beginPath(); c.moveTo(mx, my); c.bezierCurveTo(mx + d * 12, my + 4, mx + d * 22, my + 2, mx + d * 26, my - 16); c.strokeStyle = INK; c.lineWidth = 7.5; c.stroke(); c.strokeStyle = col; c.lineWidth = 4.2; c.stroke(); } };
  const beardF = (c, X, Y, kind, col, j) => { const by = Y + ry * (1.1 + .42 * j), fxj = X + rx * (1.0 + .34 * j);
    c.fillStyle = col; c.beginPath();
    if (kind === 'point') { c.moveTo(X - rx * .55, Y + ry * .5); c.quadraticCurveTo(X - rx * .2, by + 4, fxj - 30, by + 26); c.lineTo(fxj - 18, by + 30); c.quadraticCurveTo(fxj + 6, by, fxj, Y + ry * (.78 + .1 * j)); c.quadraticCurveTo(X + rx * .5, by - 12, X - rx * .55, Y + ry * .5); }
    else { c.moveTo(X - rx * .55, Y + ry * .5); c.quadraticCurveTo(X - rx * .3, by + 8, X + rx * .6, by + 8); c.quadraticCurveTo(fxj + 8, by + 4, fxj + 2, Y + ry * (.78 + .1 * j)); c.quadraticCurveTo(X + rx * .5, by - 10, X - rx * .55, Y + ry * .5); }
    c.closePath(); c.fill(); ink(c, 2.4); c.strokeStyle = sh(col, -.25); c.lineWidth = 1.5; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(X + k * 10, by - 10); c.lineTo(X + k * 10 + 4, by + 6); c.stroke(); } };

  const wigCurls = (c, cx, cy, w, h, col, n) => { // column of fat curls
    for (let k = 0; k < n; k++) { const y = cy + k * h / n, r = w * (.9 - k * .03); c.fillStyle = k % 2 ? sh(col, -.08) : col; c.beginPath(); c.arc(cx + (k % 2 ? 6 : -6), y, r, 0, 7); c.fill(); ink(c, 2.4); c.strokeStyle = sh(col, .25); c.lineWidth = 2; c.beginPath(); c.arc(cx + (k % 2 ? 6 : -6), y, r * .5, 3.6, 5.6); c.stroke(); } };
  const wigBack = (c, X, Y, W) => { const col = W.col; if (W.kind === 'huge') { for (const dx of [-1.25, -.7, -.15]) wigCurls(c, X + rx * dx, Y + ry * .1, 22, ry * 2.6, col, 6); }
    else if (W.kind === 'long') { for (const dx of [-1.1, -.55]) wigCurls(c, X + rx * dx, Y + ry * .2, 18, ry * 2.2, col, 6); } };
  const wigFront = (c, X, Y, W) => { const col = W.col;
    const dome = (h) => { c.beginPath(); c.moveTo(X - rx * 1.2, Y + ry * .2); c.bezierCurveTo(X - rx * 1.3, Y - ry * h, X + rx * 1.2, Y - ry * h, X + rx * 1.06, Y - ry * .32); c.quadraticCurveTo(X + rx * .4, Y - ry * .62, X - rx * .3, Y - ry * .45); c.quadraticCurveTo(X - rx * .55, Y - ry * .1, X - rx * .55, Y + ry * .35); c.closePath(); };
    if (W.kind === 'huge') { dome(1.75); c.fillStyle = col; c.fill(); ink(c, 3); for (let k = 0; k < 5; k++) { c.fillStyle = sh(col, .08); c.beginPath(); c.arc(X - rx * .9 + k * rx * .45, Y - ry * (1.05 + .12 * Math.sin(k * 1.3)) , 17, 0, 7); c.fill(); ink(c, 2.2); }
      wigCurls(c, X - rx * .85, Y + ry * .15, 20, ry * 2.0, col, 5); wigCurls(c, X + rx * 1.15, Y + ry * .5, 16, ry * 1.8, col, 4); }
    else if (W.kind === 'long') { dome(1.45); c.fillStyle = col; c.fill(); ink(c, 3); wigCurls(c, X - rx * .8, Y + ry * .2, 17, ry * 1.8, col, 5); c.strokeStyle = sh(col, -.25); c.lineWidth = 2; c.beginPath(); c.moveTo(X - rx * .1, Y - ry * .5); c.quadraticCurveTo(X + rx * .3, Y - ry * 1.0, X + rx * .9, Y - ry * .7); c.stroke(); }
    else { // 'powder' / 'bag': short powdered wig, side roll curls, queue at back
      if (W.kind === 'bag') { c.fillStyle = '#16141a'; c.beginPath(); c.roundRect(X - rx * 1.35, Y + ry * .5, 24, 30, 6); c.fill(); ink(c, 2.2); }
      dome(1.35); c.fillStyle = col; c.fill(); ink(c, 3); for (const yy of [-.05, .35]) { c.fillStyle = sh(col, -.06); c.beginPath(); c.ellipse(X - rx * .78, Y + ry * yy, 15, 10, 0, 0, 7); c.fill(); ink(c, 2.2); }
      c.strokeStyle = sh(col, -.2); c.lineWidth = 2; c.beginPath(); c.moveTo(X - rx * .2, Y - ry * .5); c.quadraticCurveTo(X + rx * .3, Y - ry * .95, X + rx * .9, Y - ry * .6); c.stroke(); } };

  const crownHead = (c, X, Y, sc = .62) => HB.crown(c, X - 4, Y - ry * .78, sc, -.08);
  const headwear = (c, X, Y, Hd, col, X0) => {
    if (Hd === 'cap' || Hd === 'feather' || Hd === 'beret') { const cc = col || (Hd === 'feather' ? '#7a1e2a' : '#141218');
      if (Hd === 'feather') { c.fillStyle = '#f6f2ea'; c.beginPath(); c.moveTo(X + rx * .2, Y - ry * .95); c.bezierCurveTo(X - rx * .6, Y - ry * 2.1, X - rx * 1.6, Y - ry * 1.6, X - rx * 1.7, Y - ry * .8); c.bezierCurveTo(X - rx * 1.2, Y - ry * 1.2, X - rx * .5, Y - ry * 1.3, X + rx * .2, Y - ry * .95); c.fill(); ink(c, 2.4); c.strokeStyle = '#d8d0c4'; c.lineWidth = 1.5; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(X - rx * (.2 + k * .25), Y - ry * (1.2 + k * .08)); c.lineTo(X - rx * (.4 + k * .25), Y - ry * (1.05 + k * .03)); c.stroke(); } }
      c.fillStyle = cc; c.beginPath(); c.ellipse(X - 2, Y - ry * .78, rx * (Hd === 'beret' ? 1.05 : 1.12), ry * .3, -.12, 0, 7); c.fill(); ink(c, 3);
      c.fillStyle = sh(cc, .2); c.beginPath(); c.ellipse(X - 2, Y - ry * .9, rx * .78, ry * .22, -.12, Math.PI, 0); c.fill();
      if (Hd !== 'beret') { c.fillStyle = GOLD; c.beginPath(); c.arc(X + rx * .45, Y - ry * .82, 5, 0, 7); c.fill(); ink(c, 1.5); } }
    else if (Hd === 'brim') { const cc = col || '#141218'; c.fillStyle = cc; c.beginPath(); c.moveTo(X - rx * .8, Y - ry * .6); c.lineTo(X - rx * .7, Y - ry * 1.55); c.quadraticCurveTo(X, Y - ry * 1.75, X + rx * .7, Y - ry * 1.55); c.lineTo(X + rx * .8, Y - ry * .6); c.closePath(); c.fill(); ink(c, 3);
      c.beginPath(); c.ellipse(X, Y - ry * .62, rx * 1.6, ry * .2, -.05, 0, 7); c.fill(); ink(c, 3); c.fillStyle = '#3a3440'; c.fillRect(X - rx * .78, Y - ry * .85, rx * 1.56, 8); }
    else if (Hd === 'tricorne') { const cc = col || '#141218'; c.fillStyle = cc; c.beginPath(); c.moveTo(X - rx * 1.5, Y - ry * .55); c.quadraticCurveTo(X - rx * 1.3, Y - ry * 1.5, X - rx * .2, Y - ry * 1.25); c.quadraticCurveTo(X + rx * .9, Y - ry * 1.55, X + rx * 1.55, Y - ry * .6); c.quadraticCurveTo(X + rx * .9, Y - ry * .95, X, Y - ry * .78); c.quadraticCurveTo(X - rx * .8, Y - ry * .9, X - rx * 1.5, Y - ry * .55); c.closePath(); c.fill(); ink(c, 3);
      c.strokeStyle = GOLD; c.lineWidth = 3.5; c.beginPath(); c.moveTo(X - rx * 1.4, Y - ry * .62); c.quadraticCurveTo(X - rx * 1.2, Y - ry * 1.4, X - rx * .2, Y - ry * 1.18); c.quadraticCurveTo(X + rx * .85, Y - ry * 1.45, X + rx * 1.45, Y - ry * .66); c.stroke(); }
    else if (Hd === 'mitre') { c.fillStyle = '#f8f6f0'; c.beginPath(); c.moveTo(X - rx * .82, Y - ry * .6); c.lineTo(X - rx * .62, Y - ry * 1.7); c.quadraticCurveTo(X, Y - ry * 2.5, X + rx * .62, Y - ry * 1.7); c.lineTo(X + rx * .82, Y - ry * .6); c.closePath(); c.fill(); ink(c, 3);
      c.fillStyle = GOLD; c.fillRect(X - rx * .82, Y - ry * .82, rx * 1.64, 12); c.beginPath(); c.rect(X - rx * .82, Y - ry * .82, rx * 1.64, 12); ink(c, 2); c.fillRect(X - 6, Y - ry * 2.0, 12, ry * 1.2); c.beginPath(); c.rect(X - 6, Y - ry * 2.0, 12, ry * 1.2); ink(c, 2); c.fillRect(X - 18, Y - ry * 1.62, 36, 10); c.beginPath(); c.rect(X - 18, Y - ry * 1.62, 36, 10); ink(c, 2); }
    else if (Hd === 'crown') crownHead(c, X, Y);
    else if (Hd === 'tiara') { c.fillStyle = '#f2f2f6'; c.beginPath(); c.moveTo(X - rx * .55, Y - ry * .9); for (let k = 0; k <= 6; k++) c.lineTo(X - rx * .55 + k * rx * .18, Y - ry * (k % 2 ? 1.25 : .98) - (k === 3 ? 10 : 0)); c.lineTo(X + rx * .55, Y - ry * .88); c.closePath(); c.fill(); ink(c, 2.2); c.fillStyle = '#7ac8ff'; c.beginPath(); c.arc(X, Y - ry * 1.18, 4, 0, 7); c.fill(); }
    else if (Hd === 'pearls' || Hd === 'hood') { const cc = col || '#2a1e2a';
      if (Hd === 'hood') { c.fillStyle = cc; c.beginPath(); c.moveTo(X - rx * 1.25, Y + ry * .9); c.lineTo(X - rx * 1.2, Y - ry * .2); c.bezierCurveTo(X - rx * 1.2, Y - ry * 1.5, X + rx * 1.1, Y - ry * 1.5, X + rx * .95, Y - ry * .5); c.quadraticCurveTo(X + rx * .3, Y - ry * 1.0, X - rx * .3, Y - ry * .7); c.quadraticCurveTo(X - rx * .75, Y - ry * .3, X - rx * .75, Y + ry * .9); c.closePath(); c.fill(); ink(c, 3); }
      c.strokeStyle = GOLD; c.lineWidth = 4; c.beginPath(); c.ellipse(X, Y - ry * .45, rx * 1.0, ry * .55, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
      for (let k = 0; k <= 8; k++) { const a = Math.PI * (1.08 + k * .1); c.fillStyle = '#fbf6ee'; c.beginPath(); c.arc(X + Math.cos(a) * rx * 1.0, Y - ry * .45 + Math.sin(a) * ry * .55, 4.2, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 1.2; c.stroke(); } }
    else if (Hd === 'surgcap') { c.fillStyle = col || '#6ab0a8'; c.beginPath(); c.moveTo(X - rx * 1.08, Y - ry * .2); c.bezierCurveTo(X - rx * 1.1, Y - ry * 1.4, X + rx * 1.1, Y - ry * 1.4, X + rx * 1.06, Y - ry * .36); c.quadraticCurveTo(X, Y - ry * .55, X - rx * 1.08, Y - ry * .2); c.fill(); ink(c, 3); }
  };

  const F0 = R6.figure;
  R6.figure = (ctx, o) => { const L = o.look, X = L && L.hb; if (!X) return F0(ctx, o);
    const o2 = Object.assign({}, o), t = o.t ?? 0, userHat = o.hat, seed = o.seed ?? 1; if (X.scale) o2.s = (o.s ?? 1) * X.scale; if (X.stoop) o2.lean = (o.lean || 0) + X.stoop;
    if (X.tash && X.tash !== 'up' && o.tash === undefined) o2.tash = X.tash;
    const P = o.P || R.poseAngles(o2, t); o2.P = P; const g = geo(P, o2), s = o2.s ?? 1, F = o.facing ?? 1, lie = o.pose === 'lie';
    // ---- back layers (behind the body)
    if (!lie && (X.cloak || X.wig || X.head === 'veil')) { ctx.save(); ctx.translate(o.x, o.y); ctx.scale(F * s, s); ctx.lineJoin = 'round';
      const { nk, hc } = g;
      if (X.cloak) { const col = X.cloak.col; ctx.beginPath(); ctx.moveTo(nk.x - 44, nk.y + 2); ctx.quadraticCurveTo(nk.x - 70, nk.y + 120, -96, -4); ctx.quadraticCurveTo(-10, 8, 70, -4); ctx.quadraticCurveTo(nk.x + 50, nk.y + 120, nk.x + 40, nk.y + 2); ctx.closePath(); ctx.fillStyle = sh(col, -.12); ctx.fill(); ink(ctx, 3);
        if (X.cloak.ermine) { ctx.fillStyle = '#f8f6f0'; ctx.beginPath(); ctx.moveTo(-96, -4); ctx.quadraticCurveTo(-10, 8, 70, -4); ctx.lineTo(66, -24); ctx.quadraticCurveTo(-10, -12, -92, -24); ctx.closePath(); ctx.fill(); ink(ctx, 2.4); ctx.fillStyle = '#141218'; for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.ellipse(-80 + k * 24, -13 + (k % 2) * 3, 2.5, 5, 0, 0, 7); ctx.fill(); } } }
      if (X.head === 'veil') { ctx.fillStyle = X.hcol || '#141218'; ctx.beginPath(); ctx.moveTo(hc.x + rx * .2, hc.y - ry * 1.0); ctx.bezierCurveTo(hc.x - rx * 1.6, hc.y - ry * 1.1, hc.x - rx * 1.6, hc.y + ry * 1.6, hc.x - rx * 1.5, hc.y + ry * 3.4); ctx.quadraticCurveTo(hc.x - rx * .6, hc.y + ry * 3.6, hc.x + rx * .1, hc.y + ry * 2.4); ctx.closePath(); ctx.fill(); ink(ctx, 3); }
      if (X.wig) wigBack(ctx, hc.x, hc.y, X.wig);
      ctx.restore(); }
    o2.hat = (c, hx, hy) => { const Xh = hx, Y = hy + ry * .08, { nk, hipY, legs } = g, cx = nk.x * .55 + 6, skin = L.skin;
      const fr = legs[0].kx > legs[1].kx ? legs[0] : legs[1];
      c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
      // ---- body garments (over legs/torso, under the front arm)
      if (X.trunk && !g.folded) { const col = X.trunk; c.fillStyle = col; c.beginPath(); c.ellipse(2, hipY + 12, 36, 24, 0, 0, 7); c.fill(); ink(c, 3); c.strokeStyle = sh(col, .35); c.lineWidth = 3; for (const k of [-18, 0, 18]) { c.beginPath(); c.moveTo(k + 2, hipY - 6); c.quadraticCurveTo(k * 1.4 + 2, hipY + 12, k + 2, hipY + 32); c.stroke(); } }
      if (X.coat) { const col = X.coat.col, by = Math.min(-34, hipY + 70); c.fillStyle = col; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(sd * 4 + cx * .4, hipY - 20); c.lineTo(sd * 40, hipY - 18); c.quadraticCurveTo(sd * 52, hipY + 30, sd * (g.folded ? 60 : 50), by); c.lineTo(sd * 10 + (sd > 0 ? fr.kx * .3 : 0), by + 4); c.closePath(); c.fillStyle = sd < 0 ? sh(col, -.12) : col; c.fill(); ink(c, 3); }
        if (X.coat.cuff) { c.strokeStyle = X.coat.cuff; c.lineWidth = 5; c.beginPath(); c.moveTo(-48, by + 1); c.lineTo(-12, by + 4); c.moveTo(14, by + 4); c.lineTo(50, by); c.stroke(); }
        c.fillStyle = GOLD; for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(cx + 13, nk.y + 32 + k * 15, 3, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 1.2; c.stroke(); } }
      if (X.robe) bell(c, g, X.robe, 46, X.robeTrim, true);
      if (X.gown) bell(c, g, X.gown.col, X.gown.w || 92, X.gown.trim, true);
      if (X.breast) { c.save(); c.beginPath(); c.ellipse(nk.x * .5 + 3, (nk.y + hipY) / 2 + 2, 37, 56, g.lean, 0, 7); const gr = c.createLinearGradient(-30, nk.y, 40, hipY); gr.addColorStop(0, '#d8dee6'); gr.addColorStop(.5, '#9aa4b2'); gr.addColorStop(1, '#6a7482'); c.fillStyle = gr; c.fill(); ink(c, 3);
        c.strokeStyle = '#4a5260'; c.lineWidth = 2; c.beginPath(); c.moveTo(nk.x * .7 + 10, nk.y + 14); c.lineTo(nk.x * .3 + 10, hipY - 6); c.stroke(); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(nk.x * .5 + 16, nk.y + 44, 6, 20, -.2, 0, 7); c.fill(); c.fillStyle = GOLD; for (const k of [0, 1, 2]) { c.beginPath(); c.arc(nk.x * .5 - 22, nk.y + 30 + k * 26, 3, 0, 7); c.fill(); } c.restore(); }
      if (X.belts) { c.strokeStyle = INK; c.lineWidth = 9; c.beginPath(); c.moveTo(nk.x - 26, nk.y + 6); c.lineTo(28, hipY - 8); c.moveTo(nk.x + 26, nk.y + 6); c.lineTo(-24, hipY - 8); c.stroke(); c.strokeStyle = '#f4f0e6'; c.lineWidth = 6; c.stroke(); }
      if (X.sash) { c.strokeStyle = INK; c.lineWidth = 15; c.beginPath(); c.moveTo(nk.x + 28, nk.y + 6); c.lineTo(-26, hipY - 6); c.stroke(); c.strokeStyle = X.sash; c.lineWidth = 11; c.stroke(); }
      if (X.cloak) { const col = X.cloak.col; for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(nk.x + sd * 34, nk.y + 2); c.quadraticCurveTo(nk.x + sd * 50, nk.y + 60, sd * 56, -6); c.lineTo(sd * 40, -8); c.quadraticCurveTo(nk.x + sd * 30, nk.y + 70, nk.x + sd * 20, nk.y + 4); c.closePath(); c.fillStyle = sd < 0 ? sh(col, -.1) : col; c.fill(); ink(c, 2.6); }
        if (X.cloak.ermine) { c.fillStyle = '#f8f6f0'; c.beginPath(); c.ellipse(nk.x + 4, nk.y + 6, 44, 14, 0, 0, 7); c.fill(); ink(c, 2.4); c.fillStyle = '#141218'; for (let k = 0; k < 6; k++) { c.beginPath(); c.ellipse(nk.x - 30 + k * 13, nk.y + 6 + (k % 2) * 4, 2, 4, 0, 0, 7); c.fill(); } } }
      if (X.cape) { const col = X.cape; c.fillStyle = col; c.beginPath(); c.moveTo(nk.x - 40, nk.y + 2); c.quadraticCurveTo(nk.x - 50, nk.y + 50, nk.x - 34, nk.y + 66); c.quadraticCurveTo(nk.x + 6, nk.y + 80, nk.x + 44, nk.y + 62); c.quadraticCurveTo(nk.x + 52, nk.y + 30, nk.x + 38, nk.y + 2); c.closePath(); c.fill(); ink(c, 3); c.fillStyle = GOLD; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(nk.x + 18, nk.y + 22 + k * 15, 3, 0, 7); c.fill(); } }
      if (X.epaulettes) { c.fillStyle = GOLD; c.beginPath(); c.ellipse(nk.x + 16, nk.y + 6, 15, 6, -.1, 0, 7); c.fill(); ink(c, 2); c.strokeStyle = GOLD_D; c.lineWidth = 2; for (let k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(nk.x + 16 + k * 4, nk.y + 10); c.lineTo(nk.x + 16 + k * 4.4, nk.y + 20); c.stroke(); } }
      if (X.chain) { c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(nk.x - 26, nk.y + 6); c.quadraticCurveTo(nk.x - 6, nk.y + 66, cx + 10, nk.y + 58); c.quadraticCurveTo(nk.x + 26, nk.y + 50, nk.x + 30, nk.y + 6); c.stroke(); c.strokeStyle = GOLD; c.lineWidth = 3.5; c.setLineDash([5, 3]); c.stroke(); c.setLineDash([]);
        if (X.fleece !== false) { const px = cx + 10, py = nk.y + 64; c.fillStyle = GOLD; c.beginPath(); c.ellipse(px, py + 6, 11, 6.5, 0, 0, 7); c.fill(); ink(c, 2); c.beginPath(); c.arc(px + 10, py + 2, 4.5, 0, 7); c.fill(); ink(c, 1.6); c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(px - 6, py + 12); c.lineTo(px - 7, py + 18); c.moveTo(px + 5, py + 12); c.lineTo(px + 6, py + 18); c.stroke(); c.fillStyle = GOLD_L; c.beginPath(); c.arc(px - 3, py + 4, 2.4, 0, 7); c.fill(); } }
      // ---- collars (under the jaw)
      const colY = nk.y - 3;
      if (X.ruff) { for (let r = 0; r < 2; r++) { c.fillStyle = r ? '#ffffff' : '#ece8e0'; c.beginPath(); for (let k = 0; k <= 28; k++) { const a = k / 28 * Math.PI * 2, rr2 = (k % 2 ? 1 : .9); const px = nk.x + 6 + Math.cos(a) * (46 - r * 8) * rr2, py = colY + Math.sin(a) * (17 - r * 4) * rr2; k ? c.lineTo(px, py) : c.moveTo(px, py); } c.closePath(); c.fill(); ink(c, 2.4); }
        c.strokeStyle = 'rgba(120,110,100,.6)'; c.lineWidth = 1.4; for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; c.beginPath(); c.moveTo(nk.x + 6 + Math.cos(a) * 14, colY + Math.sin(a) * 5); c.lineTo(nk.x + 6 + Math.cos(a) * 40, colY + Math.sin(a) * 14); c.stroke(); } }
      if (X.golilla) { c.fillStyle = '#141218'; c.beginPath(); c.ellipse(nk.x + 6, colY + 8, 26, 9, 0, 0, 7); c.fill(); c.fillStyle = '#fbfaf6'; c.beginPath(); c.moveTo(nk.x - 30, colY - 2); c.quadraticCurveTo(nk.x + 6, colY - 12, nk.x + 44, colY - 4); c.lineTo(nk.x + 48, colY + 6); c.quadraticCurveTo(nk.x + 8, colY + 12, nk.x - 34, colY + 6); c.closePath(); c.fill(); ink(c, 2.6);
        c.strokeStyle = 'rgba(160,150,140,.7)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(nk.x - 26, colY + 2); c.quadraticCurveTo(nk.x + 8, colY - 5, nk.x + 42, colY + 1); c.stroke(); }
      if (X.collar === 'band') { c.fillStyle = '#fbfaf6'; c.beginPath(); c.moveTo(nk.x - 34, colY - 2); c.quadraticCurveTo(nk.x + 6, colY - 8, nk.x + 42, colY - 2); c.lineTo(nk.x + 32, colY + 26); c.quadraticCurveTo(nk.x + 6, colY + 32, nk.x - 24, colY + 24); c.closePath(); c.fill(); ink(c, 2.6); c.beginPath(); c.moveTo(nk.x + 6, colY - 4); c.lineTo(nk.x + 6, colY + 28); ink(c, 1.6); }
      if (X.wimple) { c.fillStyle = '#fbfaf6'; c.beginPath(); c.moveTo(Xh - rx * .6, Y - ry * .7); c.quadraticCurveTo(Xh - rx * 1.05, Y + ry * .3, Xh - rx * .5, Y + ry * 1.25); c.quadraticCurveTo(Xh + rx * .4, Y + ry * 1.7, Xh + rx * 1.15, Y + ry * 1.0); c.lineTo(Xh + rx * 1.0, Y + ry * .55); c.quadraticCurveTo(Xh + rx * .4, Y + ry * 1.25, Xh - rx * .2, Y + ry * .9); c.quadraticCurveTo(Xh - rx * .5, Y + ry * .2, Xh - rx * .15, Y - ry * .62); c.closePath(); c.fill(); ink(c, 2.6); }
      // ---- face
      if (X.sunken) sunken(c, Xh, Y);
      const blink = ((t + seed * .61) % (3.2 + (seed % 5) * .4)) < .14, mood = o.mood || 'neutral';
      if (X.lids && !blink && mood !== 'happy' && !o.eyesClosed) lids(c, Xh, Y, skin, mood === 'shocked' ? .3 : X.lids === true ? .5 : X.lids);
      if (X.whiskers) { c.fillStyle = X.beardCol || L.hairCol; c.beginPath(); c.moveTo(Xh - rx * .62, Y - ry * .15); c.quadraticCurveTo(Xh - rx * .7, Y + ry * .7, Xh - rx * .1, Y + ry * .95); c.quadraticCurveTo(Xh + rx * .1, Y + ry * .7, Xh - rx * .25, Y + ry * .5); c.quadraticCurveTo(Xh - rx * .35, Y + ry * .1, Xh - rx * .35, Y - ry * .15); c.closePath(); c.fill(); ink(c, 2.4); }
      const talk = o.talk ? Math.abs(Math.sin(t * 12 + seed)) : 0, j = X.jaw || 0;
      if (j > 0) { jaw(c, Xh, Y, skin, j, talk * (mood === 'shocked' ? 1.6 : 1)); gumNose(c, Xh, Y, skin); }
      if (X.beard) beardF(c, Xh, Y, X.beard, X.beardCol || L.hairCol, j);
      if (X.tash === 'up') tashUp(c, Xh, Y, X.beardCol || L.hairCol);
      // ---- head
      if (X.wig) wigFront(c, Xh, Y, X.wig);
      if (X.head === 'veil') { c.fillStyle = X.hcol || '#141218'; c.beginPath(); c.moveTo(Xh - rx * 1.2, Y + ry * .5); c.bezierCurveTo(Xh - rx * 1.3, Y - ry * 1.45, Xh + rx * 1.15, Y - ry * 1.45, Xh + rx * 1.05, Y - ry * .4); c.quadraticCurveTo(Xh + rx * .4, Y - ry * .78, Xh - rx * .3, Y - ry * .62); c.quadraticCurveTo(Xh - rx * .7, Y - ry * .3, Xh - rx * .7, Y + ry * .5); c.closePath(); c.fill(); ink(c, 3); }
      else if (X.head) headwear(c, Xh, Y, X.head, X.hcol);
      if (X.crown) crownHead(c, Xh, Y, X.crown === true ? .62 : X.crown);
      c.restore(); if (userHat) userHat(c, hx, hy); };
    return F0(ctx, o2); };

  // ---------------------------------------------------------------- cast
  const mk = (base, o, hb) => ({ look: Object.assign({}, R6.LOOKS[base], { style: 'gumball', tie: null, beard: false, glasses: false, belt: null }, o, { hb }) });
  const BLK = '#1a1720', PALE = '#f6ddc8';
  const court = (o = {}) => ({ hair: 'long', top: 'jacket', topCol: o.col || BLK, inner: o.col || BLK, sleeveCol: o.col || BLK, legs: o.legs || BLK, cuff: null, shoes: '#121014', sole: '#2a2420' });
  HB.CHARLES = (age = 'adult') => { const old = age === 'old';
    const scale = { toddler: .55, boy: .72, teen: .9, adult: 1, old: .96 }[age] ?? 1, j = { toddler: .65, boy: .85, teen: 1, adult: 1.1, old: 1.2 }[age] ?? 1;
    return mk('banker', { ...court(), skin: old ? '#ead4c0' : PALE, hairCol: old ? '#9a8670' : '#a87c52', streak: old ? '#d8d2ca' : '#c8a070', seed: 6000 + (old ? 1 : 0) },
      { scale, jaw: j, lids: old ? .62 : .5, sunken: old, stoop: old ? 10 : 0, golilla: age !== 'toddler', collar: age === 'toddler' ? 'band' : null, chain: true, trunk: BLK }); };
  HB.PHILIP4 = () => mk('banker', { ...court(), skin: '#f2d4bc', hairCol: '#b07a46', streak: '#d0a070', seed: 6010 }, { jaw: .8, lids: .4, tash: 'up', beardCol: '#9a6a3a', golilla: true, chain: true, trunk: BLK });
  HB.MARIANA = (v) => v === 'widow'
    ? mk('woman', { ...court(), hair: 'bald', skin: '#f2d8c4', hairCol: '#3a2a22', lashes: true, seed: 6021 }, { head: 'veil', hcol: '#141218', wimple: true, gown: { col: '#1c1a22', w: 70 }, lids: .3 })
    : mk('woman', { ...court({ col: '#b8304a' }), skin: '#f4dac6', hairCol: '#5a3a26', streak: '#7a5236', lashes: true, seed: 6020 }, { gown: { col: '#b8304a', trim: '#e8e4ee', w: 118 }, head: 'pearls', chain: true, fleece: false });
  HB.PHILIP2 = () => mk('banker', { ...court(), hair: 'neat', skin: '#f0d0b6', hairCol: '#a8a098', streak: '#c8c2ba', seed: 6030 }, { jaw: .75, beard: 'point', beardCol: '#b8b2aa', ruff: true, chain: true, trunk: BLK, head: 'cap' });
  HB.ANNA = () => mk('woman', { ...court({ col: '#f0e6d0' }), skin: '#f6dcc8', hairCol: '#e8c46a', streak: '#f6dc96', lashes: true, seed: 6040 }, { gown: { col: '#f0e6d0', trim: '#c8a050', w: 104 }, head: 'pearls', ruff: true });
  HB.CHARLES5 = () => mk('banker', { ...court(), hair: 'neat', skin: '#ecc8aa', hairCol: '#6a4a30', streak: '#8a6a4a', seed: 6050 }, { jaw: 1.15, beard: 'short', beardCol: '#6a4a30', breast: true, head: 'cap', trunk: '#3a2e2a', chain: true });
  HB.PHILIP_H = () => mk('banker', { ...court({ col: '#d8a83a', legs: '#7a1e2a' }), skin: '#f2cdb0', hairCol: '#e8c060', streak: '#f8dc90', seed: 6060 }, { head: 'feather', hcol: '#7a1e2a', trunk: '#7a1e2a', chain: true, fleece: false });
  HB.JOANNA = () => mk('woman', { ...court({ col: '#a82a2a' }), skin: '#f0d0b6', hairCol: '#2a1a14', streak: '#4a3024', lashes: true, seed: 6070 }, { gown: { col: '#a82a2a', trim: GOLD, w: 96 }, head: 'hood', hcol: '#2a1a22' });
  HB.MARIE_LOUISE = () => mk('woman', { ...court({ col: '#2e5aa8' }), skin: '#f6dcc8', hairCol: '#2a1a14', streak: '#4a3024', lashes: true, seed: 6080 }, { gown: { col: '#2e5aa8', trim: GOLD, w: 110 }, head: 'pearls' });
  HB.MARIA_ANNA = () => mk('woman', { ...court({ col: '#6a3a8a' }), skin: '#f6dcc8', hairCol: '#c0502a', streak: '#e07a4a', lashes: true, seed: 6090 }, { gown: { col: '#6a3a8a', trim: GOLD, w: 104 }, head: 'pearls' });
  const SK = ['#f0c8a8', '#e2b690', '#f4d0b4', '#d6a47c', '#c4906a'];
  HB.PRIEST = (k = 0) => { const friar = k % 3 === 2, col = friar ? '#6a4a2e' : '#1a1820';
    return mk('banker', { ...court({ col }), hair: k % 2 ? 'bald' : 'neat', skin: SK[k % 5], hairCol: ['#3a2a20', '#c8c2ba', '#5a4030'][k % 3], streak: '#8a8078', seed: 6100 + k }, { robe: col, collar: friar ? null : 'band', tash: null }); };
  HB.POPE = () => mk('banker', { ...court({ col: '#f6f4ee' }), hair: 'bald', skin: '#eec6a6', hairCol: '#d8d4cc', seed: 6110 }, { robe: '#f6f4ee', robeTrim: GOLD, cape: '#b8202a', head: 'mitre' });
  HB.ENVOY = (n = 'fr') => { const C = { fr: ['#2a4a9a', '#f2f0ea', GOLD], at: ['#f2efe6', '#d8d4cc', '#b8202a'], en: ['#b8202a', '#7a5a3a', GOLD], nl: ['#1c1a22', '#3a2a20', '#f4f2ea'] }[n] || ['#3a3a4a', '#d8d4cc', GOLD];
    const hb = { coat: { col: C[0], cuff: C[2] }, collar: n === 'nl' ? 'band' : null, wig: n === 'nl' ? null : { kind: n === 'en' ? 'long' : n === 'at' ? 'powder' : 'long', col: C[1] }, head: n === 'nl' ? 'brim' : n === 'en' ? 'tricorne' : null };
    return mk('banker', { ...court({ col: C[0], legs: n === 'at' ? '#f2efe6' : '#2a2430' }), hair: n === 'nl' ? 'long' : 'bald', skin: SK[{ fr: 0, at: 2, en: 1, nl: 3 }[n] || 0], hairCol: n === 'nl' ? '#5a3a24' : C[1], seed: 6120 + n.charCodeAt(0) }, hb); };
  HB.LOUIS14 = () => mk('banker', { ...court({ col: '#24306a', legs: '#f2f0ea' }), hair: 'bald', skin: '#efc8a8', hairCol: '#16141a', seed: 6130 }, { wig: { kind: 'huge', col: '#1c1820' }, cloak: { col: '#2a3a9a', ermine: true }, tash: '#1c1820', sash: '#2a6ac8' });
  HB.PHILIP5 = () => mk('banker', { ...court({ col: '#2a4a9a', legs: '#f2f0ea' }), hair: 'bald', skin: '#f2d0b4', hairCol: '#8a6a4a', seed: 6140, scale: 1 }, { wig: { kind: 'bag', col: '#9a7a5a' }, coat: { col: '#2a4a9a', cuff: GOLD }, sash: '#e8e4f0', scale: .96 });
  HB.MARLBOROUGH = () => mk('banker', { ...court({ col: '#b8202a', legs: '#f2ecd8' }), hair: 'bald', skin: '#efc6a4', hairCol: '#6a4a2e', seed: 6150 }, { wig: { kind: 'long', col: '#7a5434' }, coat: { col: '#b8202a', cuff: '#1e2a6a' }, sash: '#3a6ac8', head: 'tricorne' });
  HB.REDCOAT = (k = 0) => mk('banker', { ...court({ col: '#b8202a', legs: '#f2ecd8' }), hair: 'bald', skin: SK[k % 5], hairCol: '#5a3a24', seed: 6160 + k }, { coat: { col: '#b8202a', cuff: '#e8c040' }, belts: true, head: 'tricorne', wig: { kind: 'bag', col: ['#5a3a24', '#3a2a20', '#8a6a4a'][k % 3] } });
  HB.VICTORIA = () => mk('woman', { ...court({ col: '#f6f2ea' }), hair: 'neat', bun: true, skin: '#f6dcc8', hairCol: '#3a2418', streak: '#5a3a28', lashes: true, seed: 6170 }, { gown: { col: '#f6f2ea', trim: '#c8b8e0', w: 86 }, head: 'tiara', sash: '#3a6ac8', scale: .9 });
  HB.ALBERT = () => mk('banker', { ...court({ col: '#b8202a', legs: '#1c1e2a' }), hair: 'neat', skin: '#f0cdb0', hairCol: '#3a2418', streak: '#5a3a28', seed: 6180 }, { whiskers: true, tash: '#3a2418', epaulettes: true, sash: '#2a4a9a' });
  HB.SURGEON = (k = 0) => mk(k % 2 ? 'woman' : 'banker', { top: 'jacket', topCol: '#f4f6f8', inner: '#5aa8a0', sleeveCol: '#f4f6f8', legs: '#5aa8a0', cuff: null, shoes: '#f2f2f2', sole: '#ccc', skin: SK[(k + 1) % 5], hair: k % 2 ? 'long' : 'neat', hairCol: ['#3a2a20', '#1c1614', '#a8784a'][k % 3], lashes: k % 2 === 1, seed: 6190 + k }, { head: 'surgcap', hcol: '#5aa8a0' });
  HB.SCIENTIST = (k = 0) => mk(k % 2 ? 'woman' : 'banker', { top: 'jacket', topCol: '#f4f6f8', inner: ['#3a5a8a', '#8a3a4a', '#4a6a4a'][k % 3], tie: k % 2 ? null : '#2a3a5a', sleeveCol: '#f4f6f8', legs: '#2e3442', shoes: '#2a2420', skin: SK[(k + 3) % 5], hair: k % 2 ? 'long' : 'neat', hairCol: ['#5a3a24', '#1c1614', '#c8c2ba'][k % 3], glasses: k % 3 !== 1, lashes: k % 2 === 1, seed: 6200 + k }, {});
  HB.PAINTER = () => mk('banker', { ...court({ col: '#4a3428', legs: '#2a2028' }), hair: 'long', skin: '#e8c0a0', hairCol: '#1c1614', streak: '#3a2a22', seed: 6210 }, { golilla: true, tash: 'up', beard: 'point', beardCol: '#1c1614', trunk: '#2a2028' });
  HB.DOCTOR = () => mk('banker', { ...court(), hair: 'neat', skin: '#ecc6a6', hairCol: '#5a4434', seed: 6220, glasses: true }, { robe: '#1a1820', golilla: true, head: 'brim', beard: 'point', beardCol: '#5a4434' });
  HB.SERVANT = (k = 0) => { const col = ['#6a5038', '#5a5a62', '#7a5a3a'][k % 3]; return mk(k % 2 ? 'woman' : 'banker', { ...court({ col, legs: '#3a3028' }), hair: k % 2 ? 'long' : 'neat', skin: SK[(k + 2) % 5], hairCol: ['#3a2a20', '#5a3a24', '#1c1614'][k % 3], lashes: k % 2 === 1, seed: 6230 + k }, k % 2 ? { gown: { col, w: 60 }, collar: 'band' } : { collar: 'band', trunk: sh(col, -.2) }); };
  HB.NURSE = () => mk('woman', { ...court({ col: '#7a7480' }), hair: 'bald', skin: '#eec8a8', hairCol: '#3a2a20', lashes: true, seed: 6240 }, { gown: { col: '#7a7480', w: 64 }, head: 'veil', hcol: '#f4f2ea', wimple: true });
  HB.DIPLOMAT = (k = 0) => { const col = ['#4a2a4a', '#2a4a3a', '#5a3a24', '#2a3a5a'][k % 4]; return mk('banker', { ...court({ col, legs: '#2a2430' }), hair: 'bald', skin: SK[k % 5], hairCol: '#d8d4cc', seed: 6250 + k }, { coat: { col, cuff: GOLD }, wig: { kind: k % 2 ? 'powder' : 'long', col: ['#e8e4dc', '#c8b8a0', '#d8d4cc', '#8a6a4a'][k % 4] }, collar: 'band' }); };

  // ---------------------------------------------------------------- props
  HB.crown = (c, x, y, s = 1, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
    c.fillStyle = '#9a1e2a'; c.beginPath(); c.moveTo(-26, -6); c.quadraticCurveTo(0, -62, 26, -6); c.fill(); ink(c, 2.6);
    c.fillStyle = GOLD; c.beginPath(); c.moveTo(-32, 0); c.lineTo(-36, -38); c.lineTo(-18, -22); c.lineTo(0, -46); c.lineTo(18, -22); c.lineTo(36, -38); c.lineTo(32, 0); c.closePath(); c.fill(); ink(c, 3);
    c.fillStyle = GOLD_D; rr(c, -33, -12, 66, 12, 3); c.fill(); ink(c, 2.4); c.fillStyle = GOLD; c.beginPath(); c.arc(0, -56, 6, 0, 7); c.fill(); ink(c, 2); c.fillRect(-2, -66, 4, 8);
    for (const [jx, col] of [[-20, '#d83a3a'], [0, '#3a7ad8'], [20, '#2aa86a']]) { c.fillStyle = col; c.beginPath(); c.arc(jx, -6, 4, 0, 7); c.fill(); ink(c, 1.6); }
    c.fillStyle = 'rgba(255,250,220,.6)'; c.beginPath(); c.moveTo(-28, -16); c.lineTo(-31, -32); c.lineTo(-22, -22); c.closePath(); c.fill(); c.restore(); };
  HB.ring = (c, x, y, s = 1, col = GOLD) => { c.save(); c.translate(x, y); c.scale(s, s); c.lineWidth = 12; c.strokeStyle = INK; c.beginPath(); c.ellipse(0, 6, 26, 22, 0, 0, 7); c.stroke(); c.strokeStyle = col; c.lineWidth = 7; c.stroke(); c.strokeStyle = 'rgba(255,255,240,.7)'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(0, 6, 26, 22, 0, 3.6, 4.6); c.stroke();
    c.fillStyle = '#cfefff'; c.beginPath(); c.moveTo(-11, -16); c.lineTo(11, -16); c.lineTo(16, -24); c.lineTo(0, -40); c.lineTo(-16, -24); c.closePath(); c.fill(); ink(c, 2.6); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-4, -30); c.lineTo(2, -34); c.lineTo(4, -24); c.closePath(); c.fill(); c.restore(); };

  // THE BLOOD METER
  const meterDraw = (c, x, y, s, v, o) => { c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha *= o.alpha ?? 1; const R0 = 140, MAX = .3, ang = u => Math.PI + Math.PI * Math.min(1, Math.max(0, u / MAX));
    c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -184, -196, 380, 270, 22); c.fill();
    const pg = c.createLinearGradient(0, -200, 0, 70); pg.addColorStop(0, '#2a1a22'); pg.addColorStop(1, '#140c12'); c.fillStyle = pg; rr(c, -190, -202, 380, 270, 22); c.fill(); c.lineWidth = 9; c.strokeStyle = INK; c.stroke(); c.lineWidth = 5; c.strokeStyle = GOLD; c.stroke(); c.lineWidth = 1.6; c.strokeStyle = GOLD_D; rr(c, -180, -192, 360, 250, 16); c.stroke();
    txt(c, o.title || 'INBREEDING', 0, -178, 18, GOLD_L, 'center', 'Oswald');
    // dial face
    c.fillStyle = '#f4ead2'; c.beginPath(); c.arc(0, 0, R0, Math.PI, 0); c.closePath(); c.fill();
    const band = (a, b, col) => { c.beginPath(); c.arc(0, 0, R0 - 6, ang(a), ang(b)); c.arc(0, 0, R0 - 30, ang(b), ang(a), true); c.closePath(); c.fillStyle = col; c.fill(); };
    band(0, .06, '#7ab86a'); band(.06, .14, '#e8c84a'); band(.14, .22, '#e8862a'); band(.22, .3, '#d42a2a');
    for (let k = 0; k <= 30; k++) { const a = ang(k / 100), l = k % 5 ? 8 : 16; c.strokeStyle = INK; c.lineWidth = k % 5 ? 1.6 : 3; c.beginPath(); c.moveTo(Math.cos(a) * (R0 - 32), Math.sin(a) * (R0 - 32)); c.lineTo(Math.cos(a) * (R0 - 32 - l), Math.sin(a) * (R0 - 32 - l)); c.stroke(); }
    for (const [mv, lab, col] of [[.0625, 'COUSINS', '#3a2a10'], [.25, 'BROTHER + SISTER', '#a81818']]) { const a = ang(mv); c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.moveTo(Math.cos(a) * (R0 - 2), Math.sin(a) * (R0 - 2)); c.lineTo(Math.cos(a) * (R0 - 62), Math.sin(a) * (R0 - 62)); c.stroke();
      const lc = mv > .2 ? '#ff7a6a' : '#f4ead2'; c.save(); c.translate(Math.cos(a) * (R0 + 24), Math.sin(a) * (R0 + 24)); c.rotate(a + Math.PI / 2); txt(c, lab + ' ' + mv.toFixed(mv > .2 ? 2 : 4), 0, 0, 14, lc, 'center', 'Oswald'); c.restore(); }
    if (o.kings) for (const kg of o.kings) { const a = ang(kg.v); c.fillStyle = GOLD; c.beginPath(); c.arc(Math.cos(a) * (R0 + 4), Math.sin(a) * (R0 + 4), 5, 0, 7); c.fill(); ink(c, 1.6); c.save(); c.translate(Math.cos(a) * (R0 - 46), Math.sin(a) * (R0 - 46)); c.rotate(a + Math.PI / 2); txt(c, kg.name, 0, 0, 11, '#3a2a10', 'center', 'Oswald'); c.restore(); }
    c.beginPath(); c.arc(0, 0, R0, Math.PI, 0); c.closePath(); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); c.lineWidth = 5; c.strokeStyle = GOLD; c.stroke();
    // needle
    const shiver = o.lt != null ? Math.sin(o.lt * 31) * .004 + Math.sin(o.lt * 17) * .003 : 0, a = ang(v + shiver);
    c.save(); c.rotate(a); c.fillStyle = v > .2 ? '#d42a2a' : '#2a1a14'; c.beginPath(); c.moveTo(0, -6); c.lineTo(R0 - 18, 0); c.lineTo(0, 6); c.lineTo(-18, 0); c.closePath(); c.fill(); ink(c, 2.2); c.restore();
    c.fillStyle = GOLD; c.beginPath(); c.arc(0, 0, 12, 0, 7); c.fill(); ink(c, 2.6);
    if (v > .22) TW.glow(c, 0, -40, 160, '255,60,40', .25 * Math.min(1, (v - .22) / .04) * (.8 + .2 * Math.sin((o.lt || 0) * 8)));
    // readout
    rr(c, -86, 12, 172, 48, 8); c.fillStyle = '#0c080a'; c.fill(); c.lineWidth = 3; c.strokeStyle = GOLD_D; c.stroke();
    otxt(c, v.toFixed(3), 0, 37, 40, v > .2 ? '#ff6a4a' : v > .1 ? '#ffd24a' : '#bff0a0', 'center', 'Anton', .1);
    c.restore(); };
  HB.meter = (c, x, y, s, value, opts = {}) => { const b = E.io(opts.big || 0);
    if (b > 0) { c.save(); c.fillStyle = `rgba(8,4,6,${.55 * b})`; c.fillRect(-5000, -5000, 10000, 10000); c.restore(); }
    meterDraw(c, x + (960 - x) * b, y + (640 - y) * b, s + (2.4 - s) * b, value, opts); };
  HB.meterCorner = (c, lt, value, opts = {}) => { const s = .72; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); HB.meter(c, 1880 - 190 * s, 30 + 202 * s, s, value, Object.assign({ lt }, opts)); c.restore(); };

  // PORTRAIT
  HB.portrait = (c, x, y, w, h, o = {}) => { c.save(); c.globalAlpha *= o.alpha ?? 1; c.translate(x, y); const fw = Math.min(w, h) * .09;
    if (o.glow) TW.glow(c, 0, 0, Math.max(w, h) * .8, '255,214,120', .4 * o.glow);
    c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(-w / 2 + 10, -h / 2 + 12, w, h);
    const fg = c.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); fg.addColorStop(0, '#f6d872'); fg.addColorStop(.35, '#c8902a'); fg.addColorStop(.6, '#f2cc5a'); fg.addColorStop(1, '#8a5a14'); c.fillStyle = fg; c.fillRect(-w / 2, -h / 2, w, h); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(-w / 2, -h / 2, w, h);
    c.strokeStyle = 'rgba(90,50,10,.7)'; c.lineWidth = 2; c.strokeRect(-w / 2 + fw * .35, -h / 2 + fw * .35, w - fw * .7, h - fw * .7);
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { c.fillStyle = GOLD_L; c.beginPath(); c.arc(sx * (w / 2 - fw * .5), sy * (h / 2 - fw * .5), fw * .42, 0, 7); c.fill(); ink(c, 2); c.fillStyle = GOLD_D; c.beginPath(); c.arc(sx * (w / 2 - fw * .5), sy * (h / 2 - fw * .5), fw * .18, 0, 7); c.fill(); }
    for (const sy of [-1, 1]) { c.fillStyle = GOLD_L; c.beginPath(); c.ellipse(0, sy * (h / 2 - fw * .5), fw * .9, fw * .3, 0, 0, 7); c.fill(); ink(c, 1.8); }
    const iw = w - fw * 2, ih = h - fw * 2; c.save(); c.beginPath(); c.rect(-iw / 2, -ih / 2, iw, ih); c.clip();
    const bg = c.createRadialGradient(-iw * .1, -ih * .2, 10, 0, 0, Math.max(iw, ih) * .8); bg.addColorStop(0, o.bg || '#5a3a2a'); bg.addColorStop(1, '#1a0e0a'); c.fillStyle = bg; c.fillRect(-iw / 2, -ih / 2, iw, ih);
    c.fillStyle = 'rgba(120,20,30,.5)'; c.beginPath(); c.moveTo(-iw / 2, -ih / 2); c.quadraticCurveTo(-iw * .2, 0, -iw / 2, ih / 2); c.fill();
    if (o.look) { const al = o.alive || 0, t = o.t ?? 0, sc = ih / 300, br = 1 + al * .012 * Math.sin(t * 2.2);
      c.save(); c.translate(0, ih / 2); c.scale(br, br); R6.figure(c, { x: -iw * .02, y: ih * .02 + 175 * sc, s: sc, look: o.look, pose: 'stand', facing: o.facing ?? 1, mood: o.mood || 'neutral', t: al > 0 ? t : 1.0, seed: o.seed ?? 3, shadow: false, eyesClosed: al > 0 ? undefined : false }); c.restore(); }
    const vg = c.createRadialGradient(0, 0, Math.min(iw, ih) * .3, 0, 0, Math.max(iw, ih) * .75); vg.addColorStop(0, 'rgba(60,30,0,0)'); vg.addColorStop(1, 'rgba(40,18,4,.55)'); c.fillStyle = vg; c.fillRect(-iw / 2, -ih / 2, iw, ih);
    c.fillStyle = 'rgba(255,220,150,.08)'; c.fillRect(-iw / 2, -ih / 2, iw, ih); c.restore();
    c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(-iw / 2, -ih / 2, iw, ih);
    if (o.label) { c.font = '22px Oswald'; const lw = c.measureText(o.label).width + 34; c.fillStyle = '#1a120c'; rr(c, -lw / 2, h / 2 + 8, lw, 34, 6); c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke(); txt(c, o.label, 0, h / 2 + 26, 22, GOLD_L, 'center', 'Oswald'); }
    c.restore(); };

  // FAMILY TREE
  HB.tree = (c, lt, nodes, links, o = {}) => { const bw = o.w || 190, bh = o.h || 64, N = {}; for (const n of nodes) N[n.id] = n; c.save(); c.globalAlpha *= o.alpha ?? 1;
    for (const l of links) { const a = N[l.a], b = N[l.b]; if (!a || !b) continue; const u = E.io(K.seg(lt, l.t ?? 0, (l.t ?? 0) + (l.d || .6))); if (u <= 0) continue;
      const my = (a.y + b.y) / 2, pts = [[a.x, a.y + bh / 2], [a.x, my], [b.x, my], [b.x, b.y - bh / 2]]; let tot = 0; const segs = []; for (let i = 1; i < 4; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(d); tot += d; }
      const path = () => { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); let left = tot * u; for (let i = 1; i < 4 && left > 0; i++) { const f = Math.min(1, left / Math.max(1, segs[i - 1])); c.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f); left -= segs[i - 1]; } };
      if (l.red) { c.save(); c.shadowColor = 'rgba(255,40,30,.9)'; c.shadowBlur = 18; path(); c.strokeStyle = '#ff3a2a'; c.lineWidth = 9; c.stroke(); c.restore(); }
      path(); c.strokeStyle = INK; c.lineWidth = l.red ? 10 : 8; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); path(); c.strokeStyle = l.red ? '#ff4a3a' : GOLD; c.lineWidth = l.red ? 5.5 : 4.5; c.stroke(); }
    for (const n of nodes) { const a = E.back(K.seg(lt, n.t ?? 0, (n.t ?? 0) + .35)); if (a <= 0) continue; c.save(); c.translate(n.x, n.y); c.scale(a, a); const w = n.w || bw;
      if (n.hl) TW.glow(c, 0, 0, w * .8, n.hl === true ? '255,60,40' : n.hl, .5);
      c.fillStyle = 'rgba(0,0,0,.4)'; rr(c, -w / 2 + 5, -bh / 2 + 6, w, bh, 10); c.fill(); const g2 = c.createLinearGradient(0, -bh / 2, 0, bh / 2); g2.addColorStop(0, n.col || '#2a1c22'); g2.addColorStop(1, sh(n.col || '#2a1c22', -.3)); c.fillStyle = g2; rr(c, -w / 2, -bh / 2, w, bh, 10); c.fill();
      c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); c.lineWidth = 3; c.strokeStyle = n.hl ? '#ff5a4a' : GOLD; c.stroke();
      c.font = '26px Anton'; let px = 26; while (c.measureText(n.label).width > w - 18 && px > 12) { px--; c.font = `${px}px Anton`; }
      txt(c, n.label, 0, n.sub ? -9 : 1, px, '#f8ecd0'); if (n.sub) txt(c, n.sub, 0, 18, 15, GOLD_L, 'center', 'Oswald'); c.restore(); }
    c.restore(); };

  // UNION FLAG (simple shape) + plain national flags
  const union = (c, w, h) => { c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip(); c.fillStyle = '#1f3a8a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = h * .2; c.beginPath(); c.moveTo(0, 0); c.lineTo(w, h); c.moveTo(w, 0); c.lineTo(0, h); c.stroke(); c.strokeStyle = '#c8202a'; c.lineWidth = h * .07; c.stroke();
    c.fillStyle = '#fff'; c.fillRect(w * .42, 0, w * .16, h); c.fillRect(0, h * .36, w, h * .28); c.fillStyle = '#c8202a'; c.fillRect(w * .46, 0, w * .08, h); c.fillRect(0, h * .42, w, h * .16); c.restore(); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(0, 0, w, h); };
  const flagCloth = (c, nat, w, h) => { if (nat === 'en') return union(c, w, h); c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip();
    if (nat === 'es') { c.fillStyle = '#f6f2e6'; c.fillRect(0, 0, w, h); c.strokeStyle = '#b8202a'; c.lineWidth = h * .14; c.beginPath(); c.moveTo(w * .1, h * .1); c.lineTo(w * .9, h * .9); c.moveTo(w * .9, h * .1); c.lineTo(w * .1, h * .9); c.stroke(); }
    else if (nat === 'fr') { c.fillStyle = '#f6f4ec'; c.fillRect(0, 0, w, h); }
    else if (nat === 'nl') { ['#c8402a', '#f6f4ec', '#2a4a9a'].forEach((col, i) => { c.fillStyle = col; c.fillRect(0, i * h / 3, w, h / 3 + 1); }); }
    else if (nat === 'at') { ['#c8202a', '#f6f4ec', '#c8202a'].forEach((col, i) => { c.fillStyle = col; c.fillRect(0, i * h / 3, w, h / 3 + 1); }); }
    else { c.fillStyle = '#f8f8f4'; c.fillRect(0, 0, w, h); } c.restore(); c.strokeStyle = INK; c.lineWidth = 2; c.strokeRect(0, 0, w, h); };
  const wave = (c, x, y, w, h, t, draw) => { c.save(); c.translate(x, y); const n = 8; for (let i = 0; i < n; i++) { c.save(); c.beginPath(); c.rect(i * w / n - .5, -20, w / n + 1, h + 40); c.clip(); c.translate(0, Math.sin(t * 5 - i * .7) * h * .06 * (i / n)); draw(c, w, h); c.restore(); } c.restore(); };
  HB.flag = (c, x, y, s, nat, t = 0, raise = 1) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#6a4a2a'; c.fillRect(-2.5, -150, 5, 150); c.beginPath(); c.rect(-2.5, -150, 5, 150); ink(c, 1.6); c.fillStyle = GOLD; c.beginPath(); c.arc(0, -152, 5, 0, 7); c.fill();
    const fy = -146 + (1 - raise) * 100; wave(c, 3, fy, 70, 42, t, (cc, w, h) => flagCloth(cc, nat, w, h)); c.restore(); };

  // ROCK OF GIBRALTAR
  HB.rock = (c, x, y, s = 1, o = {}) => { const today = o.era === 'today', t = o.t || 0; c.save(); c.translate(x, y); c.scale(s, s);
    const P = [[-760, 0], [-700, -60], [-660, -300], [-640, -400], [-600, -446], [-560, -452], [-500, -430], [-420, -440], [-300, -410], [-160, -400], [-40, -360], [100, -330], [240, -260], [380, -200], [520, -130], [660, -60], [760, 0]];
    const path = () => { c.beginPath(); c.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) { const p = P[i], q = P[i - 1]; c.quadraticCurveTo(q[0], q[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2); } c.lineTo(760, 0); c.closePath(); };
    path(); const g = c.createLinearGradient(0, -460, 0, 0); g.addColorStop(0, '#e4ddcc'); g.addColorStop(.6, '#c8bca2'); g.addColorStop(1, '#a89a80'); c.fillStyle = g; c.fill();
    c.save(); path(); c.clip(); c.fillStyle = 'rgba(80,70,60,.28)'; c.beginPath(); c.moveTo(-760, 0); c.lineTo(-700, -60); c.lineTo(-650, -380); c.lineTo(-560, -440); c.lineTo(-580, -200); c.lineTo(-620, 0); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(90,80,64,.35)'; c.lineWidth = 3; for (let k = 0; k < 18; k++) { const sx = -640 + k * 78; c.beginPath(); c.moveTo(sx, -440 + Math.abs(sx + 500) * .22); c.lineTo(sx - 20 + (k % 3) * 10, -160 + (k % 4) * 30); c.stroke(); }
    for (let k = 0; k < 42; k++) { const sx = -560 + (k * 97) % 1300, sy = -40 - ((k * 53) % 260) * (1 - Math.max(0, sx - 100) / 900); c.fillStyle = k % 3 ? '#6a8a44' : '#58763a'; c.beginPath(); c.ellipse(sx, sy, 26 + (k % 4) * 7, 12 + (k % 3) * 4, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(43,30,22,.5)'; c.lineWidth = 1.5; c.stroke(); }
    c.restore(); path(); ink(c, 4);
    // town at the foot (west side)
    const tw0 = -560, tw1 = 160;
    if (!today) { c.fillStyle = '#c8b48a'; c.beginPath(); c.rect(tw0, -46, tw1 - tw0, 46); c.fill(); ink(c, 2.6); for (let x2 = tw0; x2 < tw1; x2 += 22) { c.fillStyle = '#c8b48a'; c.fillRect(x2, -58, 12, 12); c.beginPath(); c.rect(x2, -58, 12, 12); ink(c, 2); }
      for (let k = 0; k < 16; k++) { const hx = tw0 + 20 + k * 44, hh = 34 + (k * 17) % 26; c.fillStyle = k % 3 ? '#f2e8d4' : '#e8c89a'; c.fillRect(hx, -46 - hh, 36, hh); c.beginPath(); c.rect(hx, -46 - hh, 36, hh); ink(c, 2); c.fillStyle = '#b8583a'; c.beginPath(); c.moveTo(hx - 4, -46 - hh); c.lineTo(hx + 18, -60 - hh); c.lineTo(hx + 40, -46 - hh); c.closePath(); c.fill(); ink(c, 2); c.fillStyle = '#3a2a22'; c.fillRect(hx + 12, -40 - hh + hh * .5, 8, 10); }
      c.fillStyle = '#b8a47a'; c.fillRect(-470, -190, 64, 150); c.beginPath(); c.rect(-470, -190, 64, 150); ink(c, 2.6); for (let k = 0; k < 4; k++) { c.fillRect(-470 + k * 18, -204, 11, 14); c.beginPath(); c.rect(-470 + k * 18, -204, 11, 14); ink(c, 2); } }
    else { for (let k = 0; k < 22; k++) { const hx = tw0 - 60 + k * 40, hh = 40 + (k * 29) % 70; c.fillStyle = ['#f6f4ee', '#e8e2d6', '#f0d8b8'][k % 3]; c.fillRect(hx, -hh, 36, hh); c.beginPath(); c.rect(hx, -hh, 36, hh); ink(c, 2); c.fillStyle = '#5a7a9a'; for (let r = 0; r < Math.floor(hh / 16); r++) c.fillRect(hx + 6, -hh + 6 + r * 16, 24, 6); }
      const ax = -40, ay = -40, bx2 = -470, by2 = -452; c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx2, by2); c.stroke(); const u = (Math.sin(t * .4) + 1) / 2, px = ax + (bx2 - ax) * u, py = ay + (by2 - ay) * u; c.fillStyle = '#d8402a'; rr(c, px - 12, py + 6, 24, 18, 4); c.fill(); ink(c, 2); c.beginPath(); c.moveTo(px, py); c.lineTo(px, py + 6); ink(c, 2);
      c.fillStyle = '#e8e2d6'; c.fillRect(bx2 - 16, by2 - 14, 32, 18); c.beginPath(); c.rect(bx2 - 16, by2 - 14, 32, 18); ink(c, 2); }
    if (o.white > 0) { c.save(); c.translate(-200, -58); c.fillStyle = '#5a3a22'; c.fillRect(-2, -70, 4, 70); const a = o.white; wave(c, 2, -68, 46 * a, 30 * a, t, (cc, w, h) => flagCloth(cc, 'white', w, h)); c.restore(); }
    if (o.flag > 0) { c.save(); c.translate(-560, -452); c.fillStyle = '#4a3a2a'; c.fillRect(-3, -120, 6, 120); c.beginPath(); c.rect(-3, -120, 6, 120); ink(c, 1.6); const fy = -116 + (1 - o.flag) * 76; wave(c, 4, fy, 80, 44, t, (cc, w, h) => union(cc, w, h)); c.restore(); }
    c.restore(); };

  // CANNON SMOKE
  HB.cannonSmoke = (c, x, y, s = 1, age = 0) => { if (age < 0 || age > 3) return; c.save(); c.translate(x, y); c.scale(s, s);
    if (age < .18) { const a = 1 - age / .18; TW.glow(c, 0, 0, 90, '255,200,80', .9 * a); c.fillStyle = `rgba(255,230,140,${a})`; c.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 18 : 46, an = k / 10 * Math.PI * 2; c.lineTo(Math.cos(an) * r + 20, Math.sin(an) * r * .6); } c.fill(); }
    const u = Math.min(1, age / 3), al = (1 - u) * .9; for (let k = 0; k < 6; k++) { const px = 20 + k * 16 * (1 + u * 3) * .6 + u * 60, py = -k * 6 - u * 40 + Math.sin(k * 2) * 8, r = 16 + u * 50 + k * 4; c.fillStyle = `rgba(${236 - k * 6},${232 - k * 6},${226 - k * 6},${al})`; c.beginPath(); c.arc(px, py, r, 0, 7); c.fill(); c.strokeStyle = `rgba(43,30,22,${al * .6})`; c.lineWidth = 2.4; c.stroke(); }
    c.restore(); };

  // SHIPS
  const shipFlag = (c, nat, x, y, t, sc = 1) => wave(c, x, y, 60 * sc, 36 * sc, t, (cc, w, h) => flagCloth(cc, nat || 'en', w, h));
  HB.ship = (c, x, y, s = 1, t = 0, o = {}) => { const bob = Math.sin(t * 1.5) * 6, rk = Math.sin(t * 1.1) * .02, F = o.facing ?? 1; c.save(); c.translate(x, y + bob * s); c.rotate(rk); c.scale(s * F, s); const sails = o.sails ?? 1;
    c.fillStyle = 'rgba(20,40,60,.25)'; c.beginPath(); c.ellipse(0, 8, 300, 14, 0, 0, 7); c.fill();
    // masts + sails
    for (const [mx, h] of [[-150, 380], [10, 460], [160, 400]]) { c.fillStyle = '#5a3a20'; c.fillRect(mx - 5, -h - 70, 10, h); c.beginPath(); c.rect(mx - 5, -h - 70, 10, h); ink(c, 2.2);
      if (sails > 0) for (let k = 0; k < 3; k++) { const top = -h - 50 + k * h * .3, w = (80 - k * -10) * (k === 0 ? .7 : 1), hh = h * .24 * sails; c.fillStyle = '#f4ecd6'; c.beginPath(); c.moveTo(mx - w, top); c.lineTo(mx + w, top); c.quadraticCurveTo(mx + w + 10, top + hh * .6, mx + w - 4, top + hh); c.quadraticCurveTo(mx, top + hh + 14, mx - w + 4, top + hh); c.quadraticCurveTo(mx - w - 10, top + hh * .6, mx - w, top); c.closePath(); c.fill(); ink(c, 2.4); c.fillStyle = 'rgba(160,140,100,.25)'; c.fillRect(mx - w + 4, top + hh * .55, w * 2 - 8, hh * .2); c.strokeStyle = '#5a3a20'; c.lineWidth = 5; c.beginPath(); c.moveTo(mx - w - 6, top); c.lineTo(mx + w + 6, top); c.stroke(); } }
    c.strokeStyle = 'rgba(43,30,22,.6)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-290, -110); c.lineTo(-150, -450); c.lineTo(10, -530); c.lineTo(160, -470); c.lineTo(330, -90); c.stroke();
    shipFlag(c, o.flag, 15, -560, t, 1); shipFlag(c, o.flag, -290, -170, t, .9);
    // hull
    const hull = () => { c.beginPath(); c.moveTo(-300, -120); c.lineTo(-250, -112); c.lineTo(230, -90); c.lineTo(330, -100); c.quadraticCurveTo(300, -10, 230, 10); c.lineTo(-220, 10); c.quadraticCurveTo(-290, -20, -300, -120); c.closePath(); };
    hull(); c.fillStyle = '#4a2e1c'; c.fill(); c.save(); hull(); c.clip(); c.fillStyle = '#e8b840'; c.fillRect(-320, -76, 680, 12); c.fillRect(-320, -40, 680, 8); c.fillStyle = '#2a1a10'; c.fillRect(-320, -10, 680, 30);
    for (let k = 0; k < 12; k++) { const gx = -200 + k * 36; c.fillStyle = '#1a100a'; c.fillRect(gx, -62, 16, 14); c.fillRect(gx + 10, -32, 14, 12); } c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-320, -118, 680, 14); c.restore(); hull(); ink(c, 3.4);
    c.fillStyle = '#5a3a20'; c.beginPath(); c.moveTo(-300, -120); c.lineTo(-310, -170); c.lineTo(-220, -160); c.lineTo(-220, -114); c.closePath(); c.fill(); ink(c, 3); c.strokeStyle = '#5a3a20'; c.lineWidth = 8; c.beginPath(); c.moveTo(320, -100); c.lineTo(420, -150); c.stroke(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke();
    if (o.fire > 0) for (let k = 0; k < 6; k++) { const age = ((t * 1.3 + k * .37) % 1.6) * o.fire; HB.cannonSmoke(c, -180 + k * 70, -54, .7, age * 1.8); }
    c.restore(); };
  HB.galleon = (c, x, y, s = 1, t = 0, o = {}) => { const bob = Math.sin(t * 1.3) * 6, F = o.facing ?? 1; c.save(); c.translate(x, y + bob * s); c.rotate(Math.sin(t) * .02); c.scale(s * F, s);
    c.fillStyle = 'rgba(20,40,60,.25)'; c.beginPath(); c.ellipse(0, 8, 300, 14, 0, 0, 7); c.fill();
    for (const [mx, h] of [[-120, 360], [40, 420], [180, 320]]) { c.fillStyle = '#5a3a20'; c.fillRect(mx - 5, -h - 80, 10, h); c.beginPath(); c.rect(mx - 5, -h - 80, 10, h); ink(c, 2.2); for (let k = 0; k < 2; k++) { const top = -h - 50 + k * h * .36, w = 74, hh = h * .3; c.fillStyle = '#f0e2c0'; c.beginPath(); c.moveTo(mx - w, top); c.lineTo(mx + w, top); c.quadraticCurveTo(mx + w + 8, top + hh * .6, mx + w - 4, top + hh); c.quadraticCurveTo(mx, top + hh + 14, mx - w + 4, top + hh); c.quadraticCurveTo(mx - w - 8, top + hh * .6, mx - w, top); c.closePath(); c.fill(); ink(c, 2.4);
      c.strokeStyle = '#b8202a'; c.lineWidth = 7; c.beginPath(); c.moveTo(mx - 24, top + 14); c.lineTo(mx + 24, top + hh - 10); c.moveTo(mx + 24, top + 14); c.lineTo(mx - 24, top + hh - 10); c.stroke(); } }
    shipFlag(c, 'es', 45, -530, t, 1);
    const hull = () => { c.beginPath(); c.moveTo(-310, -230); c.lineTo(-200, -220); c.lineTo(-180, -130); c.lineTo(200, -110); c.lineTo(250, -150); c.lineTo(320, -150); c.quadraticCurveTo(300, -20, 220, 10); c.lineTo(-220, 10); c.quadraticCurveTo(-300, -60, -310, -230); c.closePath(); };
    hull(); c.fillStyle = '#6a3a1c'; c.fill(); c.save(); hull(); c.clip(); c.fillStyle = GOLD; c.fillRect(-320, -96, 660, 10); c.fillRect(-320, -150, 130, 8); c.fillStyle = '#3a1e10'; c.fillRect(-320, -10, 660, 30); for (let k = 0; k < 8; k++) { c.fillStyle = '#1a100a'; c.fillRect(-150 + k * 42, -70, 16, 14); } c.fillStyle = '#e8d090'; for (let k = 0; k < 3; k++) c.fillRect(-290 + k * 30, -200, 18, 22); c.restore(); hull(); ink(c, 3.4);
    if (o.chests !== false) for (let k = 0; k < 4; k++) { const bx = -150 + k * 70, by = -128 + k * 4.5; c.fillStyle = '#7a4a22'; rr(c, bx - 22, by - 30, 44, 30, 4); c.fill(); ink(c, 2.4); c.fillStyle = '#d8dce4'; for (let b = 0; b < 4; b++) { c.beginPath(); c.ellipse(bx - 12 + b * 8, by - 32, 6, 3, 0, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 1.2; c.stroke(); } c.strokeStyle = GOLD; c.lineWidth = 3; c.beginPath(); c.moveTo(bx - 22, by - 16); c.lineTo(bx + 22, by - 16); c.stroke(); if (Math.sin(t * 3 + k) > .7) TW.sparkle(c, bx, by - 34, t + k, .3); }
    c.restore(); };
  HB.boat = (c, x, y, s = 1, t = 0, o = {}) => { const F = o.facing ?? 1, n = o.n ?? 4, ph = t * 3.2; c.save(); c.translate(x, y + Math.sin(t * 1.8) * 3 * s); c.scale(s * F, s);
    for (let k = 0; k < n; k++) { const sx = -48 + k * 32, a = Math.sin(ph) * .5; c.strokeStyle = '#7a5a34'; c.lineWidth = 4; c.beginPath(); c.moveTo(sx, -26); c.lineTo(sx - 40 * Math.cos(a) - 10, 14 + Math.sin(a) * 12); c.stroke(); c.strokeStyle = INK; c.lineWidth = 1.2; c.stroke(); }
    for (let k = 0; k < n; k++) { const sx = -48 + k * 32, lean = Math.sin(ph) * 6; c.fillStyle = k % 2 ? '#2a3a6a' : '#f2ecd8'; rr(c, sx - 9 + lean * .5, -46, 18, 26, 5); c.fill(); ink(c, 2); c.fillStyle = SK[k % 5]; c.beginPath(); c.arc(sx + lean, -54, 9, 0, 7); c.fill(); ink(c, 2); c.fillStyle = '#141218'; c.beginPath(); c.moveTo(sx + lean - 13, -58); c.lineTo(sx + lean, -70); c.lineTo(sx + lean + 13, -58); c.closePath(); c.fill(); ink(c, 1.6); }
    c.fillStyle = '#7a4a22'; c.beginPath(); c.moveTo(-90, -34); c.lineTo(90, -34); c.quadraticCurveTo(84, -2, 60, 0); c.lineTo(-64, 0); c.quadraticCurveTo(-88, -6, -90, -34); c.closePath(); c.fill(); ink(c, 3); c.fillStyle = '#e8b840'; c.fillRect(-86, -30, 172, 5); c.restore(); };

  // SMALL PROPS (world, bottom-centre, s like a figure)
  HB.candle = (c, x, y, s = 1, lit = 1, label, t = 0) => { c.save(); c.translate(x, y); c.scale(s * .8, s * .8);
    c.fillStyle = GOLD; c.beginPath(); c.ellipse(0, -4, 24, 7, 0, 0, 7); c.fill(); ink(c, 2.2); c.fillRect(-5, -16, 10, 12); c.beginPath(); c.rect(-5, -16, 10, 12); ink(c, 2); c.beginPath(); c.ellipse(0, -18, 14, 4.5, 0, 0, 7); c.fill(); ink(c, 2);
    c.fillStyle = '#f8f2e2'; rr(c, -7, -66, 14, 50, 3); c.fill(); ink(c, 2.4); c.fillStyle = 'rgba(200,180,140,.4)'; c.fillRect(2, -64, 4, 46); c.fillStyle = '#f8f2e2'; c.beginPath(); c.ellipse(-6, -56, 3, 8, 0, 0, 7); c.fill();
    c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -66); c.lineTo(0, -72); c.stroke();
    if (lit > 0) { const fl = Math.sin(t * 17) * .08 + Math.sin(t * 7) * .06, hh = 22 * lit * (1 + fl); TW.glow(c, 0, -80, 70 * lit, '255,190,90', .5 * lit);
      c.fillStyle = '#ffb02a'; c.beginPath(); c.moveTo(0, -72 - hh); c.quadraticCurveTo(9 * lit, -76, 0, -68); c.quadraticCurveTo(-9 * lit, -76, 0, -72 - hh); c.fill(); c.fillStyle = '#fff3b0'; c.beginPath(); c.ellipse(0, -74, 3 * lit, 6 * lit, 0, 0, 7); c.fill(); }
    if (lit < .5) { const a = (.5 - lit) * 2; c.strokeStyle = `rgba(200,200,200,${.7 * a})`; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -72); for (let k = 1; k < 10; k++) c.lineTo(Math.sin(t * 2 + k * .9) * 6 * k * .5, -72 - k * 12); c.stroke(); }
    c.restore(); if (label) otxt(c, label, x, y + 22 * s, 22 * s, '#f6e8c8', 'center', 'Oswald'); };
  HB.cradle = (c, x, y, s = 1, glow = 0, t = 0) => { c.save(); c.translate(x, y); const sc = s * .8; c.scale(sc, sc); const rock = Math.sin(t * 1.4) * .04; if (glow > 0) TW.glow(c, 0, -60, 160, '255,220,140', .5 * glow); c.rotate(rock);
    c.strokeStyle = INK; c.lineWidth = 9; c.beginPath(); c.arc(0, -170, 190, Math.PI * .36, Math.PI * .64); c.stroke(); c.strokeStyle = GOLD; c.lineWidth = 5; c.stroke();
    c.fillStyle = '#7a3a1c'; c.beginPath(); c.moveTo(-74, -18); c.lineTo(74, -18); c.lineTo(82, -64); c.lineTo(-82, -64); c.closePath(); c.fill(); ink(c, 3);
    c.fillStyle = '#8a1e2a'; c.beginPath(); c.moveTo(-80, -64); c.quadraticCurveTo(-90, -110, -60, -112); c.lineTo(-56, -64); c.closePath(); c.fill(); ink(c, 2.6); c.fillStyle = '#f2ecdc'; c.beginPath(); c.ellipse(4, -64, 76, 8, 0, 0, 7); c.fill(); ink(c, 2);
    c.strokeStyle = GOLD; c.lineWidth = 3; c.beginPath(); c.moveTo(-72, -40); c.lineTo(72, -40); c.stroke(); for (let k = -3; k <= 3; k++) { c.fillStyle = GOLD; c.beginPath(); c.arc(k * 20, -40, 3.5, 0, 7); c.fill(); }
    c.fillStyle = GOLD; c.beginPath(); c.arc(-86, -66, 7, 0, 7); c.fill(); ink(c, 2); c.beginPath(); c.arc(86, -66, 7, 0, 7); c.fill(); ink(c, 2); HB.crown(c, -70, -114, .35, 0); c.restore(); };
  HB.scroll = (c, x, y, w, t, text = '', o = {}) => { const H = o.h || w * 1.15, u = E.out(t), h = Math.max(8, H * u); c.save(); c.translate(x, y - H / 2);
    c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(-w / 2 + 8, 10, w, h); const g = c.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, '#d8c08a'); g.addColorStop(.5, '#f2e2b8'); g.addColorStop(1, '#d4ba82'); c.fillStyle = g; c.fillRect(-w / 2, 0, w, h); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(-w / 2, 0, w, h);
    c.save(); c.beginPath(); c.rect(-w / 2, 0, w, h); c.clip(); let yy = 40; if (o.title) { txt(c, o.title, 0, yy, Math.min(40, w * .09), '#4a2a14', 'center', 'Anton'); yy += 50; c.strokeStyle = '#8a6a3a'; c.lineWidth = 2; c.beginPath(); c.moveTo(-w * .35, yy - 18); c.lineTo(w * .35, yy - 18); c.stroke(); }
    const px = o.px || Math.min(30, w * .065); for (const ln of String(text).split('\n')) { txt(c, ln, 0, yy, px, '#3a2010', 'center', 'SourceSerif'); yy += px * 1.35; }
    if (o.seals) for (let k = 0; k < o.seals; k++) { const sx = (k - (o.seals - 1) / 2) * 70; c.fillStyle = '#a81e1e'; c.beginPath(); c.arc(sx, H - 60, 20, 0, 7); c.fill(); ink(c, 2.2); c.fillStyle = '#d84a3a'; c.beginPath(); c.arc(sx - 4, H - 64, 7, 0, 7); c.fill(); c.strokeStyle = '#a81e1e'; c.lineWidth = 6; c.beginPath(); c.moveTo(sx - 4, H - 42); c.lineTo(sx - 10, H - 18); c.moveTo(sx + 4, H - 42); c.lineTo(sx + 10, H - 18); c.stroke(); }
    if (o.stamp && o.stamp.t != null) { const a = K.seg(o.stamp.t, 0, .25); if (a > 0) { c.save(); c.translate(w * .1, H * .62); c.rotate(-.18); const sc = 1.8 - .8 * E.out(a); c.scale(sc, sc); c.globalAlpha = Math.min(1, a * 2) * .9; const col = o.stamp.col || '#2a8a3a', sw = o.stamp.text.length * 22 + 40; c.strokeStyle = col; c.lineWidth = 5; rr(c, -sw / 2, -30, sw, 60, 8); c.stroke(); txt(c, o.stamp.text, 0, 2, 40, col, 'center', 'Anton'); c.restore(); } }
    c.restore();
    for (const ry2 of [0, h]) { c.fillStyle = '#c8a870'; rr(c, -w / 2 - 16, ry2 - 12, w + 32, 24, 12); c.fill(); ink(c, 3); c.fillStyle = '#6a4a2a'; for (const sd of [-1, 1]) { c.beginPath(); c.arc(sd * (w / 2 + 22), ry2, 9, 0, 7); c.fill(); ink(c, 2); } }
    c.restore(); };
  HB.treaty = (c, x, y, w, t, o = {}) => HB.scroll(c, x, y, w, t, o.text || 'GIBRALTAR\nTO GREAT BRITAIN\nFOR EVER', Object.assign({ title: 'TREATY OF UTRECHT 1713', seals: 3 }, o));
  HB.easel = (c, x, y, s = 1, draw) => { c.save(); c.translate(x, y); c.scale(s * .8, s * .8); c.strokeStyle = INK; c.lineCap = 'round';
    for (const [x0, x1] of [[-70, -40], [70, 40], [0, 0]]) { c.lineWidth = 12; c.strokeStyle = INK; c.beginPath(); c.moveTo(x0, 0); c.lineTo(x1, -400); c.stroke(); c.lineWidth = 7; c.strokeStyle = '#8a5a30'; c.stroke(); }
    c.fillStyle = '#8a5a30'; c.fillRect(-90, -118, 180, 12); c.beginPath(); c.rect(-90, -118, 180, 12); ink(c, 2.4); c.fillStyle = '#f4ecd8'; c.fillRect(-100, -370, 200, 250); c.beginPath(); c.rect(-100, -370, 200, 250); ink(c, 3);
    if (draw) { c.save(); c.beginPath(); c.rect(-96, -366, 192, 242); c.clip(); draw(c, 0, -245, 192, 242); c.restore(); } c.restore(); };
  HB.bed = (c, x, y, s = 1, o = {}) => { const col = o.col || '#8a1e2a'; c.save(); c.translate(x, y); c.scale(s * .8, s * .8);
    for (const px of [-250, 250]) { c.fillStyle = '#5a3018'; c.fillRect(px - 8, -520, 16, 520); c.beginPath(); c.rect(px - 8, -520, 16, 520); ink(c, 2.6); c.fillStyle = GOLD; c.beginPath(); c.arc(px, -528, 10, 0, 7); c.fill(); ink(c, 2); }
    c.fillStyle = col; c.beginPath(); c.moveTo(-270, -520); c.lineTo(270, -520); c.lineTo(270, -470); for (let k = 0; k <= 9; k++) c.quadraticCurveTo(270 - (k + .5) * 60, -430, 270 - (k + 1) * 60, -470); c.closePath(); c.fill(); ink(c, 3); c.fillStyle = GOLD; c.fillRect(-270, -500, 540, 6);
    for (const sd of [-1, 1]) { c.fillStyle = sh(col, -.15); c.beginPath(); c.moveTo(sd * 244, -470); c.quadraticCurveTo(sd * 200, -260, sd * 232, -60); c.lineTo(sd * 256, -60); c.lineTo(sd * 256, -470); c.closePath(); c.fill(); ink(c, 2.6); }
    c.fillStyle = '#5a3018'; rr(c, -250, -110, 500, 60, 6); c.fill(); ink(c, 3); c.fillStyle = '#f4f0e6'; rr(c, -240, -134, 480, 34, 12); c.fill(); ink(c, 2.6); c.fillStyle = col; rr(c, -150, -140, 390, 46, 14); c.fill(); ink(c, 2.6); c.fillStyle = GOLD; c.fillRect(-150, -104, 390, 5);
    c.fillStyle = '#fbf8f0'; c.beginPath(); c.ellipse(-205, -142, 40, 18, 0, 0, 7); c.fill(); ink(c, 2.4); c.fillStyle = '#5a3018'; c.fillRect(-250, -54, 22, 54); c.fillRect(228, -54, 22, 54); c.restore(); };
  HB.chair = (c, x, y, s = 1, facing = 1, col = '#8a1e2a') => { const sy = y - 47.6 * s; c.save(); c.translate(x, 0); c.scale(facing, 1); const u = s * .8;
    c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(0, y, 90 * u, 14 * u, 0, 0, 7); c.fill();
    c.fillStyle = '#5a2e14'; c.fillRect(-58 * u, sy - 270 * u, 22 * u, y - sy + 270 * u); c.beginPath(); c.rect(-58 * u, sy - 270 * u, 22 * u, y - sy + 270 * u); ink(c, 3);
    c.fillStyle = col; rr(c, -54 * u, sy - 250 * u, 30 * u, 230 * u, 8 * u); c.fill(); ink(c, 2.6); c.fillStyle = GOLD; for (const k of [0, 1, 2]) { c.beginPath(); c.arc(-39 * u, sy - (210 - k * 70) * u, 4 * u, 0, 7); c.fill(); }
    c.fillStyle = GOLD; c.beginPath(); c.arc(-47 * u, sy - 282 * u, 14 * u, 0, 7); c.fill(); ink(c, 2.4);
    c.fillStyle = '#5a2e14'; for (const lx of [-50, 52]) { c.fillRect((lx - 8) * u, sy, 16 * u, y - sy); c.beginPath(); c.rect((lx - 8) * u, sy, 16 * u, y - sy); ink(c, 2.6); }
    c.fillStyle = col; rr(c, -62 * u, sy - 6 * u, 128 * u, 22 * u, 8 * u); c.fill(); ink(c, 3); c.fillStyle = GOLD; c.fillRect(-62 * u, sy + 10 * u, 128 * u, 4 * u);
    c.restore(); };
  HB.tag = (c, x, y, text, t = 1, kind = 'gold') => { const a = E.back(Math.min(1, Math.max(0, t))); if (a <= 0) return; const [bg, fg] = { gold: [GOLD, INK], red: ['#c8262e', '#fff'], dark: ['#1e1418', GOLD_L], paper: ['#f4ead2', '#8a2a1a'] }[kind] || [GOLD, INK];
    c.save(); c.translate(x, y); c.scale(a, a); c.font = '40px Anton'; const w = c.measureText(text).width + 40, h = 60; c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -w / 2 + 6, -h / 2 + 6, w, h, 30); c.fill(); c.fillStyle = bg; rr(c, -w / 2, -h / 2, w, h, 30); c.fill(); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); txt(c, text, 0, 2, 40, fg); c.restore(); };
})(window);
