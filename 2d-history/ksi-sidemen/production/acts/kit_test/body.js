// KS kit test: cast rows + props
for (const n of ['studio', 'ring']) K.load(n, PL + n + '.jpg');
const lab = (c, s, x, y) => { c.save(); c.font = '18px Oswald'; c.fillStyle = 'rgba(0,0,0,.6)'; const w = c.measureText(s).width + 12; c.fillRect(x - w / 2, y - 12, w, 24); TW.txt(c, s, x, y, 18, '#fff', 'center', 'Oswald'); c.restore(); };
const C1 = [['KSI', KS.KSI()], ['young', KS.KSI('young')], ['box', KS.KSI('box')], ['hoodie', KS.KSI('hoodie')], ['kit', KS.KSI('kit')], ['suit', KS.KSI('suit')], ['LOGAN', KS.LOGAN()], ['LOGANbox', KS.LOGAN('box')], ['WELLER', KS.WELLER()], ['FURY', KS.FURY()]];
const C2 = [['SM0', KS.SIDEMAN(0)], ['SM1', KS.SIDEMAN(1)], ['SM2', KS.SIDEMAN(2)], ['SM3', KS.SIDEMAN(3)], ['SM4', KS.SIDEMAN(4)], ['TOBY', KS.TOBY()], ['SIMONy', KS.SIMON('young')], ['DAD', KS.PARENT(0)], ['MUM', KS.PARENT(1)], ['DEJI', KS.DEJI()], ['EDITOR', KS.EDITOR()], ['FAN0', KS.FAN(0)], ['FAN1', KS.FAN(1)], ['SENATOR', KS.SENATOR()]];
const row = (L, y, s) => L.map(([n, l], i) => ({ x: 90 + i * (1740 / (L.length - 1)), y, s, ...l, facing: 1, mood: 'neutral', _n: n }));
const F1 = row(C1, 500, .62), F2 = row(C2, 1040, .5);
const cast = { plate: 'studio', cam: { z: [1, 1], x: [960, 960], y: [540, 540] }, sub: 'off', figs: [...F1, ...F2], front: [(c) => { [...F1, ...F2].forEach(f => lab(c, f._n, f.x, f.y + 16)); }] };
const REC = [{ who: 'WELLER', res: 'W', t: 0.2 }, { who: 'LOGAN', res: 'D', t: .6 }, { who: 'LOGAN', res: 'W', t: 1 }, { who: 'FURY', res: 'W', t: 1.3 }, { who: 'TEMPERRR', res: 'NC', t: 1.5 }, { who: 'FLOYD', res: 'L', t: 1.7 }];
const props = { plate: 'ring', cam: { z: [1, 1], x: [960, 960], y: [540, 540] }, sub: 'off', figs: [],
  front: [(c, lt) => { KS.stamp(c, 420, 140, .5, 1, 1, 0); KS.stamp(c, 420, 300, .5, 2, 1, Math.min(1, lt / 2));
    KS.claimTag(c, 1000, 80, 1, 'HIS CLAIM', 1); KS.claimTag(c, 1000, 150, 1, 'SIDEMEN: NO RESPONSE', 1); KS.subCounter(c, 1000, 250, .8, 24130000, 'SUBSCRIBERS');
    KS.ringlight(c, 120, 1060, .9, 1); KS.camera(c, 330, 1060, .8, .9); KS.chairRow(c, 900, 1060, .55, 7, 1);
    KS.bottle(c, 1350, 1040, 1, 'blue'); KS.ball(c, 1460, 1000, 40, lt); KS.gloves(c, 640, 600, .8);
    KS.phone(c, 1700, 760, .65, [{ from: 'LOGAN', text: 'work or shoot?', side: 'l', t: .5 }, { from: 'KSI', text: "let's do it. October. Wembley if they let us", side: 'r', t: 1.4 }, { from: 'LOGAN', text: 'deal', side: 'l', t: 2.6 }], lt);
    KS.scarf(c, 1100, 450, .6, 'SIDEMEN FC'); KS.statement(c, 200, 620, .5, Math.min(6, lt * 3), Math.min(1, lt)); }],
  over: [(c, lt) => KS.recordHUD(c, lt, REC, {})] };
const bigS = Object.assign({}, props, { front: [], over: [(c, lt) => KS.recordHUD(c, lt + 3, REC, { big: Math.min(1, lt) })] });
window.SHOTS = [cast, props, bigS];
const z = (base, x, y, zz = 2.4) => Object.assign({}, base, { cam: { z: [zz, zz], x: [x, x], y: [y, y] } });
SHOTS.push(z(cast, 450, 360, 2.2), z(cast, 1450, 360, 2.2), z(cast, 450, 900, 2.2), z(cast, 1450, 900, 2.2));
