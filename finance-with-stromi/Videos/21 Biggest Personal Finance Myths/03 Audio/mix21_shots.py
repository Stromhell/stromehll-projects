# ---------- per-shot foley (video 21, The Rulebook) ----------
P = lambda i, q: gs(i, TM_(i, q))
def stamp_it(i, t): at(i, t, stamp(), 0.85); at(i, t + 0.02, thud(70, 0.4), 0.5)
def jarcoin(i, t): at(i, t, clinkb(), 0.5, rng.uniform(-0.2, 0.2))
# M01 first paycheck, knock, book THUD
at('M01', 0.4, paper(0.6), 0.5); at('M01', W('M01', 'WENDELL') - 2.4, thud(140, 0.25), 0.5); at('M01', W('M01', 'WENDELL') - 2.0, thud(140, 0.25), 0.5); steps('M01', W('M01', 'WENDELL') - 2.2, W('M01', 'WENDELL') - 0.4, 0.3, 0.45)
at('M01', W('M01', 'WENDELL') - 0.05, thud(60, 0.7), 1.2); at('M01', W('M01', 'PIP', 1) - 0.2, creak(0.5), 0.3)
# M02 pages flip by themselves
[at('M02', t, flip(), 0.55) for t in np.arange(0.3, TM_('M02', 'Some of them'), 0.7)]
# M03 stamp
stamp_it('M03', P('M03', 'trial') + 0.2); at('M03', W('M03', 'WENDELL') + 0.2, clink(), 0.2)
# M06 noodles, coins in the jar, lights off
[jarcoin('M06', t) for t in np.arange(0.5, D('M06') - 0.5, 1.2)]; at('M06', D('M06') * 0.45, click(), 0.8)
# M07 split screen whooshes
[at('M07', t, whoosh(0.4), 0.3) for t in np.arange(2.5, TM_('M07', 'Economists') - 0.5, 2.2)]
# M08 jars set down
[at('M08', W('M08', 'PIP', k) - 0.1, thud(300, 0.15), 0.5) for k in range(3)]; at('M08', W('M08', 'MABEL', 3) - 0.6, smp('1193', 'rnd', 0.6, 0.02, 0.2), 0.3)
# M09 pencil + stamp
at('M09', 1.2, scrib(2.2), 0.5); stamp_it('M09', 0.7)
# M11 street, evening; laugh
steps('M11', 0.3, 1.8, 0.2, 0.6)
# M12 tags blow away like leaves
at('M12', 0.2, wind(D('M12')), 0.25); [at('M12', P('M12', q), paper(0.35), 0.5, rng.uniform(-0.5, 0.5)) for q in ['mortgage interest', 'property tax', 'insurance', 'repairs', 'thousands in fees']]
# M13 coins into the invested jar
[jarcoin('M13', t) for t in np.arange(1.6, TM_('M13', 'When economists') - 0.3, 0.6)]
# M14 drip, phone, stamp
[at('M14', t, tone(1800, 0.12, 0.05, (1, .3)), 0.25) for t in np.arange(0.4, W('M14', 'PIP'), 0.72)]; at('M14', W('M14', 'MABEL') - 0.2, bleep(2), 0.35); stamp_it('M14', D('M14') - 2.8)
# M16 fire behind the door
at('M16', 0.0, fire(D('M16')), 0.35)
# M17 door opens: heat blast
at('M17', 0.5, creak(0.5), 0.5); at('M17', 0.6, fire(W('M17', 'JUNE') - 0.6), 0.9); at('M17', W('M17', 'JUNE') - 0.2, thud(90, 0.5), 0.9)
# M18 quiet door
at('M18', 0.4, creak(0.8), 0.3)
# M20 mattress lift, bills shrink
at('M20', 0.3, creak(0.6), 0.3); at('M20', W('M20', 'N') + 1.0, whoosh(1.2), 0.2)
# M21 Gus bursts in with paper; jar cracks
steps('M21', max(0.3, W('M21', 'GUS') - 2.5), W('M21', 'GUS') - 0.3, 0.4, 0.3); at('M21', W('M21', 'GUS') - 0.3, paper(0.6), 0.7); at('M21', P('M21', 'thirteen'), clinkb(), 0.8); at('M21', P('M21', 'thirteen'), thud(400, 0.2), 0.5)
# M22 scale creaks
at('M22', 0.5, creak(1.2), 0.15)
# M24 polishing, hum
[at('M24', t, sweep(0.4), 0.4) for t in np.arange(0.3, D('M24') - 0.5, 0.9)]
# M25 calendar pages tear
[at('M25', t, paper(0.25), 0.6) for t in np.arange(0.5, TM_('M25', 'two hundred') + 0.5, 0.45)]
# M26 Pip's steps, stamp
steps('M26', 0.0, W('M26', 'PIP') - 0.3, 0.3, 0.5); stamp_it('M26', P('M26', 'data says no'))
# M28 pie knife + plate
at('M28', W('M28', 'PIP') - 0.6, clink(), 0.6); at('M28', W('M28', 'PIP') - 0.3, clink(), 0.4)
# M29 chalk
[at('M29', t, scrib(0.8), 0.45) for t in (0.4, P('M29', 'drops'), P('M29', 'ninety eight'))]
# M30 mugs
at('M30', W('M30', 'GUS') - 0.2, clink(), 0.6); at('M30', W('M30', 'GUS') + 0.4, clink(), 0.6); stamp_it('M30', W('M30', 'MABEL') + 1.0)
# M32 BUY/SELL button mashing, ticker
for a, b in ((W('M32', 'GUS'), W('M32', 'GUS', 1)), (W('M32', 'GUS', 1), W('M32', 'PIP'))):
    [at('M32', t, click(), 0.8) for t in np.arange(a, b - 0.1, 0.22)]
ticks('M32', 0.2, D('M32') - 0.2, 0.25)
# M33 chalk lines drawing
at('M33', 0.5, scrib(3.0), 0.35)
# M34 stamp
stamp_it('M34', W('M34', 'PIP', 1) + 0.8)
# M36 track: crowd, horses whinny-ish shuffle
murmur('M36', 0.0, D('M36'), 0.15); hooves('M36', 0.2, 2.0, 0.15)
# M37 the race
at('M37', 0.4, bell(), 0.6); hooves('M37', 0.4, D('M37') - 1.0, 0.45); murmur('M37', 0.3, D('M37'), 0.35); at('M37', D('M37') - 1.4, cheer(1.6), 0.4)
# M38 trophy ding, milk cart
at('M38', 0.3, ding(), 0.4); at('M38', P('M38', 'five years later'), roll(2.0), 0.3); [at('M38', P('M38', 'five years later') + k * 0.5, clink(), 0.25) for k in range(4)]
# M40-42 study: fire crackle, letter paper, scoreboard
at('M40', 0.0, fire(D('M40')), 0.25); at('M41', 0.0, fire(D('M41')), 0.2); at('M41', 0.3, paper(0.6), 0.6); at('M42', 0.0, fire(D('M42')), 0.15)
at('M42', P('M42', 'seven point one'), ding(), 0.35); at('M42', P('M42', 'two point two'), thud(90, 0.4), 0.6); stamp_it('M42', P('M42', 'Just not what') + 0.5)
# M44 Gus at the window
at('M44', W('M44', 'GUS') - 0.2, thud(220, 0.2), 0.5); ticks('M44', W('M44', 'GUS'), D('M44') - 0.2, 0.15)
# M45 seasons pass: clock ticks
ticks('M45', 0.0, D('M45'), 0.35)
# M46 day grid fill, then Gus hides
[at('M46', t, click(), 0.25) for t in np.arange(0.3, 1.6, 0.08)]; at('M46', W('M46', 'GUS') + 0.3, thud(130, 0.3), 0.6)
# M47 monthly machine: steady coins
[jarcoin('M47', t) for t in np.arange(0.6, D('M47') - 0.3, 1.0)]
# M49-50 Stromi pins cards
[at('M49', P('M49', q), thud(500, 0.12), 0.5) for q in ('One. Build', 'Two. Kill', 'Three. Save')]; stamp_it('M49', 0.6)
[at('M50', P('M50', q), thud(500, 0.12), 0.5) for q in ('Four.', 'Five.')]
# M51 years later: door, steps
at('M51', 0.1, creak(0.5), 0.3); steps('M51', 0.2, max(1.2, W('M51', 'DOT') - 0.2), 0.3, 0.45); at('M51', W('M51', 'DOT') + 0.2, paper(0.4), 0.5)
# M52 thin book slides, stamp
at('M52', 0.3, paper(0.5), 0.6); stamp_it('M52', 1.2); [at('M52', W('M52', 'DOT', 1) + k * 0.35, flip(), 0.5) for k in range(4)]
# M54 end screen chime
at('M54', 0.6, ding(), 0.25)
