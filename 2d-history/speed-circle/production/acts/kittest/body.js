// SC kit test: every cast member + every device.
for (const n of ['creator_room', 'party_lawn']) K.load(n, PL + n + '.jpg');
const FL1 = 1230, FL2 = 1240;
window.SHOTS = [
  { plate: 'creator_room', cam: { z: [1.0, 1.14], x: [1280, 1340], y: [740, 760] }, bed: [['hum_loop', .05]],
    init: S => { const X = [330, 700, 1070, 1440, 1810, 2200];
      S.D.figs = [SC.KAI(), SC.KAI('stream'), SC.SPEED(), SC.RAY(), SC.REGGIE(), SC.FANUM()].map((L, i) => ({ x: X[i], y: FL1, s: 1.0, ...L, pose: 'stand', facing: i % 2 ? -1 : 1, mood: 'happy' }));
      S.D.over = [(c, lt) => SC.meter(c, lt, 3700000 * Math.min(1, lt / 2)), (c, lt) => SC.streamUI(c, 40, 30, 760, 300, { t: lt, viewers: 712000, title: 'SUBATHON DAY 1' })]; } },
  { plate: 'party_lawn', cam: { z: [1.0, 1.14], x: [1280, 1340], y: [740, 760] }, bed: [['crowd_loop', .05]],
    init: S => { const X = [260, 560, 860, 1160, 1460, 1760, 2060, 2340];
      S.D.figs = [SC.ADIN(), SC.JAKEPAUL(), SC.BANKS(), SC.CAMERAMAN(), SC.FRIEND(0, { clover: true }), SC.FRIEND(2, { clover: true }), SC.FRIEND(3), SC.FRIEND(5, { clover: true })].map((L, i) => ({ x: X[i], y: FL2, s: .95, ...L, pose: 'stand', facing: 1, mood: 'neutral', arms: i === 3 ? () => ({ shR: 70, elR: -40 }) : undefined }));
      S.D.live = [(c, lt) => { SC.cloverSign(c, 1300, 1040, .8, lt); SC.suitcase(c, 2480, FL2 + 30, .9, { t: lt }); }];
      S.D.over = [(c, lt) => SC.comments(c, 40, 40, 520, [{ user: 'mo', text: 'SPEED WAS RIGHT', likes: '41K' }, { user: 'jess', text: 'keep your circle small', likes: '12K' }, { user: 'tt', text: 'speed called it', likes: '9.8K' }], lt)]; } },
  { plate: 'creator_room', cam: { z: [1.0, 1.14], x: [1280, 1340], y: [740, 760] }, bed: [['hum_loop', .05]],
    init: S => { S.D.figs = [{ x: 1280, y: FL1, s: 1.0, ...SC.KAI(), pose: 'stand', facing: 1, mood: 'sad' }];
      S.D.live = [(c, lt) => SC.circle(c, 1280, 980, 520, { n: 10, t: lt, leave: [0, .3, 0, 1, .6, 0, 0, .9], crack: .5, label: "KAI'S CIRCLE" })];
      S.D.over = [(c, lt) => SC.meter(c, lt, 3700000, { crack: .7, items: [{ label: 'HOUSE', u: 1, amt: '$1.2M' }, { label: 'SECURITY', u: 1 }, { label: 'TRIPS', u: .4 }] }),
        (c, lt) => SC.phone(c, 260, 380, 1.3, { mode: 'call', name: 'SPEED', t: lt }), (c, lt) => SC.phone(c, 480, 380, 1.3, { mode: 'chat', name: 'RAY', t: lt + 2 }),
        (c, lt) => SC.circle(c, 1000, 200, 110, { n: 4, t: lt, glow: '120,200,255', label: "SPEED'S CIRCLE" }), (c, lt) => SC.houseKey(c, 680, 280, 1.2, lt)]; } },
];
