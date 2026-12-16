// MB kit test page: every cast member in a row, every prop. Not part of the video.
for (const n of ['stadium', 'sec_room']) K.load(n, PL + n + '.jpg');
const seg = K.seg;
const CAST = [['JIMMY', MB.JIMMY()], ['JIMMY young', MB.JIMMY('young')], ['JAKE', MB.JAKE()], ['JOSH', MB.JOSH()], ['CONTESTANT 0', MB.CONTESTANT(0)], ['CONTESTANT 1', MB.CONTESTANT(1)],
  ['CONTESTANT 2', MB.CONTESTANT(2)], ['CONTESTANT 3', MB.CONTESTANT(3)], ['PRISONER', MB.PRISONER()], ['OFFICER', MB.OFFICER()], ['INVESTIGATOR', MB.INVESTIGATOR()], ['STAFF 0', MB.STAFF(0)],
  ['STAFF 1', MB.STAFF(1)], ['STUNTMAN', MB.STUNTMAN()], ['MEDIC', MB.MEDIC()]];
window.SHOTS = [
  // 0 cast line-up on the pitch
  { plate: 'stadium', cam: { z: [1.0, 1.14], x: [1280, 1340], y: [760, 800] }, bed: [['crowd_loop', .05]], light: {},
    init: S => { const FL = 1290, x0 = 220, dx = (2340 - 220) / (CAST.length - 1);
      S.D.figs = CAST.map(([n, lk], i) => ({ x: x0 + i * dx, y: FL, s: .82, ...lk, pose: i % 3 === 1 ? 'wave' : 'stand', mood: i % 2 ? 'happy' : 'neutral', facing: i < 7 ? 1 : -1, seed: 7 + i }));
      S.D.front = [(c, lt) => CAST.forEach(([n], i) => { const x = x0 + i * dx; c.font = '26px Oswald'; const w = c.measureText(n).width + 20; c.fillStyle = 'rgba(0,0,0,.7)'; TW.rr(c, x - w / 2, FL + 18, w, 34, 8); c.fill(); TW.txt(c, n, x, FL + 36, 26, '#fff', 'center', 'Oswald'); })];
      S.D.over = [(c, lt) => MB.counter(c, lt, 8450 * seg(lt, 0, 1.6), { sub: 'PEOPLE INSIDE TODAY: 4.7', spin: 1 - seg(lt, 0, 1.6) })]; } },
  // 1 the room: glass room, panels, bed + Jake sitting, tripod cam, cash, door with tag, Jimmy
  { plate: 'sec_room', cam: { z: [1.0, 1.14], x: [1280, 1320], y: [760, 780] }, bed: [['hum_loop', .08]], light: {},
    init: S => { const RX = 1280, RY = 1330, RW = 1800, RH = 980, BED = 760, FL = 1300;
      S.D.figs = [{ x: BED + 40, y: FL, s: 1.2, ...MB.JAKE(), pose: 'sit', mood: 'worried' }, { x: 1720, y: FL, s: 1.15, ...MB.JIMMY(), pose: 'stand', facing: -1, mood: 'happy' }];
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(6,8,18,.55)'; c.fillRect(0, 0, 2560, 1440);
        MB.glassRoom(c, RX, RY, RW, RH, { t: lt, flicker: .6 });
        MB.door(c, 2020, RY - Math.min(RW, RH) * .14 * .5, 1.15, { open: seg(lt, .6, 1.6), tag: '$500,000', t: lt });
        MB.bed(c, BED, FL, 1.2); MB.cash(c, 1180, FL + 10, 1.3, 2 + lt * 8); MB.tripodCam(c, 1430, FL + 10, 1.15, lt, -1); }];
      S.D.front = [(c, lt) => MB.glassFront(c, RX, RY, RW, RH, { t: lt })];
      S.D.over = [(c, lt) => MB.counter(c, lt, 8450, { sub: 'PEOPLE INSIDE TODAY: 4.7', alpha: .9 }), (c, lt) => EK.claim(c, 300, 120, 1, "JAKE'S ACCOUNT", seg(lt, .2, .6))]; } },
  // 2 props: flames + stuntman + medic, cash blowing, tiles, globe, play button, bars, card, date tag
  { plate: 'stadium', cam: { z: [1.0, 1.14], x: [1280, 1220], y: [760, 800] }, bed: [['crowd_loop', .05]], light: {},
    init: S => { const FL = 1290;
      S.D.figs = [{ x: 520, y: FL, s: 1.05, ...MB.STUNTMAN(), pose: 'stand', facing: 1 }, { x: 300, y: FL, s: 1.0, ...MB.MEDIC(), pose: 'stand', facing: 1 }, { x: 2200, y: FL, s: 1.05, ...MB.PRISONER(), pose: 'wave', facing: -1 }];
      S.D.live = [(c, lt) => { c.fillStyle = 'rgba(6,8,18,.5)'; c.fillRect(0, 0, 2560, 1440); MB.flames(c, 1220, FL, 900, lt); MB.cash(c, 1900, FL, 1.6, 14); }];
      S.D.front = [(c, lt) => MB.cashBlow(c, 1900, FL - 140, 1.6, seg(lt, .2, 2.3))];
      S.D.over = [(c, lt) => MB.tiles(c, 50, 170, 540, 300, 105, lt * 50, 54, { t: lt }), (c, lt) => MB.globe(c, 1660, 360, 120, lt), (c, lt) => MB.playBtn(c, 1240, 330, 90, lt),
        (c, lt) => MB.bars(c, 1240, 640, .55, [{ label: '2022-25', value: 4.7, max: 12, t: .2, col: '#f2c14a', suf: ' / DAY' }, { label: '2026', value: 11.6, max: 12, t: .4, col: '#ff6a5a', suf: ' / DAY' }], lt),
        (c, lt) => MB.card(c, 860, 110, 520, 'LEAVE = LOSE', seg(lt, .1, .5), { sub: 'press it and you are broke' }), (c, lt) => MB.dateTag(c, 330, 540, '16 DEC 2026', seg(lt, .3, .7)),
        (c, lt) => MB.counter(c, lt, 8450, { sub: 'TODAY: 11.6', spin: .7 })]; } },
  // 3 close-ups: bibs, tattoos, hood, hi-vis, door open
  { plate: 'stadium', cam: { z: [2.3, 2.45], x: [1180, 1240], y: [1060, 1070] }, bed: [['crowd_loop', .05]], light: {},
    init: S => { const FL = 1290, L5 = [MB.CONTESTANT(4), MB.CONTESTANT(5), MB.PRISONER(), MB.STUNTMAN(), MB.MEDIC(), MB.OFFICER()];
      S.D.figs = L5.map((lk, i) => ({ x: 830 + i * 120, y: FL, s: .8, ...lk, pose: i === 2 ? 'wave' : 'stand', facing: 1, seed: 30 + i }));
      S.D.live = [(c, lt) => MB.door(c, 1600, FL, .8, { open: .85, tag: 'EVERYTHING', t: lt })]; } },
];
