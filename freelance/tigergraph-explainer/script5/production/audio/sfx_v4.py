"""Script 5 v3 SFX (v11: +1 s, because scene timelines run 1 s behind film time since world() places its drift at -1): placed from the cue lists each animated scene exports (window.CUES -> RENDER/scNN.cues.json),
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
def tick(f=2200, d=.018):
    n = int(d * SR); return bp(noise(n + 400), f * .6, f * 1.5)[200:200 + n] * np.exp(-np.arange(n) / SR * 260).astype(np.float32) * 2.2
def pop(): return mx(tone(330, .09, 42) * .7, tick(1400, .012) * .5)
def tink(): return mx(tone(1320, .16, 26, .006) * .22, tick(3200, .01) * .3)
def confirm(a=392, b=587):
    n = int(1.0 * SR); x = np.zeros(n, np.float32)
    for k, f in enumerate((a, b)):
        o = int(k * .09 * SR); t_ = (tone(f, (n - o) / SR, 4.2, .03) + tone(f * 2, (n - o) / SR, 7, .03) * .18)[: n - o]; x[o:o + len(t_)] += t_ * .32
    return lp(x, 2600)
def riser(d=1.4):
    n = int(d * SR); p = np.linspace(0, 1, n); x = noise(n)
    return ((bp(x, 400, 1500) * (1 - p) + bp(x, 1500, 6000) * p) * p ** 2.4 * .9).astype(np.float32)
def shimmer():
    n = int(.9 * SR); p = np.linspace(0, 1, n)
    return (hp(noise(n), 4500) * np.sin(np.pi * p) ** 2 * .22 + tone(880, .9, 5, .08)[:n] * .1).astype(np.float32)
def lock(): return mx(tick(1500, .02) * .9, tone(150, .12, 30) * .7)
def alarm():   # two soft low pulses, not a beeper
    g = np.zeros(int(.09 * SR), np.float32); one = mx(tone(277, .22, 11, .01) * .55, tone(554, .22, 14, .01) * .14)
    return lp(np.concatenate([one, g, one]), 1800)
def crack(): n = int(.25 * SR); return mx(bp(noise(n), 500, 3500) * np.exp(-np.arange(n) / SR * 22).astype(np.float32) * .5, thump(.6) * .8)
S = {"whoosh": lambda: whoosh(.6) * .8, "whoosh_s": lambda: whoosh(.38) * .5, "pop": pop,
     "tick": lambda: tick(2400, .014) * .7, "tick2": lambda: tick(1800, .02), "thump": thump, "crack": crack,
     "tink": tink, "step": lambda: tone(150, .09, 50),
     "riser": riser, "shimmer": shimmer, "chime": confirm, "chime1": lambda: confirm(523, 784) * .55, "lock": lock, "clack": lambda: mx(lock() * .8, thump(.3) * .5),
     "click": lambda: mx(tick(2600, .01), np.concatenate([np.zeros(int(.045 * SR), np.float32), tick(1900, .012) * .7])), "meh": lambda: tone(220, .3, 7) * .5, "whomp": lambda: mx(thump(.6) * .8, whoosh(.4) * .3), "alarm": alarm}
n = 0
for p in PLAN:
    f = os.path.join(R, f"sc{p['n']:02d}.cues.json")
    if not os.path.exists(f): continue
    for c in json.load(open(f)):
        if c["t"] < -0.5 or c["t"] > p["dur"] + .5: continue
        add(S[c["s"]](), max(.01, p["start"] + c["t"] + 1.0), max(-.8, min(.8, c.get("pan", 0))), c.get("g", 1) * .35); n += 1
out = np.stack([lp(out[:, 0], 9500), lp(out[:, 1], 9500)], 1)
out /= max(1e-6, np.abs(out).max()) / .7
sf.write(OUT, out, SR); print(n, "cues ->", OUT)
