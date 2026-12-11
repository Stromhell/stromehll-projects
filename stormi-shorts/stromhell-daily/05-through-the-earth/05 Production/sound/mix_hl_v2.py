# "Through the Earth" mix: VO (denoised clone, +4 dB, no reverb) + one rhythmic bed (ducked) + SFX cued from timing.json. Never overwrites.
import json, subprocess, numpy as np, re, os, sys
from scipy.io import wavfile
from scipy.signal import fftconvolve as fftconv
import scipy.signal as _sg
SR = 48000; B = '/tmp/hl/b/'; SFX = '/mnt/project-files/2d-dynamic/shared/sfx/'; MUS = '/tmp/hl/music/Run Amok.mp3'
OUTV = sys.argv[1] if len(sys.argv) > 1 else 'v1'
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).copy()
assert os.path.exists(MUS), 'music bed missing'
T = json.load(open(B + 'production/acts/act1/timing.json')); S = T['shots']
for s in S: s['w'] = [w for w in T['words'] if w['s'] >= s['start'] - 0.05 and w['s'] < s['end']]
END = 3.2; TOT = S[-1]['end'] + END; N = int(TOT * SR)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', B + 'production/acts/act1/vo.wav', '-af', 'adeclick=w=55:o=75,agate=threshold=0.012:ratio=6:attack=4:release=180:range=0.02', '-ar', str(SR), '-ac', '1', '/tmp/hl/sound/vo_gated.wav'], check=True)
vo = load('/tmp/hl/sound/vo_gated.wav')
def place(buf, x, t, db=0.0):
    i = int(t * SR)
    if i >= N or i < 0: return
    x = x[: N - i] * (10 ** (db / 20)); buf[i:i + len(x)] += x
def st(i): return 0.0 if i == 0 else S[i]['start']
def Wd(i, rx, fb=0.5):
    for w in S[i]['w']:
        if re.search(rx, w['w'], re.I): return w['s']
    return st(i) + fb
lib = {k: load(SFX + k + '.wav') for k in ['whoosh', 'whoosh_soft', 'hit', 'thud', 'pop', 'riser', 'swell', 'chime', 'tick', 'drone', 'tension', 'stamp', 'coins', 'heartbeat', 'paper']}
rng = np.random.default_rng(7)
def wind(d, lvl, lo=200, hi=2000):
    n = int(d * SR); x = rng.standard_normal(n); x = _sg.sosfilt(_sg.butter(2, [lo, hi], 'bp', fs=SR, output='sos'), x)
    x *= 1 + 0.45 * np.sin(2 * np.pi * 0.6 * np.arange(n) / SR); f = min(n // 2, int(0.4 * SR)); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); return (x / np.abs(x).max() * lvl).astype(np.float32)
def rumble(d, lvl=1.0): return wind(d, lvl, 30, 220)
def splash(d=0.8):
    n = int(d * SR); t = np.arange(n) / SR; x = rng.standard_normal(n) * np.exp(-t * 6); x = _sg.sosfilt(_sg.butter(2, [400, 5000], 'bp', fs=SR, output='sos'), x)
    x += np.sin(2 * np.pi * (300 + 900 * t) * t) * np.exp(-t * 12) * 0.6; return (x / np.abs(x).max()).astype(np.float32)
def sizzle(d):
    n = int(d * SR); x = rng.standard_normal(n) * (rng.random(n) > 0.97); x = _sg.sosfilt(_sg.butter(2, 3000, 'hp', fs=SR, output='sos'), x); e = np.minimum(1, np.arange(n) / (0.1 * SR)) * np.minimum(1, (n - np.arange(n)) / (0.3 * SR)); return (x * e / (np.abs(x).max() + 1e-6)).astype(np.float32)
def zip_(d=0.5, up=True):
    n = int(d * SR); t = np.arange(n) / SR; f = (300 + 1600 * (t / d)) if up else (1900 - 1600 * (t / d)); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) ** 0.5 * 0.8).astype(np.float32)
fx = np.zeros(N, np.float32)
# 1 cold open: rushing wind + rumble, hit on 'million', coins
place(fx, wind(S[0]['end'], 1.0), 0.0, -16); place(fx, rumble(S[0]['end'], 1), 0.0, -14); place(fx, lib['hit'], Wd(0, 'million'), -8); place(fx, lib['coins'], Wd(0, 'million') + 0.1, -12)
# 2 site: chime on 'billionaire', coins on 'pay', whoosh jump + falling wind
place(fx, lib['chime'], Wd(1, 'billionaire'), -14); place(fx, lib['coins'], Wd(1, 'pay'), -12); tj = Wd(1, 'jumped'); place(fx, lib['whoosh'], tj - 0.2, -6); place(fx, wind(S[2]['start'] - tj + 0.4, 1.0), tj, -14)
# 3 tick on 35, sizzle on red hot, melt sizzle on phone, chime on fireproof
place(fx, rumble(st(3) - st(2), 1), st(2), -14); place(fx, lib['tick'], st(2) + 0.2, -8); place(fx, sizzle(1.2), Wd(2, 'Red'), -10); place(fx, sizzle(1.6), Wd(2, 'phone'), -6); place(fx, lib['pop'], Wd(2, 'melted'), -10); place(fx, lib['chime'], Wd(2, 'fireproof'), -12)
# 4 core: riser into hit, sparks sizzle, whoosh past bullet
place(fx, lib['riser'], max(0, Wd(3, 'core') - 1.2), -12); place(fx, lib['hit'], Wd(3, 'core'), -8); place(fx, sizzle(st(4) - Wd(3, 'core')), Wd(3, 'core'), -12); place(fx, lib['whoosh'], Wd(3, 'faster') - 0.2, -7); place(fx, rumble(st(4) - st(3), 1), st(3), -12)
# 5 centre: rumble out, swell, floaty drone, pop crisps
place(fx, lib['swell'], st(4), -10); place(fx, lib['drone'][: int((st(5) - st(4)) * SR)], st(4), -18); place(fx, lib['paper'][: int(1.4 * SR)], Wd(4, 'crisps') - 0.2, -6); place(fx, lib['pop'], Wd(4, 'crisps'), -8); place(fx, lib['pop'], Wd(4, 'crisps') + 0.25, -12); place(fx, lib['pop'], Wd(4, 'float'), -12)
# 6 pulled back: low riser down (zip down), wind fading
place(fx, zip_(1.0, False), st(5) + 0.1, -14); place(fx, wind(st(6) - st(5), 0.8), st(5), -18)
# 7 38 min tick, then pop + splash
place(fx, lib['tick'], st(6) + 0.1, -6); place(fx, lib['riser'], max(0, Wd(6, 'pop') - 1.3), -12); place(fx, splash(1.0), Wd(6, 'pop') - 0.1, -4); place(fx, lib['chime'], Wd(6, 'Zealand'), -14)
# 8 hang: heartbeat, wave pop, sink splash
place(fx, lib['heartbeat'][: int(1.6 * SR)], st(7), -12); place(fx, lib['pop'], Wd(7, 'wave'), -10); place(fx, splash(0.7), Wd(7, 'Nobody') + 0.6, -8)
# 9 loop: whooshes back and forth, stamp on 'landed'
for k in range(4): place(fx, lib['whoosh'], st(8) + 0.3 + k * 0.9, -9 - k)
place(fx, lib['tick'], Wd(8, 'day'), -6); place(fx, lib['stamp'], Wd(8, 'landed') - 0.05, -4)
# 10 question chime
place(fx, lib['chime'], st(9) + 0.1, -12)
for i in range(1, len(S)): place(fx, lib['whoosh_soft'], S[i]['start'] - 0.15, -18)
tpad = S[-1]['end'] - 0.6; n = N - int(tpad * SR); tt = np.arange(n) / SR
pad = sum(np.sin(2 * np.pi * f * tt) for f in (110, 164.8, 220, 277.2)) * 0.25 * np.minimum(1, tt / 0.6); place(fx, (pad * 0.5).astype(np.float32), tpad, -12)
mus = np.zeros(N, np.float32)
x = load(MUS); L = int((TOT + 1.0) * SR); x = np.resize(x, L) if len(x) < L else x[:L]; e = np.ones(L, np.float32); f = int(SR * 0.6); e[:f] = np.linspace(0, 1, f); place(mus, x * e, 0.0)
vp = np.pad(vo, (0, max(0, N - len(vo))))[:N]
venv = fftconv(np.abs(vp), np.ones(int(0.25 * SR)) / (0.25 * SR), 'same')
duck = np.where(venv > 0.01, 10 ** (-22 / 20), 10 ** (-10 / 20)).astype(np.float32); duck[int((S[-1]['vo_end'] + 0.3) * SR):] = 10 ** (-5 / 20); duck = fftconv(duck, np.ones(int(0.2 * SR)) / (0.2 * SR), 'same').astype(np.float32)
hits = fx * np.where(venv > 0.01, 10 ** (-4 / 20), 1.0).astype(np.float32)
mix = vp * 10 ** (4 / 20) + mus * duck * 0.45 + hits * 0.7
fo = int(1.0 * SR); mix[-fo:] *= np.linspace(1, 0, fo)
out = f'/tmp/hl/sound/mix_{OUTV}.wav'; assert not os.path.exists(out), 'exists: ' + out
wavfile.write('/tmp/hl/sound/_pre.wav', SR, np.clip(mix, -1, 1).astype(np.float32))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', '/tmp/hl/sound/_pre.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), out], check=True)
print('wrote', out, round(TOT, 2), 's')
