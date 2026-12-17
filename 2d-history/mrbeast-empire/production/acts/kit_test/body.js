// BE kit test: cast lineups (2 plates), courtroom, props, tower + map, badge modes.
for (const n of ['hotel_lobby', 'studio', 'courtroom', 'kitchen_night', 'skyline', 'us_map']) K.load(n, PL + n + '.jpg');
const row = (list, FL, s, x0, dx) => list.map((L, i) => ({ x: x0 + i * dx, y: FL, s, ...L, pose: 'stand', facing: i % 2 ? -1 : 1, mood: 'neutral', talk: i % 3 === 0 ? [0, 9] : null }));
const NAME = (c, txts, x0, dx, y) => txts.forEach((s, i) => TW.txt(c, s, x0 + i * dx, y, 22, '#fff', 'center', 'Oswald'));
const NAMEBG = (c, txts, x0, dx, y) => { c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(x0 - dx / 2, y - 18, txts.length * dx, 36); NAME(c, txts, x0, dx, y); };
const R1 = [['JIMMY', BE.JIMMY()], ['JIMMY court', BE.JIMMY('court')], ['EARL', BE.EARL()], ['LAWYER 0', BE.LAWYER(0)], ['LAWYER 1', BE.LAWYER(1)], ['LAWYER 2', BE.LAWYER(2)], ['LAWYER 3', BE.LAWYER(3)], ['JUDGE', BE.JUDGE()], ['COOK 0', BE.COOK(0)], ['COOK 1', BE.COOK(1)], ['COOK 2', BE.COOK(2)], ['RIDER', BE.RIDER()]];
const R2 = [['FAN 0', BE.FAN(0)], ['FAN 1', BE.FAN(1)], ['FAN 2', BE.FAN(2)], ['FAN 3', BE.FAN(3)], ['GUEST 0', BE.GUEST(0)], ['GUEST 1', BE.GUEST(1)], ['GUEST 2', BE.GUEST(2)], ['GUEST 3', BE.GUEST(3)], ['BAKER', BE.BAKER()], ['WARREN', BE.WARREN()], ['CEO', BE.CEO()], ['LOGAN', BE.LOGAN()], ['KSI', BE.KSI()], ['COFFEE', BE.COFFEE()]];
const lineup = (R, plate, FL, s, dx) => ({ plate, cam: { z: [1, 1.01], x: [1280, 1281], y: [720, 721] },
  init: S => { const x0 = 1280 - (R.length - 1) * dx / 2; S.D.figs = row(R.map(r => r[1]), FL, s, x0, dx); S.D.front = [(c) => NAMEBG(c, R.map(r => r[0]), x0, dx, FL + 40)]; } });
window.SHOTS = [
  lineup(R1, 'hotel_lobby', 1290, 1.0, 200),
  lineup(R2, 'studio', 1330, .92, 172),
  // courtroom: Jimmy (court) seated in the witness box, lawyer pointing, evidence table, name tile, tag, gavel badge
  { plate: 'courtroom', cam: { z: [1.15, 1.2], x: [1280, 1300], y: [860, 870] },
    init: S => { const FL = 1330;
      S.D.figs = [{ x: 1500, y: FL - 40, s: 1, ...BE.JIMMY('court'), pose: 'sit', facing: -1, mood: 'worried', talk: [.5, 3] }, { x: 820, y: FL, s: 1, ...BE.LAWYER(1), pose: 'point', facing: 1 },
        { x: 600, y: FL, s: 1, ...BE.EARL(), pose: 'stand', facing: 1, mood: 'angry' }];
      S.D.live = [(c, lt) => BE.evidence(c, 1080, FL + 20, 1)];
      S.D.front = [(c, lt) => { BE.witnessBox(c, 1500, FL - 40, 1); BE.burger(c, 1050, FL + 20 - 150, 1.6, Math.min(1, lt / 2)); BE.burgerBox(c, 1130, FL + 20 - 150, 1.2, Math.min(1, lt / 1.5), 1); }];
      S.D.over = [(c, lt) => BE.badge(c, lt, { mode: 'gavel' }), (c, lt) => BE.nameTile(c, lt, 'JIMMY DONALDSON (MRBEAST)', .3), (c, lt) => BE.tag(c, 420, 150, TW.pop(lt, .5), 'IN COURT'), (c, lt) => BE.tag(c, 420, 220, TW.pop(lt, .8), "THEIR EXPERTS' ESTIMATE", 'blue')]; } },
  // props: kitchen
  { plate: 'kitchen_night', cam: { z: [1.05, 1.1], x: [1280, 1300], y: [800, 810] },
    init: S => { const FL = 1320;
      S.D.figs = [{ x: 380, y: FL, s: 1, ...BE.COOK(0), pose: 'stand', facing: 1, hold: { near: (c) => BE.burger(c, 0, 34, 1, 0) } }, { x: 2200, y: FL, s: 1, ...BE.RIDER(), pose: 'walk', facing: -1 },
        { x: 1950, y: FL, s: 1, ...BE.JIMMY(), pose: 'point', facing: -1, hold: { near: (c) => BE.hanger(c, 0, 26, 1, 0) } }];
      S.D.front = [(c, lt) => { const y = 1180;
        BE.burger(c, 620, y, 2, 0); BE.burger(c, 760, y, 2, 1); BE.burgerBox(c, 920, y, 1.6, K.seg(lt, .3, 1.5), 1); BE.bag(c, 1080, y, 1.6);
        BE.lunchTray(c, 1260, y, 1.6, K.seg(lt, .3, 2.5)); BE.sack(c, 1450, y, 1.6, K.seg(lt, .5, 2)); BE.hanger(c, 1620, y - 80, 1.4, Math.sin(lt * 3) * .3);
        BE.shirt(c, 700, 900, 1, .45, 'XXS'); BE.shirt(c, 980, 880, 1, 1.9, '3XL', 'shorts'); BE.stars(c, 1400, 860, 1, 5 - Math.min(4, lt * 1.5));
        BE.tag(c, 1400, 780, 1, 'HIS CLAIM', 'amber'); }];
      S.D.over = [(c, lt) => BE.bubble(c, 520, 330, 1, 'BRO THIS\nIS RAW', K.seg(lt, .2, .6), 1), (c, lt) => BE.bubble(c, 1250, 260, 1, 'WHO IS THIS FOR?', K.seg(lt, .4, .8), -1), (c, lt) => BE.badge(c, lt, { mode: 'box', cracks: 1 })]; } },
  // tower + map pins
  { plate: 'skyline', cam: { z: [1, 1.05], x: [1280, 1300], y: [720, 730] },
    init: S => { S.D.front = [(c, lt) => { BE.tower(c, 900, 1440, 1.4, 4 + lt * 2, 0, lt); BE.tower(c, 1700, 1440, 1.1, 12, K.seg(lt, .5, 3.5), lt); }];
      S.D.over = [(c, lt) => BE.badge(c, lt, { mode: 'box', cracks: 4, alpha: .5 })]; } },
  { plate: 'us_map', cam: { z: [1, 1.05], x: [1280, 1300], y: [720, 730] },
    init: S => { const P = []; for (let k = 0; k < 30; k++) P.push([700 + (k * 337) % 1200, 500 + (k * 211) % 500, k * .08]);
      S.D.front = [(c, lt) => P.forEach(([x, y, t0], k) => BE.mapPin(c, x, y, 1, K.seg(lt, t0, t0 + .5), k % 4 === 0 ? '#3a7ad0' : undefined))]; } },
  // badge modes on a plain backdrop
  { draw: (c, lt) => { c.fillStyle = '#26303e'; c.fillRect(0, 0, 1920, 1080); TW.txt(c, 'flipAt 1.0, cracks 1 crackAt 2.0, dotted', 600, 300, 40, '#fff'); },
    init: S => { S.D.over = [(c, lt) => BE.badge(c, lt, { flipAt: 1, cracks: 1, crackAt: 2, dotted: true })]; } },
  { draw: (c, lt) => { c.fillStyle = '#26303e'; c.fillRect(0, 0, 1920, 1080); TW.txt(c, 'cracks 3 crackAt 1.0', 600, 300, 40, '#fff'); },
    init: S => { S.D.over = [(c, lt) => BE.badge(c, lt, { mode: 'box', cracks: 3, crackAt: 1 })]; } },
  { plate: 'studio', cam: { z: [1, 1.05], x: [1280, 1300], y: [720, 730] },
    init: S => { S.D.figs = [{ x: 700, y: 1330, s: 1.1, ...BE.JIMMY(), pose: 'present', facing: 1 }]; S.D.over = [(c, lt) => BE.badge(c, lt, { mode: 'box', cracks: 4, big: K.seg(lt, .5, 2) })]; } },
];
// close-ups for face / print checks
const zoomOn = (R, plate, FL, s, dx, from, to) => { const L = lineup(R, plate, FL, s, dx), x0 = 1280 - (R.length - 1) * dx / 2, cx = x0 + (from + to) / 2 * dx; L.cam = { z: [2.3, 2.31], x: [cx, cx + 1], y: [FL - 230, FL - 229] }; return L; };
window.SHOTS.push(zoomOn(R1, 'hotel_lobby', 1290, 1.0, 200, 0, 5), zoomOn(R1, 'hotel_lobby', 1290, 1.0, 200, 6, 11), zoomOn(R2, 'studio', 1330, .92, 172, 0, 6), zoomOn(R2, 'studio', 1330, .92, 172, 7, 13));
{ const W = Object.assign({}, window.SHOTS[2]); W.cam = { z: [2.2, 2.21], x: [1450, 1451], y: [1150, 1151] }; window.SHOTS.push(W); }
{ const W = Object.assign({}, window.SHOTS[3]); W.cam = { z: [2, 2.01], x: [1100, 1101], y: [1080, 1081] }; window.SHOTS.push(W); }
