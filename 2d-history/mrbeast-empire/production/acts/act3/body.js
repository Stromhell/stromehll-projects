// BE act 3 - The burger war: bad deal + passwords (2023), the hanger meeting with Robert Earl, Jimmy sues (Jul 2023),
// the countersuit ($100M -> $270M+), appeals court throws out 3 claims (May 2025), the x10 argument + "I'm not aware of any".
// Plates: creator_room, boardroom (+ courtroom cut-in), law_office, courtroom x3 (different areas / zoom / light).
for (const n of ['creator_room', 'boardroom', 'law_office', 'courtroom']) K.load(n, PL + n + '.jpg');
K.load('courtroom2', PL + 'courtroom_v2.jpg'); // v2: clean courtroom plate; the furniture is BE.courtSet (bench + judge back centre, counsel table left)
const SET3 = (o = {}) => Object.assign({ bench: { x: 1280, y: 960, s: .85 }, tables: [{ x: 400, y: 1100, s: 1, label: 'COUNSEL', chairs: [110], seat: [{ dx: -110, who: BE.LAWYER(3), facing: 1 }] }] }, o);
const rr = TW.rr, txt = TW.txt, GOLD = '#f2c14a';
const at = (S, w, off = 0) => { const T = (S.text || '').split(/\s+/).map(x => x.toLowerCase().replace(/[^a-z0-9']/g, '')), i = Math.max(0, T.indexOf(w.split(' ')[0].toLowerCase().replace(/[^a-z0-9']/g, ''))), vs = (S.vo_start ?? S.start) - S.start, ve = (S.vo_end ?? S.end) - S.start; return A.at(S, w, vs + (ve - vs) * i / Math.max(1, T.length)) + off; };
const ease = (lt, t0, a, b, d = .8) => a + (b - a) * E.io(K.seg(lt, t0, t0 + d));
const card = (c, t, lt, o = {}) => K.card(c, t, lt, Object.assign({}, o, { px: Math.min(48, o.px ?? 42), until: o.until ?? (o.at ?? 0) + 3.6 }));
const dateTag = (c, s, x, y, lt, t0, px = 40, until = 99) => { const a = E.back(K.seg(lt, t0, t0 + .35)) * (1 - K.seg(lt, until - .3, until)); if (a <= 0) return; c.save(); c.translate(x, y); c.scale(a, a); c.rotate(-.03); c.font = `${px}px Anton`; const w = c.measureText(s).width + 36; c.fillStyle = '#f4ead2'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -w / 2, -px * .75, w, px * 1.5, 6); c.fill(); c.stroke(); txt(c, s, 0, 0, px, '#8a2a1a', 'center', 'Anton'); c.restore(); };
const dust = (c, lt, n, col, x0, w, y0, h) => { for (let k = 0; k < n; k++) { const x = x0 + (k * 263 + lt * 14 * (1 + k % 3)) % w, y = y0 + (k * 151 + Math.sin(lt * .7 + k) * 40 + 4000) % h; c.fillStyle = `rgba(${col},${.12 + .1 * Math.sin(lt * 2 + k)})`; c.fillRect(x, y, 5, 5); } };
const tagAt = (c, x, y, text, lt, t0, col, until = 99) => { if (lt < t0 || lt > until) return; BE.tag(c, x, y, 1.4 * TW.pop(lt, t0) * (1 - K.seg(lt, until - .25, until)), text, col); };
// camera beats inside one shot: cam.beats = [[t0, {z,x,y}], ...] (t0 = seconds into the shot); each beat drifts on its own
const _camAt = K.camAt; K.camAt = (cam, u) => { const B = cam && cam.beats; if (!B) return _camAt(cam, u); const lt = u * cam.dur; let i = 0; while (i + 1 < B.length && lt >= B[i + 1][0]) i++; const t0 = B[i][0], t1 = i + 1 < B.length ? B[i + 1][0] : cam.dur; return _camAt(B[i][1], K.clamp((lt - t0) / Math.max(.1, t1 - t0))); };
const beats = (S, list) => { S.D.cam.beats = list; S.D.cam.dur = S.end - S.start; };
const swapPlate = (name, t0, t1 = 1e9) => (c, lt) => { if (lt >= t0 && lt < t1) c.drawImage(K.imgs[name], 0, 0, 2560, 1440); };
const hideOut = (o, lt, a, b = 1e9) => { if (lt < a || lt >= b) o.x = -9999; };
const badge = (al = 1) => (c, lt) => BE.badge(c, lt, { mode: 'gavel', alpha: al });
// gaming chair seen from the side (seat top at y = hipY), base on the floor fl; back on the left when the sitter faces right
const gchair = (c, x, hipY, fl, dir = 1) => { c.save(); c.strokeStyle = INK; c.lineWidth = 5; c.fillStyle = '#1e1a26'; c.save(); c.translate(x - dir * 70, hipY); c.rotate(-dir * .12); rr(c, -34, -330, 68, 330, 26); c.fill(); c.stroke(); c.fillStyle = '#e0407a'; rr(c, -14, -300, 28, 260, 12); c.fill(); c.restore();
  c.fillStyle = '#26222e'; rr(c, x - 100, hipY - 4, 200, 34, 12); c.fill(); c.stroke(); c.fillStyle = '#3a3644'; c.fillRect(x - 8, hipY + 30, 16, fl - hipY - 44); c.strokeRect(x - 8, hipY + 30, 16, fl - hipY - 44);
  c.beginPath(); c.moveTo(x - 90, fl - 4); c.lineTo(x, fl - 18); c.lineTo(x + 90, fl - 4); c.lineWidth = 9; c.strokeStyle = '#2a2632'; c.stroke(); c.fillStyle = '#111'; for (const d of [-90, 0, 90]) { c.beginPath(); c.arc(x + d, fl - 2, 9, 0, 7); c.fill(); } c.restore(); };
const officeChair = (c, x, hipY, fl, dir = -1) => { c.save(); c.strokeStyle = INK; c.lineWidth = 5; c.fillStyle = '#18181e'; c.save(); c.translate(x - dir * 64, hipY); rr(c, -30, -280, 60, 290, 20); c.fill(); c.stroke(); c.restore(); rr(c, x - 90, hipY - 4, 180, 30, 10); c.fill(); c.stroke(); c.fillRect(x - 8, hipY + 26, 16, fl - hipY - 30); c.restore(); };
// burger-shaped pie (top view of a bun) with one slice for Jimmy: ang = slice angle in radians, pull = 0..1 slice pulled out
const burgerPie = (c, x, y, r, ang, pull, lt) => { c.save(); c.translate(x, y); c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.arc(8, 10, r, 0, 7); c.fill();
  const a0 = -Math.PI / 2, a1 = a0 + ang; c.fillStyle = '#d8913a'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, a1, a0 + Math.PI * 2); c.closePath(); c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke();
  c.strokeStyle = '#8a5020'; c.lineWidth = 3; for (const f of [.33, .66]) { const a = a1 + (Math.PI * 2 - ang) * f; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * r, Math.sin(a) * r); c.stroke(); }
  c.fillStyle = '#fbf0d0'; for (let k = 0; k < 16; k++) { const a = a1 + .2 + (Math.PI * 2 - ang - .4) * (k / 16), q = r * (.3 + .5 * ((k * 7) % 5) / 5); c.beginPath(); c.ellipse(Math.cos(a) * q, Math.sin(a) * q, 6, 3, a, 0, 7); c.fill(); }
  const am = a0 + ang / 2, px = Math.cos(am) * 40 * pull, py = Math.sin(am) * 40 * pull; c.translate(px, py); c.fillStyle = '#2f7ae0'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r * 1.04, a0, a1); c.closePath(); c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke();
  txt(c, 'JIMMY', Math.cos(am) * r * .6, Math.sin(am) * r * .6, 30, '#fff', 'center', 'Anton'); c.restore(); };
const folder = (c, x, y, s, label, grey = 0) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = grey ? '#9a958c' : '#d8b66a'; c.strokeStyle = INK; c.lineWidth = 4; rr(c, -60, -150, 50, 20, 6); c.fill(); c.stroke(); rr(c, -60, -140, 120, 140, 8); c.fill(); c.stroke();
  c.fillStyle = '#f6f2e6'; c.fillRect(-42, -118, 84, 30); c.strokeRect(-42, -118, 84, 30); txt(c, label, 0, -102, 22, INK, 'center', 'Anton'); c.restore(); };
const ytPlaque = (c, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#2a2a30'; c.strokeStyle = INK; c.lineWidth = 4; c.fillRect(-14, -30, 28, 30); c.strokeRect(-14, -30, 28, 30);
  const g = c.createLinearGradient(-60, -130, 60, -30); g.addColorStop(0, '#f4f6fa'); g.addColorStop(.5, '#aeb4c0'); g.addColorStop(1, '#e8ecf2'); c.fillStyle = g; rr(c, -60, -130, 120, 100, 12); c.fill(); c.stroke();
  c.fillStyle = '#d8302a'; rr(c, -30, -102, 60, 44, 12); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-8, -92); c.lineTo(12, -80); c.lineTo(-8, -68); c.fill(); c.restore(); };

window.SHOTS = [
  // 3.00 creator room: Jimmy at his desk shoves the deal away; types the 'bad deal' post; the brand account gets a padlock (THEIR CLAIM)
  { plate: 'creator_room', cam: { z: [1.35, 1.5], x: [1180, 1260], y: [960, 980] }, bed: [['hum_loop', .07], ['night_loop', .03]], light: { dir: 1, key: 'rgba(200,150,255,.16)' },
    init: S => { const tTw = at(S, 'twenty-three'), tOut = at(S, 'out.'), tPo = at(S, 'posts'), tBa = at(S, 'bad'), tCo = at(S, 'company'), tPw = at(S, 'passwords'), tLo = at(S, 'locked'), FL = 1250, s = 1.3, hipY = FL - 47.6 * s;
      beats(S, [[0, { z: [1.55, 1.7], x: [1300, 1380], y: [1010, 1020] }], [tPo - .1, { z: [1.85, 2.0], x: [1520, 1450], y: [920, 930] }], [tCo - .1, { z: [1.45, 1.6], x: [1000, 1080], y: [960, 960] }]]);
      S.D.live = [(c, lt) => { TW.glow(c, 1620, 900, 380, '120,170,255', .22 + .05 * Math.sin(lt * 11)); TW.glow(c, 800, 300, 500, '255,90,200', .12 + .04 * Math.sin(lt * 2)); dust(c, lt, 22, '220,180,255', 600, 1500, 300, 800);
          gchair(c, 1250, hipY, FL, 1);
          // desk + laptop + the deal paper
          c.save(); c.fillStyle = '#2a2230'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, 1420, 1030, 520, 30, 6); c.fill(); c.stroke(); c.fillRect(1440, 1060, 26, FL - 1060); c.strokeRect(1440, 1060, 26, FL - 1060); c.fillRect(1890, 1060, 26, FL - 1060); c.strokeRect(1890, 1060, 26, FL - 1060); c.restore();
          WN.laptop(c, 1700, 1030, .78, (cc, w, h) => { cc.fillStyle = '#16202e'; cc.fillRect(0, 0, w, h); if (lt > tBa) { cc.fillStyle = '#fff'; rr(cc, 20, 30, w - 40, 90, 8); cc.fill(); txt(cc, 'I signed a bad deal', w / 2, 75, 26, INK, 'center', 'Anton'); } else for (let k = 0; k < 5; k++) { cc.fillStyle = 'rgba(140,180,255,.4)'; cc.fillRect(20, 24 + k * 30, (k * 53 + lt * 60) % (w - 40), 10); } });
          const sl = E.io(K.seg(lt, tOut - .2, tOut + .5)), px = 1500 + sl * 300, pr = sl * .5; c.save(); c.translate(px, 1028); c.rotate(-.04 + pr * .3); c.globalAlpha = 1 - K.seg(lt, tOut + .4, tOut + .7); c.fillStyle = '#fbf8ee'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(-60, -8, 120, 8); c.strokeRect(-60, -8, 120, 8); c.restore(); }];
      S.D.figs = [{ x: 1250, y: FL, s, ...BE.JIMMY(), pose: 'sit', facing: 1, mood: 'angry', talk: [99, 99], anim: (o, lt) => { o.lean = 3 + Math.sin(lt * 1.3) * 2;
          if (lt > tOut - .5 && lt < tOut + .6) o.arms = () => ({ shR: 80, elR: -10, handR: 'open', shL: 20, elL: -40 });
          else if (lt > tPo - .3) { o.mood = lt > tCo ? 'smug' : 'neutral'; o.lean = 10; o.arms = () => ({ shR: 62 + 4 * Math.sin(lt * 18), elR: -40, shL: 58 + 4 * Math.sin(lt * 16 + 1), elL: -40 }); } } }];
      S.D.over = [badge(), (c, lt) => dateTag(c, '2023', 220, 110, lt, tTw, 46), (c, lt) => card(c, 'JIMMY WANTS OUT', lt, { at: tOut - .3, x: 520, y: 230, px: 44, rot: -2, bg: GOLD, until: tPo }),
        (c, lt) => { const a = TW.pop(lt, tBa - .2); if (lt < tPo || lt > tCo) return; TW.tweet(c, 560, 230, 700, 'Jimmy', 'I signed a bad deal.', 0, a * (1 - K.seg(lt, tCo - .3, tCo)), { tick: false, avCol: '#2f7ae0' }); },
        (c, lt) => card(c, "'A BAD DEAL'", lt, { at: tBa + .3, x: 460, y: 470, px: 46, rot: 2, bg: '#e2342e', color: '#fff', until: tCo }),
        (c, lt) => { if (lt < tCo - .2) return; const a = TW.pop(lt, tCo - .2); c.save(); c.translate(560, 400); c.scale(a, a); c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, -262, -142, 540, 300, 20); c.fill(); c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -270, -150, 540, 300, 20); c.fill(); c.stroke();
          c.fillStyle = '#d8913a'; c.beginPath(); c.arc(-190, -70, 48, 0, 7); c.fill(); c.stroke(); txt(c, 'BEAST BURGER', -120, -82, 40, INK, 'left', 'Anton'); txt(c, 'brand account', -120, -40, 24, '#666', 'left', 'Oswald');
          c.fillStyle = '#eef0f4'; rr(c, -230, 20, 460, 70, 12); c.fill(); c.stroke(); const n = Math.floor(K.seg(lt, tPw - .3, tPw + .9) * 10); txt(c, 'PASSWORD: ' + '•'.repeat(Math.max(1, n)), -205, 56, 32, INK, 'left', 'Anton');
          const lk = K.seg(lt, tLo, tLo + .25); if (lk > 0) { c.fillStyle = `rgba(30,20,20,${.45 * lk})`; rr(c, -270, -150, 540, 300, 20); c.fill(); const dy = (1 - E.out(lk)) * -200; TW.lock(c, 150, 40 + dy, 1.2, 0, '#e8b84a'); } c.restore(); },
        (c, lt) => tagAt(c, 560, 600, 'THEIR CLAIM', lt, tCo + .2)];
      S.D.sfx = [[tTw, 'pop', .2], [tOut - .1, 'paper', .35], [tOut + .1, 'whoosh_soft', .2], [tPo - .1, 'whoosh', .25], [tPo + .2, 'typing', .3], [tBa, 'pop', .3], [tCo - .1, 'whoosh_soft', .25], [tPw - .2, 'typing', .3], [tLo, 'thud', .4], [tLo + .05, 'stamp', .3]]; } },

  // 3.01 boardroom: the meeting with Robert Earl; Jimmy bangs a clothes hanger on the table; cut-in: witness box quote
  { plate: 'boardroom', cam: { z: [1.4, 1.55], x: [1250, 1330], y: [900, 910] }, bed: [['city_loop', .05], ['hum_loop', .05]], light: { dir: -1, key: 'rgba(170,190,255,.14)' },
    init: S => { const tTh = at(S, 'meeting'), tRo = at(S, 'Robert'), tPl = at(S, 'Planet'), tCl = at(S, 'clothes'), tHa = at(S, 'hanger.'), tCt = at(S, 'court'), tSa = at(S, 'sadly'), FL = 1340, s = 1.3, bang = tHa + .05;
      beats(S, [[0, { z: [1.55, 1.7], x: [1300, 1380], y: [960, 970] }], [tCl - .3, { z: [1.8, 1.95], x: [1300, 1360], y: [960, 970] }], [tCt - .05, { z: [1.7, 1.86], x: [1330, 1400], y: [990, 1000] }]]);
      const bump = lt => Math.max(0, Math.exp(-(lt - bang) * 7) * Math.sin(Math.max(0, lt - bang) * 30)) * (lt > bang ? 1 : 0);
      S.D.live = [(c, lt) => { TW.glow(c, 620, 340, 160, '255,250,220', .25); dust(c, lt, 18, '200,210,255', 500, 1600, 300, 700); if (lt < tCt) officeChair(c, 1760, FL - 50 - 47.6 * s, FL, -1); },
        swapPlate('courtroom2', tCt), (() => { const set = SET3({ clerk: { x: 760, y: 1000, s: .85 } }); return (c, lt, u) => { if (lt >= tCt) BE.courtSet(c, lt, u, S, set); }; })(), (c, lt) => { if (lt >= tCt) { TW.glow(c, 1450, 880, 500, '255,220,170', .18); dust(c, lt, 20, '255,230,200', 900, 1200, 500, 600); } }];
      let showH = false;
      S.D.figs = [{ x: 900, y: FL, s, ...BE.JIMMY(), pose: 'stand', facing: 1, mood: 'angry', anim: (o, lt) => { hideOut(o, lt, 0, tCt); showH = lt > tCl - .7; o.lean = Math.sin(lt * 1.5) * 2;
          if (lt > tCl - .6 && lt < bang) o.arms = () => ({ shR: 150, elR: -30, shL: 10, elL: -20 }); else if (lt >= bang) { o.arms = () => ({ shR: 55, elR: -15, shL: 10, elL: -20 }); o.lean = 8; } },
          hold: { near: (c, t) => { if (showH) BE.hanger(c, 0, 26, 1, 0); } } },
        { x: 1760, y: FL - 50, s, ...BE.EARL(), pose: 'sit', facing: -1, mood: 'neutral', anim: (o, lt) => { hideOut(o, lt, 0, tCt); o.lean = 2 + Math.sin(lt * 1.2) * 1.5; if (lt > bang) { o.lean = -14 + 6 * K.seg(lt, bang + .8, bang + 2); o.mood = 'worried'; } } },
        { x: 1500, y: 1290, s: 1.3, ...BE.JIMMY('court'), pose: 'sit', facing: -1, mood: 'sad', talk: [99, 99], anim: (o, lt) => { hideOut(o, lt, tCt); o.lean = 4 + Math.sin(lt * 1.3) * 2; } }];
      S.D.front = [(c, lt) => { if (lt >= tCt) { BE.witnessBox(c, 1500, 1290, 1.3); return; } const j = bump(lt) * 26;
          c.save(); c.fillStyle = '#5a3a24'; c.strokeStyle = INK; c.lineWidth = 6; rr(c, 450, 1205, 1700, 40, 8); c.fill(); c.stroke(); c.fillStyle = '#3a2416'; c.fillRect(480, 1245, 1640, 260); c.strokeRect(480, 1245, 1640, 260); c.fillStyle = 'rgba(255,255,255,.07)'; c.fillRect(470, 1209, 1660, 8);
          [[1150, -.05], [1260, .08], [1400, -.02], [1520, .1]].forEach(([x, r], k) => { c.save(); c.translate(x, 1205 - j * (1 + k % 2 * .6)); c.rotate(r + j * .01 * (k - 1.5)); c.fillStyle = '#fbf8ee'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(-55, -7, 110, 7); c.strokeRect(-55, -7, 110, 7); c.restore(); });
          c.fillStyle = '#cfe4f0'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(1640, 1165 - j * .8, 26, 40); c.strokeRect(1640, 1165 - j * .8, 26, 40); c.restore();
          if (lt > bang && lt < bang + .5) { c.save(); c.strokeStyle = '#fff'; c.lineWidth = 6; for (let k = 0; k < 6; k++) { const a = -Math.PI + k * Math.PI / 5; c.beginPath(); c.moveTo(1130 + Math.cos(a) * 60, 1195 + Math.sin(a) * 40); c.lineTo(1130 + Math.cos(a) * 110, 1195 + Math.sin(a) * 75); c.stroke(); } c.restore(); } }];
      S.D.over = [(c, lt) => badge(lt < tCt ? 1 : 1)(c, lt), (c, lt) => { if (lt < tCt) BE.nameTile(c, lt, 'ROBERT EARL (VDC)', tRo, 'FOUNDER, VIRTUAL DINING CONCEPTS'); },
        (c, lt) => card(c, 'THE MAN BEHIND PLANET HOLLYWOOD', lt, { at: tPl - .2, x: 640, y: 190, px: 38, rot: -2, bg: GOLD, until: tCl - .3 }),
        (c, lt) => card(c, 'THE CLOTHES HANGER', lt, { at: tHa - .1, x: 1240, y: 170, px: 48, rot: 2, bg: '#e2342e', color: '#fff', until: tCt }),
        (c, lt) => { if (lt > tCt) EK.quote(c, 560, 300, 720, 'SADLY, I DO REMEMBER THAT', K.seg(lt, tSa - .2, tSa + .3), { who: 'JIMMY, IN COURT' }); }, (c, lt) => tagAt(c, 560, 460, 'IN COURT', lt, tCt + .2)];
      S.D.sfx = [[tTh, 'door_slam', .2], [tRo, 'whoosh_soft', .2], [tPl, 'pop', .2], [tCl - .5, 'whoosh', .25], [bang, 'hit', .5], [bang + .02, 'thud', .45], [bang + .1, 'paper', .3], [tCt - .05, 'whoosh', .3], [tSa, 'paper', .3]]; } },

  // 3.02 law office: Jimmy signs the lawsuit; it slides to his lawyer; the wishlist ticks off
  { plate: 'law_office', cam: { z: [1.3, 1.45], x: [1250, 1330], y: [960, 980] }, bed: [['office_loop', .05], ['hum_loop', .04]], light: { dir: 1, key: 'rgba(255,225,170,.18)' },
    init: S => { const tJu = at(S, 'July'), tSu = at(S, 'sued.'), tWa = at(S, 'wanted'), L = [['END THE DEAL', at(S, 'ended')], ['HIS FACE OFF THE BAGS', at(S, 'face')], ['ROYALTIES HE SAYS ARE OWED', at(S, 'royalties')], ['DAMAGES FOR HIS REPUTATION', at(S, 'damages')]], FL = 1330, DT = 1048;
      beats(S, [[0, { z: [1.3, 1.46], x: [1220, 1300], y: [960, 975] }], [tWa - .1, { z: [1.7, 1.86], x: [1660, 1730], y: [900, 910] }]]);
      const slide = lt => E.io(K.seg(lt, tSu, tSu + .8)); let showDoc = false;
      S.D.live = [(c, lt) => { TW.glow(c, 1580, 950, 240, '255,230,150', .3 + .03 * Math.sin(lt * 3)); TW.glow(c, 2100, 500, 600, '220,240,255', .14); dust(c, lt, 22, '255,240,210', 500, 1700, 350, 700);
          const x = 930 + slide(lt) * 560; if (lt < tSu + .8) { c.save(); c.translate(x, DT - 2); c.fillStyle = '#fbf8ee'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(-70, -10, 140, 10); c.strokeRect(-70, -10, 140, 10); c.restore(); }
          if (lt < tSu + .1) { const w = 60 * K.seg(lt, tJu, tSu); c.strokeStyle = '#1a3a9a'; c.lineWidth = 3; c.beginPath(); for (let k = 0; k <= w; k += 4) c.lineTo(900 + k, DT - 14 - Math.sin(k * .4) * 4); c.stroke(); } }];
      S.D.figs = [{ x: 700, y: FL, s: 1.3, ...BE.JIMMY(), pose: 'stand', facing: 1, mood: 'angry', anim: (o, lt) => { o.lean = 6 + Math.sin(lt * 1.4) * 2; if (lt > tJu - .3 && lt < tSu + .3) o.arms = () => ({ shR: 70 + 3 * Math.sin(lt * 14), elR: -30, shL: 10, elL: -20 }); else if (lt > tSu + .3) { o.pose = 'think'; o.mood = 'neutral'; } },
          hold: { near: (c, t) => { c.fillStyle = '#1a1a22'; c.fillRect(-3, 0, 6, 46); } } },
        { x: 1960, y: FL, s: 1.26, ...BE.LAWYER(1), pose: 'stand', facing: -1, mood: 'neutral', talk: [99, 99], anim: (o, lt) => { showDoc = lt > tSu + .8; o.lean = Math.sin(lt * 1.2) * 2; if (lt > tSu + .8) { o.arms = () => ({ shR: 50, elR: -90, shL: 45, elL: -95 }); o.mood = 'smug'; } },
          hold: { near: (c, t) => { if (!showDoc) return; c.fillStyle = '#fbf8ee'; c.strokeStyle = INK; c.lineWidth = 3; c.fillRect(-10, -10, 90, 110); c.strokeRect(-10, -10, 90, 110); c.fillStyle = '#c8262e'; c.fillRect(0, 2, 70, 14); c.fillStyle = '#aaa'; for (let k = 0; k < 5; k++) c.fillRect(0, 28 + k * 13, 70, 4); } } }];
      S.D.over = [badge(), (c, lt) => dateTag(c, 'JULY 2023', 240, 110, lt, tJu, 44), (c, lt) => card(c, 'JIMMY SUES', lt, { at: tSu - .1, x: 560, y: 240, px: 48, rot: -2, bg: '#e2342e', color: '#fff', until: tWa + .2 }),
        (c, lt) => { const a = E.out(K.seg(lt, tWa - .3, tWa + .1)); if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(-(1 - a) * 200, 0); c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, 132, 202, 700, 440, 16); c.fill(); c.fillStyle = '#fbf8ee'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, 120, 190, 700, 440, 16); c.fill(); c.stroke();
          txt(c, 'WHAT HE ASKED FOR', 470, 245, 42, '#8a2a1a', 'center', 'Anton'); c.fillStyle = '#ccc'; c.fillRect(160, 280, 620, 3);
          L.forEach(([s, t0], i) => { const y = 330 + i * 80, u = K.seg(lt, t0 - .2, t0 + .2); c.strokeStyle = INK; c.lineWidth = 4; rr(c, 160, y - 24, 48, 48, 8); c.stroke(); c.globalAlpha = a * (.35 + .65 * u); txt(c, s, 230, y + 2, 34, INK, 'left', 'Anton'); c.globalAlpha = a;
            const k = K.seg(lt, t0, t0 + .25); if (k > 0) { c.strokeStyle = '#2a9a4a'; c.lineWidth = 9; c.beginPath(); c.moveTo(168, y); c.lineTo(168 + 14 * Math.min(1, k * 2), y + 14 * Math.min(1, k * 2)); if (k > .5) c.lineTo(182 + 30 * (k - .5) * 2, y + 14 - 36 * (k - .5) * 2); c.stroke(); } }); c.restore(); }];
      S.D.sfx = [[tJu, 'pop', .2], [tJu + .3, 'scrape', .15], [tSu, 'paper', .4], [tSu + .3, 'whoosh_soft', .2], [tWa - .2, 'whoosh', .25], ...L.map(([, t]) => [t + .05, 'tick', .35])]; } },

  // 3.03 courtroom (wide): their lawyer slams a thick folder stack; the burger pie (Jimmy's slice grabs bigger, snaps back);
  // the burger goes in the bin; countersuit counter $100M (THEIR CLAIM) -> $270M+ (THEIR EXPERTS' ESTIMATE)
  { plate: 'courtroom2', cam: { z: [1.3, 1.44], x: [1250, 1330], y: [950, 960] }, bed: [['crowd_loop', .04], ['hum_loop', .05]], light: { dir: -1, key: 'rgba(200,220,255,.14)' },
    init: S => { const tHi = at(S, 'hit'), tSt = at(S, 'story'), tBi = at(S, 'bigger'), tDi = at(S, "didn't"), tTr = at(S, 'trashed'), tFo = at(S, 'force'), tCo = at(S, 'countersuit'), tHu = at(S, 'hundred'), tTri = at(S, 'trial'), tSe = at(S, 'seventy'), FL = 1330;
      beats(S, [[0, { z: [1.3, 1.45], x: [1180, 1260], y: [950, 960] }], [tSt - .1, { z: [1.7, 1.86], x: [1760, 1820], y: [980, 970] }], [tCo - .1, { z: [1.42, 1.58], x: [880, 960], y: [950, 960] }]]);
      const ang = lt => (60 + 80 * E.out(K.seg(lt, tBi - .1, tBi + .5)) - 80 * E.back(K.seg(lt, tDi, tDi + .4))) * Math.PI / 180;
      const fall = lt => K.seg(lt, tTr, tTr + .6), set = SET3();
      S.D.live = [(c, lt, u) => BE.courtSet(c, lt, u, S, set), (c, lt) => { TW.glow(c, 1280, 380, 500, '255,240,210', .12); dust(c, lt, 24, '230,220,200', 300, 2000, 300, 800); BE.evidence(c, 1050, FL, 1.2);
          // easel board with the burger pie
          c.save(); c.strokeStyle = INK; c.lineWidth = 6; c.fillStyle = '#5a3a24'; c.fillRect(1410, 1060, 18, FL - 1060); c.strokeRect(1410, 1060, 18, FL - 1060); c.fillRect(1672, 1060, 18, FL - 1060); c.strokeRect(1672, 1060, 18, FL - 1060);
          c.fillStyle = '#fbf8ee'; rr(c, 1370, 780, 360, 300, 10); c.fill(); c.stroke(); txt(c, 'THE SPLIT', 1550, 812, 28, INK, 'center', 'Anton'); burgerPie(c, 1550, 945, 105, ang(lt), K.seg(lt, tBi - .1, tBi + .3) * (1 - K.seg(lt, tDi, tDi + .3)), lt);
          if (lt > tDi) { const k = E.back(K.seg(lt, tDi + .2, tDi + .5)); c.save(); c.translate(1550, 945); c.scale(k * .7, k * .7); c.strokeStyle = '#d8302a'; c.lineWidth = 16; c.beginPath(); c.moveTo(-90, -90); c.lineTo(90, 90); c.moveTo(90, -90); c.lineTo(-90, 90); c.stroke(); c.restore(); } c.restore();
          // bin + falling burger
          c.save(); c.fillStyle = '#6a7078'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(1840, FL - 170); c.lineTo(1990, FL - 170); c.lineTo(1975, FL); c.lineTo(1855, FL); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#4a5058'; c.fillRect(1832, FL - 182, 166, 16); c.strokeRect(1832, FL - 182, 166, 16); c.restore();
          if (lt > tTr - .3) { const u = fall(lt), x = 1650 + 265 * u, y = 1060 - 160 * Math.sin(u * Math.PI) + (FL - 170 - 1060) * u * u; if (u < 1) BE.burger(c, x, y, 1.8, 1); }
          if (lt > tFo - .2) { const a = TW.pop(lt, tFo - .2); c.save(); c.translate(1915, 760); c.scale(a * .8, a * .8); c.fillStyle = '#2a9a4a'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -90, -36, 180, 72, 10); c.fill(); c.stroke(); txt(c, 'EXIT ➜', 0, 3, 40, '#fff', 'center', 'Anton'); c.restore(); } }];
      S.D.figs = [{ x: 780, y: FL, s: 1.3, ...BE.LAWYER(0), pose: 'stand', facing: 1, mood: 'angry', walk: { x0: 300, x1: 780, t0: 0, dur: 1.2 }, talk: [99, 99], anim: (o, lt) => { o.lean = Math.sin(lt * 1.3) * 2; if (lt > tHi - .3 && lt < tHi + .5) o.arms = () => ({ shR: 80, elR: -20, shL: 75, elL: -25 }); if (lt > tCo) { o.pose = 'point'; o.mood = 'smug'; } } },
        { x: 2250, y: 1290, s: 1.2, ...BE.JIMMY('court'), pose: 'sit', facing: -1, mood: 'worried', talk: [99, 99], anim: (o, lt) => { o.lean = 3 + Math.sin(lt * 1.2) * 2; if (lt > tBi && lt < tDi) o.mood = 'smug'; if (lt > tTr) o.mood = 'angry'; } }];
      S.D.front = [(c, lt) => { PR.folders(c, 1050, FL - 150 * 1.2, 2.2, 9, tHi, lt); BE.witnessBox(c, 2250, 1290, 1.2); }];
      S.D.over = [badge(), (c, lt) => tagAt(c, 420, 150, 'THEIR CLAIM', lt, tHi + .2, 'amber', tSt), (c, lt) => card(c, 'THEY HIT BACK', lt, { at: tHi - .2, x: 460, y: 240, px: 48, rot: -2, bg: '#e2342e', color: '#fff', until: tSt }),
        (c, lt) => tagAt(c, 420, 150, 'THEIR STORY', lt, tSt, 'amber', tCo), (c, lt) => card(c, 'A BIGGER SLICE?', lt, { at: tBi - .1, x: 420, y: 250, px: 44, rot: 2, bg: GOLD, until: tTr }), (c, lt) => card(c, 'TRASHED THE FOOD TO GET OUT', lt, { at: tTr, x: 520, y: 250, px: 38, rot: -2, bg: GOLD, until: tCo }),
        (c, lt) => { if (lt < tCo - .1) return; const a = E.out(K.seg(lt, tCo - .1, tCo + .3)); c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(10,8,6,.72)'; rr(c, 360, 90, 800, 150, 20); c.fill(); c.strokeStyle = '#f2c14a'; c.lineWidth = 4; c.stroke();
          const v = 1e8 * E.out(K.seg(lt, tHu - .2, tHu + 1)) + 1.7e8 * E.io(K.seg(lt, tSe - .4, tSe + .8)); JD.counter(c, 760, 165, 96, Math.round(v / 1e6) * 1e6, '$'); if (lt > tSe + .8) txt(c, '+', 1130, 160, 80, '#f2c14a', 'center', 'Anton'); c.restore(); },
        (c, lt) => tagAt(c, 760, 285, 'THEIR CLAIM', lt, tHu, 'amber', tTri), (c, lt) => tagAt(c, 760, 285, "THEIR EXPERTS' ESTIMATE", lt, tTri + .2, 'blue')];
      S.D.sfx = [[.1, 'footsteps', .3], [tHi, 'thud', .45], [tHi + .2, 'paper', .3], [tSt - .1, 'whoosh', .25], [tBi, 'pop', .3], [tDi, 'hit', .3], [tTr, 'whoosh_soft', .25], [tTr + .6, 'thud', .35], [tFo, 'pop', .25], [tCo - .1, 'whoosh', .3], [tHu, 'coins', .3], [tHu + .2, 'tick', .2], [tSe - .3, 'riser', .2], [tSe + .3, 'coins_cascade', .3], [tSe + .8, 'stamp', .3]]; } },

  // 3.04 courtroom (left, warm): six claim folders; appeals stamps DISMISSED on three; the other three hop on to the witness box
  { plate: 'courtroom2', cam: { z: [1.5, 1.64], x: [820, 900], y: [1000, 990] }, bed: [['hum_loop', .06], ['tension', .03]], light: { dir: 1, key: 'rgba(255,210,150,.18)' },
    init: S => { const tMa = at(S, 'May'), tAp = at(S, 'appeals'), tTh = at(S, 'three'), tBu = at(S, 'But'), tMai = at(S, 'main'), tWi = at(S, 'witness'), FL = 1330, ST = [tTh, tTh + .4, tTh + .8];
      beats(S, [[0, { z: [1.5, 1.66], x: [820, 900], y: [1090, 1080] }], [tBu - .1, { z: [1.4, 1.56], x: [1250, 1500], y: [980, 990] }]]);
      const X0 = [420, 580, 740, 900, 1060, 1220], set = SET3({ clerk: { x: 760, y: 1000, s: .85 } });
      S.D.live = [(c, lt, u) => BE.courtSet(c, lt, u, S, set), (c, lt) => { TW.glow(c, 900, 500, 700, '255,200,140', .16 + .03 * Math.sin(lt * 1.5)); dust(c, lt, 26, '255,220,180', 200, 2000, 300, 800); }];
      S.D.figs = [{ x: 1900, y: 1290, s: 1.25, ...BE.JIMMY('court'), pose: 'sit', facing: -1, mood: 'neutral', talk: [99, 99], anim: (o, lt) => { o.lean = 3 + Math.sin(lt * 1.2) * 2; if (lt > tTh) o.mood = 'happy'; if (lt > tMai) o.mood = 'worried'; } }];
      S.D.front = [(c, lt) => { X0.forEach((x0, i) => { if (i < 3) { const st = ST[i], g = K.seg(lt, st + .3, st + 1); c.save(); c.translate(x0, FL); c.rotate(-g * .25 * (i % 2 ? -1 : 1)); c.globalAlpha = 1 - .5 * g; folder(c, 0, 0, 1.15, 'CLAIM', g > 0); c.restore();
            if (lt > st - .05) LJ.stamp(c, x0, FL - 80, .5, 'OUT', '#d8302a', K.clamp((lt - st) / .3)); }
          else { const hop = K.seg(lt, tBu + (i - 3) * .15, tWi + .4), x = x0 + hop * 300, y = FL - Math.abs(Math.sin(hop * Math.PI * 6)) * 60 * (hop > 0 && hop < 1); folder(c, x, y, 1.15, 'CLAIM'); } });
          BE.witnessBox(c, 1900, 1290, 1.25); }];
      S.D.over = [badge(), (c, lt) => dateTag(c, 'MAY 2025', 240, 110, lt, tMa, 44), (c, lt) => card(c, 'APPEALS COURT', lt, { at: tAp - .1, x: 600, y: 230, px: 44, rot: -2, bg: GOLD, until: tBu }), (c, lt) => card(c, '3 CLAIMS DISMISSED', lt, { at: ST[2] + .3, x: 1250, y: 200, px: 44, rot: 2, bg: '#e2342e', color: '#fff', until: tBu + .5 }),
        (c, lt) => card(c, 'THE MAIN FIGHT CARRIES ON', lt, { at: tMai - .1, x: 620, y: 220, px: 42, rot: -2, bg: GOLD, until: 99 })];
      S.D.sfx = [[tMa, 'pop', .2], [tAp + .2, 'hit', .4], ...ST.map(t => [t + .05, 'stamp', .45]), [tBu, 'whoosh_soft', .2], [tBu + .2, 'footsteps', .3], [tMai, 'drum', .25], [tWi, 'thud', .25]]; } },

  // 3.05 courtroom (right, cool): play-button trophy grows x10; the lawyer points: where's the damage?; Jimmy: 'I'm not aware of any'
  { plate: 'courtroom2', cam: { z: [1.45, 1.6], x: [1150, 1230], y: [960, 970] }, bed: [['crowd_loop', .03], ['hum_loop', .06]], light: { dir: -1, key: 'rgba(180,210,255,.16)' },
    init: S => { const tSh = at(S, 'sharpest'), tGr = at(S, 'grew'), tTe = at(S, 'ten'), tWh = at(S, "where's"), tAs = at(S, 'Asked'), tDe = at(S, 'deals'), tNo = at(S, 'not'), FL = 1330;
      beats(S, [[0, { z: [1.45, 1.6], x: [1150, 1230], y: [960, 970] }], [tWh - .1, { z: [1.7, 1.86], x: [900, 980], y: [930, 940] }], [tAs - .1, { z: [1.75, 1.92], x: [1320, 1390], y: [1000, 1010] }]]);
      const gro = lt => 1 + 3 * E.back(K.seg(lt, tTe - .1, tTe + .7)), set = SET3({ bench: { x: 1280, y: 960, s: .85, judge: false } }); // judge's chair empty here: the cards sit where her face would be
      S.D.live = [(c, lt, u) => BE.courtSet(c, lt, u, S, set), (c, lt) => { TW.glow(c, 1300, 700, 700, '170,200,255', .14 + .03 * Math.sin(lt * 2)); dust(c, lt, 24, '210,225,255', 300, 2000, 300, 800); BE.evidence(c, 1150, FL, 1.2);
          const g = gro(lt); TW.glow(c, 1150, FL - 180 - 60 * g, 120 * g, '255,255,255', .18 * (g - 1) / 3); ytPlaque(c, 1150, FL - 180, .6 * g); }];
      S.D.figs = [{ x: 780, y: FL, s: 1.3, ...BE.LAWYER(0), pose: 'stand', facing: 1, mood: 'smug', talk: [99, 99], anim: (o, lt) => { o.lean = Math.sin(lt * 1.3) * 2; if (lt > tSh && lt < tWh) o.pose = 'present'; if (lt >= tWh && lt < tAs) { o.pose = 'shrug'; } if (lt >= tAs) { o.pose = 'point'; o.mood = 'neutral'; } } },
        { x: 1750, y: 1290, s: 1.25, ...BE.JIMMY('court'), pose: 'sit', facing: -1, mood: 'neutral', talk: [99, 99], anim: (o, lt) => { o.lean = 3 + Math.sin(lt * 1.2) * 2; if (lt > tDe) o.mood = 'worried'; if (lt > tNo) o.mood = 'neutral'; } }];
      S.D.front = [(c, lt) => BE.witnessBox(c, 1750, 1290, 1.25)];
      S.D.over = [badge(), (c, lt) => tagAt(c, 400, 150, 'THEIR CLAIM', lt, tSh, 'amber', tAs), (c, lt) => card(c, 'THEIR SHARPEST ARGUMENT', lt, { at: tSh - .1, x: 480, y: 240, px: 40, rot: -2, bg: GOLD, until: tTe }),
        (c, lt) => { const a = TW.pop(lt, tTe); if (lt < tTe || lt > tWh) return; c.save(); c.translate(1420, 230); c.scale(a, a); c.rotate(.06); c.fillStyle = '#d8302a'; c.strokeStyle = INK; c.lineWidth = 5; rr(c, -110, -60, 220, 120, 16); c.fill(); c.stroke(); txt(c, '×10', 0, 4, 84, '#fff', 'center', 'Anton'); c.restore(); },
        (c, lt) => card(c, 'HIS CHANNEL: ~10× BIGGER', lt, { at: tGr, x: 560, y: 370, px: 40, rot: 2, bg: '#f6eedc', until: tWh }),
        (c, lt) => card(c, "SO WHERE'S THE DAMAGE?", lt, { at: tWh - .1, x: 1200, y: 200, px: 46, rot: -2, bg: '#e2342e', color: '#fff', until: tAs }),
        (c, lt) => card(c, 'LOST ANY DEALS?', lt, { at: tAs, x: 560, y: 200, px: 44, rot: -2, bg: GOLD, until: tNo - .1 }),
        (c, lt) => { if (lt > tNo - .3) EK.quote(c, 930, 230, 720, "I'M NOT AWARE OF ANY", K.seg(lt, tNo - .3, tNo + .2), { who: 'JIMMY, IN COURT' }); }, (c, lt) => tagAt(c, 930, 370, 'IN COURT', lt, tNo)];
      S.D.sfx = [[tSh, 'whoosh_soft', .2], [tGr, 'pop', .2], [tTe, 'riser', .2], [tTe + .4, 'chime', .3], [tWh - .1, 'whoosh', .25], [tWh + .3, 'drum', .2], [tAs - .1, 'whoosh', .25], [tDe, 'tick', .2], [tNo - .2, 'paper', .3], [tNo + .4, 'swell', .15]]; } },
];
