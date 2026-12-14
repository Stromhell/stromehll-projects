// ACT 2 THE THREE MASKED WITCHES + GAGS 4-7
const M = 'dvs_maproom', MW = 'dvs_mirrorworld', VH = 'void_hall', SH = 'dvs_sanctum_hall', LV = 'sd_living', GRN = ['#0a2a14', .3, 'multiply'];
const P4 = GP('GAG 4'), G4 = i => GS('GAG 4', i), P5 = GP('GAG 5'), D5 = () => DUR(P5), G5 = i => GS('GAG 5', i), P6 = GP('GAG 6'), D6 = () => DUR(P6), G6 = i => GS('GAG 6', i), P7 = GP('GAG 7'), G7 = i => GS('GAG 7', i);
const WITCHES = (x0, gap, extra = {}) => ['witchO', 'witchP', 'witchG'].map((c, i) => Object.assign({ c, x: x0 + i * gap, y: 1320, s: 1.1, view: 'front', expr: 'deadpan' }, extra));
window.ACT = { timing: window.TIMING, shots: [
 { p: 0, plate: M, grade: GRN, title: ['PART 2', 'THE THREE MASKED WITCHES'], cam: { frame: 'full', on: 0, push: [1, 1.05] }, chars: [{ c: 'doom', x: 1050, y: 1320, s: 1.35, view: 'front', expr: 'smug' }].concat(WITCHES(560, 0, { s: 1.0 }).map((w, i) => Object.assign(w, { x: [560, 1560, 1960][i] }))),
   pops: [{ t: 'HOODS. MASKS.', w: 'Hoods', dur: 1.8 }, { t: 'ZERO PERSONALITY', w: 'Zero', dur: 1.8 }] },
 // GAG 4 BACKUP DANCERS
 { p: P4, plate: M, grade: GRN, cam: { z: [1.15, 1.2], x: 1280, y: 820 }, chars: [{ c: 'doom', x: 1280, y: 1330, s: 1.15, view: 'front', expr: 'deadpan', talk: TK('GAG 4', [0]), acts: [{ a: 'facepalm', at: G4(0) - .2 }] }]
   .concat(WITCHES(720, 280, { s: .95, y: 1300, acts: [{ a: 'dance', at: .1 }] }).map((w, i) => Object.assign(w, { x: [600, 1000, 1960][i] }))) },
 { p: 2, plate: M, grade: ['#0a3a14', .35, 'multiply'], cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.06] }, chars: [
   { c: 'doom', x: 950, y: 1320, s: 1.35, view: 'threequarter', dir: 1, expr: 'smug', acts: [{ a: 'raiseHold', w: 'life' }] },
   { c: 'wanda', x: 1620, y: [1560, 1320], s: 1.3, view: 'front', expr: 'shock', tw: 'Witch', acts: [{ a: 'powerUp', w: 'back' }] }],
   props: [{ k: 'glowRing', x: 1620, y: 900, s: 1.5, col: '120,255,140', tw: 'life' }], pops: [{ t: 'ALMOST CONFIRMED', w: 'almost', dur: 1.8 }, { t: 'VISIONQUEST POST-CREDIT SCENE', w: 'VisionQuest', dur: 2.4 }] },
 // GAG 5 FINE PRINT
 { p: P5, plate: M, grade: GRN, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.04] }, chars: [
   { c: 'wanda', x: 960, y: 1320, s: 1.35, view: 'threequarter', dir: 1, expr: 'happy', talk: TK('GAG 5', [0]), acts: [{ a: 'hug', at: .2 }] },
   { c: 'doom', x: 1600, y: 1320, s: 1.35, view: 'threequarter', dir: -1, expr: 'smug', talk: TK('GAG 5', [1]), acts: [{ a: 'toss', at: G5(0) + 1.2 }] }],
   props: [{ k: 'termsScroll', x: 1280, y: 1100, s: 1.0, t0: G5(0) + 1.4, len: 1200, rot: -80, layer: 'front' }] },
 { p: 4, plate: M, grade: GRN, still: 1, cam: { z: [1.6, 2.1], x: 1280, y: 620 }, chars: [{ c: 'witchP', x: 1280, y: 1320, s: 1.3, view: 'front', expr: 'deadpan' }], props: [{ k: 'sparkle', x: 1280, y: 560, s: .6, col: '255,210,61' }], pops: [{ t: 'A SLOT IN THE FOREHEAD', w: 'slot', dur: 2.2 }] },
 { p: 4, f: .62, plate: SH, cam: { frame: 'mcu', on: 0, push: [1, 1.1] }, chars: [{ c: 'strange3', x: 1280, y: 1320, s: 1.45, view: 'front', expr: 'shock', acts: [{ a: 'wince', w: 'pops' }] }] },
 { p: 5, plate: MW, cam: { z: [1.0, 1.06], x: 1280, y: 760 }, chars: [{ c: 'strange', x: [400, 1900], y: 1320, s: 1.3, view: 'side', dir: 1, expr: 'nervous', anim: 'run', lin: 1 }],
   props: [{ k: 'worlds', x: 1280, y: 640, s: .8, hit: 4.5 }, { k: 'stamp', x: 1950, y: 330, s: .45, text: 'LEAKED SCENE', sz: 70, t0: .4 }], pops: [{ t: 'INCURSION = UNIVERSES CRASH', w: 'universes', dur: 2.4 }] },
 { p: 6, plate: M, grade: GRN, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.05] }, chars: [
   { c: 'strange', x: [1300, 700], y: 1320, s: 1.3, view: 'side', dir: -1, expr: 'nervous', anim: 'run', lin: 1, t1: 2.2 }, { c: 'strange', x: 900, y: 1320, s: 1.3, view: 'threequarter', dir: 1, expr: 'smug', t0: 2.2, acts: [{ a: 'kneelHold', w: 'working' }] },
   { c: 'doom', x: 1650, y: 1320, s: 1.35, view: 'threequarter', dir: -1, expr: 'smug', acts: [{ a: 'shrug', w: 'both' }] }] },
 // GAG 6 THE LUNCH
 { p: P6, plate: M, grade: GRN, cam: { z: [1.2, 1.25], x: 1280, y: 820 }, chars: [{ c: 'strange', x: [1280, 2100], y: 1320, s: 1.25, view: 'side', dir: 1, expr: 'angry', talk: TK('GAG 6', [0]), anim: 'walk', mv: [.3, 1.7], t1: G6(0) + 1.7 },
   { c: 'strange', x: 1900, y: 1320, s: 1.25, view: 'threequarter', dir: -1, expr: 'nervous', t0: G6(1) - .7, talk: TK('GAG 6', [1]), acts: [{ a: 'shrug', at: G6(1) + .4 }] }],
   props: [{ k: 'door', x: 2000, y: 1330, s: 1.0, layer: 'back' }, { k: 'sandwich', x: 1100, y: 1040, s: .7 }] },
 { p: 8, plate: VH, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.05] }, chars: [{ c: 'zelma', x: 950, y: 1320, s: 1.3, view: 'front', expr: 'smug', tw: 'Sylvie', acts: [{ a: 'shrug', w: 'lady' }] }, { c: 'blueLady', x: 1620, y: 1320, s: 1.3, view: 'front', expr: 'smile', tw: 'Clea', acts: [{ a: 'raise', w: 'dimension' }] }],
   props: [{ k: 'stamp', x: 950, y: 420, s: .4, text: 'RUMOR', tw: 'Sylvie', d: .3 }, { k: 'stamp', x: 1620, y: 420, s: .4, text: 'RUMOR', tw: 'Clea', d: .3 }] },
 // GAG 7 GUESS WHO
 { p: P7, plate: LV, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.04] }, chars: [
   { c: 'dum', x: 900, y: 1320, s: 1.3, view: 'threequarter', dir: 1, expr: 'deadpan', talk: TK('GAG 7', [0, 2]), acts: [{ a: 'movePiece', at: G7(0) }] },
   { c: 'down', x: 1720, y: 1320, s: 1.3, view: 'threequarter', dir: -1, expr: 'angry', talk: TK('GAG 7', [1]), acts: [{ a: 'raise', at: G7(1) }] }],
   props: [{ k: 'guessBoard', x: 1310, y: 1180, s: .62, t0: G7(1) + .4, layer: 'front' }] },
 { p: 10, plate: M, grade: GRN, cam: { frame: 'med', on: 0, push: [1, 1.06] }, chars: [{ c: 'hulk', x: 1280, y: 1320, s: 1.25, view: 'front', expr: 'nervous', acts: [{ a: 'raiseHold', w: 'big' }, { a: 'shrug', w: 'hood', d: .5 }] }],
   props: [{ k: 'hood', onHead: 0, s: .45, rip: 2.2 }], pops: [{ t: 'NOT A WITCH', w: 'definitely', dur: 2 }] },
] };
