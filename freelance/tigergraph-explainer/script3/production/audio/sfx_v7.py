"""v14: the +1 s offset was wrong (measured with a timeline probe: scene time = film time), removed. Script 5 v3 SFX (v11: +1 s, because scene timelines run 1 s behind film time since world() places its drift at -1): placed from the cue lists each animated scene exports (window.CUES -> RENDER/scNN.cues.json),
so every sound sits on the frame where its object moves. All sounds synthesized in code (no samples).
usage: python3 sfx_v2.py RENDER_DIR PLAN.json OUT.wav"""
import json, sys, os, numpy as np, soundfile as sf
SR = 44100
R, PLAN, OUT = sys.argv[1], json.load(open(sys.argv[2])), sys.argv[3]
T = sum(p["dur"] for p in PLAN) + 1
N = int(T * SR); out = np.zeros((N, 2), np.float32); rng = np.random.default_rng(5)
def add(x, t, pan=0.0, g=1.0):
    i = max(0, int(t * SR)); j = min(N, i + len(x))
    if j > i: out[i:j, 0] += x[:j-i] * g * (1 - pan) ; out[i:j, 1] += x[:j-i] * g * (1 + pan)
def sm(x, k): return np.convolve(x, np.ones(k) / k, mode="same").astype(np.float32)
def env(n, a=.005, d=6): t = np.arange(n) / SR; return (np.minimum(1, t / a) * np.exp(-t * d)).astype(np.float32)
from scipy.signal import butter, sosfilt
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x).astype(np.float32)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x).astype(np.float32)
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x).astype(np.float32)
# v4 palette (client 29 Nov: v3 sounded game-like): no FM zaps, no bright sine chimes, no beeping alarm. Soft air moves,
# short filtered interface ticks, low felt hits and warm two-note confirms.
def noise(n): return rng.standard_normal(n).astype(np.float32)
def whoosh(d=.55):
    n = int(d * SR); p = np.linspace(0, 1, n); x = noise(n)
    return ((bp(x, 300, 1800) * (1 - p) + bp(x, 700, 4200) * p) * np.sin(np.pi * p) ** 2.2 * 1.6).astype(np.float32)
def tone(f, d, dec, a=.004):
    n = int(d * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) * np.minimum(1, t / a) * np.exp(-t * dec)).astype(np.float32)
def thump(d=.5):
    n = int(d * SR); t = np.arange(n) / SR; f = 48 + 50 * np.exp(-t * 30)
    return lp(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9), 220)
def mx(*xs):
    y = np.zeros(max(len(x) for x in xs), np.float32)
    for x in xs: y[:len(x)] += x
    return y
# v5 (Pushpam 29 Nov: more tech-related SFX; music is good): a digital interface palette. Short data grains, crisp UI ticks,
# two-step blips with a small echo, soft scanner sweeps, low digital thunks. Still no pitch-bend zaps or long chimes.
def tick(f=2200, d=.018):
    n = int(d * SR); return bp(noise(n + 400), f * .6, f * 1.5)[200:200 + n] * np.exp(-np.arange(n) / SR * 260).astype(np.float32) * 2.2
def bit(f, d=.03, g=1.0):          # one short clean data tone with a fast gate
    n = int(d * SR); t = np.arange(n) / SR; e = np.minimum(1, t / .002) * np.minimum(1, (d - t) / .006)
    return (np.sin(2 * np.pi * f * t) * e * g).astype(np.float32)
def echo(x, dt=.11, fb=.32, k=3):
    n = len(x) + int(dt * SR * k); y = np.zeros(n, np.float32); y[:len(x)] = x
    for i in range(1, k + 1): o = int(dt * SR * i); y[o:o + len(x)] += lp(x, 3000) * fb ** i
    return y
def seq(fs, step=.045, d=.03, g=.3):
    n = int((step * len(fs) + d) * SR) + 8; y = np.zeros(n, np.float32)
    for k, f in enumerate(fs): b = bit(f, d, g); o = int(k * step * SR); y[o:o + len(b)] += b
    return y
def grains(d=.5, lo=1500, hi=5200, m=14, g=.16):
    n = int(d * SR); y = np.zeros(n + 2000, np.float32)
    for _ in range(m): b = bit(rng.uniform(lo, hi), rng.uniform(.006, .016), g); o = rng.integers(0, n); y[o:o + len(b)] += b
    return y[:n]
def pop(): return echo(mx(seq([1175, 1568], .04, .028, .32), tick(2600, .008) * .35), .1, .28, 2)
def tink(): return echo(mx(bit(2349, .022, .2), tick(4200, .006) * .25), .09, .25, 2)
def confirm(fs=(784, 1175, 1568)): return echo(lp(seq(fs, .07, .075, .3), 4200), .14, .3, 3)
def riser(d=1.4):
    n = int(d * SR); p = np.linspace(0, 1, n); x = noise(n)
    y = ((bp(x, 400, 1500) * (1 - p) + bp(x, 1500, 6000) * p) * p ** 2.4 * .8).astype(np.float32)
    g = grains(d, 1200, 4800, 26, .1); y[:len(g)] += g[:n] * p[:len(g)] ** 1.5
    return y
def shimmer(): return echo(grains(.55, 1800, 5600, 18, .14), .12, .35, 3)
def sweep(d=.6):   # scanner pass: narrow band of noise sliding up
    y = whoosh(d); g = grains(d, 1400, 4200, 9, .08); y[:len(g)] += g[:len(y)] * np.sin(np.pi * np.linspace(0, 1, len(g))) ** 2
    return y
def sq(f, d, dec):
    n = int(d * SR); t = np.arange(n) / SR; return lp(np.sign(np.sin(2 * np.pi * f * t)).astype(np.float32) * np.exp(-t * dec).astype(np.float32), 900)
def lock(): return mx(tick(1700, .016) * .9, sq(110, .1, 34) * .5, np.concatenate([np.zeros(int(.05 * SR), np.float32), tick(2400, .01) * .6]))
def alarm():   # digital warning: two short filtered pips
    one = lp(mx(sq(440, .12, 16) * .32, bit(880, .1, .1)), 2200); g = np.zeros(int(.07 * SR), np.float32)
    return echo(np.concatenate([one, g, one]), .16, .22, 2)
def crack(): n = int(.25 * SR); return mx(bp(noise(n), 500, 3500) * np.exp(-np.arange(n) / SR * 22).astype(np.float32) * .5, thump(.6) * .8, grains(.3, 2000, 6000, 10, .1))
# v7 (Pushpam 30 Nov, Script 3 v1 review: "sound effects feel like a game, make them more tech"). Every pitched, musical element is gone:
# no two-note chirps, no rising three-note confirm, no sparkling random-pitch grains, no echoes that ring like coins. What is left is the
# sound of an interface and a machine room: dry clicks, relay ticks, soft air sweeps, low sub thumps, one flat muted status beep.
def air(d, lo, hi, shape=2.0):
    n = int(d * SR); p = np.linspace(0, 1, n); return (bp(noise(n), lo, hi) * np.sin(np.pi * p) ** shape).astype(np.float32)
def sub(f=70, d=.22, dec=16):
    n = int(d * SR); t = np.arange(n) / SR; return lp((np.sin(2 * np.pi * f * t) * np.minimum(1, t / .004) * np.exp(-t * dec)).astype(np.float32), 300)
def click(f=1800, d=.012): return tick(f, d) * .9
def beep(f=620, d=.07, g=.16):       # flat status beep, heavily low-passed, no pitch movement
    n = int(d * SR); t = np.arange(n) / SR; e = np.minimum(1, t / .008) * np.minimum(1, (d - t) / .02)
    return lp((np.sin(2 * np.pi * f * t) * e * g).astype(np.float32), 1500)
def delay(x, ms): return np.concatenate([np.zeros(int(ms / 1000 * SR), np.float32), x])
def pop7(): return mx(click(1500, .012) * .7, sub(150, .07, 45) * .55)                       # soft UI press
def tink7(): return mx(click(3200, .006) * .4, delay(click(2400, .005) * .2, 28))            # relay tick
def confirm7(): return mx(beep(620, .06), delay(beep(620, .09), 110), click(2000, .008) * .3)  # two flat beeps, same pitch
def sweep7(d=.6): return (lp(whoosh(d), 2600) * .9).astype(np.float32)
def riser7(d=1.4): n = int(d * SR); p = np.linspace(0, 1, n); return (bp(noise(n), 300, 2200) * p ** 2.2 * .7).astype(np.float32)
def shimmer7(): return mx(air(.7, 2500, 6500, 1.5) * .35, sub(90, .3, 9) * .4)
def lock7(): return mx(click(1500, .014) * .9, sub(95, .09, 38) * .6, delay(click(2200, .008) * .5, 55))
def alarm7(): one = beep(330, .11, .2); return np.concatenate([one, np.zeros(int(.08 * SR), np.float32), one])
def crack7(): n = int(.22 * SR); return mx(bp(noise(n), 400, 2600) * np.exp(-np.arange(n) / SR * 26).astype(np.float32) * .45, thump(.5) * .7)
S = {"whoosh": lambda: sweep7(.65) * .8, "whoosh_s": lambda: sweep7(.4) * .5, "pop": pop7,
     "tick": lambda: click(2600, .008) * .6, "tick2": lambda: mx(click(1700, .012) * .8, sub(140, .05, 60) * .3), "thump": thump, "crack": crack7,
     "tink": tink7, "step": lambda: sub(110, .08, 40) * .8,
     "riser": riser7, "shimmer": shimmer7, "chime": confirm7, "chime1": lambda: beep(620, .08), "lock": lock7, "clack": lambda: mx(lock7() * .8, thump(.3) * .5),
     "click": lambda: mx(click(2200, .008), delay(click(1600, .01) * .7, 45)), "meh": lambda: sub(130, .28, 9) * .6, "whomp": lambda: mx(thump(.6) * .8, air(.4, 200, 1200) * .3), "alarm": alarm7}
n = 0
for p in PLAN:
    f = os.path.join(R, f"sc{p['n']:02d}.cues.json")
    if not os.path.exists(f): continue
    for c in json.load(open(f)):
        if c["t"] < -0.5 or c["t"] > p["dur"] + .5: continue
        add(S[c["s"]](), max(.01, p["start"] + c["t"]), max(-.8, min(.8, c.get("pan", 0))), c.get("g", 1) * .35); n += 1
out = np.stack([lp(out[:, 0], 9500), lp(out[:, 1], 9500)], 1)
out /= max(1e-6, np.abs(out).max()) / .7
sf.write(OUT, out, SR); print(n, "cues ->", OUT)
