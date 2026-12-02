# ---------- per-shot foley (video 24, The Plug) ----------
P = lambda i, q: gs(i, TM_(i, q))
def knock(i, t): [at(i, t + k * 0.32, thud(140, 0.25), 0.55) for k in range(3)]
def drain(i, t0, d, g=0.7): at(i, t0, gurgle(d), g); at(i, t0, water(d), g * 0.6)
def pen(i, t0, d=1.5, g=0.45): at(i, t0, scrib(d), g)
def whistle(d): t = ts(d); f = 2100 + 60 * np.sin(2 * np.pi * 5 * t); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / 0.8) * np.minimum(1, (d - t) / 0.2) * 0.12
def brush(i, t0, t1, g=0.4): [at(i, t, hp(noise(0.22), 0.3) * env(int(0.22 * SR), 0.03, 0.08), g) for t in np.arange(t0, t1, 0.3)]
# K01 payday buzz, cheer, tap gushes, drain gurgles
at('K01', 0.2, smp('0023', None, 1.0), 0.6); at('K01', 0.25, notif(), 0.5); drain('K01', 2.0, D('K01') - 2.5, 0.55); at('K01', 3.0, smp('0193', 'rnd', 3.0, 0.1, 0.5), 0.25)
# K02 calendar pages flip, balance drops
[at('K02', t, flip(), 0.6) for t in np.arange(0.4, 8.0, 1.9)]; [at('K02', t + 0.2, bleep(1, f=700), 0.3) for t in np.arange(0.4, 8.0, 1.9)]; at('K02', 8.6, paper(0.5), 0.35)
# K03 knock, door creak, toolbox set down, sink gurgle
knock('K03', 0.05); at('K03', 0.3, creak(0.6), 0.3); at('K03', 1.5, metal(), 0.35); at('K03', 3.0, gurgle(4.0), 0.25)
# K04 notebook taps
at('K04', 0.4, thud(220, 0.2), 0.5); at('K04', W('K04', 'MABEL') - 0.6, thud(300, 0.12), 0.5); at('K04', W('K04', 'MABEL') - 0.3, thud(300, 0.12), 0.5)
# K05 title card
at('K05', 0.1, whoosh(0.7), 0.4); at('K05', 0.6, ding(), 0.4)
# K07 Tokyo 1904: rickshaw, printing press clanks
hooves('K07', 0.5, 4.0, 0.15); at('K07', 1.0, press(D('K07') - 2.0), 0.35)
# K08 brush strokes for four questions
[at('K08', P('K08', q), scrib(0.8), 0.45) for q in ['coming in', 'save', 'spend', 'better']]
# K09 pen, tea sip
pen('K09', 1.0, 1.2); pen('K09', W('K09', 'PIP', 2) + 0.4, 2.0); at('K09', W('K09', 'MABEL') - 0.5, clink(), 0.3)
# K11 office keys, Gus eats
keys('K11', 0.0, D('K11'), 0.18); at('K11', 0.3, paper(0.4), 0.3)
# K12 flap board flips, transfer ping, confetti
flaps('K12', 0.6, 2.2, 0.5); at('K12', P('K12', 'twenty percent') + 1.0, tap_ok(), 0.45); at('K12', P('K12', 'twenty percent') + 1.4, pop(), 0.5); keys('K12', 0.0, D('K12'), 0.1)
# K13 phone opened and snapped shut
at('K13', W('K13', 'GUS', 2) + 2.0, reg_beep(), 0.3); at('K13', D('K13') - 2.2, click(), 0.8); keys('K13', 0.0, D('K13'), 0.1)
# K15 card tap beep, coins on counter
at('K15', 1.0, tap_ok(), 0.5); [at('K15', t, clink(), 0.55, rng.uniform(-0.3, 0.3)) for t in np.arange(P('K15', 'notes leave'), P('K15', 'notes leave') + 3.0, 0.45)]
# K16 auction gavel, bars rising
at('K16', 1.0, gavel(), 0.5); at('K16', P('K16', 'twice') - 0.5, whoosh(1.2), 0.3)
# K17 pen, delivery buzzes, bags rustle
pen('K17', 1.0, 1.4); [at('K17', t, notif(), 0.35) for t in (3.0, 4.2, 5.4)]; at('K17', W('K17', 'GUS', 2) + 0.5, paper(0.5), 0.3)
# K18 pages fill, strike-through
[at('K18', t, scrib(0.4), 0.35) for t in np.arange(0.5, D('K18') - 3, 1.1)]; at('K18', D('K18') - 2.5, scrib(0.6), 0.6)
# K20 boxes set down
[at('K20', 1.0 + k * 0.5, thud(250, 0.2), 0.5) for k in range(4)]
# K21 numbers pop as written
[at('K21', W('K21', 'PIP') + k * 1.2, pop(), 0.35) for k in range(3)]; at('K21', W('K21', 'MABEL', 1) + 0.3, ding(), 0.25)
# K22 bank: counting twenties, envelope
[at('K22', t, paper(0.15), 0.5) for t in np.arange(0.6, 4.2, 0.2)]; at('K22', W('K22', 'JUNE', 1) - 0.4, paper(0.4), 0.5)
# K23 envelope thinning, board game dice, final grin ding
[at('K23', t, paper(0.3), 0.4) for t in np.arange(2.0, D('K23') - 4, 3.0)]; at('K23', P('K23', 'first month') + 4, rattle(0.6), 0.4); at('K23', D('K23') - 2.5, ding(), 0.35)
# K25 ad pings, LAST CHANCE
at('K25', 1.0, notif(), 0.45); at('K25', 3.0, notif(), 0.4); at('K25', W('K25', 'PIP') - 0.4, tone(NOTE(84), 0.5, 0.4), 0.15)
# K26 flip to last page, pen
[at('K26', 0.4 + k * 0.18, flip(), 0.4) for k in range(6)]; pen('K26', 3.0, 2.5)
# K27 ad pops again, shrug
at('K27', 0.2, notif(), 0.4); at('K27', 3.0, whoosh(0.5), 0.2)
# K28 garage door rolls up, boxes topple
at('K28', 0.0, roll(1.6), 0.6); at('K28', W('K28', 'GUS', 1) - 0.3, creak(0.6), 0.4); at('K28', D('K28') - 4, thud(180, 0.3), 0.4)
# K30 kettle whistles, tea pour
at('K30', 0.0, whistle(2.5), 0.6); at('K30', 2.6, water(2.0, 0.5), 0.35); clinks('K30', W('K30', 'MABEL', 1), W('K30', 'MABEL', 1) + 1, 2)
# K31 card set down
at('K31', 0.5, paper(0.3), 0.4)
# K32 shoe brushing, shine ding
brush('K32', 1.2, 5.0); at('K32', W('K32', 'PIP') - 0.4, ding(), 0.35)
# K34 sports car purrs, honk
at('K34', 0.0, engine(D('K34')), 0.4); at('K34', 0.4, honk(), 0.4)
# K35 two sinks: big gush vs trickle
at('K35', 1.0, gush(4.0), 0.4); drain('K35', P('K35', 'huge tap'), 5.0, 0.5); at('K35', P('K35', 'huge tap') + 6, water(3.0, 0.3), 0.3)
# K36 restaurant door, gold card shine, envelopes
at('K36', 0.2, creak(0.5), 0.3); steps('K36', 0.3, 2.5, 0.35, 0.5); at('K36', W('K36', 'WENDELL', 1) + 0.5, ding(), 0.25); at('K36', W('K36', 'N') - 1.0, paper(0.5), 0.45)
# K37 bus arrives, doors, traffic
at('K37', 0.0, engine(D('K37')) * 0.8, 0.45); at('K37', 2.0, hp(noise(0.6), 0.2) * env(int(0.6 * SR), 0.05, 0.2), 0.5); at('K37', 5.0, honk(), 0.25); ticks('K37', 5.5, D('K37') - 0.5, 0.25)
# K39 month end pages, red circle
at('K39', 0.5, paper(0.6), 0.4); at('K39', P('K39', 'honest look') - 2.0, scrib(0.8), 0.6); at('K39', P('K39', 'honest look') - 1.2, buzz(0.3), 0.6)
# K40 taxi lines light up
[at('K40', W('K40', 'PIP') + k * 0.9, pop(), 0.4) for k in range(3)]; [at('K40', t, flip(), 0.35) for t in (0.2, 1.0, 1.8)]
# K41 bag packing, bus
at('K41', P('K41', 'packs a snack'), paper(0.5), 0.4); at('K41', W('K41', 'JUNE') - 4.0, engine(4.0), 0.4); steps('K41', W('K41', 'JUNE') - 4.0, W('K41', 'JUNE') - 1.0, 0.35, 0.55)
# K42 pencil chart, pops per year
pen('K42', 0.5, 4.0, 0.35); [at('K42', 1.0 + k * 2.0, pop(), 0.35) for k in range(4)]
# K44 fat pencil, chalky numbers
pen('K44', W('K44', 'MABEL', 1) - 0.2, 1.8, 0.55); at('K44', W('K44', 'N') + 0.5, whoosh(0.8), 0.3)
# K45 progress bar fills vs stuck
ticks('K45', 2.0, 12.0, 0.2); at('K45', W('K45', 'GUS') - 0.5, errbuzz(), 0.4); at('K45', W('K45', 'MABEL') + 1.0, cheer(1.2), 0.06)
# K46 table card, 35% glows
at('K46', 0.5, paper(0.3), 0.4); at('K46', D('K46') - 6, ding(), 0.3)
# K48 Stromi pins cards
[at('K48', W('K48', 'STROMI', k) - 0.2, thud(400, 0.12), 0.5) for k in range(1, 4)]
# K49 last two cards
[at('K49', W('K49', 'STROMI', k) - 0.2, thud(400, 0.12), 0.5) for k in range(0, 2)]
# K50 payday buzz, plug in, basin fills with coins
at('K50', 0.5, smp('0023', None, 1.0), 0.5); at('K50', W('K50', 'PIP') - 0.5, squeak(), 0.6); at('K50', W('K50', 'PIP'), water(D('K50') - W('K50', 'PIP') - 0.3, 0.6), 0.4); coins('K50', W('K50', 'PIP') + 0.4, D('K50') - 0.5, 6)
# K51 loud knock, door
knock('K51', 0.0); at('K51', 0.0, thud(120, 0.25), 0.6); at('K51', 0.4, creak(0.6), 0.3)
# K52 notebook slides, toolbox
at('K52', 0.2, paper(0.6), 0.5); at('K52', W('K52', 'MABEL') - 0.6, metal(), 0.25); at('K52', W('K52', 'N') + 0.3, ding(), 0.2)
