// Script 7 scene cues v2 (review 18 Dec: mini-scenes per VO line, stable camera, no bounce). Paths like '8.0.0.1' are the storyboard frame's element tree (child index of .W, net at 0).
// Every cue is a film time taken from the voice-over word times: h.at('word', nth, offset).
(function () {
  const F = window.FILM, sc = F.scene;
  const seq = (n, f) => { for (let k = 0; k < n; k++) f(k); };

  sc('f01', h => { const neo = h.t0 - .12, amz = h.at('amazon', 0, -.1), tg = h.at('tiger', 0, -.1), ch = h.at('choosing'), dv = h.at('developer'), now = h.at('now'), inf = h.at('infrastructure'), so = h.at('so');
    // v2: a graph network grows behind the three databases and links them; the cards stay put (no floating)
    MINI.net(h, {x: -260, y: -160, w: 2440, hh: 1400, n: 46, seed: 7, gap: 150, hubs: [[425, 444], [1486, 445], [961, 337]], hubT: [neo, amz, tg], org: [961, 337], t0: .2, grow: 5.2, links: [[0, 2, tg + .35], [1, 2, tg + .55]], flow: now + .2, pr: 7, avoid: [[230, 600, 1690, 820], [241, 339, 609, 549], [1256, 344, 1717, 547], [771, 226, 1152, 448]], op: .32});
    seq(7, k => h.inn(h.c(k + 1), .15 + k * .13, {z: -700, y: 30, s: .6, d: 1.3}));
    [[8, neo, -240], [9, amz, 240], [10, tg, 0]].forEach(([p, t, x]) => { h.inn(h.c(p), t - .15, {x, y: 40, z: -520, s: .7, d: 1, e: 'power3.out'}); h.sfx(t, 'pop'); });
    h.inn(h.c(11), ch - .5, {z: -600, y: 0}); h.inn(h.c(12), ch - .35, {z: -600, y: 0});
    h.inn(h.c(14), ch - .15, {y: 20, z: 0, s: 1}); h.kin(h.c(13), ch + .05, {gap: .13}); h.sfx(ch, 'sweep');
    // the decision changes hands: developer's call becomes an AI infrastructure decision
    const p1 = h.mini(560, 846, 800, 70, '<div class="pill2">A developer\'s call</div>'), p2 = h.mini(460, 846, 1000, 70, '<div class="pill2 or">An AI infrastructure decision</div>');
    MINI.show(p1, dv - .15, .4); MINI.hide(p1, now + .1, .3); h.sfx(dv, 'tick'); MINI.show(p2, inf - .3, .45); h.sfx(inf - .2, 'confirm', .7);
    h.cam(0, 960, 450, -60, 0, 0); h.fr(tg + 1.1, [h.c(8), h.c(9), h.c(10)], .84); h.fr(ch + 1.2, [h.c(8), h.c(9), h.c(10), h.c(13), h.c(14)], .9); h.fr(dv + .3, [h.c(8), h.c(9), h.c(10), h.c(13), p1], .9); h.fr(so + 1.2, [h.c(13), h.c(14), p2], .84); h.fr(h.E, [h.c(13), h.c(14), p2], .86); });

  sc('f02', h => { const st = h.at('start'), nt = h.at('not'), bf = h.at('before');
    // v2: the background is a workload in motion (data moving through a graph); the brand tiles fade back on "not the brand"
    MINI.net(h, {x: -200, y: -120, w: 2320, hh: 1320, n: 40, seed: 19, gap: 160, hubs: [], hubT: [], org: [960, 500], t0: h.t0 - .6, grow: 1.6, flow: h.t0 + .3, avoid: [[380, 380, 1540, 700]], op: .3, pr: 6});
    seq(5, k => h.inn(h.c(k + 1), h.t0 - .3 + k * .07, {z: -500, y: 0, s: .8, d: 1.2}));
    seq(5, k => F.TL.to(h.c(k + 1), {opacity: .22, duration: .6}, nt + .25));
    h.kin(h.c(7), st - .05, {gap: .16}); h.kin(h.c(8), nt - .05, {gap: .14}); h.wipe(h.c(6), nt + .3, {d: .9}); h.sfx(nt + .3, 'sweep'); h.sfx(st, 'tick');
    h.cam(h.A, 960, 500, 0, 0, 0); h.fr(nt + 1, [h.c(6), h.c(7), h.c(8)], .8); h.fr(h.E, [h.c(6), h.c(7), h.c(8)], .82); });

  sc('f03', h => { const T = [h.at('how', 0, -.1), h.at('how', 1, -.1), h.at('will', 1, -.1), h.at('who', 0, -.1), h.at('security', 0, -.6)];
    h.kin(h.c(6), h.t0 - .2, {gap: .12});
    // v2: each question gets its own moment: a demo panel plays the question while its card arrives
    const pn = MINI.questions(h, [96, 640, 610, 372, 1.18], T, null); MINI.show(pn, T[0] - .35, .4);
    T.forEach((t, k) => { const c = h.c(k + 1); h.inn(c, t, {y: 190, z: -160, s: .8, d: 1, e: 'power3.out'}); h.pop(c.querySelector('.disc'), t + .3); h.sfx(t + .15, 'pop'); h.fr(t + .45, [pn, c], .84); });
    h.fr(h.E, [pn, h.c(1), h.c(2), h.c(3), h.c(4), h.c(5), h.c(6)], .92); });

  sc('f04', h => { const pf = h.at('start'), ev = h.at('every'), mo = h.at('most', 1), si = h.at('simple'), sm = h.at('small'), scr = h.c(1), bars = [...h.c('1.0.1').children];
    h.inn(h.c(6), h.t0 - .25, {y: 20, z: 0, s: 1, f: 0}); h.kin(h.c(4), h.t0 - .1, {gap: .22});
    h.inn(scr, pf - 1.15, {x: 260, y: 60, z: -500, r: -24, d: 1.3, f: 4}); h.sfx(pf - .95, 'pop');
    h.fade(h.c('1.0.0.0'), pf + .2); bars.forEach((b, k) => { b._a = 1; b.style.transformOrigin = '50% 100%'; h.fromTo(b, {scaleY: 0}, {scaleY: 1, duration: .7, ease: 'power3.out'}, ev + k * .11); h.sfx(ev + k * .11, 'tick', .6); });
    h.pop(h.c('1.0.0.1'), h.at('fast', 0, -.1)); h.sfx(h.at('fast'), 'confirm', .5);
    h.fromTo(h.c(2), {opacity: 0, '--sc': 2.6, '--tz': '300px'}, {opacity: 1, '--sc': 1, '--tz': '0px', duration: .32, ease: 'power3.in'}, mo - .1); h.c(2).classList.add('an'); h.shake(mo + .22, 12); h.sfx(mo + .22, 'thump');
    h.pop(h.c('5.0.0'), si - .05); h.pop(h.c('5.0.1'), sm - .05); h.c(5)._a = 1; h.sfx(si, 'tick'); h.sfx(sm, 'tick');
    h.c(3)._a = 1; [...h.c('3.0').children].forEach((p, k) => { const o = parseFloat(p.style.opacity) || .4; p.classList.add('an'); h.fromTo(p, {opacity: 0, '--tx': '-260px'}, {opacity: o, '--tx': '0px', duration: 1.1, ease: 'power2.out'}, sm + .25 + (k % 10) * .05); });
    const sd0 = MINI.small(h, [96, 636, 480, 160], si - .1, sm);
    h.fr(h.A, [h.c(4), h.c(6)], .62); h.fr(pf + .9, [h.c(1), h.c(4)], .86); h.fr(mo + .4, [h.c(1), h.c(2), h.c(4)], .9); h.fr(si + .5, [h.c(1), h.c(2), h.c(4), h.c(5), h.c(6), sd0], .9); h.fr(h.E, [h.c(1), h.c(2), h.c(4), h.c(5), h.c(6), sd0], .92); });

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
    const dp = MINI.depth(h, [30, 262, 460, 610], be - .1, h.at('actually'), T5, T10, T15, h.at('billions'));
    h.fr(h.A, [h.c(3), dp], .78); h.fr(be + 1.2, [dp, h.c(1), h.c(3)], .9); h.fr(key + .6, [dp, h.c(1), h.c(2)], .92); h.fr(qu - .2, [dp, h.c(1), h.c(2)], .9, 0, 0, {dy: 10}); h.fr(h.E, [dp, h.c(1), h.c(2), h.c(3)], .94); });

  sc('f06', h => { const T = [h.at('hundreds', 0, -.3), h.at('data', 0, -.3), h.at('latency', 0, -.3)], END = [.74, .55, .9], MK = [MINI.users, MINI.live, MINI.latency], BX = [[93, 842, 511, 196, 1.12], [668, 842, 521, 196, 1.12], [1254, 842, 511, 196, 1.12]];
    h.kin(h.c(4), h.t0 - .2, {gap: .12});
    T.forEach((t, k) => { const c = h.c(k + 1), svg = c.querySelector('.gt > svg'), ps = [...svg.querySelectorAll('path')], arc = ps[3], nd = svg.querySelector('circle');
      h.inn(c, t, {y: 200, z: -300, s: .8, d: 1.05, e: 'power3.out'}); h.sfx(t + .1, 'pop');
      arc._a = 1; const o = {v: 0}; F.TL.fromTo(o, {v: 0}, {v: END[k], duration: 1.4, ease: 'power3.out', onUpdate: () => { arc.style.strokeDasharray = `${(458 * o.v).toFixed(1)} 2000`; const a = Math.PI * (1 - o.v); nd.setAttribute('cx', (170 - 146 * Math.cos(Math.PI - a)).toFixed(1)); nd.setAttribute('cy', (170 - 146 * Math.sin(a)).toFixed(1)); }}, t + .55); h.sfx(t + .6, 'sweep', .7);
      h.fade(ps[1], t + 1.2, .5);
      // v2: a small scene under each gauge shows the condition happening
      const mk = MK[k](h, BX[k], t + .5, h.t1); if (!k) h.fr(t + .55, [h.c(1), h.c(2), h.c(3), h.c(4)].concat([0, 1, 2].map(j => ({_box: [BX[j][0], BX[j][1], BX[j][0] + BX[j][2] * 1.12, BX[j][1] + BX[j][3] * 1.12]}))), .95); });
    h.fr(h.A, [h.c(4)], .62); h.fr(h.E, [h.c(1), h.c(2), h.c(3), h.c(4)].concat([...h.el.querySelectorAll(':scope > .mini')]), .95); });

  // the checklist returns at the end of every chapter: panel swings in, the chapter's line gets its tick, camera pushes to it
  const check = (id, n, tw, hw) => sc(id, h => { const tk = h.at(tw[0], tw[1] || 0, tw[2] || 0), pan = h.c(1), rows = [...pan.firstChild.children].slice(1), row = rows[n - 1];
    h.inn(pan, h.t0 - .3, {x: 320, y: 40, z: -600, r: -34, d: 1.35, f: 3}); h.fade(h.c(2), h.t0 + .1, 1); h.sfx(h.t0 - .2, 'pop');
    h.pop(h.c(3), h.t0 + .1, {s: .4}); h.kin(h.c(4), hw ? h.at(hw[0], hw[1] || 0) : h.t0 + .2, {gap: .13});
    const tick = (r, t) => { const d = r.querySelector('.disc'), sp = r.querySelector('span:not(.disc span)'); r._a = 1; const bg = r.style.background, bs = r.style.boxShadow; h.fromTo(r, {background: 'rgba(67,164,220,0)', boxShadow: '0 0 0 2px rgba(143,211,255,0),0 0 50px rgba(67,164,220,0)'}, {background: bg || 'rgba(67,164,220,.20)', boxShadow: bs || '0 0 0 2px #8fd3ff,0 0 50px rgba(67,164,220,.6)', duration: .45}, t - .1); h.pop(d, t, {s: 0, d: .6, e: 'power3.out'}); const p = d.querySelector('path'); if (p) h.draw(p, t + .15, .4); h.wipe(sp, t + .05, {d: .6}); h.sfx(t, 'confirm'); h.shake(t + .05, 5); };
    tick(row, tk);
    const y = row.getBoundingClientRect ? [0, 400, 500, 610, 690, 780][n] : 500;
    if (id === 'f19') { rows.slice(0, 4).forEach((r, k) => tick(r, h.t0 + .5 + k * .42)); const r5 = rows[4]; F.TL.fromTo(r5, {'--sc': 1}, {'--sc': 1.05, duration: .5, ease: 'power2.out', yoyo: true, repeat: 1}, tk + .3); r5.classList.add('an'); }
    h.fr(h.A, [h.c(1), h.c(3), h.c(4)], .8, 0, 0, {dx: 60}); h.fr(tk + .6, [h.c(1), h.c(4)], .84, 0, 0, {dx: 70}); h.fr(h.E, [h.c(1), h.c(3), h.c(4)], .84, 0, 0, {dx: 60}); });
  check('f07', 1, ['purpose', 0, -.1]); check('f11', 2, ['database', 0, .25], ['that']); check('f15', 3, ['explain', 0, -.1]); check('f19', 5, ['own', 0, -.1], ['because']);

  sc('f08', h => { const td = h.at('today'), of = h.at('offer'), dz = h.at('does'), X = [240, 645, 1000, 1310, 1595];
    h.inn(h.c(7), h.t0 - .25, {y: 20, z: 0, s: 1, f: 0}); h.kin(h.c(6), h.t0 - .1, {gap: .16});
    seq(5, k => { const c = h.c(k + 1); h.inn(c, td - .35 + k * .14, {x: 200, y: 30, z: -600, r: -30, d: 1.1, f: 5}); h.sfx(td - .25 + k * .14, 'tick', .7); h.pop(c.querySelector('.pill'), of + k * .26, {s: 0}); h.sfx(of + k * .26, 'confirm', .5); });
    h.c(8)._a = 1; h.pop(h.c('8.0'), dz - .1, {s: .6}); h.sfx(dz, 'alert');
    h.fr(h.A, [h.c(6), h.c(7)], .62); h.fr(td + 1.4, [h.c(1), h.c(2), h.c(3), h.c(4), h.c(5), h.c(6)], .92); h.fr(dz + .9, [h.c(1), h.c(2), h.c(3), h.c(4), h.c(5), h.c(6), h.c(8)], .92); h.fr(h.E, [h.c(1), h.c(2), h.c(3), h.c(4), h.c(5), h.c(6), h.c(8)], .93); });

  sc('f09', h => { const ve = h.at('vectors'), gr = h.at('graph'), tg = h.at('together'), on = h.at('one'), co = h.at('combine'), mu = h.at('multi'), up = h.at('update'), dots = [...h.c('1.0').children];
    h.kin(h.c(9), h.t0 - .2, {gap: .12});
    h.c(1)._a = 1; dots.forEach((d0, k) => h.pop(d0, ve - .2 + (k * 7 % 40) * .02, {s: 0, d: .4})); h.inn(h.c(2), ve - .25, {y: 20, z: 0, s: 1, f: 0}); h.inn(h.c(3), ve + .85, {y: 20, z: 0, s: 1, f: 0}); h.sfx(ve, 'tick'); h.sfx(ve + .85, 'confirm', .6);
    const g = h.c('4.0'); h.c(4)._a = 1; h.draw(g.querySelector('path'), gr - .1, 1); [...g.querySelectorAll('circle')].forEach((c, k) => h.fade(c, gr - .15 + k * .17, .25)); h.inn(h.c(5), gr - .2, {y: 20, z: 0, s: 1, f: 0}); h.sfx(gr, 'line');
    const st = [...h.c(6).querySelectorAll('path')]; h.c(6)._a = 1; h.flow(st[0], tg - .3); h.flow(st[1], tg - .15); h.flow(st[2], on + .2);
    h.inn(h.c(7), tg - .5, {y: 60, z: -500, s: .5, d: 1.2, f: 6}); h.sfx(tg - .3, 'pop');
    const card = h.c(8), sv = h.c('8.0.2'); h.inn(card, on, {x: -300, y: 0, z: -200, s: .7, d: 1.1, f: 4}); h.sfx(on + .2, 'sweep');
    [...sv.querySelectorAll('line')].forEach((l, k) => h.draw(l, k ? mu + (k - 1) * .16 : co, .5)); const cc = [...sv.querySelectorAll('circle')], tt = [...sv.querySelectorAll('text')]; cc.forEach((c, k) => h.fade(c, k < 2 ? co - .15 + k * .5 : mu + .3 + (k - 2) * .16, .25)); tt.forEach((t, k) => h.fade(t, k < 4 ? co + k * .14 : mu + .4 + (k - 4) * .14, .3)); h.sfx(mu + .3, 'confirm', .7);
    h.c(10)._a = 1; h.pop(h.c('10.0.0'), on - .1); h.pop(h.c('10.0.1'), up - .1); h.pop(h.c('10.0.2'), h.at('together', 1, -.1));
    // v2: the query point in the vector space pulls its nearest neighbours; a pulse walks the graph path
    { const b0 = BOXOF(h.c(1)), cx = (b0[0] + b0[2]) / 2, cy = (b0[1] + b0[3]) / 2, D = dots.map(d0 => { const b = BOXOF(d0); return [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; }).sort((a, b) => Math.hypot(a[0] - cx, a[1] - cy) - Math.hypot(b[0] - cx, b[1] - cy)).slice(1, 7);
      const m = h.mini(b0[0], b0[1], b0[2] - b0[0], b0[3] - b0[1], `<svg width="${b0[2] - b0[0]}" height="${b0[3] - b0[1]}">${D.map(p => `<line x1="${cx - b0[0]}" y1="${cy - b0[1]}" x2="${p[0] - b0[0]}" y2="${p[1] - b0[1]}" stroke="#ff7a1f" stroke-width="3"/>`).join('')}<circle cx="${cx - b0[0]}" cy="${cy - b0[1]}" r="14" fill="none" stroke="#ff7a1f" stroke-width="4"/><circle cx="${cx - b0[0]}" cy="${cy - b0[1]}" r="6" fill="#fff"/></svg>`);
      [...m.querySelectorAll('line')].forEach((l, k) => MINI.draw(l, ve + .25 + k * .08, .35)); MINI.grow(m.querySelectorAll('circle')[0], ve + .05, .4); MINI.grow(m.querySelectorAll('circle')[1], ve + .05, .4); m.style.opacity = 0; MINI.show(m, ve, .2);
      const gp = h.c('4.0').querySelector('path'), gs = gp.ownerSVGElement, L = gp.getTotalLength(), dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); dot.setAttribute('r', 9); dot.setAttribute('fill', '#fff'); dot.style.filter = 'drop-shadow(0 0 8px #ff7a1f)'; gs.appendChild(dot);
      h.live(T => { const u = (T - gr - .4) / 1.8; if (u < 0 || T > h.t1) { dot.style.opacity = 0; return; } const p = gp.getPointAtLength(L * (u % 1)); dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y); dot.style.opacity = Math.min(1, (u % 1) * 8, (1 - u % 1) * 8); }); }
    h.fr(h.A, [h.c(9)], .62); h.fr(ve + .8, [h.c(1), h.c(2), h.c(3), h.c(4), h.c(5), h.c(9)], .86); h.fr(tg + .6, [h.c(1), h.c(3), h.c(4), h.c(5), h.c(7), h.c(9)], .9); h.fr(co + .6, [h.c(7), h.c(8), h.c(9)], .86); h.fr(up + .9, [h.c(1), h.c(2), h.c(4), h.c(5), h.c(7), h.c(8), h.c(9), h.c(10)], .94); h.fr(h.E, [h.c(1), h.c(2), h.c(4), h.c(5), h.c(7), h.c(8), h.c(9), h.c(10)], .95); });

  sc('f10', h => { const cn = h.at('connected'), o2 = h.at('or', 1), pl = h.at('pile'), g = h.c('3.0'), ls = [...g.querySelectorAll('line')], nd = [...g.children].slice(1);
    h.kin(h.c(6), h.t0 - .2, {gap: .1}); h.c(3)._a = 1;
    nd.forEach((n, k) => { h.pop(n, cn - .3 + (k < 2 ? k * .45 : .9 + (k - 2) * .2), {s: 0}); h.sfx(cn - .3 + (k < 2 ? k * .45 : .9 + (k - 2) * .2), 'tick', .7); }); ls.forEach((l, k) => h.draw(l, cn - .1 + (k ? .55 + (k - 1) * .2 : 0), .5));
    h.inn(h.c(4), cn + 1, {y: 24, z: 0, s: 1, f: 0}); h.pop(h.c(5), o2 - .1);
    h.c(1)._a = 1; [...h.c('1.0').children].forEach((p, k) => { p.classList.add('an'); h.fromTo(p, {opacity: 0, '--ty': '-420px', '--rt': (k % 2 ? 40 : -40) + 'deg'}, {opacity: 1, '--ty': '0px', '--rt': '0deg', duration: .75, ease: 'power2.out'}, pl - .5 + k * .09); }); h.sfx(pl - .2, 'thump', .7); h.shake(pl + .2, 6); h.inn(h.c(2), pl + .3, {y: 24, z: 0, s: 1, f: 0});
    nd.forEach(n => { if (n.firstElementChild) n.firstElementChild.style.scale = '1.4'; });
    const msg = h.mini(360, 952, 1200, 76, '<div class="pill2 or" style="font-size:32px">One query. Similarity + relationships. Connected context.</div>'); MINI.show(msg, cn + 1.5, .5); h.sfx(cn + 1.5, 'confirm', .6);
    h.fr(h.A, [h.c(6)], .62); h.fr(cn + .9, [h.c(3), h.c(4), msg], .86); h.fr(pl + .5, [h.c(1), h.c(2), h.c(3), h.c(4), h.c(5), msg], .92); h.fr(h.E, [h.c(1), h.c(2), h.c(3), h.c(4), h.c(5), h.c(6), msg], .94); });

  sc('f12', h => { const B = [h.at('banking'), h.at('healthcare'), h.at('government')], so = h.at('someone'), wh = h.at('why'), scr = h.c(1), q = h.c('1.0.2'), cur = h.c('1.0.3');
    h.c(3)._a = 1; B.forEach((t, k) => { h.pop(h.c('3.0.' + k), t - .12); h.sfx(t, 'tick'); });
    h.inn(scr, h.t0 - .3, {x: 280, y: 50, z: -600, r: -28, d: 1.4, f: 4}); h.sfx(h.t0 - .1, 'pop');
    h.pop(h.c('1.0.1.2'), so - .1, {s: 0}); h.sfx(so, 'alert'); h.shake(so + .05, 5);
    q._a = 1; h.fromTo(q, {clipPath: 'inset(0% 100% 0% 0%)'}, {clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'steps(30)'}, wh - .2); h.sfx(wh - .2, 'type');
    cur._a = 1; h.live(t => { cur.style.opacity = t > wh - .3 && Math.sin(t * 7) > 0 ? 1 : 0; });
    h.inn(h.c(4), h.at('ask', 0, -.5), {y: 20, z: 0, s: 1, f: 0}); h.kin(h.c(2), h.at('ask', 0, -.3), {gap: .17});
    const rw = h.mini(44, 433, 740, 160, '<div class="rows"><div><b>Alert</b>A-1187 · Rule v3.2</div><div><b>Status</b>Account flagged</div><div><b>Reason</b><span style="color:#ec6408">not shown</span></div></div>'); h.c('1.0').appendChild(rw); if (getComputedStyle(h.c('1.0')).position === 'static') h.c('1.0').style.position = 'relative'; [...rw.firstChild.children].forEach((r, k) => { h.fromTo(r, {opacity: 0, x: -24}, {opacity: 1, x: 0, duration: .45, ease: 'power2.out'}, so + .35 + k * .3); h.sfx(so + .35 + k * .3, 'tick', .5); });
    h.fr(h.A, [h.c(1), h.c(3)], .9); h.fr(so + .9, [h.c(1)], .8); h.fr(h.E, [h.c(1), h.c(2), h.c(3), h.c(4)], .94); });

  sc('f13', h => { const T = [h.at('whether', 0, -.1), h.at('dei', 0, -.1), h.at('path', 0, -.2), h.at('which', 0, -.1), h.at('which', 1, -.1), h.at('when', 0, -.1)], svg = h.c('1.0'), ln = [...svg.querySelectorAll('line')], pad = [...svg.querySelectorAll('ellipse')], N = [1, 2, 3, 4, 5, 6].map(k => h.c('1.' + k));
    h.kin(h.c(3), h.t0 - .2, {gap: .13}); h.c(2)._a = 1; h.pop(h.c('2.0'), h.at('check', 0, -.1), {s: .7}); h.c(1)._a = 1;
    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); dot.setAttribute('r', 13); dot.setAttribute('fill', '#fff'); dot.style.filter = 'drop-shadow(0 0 10px #ff7a1f) drop-shadow(0 0 22px #ff7a1f)'; svg.appendChild(dot); const seg = [];
    T.forEach((t, k) => { h.fade(pad[k], t - .2, .4); h.inn(N[k], t, {y: 0, z: 0, s: .6, d: .6, e: 'power3.out'}); h.sfx(t + .1, k === 5 ? 'alert' : 'pop', k === 5 ? 1 : .8);
      if (k) { const a = T[k - 1] + .35, d = Math.max(.4, t - T[k - 1] - .3), l = ln[k * 2 - 1]; h.draw(ln[k * 2 - 2], a, d, 'power1.inOut'); h.draw(l, a, d, 'power1.inOut'); seg.push([a, d, +l.getAttribute('x1'), +l.getAttribute('y1'), +l.getAttribute('x2'), +l.getAttribute('y2')]); h.sfx(a, 'travel', .5); }
      h.fr(t + .45, k ? N.slice(Math.max(0, k - 2), k + 1) : [h.c(3), N[0]], .8, 0, 0, {max: 1.45}); });
    h.live(T0 => { const s0 = seg.find(g => T0 >= g[0] && T0 <= g[0] + g[1] + .25); if (!s0) { dot.style.opacity = 0; return; } const u = Math.min(1, (T0 - s0[0]) / s0[1]), e = u * u * (3 - 2 * u); dot.setAttribute('cx', s0[2] + (s0[4] - s0[2]) * e); dot.setAttribute('cy', s0[3] + (s0[5] - s0[3]) * e); dot.style.opacity = 1; });
    h.fr(h.A - .2, [h.c(3)], .5); h.fr(h.E, N.concat([h.c(2), h.c(3)]), .95); });

  sc('f14', h => { const T = [h.at('role', 0, -.2), h.at('encryption', 0, -.2), h.at('full', 0, -.2)], MK = [MINI.access, MINI.encrypt, MINI.audit], BX = [[129, 812, 389, 214, 1.15], [730, 812, 399, 214, 1.15], [1344, 812, 389, 214, 1.15]], ms = [];
    h.kin(h.c(4), h.t0 - .2, {gap: .12});
    T.forEach((t, k) => { const c = h.c(k + 1); h.inn(c, t, {y: 220, z: -350, s: .7, d: 1.05, e: 'power3.out'}); h.pop(c.querySelector('.gt > div'), t + .3, {s: .3, d: .6}); h.fade(c.querySelector('.cap'), t + .45, .4); h.sfx(t + .15, 'pop'); h.sfx(t + .45, 'confirm', .5); ms.push(MK[k](h, BX[k], t + .45)); });
    h.fr(h.A, [h.c(1), h.c(2), h.c(3), h.c(4)].concat(ms), .94); h.fr(h.E, [h.c(1), h.c(2), h.c(3), h.c(4)].concat(ms), .95); });

  sc('f16', h => { const fi = h.t0 - .2, nt = h.at('not'), pr = h.at('production'), wk = h.at('workloads'), sc0 = h.at('scale', 0, -.25), dk = [...h.c('2.0').children], tr = [...h.c(1).querySelectorAll('path')];
    h.inn(h.c(8), h.t0 - .25, {y: 20, z: 0, s: 1, f: 0}); const ws = h.split(h.c(7)); ws.forEach((w, k) => { const t = k < 2 ? nt + k * .2 : k < 4 ? pr + (k - 2) * .22 : sc0 + (k - 4) * .12; h.fromTo(w, {opacity: 0, '--ty': '44px', filter: 'blur(0px)'}, {opacity: 1, '--ty': '0px', filter: 'blur(0px)', duration: .5, ease: 'power3.out'}, t); });
    h.c(2)._a = 1; dk.forEach((d0, k) => { d0.classList.add('an'); h.fromTo(d0, {opacity: 0, '--ty': '120px', '--tz': '-300px'}, {opacity: 1, '--ty': '0px', '--tz': '0px', duration: .8, ease: 'power3.out'}, fi + k * .1); h.sfx(fi + k * .1, 'tick', .6);
      F.TL.to(d0, {opacity: 0, '--tx': (700 + k * 130) + 'px', '--ty': (-560 - k * 60) + 'px', '--tz': '300px', '--rt': (60 + k * 20) + 'deg', duration: .75, ease: 'power2.in'}, nt + .05 + k * .06); });
    h.c(1)._a = 1; tr.forEach((p, k) => { h.fromTo(p, {opacity: 0}, {opacity: 1, duration: .25}, nt + .15 + k * .07); F.TL.to(p, {opacity: 0, duration: .6}, nt + 1 + k * .07); }); h.sfx(nt + .1, 'sweep'); h.shake(nt + .15, 6);
    [3, 4, 5].forEach((p, k) => { h.inn(h.c(p), pr - .4 + k * .17, {y: 420, z: -200, s: .8, d: 1, e: 'power3.out', f: 6}); h.sfx(pr + k * .17, 'pop'); });
    h.c(6)._a = 1; h.pop(h.c('6.0'), wk - .1, {s: .5});
    h.fr(h.A, [h.c(2)], .42, 3); h.fr(nt - 2.2, [h.c(3), h.c(4), h.c(5)], .74, 6); h.fr(nt + .9, [h.c(3), h.c(4), h.c(5), h.c(7), h.c(8)], .9, -3); h.fr(sc0 + .9, [h.c(3), h.c(4), h.c(5), h.c(6), h.c(7), h.c(8)], .93, -4); h.fr(h.E, [h.c(3), h.c(4), h.c(5), h.c(6), h.c(7), h.c(8)], .95, 0); });

  sc('f17', h => { const T = [h.at('top', 0, -.3), h.at('jaguar', 0, -.3), h.at('zander') > h.t0 + 2 ? h.at('zander', 0, -.3) : h.at('xand', 0, -.3)], N = [h.at('50') > h.t0 + 2 ? h.at('50') : h.at('fifty'), h.at('three'), h.at('15') > h.t0 + 2 ? h.at('15') : h.at('fifteen')];
    h.kin(h.c(4), h.t0 - .2, {gap: .12});
    const mk = [MINI.bank(h, [262, 408, 400, 172], T[0] + .5, h.at('fraud', 0, -.1)), MINI.jlr(h, [738, 418, 444, 170], T[1] + .5, N[1], h.at('45', 0, -.05)), MINI.xandr(h, [1262, 404, 400, 180], T[2] + .5, N[2])];
    mk.forEach((m, k) => { const g = h.c((k + 1) + '.0'), b = BOXOF(g); g.appendChild(m); m.style.left = (m._box[0] - b[0]) + 'px'; m.style.top = (m._box[1] - b[1]) + 'px'; if (getComputedStyle(g).position === 'static') g.style.position = 'relative'; });
    T.forEach((t, k) => { const c = h.c(k + 1); h.c((k + 1) + '.0.1').style.visibility = 'hidden'; h.inn(c, t, {y: 120, z: -300, s: .86, d: 1, e: 'power3.out'}); h.sfx(t + .15, 'pop'); const num = h.c((k + 1) + '.0.2'), sub = h.c((k + 1) + '.0.3');
      h.pop(num, N[k] - .1, {s: .7}); h.fade(sub, N[k] + .3, .5); h.sfx(N[k], 'confirm', .7); });
    h.count(h.c('1.0.2'), N[0] - .1, 0, 50, v => Math.round(v) + 'M', 1.2); h.count(h.c('3.0.2'), N[2] - .1, 0, 15, v => String(Math.round(v)), 1);
    h.c(5)._a = 1; h.pop(h.c('5.0'), N[2] + 1.2, {s: .8});
    h.fr(h.A, [h.c(4)], .62); h.fr(T[0] + .5, [h.c(1), h.c(2), h.c(3), h.c(4)], .95); h.fr(N[2] + 1.6, [h.c(1), h.c(2), h.c(3), h.c(4), h.c(5)], .95); h.fr(h.E, [h.c(1), h.c(2), h.c(3), h.c(4), h.c(5)], .95); });

  sc('f18', h => { const ev = h.at('every', 0, -.3), Q = [h.at('does', 0, -.1), h.at('does', 1, -.1), h.at('can', 0, -.1)];
    h.kin(h.c(2), h.t0 - .2, {gap: .12}); h.c(1)._a = 1; [...h.c('1.0').children].forEach((r, k) => h.fade(r, ev + k * .15, .6));
    [1, 2, 3].forEach((p, k) => { const c = h.c('1.' + p); c.firstChild.style.scale = '1.13'; h.inn(c, ev + k * .16, {y: 60, z: 0, s: .9, d: .8, e: 'power3.out'}); h.sfx(ev + k * .16 + .1, 'pop'); Q.forEach((t, r) => { const row = c.firstChild.children[r + 1]; row._a = 1; h.fromTo(row, {opacity: 0, x: -30}, {opacity: 1, x: 0, duration: .45, ease: 'power2.out'}, t + k * .22); F.TL.fromTo(row, {filter: 'brightness(2)'}, {filter: 'brightness(1)', duration: .9}, t + k * .22); if (!k) h.sfx(t, 'tick'); }); });
    h.fr(h.A, [h.c(2)], .62); h.fr(ev + .9, [h.c('1.1'), h.c('1.2'), h.c('1.3'), h.c(2)], .86); h.fr(h.E, [h.c('1.1'), h.c('1.2'), h.c('1.3'), h.c(2)], .87); });

  sc('f20', h => { const ma = h.at('match'), tg = h.at('tiger');
    h.inn(h.c(1), h.t0 - .3, {y: 300, z: 0, s: 1, d: 1.6, f: 0}); h.inn(h.c(2), h.t0 - .25, {y: 40, z: -500, s: .7, d: 1.4, f: 0}); h.kin(h.c(3), ma, {gap: .13}); h.c(4)._a = 1; h.pop(h.c('4.0'), tg + .3, {s: .5}); h.sfx(tg + .3, 'confirm');
    h.cam(h.A, 960, 500, -40, 0, 0); h.cam(tg + 1.1, 960, 520, 60, 0, 0); });
})();
