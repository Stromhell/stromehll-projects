# ---------- per-shot foley (video 15, Rockefeller) ----------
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
# ---------- per-shot foley (video 20, Money Laundering) ----------
def squeal(): t = ts(0.18); f = 3200 + 900 * np.sin(2 * np.pi * 14 * t); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.01, 0.08) * 0.18
def burp(): t = ts(0.4); f = 90 + 30 * np.sin(2 * np.pi * 11 * t); return lp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)), 0.1) * env(len(t), 0.02, 0.2) * 0.6
def snapb(): return np.concatenate([click() * 1.2, lp(noise(0.05), 0.4) * env(int(0.05 * SR), 0.001, 0.01) * 0.5])
def knock3(i, t0): [at(i, t0 + k * 0.28, thud(140, 0.25), 0.8) for k in range(3)]
def phone_ring(): return ring()
def vib(d=0.8): t = ts(d); return lp(np.sin(2 * np.pi * 150 * t) * (np.sin(2 * np.pi * 3 * t) > 0), 0.3) * 0.5
def tiptoe(i, t0, t1, g=0.25): [at(i, t, np.concatenate([click() * 0.6, squeak() * 0.6]), g, (-0.2, 0.2)[k % 2]) for k, t in enumerate(np.arange(t0, t1, 0.32))]
def sting_up(): return np.concatenate([tone(NOTE(m), 0.18, 0.15, (1, .5, .2)) for m in (72, 76, 79)] + [tone(NOTE(84), 0.6, 0.4, (1, .5, .2))]) * 0.25
def sting_dn(): return sad_tb()
def oar(i, t0, t1): [at(i, t, water(0.6, 0.5), 0.35) for t in np.arange(t0, t1, 1.3)]
d = lambda i: D(i)
P = lambda i, q: gs(i, TM_(i, q))
# M01 rainy street: rain bed, footsteps under the umbrella, distant thunder, neon buzz
at('M01', 0.0, rain(d('M01')), 0.5); steps('M01', 0.2, 3.6, 0.3, 0.42); at('M01', 1.2, thunder(), 0.25); at('M01', 4.5, buzz(2.0), 0.15); at('M01', gs('M01', W('M01', 'GUS', 1)), sting_dn(), 0.12)
# M02 bank: box slides through the window, thud, ding
steps('M02', 0.3, 2.4, 0.35, 0.5); at('M02', 2.6, paper(0.8), 0.6); at('M02', 3.6, thud(110, 0.4), 0.7); [at('M02', 4 + k * 2.5, thud(120, 0.3), 0.5) for k in range(1, 4) if 4 + k * 2.5 < d('M02') - 0.3]; at('M02', P('M02', 'built to fit'), ding(), 0.35)
# M03 tags stack, fine lands like a gavel
at('M03', P('M03', 'eight hundred'), register(), 0.4); at('M03', P('M03', 'billion'), gavel(), 0.7)
# M04 Muddy tiptoes on marble, magnifier swish
tiptoe('M04', 0.4, d('M04') - 0.5); at('M04', 1.5, whoosh(0.5), 0.3); at('M04', gs('M04', d('M04') - 1.5), squeal(), 0.3)
# M07 cash room: bulb hum, rubber bands snap, notes rustle
at('M07', 0.0, buzz(min(6, d('M07'))), 0.08); [at('M07', t, snapb(), 0.5, rng.uniform(-0.3, 0.3)) for t in np.arange(1.0, d('M07') - 0.5, 1.7)]; flurry('M07', 0.5, 2.0, 0.3); at('M07', P('M07', 'rubber bands'), paper(0.6), 0.5)
# M08 rat squeaks and burps
[at('M08', t, squeal(), 0.5, 0.3) for t in (0.6, 1.1, 2.4)]; at('M08', P('M08', 'percent'), burp(), 0.7); at('M08', 1.0, paper(0.4), 0.4)
# M09 laundromat: machines churn, ding at "clean"
at('M09', 0.4, gurgle(d('M09') - 0.8), 0.35); [at('M09', P('M09', q), ding(), 0.35) for q in ('placement', 'layering', 'integration')]; at('M09', P('M09', 'integration') + 1.5, sting_up(), 0.4)
# M11 car wash: spray, engine, till rings
at('M11', 0.3, spray(min(5.0, d('M11') - 0.5)), 0.35); at('M11', 0.5, engine(4.0), 0.25); at('M11', P('M11', 'real'), register(), 0.45); at('M11', P('M11', 'books'), register(), 0.45)
# M12 Ada's clicker: click, click, long pause, click
[at('M12', t, click() * 2, 0.8) for t in (1.0, 1.6, 2.2, 5.2) if t < d('M12') - 0.2]; at('M12', 0.3, spray(2.0), 0.2)
# M13 papers slap on the counter
at('M13', 0.4, paper(0.4), 0.7); at('M13', gs('M13', W('M13', 'ADA', 1)) - 0.2, paper(0.4), 0.7); at('M13', gs('M13', W('M13', 'VINNIE', 1)), sting_dn(), 0.15)
# M15 helpers march into banks, door bells
steps('M15', 0.3, d('M15') - 0.5, 0.3, 0.3); [at('M15', t, cbell(), 0.25, rng.uniform(-0.5, 0.5)) for t in np.arange(2.0, d('M15') - 1.0, 2.6)]
# M16 monitoring room: bleeps as dots line up, alert
[at('M16', t, bleep(1, f=1400), 0.3, rng.uniform(-0.4, 0.4)) for t in np.arange(0.5, d('M16') - 0.3, 0.45)]; at('M16', P('M16', 'below'), errbuzz(), 0.4)
# M17 stamp: STRUCTURING
at('M17', 0.6, stamp(), 0.9); at('M17', 0.2, paper(0.3), 0.4)
# M19 casino: bag thud, chips clink, slot ding
at('M19', 0.8, thud(80, 0.5), 0.8); clinks('M19', 1.6, 4.0, 10); [at('M19', t, ding(), 0.15, rng.uniform(-0.6, 0.6)) for t in np.arange(3.0, d('M19') - 0.5, 3.1)]
# M20 security room: monitor hum + bleeps
at('M20', 0.0, buzz(min(4, d('M20'))), 0.06); [at('M20', t, bleep(2, f=900), 0.25) for t in np.arange(1.0, d('M20') - 0.5, 2.2)]
# M21 rainy casino night, bags thump down
at('M21', 0.0, rain(d('M21')), 0.45); [at('M21', 1.0 + k * 0.7, thud(70, 0.5), 0.5) for k in range(4)]; at('M21', 2.5, thunder(), 0.3)
# M23 port: gulls, crane creak, invoice flutter
[at('M23', t, gull(), 0.4, rng.uniform(-0.6, 0.6)) for t in (0.5, 3.0, 6.5) if t < d('M23') - 1]; at('M23', 1.0, creak(1.5), 0.4); at('M23', 2.0, flutter(min(3.0, d('M23') - 2.2)), 0.5)
# M24 customs: pen held up, paper rustle, puzzled sting
at('M24', 0.8, clink(), 0.5); at('M24', 2.0, paper(0.5), 0.5); at('M24', gs('M24', d('M24') - 2.0), squeal(), 0.2)
# M25 map: arrows whoosh
[at('M25', t, whoosh(0.6), 0.4, (-0.5, 0.5)[k % 2]) for k, t in enumerate(np.arange(1.0, d('M25') - 0.5, 2.4))]
# M27 nesting dolls pop open
[at('M27', t, pop(), 0.7, rng.uniform(-0.3, 0.3)) for t in np.arange(1.2, min(d('M27') - 0.5, 9.0), 1.5)]
# M28 paper blizzard, typing
flurry('M28', 0.3, 3.0, 0.5); keys('M28', 3.0, d('M28') - 0.3, 0.35)
# M29 mask pops off, reveal sting
at('M29', P('M29', 'register'), sting_up(), 0.35); at('M29', 1.0, pop(), 0.6)
# M31 auction: murmur, paddles, gavel SOLD
murmur('M31', 0.0, d('M31'), 0.12); [at('M31', t, clack() * 2, 0.5, rng.uniform(-0.5, 0.5)) for t in np.arange(1.5, 4.0, 0.5)]; at('M31', gs('M31', P('M31', 'million')), gavel(), 0.8)
# M32 sunny montage: gulls, water
at('M32', 0.0, water(d('M32'), 0.6), 0.25); [at('M32', t, gull(), 0.4, rng.uniform(-0.6, 0.6)) for t in np.arange(0.8, d('M32') - 1, 3.5)]
# M33 yacht party, oars
at('M33', 0.0, water(d('M33'), 0.6), 0.25); murmur('M33', 0.0, d('M33'), 0.08); oar('M33', 1.0, d('M33') - 0.5); at('M33', 2.0, gull(), 0.35)
# M35 Tallinn: wind outside, payments tick past
at('M35', 0.0, wind(d('M35')), 0.25); ticks('M35', 0.4, d('M35') - 0.4, 0.35)
# M36 Howard's desk: clock ticks, papers
ticks('M36', 0.0, d('M36'), 0.2); at('M36', 1.0, paper(0.4), 0.6); at('M36', P('M36', 'no assets') if TM_('M36', 'no assets') else 3.0, paper(0.4), 0.6)
# M37 court: pen scratch, gavel, box thud at the switch
at('M37', 0.8, scrib(1.5), 0.4); at('M37', 2.6, gavel(), 0.8); at('M37', gs('M37', d('M37') - 3.3), thud(110, 0.4), 0.6)
# M39 hawala: phone rings between cities
at('M39', 2.4, phone_ring(), 0.4); at('M39', 3.3, whoosh(0.6), 0.4); at('M39', 6.4, whoosh(0.6), 0.4); at('M39', 4.0, cbell(), 0.3)
# M40 ledger pages flip, finger slides
[at('M40', 0.4 + k * 0.3, flip(), 0.5) for k in range(3)]; at('M40', 1.6, scrib(1.2), 0.3)
# M42 hack: alarm, coins drain
at('M42', 0.5, errbuzz(), 0.4); coins('M42', 1.0, min(5.0, d('M42') - 0.5), 9); [at('M42', t, bleep(3, f=1600), 0.25) for t in np.arange(1.5, d('M42') - 0.5, 2.5)]
# M43 glass wall lights up line by line
[at('M43', t, bleep(1, f=1100 + 80 * k), 0.3) for k, t in enumerate(np.arange(0.6, d('M43') - 0.5, 0.6))]; at('M43', 1.5, whoosh(0.8), 0.3)
# M44 agents knock
steps('M44', 0.2, 2.2, 0.35, 0.5); knock3('M44', 2.5); at('M44', P('M44', 'billion'), sting_up(), 0.3)
# M46 Capone's court: murmur, receipts stack, gavel
murmur('M46', 0.0, d('M46'), 0.1); flurry('M46', 1.0, 3.0, 0.35); at('M46', gs('M46', d('M46') - 2.0), gavel(), 0.8)
# M47 Muddy tiptoes, footprints glow
tiptoe('M47', 0.4, d('M47') - 0.5); [at('M47', t, ding(), 0.12) for t in np.arange(1.5, d('M47') - 1, 3.0)]
# M48 rats chew, bulb flickers
at('M48', 0.0, buzz(min(5, d('M48'))), 0.1); [at('M48', t, squeal(), 0.35, rng.uniform(-0.4, 0.4)) for t in (0.8, 2.0, 3.5) if t < d('M48')]; at('M48', 1.4, click() * 2, 0.6)
# M50 form slides in, stamp of approval
at('M50', 0.6, paper(0.5), 0.6); at('M50', gs('M50', W('M50', 'STROMI', 1)), pop(), 0.5)
# M51 phone buzzes, big red stamp
at('M51', 0.4, vib(0.8), 0.6); at('M51', 1.4, vib(0.8), 0.6); at('M51', 2.4, stamp(), 0.9); at('M51', 2.45, sting_dn(), 0.15)
# M52 checklist ding
[at('M52', 0.6 + k * 0.6, ding(), 0.25) for k in range(3)]
# M53 back to Vinnie's: rain, door bell, footsteps, Ada sits
at('M53', 0.0, rain(d('M53')), 0.3); at('M53', 0.4, cbell(), 0.5); steps('M53', 0.4, 2.2, 0.3, 0.45); at('M53', 2.4, creak(0.4), 0.3)
