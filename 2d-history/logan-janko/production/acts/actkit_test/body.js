// LJ kit test: cast on the podcast plate + every prop
for (const n of ['podcast', 'closet', 'pr_terrace']) K.load(n, PL + n + '.jpg');
const lab = (c, s, x, y) => { c.save(); c.font = '18px Oswald'; c.fillStyle = 'rgba(0,0,0,.6)'; const w = c.measureText(s).width + 12; c.fillRect(x - w / 2, y - 12, w, 24); TW.txt(c, s, x, y, 18, '#fff', 'center', 'Oswald'); c.restore(); };
const C1 = [['LOGAN', LJ.LOGAN()], ['LOGANblue', LJ.LOGAN('blue')], ['LOGANyoung', LJ.LOGAN('young')], ['GEORGE', LJ.GEORGE()], ['GEORGEy', LJ.GEORGE('young')], ['MIKE', LJ.MIKE()], ['BOBBY', LJ.BOBBY()], ['MARK', LJ.MARK()], ['JAKE', LJ.JAKE()]];
const C2 = [['COFFEE', LJ.COFFEE()], ['JUDGE', LJ.JUDGE()], ['GUEST', LJ.GUEST()], ['KSI', LJ.KSI()], ['BUYER0', LJ.BUYER(0)], ['BUYER1', LJ.BUYER(1)], ['PASSER0', LJ.PASSER(0)], ['PASSER1', LJ.PASSER(1)]];
const row = (L, x0, x1, y, s) => L.map(([n, l], i) => ({ x: x0 + i * ((x1 - x0) / (L.length - 1)), y, s, ...l, facing: 1, mood: 'neutral', _n: n }));
const F1 = row(C1, 120, 1800, 560, .55), F2 = row(C2, 160, 1760, 1020, .55);
const cast = { plate: 'podcast', cam: { z: [1, 1], x: [1280, 1280], y: [720, 720] }, sub: 'off', figs: [...F1, ...F2], front: [(c) => { [...F1, ...F2].forEach(f => { lab(c, f._n, f.x, f.y + 16); LJ.cross(c, f.x, f.y - 300 * f.s, f.s); }); }] };
const BL = [{ text: 'GEORGE: $5,000/MONTH', t: 0 }, { text: 'FAITH: "SILLY"', t: 0 }, { text: 'WALK-OFF: PUNCHLINE', t: .4 }, { text: 'MARK: $1,000 + A CLOSET', t: .9 }, { text: 'SPONSOR: DENIED', t: 1.4, red: true }, { text: 'BUYERS: NOTHING', t: 1.9 }, { text: 'LOGAN: $100M -> CHARGED TO PARTNERS', t: 2.3, red: true }];
const props = { plate: 'closet', cam: { z: [1, 1], x: [1280, 1280], y: [720, 720] }, sub: 'off',
  figs: [{ x: 1350, y: 1000, s: .6, ...LJ.GEORGE(), facing: -1, mood: 'neutral' }],
  front: [(c, lt) => { LJ.mattress(c, 760, 1000, .6); LJ.stick(c, 1600, 1000, .6, 1); LJ.egg(c, 1100, 1000, .6, Math.min(1, lt / 2), 'animal'); LJ.egg(c, 1250, 1060, .5, Math.min(1, lt / 2), 'empty');
    LJ.gavel(c, 300, 1000, .8, Math.min(1, lt)); LJ.bible(c, 480, 1000, .8); LJ.can(c, 1420, 760, 1, 'PRIME'); LJ.can(c, 1470, 760, 1, 'CELSIUS');
    LJ.claim(c, 300, 60, .8, 'GEORGE', 1); LJ.claim(c, 300, 120, .8, 'MARK', 1); LJ.claim(c, 300, 180, .8, 'LOGAN', 1); LJ.claim(c, 300, 240, .8, 'COURT RULING', 1);
    LJ.invoice(c, 750, 300, .5, [{ l: 'GRETZKY STICK', r: '$336,000', t: .3 }, { l: 'RECEIPTS VIDEO', r: '$317,000', t: .8 }, { l: 'GEORGE / MONTH', r: '$5,000', t: 1.3, red: true }], lt, { stamp: { text: 'QUIT', t: 1.8 } });
    LJ.form(c, 1150, 300, .45, Math.min(1, lt), .55); LJ.stamp(c, 300, 450, .6, 'FIRED', '#c8262e', Math.min(1, lt));
    LJ.chat(c, 1250, 640, .45, [{ from: 'LOGAN', text: 'we did it', side: 'l', t: .3 }, { from: 'LOGAN', img: 'graph', text: '$60-70M · ONE MONTH', side: 'l', t: 1 }, { text: 'congrats bro', side: 'r', t: 1.8 }], lt); }],
  over: [(c, lt) => LJ.bill(c, lt, BL, {})] };
const screen = { plate: 'pr_terrace', cam: { z: [1, 1], x: [1280, 1280], y: [720, 720] }, sub: 'off', figs: [], front: [(c, lt) => LJ.eggScreen(c, 200, 120, 900, 500, lt)],
  over: [(c, lt) => LJ.bill(c, lt + 3, BL.concat([{ text: 'LOGAN: CHANGED HIS MIND ... FREE', t: 3.6 }]), { big: Math.min(1, lt / .8), tear: 4.6, total: { text: 'PAID BY: EVERYONE ELSE', t: 5.2 } })] };
const meas = { plate: 'podcast', cam: { z: [1, 1], x: [1280, 720], y: [720, 720] }, sub: 'off', figs: [{ x: 1000, y: 1200, s: 1, ...LJ.GEORGE(), facing: 1, mood: 'neutral' }, { x: 1500, y: 1200, s: 1, ...LJ.LOGAN(), facing: -1, mood: 'neutral' }],
  live: [(c) => { for (let k = 0; k <= 12; k++) { c.fillStyle = k % 2 ? '#ff0' : '#f0f'; c.fillRect(1200, 1200 - k * 50, 60, 4); TW.txt(c, String(k * 50), 1270, 1200 - k * 50, 22, '#fff'); } LJ.mattress(c, 600, 1200, 1); LJ.stick(c, 1800, 1200, 1, 1); LJ.egg(c, 2100, 1200, 1, 0); LJ.can(c, 1560, 1000, 1, 'PRIME'); }] };
window.SHOTS = [cast, props, screen, meas, props];
