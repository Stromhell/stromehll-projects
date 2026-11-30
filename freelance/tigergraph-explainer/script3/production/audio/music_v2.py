"""Script 5 music bed v2 (client 29 Nov: v1 bed sounded game-like -> clean tech / corporate-product style).
All synthesized here (no samples). No bright sine arpeggio, no shaker: a soft filtered pad, a muted 16th-note pulse with a
dotted-eighth echo, a side-chained sub, a soft low kick and a faint hat only in the middle sections, airy noise bed.
usage: python3 music_v2.py OUT.wav total_seconds"""
import numpy as np, soundfile as sf, sys
from scipy.signal import butter, sosfilt
SR = 44100; T = float(sys.argv[2]); N = int(T * SR)
BPM = 108; beat = 60 / BPM; bar = 4 * beat
rng = np.random.default_rng(11); out = np.zeros((N, 2), np.float32)
note = lambda m: 440 * 2 ** ((m - 69) / 12)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x).astype(np.float32)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x).astype(np.float32)
def add(x, t0, pan=0.0, g=1.0):
    i = int(t0 * SR); j = min(N, i + len(x))
    if j > i and i >= 0: out[i:j, 0] += x[:j - i] * g * (1 - pan * .6); out[i:j, 1] += x[:j - i] * g * (1 + pan * .6)
def saw(f, n, ph=0): t = np.arange(n) / SR; return (2 * ((t * f + ph) % 1) - 1).astype(np.float32)
def pad(ch, dur, cut):
    n = int(dur * SR); x = np.zeros(n, np.float32)
    for m in ch:
        for d in (-.07, .0, .06): x += saw(note(m) * 2 ** (d / 12), n, rng.random())
    x = lp(x / (len(ch) * 3), cut, 4); a = int(1.4 * SR); e = np.ones(n, np.float32); e[:a] = np.linspace(0, 1, a) ** 1.5; e[-a:] *= np.linspace(1, 0, a)
    return x * e
def pulse(m, cut=1500):
    n = int(.22 * SR); t = np.arange(n) / SR
    x = (saw(note(m), n) * .6 + saw(note(m) * 1.005, n) * .4) * np.exp(-t * 26)
    return lp(x, cut, 2) * np.minimum(1, t / .004)
def kick():
    n = int(.28 * SR); t = np.arange(n) / SR; f = 46 + 60 * np.exp(-t * 38)
    return lp(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 13), 180)
def hat():
    n = int(.035 * SR); return hp(rng.standard_normal(n).astype(np.float32), 8000) * np.exp(-np.arange(n) / SR * 150).astype(np.float32)
def sub(m, dur):
    n = int(dur * SR); t = np.arange(n) / SR; x = np.sin(2 * np.pi * note(m) * t)
    duck = 1 - .75 * np.exp(-((t % beat) / .11))          # pumps with the quarter note
    a = int(.05 * SR); e = np.ones(n); e[:a] = np.linspace(0, 1, a); e[-a:] = np.linspace(1, 0, a)
    return (x * duck * e).astype(np.float32)
# D minor colour: Dm9  Bbmaj7  Fadd9  Csus2  (2 bars each)
PROG = [[50, 57, 64, 65], [46, 53, 57, 62], [41, 48, 55, 60], [48, 55, 62, 67]]
ROOT = [38, 34, 41, 36]
def sec(t):
    u = t / T
    return 'intro' if u < .075 else 'build' if u < .17 else 'groove' if u < .52 else 'lift' if u < .9 else 'out'
t, ci = 0.0, 0
while t < T:
    s = sec(t); ch = PROG[ci % 4]; d = 2 * bar
    add(pad(ch, d + 1.6, 520 if s in ('intro', 'out') else 760 if s == 'build' else 950), t - .2, -.15, .30)
    add(pad([m + 12 for m in ch[1:]], d + 1.6, 1300), t - .2, .2, .07 if s in ('groove', 'lift') else .04)
    if s != 'intro':
        steps = int(round(d / (beat / 4))); pm = ch[0] + 12
        for k in range(steps):
            if s in ('build', 'out') and k % 2: continue
            acc = 1.0 if k % 4 == 0 else .55 if k % 2 == 0 else .38
            m = pm + (7 if (k % 16) in (6, 14) else 12 if (k % 16) == 11 else 0)
            x = pulse(m, 1100 + 500 * np.sin(t / 9 + k / 37) + (500 if s == 'lift' else 0))
            g = (.085 if s == 'lift' else .07 if s == 'groove' else .045) * acc
            add(x, t + k * beat / 4, -.3, g); add(x, t + k * beat / 4 + beat * .75, .45, g * .42); add(x, t + k * beat / 4 + beat * 1.5, -.5, g * .18)
    if s in ('groove', 'lift'):
        add(sub(ROOT[ci % 4], d), t, 0, .14)
        for b in range(int(round(d / beat))):
            add(kick(), t + b * beat, 0, .22 if s == 'lift' else .16)
            if s == 'lift': add(hat(), t + b * beat + beat / 2, .25, .035)
    elif s == 'build': add(sub(ROOT[ci % 4], d), t, 0, .12)
    t += d; ci += 1
# air: very quiet filtered noise that breathes
air = lp(hp(rng.standard_normal(N).astype(np.float32), 2500), 7000) * (.5 + .5 * np.sin(np.arange(N) / SR / 7)).astype(np.float32)
out[:, 0] += air * .006; out[:, 1] += np.roll(air, 300) * .006
# soft noise swells into the groove and the lift
for u in (.17, .52):
    n = int(2.6 * SR); x = lp(rng.standard_normal(n).astype(np.float32), 2600) * (np.linspace(0, 1, n) ** 2.5).astype(np.float32)
    add(x, u * T - 2.6, 0, .05)
f = int(2.5 * SR); out[:f] *= np.linspace(0, 1, f)[:, None]; f = int(4 * SR); out[-f:] *= np.linspace(1, 0, f)[:, None]
out = np.stack([lp(out[:, 0], 9000), lp(out[:, 1], 9000)], 1)
out = np.tanh(out * 1.2) / np.tanh(1.2); out *= .5 / max(1e-6, np.abs(out).max())
sf.write(sys.argv[1], out, SR); print("music v2", T, "s")
