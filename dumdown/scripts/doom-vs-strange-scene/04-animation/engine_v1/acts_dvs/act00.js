// ACT 0 COLD OPEN + GAG 1 DOCTOR COUNT
const U = 'dvs_undercroft', OF = 'ds_office', P1 = GP('GAG 1'), D1 = () => DUR(P1), G1 = i => GS('GAG 1', i);
const MIR = (x, extra = {}) => Object.assign({ k: 'mirror', x, y: 1330, s: 1.0 }, extra);
window.ACT = { timing: window.TIMING, shots: [
 { p: 0, plate: U, fadeIn: .8, grade: ['#1a1030', .35, 'multiply'], cam: { z: [1.05, 1.22], x: 1280, y: 760 }, props: [MIR(700), MIR(1100), MIR(1500, { ripple: .8, see: 1, layer: 'front', tint: 'rgba(140,90,220,.18)' }), MIR(1900), { k: 'candles', x: 380, y: 1240, s: .9 }, { k: 'candles', x: 2200, y: 1240, s: .9 }],
   chars: [{ c: 'strangeP', x: 1500, y: 1330, s: .95, view: 'front', expr: 'smug', ghost: [.25, .6] }] },
 { p: 1, plate: U, grade: ['#1a1030', .3, 'multiply'], cam: { frame: 'full', on: 0, push: [1, 1.06] }, chars: [{ c: 'librarian', x: [600, 1300], y: 1320, s: 1.4, view: 'threequarter', dir: 1, expr: 'nervous', lin: 1 }],
   props: [MIR(1700), MIR(2100), { k: 'magicShield', on: 0, side: 'R', s: .45, col: '255,150,40', layer: 'front', dx: 20, dy: -40 }] },
 { p: 2, plate: U, grade: ['#0a3a14', .35, 'multiply'], cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.08], shake: 2 }, chars: [
   { c: 'librarian', x: 1050, y: 1320, s: 1.4, view: 'threequarter', dir: 1, expr: 'shock', acts: [{ a: 'block', w: 'brand' }] },
   { c: 'strangeP', x: 1520, y: 1320, s: 1.42, view: 'threequarter', dir: -1, expr: 'nervous', acts: [{ a: 'block', w: 'brand' }] }],
   props: [{ k: 'rune', x: 1280, y: 820, s: .9, layer: 'back' }, { k: 'glowRing', x: 1280, y: 820, s: 1.4, col: '120,255,140' }], pops: [{ t: 'NEW DOOMSDAY SCENE', w: 'Doomsday', dur: 2.2 }] },
 { p: 2, f: .62, plate: U, grade: ['#0a3a14', .3, 'multiply'], cam: { frame: 'mcu', on: 0, push: [1, 1.1] }, chars: [{ c: 'strangeP', x: 1280, y: 1320, s: 1.45, view: 'front', expr: 'shock', acts: [{ a: 'wince', w: 'entire' }] }], props: [{ k: 'glowRing', x: 1280, y: 760, s: 1.5, col: '120,255,140' }] },
 { p: 3, plate: OF, cam: { frame: 'med', on: 0, push: [1, 1.06] }, chars: [{ c: 'stormiDet', x: 1280, y: 1300, s: 1.4, view: 'front', expr: 'smug', talk: true, acts: [{ a: 'raise', w: 'slow' }] }],
   props: [{ k: 'remote', on: 0, side: 'R', s: .55, lit: 1 }, { k: 'stringWall', x: 1980, y: 820, s: .62 }] },
 // GAG 1 THE DOCTOR COUNT
 { p: P1, plate: OF, cam: { frame: 'med', on: 0, push: [1, 1.04] }, chars: [{ c: 'stormiDet', x: 1180, y: 1300, s: 1.4, view: 'front', expr: 'smug', talk: TK('GAG 1', [0]) }],
   pops: [{ t: 'DOCTOR COUNT: 1', x: 1600, y: 230, at: G1(1) - 1.1, dur: 1.2 }] },
 { p: P1, f: (G1(1) - .2) / D1(), plate: OF, cam: { frame: 'mcu', on: 0, push: [1, 1.08] }, chars: [{ c: 'stormiDet', x: 1180, y: 1300, s: 1.4, view: 'threequarter', dir: 1, expr: 'nervous', talk: TK('GAG 1', [1], G1(1) - .2), acts: [{ a: 'shrug', at: .3 }] }],
   pops: [{ t: 'DOCTOR COUNT: 2', x: 1600, y: 230, at: .2, dur: 2.6 }] },
] };
