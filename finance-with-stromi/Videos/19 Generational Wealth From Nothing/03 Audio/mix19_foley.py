# ---------- per-shot foley (video 19, The Shoebox) ----------
def murmur(i, t0, t1, g=0.12): at(i, t0, cheer(max(0.5, t1 - t0)), g)
def flurry(i, t0, t1, g=0.5): [at(i, t, paper(0.25), g, rng.uniform(-0.5, 0.5)) for t in np.arange(t0, t1, 0.14)]
def stampx(i, t): at(i, t, stamp(), 0.7)
def hl(i, w, n=0): return gs(i, Lt(i, w, n))
def rain(d): t = ts(d); n = len(t); c = hp(noise(d), 0.4) * (rng.random(n) > 0.97) * 1.2; return (lp(noise(d), 0.2) * 0.5 + c) * np.minimum(1, np.minimum(t, d - t) / 0.5)
def fire(d): t = ts(d); n = len(t); c = hp(noise(d), 0.5) * (rng.random(n) > 0.993) * 2.5; return (lp(noise(d), 0.03) * 0.8 + c) * np.minimum(1, np.minimum(t, d - t) / 0.4)
def gavel(): return thud(160, 0.35) * 0.9 + np.concatenate([clack() * 2.5, np.zeros(int(0.35 * SR) - len(clack()))])
def clinkb(): return clink() * 1.4
def hooves(i, t0, t1, g=0.4): [at(i, t + o, clack(), g * w, -0.2) for t in np.arange(t0, t1, 0.5) for o, w in ((0, 1), (0.09, 0.7), (0.25, 0.9), (0.33, 0.6))]
def press(d): t = ts(d); return (lp(noise(d), 0.3) * (np.sin(2 * np.pi * 4 * t) > 0.6) * 0.8 + lp(noise(d), 0.05) * 0.3) * np.minimum(1, np.minimum(t, d - t) / 0.3)
def flash(): return np.concatenate([click() * 1.5, np.zeros(int(0.02 * SR)), hp(noise(0.3), 0.15) * env(int(0.3 * SR), 0.002, 0.08) * 0.5])
def gush(d=3.0): t = ts(d); return smp('0740', 'rnd', d, 0.05, 0.6) * 1.4 + lp(noise(d), 0.02) * np.exp(-t / 1.5) * 3.0
def screw(i, t0, n=4): [at(i, t0 + k * 0.5, squeak(), 0.5) for k in range(n)]
def metal(): f = rng.uniform(300, 500); t = ts(0.6); return (np.sin(2 * np.pi * f * t) + 0.6 * np.sin(2 * np.pi * f * 2.7 * t)) * env(len(t), 0.001, 0.15) * 0.4 + thud(100, 0.6) * 0.5
def pump(i, t0, n): [at(i, t0 + k * 0.6, hp(noise(0.35), 0.15) * env(int(0.35 * SR), 0.08, 0.15) * 0.7, 0.5) for k in range(n)]
W = lambda i, w, n=0: hl(i, w, n)
def spin(d, g=1.0): t = ts(d); return (lp(noise(d), 0.04) * (0.6 + 0.4 * np.sin(2 * np.pi * 1.6 * t)) + np.sin(2 * np.pi * 55 * t) * 0.15) * np.minimum(1, np.minimum(t, d - t) / 0.4) * g
def coinjar(i, t): at(i, t, clinkb(), 0.7); at(i, t + 0.08, clink(), 0.4)
def chalk(d): return scrib(d) * 1.3
# G01 law office, rain on the window, Wendell shuffles the will
at('G01', 0.0, rain(D('G01')), 0.3); at('G01', W('G01', 'OKAFOR') - 0.2, paper(0.5), 0.5); at('G01', W('G01', 'WENDELL') - 0.3, creak(0.5), 0.25)
# G02 shoebox on the desk
at('G02', 0.0, rain(D('G02')), 0.2); at('G02', 0.6, thud(140, 0.3), 0.6); [at('G02', gs('G02', 3.0 + k * 3.5), flip(), 0.45) for k in range(3)]
# G03 lid off, papers, jar clinks
at('G03', 0.0, rain(D('G03')), 0.2); at('G03', 0.8, paper(0.6), 0.6); at('G03', gs('G03', 4.0), clinkb(), 0.5); at('G03', W('G03', 'WENDELL') - 0.3, creak(0.4), 0.25)
# G06 laundry 1985: machines churn, folding
at('G06', 0.2, spin(D('G06') - 0.4), 0.3); [at('G06', gs('G06', 2.0 + k * 2.2), paper(0.3), 0.3) for k in range(4)]; at('G06', W('G06', 'PIP') - 0.3, thud(200, 0.2), 0.3)
# G07 garage: wrench clanks, engine coughs
at('G07', 0.4, metal(), 0.5); at('G07', 1.4, metal(), 0.4); at('G07', W('G07', 'MECHANIC') - 0.5, sputter(), 0.4); at('G07', W('G07', 'MABEL') - 0.2, sad_tb(), 0.15)
# G08 kitchen night: clock ticks, chair creak
ticks('G08', 0.2, D('G08') - 0.2, 0.3); at('G08', W('G08', 'RAY') - 0.4, creak(0.5), 0.3); at('G08', W('G08', 'MABEL') - 0.3, paper(0.3), 0.4)
# G09 the jar: coins drop in
ticks('G09', 0.2, D('G09') - 0.2, 0.25); [coinjar('G09', gs('G09', 1.5 + k * 1.4)) for k in range(4)]
# G11 card statement unfolds
ticks('G11', 0.2, D('G11') - 0.2, 0.25); at('G11', 0.5, paper(0.6), 0.7); at('G11', W('G11', 'RAY') - 0.3, thud(160, 0.2), 0.3)
# G12 years stack up
[at('G12', gs('G12', 1.5 + k * 0.5), clack(), 0.3, rng.uniform(-0.4, 0.4)) for k in range(14)]; at('G12', hl('G12', 'N', 1), whoosh(0.6), 0.4)
# G13 Mabel's plan: jar, pen
at('G13', 0.5, scrib(2.0), 0.4); coinjar('G13', W('G13', 'MABEL') + 0.3); at('G13', W('G13', 'RAY') - 0.2, creak(0.4), 0.25)
# G14 laundry: washers spin, sign taped
at('G14', 0.2, spin(D('G14') - 0.4), 0.3); at('G14', W('G14', 'PIP') - 0.3, tear(), 0.4)
# G16 1987 notice board: steps, pin
steps('G16', 0.3, 3.0, 0.3, 0.6); at('G16', W('G16', 'HANK') - 0.3, paper(0.3), 0.4); at('G16', W('G16', 'MABEL') - 0.2, click(), 0.5)
# G17 the robot takes a slice of pay
at('G17', 0.2, spin(D('G17') - 0.4), 0.2); at('G17', gs('G17', 1.0), bleep(3), 0.5); coinjar('G17', gs('G17', 2.0)); coinjar('G17', gs('G17', 3.2))
# G18 bank lobby
murmur('G18', 0.2, D('G18') - 0.2, 0.08); at('G18', 0.5, cbell(), 0.3); at('G18', W('G18', 'GUS') - 0.3, paper(0.4), 0.4); steps('G18', 0.4, 2.2, 0.25, 0.6)
# G19 the fee test
murmur('G19', 0.2, D('G19') - 0.2, 0.06); coins('G19', gs('G19', 3.0), gs('G19', 6.0), 8); at('G19', hl('G19', 'N', 1), sad_tb(), 0.15)
# G20 rule of 72 on the board
ticks('G20', 0.2, D('G20') - 0.2, 0.2); at('G20', gs('G20', 1.0), chalk(3.0), 0.5); at('G20', W('G20', 'RAY') + 0.5, chalk(1.5), 0.4)
# G22 machines break, flood
at('G22', 0.3, errbuzz(), 0.4); at('G22', 0.6, powerdown(), 0.5); at('G22', 0.8, water(D('G22') - 1.2), 0.3); at('G22', W('G22', 'HANK') - 0.3, thud(120, 0.3), 0.3)
# G23 Mabel fixes washer 2: screws, clank, it spins again
at('G23', 0.2, water(gs('G23', 4.0)), 0.25); screw('G23', 0.8, 4); at('G23', gs('G23', 3.0), metal(), 0.5); at('G23', q('G23', 'nobody in the building'), spin(4.0), 0.4); at('G23', q('G23', 'nobody in the building'), ding(), 0.3)
# G24 Ray dreams of buying things
ticks('G24', 0.2, D('G24') - 0.2, 0.2); [at('G24', gs('G24', 1.5 + k * 0.6), pop(), 0.4, (k - 1) * 0.4) for k in range(3)]
# G25 birthday cake, plates
at('G25', 0.4, clinkb(), 0.4); at('G25', 1.2, clink(), 0.4); at('G25', W('G25', 'RAY') - 0.3, creak(0.4), 0.25)
# G26 Ray leaves; the door
steps('G26', 0.3, 4.3, 0.35, 0.6); at('G26', 4.4, creak(0.6), 0.5); at('G26', 4.9, thud(90, 0.5), 0.7); at('G26', 5.4, sad_tb(), 0.18)
# G28 laundromat for sale: shop bell, steps
at('G28', 0.4, cbell(), 0.5); steps('G28', 0.6, 3.0, 0.3, 0.6); at('G28', W('G28', 'OWNER') - 0.3, creak(0.4), 0.25)
# G29 broken machines, $12 fix
at('G29', 0.4, errbuzz(), 0.3); screw('G29', gs('G29', 3.0), 3); at('G29', gs('G29', 5.0), spin(3.0), 0.35); at('G29', gs('G29', 5.0), ding(), 0.3)
# G30 bank loan, stamp
murmur('G30', 0.2, D('G30') - 0.2, 0.07); at('G30', W('G30', 'BANKER') - 0.2, paper(0.4), 0.4); stampx('G30', gs('G30', D('G30') - 2.0))
# G31 busy laundromat, till
murmur('G31', 0.2, D('G31') - 0.2, 0.1); at('G31', 0.3, spin(D('G31') - 0.6), 0.25); at('G31', W('G31', 'SON') - 0.4, register(), 0.4); coins('G31', gs('G31', 3.0), gs('G31', 4.5), 6)
# G32 2008: flood, crash
at('G32', 0.3, thunder(), 0.4); at('G32', 0.6, water(D('G32') - 1.0), 0.3); at('G32', W('G32', 'PIP') - 0.3, sad_tb(), 0.2)
# G33 emergency fund chart
ticks('G33', 0.2, D('G33') - 0.2, 0.2); at('G33', gs('G33', 2.0), whoosh(0.5), 0.3)
# G35-G37 planner's office: papers, pen, ticks
at('G35', 0.5, creak(0.5), 0.25); at('G35', W('G35', 'PLANNER') - 0.3, paper(0.5), 0.5); at('G35', gs('G35', 4.0), scrib(2.0), 0.4)
at('G36', 0.5, paper(0.4), 0.4); at('G36', gs('G36', D('G36') - 3.0), gavel(), 0.6)
[at('G37', gs('G37', 1.0 + k * 0.8), scrib(0.4), 0.5) for k in range(4)]; at('G37', gs('G37', 5.0), ding(), 0.3)
# G39 three generations panels
[at('G39', gs('G39', 1.0 + k * 1.8), thud(180, 0.2), 0.35) for k in range(3)]; at('G39', gs('G39', 6.0), tear(), 0.3)
# G40 Wendell asks for $20,000
clinks('G40', 0.5, 2.0, 3); at('G40', W('G40', 'MABEL') - 0.3, thud(150, 0.25), 0.35)
# G41 three jars on the table
[coinjar('G41', gs('G41', 1.0 + k * 1.2)) for k in range(3)]; at('G41', W('G41', 'DOT') - 0.3, clink(), 0.4)
# G42-G43 custodial Roth: till, pen, trains
at('G42', 0.4, spin(D('G42') - 0.8), 0.2); at('G42', gs('G42', 2.0), scrib(1.5), 0.4); at('G42', gs('G42', 5.0), register(), 0.35)
at('G43', 0.5, roll(3.0), 0.3); at('G43', 1.2, honk(), 0.3); at('G43', gs('G43', 5.0), ding(), 0.3)
# G44 law office again, rain
at('G44', 0.0, rain(D('G44')), 0.3); at('G44', W('G44', 'OKAFOR') - 0.2, paper(0.5), 0.5)
# G46-G47 Stromi's wallet cards
[at('G46', gs('G46', 1.0 + k * 2.0), flip(), 0.45) for k in range(3)]; [at('G47', gs('G47', 1.0 + k * 1.5), flip(), 0.4) for k in range(3)]
# G48-G49 the jars passed to Dot
at('G48', 0.0, rain(D('G48')), 0.2); at('G48', W('G48', 'DOT') - 0.3, thud(140, 0.3), 0.4); [coinjar('G48', gs('G48', D('G48') - 3.0 + k * 0.6)) for k in range(3)]
at('G49', 0.4, paper(0.4), 0.4); at('G49', gs('G49', D('G49') - 2.5), ding(), 0.3)
