# "Phone in the Mariana Trench" mix: VO (denoised clone, +4 dB, no reverb) + one rhythmic bed (ducked) + SFX cued from timing.json. Never overwrites.
import json, subprocess, numpy as np, re, os, sys
from scipy.io import wavfile
from scipy.signal import fftconvolve as fftconv
import scipy.signal as _sg
SR = 48000; B = '/tmp/mt/b/'; SFX = '/mnt/project-files/2d-dynamic/shared/sfx/'; MUS = '/tmp/mt/music/Investigations.mp3'
OUTV = sys.argv[1] if len(sys.argv) > 1 else 'v1'
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).copy()
assert os.path.exists(MUS), 'music bed missing'
T = json.load(open(B + 'production/acts/act1/timing.json')); S = T['shots']
for s in S: s['w'] = [w for w in T['words'] if w['s'] >= s['start'] - 0.05 and w['s'] < s['end']]
END = 3.2; TOT = S[-1]['end'] + END; N = int(TOT * SR)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', B + 'production/acts/act1/vo.wav', '-af', 'adeclick=w=55:o=75,agate=threshold=0.012:ratio=6:attack=4:release=180:range=0.02', '-ar', str(SR), '-ac', '1', '/tmp/mt/sound/vo_gated.wav'], check=True)
vo = load('/tmp/mt/sound/vo_gated.wav')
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
def bubb(d, lvl=1.0):
    n = int(d * SR); x = np.zeros(n, np.float32)
    for k in range(int(d * 7)):
        i = int(rng.random() * (n - 4000)); f = 400 + rng.random() * 900; tt = np.arange(3000) / SR; x[i:i + 3000] += (np.sin(2 * np.pi * (f + 2500 * tt) * tt) * np.exp(-tt * 40)).astype(np.float32)
    return x / (np.abs(x).max() + 1e-6) * lvl
def sonar(): tt = np.arange(int(1.4 * SR)) / SR; return (np.sin(2 * np.pi * 1400 * tt) * np.exp(-tt * 3.5) * 0.7).astype(np.float32)
def creak(d=1.2):
    n = int(d * SR); tt = np.arange(n) / SR; f = 70 + 30 * np.sin(2 * np.pi * 0.7 * tt); x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.3; x = _sg.sosfilt(_sg.butter(2, [80, 900], 'bp', fs=SR, output='sos'), x); e = np.sin(np.pi * tt / d); return (x * e / (np.abs(x).max() + 1e-6)).astype(np.float32)
def whale(d=2.2):
    tt = np.arange(int(d * SR)) / SR; f = 180 + 120 * np.sin(np.pi * tt / d); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / d); return (x * 0.8).astype(np.float32)
fx = np.zeros(N, np.float32)
TOTD = S[-1]['end']
place(fx, rumble(TOTD - st(2), 1), st(2), -20)  # deep-water hum under the dive
# 1 phone slips: pop, splash, bubbles down
place(fx, lib['pop'], Wd(0, 'phone'), -12); place(fx, lib['whoosh'], Wd(0, 'sank') - 0.3, -9); place(fx, splash(0.9), Wd(0, 'sank') + 0.15, -5); place(fx, bubb(2.0), Wd(0, 'deepest') - 0.1, -10)
# 2 crane creak, chime on trench, splash as the sub goes in
place(fx, creak(1.6), st(1) + 0.2, -12); place(fx, lib['chime'], Wd(1, 'Trench'), -14); place(fx, lib['hit'], Wd(1, 'Eleven'), -10); place(fx, splash(1.0), S[1]['end'] - 0.5, -7)
# 3 descent: bubbles, sonar ping, drone into the dark
place(fx, bubb(st(3) - st(2), 0.8), st(2), -14); place(fx, sonar(), st(2) + 0.2, -12); place(fx, lib['drone'][: int((st(3) - Wd(2, 'thousand')) * SR)], Wd(2, 'thousand'), -14); place(fx, lib['tension'][: int(1.5 * SR)], Wd(2, 'pitch'), -14)
# 4 whale song + whoosh as it passes
place(fx, sonar(), st(3) + 0.1, -14); place(fx, whale(2.4), Wd(3, 'whale') - 0.2, -8); place(fx, lib['whoosh_soft'], Wd(3, 'swims'), -10)
# 5 titanic: low swell + creak, pop for the cup tie, tick on watch
place(fx, lib['swell'], st(4), -10); place(fx, creak(1.4), Wd(4, 'Titanic'), -12); place(fx, lib['pop'], Wd(4, 'foam'), -10); place(fx, lib['tick'], Wd(4, 'Watch'), -8)
# 6 snailfish: sonar, pop as it appears, bubbles
place(fx, sonar(), st(5) + 0.1, -12); place(fx, lib['pop'], Wd(5, 'snailfish'), -9); place(fx, bubb(1.2, 0.7), Wd(5, 'looks'), -14)
# 7 landing thud + silt, Everest whoosh down + hit
place(fx, lib['thud'], Wd(6, 'bottom') + 0.2, -5); place(fx, rumble(1.6, 1), Wd(6, 'bottom') + 0.2, -10); place(fx, lib['whoosh'], Wd(6, 'Everest') - 0.2, -8); place(fx, lib['hit'], Wd(6, 'Everest') + 0.4, -10); place(fx, lib['chime'], Wd(6, 'two'), -14)
# 8 pressure creaks, squash crunch on cup + thimble pop
place(fx, creak(1.4), st(7) + 0.1, -9); place(fx, lib['heartbeat'][: int(1.4 * SR)], st(7) + 0.2, -14); place(fx, lib['paper'][: int(1.0 * SR)], Wd(7, 'cup') - 0.1, -6); place(fx, lib['pop'], Wd(7, 'thimble'), -8)
# 9 claw servo + chime for phone, tick for battery, message ping, stamp on bins
place(fx, zip_(0.7, True), Wd(8, 'phone') + 0.2, -12); place(fx, lib['chime'], Wd(8, 'phone'), -12); place(fx, lib['tick'], Wd(8, 'percent'), -8); place(fx, sonar()[: int(0.4 * SR)], Wd(8, 'message'), -8); place(fx, lib['stamp'], Wd(8, 'bins') - 0.05, -8)
# 10 bubbles up + chime
place(fx, bubb(2.0, 0.8), st(9), -12); place(fx, lib['chime'], st(9) + 0.1, -12)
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
out = f'/tmp/mt/sound/mix_{OUTV}.wav'; assert not os.path.exists(out), 'exists: ' + out
wavfile.write('/tmp/mt/sound/_pre.wav', SR, np.clip(mix, -1, 1).astype(np.float32))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', '/tmp/mt/sound/_pre.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), out], check=True)
print('wrote', out, round(TOT, 2), 's')
