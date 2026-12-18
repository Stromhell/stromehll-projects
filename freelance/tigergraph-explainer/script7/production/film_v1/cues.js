// Script 7 scene cues v1. Paths like '8.0.0.1' are the storyboard frame's element tree (child index of .W, net at 0).
// Every cue is a film time taken from the voice-over word times: h.at('word', nth, offset).
(function () {
  const F = window.FILM, sc = F.scene;
  const seq = (n, f) => { for (let k = 0; k < n; k++) f(k); };

  sc('f01', h => { const neo = h.t0 - .12, amz = h.at('amazon', 0, -.1), tg = h.at('tiger', 0, -.1), ch = h.at('choosing'), now = h.at('now'), so = h.at('so');
    seq(7, k => { h.inn(h.c(k + 1), .15 + k * .13, {z: -700, y: 30, s: .6, d: 1.3, f: 0}); h.float(h.c(k + 1), .6, 9, {ax: 16, az: 60, sp: .55 + k * .05}); });
    [[8, neo, -240], [9, amz, 240], [10, tg, 0]].forEach(([p, t, x]) => { h.inn(h.c(p), t - .15, {x, y: 40, z: -520, s: .7, d: 1, e: 'back.out(1.3)', f: 0}); h.float(h.c(p), t + .6, 7, {ax: 12, az: 46, sp: .6}); h.sfx(t, 'pop'); });
    h.inn(h.c(11), ch - .5, {z: -600, y: 0, f: 0}); h.inn(h.c(12), ch - .35, {z: -600, y: 0, f: 0}); h.float(h.c(11), ch, 8, {ax: 18, az: 70, sp: .5}); h.float(h.c(12), ch, 8, {ax: 18, az: 70, sp: .56});
    h.inn(h.c(14), ch - .15, {y: 20, z: 0, s: 1, f: 0}); h.kin(h.c(13), ch + .05, {gap: .13}); h.sfx(ch, 'sweep');
    h.cam(0, 425, 444, 470); h.cam(neo + .5, 430, 444, 520); h.cam(amz + .35, 1480, 445, 500); h.cam(tg + .45, 961, 337, 540); h.cam(ch + 1, 960, 520, 30, 3, 0); h.cam(now + 1.3, 960, 470, 150, 9, -2); h.cam(so + 1.3, 900, 500, -140, -7, 2); h.cam(h.E, 960, 520, 200, -2, 0); });

  sc('f02', h => { const st = h.at('start'), nt = h.at('not'), bf = h.at('before');
    seq(5, k => { h.inn(h.c(k + 1), h.t0 - .3 + k * .07, {z: -500, y: 0, s: .8, d: 1.2, f: 0}); h.float(h.c(k + 1), h.t0 + .1, 6, {az: 30, sp: .5}); });
    h.kin(h.c(7), st - .05, {gap: .16}); h.kin(h.c(8), nt - .05, {gap: .14}); h.wipe(h.c(6), nt + .3, {d: .9}); h.sfx(nt + .3, 'sweep'); h.sfx(st, 'tick');
    h.cam(h.A, 960, 470, -40, -3, 0); h.cam(nt + .9, 960, 520, 300, 3, -2); h.cam(bf + 1.4, 960, 500, 200, -2, 1); h.cam(h.E, 960, 500, 110, 0, 0); });

  sc('f03', h => { const T = [h.at('deep', 0, -.35), h.at('big', 0, -.35), h.at('models', 0, -.5), h.at('who', 0, -.1), h.at('security', 0, -.55)], F = [[1150, 900], [1160, 720], [1170, 572], [1175, 448], [1180, 342]];
    h.kin(h.c(6), h.t0 - .2, {gap: .12});
    T.forEach((t, k) => { const c = h.c(k + 1); h.inn(c, t, {y: 190, z: -160, s: .8, d: 1, e: 'back.out(1.25)', f: 4}); h.pop(c.querySelector('.disc'), t + .3); h.sfx(t + .15, 'pop'); h.cam(t + 1.1, F[k][0] - 60, (F[0][1] + F[k][1]) / 2 - 30, [300, 250, 150, 70, 0][k], [5, -4, 5, -4, 3][k], 0); });
    h.cam(h.A, 860, 760, 0, -4, 3); h.cam(h.E, 920, 600, -90, 3, 0); });

  sc('f04', h => { const pf = h.at('start'), ev = h.at('every'), mo = h.at('most', 1), si = h.at('simple'), sm = h.at('small'), scr = h.c(1), bars = [...h.c('1.0.1').children];
    h.inn(h.c(6), h.t0 - .25, {y: 20, z: 0, s: 1, f: 0}); h.kin(h.c(4), h.t0 - .1, {gap: .22});
    h.inn(scr, pf - 1.15, {x: 260, y: 60, z: -500, r: -24, d: 1.3, f: 4}); h.sfx(pf - .95, 'pop');
    h.fade(h.c('1.0.0.0'), pf + .2); bars.forEach((b, k) => { b._a = 1; b.style.transformOrigin = '50% 100%'; h.fromTo(b, {scaleY: 0}, {scaleY: 1, duration: .7, ease: 'back.out(1.4)'}, ev + k * .11); h.sfx(ev + k * .11, 'tick', .6); });
    h.pop(h.c('1.0.0.1'), h.at('fast', 0, -.1)); h.sfx(h.at('fast'), 'confirm', .5);
    h.fromTo(h.c(2), {opacity: 0, '--sc': 2.6, '--tz': '300px'}, {opacity: 1, '--sc': 1, '--tz': '0px', duration: .32, ease: 'power3.in'}, mo - .1); h.c(2).classList.add('an'); h.shake(mo + .22, 12); h.sfx(mo + .22, 'thump');
    h.pop(h.c('5.0.0'), si - .05); h.pop(h.c('5.0.1'), sm - .05); h.c(5)._a = 1; h.sfx(si, 'tick'); h.sfx(sm, 'tick');
    h.c(3)._a = 1; [...h.c('3.0').children].forEach((p, k) => { const o = parseFloat(p.style.opacity) || .4; p.classList.add('an'); h.fromTo(p, {opacity: 0, '--tx': '-260px'}, {opacity: o, '--tx': '0px', duration: 1.1, ease: 'power2.out'}, sm + .25 + (k % 10) * .05); h.float(p, sm + 1, 6, {ax: 10}); });
    h.fr(h.A, [h.c(4), h.c(6)], .6, -3); h.fr(pf - 1, [h.c(4), h.c(6)], .66, -5); h.fr(pf + .9, [h.c(1)], .7, 5); h.fr(ev + 1.2, [h.c(1)], .8, -3); h.fr(mo + .15, [h.c(1), h.c(2)], .84, 4); h.fr(mo + 1.2, [h.c(1), h.c(2)], .78, 6); h.fr(sm + .9, [h.c(1), h.c(2), h.c(4), h.c(5), h.c(6)], .88, -2); h.fr(h.E, [h.c(1), h.c(2), h.c(4), h.c(5), h.c(6)], .92, 2); });

  sc('f05', h => { const be = h.at('benchmark'), key = h.at('key'), mo = h.at('most'), one = h.at('one'), qu = h.at('question'), T5 = h.at('five'), T10 = h.at('10') > h.t0 + 2 ? h.at('10') : h.at('ten'), T15 = h.at('15') > h.t0 + 2 ? h.at('15') : h.at('fifteen'), ac = h.at('across');
    h.kin(h.c(3), h.t0 - .2, {gap: .1}); const pan = h.c(1), svg = h.c('1.0.0'), ps = [...svg.querySelectorAll('path')], cs = [...svg.querySelectorAll('circle')], tx = [...svg.querySelectorAll('text')];
    h.inn(pan, be - .4, {x: 200, y: 60, z: -500, r: -20, d: 1.3, f: 3}); h.sfx(be - .2, 'pop');
    tx.forEach((t, k) => h.fade(t, be + .5 + k * .06)); [...svg.querySelectorAll('line')].forEach((l, k) => h.fade(l, be + .3 + k * .03, .4));
    // grey 'typical' line first, the blue one on 'the question is'
    h.draw(ps[2], mo, 2.6, 'power1.inOut'); h.fade(ps[0], mo + 1.2, 1.6); cs.slice(2, 6).forEach((c, k) => h.fade(c, mo + .1 + k * .8, .3)); h.sfx(mo, 'line');
    h.draw(ps[3], qu, 2.4, 'power1.inOut'); h.draw(ps[4], qu, 2.4, 'power1.inOut'); h.fade(ps[1], qu + 1, 1.5); cs.slice(6).forEach((c, k) => h.fade(c, qu + .1 + k * .75, .3)); h.sfx(qu, 'line');
    h.fade(cs[0], T15 + .1, .4); h.fade(cs[1], T15 + .25, .5);
    // hop chain: START then 15 hops; 2, 5, 10, 15 land on their spoken word
    h.c(2)._a = 1; const kids = [...h.c('2.0.1').children], disc = kids.filter(e => e.classList.contains('disc')), lab = kids.filter(e => !e.classList.contains('disc'));
    const hopT = n => n <= 2 ? key + .5 + (one + .9 - key - .5) * n / 2 : n <= 5 ? one + .9 + (T5 - one - .9) * (n - 2) / 3 : n <= 10 ? T5 + (T10 - T5) * (n - 5) / 5 : T10 + (T15 - T10) * (n - 10) / 5;
    h.wipe(h.c('2.0.0'), key + .3, {d: T15 - key, e: 'none'});
    disc.forEach((d0, n) => { h.pop(d0, n ? hopT(n) - .12 : key + .1, {s: .1, d: .4}); h.sfx(n ? hopT(n) : key + .1, [2, 5, 10, 15].includes(n) ? 'confirm' : 'tick', [2, 5, 10, 15].includes(n) ? .7 : .45); });
    h.pop(lab[0], key + .2); [2, 5, 10, 15].forEach((n, k) => h.pop(lab[k + 1], hopT(n)));
    h.fr(h.A, [h.c(3)], .62, -3); h.fr(be + 1, [h.c(1)], .72, 4); h.fr(key + .7, [h.c(1), h.c(2)], .84, -4); h.fr(mo + 1.6, [h.c(1), h.c(2)], .86, 2); h.fr(one + .9, [h.c(1), h.c(2)], .84, -6, -2, {dx: -150}); h.fr(T5 + .1, [h.c(1), h.c(2)], .86, -2, -2, {dx: -60}); h.fr(T10 + .1, [h.c(1), h.c(2)], .86, 3, -2, {dx: 60}); h.fr(T15 + .3, [h.c(1), h.c(2)], .88, 6, -2, {dx: 130}); h.fr(ac + 1, [h.c(1), h.c(2), h.c(3)], .9, 3); h.fr(h.E, [h.c(1), h.c(2), h.c(3)], .94, 0); });

  sc('f06', h => { const T = [h.at('hundreds', 0, -.3), h.at('data', 0, -.3), h.at('latency', 0, -.3)], X = [380, 960, 1540], END = [.74, .55, .9];
    h.kin(h.c(4), h.t0 - .2, {gap: .12});
    T.forEach((t, k) => { const c = h.c(k + 1), svg = c.querySelector('.gt > svg'), ps = [...svg.querySelectorAll('path')], arc = ps[3], nd = svg.querySelector('circle');
      h.inn(c, t, {y: 200, z: -300, s: .8, d: 1.05, e: 'back.out(1.2)', f: 5}); h.sfx(t + .1, 'pop');
      arc._a = 1; const o = {v: 0}; F.TL.fromTo(o, {v: 0}, {v: END[k], duration: 1.5, ease: 'elastic.out(1,.55)', onUpdate: () => { arc.style.strokeDasharray = `${(458 * o.v).toFixed(1)} 2000`; const a = Math.PI * (1 - o.v); nd.setAttribute('cx', (170 - 146 * Math.cos(Math.PI - a)).toFixed(1)); nd.setAttribute('cy', (170 - 146 * Math.sin(a)).toFixed(1)); }}, t + .55); h.sfx(t + .6, 'sweep', .7);
      h.fade(ps[1], t + 1.2, .5); if (!k) h.fr(t - .35, [h.c(4)], .68, 2); h.fr(t + .55, [1, 2, 3].slice(0, k + 1).map(n => h.c(n)), [.56, .7, .86][k], [-6, 0, 6][k]); });
    h.fr(h.A, [h.c(4)], .62, -4); h.fr(h.at('not') + .6, [h.c(1), h.c(2), h.c(3), h.c(4)], .9, 2); h.fr(h.E, [h.c(1), h.c(2), h.c(3), h.c(4)], .94, 4); });

  // the checklist returns at the end of every chapter: panel swings in, the chapter's line gets its tick, camera pushes to it
  const check = (id, n, tw, hw) => sc(id, h => { const tk = h.at(tw[0], tw[1] || 0, tw[2] || 0), pan = h.c(1), rows = [...pan.firstChild.children].slice(1), row = rows[n - 1];
    h.inn(pan, h.t0 - .3, {x: 320, y: 40, z: -600, r: -34, d: 1.35, f: 3}); h.fade(h.c(2), h.t0 + .1, 1); h.sfx(h.t0 - .2, 'pop');
    h.pop(h.c(3), h.t0 + .1, {s: .4}); h.kin(h.c(4), hw ? h.at(hw[0], hw[1] || 0) : h.t0 + .2, {gap: .13});
    const tick = (r, t) => { const d = r.querySelector('.disc'), sp = r.querySelector('span:not(.disc span)'); r._a = 1; const bg = r.style.background, bs = r.style.boxShadow; h.fromTo(r, {background: 'rgba(67,164,220,0)', boxShadow: '0 0 0 2px rgba(143,211,255,0),0 0 50px rgba(67,164,220,0)'}, {background: bg || 'rgba(67,164,220,.20)', boxShadow: bs || '0 0 0 2px #8fd3ff,0 0 50px rgba(67,164,220,.6)', duration: .45}, t - .1); h.pop(d, t, {s: 0, d: .6, e: 'back.out(3)'}); const p = d.querySelector('path'); if (p) h.draw(p, t + .15, .4); h.wipe(sp, t + .05, {d: .6}); h.sfx(t, 'confirm'); h.shake(t + .05, 5); };
    tick(row, tk); if (id === 'f19') { tick(rows[3], h.t0 + .75); }
    const y = row.getBoundingClientRect ? [0, 400, 500, 610, 690, 780][n] : 500;
    h.fr(h.A, [h.c(1), h.c(3), h.c(4)], .8, -5, 0, {dx: 60}); h.fr(tk + .7, [h.c(1), h.c(4)], .82, 7, -2, {dx: 70}); h.fr(h.E, [h.c(1), h.c(3), h.c(4)], .84, 2, 0, {dx: 60}); });
  check('f07', 1, ['purpose', 0, -.1]); check('f11', 2, ['database', 0, .25], ['that']); check('f15', 3, ['explain', 0, -.1]); check('f19', 5, ['own', 0, -.1], ['because']);

  sc('f08', h => { const td = h.at('today'), of = h.at('offer'), dz = h.at('does'), X = [240, 645, 1000, 1310, 1595];
    h.inn(h.c(7), h.t0 - .25, {y: 20, z: 0, s: 1, f: 0}); h.kin(h.c(6), h.t0 - .1, {gap: .16});
    seq(5, k => { const c = h.c(k + 1); h.inn(c, td - .35 + k * .14, {x: 200, y: 30, z: -600, r: -30, d: 1.1, f: 5}); h.sfx(td - .25 + k * .14, 'tick', .7); h.pop(c.querySelector('.pill'), of + k * .26, {s: 0}); h.sfx(of + k * .26, 'confirm', .5); });
    h.c(8)._a = 1; h.pop(h.c('8.0'), dz - .1, {s: .6}); h.sfx(dz, 'alert');
    h.fr(h.A, [h.c(6), h.c(7)], .62, -3, 2); h.fr(td - 1.2, [h.c(6), h.c(7)], .68, 3, 1); h.fr(td + .7, [h.c(1), h.c(2), h.c(3)], .8, -8, -1); h.fr(td + 1.9, [h.c(1), h.c(2), h.c(3), h.c(4), h.c(5)], .9, 2, -1); h.fr(of + 1.45, [h.c(1), h.c(2), h.c(3), h.c(4), h.c(5)], .94, 7, -2); h.fr(dz + 1, [h.c(1), h.c(2), h.c(3), h.c(4), h.c(5), h.c(8)], .9, 0, -3); h.fr(h.E, [h.c(1), h.c(2), h.c(3), h.c(4), h.c(5), h.c(8)], .94, 3); });

  sc('f09', h => { const ve = h.at('vectors'), gr = h.at('graph'), tg = h.at('together'), on = h.at('one'), co = h.at('combine'), mu = h.at('multi'), up = h.at('update'), dots = [...h.c('1.0').children];
    h.kin(h.c(9), h.t0 - .2, {gap: .12});
    h.c(1)._a = 1; dots.forEach((d0, k) => h.pop(d0, ve - .2 + (k * 7 % 40) * .02, {s: 0, d: .4})); h.inn(h.c(2), ve - .25, {y: 20, z: 0, s: 1, f: 0}); h.inn(h.c(3), ve + .85, {y: 20, z: 0, s: 1, f: 0}); h.sfx(ve, 'tick'); h.sfx(ve + .85, 'confirm', .6);
    const g = h.c('4.0'); h.c(4)._a = 1; h.draw(g.querySelector('path'), gr - .1, 1); [...g.querySelectorAll('circle')].forEach((c, k) => h.fade(c, gr - .15 + k * .17, .25)); h.inn(h.c(5), gr - .2, {y: 20, z: 0, s: 1, f: 0}); h.sfx(gr, 'line');
    const st = [...h.c(6).querySelectorAll('path')]; h.c(6)._a = 1; h.flow(st[0], tg - .3); h.flow(st[1], tg - .15); h.flow(st[2], on + .2);
    h.inn(h.c(7), tg - .5, {y: 60, z: -500, s: .5, d: 1.2, f: 6}); h.c(7).style.setProperty('--ay', 1); h.fromTo(h.c(7), {'--rt': '-140deg'}, {'--rt': '0deg', duration: 2.6, ease: 'power2.out'}, tg - .5); h.sfx(tg - .3, 'pop');
    const card = h.c(8), sv = h.c('8.0.2'); h.inn(card, on, {x: -300, y: 0, z: -200, s: .7, d: 1.1, f: 4}); h.sfx(on + .2, 'sweep');
    [...sv.querySelectorAll('line')].forEach((l, k) => h.draw(l, k ? mu + (k - 1) * .16 : co, .5)); const cc = [...sv.querySelectorAll('circle')], tt = [...sv.querySelectorAll('text')]; cc.forEach((c, k) => h.fade(c, k < 2 ? co - .15 + k * .5 : mu + .3 + (k - 2) * .16, .25)); tt.forEach((t, k) => h.fade(t, k < 4 ? co + k * .14 : mu + .4 + (k - 4) * .14, .3)); h.sfx(mu + .3, 'confirm', .7);
    h.c(10)._a = 1; h.pop(h.c('10.0.0'), on - .1); h.pop(h.c('10.0.1'), up - .1); h.pop(h.c('10.0.2'), h.at('together', 1, -.1));
    h.fr(h.A, [h.c(9)], .62, -3); h.fr(ve + .9, [h.c(1), h.c(2), h.c(3)], .5, -6); h.fr(gr + .8, [h.c(1), h.c(2), h.c(3), h.c(4), h.c(5)], .8, -4); h.fr(tg + .7, [h.c(1), h.c(3), h.c(4), h.c(5), h.c(7)], .84, 0); h.fr(co + .7, [h.c(7), h.c(8)], .8, 5); h.fr(up + 1, [h.c(1), h.c(2), h.c(4), h.c(5), h.c(7), h.c(8), h.c(10)], .92, 2, -2); h.fr(h.E, [h.c(1), h.c(2), h.c(4), h.c(5), h.c(7), h.c(8), h.c(9), h.c(10)], .95, -1); });

  sc('f10', h => { const cn = h.at('connected'), o2 = h.at('or', 1), pl = h.at('pile'), g = h.c('3.0'), ls = [...g.querySelectorAll('line')], nd = [...g.children].slice(1);
    h.kin(h.c(6), h.t0 - .2, {gap: .1}); h.c(3)._a = 1;
    nd.forEach((n, k) => { h.pop(n, cn - .3 + (k < 2 ? k * .45 : .9 + (k - 2) * .2), {s: 0}); h.sfx(cn - .3 + (k < 2 ? k * .45 : .9 + (k - 2) * .2), 'tick', .7); }); ls.forEach((l, k) => h.draw(l, cn - .1 + (k ? .55 + (k - 1) * .2 : 0), .5));
    h.inn(h.c(4), cn + 1, {y: 24, z: 0, s: 1, f: 0}); h.pop(h.c(5), o2 - .1);
    h.c(1)._a = 1; [...h.c('1.0').children].forEach((p, k) => { p.classList.add('an'); h.fromTo(p, {opacity: 0, '--ty': '-420px', '--rt': (k % 2 ? 40 : -40) + 'deg'}, {opacity: 1, '--ty': '0px', '--rt': '0deg', duration: .75, ease: 'bounce.out'}, pl - .5 + k * .09); }); h.sfx(pl - .2, 'thump', .7); h.shake(pl + .2, 6); h.inn(h.c(2), pl + .3, {y: 24, z: 0, s: 1, f: 0});
    h.fr(h.A, [h.c(6)], .62, 2); h.fr(cn + 1.1, [h.c(3), h.c(4)], .82, 5); h.fr(pl + .7, [h.c(1), h.c(2), h.c(3), h.c(4), h.c(5)], .9, -4); h.fr(h.E, [h.c(1), h.c(2), h.c(3), h.c(4), h.c(5), h.c(6)], .94, 2); });

  sc('f12', h => { const B = [h.at('banking'), h.at('healthcare'), h.at('government')], so = h.at('someone'), wh = h.at('why'), scr = h.c(1), q = h.c('1.0.2'), cur = h.c('1.0.3');
    h.c(3)._a = 1; B.forEach((t, k) => { h.pop(h.c('3.0.' + k), t - .12); h.sfx(t, 'tick'); });
    h.inn(scr, h.t0 - .3, {x: 280, y: 50, z: -600, r: -28, d: 1.4, f: 4}); h.sfx(h.t0 - .1, 'pop');
    h.pop(h.c('1.0.1.2'), so - .1, {s: 0}); h.sfx(so, 'alert'); h.shake(so + .05, 5);
    q._a = 1; h.fromTo(q, {clipPath: 'inset(0% 100% 0% 0%)'}, {clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'steps(30)'}, wh - .2); h.sfx(wh - .2, 'type');
    cur._a = 1; h.live(t => { cur.style.opacity = t > wh - .3 && Math.sin(t * 7) > 0 ? 1 : 0; });
    h.inn(h.c(4), h.at('ask', 0, -.5), {y: 20, z: 0, s: 1, f: 0}); h.kin(h.c(2), h.at('ask', 0, -.3), {gap: .17});
    h.fr(h.A, [h.c(1), h.c(3)], .9, -4); h.fr(B[2] + .6, [h.c(1), h.c(3)], .94, 0, -2); h.fr(so + .8, [h.c(1)], .72, 6); h.fr(wh + 1.3, [h.c(1)], .82, 3, -1); h.fr(h.E, [h.c(1), h.c(2), h.c(3), h.c(4)], .94, 0); });

  sc('f13', h => { const T = [h.at('whether', 0, -.1), h.at('database', 0, -.1), h.at('path', 0, -.2), h.at('which', 0, -.1), h.at('which', 1, -.1), h.at('when', 0, -.1)], svg = h.c('1.0'), ln = [...svg.querySelectorAll('line')], pad = [...svg.querySelectorAll('ellipse')], FX = [[210, 800], [600, 610], [870, 730], [1115, 575], [1440, 670], [1580, 545]];
    h.kin(h.c(3), h.t0 - .2, {gap: .13}); h.c(2)._a = 1; h.pop(h.c('2.0'), h.at('check', 0, -.1), {s: .5}); h.c(1)._a = 1;
    T.forEach((t, k) => { h.fade(pad[k], t - .2, .4); h.inn(h.c('1.' + (k + 1)), t, {y: 0, z: 0, s: .15, d: .7, e: 'back.out(1.8)', f: 0}); h.sfx(t + .1, k === 5 ? 'alert' : 'pop', k === 5 ? 1 : .8); if (k) { h.draw(ln[k * 2 - 2], T[k - 1] + .35, Math.max(.4, t - T[k - 1] - .3), 'power1.inOut'); h.draw(ln[k * 2 - 1], T[k - 1] + .35, Math.max(.4, t - T[k - 1] - .3), 'power1.inOut'); } h.cam(t + (k === 5 ? .9 : .55), k ? (FX[k - 1][0] + FX[k][0]) / 2 + 60 : FX[0][0] + 120, (k ? (FX[k - 1][1] + FX[k][1]) / 2 : FX[0][1]) + 30, k ? 760 : 780, [-5, -2, 0, 2, 4, 6][k], -2); });
    h.shake(T[5] + .25, 7);
    h.fr(h.A - .2, [h.c(3)], .5, -4); h.cam(h.E, 980, 540, -80, 3, 0); });

  sc('f14', h => { const T = [h.at('role', 0, -.2), h.at('encryption', 0, -.2), h.at('full', 0, -.2)], X = [350, 960, 1570];
    h.kin(h.c(4), h.t0 - .2, {gap: .12});
    T.forEach((t, k) => { const c = h.c(k + 1); h.inn(c, t, {y: 220, z: -350, s: .7, r: k === 0 ? 30 : k === 2 ? -30 : 0, d: 1.05, e: 'back.out(1.3)', f: 7}); h.pop(c.querySelector('.gt > div'), t + .3, {s: 0, d: .7, e: 'back.out(2.6)'}); h.fade(c.querySelector('.cap'), t + .45, .4); h.sfx(t + .15, 'pop'); h.sfx(t + .45, 'confirm', .5); if (!k) h.fr(t - .35, [h.c(4)], .68, 2); h.fr(t + .55, [1, 2, 3].slice(0, k + 1).map(n => h.c(n)), [.5, .66, .84][k], [-6, 0, 6][k]); });
    h.fr(h.A, [h.c(4)], .62, -4); h.fr(h.E, [h.c(1), h.c(2), h.c(3), h.c(4)], .92, 3); });

  sc('f16', h => { const fi = h.t0 - .2, nt = h.at('not'), pr = h.at('production'), wk = h.at('workloads'), sc0 = h.at('scale', 0, -.25), dk = [...h.c('2.0').children], tr = [...h.c(1).querySelectorAll('path')];
    h.inn(h.c(8), h.t0 - .25, {y: 20, z: 0, s: 1, f: 0}); const ws = h.split(h.c(7)); ws.forEach((w, k) => { const t = k < 2 ? nt + k * .2 : k < 4 ? pr + (k - 2) * .22 : sc0 + (k - 4) * .12; h.fromTo(w, {opacity: 0, '--ty': '44px', filter: 'blur(12px)'}, {opacity: 1, '--ty': '0px', filter: 'blur(0px)', duration: .5, ease: 'power3.out'}, t); });
    h.c(2)._a = 1; dk.forEach((d0, k) => { d0.classList.add('an'); h.fromTo(d0, {opacity: 0, '--ty': '120px', '--tz': '-300px'}, {opacity: 1, '--ty': '0px', '--tz': '0px', duration: .8, ease: 'back.out(1.3)'}, fi + k * .1); h.sfx(fi + k * .1, 'tick', .6);
      F.TL.to(d0, {opacity: 0, '--tx': (700 + k * 130) + 'px', '--ty': (-560 - k * 60) + 'px', '--tz': '300px', '--rt': (60 + k * 20) + 'deg', duration: .75, ease: 'power2.in'}, nt + .05 + k * .06); });
    h.c(1)._a = 1; tr.forEach((p, k) => { h.fromTo(p, {opacity: 0}, {opacity: 1, duration: .25}, nt + .15 + k * .07); F.TL.to(p, {opacity: 0, duration: .6}, nt + 1 + k * .07); }); h.sfx(nt + .1, 'sweep'); h.shake(nt + .15, 6);
    [3, 4, 5].forEach((p, k) => { h.inn(h.c(p), pr - .4 + k * .17, {y: 420, z: -200, s: .8, d: 1, e: 'back.out(1.25)', f: 6}); h.sfx(pr + k * .17, 'pop'); });
    h.c(6)._a = 1; h.pop(h.c('6.0'), wk - .1, {s: .5});
    h.fr(h.A, [h.c(2)], .42, 3); h.fr(nt - 2.2, [h.c(3), h.c(4), h.c(5)], .74, 6); h.fr(nt + .9, [h.c(3), h.c(4), h.c(5), h.c(7), h.c(8)], .9, -3); h.fr(sc0 + .9, [h.c(3), h.c(4), h.c(5), h.c(6), h.c(7), h.c(8)], .93, -4); h.fr(h.E, [h.c(3), h.c(4), h.c(5), h.c(6), h.c(7), h.c(8)], .95, 0); });

  sc('f17', h => { const T = [h.at('top', 0, -.3), h.at('jaguar', 0, -.3), h.at('zander') > h.t0 + 2 ? h.at('zander', 0, -.3) : h.at('xand', 0, -.3)], X = [460, 960, 1460], N = [h.at('50') > h.t0 + 2 ? h.at('50') : h.at('fifty'), h.at('three'), h.at('15') > h.t0 + 2 ? h.at('15') : h.at('fifteen')];
    h.kin(h.c(4), h.t0 - .2, {gap: .12});
    T.forEach((t, k) => { const c = h.c(k + 1); c.style.setProperty('--ay', 1); h.inn(c, t, {y: 120, z: -500, s: .8, r: 75, d: 1.2, e: 'power3.out', f: 6}); h.sfx(t + .15, 'pop'); const num = h.c((k + 1) + '.0.2'), sub = h.c((k + 1) + '.0.3'), ic = h.c((k + 1) + '.0.1');
      h.fade(ic, t + .5, .8); h.pop(num, N[k] - .1, {s: .5}); h.fade(sub, N[k] + .3, .5); h.sfx(N[k], 'confirm', .7); if (!k) h.fr(t - .35, [h.c(4)], .68, 2); h.fr(t + .6, [1, 2, 3].slice(0, k + 1).map(n => h.c(n)), [.7, .8, .8][k], [-6, 0, 4][k]); h.fr(N[k] + .9, [1, 2, 3].slice(0, k + 1).map(n => h.c(n)), [.8, .86, .84][k], [-3, 3, 6][k], -1); });
    h.count(h.c('1.0.2'), N[0] - .1, 0, 50, v => Math.round(v) + 'M', 1.2); h.count(h.c('3.0.2'), N[2] - .1, 0, 15, v => String(Math.round(v)), 1);
    h.c(5)._a = 1; h.pop(h.c('5.0'), N[2] + 1.2, {s: .6});
    h.fr(h.A, [h.c(4)], .62, -4); h.fr(h.E, [h.c(1), h.c(2), h.c(3), h.c(4), h.c(5)], .95, 3); });

  sc('f18', h => { const ev = h.at('every', 0, -.3), Q = [h.at('does', 0, -.1), h.at('does', 1, -.1), h.at('can', 0, -.1)];
    h.kin(h.c(2), h.t0 - .2, {gap: .12}); h.c(1)._a = 1; [...h.c('1.0').children].forEach((r, k) => h.fade(r, ev + k * .15, .6));
    [1, 2, 3].forEach((p, k) => { const c = h.c('1.' + p); h.inn(c, ev + k * .16, {y: 0, z: 0, s: .2, d: .8, e: 'back.out(1.5)', f: 0}); h.sfx(ev + k * .16 + .1, 'pop'); Q.forEach((t, r) => { const row = c.firstChild.children[r + 1]; row._a = 1; h.fromTo(row, {opacity: 0, x: -30}, {opacity: 1, x: 0, duration: .45, ease: 'power2.out'}, t + k * .12); F.TL.fromTo(row, {filter: 'brightness(2.2)'}, {filter: 'brightness(1)', duration: .9}, t + k * .12); if (!k) h.sfx(t, 'tick'); }); });
    h.fr(h.A, [h.c(2)], .62, -4); h.fr(ev + 1.1, [h.c('1.1'), h.c('1.2'), h.c('1.3')], .78, -5); h.fr(Q[0] + .8, [h.c('1.1'), h.c('1.2'), h.c('1.3')], .84, -2, -1); h.fr(Q[1] + .8, [h.c('1.1'), h.c('1.2'), h.c('1.3')], .82, 2, -1); h.fr(Q[2] + .9, [h.c('1.1'), h.c('1.2'), h.c('1.3')], .8, 5, -2); h.fr(h.E, [h.c('1.1'), h.c('1.2'), h.c('1.3')].concat(h.c(2)), .95, 0); });

  sc('f20', h => { const ma = h.at('match'), tg = h.at('tiger');
    h.inn(h.c(1), h.t0 - .3, {y: 300, z: 0, s: 1, d: 1.6, f: 0}); h.inn(h.c(2), h.t0 - .25, {y: 40, z: -500, s: .7, d: 1.4, f: 0}); h.kin(h.c(3), ma, {gap: .13}); h.c(4)._a = 1; h.pop(h.c('4.0'), tg + .3, {s: .5}); h.sfx(tg + .3, 'confirm');
    h.cam(h.A, 960, 500, -120); h.cam(tg + 1.2, 960, 500, 60, 0, 0); h.cam(h.t1 - 2.2, 960, 500, 90, 0, 0); h.cam(h.t1, 960, 500, 92, 0, 0); });
})();
