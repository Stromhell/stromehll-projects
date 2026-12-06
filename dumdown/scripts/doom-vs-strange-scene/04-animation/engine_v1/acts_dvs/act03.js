// ACT 3 THE HIT LIST + GAG 6 COLLECT YOU + GAG 7 WIZARD'S REVIEW
const U = 'dvs_undercroft', OF = 'ds_office', MR = 'dvs_maproom', BK = 'dvs_bunker', MW = 'dvs_mirrorworld', SH = 'dvs_sanctum_hall', GR = ['#1a1030', .25, 'multiply'];
const P6 = GP('GAG 6'), D6 = () => DUR(P6), G6 = i => GS('GAG 6', i), P7 = GP('GAG 7'), D7 = () => DUR(P7), G7 = i => GS('GAG 7', i);
window.ACT = { timing: window.TIMING, shots: [
 { p: 0, plate: MR, title: ['PART 3', 'THE HIT LIST'], cam: { frame: 'full', on: 0, push: [1, 1.05] }, chars: [{ c: 'doomH', x: [700, 1050], y: 1320, s: 1.45, view: 'threequarter', dir: 1, expr: 'deadpan', lin: 1 }],
   props: [{ k: 'hitList', x: 1600, y: 760, s: .75, names: ['BRUCE', 'THE CAPTAIN', 'THE WIZARD'] }], cards: [{ c: 'doomH', name: 'THE BUCKET', sub: 'DOCTOR DOOM · STARTED THE INCURSIONS?', w: 'Whoever', dur: 3 }] },
 { p: 1, plate: MR, cam: { z: [1.3, 1.45], x: 1500, y: 760 }, chars: [{ c: 'doomH', x: 1000, y: 1320, s: 1.45, view: 'side', dir: 1, expr: 'smug', acts: [{ a: 'point', w: 'Bruce' }, { a: 'point', w: 'Captain' }, { a: 'point', w: 'him' }] }],
   props: [{ k: 'hitList', x: 1600, y: 760, s: .75, names: ['BRUCE', 'THE CAPTAIN', 'THE WIZARD'], xs: [] }], noSplit: 1 },
 { p: 2, plate: BK, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.06] }, chars: [{ c: 'bruce', x: 1050, y: 1320, s: 1.35, view: 'threequarter', dir: -1, expr: 'neutral', acts: [{ a: 'movePiece', at: .3 }] }, { c: 'doomH', x: 1620, y: 1320, s: 1.45, view: 'threequarter', dir: -1, expr: 'deadpan', t0: 1.2 }],
   props: [{ k: 'smoke', x: 1620, y: 1250, s: 1.3, t0: 1.0 }, { k: 'glowRing', x: 1620, y: 900, s: 1.2, col: '120,255,140' }] },
 { p: 2, f: .65, plate: BK, cam: { frame: 'mcu', on: 0, push: [1, 1.1] }, chars: [{ c: 'doomH', x: 1280, y: 1320, s: 1.45, view: 'front', expr: 'smug', acts: [{ a: 'pointHold', w: 'collect' }] }] },
 { p: 3, plate: OF, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.05] }, chars: [{ c: 'down', x: 1000, y: 1300, s: 1.35, view: 'threequarter', dir: 1, expr: 'sad', acts: [{ a: 'toss', w: 'off' }] }, { c: 'stormiDet', x: 1550, y: 1300, s: 1.35, view: 'threequarter', dir: -1, expr: 'deadpan', talk: true }],
   props: [{ k: 'stringWall', x: 1980, y: 820, s: .62 }, { k: 'photo', x: 1980, y: 760, s: 1.2 }] },
 // GAG 6 COLLECT YOU
 { p: P6, plate: BK, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.04] }, chars: [{ c: 'bruce', x: 1050, y: 1320, s: 1.35, view: 'threequarter', dir: 1, expr: 'nervous', talk: TK('GAG 6', [0, 2]), acts: [{ a: 'shrug', at: G6(2) }] }, { c: 'doomH', x: 1600, y: 1320, s: 1.45, view: 'threequarter', dir: -1, expr: 'deadpan', talk: TK('GAG 6', [1]) }],
   props: [{ k: 'net', on: 1, side: 'R', s: .7 }] },
 { p: P6, f: (G6(1) - .3) / D6(), plate: BK, cam: { frame: 'mcu', on: 0, push: [1, 1.06] }, chars: [{ c: 'doomH', x: 1280, y: 1320, s: 1.45, view: 'front', expr: 'deadpan', talk: TK('GAG 6', [1], G6(1) - .3), acts: [{ a: 'holdUp1', at: .1 }] }], props: [{ k: 'book', on: 0, side: 'R', s: .5, col: '#e8c040' }] },
 { p: P6, f: (G6(2) - .3) / D6(), plate: BK, cam: { frame: 'mcu', on: 0, push: [1, 1.08] }, chars: [{ c: 'bruce', x: 1280, y: 1320, s: 1.4, view: 'front', expr: 'happy', talk: TK('GAG 6', [2], G6(2) - .3), acts: [{ a: 'raise', at: .4 }] }] },
 { p: 5, plate: MW, cam: { frame: 'full', on: 0, push: [1, 1.04] }, chars: [{ c: 'strangeP', x: [300, 2300], y: 1320, s: 1.35, view: 'side', dir: 1, expr: 'nervous', anim: 'run', lin: 1, fullSp: 1 }], props: [{ k: 'shards', x: 1280, y: 600, s: 1 }] },
 { p: 6, plate: U, grade: GR, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.05] }, chars: [{ c: 'librarian', x: 1000, y: 1320, s: 1.4, view: 'threequarter', dir: 1, expr: 'nervous', acts: [{ a: 'shrug', w: 'here' }] }, { c: 'strangeP', x: 1550, y: 1320, s: 1.4, view: 'threequarter', dir: -1, expr: 'sad' }] },
 { p: 7, plate: U, grade: ['#100820', .35, 'multiply'], cam: { frame: 'mcu', on: 0, push: [1, 1.1] }, chars: [{ c: 'strangeP', x: 1280, y: 1320, s: 1.45, view: 'front', expr: 'sad', acts: [{ a: 'block', w: 'not' }] }] },
 { p: 8, plate: SH, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.05] }, chars: [{ c: 'strange', x: 950, y: 1320, s: 1.4, view: 'threequarter', dir: 1, expr: 'angry', acts: [{ a: 'fire', w: 'fire' }] }, { c: 'thanos', x: 1650, y: 1320, s: 1.35, view: 'threequarter', dir: -1, expr: 'smug', t0: 2.2 }],
   props: [{ k: 'fireBall', x: 1650, y: 760, s: 1.4, t1: 2.2 }], pops: [{ t: 'FOUGHT: FIRE HEAD', w: 'fire', dur: 1.8 }, { t: 'FOUGHT: THANOS', w: 'Thanos', dur: 1.8 }] },
 { p: 8, f: .55, plate: SH, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.05] }, chars: [{ c: 'strange', x: 950, y: 1320, s: 1.4, view: 'threequarter', dir: 1, expr: 'nervous', acts: [{ a: 'block', w: 'Witch' }] }, { c: 'wanda', x: 1600, y: 1320, s: 1.35, view: 'threequarter', dir: -1, expr: 'angry', acts: [{ a: 'powerUp', w: 'Witch' }] }],
   props: [{ k: 'glowHands', x: 1520, y: 960, s: 1, col: '255,60,60' }], pops: [{ t: 'AND THIS ONE SCARES HIM', w: 'scares', dur: 2.2 }] },
 // GAG 7 WIZARD'S REVIEW
 { p: P7, plate: OF, cam: { z: [1.55, 1.65], x: 1280, y: 760 }, still: 1, props: [{ k: 'reviewPhone', x: 1280, y: 790, s: .82, rows: [['FIRE HEAD', 3, G7(0)], ['PURPLE CHIN', 4, G7(1)], ['THE BUCKET', 'melt', G7(1) + 2.6]] }] },
 { p: P7, f: (G7(2) - .4) / D7(), plate: U, grade: GR, cam: { frame: 'mcu', on: 0, push: [1, 1.1] }, chars: [{ c: 'strangeP', x: 1280, y: 1320, s: 1.45, view: 'front', expr: 'sad', talk: TK('GAG 7', [2], G7(2) - .4), acts: [{ a: 'holdUp1', at: .2 }] }], props: [{ k: 'phone', on: 0, side: 'R', s: .9 }] },
 { p: 10, plate: U, grade: GR, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.06] }, chars: [{ c: 'strangeP', x: 1100, y: 1320, s: 1.4, view: 'threequarter', dir: 1, expr: 'angry', acts: [{ a: 'grab', w: 'everyone' }] }, { c: 'librarian', x: 1500, y: 1320, s: 1.4, view: 'threequarter', dir: -1, expr: 'nervous' }], pops: [{ t: 'EVERY MASTER. EVERY STUDENT.', w: 'master', dur: 2.4, x: 1500, y: 250 }] },
] };
