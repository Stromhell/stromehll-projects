// ACT 1 THE ROOM WITH TOO MANY MIRRORS + GAG 2 HORROR RULES + GAG 3 BATHROOM MIRROR
const U = 'dvs_undercroft', OF = 'ds_office', MW = 'dvs_mirrorworld', SH = 'dvs_sanctum_hall', BA = 'dvs_bathroom';
const P2 = GP('GAG 2'), D2 = () => DUR(P2), G2 = i => GS('GAG 2', i), P3 = GP('GAG 3'), D3 = () => DUR(P3), G3 = i => GS('GAG 3', i);
const MIR = (x, extra = {}) => Object.assign({ k: 'mirror', x, y: 1330, s: 1.0 }, extra), GR = ['#1a1030', .28, 'multiply'];
window.ACT = { timing: window.TIMING, shots: [
 { p: 0, plate: U, grade: GR, title: ['PART 1', 'THE ROOM WITH TOO MANY MIRRORS'], cam: { frame: 'full', on: 0, push: [1, 1.05] }, chars: [{ c: 'librarian', x: [500, 1250], y: 1320, s: 1.4, view: 'threequarter', dir: 1, expr: 'deadpan', lin: 1 }],
   props: [MIR(1650), MIR(2050), { k: 'candles', x: 2350, y: 1240, s: .9 }],
   cards: [{ c: 'librarian', name: 'THE LIBRARIAN', sub: 'WONG · SORCERER SUPREME · KEEPS RECORDS', w: 'Librarian', dur: 3 }] },
 { p: 1, plate: U, grade: ['#3a2a10', .25, 'multiply'], cam: { frame: 'two', on: 0, on2: 2, push: [1, 1.05] }, chars: [
   { c: 'peter', x: 900, y: 1320, s: 1.3, view: 'threequarter', dir: 1, expr: 'happy', acts: [{ a: 'point', w: 'villains' }] },
   { c: 'kid', x: 1250, y: 1320, s: 1.25, view: 'front', expr: 'smile' }, { c: 'down', x: 1600, y: 1320, s: 1.3, view: 'threequarter', dir: -1, expr: 'excited', acts: [{ a: 'shrug', w: 'haunted' }] }],
   pops: [{ t: 'HAUNTED AIRBNB', w: 'haunted', dur: 2 }] },
 { p: 2, plate: U, grade: GR, cam: { frame: 'med', on: 0, push: [1, 1.08] }, chars: [{ c: 'librarian', x: 1280, y: 1320, s: 1.45, view: 'front', expr: 'nervous', acts: [{ a: 'raiseHold', w: 'hands' }] }],
   props: [{ k: 'magicShield', x: 1060, y: 820, s: .55, col: '255,150,40', tw: 'shields', layer: 'front' }, { k: 'magicShield', x: 1500, y: 820, s: .55, col: '255,150,40', tw: 'shields', spin: -1.4, layer: 'front' }] },
 { p: 2, f: .6, plate: U, grade: ['#100820', .45, 'multiply'], cam: { frame: 'full', on: 0, push: [1, 1.04] }, chars: [{ c: 'librarian', x: [900, 1150], y: 1320, s: 1.4, view: 'side', dir: 1, expr: 'nervous', lin: 1 }], props: [MIR(1700), MIR(2100)] },
 // GAG 2 HORROR RULES
 { p: P2, plate: U, grade: GR, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.04] }, chars: [
   { c: 'dum', x: 1000, y: 1320, s: 1.35, view: 'front', expr: 'deadpan', acts: [{ a: 'holdUp1', at: .1 }] }, { c: 'down', x: 1560, y: 1320, s: 1.35, view: 'front', expr: 'nervous', acts: [{ a: 'holdUp1', at: .9 }] }],
   props: [{ k: 'sign', on: 0, side: 'R', s: .55, w: 760, h: 170, sz: 50, text: 'RULE 1: NO BASEMENTS', t0: .3 }, { k: 'sign', on: 1, side: 'R', s: .55, w: 760, h: 170, sz: 50, text: "RULE 2: NO 'HELLO?'", t0: 1.1 }] },
 { p: P2, f: (G2(0) - .1) / D2(), plate: U, grade: ['#100820', .4, 'multiply'], cam: { frame: 'mcu', on: 0, push: [1, 1.1] }, chars: [{ c: 'librarian', x: 1280, y: 1320, s: 1.45, view: 'front', expr: 'nervous', talk: TK('GAG 2', [0], G2(0) - .1) }] },
 { p: P2, f: (G2(1) - .5) / D2(), plate: U, grade: GR, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.06] }, chars: [
   { c: 'dum', x: 1000, y: 1320, s: 1.35, view: 'front', expr: 'deadpan' }, { c: 'down', x: 1560, y: 1320, s: 1.35, view: 'threequarter', dir: -1, expr: 'sad', talk: TK('GAG 2', [1], G2(1) - .5), acts: [{ a: 'facepalm', at: .9 }] }] },
 // freeze + mirrors
 { p: 4, plate: OF, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.05] }, chars: [{ c: 'stormiDet', x: 1450, y: 1300, s: 1.35, view: 'threequarter', dir: -1, expr: 'smug', acts: [{ a: 'point', w: 'freeze' }] }, { c: 'dum', x: 950, y: 1300, s: 1.3, view: 'threequarter', dir: 1, expr: 'deadpan' }],
   props: [{ k: 'remote', on: 0, side: 'R', s: .5, lit: 1 }, { k: 'tv', x: 2080, y: 780, s: .7 }] },
 { p: 4, f: .45, plate: U, still: 1, grade: GR, cam: { z: [1.15, 1.3], x: 1500, y: 820 }, props: [MIR(900), MIR(1300), MIR(1700), MIR(2100), MIR(1100, { s: .7, y: 1180 }), MIR(1900, { s: .7, y: 1180 })], pops: [{ t: 'NEW: MIRRORS EVERYWHERE', w: 'None', dur: 2.2 }] },
 { p: 5, plate: U, grade: GR, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.06] }, chars: [{ c: 'dum', x: 1050, y: 1320, s: 1.35, view: 'side', dir: 1, expr: 'deadpan', acts: [{ a: 'holdUp1', w: 'filled' }] }, { c: 'down', x: 1650, y: 1320, s: 1.3, view: 'threequarter', dir: -1, expr: 'shock' }],
   props: [MIR(1350), { k: 'magGlass', on: 0, side: 'R', s: .7 }] },
 { p: 6, plate: U, grade: ['#1a1030', .35, 'multiply'], cam: { z: [1.5, 1.9], x: 1280, y: 860 }, props: [MIR(1280, { s: 1.25, ripple: 1, see: 1, layer: 'front' }), { k: 'glowHands', x: 1280, y: 820, s: .9, col: '170,100,255', tw: 'hand' }],
   chars: [{ c: 'strangeP', x: 1280, y: 1330, s: 1.15, view: 'front', expr: 'nervous', ghost: [.0, .7], t0: 2.4 }] },
 { p: 6, f: .72, plate: U, grade: ['#1a1030', .3, 'multiply'], cam: { frame: 'mcu', on: 0, push: [1, 1.12] }, chars: [{ c: 'strangeP', x: 1280, y: 1330, s: 1.45, view: 'front', expr: 'nervous', ghost: .7 }], props: [MIR(1280, { s: 1.6, ripple: .6, see: 1, layer: 'front', tint: 'rgba(140,90,220,.15)' })],
   cards: [{ c: 'strangeP', name: 'THE WIZARD', sub: 'DOCTOR STRANGE · SORCERER · MISSING', w: 'Wizard', dur: 3 }] },
 { p: 7, plate: SH, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.05] }, chars: [{ c: 'teacher', x: 1500, y: 1320, s: 1.35, view: 'threequarter', dir: -1, expr: 'smug', acts: [{ a: 'raise', w: 'Mirror' }] }, { c: 'strange', x: 1000, y: 1320, s: 1.35, view: 'threequarter', dir: 1, expr: 'shock' }],
   grade: ['#c8a878', .25, 'soft-light'], props: [{ k: 'sparkle', x: 1500, y: 780, s: 1, col: '255,170,60' }], pops: [{ t: 'FLASHBACK', x: 420, y: 260, at: .2, dur: 1.8 }] },
 { p: 7, f: .5, plate: MW, cam: { frame: 'full', on: 0, push: [1, 1.05] }, chars: [{ c: 'strange', x: [800, 1500], y: 1320, s: 1.35, view: 'threequarter', dir: 1, expr: 'smug', lin: 1 }], props: [{ k: 'shards', x: 1280, y: 600, s: 1.2 }], pops: [{ t: 'SEE EVERYTHING. NOBODY SEES YOU.', w: 'nobody', dur: 2.6 }] },
 { p: 8, plate: MW, cam: { frame: 'med', on: 0, push: [1, 1.08] }, chars: [{ c: 'strangeP', x: 1400, y: 1320, s: 1.4, view: 'threequarter', dir: -1, expr: 'nervous', acts: [{ a: 'duck', w: 'hiding' }] }],
   props: [{ k: 'mirror', x: 1400, y: 1330, s: 1.05, see: 1, tint: 'rgba(140,90,220,.25)', layer: 'front' }], pops: [{ t: 'VERY EXPENSIVE GHOST', w: 'ghost', dur: 2 }] },
 // GAG 3 BATHROOM MIRROR
 { p: P3, plate: BA, cam: { frame: 'med', on: 0, push: [1, 1.04] }, chars: [{ c: 'peter', x: 1150, y: 1500, s: 1.4, view: 'side', dir: 1, expr: 'neutral', acts: [{ a: 'sip', at: .1 }] }],
   props: [{ k: 'mirror', x: 1500, y: 1430, s: .75 }] },
 { p: P3, f: (G3(0) - .4) / D3(), plate: BA, cam: { z: [1.6, 1.75], x: 1500, y: 980 }, chars: [{ c: 'strangeP', x: 1500, y: 1430, s: .95, view: 'front', expr: 'smile', talk: TK('GAG 3', [0], G3(0) - .4), ghost: .8 }], props: [{ k: 'mirror', x: 1500, y: 1430, s: .75, see: 1, layer: 'front', tint: 'rgba(140,90,220,.15)' }] },
 { p: P3, f: (G3(0) + .9) / D3(), plate: BA, cam: { frame: 'med', on: 0, push: [1, 1.06] }, chars: [{ c: 'peter', x: 1150, y: 1500, s: 1.4, view: 'side', dir: 1, expr: 'shock', acts: [{ a: 'freeze', at: .1 }, { a: 'grab', at: 1.3 }] }], props: [{ k: 'mirror', x: [1500, 1520], y: 1430, s: [.75, .75], rot: [0, 160], mv: [1.3, 1.9] }] },
 // music switch
 { p: 10, plate: OF, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.05] }, chars: [{ c: 'stormiDet', x: 1450, y: 1300, s: 1.35, view: 'threequarter', dir: -1, expr: 'smug', talk: true, acts: [{ a: 'point', w: 'Boom' }] }, { c: 'down', x: 950, y: 1300, s: 1.3, view: 'threequarter', dir: 1, expr: 'excited', acts: [{ a: 'dance', w: 'Boom' }] }],
   props: [{ k: 'tv', x: 2080, y: 780, s: .7 }], pops: [{ t: 'FUN MOVIE MUSIC', w: 'soundtrack', dur: 2 }, { t: 'WRONG MOVIE NOW', w: 'Wrong', dur: 2.2 }] },
] };
