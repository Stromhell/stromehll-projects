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
