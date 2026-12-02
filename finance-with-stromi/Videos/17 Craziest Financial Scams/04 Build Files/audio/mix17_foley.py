# ---------- per-shot foley (video 17, Scam Machine) ----------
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
def ring(d=1.2): t = ts(d); return (np.sin(2 * np.pi * 440 * t) + np.sin(2 * np.pi * 480 * t)) * (np.sin(2 * np.pi * 20 * t) > 0) * (t % 0.6 < 0.4) * 0.12
def typing(i, t0, t1, g=0.4): keys(i, t0, t1, g)
def hiss(d): t = ts(d); return hp(noise(d), 0.3) * 0.06 * np.minimum(1, np.minimum(t, d - t) / 0.3)
def waves(d): t = ts(d); return lp(noise(d), 0.03) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.15 * t)) * np.minimum(1, np.minimum(t, d - t) / 0.5) * 1.2
def scoot(d): t = ts(d); return lp(np.sign(np.sin(2 * np.pi * 70 * t)) * 0.3 + noise(d) * 0.2, 0.1) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.3 * t)) * np.minimum(1, np.minimum(t, d - t) / 0.4)
def buzzp(): return np.concatenate([buzz(0.25), np.zeros(int(0.1 * SR)), buzz(0.25)]) * 2
def lev(i, t): at(i, t, metal(), 0.35); at(i, t + 0.05, clack(), 0.5)
# S01 Boston queue: newsboy runs, crowd murmur, jar of coins
murmur('S01', 0.2, D('S01') - 0.2, 0.08); steps('S01', 0.2, gs('S01', W('S01', 'PIP') + 3), 0.25, 0.32); at('S01', W('S01', 'PIP') - 0.2, paper(0.5), 0.5); [at('S01', W('S01', 'GUS') - 0.3 + k * 0.1, clink(), 0.3) for k in range(3)]
# S02 Ponzi's office: cash stacking, drawers, cash register
murmur('S02', 0.2, D('S02') - 0.2, 0.1); flurry('S02', 0.8, 3.0, 0.3); at('S02', 2.0, register(), 0.35); coins('S02', 4.0, 7.0, 6); at('S02', gs('S02', 9.0), creak(0.4), 0.3)
# S03 the machine: steam, hum, levers clunk
at('S03', 0.0, amb_synth('hum', D('S03')), 0.4); at('S03', 0.6, spray(1.2), 0.25); [lev('S03', gs('S03', W('S03', 'N', 1) + 2 + k * 0.5)) for k in range(5)]; at('S03', gs('S03', W('S03', 'N', 1) + 5), ding(), 0.2)
# S06 coupon under the lamp, paper
at('S06', 0.5, paper(0.4), 0.6); at('S06', W('S06', 'CHARLES') - 0.2, flip(), 0.4)
# S07 coupons stacking up
[at('S07', gs('S07', 0.7 + k * 0.08), flip(), 0.25, rng.uniform(-0.4, 0.4)) for k in range(30)]; at('S07', gs('S07', W('S07', 'N', 1) + 1.2), metal(), 0.35); at('S07', gs('S07', W('S07', 'N', 1) + 4.6), metal(), 0.35)
# S08 newsroom: typewriter, paper slams, crowd
typing('S08', 0.2, gs('S08', 1.2), 0.5); at('S08', 1.1, thud(140, 0.3), 0.5); at('S08', 1.3, whoosh(0.5), 0.4); at('S08', W('S08', 'PIP', 1) - 0.3, sad_tb(), 0.15)
# S09 courthouse steps, camera flashes, ship horn
[at('S09', gs('S09', 1.0 + k * 0.9), flash(), 0.5, rng.uniform(-0.5, 0.5)) for k in range(4)]; steps('S09', 0.5, gs('S09', 3.5), 0.3, 0.55)
# S11 phone room: phones ringing, shouting
murmur('S11', 0.2, D('S11') - 0.2, 0.18); [at('S11', gs('S11', 0.4 + k * 1.3), ring(1.0), 0.4, rng.uniform(-0.6, 0.6)) for k in range(5)]; typing('S11', 1.0, gs('S11', 5.0), 0.3)
# S12 balloon pump, pop
[at('S12', gs('S12', W('S12', 'N') + 4 + k * 0.6), hp(noise(0.3), 0.2) * env(int(0.3 * SR), 0.05, 0.1), 0.4) for k in range(8)]; at('S12', gs('S12', 0.3), ring(0.8), 0.2)
# S13 phone call: ring, pick up, TV dinner
at('S13', 0.2, ring(1.2), 0.5); at('S13', 1.4, click(), 0.6); at('S13', W('S13', 'N') - 0.2, metal(), 0.35)
# S14 expelled stamp, gavel
at('S14', 0.6, stamp(), 0.7); at('S14', W('S14', 'N', 1) - 0.3, gavel(), 0.8)
# S16 Madoff office: quiet clock, velvet rope, murmurs
ticks('S16', 0.3, D('S16') - 0.3, 0.25); murmur('S16', 0.2, D('S16') - 0.2, 0.04)
# S17 chart, pointing, lever
at('S17', W('S17', 'GUS') - 0.2, flip(), 0.3); at('S17', W('S17', 'N') - 0.1, metal(), 0.35)
# S18 printers spewing fake statements
at('S18', 0.3, press(D('S18') - 0.6), 0.35); flurry('S18', 1.0, gs('S18', 6.0), 0.25)
# S19 envelopes thump onto the pile
[at('S19', gs('S19', 0.5 + k * 1.1), thud(200, 0.2), 0.35) for k in range(6)]; at('S19', gs('S19', W('S19', 'HARRY') - 0.4), paper(0.4), 0.4)
# S20 crash: alarms, crowd panic, line snaps
at('S20', 0.4, errbuzz(), 0.3); at('S20', 3.0, thud(70, 0.6), 0.6); murmur('S20', 2.0, gs('S20', 9.0), 0.15)
# S21 gavel, sentence
at('S21', 0.5, gavel(), 0.8); at('S21', gs('S21', W('S21', 'N') + 10), stamp(), 0.6)
# S23 trading floor: keys, ticker
typing('S23', 0.3, D('S23') - 0.3, 0.25); ticks('S23', 0.3, D('S23') - 0.3, 0.2)
# S24 board call, phone rings, buy clicks
at('S24', 0.4, paper(0.3), 0.3); at('S24', gs('S24', W('S24', 'N') + 9.5), ring(1.0), 0.5); [at('S24', gs('S24', W('S24', 'N') + 12 + k * 0.2), click(), 0.4) for k in range(6)]
# S25 FBI van: tape hiss, reels, coffee
at('S25', 0.0, hiss(D('S25')), 1.0); at('S25', 0.0, amb_synth('hum', D('S25')), 0.3); at('S25', W('S25', 'AGENT', 2) - 0.2, clink(), 0.4)
# S26 gavel, stamp
at('S26', 0.6, gavel(), 0.8); stampx('S26', gs('S26', W('S26', 'N') + 4))
# S28 lab: polite applause, machine beep
at('S28', 3.0, cheer(2.0), 0.15); at('S28', 1.5, reg_beep(), 0.4); at('S28', gs('S28', W('S28', 'N', 1)), tap_ok(), 0.4)
# S29 the shy machine, hidden door creaks
[at('S29', gs('S29', 0.8 + k * 1.2), reg_beep(), 0.2) for k in range(4)]; at('S29', W('S29', 'N') - 0.2, creak(0.8), 0.5)
# S30 magazine covers, camera flashes
[at('S30', gs('S30', 0.6 + k * 0.4), flash(), 0.4, (k - 1) * 0.4) for k in range(3)]; at('S30', W('S30', 'GUS') - 0.3, whoosh(0.4), 0.3)
# S31 newsroom: paper slams, sparks
typing('S31', 0.2, 2.0, 0.4); at('S31', gs('S31', W('S31', 'N') + 3), thud(140, 0.3), 0.5); at('S31', W('S31', 'N', 1) - 0.4, errbuzz(), 0.25)
# S33 KL: fireworks crackle, applause
at('S33', 0.8, cheer(3.0), 0.25); [at('S33', gs('S33', 1.0 + k * 0.7), thud(60, 0.6), 0.25, rng.uniform(-0.6, 0.6)) for k in range(5)]
# S34 pipes: flowing water, valve squeak
at('S34', gs('S34', W('S34', 'N') + 6), water(4.0), 0.3); at('S34', gs('S34', W('S34', 'N') + 6.5), squeak(), 0.5)
# S35 yacht, jet, party
at('S35', 0.0, waves(min(6.0, D('S35'))), 0.35); at('S35', 2.0, gull(), 0.4); murmur('S35', gs('S35', W('S35', 'GUS') - 0.5), D('S35') - 0.2, 0.15)
# S36 bond signing, stamp
at('S36', 1.0, scrib(1.5), 0.4); stampx('S36', gs('S36', W('S36', 'N', 1) + 8))
# S37 protests, gavel
murmur('S37', 0.2, 4.0, 0.15); at('S37', gs('S37', 6.0), gavel(), 0.8)
# S39 Bahamas office: waves, keyboard clicks, video game bleeps
at('S39', 0.0, waves(D('S39')), 0.12); at('S39', 0.0, gull(), 0.3); [at('S39', gs('S39', 1.0 + k * 0.5), bleep(2, 0.08, 900 + 200 * (k % 3)), 0.15) for k in range(8)]
# S40 back door conveyor
at('S40', 0.5, roll(gs('S40', W('S40', 'GUS')) - 0.6), 0.25); at('S40', W('S40', 'SAM', 1) - 0.2, creak(0.4), 0.3)
# S41 token tower falls, crash
at('S41', gs('S41', W('S41', 'N') + 6), thud(90, 0.6), 0.5); at('S41', gs('S41', W('S41', 'N', 1) + 4), errbuzz(), 0.3); murmur('S41', gs('S41', W('S41', 'N', 1) + 6), D('S41') - 0.2, 0.15)
# S42 empty vault door, moth, gavel
at('S42', 0.4, creak(1.2), 0.5); at('S42', gs('S42', W('S42', 'N') + 6), gavel(), 0.7)
# S44 Saigon street: scooters, horns, chatter
at('S44', 0.0, scoot(D('S44')), 0.15); murmur('S44', 0.2, D('S44') - 0.2, 0.08); [at('S44', gs('S44', 1.5 + k * 3.1), bleep(1, 0.1, 700), 0.15) for k in range(4)]
# S45 loan desk stamps
[stampx('S45', gs('S45', W('S45', 'CLERK') + k * 0.5)) for k in range(3)]; at('S45', W('S45', 'CLERK', 3) - 0.2, sad_tb(), 0.15)
# S46 crates of cash thud into a van
[at('S46', gs('S46', 0.7 + k * 0.17), thud(110, 0.25), 0.25, rng.uniform(-0.4, 0.4)) for k in range(24)]; at('S46', 0.4, engine(3.0), 0.15)
# S47 gavel, pen crosses it out
at('S47', 0.5, gavel(), 0.8); at('S47', gs('S47', W('S47', 'N') + 6), stamp(), 0.6)
# S49-S51 Stromi's desk: little levers
lev('S49', W('S49', 'STROMI', 1)); lev('S49', W('S49', 'STROMI', 2)); lev('S50', W('S50', 'STROMI')); lev('S50', W('S50', 'STROMI', 1)); at('S50', W('S50', 'STROMI', 1) + 2, ring(0.6), 0.3); at('S50', W('S50', 'STROMI', 1) + 2.3, thud(200, 0.15), 0.4); lev('S51', 0.4); at('S51', 1.5, tick(), 0.4)
# S52 back in Boston, Gus steps out of line
murmur('S52', 0.2, D('S52') - 0.2, 0.08); steps('S52', 0.6, 2.4, 0.35, 0.5)
# S53 2026: phone buzz, delete swoosh
at('S53', 0.5, buzzp(), 0.5); at('S53', W('S53', 'GUS') + 0.2, whoosh(0.4), 0.4); at('S53', W('S53', 'GUS') + 0.4, reg_beep(), 0.4)
