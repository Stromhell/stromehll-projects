// ACT 3 THE SONG THAT SNITCHED + GAGS 8-10
const ST = 'sd_studio', LV = 'sd_living', RF = 'sd_nyc_roof', SUB = 'subway', HM = 'sd_mj_apt';
const P8 = GP('GAG 8'), G8 = i => GS('GAG 8', i), P9 = GP('GAG 9'), G9 = i => GS('GAG 9', i), P10 = GP('GAG 10'), G10 = i => GS('GAG 10', i);
window.ACT = { timing: window.TIMING, shots: [
 { p: 0, plate: ST, title: ['PART 3', 'THE SONG THAT SNITCHED'], cam: { frame: 'med', on: 0, push: [1, 1.06] }, chars: [{ c: 'stormi', x: 1280, y: 1320, s: 1.4, view: 'front', expr: 'excited', acts: [{ a: 'point', w: 'song' }] }],
   props: [{ k: 'vinyl', on: 0, side: 'R', s: .55 }] },
 { p: 1, plate: ST, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.05] }, chars: [
   { c: 'down', x: 950, y: 1320, s: 1.35, view: 'threequarter', dir: 1, expr: 'excited', acts: [{ a: 'dance', w: 'Australia' }] }, { c: 'dum', x: 1620, y: 1320, s: 1.35, view: 'threequarter', dir: -1, expr: 'deadpan', acts: [{ a: 'holdUp1', w: 'Detonator' }] }],
   props: [{ k: 'stamp', x: 1280, y: 380, s: .5, text: 'LEAKED EARLY', sz: 70, tw: 'leaked' }], pops: [{ t: 'TRACK: "DETONATOR TO SOCIETY"', w: 'Detonator', dur: 2.6 }, { t: 'COMPOSER: ALAN SILVESTRI', w: 'composer', dur: 2.2 }] },
 // GAG 8 PLAYLIST
 { p: P8, plate: ST, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.04] }, chars: [
   { c: 'down', x: 950, y: 1320, s: 1.35, view: 'threequarter', dir: 1, expr: 'shock', talk: TK('GAG 8', [0]), acts: [{ a: 'shrug', at: G8(0) + .4 }] },
   { c: 'dum', x: 1620, y: 1320, s: 1.35, view: 'threequarter', dir: -1, expr: 'sad', talk: TK('GAG 8', [1]), acts: [{ a: 'holdUp1', at: G8(1) }] }],
   props: [{ k: 'sign', on: 1, side: 'R', s: .5, w: 620, h: 150, sz: 50, text: 'SAD SNACKS', sub: 'PLAYLIST · 400 SONGS', t0: G8(1) }] },
 { p: 3, plate: SUB, cam: { frame: 'full', on: 0, push: [1, 1.05] }, chars: [{ c: 'peter', x: [600, 1700], y: 1320, s: 1.3, view: 'side', dir: 1, expr: 'nervous', anim: 'run', lin: 1 }],
   pops: [{ t: 'SPIDER-MAN 2 (2004)', w: 'Spider-Man', dur: 2.2 }, { t: 'THE ONE WITH THE TRAIN', w: 'train', dur: 2 }] },
 { p: 3, f: .55, plate: ST, cam: { frame: 'med', on: 0, push: [1, 1.08] }, chars: [{ c: 'down', x: 1280, y: 1320, s: 1.4, view: 'front', expr: 'happy', acts: [{ a: 'dance', at: .2 }, { a: 'freeze', w: 'arms' }] }],
   props: [{ k: 'phones', onHead: 0, s: .5 }, { k: 'arms', x: 1280, y: 1330, s: 1.5, tw: 'four', layer: 'back' }] },
 // GAG 9 FOUR ARMS
 { p: P9, plate: ST, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.04] }, chars: [
   { c: 'down', x: 950, y: 1320, s: 1.35, view: 'front', expr: 'nervous', talk: TK('GAG 9', [0]), acts: [{ a: 'duck', at: G9(1) + .3 }] },
   { c: 'dum', x: 1620, y: 1320, s: 1.35, view: 'threequarter', dir: -1, expr: 'deadpan', talk: TK('GAG 9', [1]), acts: [{ a: 'pointHold', at: G9(1) }] }],
   props: [{ k: 'arms', x: 950, y: 1330, s: 1.4, t0: 0, freeze: G9(1), layer: 'back' }] },
 { p: 5, plate: RF, cam: { frame: 'full', on: 0, push: [1, 1.05] }, chars: [{ c: 'peter', x: 1280, y: 1320, s: 1.35, view: 'front', expr: 'smug', acts: [{ a: 'raise', w: 'original' }, { a: 'fall', w: 'confidence', d: .2 }] }],
   props: [{ k: 'web', x: 1700, y: 600, s: .8, tw: 'Web' }, { k: 'stamp', x: 1950, y: 360, s: .45, text: 'THEORY', sz: 80, tw: 'theory' }] },
 // GAG 10 PIZZA TIME
 { p: P10, plate: LV, cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.05] }, chars: [
   { c: 'dum', x: 950, y: 1320, s: 1.3, view: 'front', expr: 'happy', talk: TK('GAG 10', [0, 2]), acts: [{ a: 'holdUp1', at: G10(0) }, { a: 'holdUp1', at: G10(2) }] },
   { c: 'down', x: 1650, y: 1320, s: 1.3, view: 'front', expr: 'angry', talk: TK('GAG 10', [1]), acts: [{ a: 'block', at: G10(1) }] }],
   props: [{ k: 'pizzaBox', on: 0, side: 'R', s: .55 }] },
 { p: 7, plate: ST, cam: { frame: 'med', on: 0, push: [1, 1.06] }, chars: [{ c: 'stormi', x: 1280, y: 1320, s: 1.4, view: 'front', expr: 'smug', acts: [{ a: 'shrug', w: 'proof' }, { a: 'point', w: 'opinion' }] }],
   pops: [{ t: 'OPINION', w: 'opinion', dur: 1.6 }] },
 { p: 7, f: .62, plate: 'living', cam: { frame: 'two', on: 0, on2: 1, push: [1, 1.05] }, chars: [
   { c: 'mascot', x: 950, y: 1320, s: 1.3, view: 'threequarter', dir: 1, expr: 'happy', acts: [{ a: 'toss', w: 'plate' }] }, { c: 'peter', x: 1650, y: 1320, s: 1.25, view: 'front', expr: 'smug', tw: 'coming', acts: [{ a: 'raise', w: 'coming' }] }],
   props: [{ k: 'table', x: 1300, y: 1330, s: .9, layer: 'front' }] },
] };
