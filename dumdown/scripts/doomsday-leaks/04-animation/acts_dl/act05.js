// ACT 5 REAL OR FAKE + GAG 14 REAL-ISH + GAG 15 OUTRO
const SB = 'studio', M = 'hala_throne', LV = 'apt_warm', TQ = 'times_sq', GRN = ['#2a0a0a', .08, 'multiply'];
const P14 = GP('GAG 14'), G14 = i => GS('GAG 14', i), P15 = GP('GAG 15'), D15 = () => DUR(P15), G15 = i => GS('GAG 15', i);
window.ACT = { timing: window.TIMING, shots: [
 { p: 0, plate: SB, title: ['PART 5', 'REAL OR RUMOR'], cam: { z: [1.05, 1.12], x: 1200, y: 780 }, chars: [{ c: 'dum', x: 700, y: 1320, s: 1.3, view: 'threequarter', dir: 1, expr: 'deadpan', acts: [{ a: 'pointHold', w: 'scorecard' }] }],
   props: [{ k: 'scoreBoard', x: 1560, y: 1240, s: .78, rows: [['LEAK 1', '', 999], ['LEAK 2', '', 999], ['LEAK 3', '', 999], ['LEAK 4', '', 999]] }] },
 { p: 1, plate: SB, still: 1, cam: { z: [1.05, 1.1], x: 1280, y: 760 }, chars: [{ c: 'dum', x: 380, y: 1320, s: 1.15, view: 'threequarter', dir: 1, expr: 'deadpan', acts: [{ a: 'toss', w: 'Almost' }, { a: 'toss', w: 'Real' }, { a: 'toss', w: 'Never' }] }],
   props: [{ k: 'scoreBoard', x: 1400, y: 1240, s: .82, rowsW: 1, rows: [['WITCH WORKS FOR HIM', 'ALMOST REAL', 'Almost'], ['OLD CAP BROKE IT', 'SHOWN', 'Shown'], ['TEAM-UP WITH STRETCHY', 'REAL', 'Real'], ['BUCKET IS HONEST', 'NEVER', 'Never']] }] },
 { p: 2, plate: SB, still: 1, cam: { z: [1.05, 1.1], x: 1280, y: 760 }, chars: [{ c: 'dum', x: 380, y: 1320, s: 1.15, view: 'threequarter', dir: 1, expr: 'deadpan', acts: [{ a: 'toss', w: 'rumor' }, { a: 'toss', w: 'Rumor' }] }],
   props: [{ k: 'scoreBoard', x: 1400, y: 1240, s: .82, rowsW: 1, rows: [['WITCH WORKS FOR HIM', 'ALMOST REAL', -9], ['OLD CAP BROKE IT', 'SHOWN', -9], ['WIZARD IS A WITCH', 'RUMOR', 'rumor'], ['OLD SPIDER-MAN BACK', 'RUMOR', 'Rumor']] }] },
 // GAG 14 REAL-ISH
 { p: P14, plate: SB, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.04] }, chars: [
   { c: 'down', x: 950, y: 1320, s: 1.35, view: 'threequarter', dir: 1, expr: 'angry', talk: TK('GAG 14', [0, 2]), acts: [{ a: 'shrug', at: G14(0) }, { a: 'point', at: G14(2) }] },
   { c: 'dum', x: 1620, y: 1320, s: 1.35, view: 'threequarter', dir: -1, expr: 'deadpan', talk: TK('GAG 14', [1, 3]), acts: [{ a: 'shrug', at: G14(1) }] }],
   props: [{ k: 'stamp', x: 1280, y: 380, s: .55, text: 'REAL-ISH', col: '#e2a23a', t0: G14(3) + .5 }] },
 { p: 4, plate: M, grade: GRN, cam: { frame: 'full', on: 0, push: [1, 1.08] }, chars: [
   { c: 'doom', x: 1280, y: 1320, s: 1.35, view: 'front', expr: 'smug', acts: [{ a: 'raiseHold', w: 'team' }] },
   { c: 'strange', x: 700, y: 1320, s: 1.15, view: 'front', expr: 'blank', tw: 'one' }, { c: 'hulk', x: 950, y: 1320, s: 1.0, view: 'front', expr: 'blank', tw: 'one', d: .4 },
   { c: 'wanda', x: 1610, y: 1320, s: 1.15, view: 'front', expr: 'blank', tw: 'one', d: .8 }, { c: 'carol', x: 1860, y: 1320, s: 1.15, view: 'front', expr: 'blank', tw: 'one', d: 1.2 }], pops: [{ t: 'MY PREDICTION', w: 'prediction', dur: 2 }] },
 { p: 4, f: .68, plate: TQ, grade: ['#2a0a2a', .25, 'multiply'], cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.1], shake: 2 }, chars: [
   { c: 'wanda', x: 900, y: 1320, s: 1.3, view: 'threequarter', dir: 1, expr: 'angry', acts: [{ a: 'fire', w: 'fight' }] }, { c: 'tonyArmor', x: 1650, y: 1320, s: 1.3, view: 'threequarter', dir: -1, expr: 'shock', acts: [{ a: 'block', w: 'friends' }] }],
   props: [{ k: 'glowHands', on: 0, side: 'R', s: .6, col: '230,60,90' }] },
 { p: 5, plate: M, grade: GRN, cam: { frame: 'mcu', on: 0, push: [1, 1.12] }, chars: [{ c: 'doom', x: 1280, y: 1320, s: 1.45, view: 'front', expr: 'smug', acts: [{ a: 'shrug', w: 'honestly' }] }] },
 { p: 6, plate: LV, cam: { z: [1.0, 1.05], x: 1280, y: 760 }, chars: [
   { c: 'stormi', x: 640, y: 1320, s: 1.15, view: 'front', expr: 'excited', acts: [{ a: 'point', w: 'comments' }] },
   { c: 'strange', x: 1000, y: 1320, s: 1.0, view: 'front', expr: 'nervous' }, { c: 'hulk', x: 1300, y: 1320, s: .88, view: 'front', expr: 'nervous' }, { c: 'wanda', x: 1600, y: 1320, s: 1.0, view: 'front', expr: 'smug' }, { c: 'carol', x: 1900, y: 1320, s: 1.0, view: 'front', expr: 'nervous' }],
   pops: [{ t: 'WHO IS NOT WORKING FOR HIM?', w: 'NOT', dur: 3 }] },
 { p: 7, plate: LV, cam: { frame: 'med', on: 0, push: [1, 1.06] }, chars: [{ c: 'stormi', x: 1280, y: 1320, s: 1.4, view: 'front', expr: 'happy', acts: [{ a: 'raise', w: 'eighteenth' }, { a: 'point', w: 'here' }] }],
   pops: [{ t: 'IN THEATERS DEC 18', w: 'theaters', dur: 2.4 }] },
 // GAG 15 OUTRO
 { p: P15, plate: M, grade: GRN, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.04] }, chars: [
   { c: 'doom', x: 1600, y: 1320, s: 1.35, view: 'threequarter', dir: -1, expr: 'deadpan', talk: TK('GAG 15', [0, 2]), acts: [{ a: 'pointHold', at: G15(0) }, { a: 'block', at: G15(2) }] },
   { c: 'stormi', x: 950, y: 1320, s: 1.25, view: 'threequarter', dir: 1, expr: 'happy', talk: TK('GAG 15', [1]), acts: [{ a: 'grab', at: G15(1) }] }],
   props: [{ k: 'door', x: 600, y: 1330, s: 1.0, layer: 'back' }] },
] };
