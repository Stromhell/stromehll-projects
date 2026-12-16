// HB kit test: cast lineup + props.
for (const n of ['palace_hall', 'mansion', 'sea', 'royal_court']) K.load(n, PL + n + '.jpg');
const at0 = 0;
const row = (list, FL, s, x0, dx) => list.map((L, i) => ({ x: x0 + i * dx, y: FL, s, ...L, pose: 'stand', facing: i % 2 ? -1 : 1, mood: 'neutral', talk: i % 3 === 0 ? [0, 9] : null }));
const NAME = (c, txts, x0, dx, y) => txts.forEach((s, i) => TW.txt(c, s, x0 + i * dx, y, 22, '#fff', 'center', 'Oswald'));
const R1 = [['CHARLES II', HB.CHARLES()], ['PHILIP IV', HB.PHILIP4()], ['MARIANA', HB.MARIANA()], ['MARIANA W', HB.MARIANA('widow')], ['PHILIP II', HB.PHILIP2()], ['ANNA', HB.ANNA()], ['CHARLES V', HB.CHARLES5()], ['PHILIP H', HB.PHILIP_H()], ['JOANNA', HB.JOANNA()], ['M LOUISE', HB.MARIE_LOUISE()], ['M ANNA', HB.MARIA_ANNA()], ['PRIEST', HB.PRIEST(0)], ['FRIAR', HB.PRIEST(2)], ['POPE', HB.POPE()]];
const R2 = [['ENV FR', HB.ENVOY('fr')], ['ENV AT', HB.ENVOY('at')], ['ENV EN', HB.ENVOY('en')], ['ENV NL', HB.ENVOY('nl')], ['LOUIS XIV', HB.LOUIS14()], ['PHILIP V', HB.PHILIP5()], ['MARLBORO', HB.MARLBOROUGH()], ['REDCOAT', HB.REDCOAT(0)], ['VICTORIA', HB.VICTORIA()], ['ALBERT', HB.ALBERT()], ['SURGEON', HB.SURGEON(1)], ['SCIENTIST', HB.SCIENTIST(0)], ['PAINTER', HB.PAINTER()], ['DOCTOR', HB.DOCTOR()], ['SERVANT', HB.SERVANT(0)], ['NURSE', HB.NURSE()], ['DIPLOMAT', HB.DIPLOMAT(1)]];
const lineup = (R, s, dx) => ({ plate: 'palace_hall', cam: { z: [1, 1.01], x: [1280, 1281], y: [720, 721] },
  init: S => { const x0 = 1280 - (R.length - 1) * dx / 2; S.D.figs = row(R.map(r => r[1]), 1330, s, x0, dx); S.D.front = [(c) => NAME(c, R.map(r => r[0]), x0, dx, 1380)]; } });
window.SHOTS = [
  lineup(R1, 1.0, 180),
  lineup(R2, .95, 150),
  { plate: 'royal_court', cam: { z: [1.6, 1.61], x: [1280, 1281], y: [900, 901] },
    init: S => { const A = ['toddler', 'boy', 'teen', 'adult', 'old']; S.D.figs = A.map((a, i) => ({ x: 860 + i * 220, y: 1250, s: 1.3, ...HB.CHARLES(a), pose: i === 4 ? 'stand' : 'stand', facing: 1, mood: i === 4 ? 'worried' : 'neutral', talk: i === 3 ? [0, 9] : null })); } },
  { plate: 'mansion', cam: { z: [1, 1.01], x: [1280, 1281], y: [720, 721] },
    init: S => { const FL = 1300; S.D.figs = [{ x: 700, y: FL, s: 1.1, ...HB.CHARLES('old'), pose: 'sit', facing: 1, mood: 'worried' }, { x: 1000, y: FL, s: 1.1, ...HB.DOCTOR(), pose: 'point', facing: -1 }];
      S.D.live = [(c, lt) => { HB.chair(c, 700, FL, 1.1, 1); HB.bed(c, 2100, FL, 1.1); HB.easel(c, 1500, FL, 1.1, (cc, x, y, w, h) => { cc.fillStyle = '#5a3a2a'; cc.fillRect(x - w / 2, y - h / 2, w, h); }); }];
      S.D.front = [(c, lt) => { HB.candle(c, 1200, FL, 1.1, Math.max(0, 1 - lt / 2), 'HEIR?', lt); HB.cradle(c, 1300, FL, 1.1, .6, lt); HB.crown(c, 1700, FL - 10, 1.1, 0); HB.ring(c, 1800, FL - 60, 1.1); }];
      S.D.over = [(c, lt) => HB.meterCorner(c, lt, HB.ease(lt, 0, 0, .254, 2.5), { kings: [{ name: 'PHILIP II', v: .123 }, { name: 'PHILIP IV', v: .254 * .8 }] }), (c, lt) => HB.tag(c, 300, 120, '1661', 1, 'paper'), (c, lt) => HB.tag(c, 300, 200, 'BEWITCHED?', 1, 'red')]; } },
  { draw: (c, lt) => { c.fillStyle = '#20141a'; c.fillRect(0, 0, 1920, 1080); },
    init: S => { const N = [{ id: 'p', x: 500, y: 200, label: 'PHILIP IV', t: 0 }, { id: 'm', x: 900, y: 200, label: 'MARIANA', sub: 'his niece', t: .2 }, { id: 'c', x: 700, y: 420, label: 'CHARLES II', sub: '1661-1700', t: .6, hl: true }];
      S.D.over = [(c, lt) => HB.tree(c, lt, N, [{ a: 'p', b: 'c', t: .3 }, { a: 'm', b: 'c', t: .5, red: true }]), (c, lt) => HB.portrait(c, 1500, 330, 300, 380, { look: HB.CHARLES().look, label: 'CHARLES II', alive: 1, t: lt, glow: .5 }),
        (c, lt) => HB.scroll(c, 520, 800, 380, Math.min(1, lt / 1.5), 'I leave all my\nkingdoms to...', { h: 380, stamp: { text: 'APPROVED', t: lt - 1.8 } }), (c, lt) => HB.treaty(c, 1150, 820, 380, 1, { h: 400 }), (c, lt) => HB.meter(c, 1600, 950, .7, .0625, { lt })]; } },
  { plate: 'sea', cam: { z: [1, 1.01], x: [1280, 1281], y: [720, 721] },
    init: S => { S.D.live = [(c, lt) => { HB.rock(c, 1300, 1000, 1, { era: 1704, flag: K.seg(lt, .5, 3), white: 1, t: lt }); }];
      S.D.front = [(c, lt) => { HB.ship(c, 600, 1200, .7, lt, { fire: 1, flag: 'en' }); HB.galleon(c, 2000, 1250, .6, lt, { facing: -1 }); HB.boat(c, 1300, 1300, .8, lt); HB.flag(c, 1700, 1300, 1, 'es', lt); }]; } },
  { plate: 'sea', cam: { z: [1, 1.01], x: [1280, 1281], y: [720, 721] },
    init: S => { S.D.live = [(c, lt) => HB.rock(c, 1300, 1050, 1.3, { era: 'today', flag: 1, t: lt })]; S.D.figs = [{ x: 400, y: 1350, s: 1.2, ...HB.VICTORIA(), pose: 'wave' }, { x: 600, y: 1350, s: 1.2, ...HB.MARLBOROUGH(), pose: 'point' }]; } },
  { plate: 'palace_hall', cam: { z: [1, 1.01], x: [1280, 1281], y: [720, 721] },
    init: S => { S.D.over = [(c, lt) => HB.meter(c, 1700, 200, .7, .254, { big: 1, lt, kings: [{ name: 'CHARLES V', v: .037 }, { name: 'PHILIP II', v: .123 }, { name: 'PHILIP III', v: .218 }, { name: 'CHARLES II', v: .254 }] })]; } },
];
