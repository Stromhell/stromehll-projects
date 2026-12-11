# "0% Friction" mix: VO (denoised clone, +4 dB, no reverb) + one rhythmic bed (ducked) + SFX cued from timing.json. Writes sound/mix_vN.wav (never overwrites).
import json, subprocess, numpy as np, re, os
from scipy.io import wavfile
from scipy.signal import fftconvolve as fftconv
import scipy.signal as _sg
SR = 48000; B = '/tmp/fr/'; SFX = '/mnt/project-files/2d-dynamic/shared/sfx/'; MUS = '/tmp/fr/music/Sneaky Snitch.mp3'
os.makedirs(B + 'sound', exist_ok=True)
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).copy()
T = json.load(open(B + 'production/acts/act1/timing.json')); S = T['shots']
for s in S: s['w'] = [w for w in T['words'] if w['s'] >= s['start'] - 0.05 and w['s'] < s['end']]
END = 3.2; TOT = S[-1]['end'] + END; N = int(TOT * SR)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', B + 'production/acts/act1/vo.wav', '-af', 'adeclick=w=55:o=75,agate=threshold=0.012:ratio=6:attack=4:release=180:range=0.02', '-ar', str(SR), '-ac', '1', B + 'sound/vo_gated.wav'], check=True)
vo = load(B + 'sound/vo_gated.wav')
def place(buf, x, t, db=0.0):
    i = int(t * SR)
    if i >= N or i < 0: return
    x = x[: N - i] * (10 ** (db / 20)); buf[i:i + len(x)] += x
def st(i): return 0.0 if i == 0 else S[i]['start']
def W(i, rx, fb=0.5):
    for w in S[i]['w']:
        if re.search(rx, w['w'], re.I): return w['s']
    return st(i) + fb
lib = {k: load(SFX + k + '.wav') for k in ['alarm', 'tick', 'whoosh', 'whoosh_soft', 'hit', 'thud', 'pop', 'riser', 'swell', 'chime', 'heartbeat', 'scrape', 'breath', 'creak', 'paper_tear', 'tension', 'drone', 'knap', 'crowd_cheer', 'scrape']}
rng = np.random.default_rng(7)
def wind(d, lvl):
    n = int(d * SR); x = rng.standard_normal(n); x = _sg.sosfilt(_sg.butter(2, [200, 2000], 'bp', fs=SR, output='sos'), x)
    x *= 1 + 0.45 * np.sin(2 * np.pi * 0.6 * np.arange(n) / SR); f = min(n, int(0.4 * SR)); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); return (x / np.abs(x).max() * lvl).astype(np.float32)
def splash(d=0.7):
    n = int(d * SR); t = np.arange(n) / SR; x = rng.standard_normal(n) * np.exp(-t * 7); x = _sg.sosfilt(_sg.butter(2, [400, 5000], 'bp', fs=SR, output='sos'), x)
    x += np.sin(2 * np.pi * (300 + 900 * t) * t) * np.exp(-t * 12) * 0.6; return (x / np.abs(x).max()).astype(np.float32)
def shrink(d=0.5, up=False):  # pitch zip
    n = int(d * SR); t = np.arange(n) / SR; f = (300 + 1600 * (t / d)) if up else (1900 - 1600 * (t / d)); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) ** 0.5
    return (x * 0.8).astype(np.float32)
def cut(x, d):
    x = x[: int(d * SR)].copy(); f = min(len(x), int(0.35 * SR)); x[-f:] *= np.linspace(1, 0, f); return x
def whirr(d, f0, f1, lvl=0.8):  # spinning globe: rising/falling buzzy tone with flutter
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + (f1 - f0) * (t / d); ph = 2 * np.pi * np.cumsum(f) / SR
    x = (np.sin(ph) + 0.4 * np.sin(2 * ph)) * (0.6 + 0.4 * np.sin(2 * np.pi * (f / 6) * t)); e = np.minimum(1, t / 0.08) * np.minimum(1, (d - t) / 0.2)
    return (x * e * lvl / 1.4).astype(np.float32)
def rush(d, lvl=1.0):
    x = wind(d, 1.0); x = _sg.sosfilt(_sg.butter(2, 700, 'lp', fs=SR, output='sos'), x); return (x / np.abs(x).max() * lvl).astype(np.float32)
fx = np.zeros(N, np.float32)
def squeak(d=0.25, f0=2200, f1=1400):
    n = int(d * SR); t = np.arange(n) / SR; f = f0 + (f1 - f0) * t / d; x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d); return (x * 0.7).astype(np.float32)
def hiss(d):
    n = int(d * SR); x = rng.standard_normal(n); x = _sg.sosfilt(_sg.butter(2, [3000, 9000], 'bp', fs=SR, output='sos'), x); f = int(0.05 * SR); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); return (x / np.abs(x).max() * 0.8).astype(np.float32)
def skid(d):
    n = int(d * SR); t = np.arange(n) / SR; x = rng.standard_normal(n); x = _sg.sosfilt(_sg.butter(2, [600, 2500], 'bp', fs=SR, output='sos'), x) * (1 - t / d); return (x / np.abs(x).max() * 0.8).astype(np.float32)
def patter(d, rate=12):
    out = np.zeros(int(d * SR), np.float32); k = lib['tick']
    for j in range(int(d * rate)):
        i = int(j / rate * SR); seg_ = k[: len(out) - i] * (0.5 + 0.3 * (j % 2)); out[i:i + len(seg_)] += seg_
    return out
# 1 cold open: squeaks while wobbling, swell on 'zero', tick under timer
place(fx, squeak(0.3), 0.3, -12); place(fx, squeak(0.25, 1800, 2600), 1.0, -14); place(fx, lib['swell'], W(0, 'zero') - 0.2, -12); place(fx, lib['hit'], W(0, 'zero'), -12); place(fx, lib['tick'], W(0, 'Grandad'), -6); place(fx, lib['tension'][: int(1.5 * SR)], W(0, 'two'), -18)
# 2 rewind zip, can shake + spray hiss, glint chime
place(fx, lib['whoosh'], st(1), -8); place(fx, lib['pop'], W(1, 'secret'), -10); place(fx, hiss(max(0.4, st(2) - W(1, 'sprayed') - 0.3)), W(1, 'sprayed'), -12); place(fx, lib['chime'], st(2) - 0.6, -14)
# 3 step slip: squeak + thud-ish
place(fx, squeak(0.35, 2400, 900), W(2, 'slid') - 0.1, -8); place(fx, lib['whoosh_soft'], W(2, 'slid'), -12)
# 4 dog: paws then long slide whoosh, bump
place(fx, patter(max(0.3, W(3, 'hit') - st(3)), 12), st(3), -10); place(fx, patter(2.4, 14), W(3, 'hit'), -14); place(fx, lib['whoosh'], W(3, 'hit'), -9); place(fx, lib['thud'], W(3, 'legs') + 0.4, -10)
# 5 car skid on ice, toy car whoosh, screws tick, door clunk
place(fx, skid(max(0.5, W(4, 'Here') - st(4) - 0.4)), st(4) + 0.2, -10); place(fx, lib['whoosh'], W(4, 'Here'), -9); place(fx, lib['tick'], W(4, 'cupboard'), -6); place(fx, lib['tick'], W(4, 'cupboard') + 0.25, -8); place(fx, lib['thud'], W(4, 'cupboard') + 0.85, -3); place(fx, lib['hit'], W(4, 'cupboard') + 0.85, -12)
# 6 toast flick whoosh, slide, chomp
place(fx, lib['whoosh_soft'], W(5, 'flicked') + 0.3, -8); place(fx, lib['scrape'][: int(1.0 * SR)], W(5, 'flicked') + 0.5, -18); place(fx, lib['pop'], W(5, 'Biscuit') - 0.1, -6); place(fx, lib['knap'][: int(0.3 * SR)], W(5, 'first'), -10)
# 7 alarm-ish tick for 1:00, idea chime on Newton
place(fx, lib['tick'], st(6) + 0.05, -4); place(fx, lib['tick'], st(6) + 0.55, -6); place(fx, lib['chime'], W(6, 'Newton'), -10); place(fx, lib['whoosh_soft'], W(6, 'Throw'), -10)
# 8 throw whoosh, shoe thud, time-lapse riser, grab thud
place(fx, lib['whoosh'], W(7, 'threw') + 0.3, -6); place(fx, lib['thud'], W(7, 'threw') + 0.9, -10); place(fx, lib['riser'], W(7, 'Twenty') - 0.2, -14); place(fx, patter(max(0.3, W(7, 'grabbed') - W(7, 'Twenty')), 6), W(7, 'Twenty'), -14); place(fx, lib['thud'], W(7, 'grabbed'), -6); place(fx, lib['crowd_cheer'][: int(1.2 * SR)], W(7, 'Made'), -20)
# 9 door creak, glide whoosh, kettle click
place(fx, lib['creak'], st(8) + 0.1, -10); place(fx, lib['whoosh'], W(8, 'glided') - 0.2, -8); place(fx, lib['tick'], W(8, 'kettle') + 0.3, -5); place(fx, lib['chime'], W(8, 'Turns'), -14)
# 10 question pop
place(fx, lib['pop'], st(9) + 0.2, -10)
for i in range(1, len(S)): place(fx, lib['whoosh_soft'], S[i]['start'] - 0.15, -18)
tp = int((S[-1]['end'] - 0.6) * SR); n = N - tp; tt = np.arange(n) / SR
pad = sum(np.sin(2 * np.pi * f * tt) for f in (110, 164.8, 220, 277.2)) * 0.25 * np.minimum(1, tt / 0.6)
place(fx, (pad * 0.5).astype(np.float32), S[-1]['end'] - 0.6, -10)
mus = np.zeros(N, np.float32)
x = load(MUS); L = int((TOT + 1.0) * SR); x = np.resize(x, L) if len(x) < L else x[:L]; e = np.ones(L, np.float32); f = int(SR * 0.8); e[:f] = np.linspace(0, 1, f); place(mus, x * e, 0.0)
vp = np.pad(vo, (0, max(0, N - len(vo))))[:N]
venv = fftconv(np.abs(vp), np.ones(int(0.25 * SR)) / (0.25 * SR), 'same')
duck = np.where(venv > 0.01, 10 ** (-22 / 20), 10 ** (-10 / 20)).astype(np.float32); duck[int((S[-1]['end'] - 0.3) * SR):] = 10 ** (-4 / 20); duck = fftconv(duck, np.ones(int(0.2 * SR)) / (0.2 * SR), 'same').astype(np.float32)
hits = fx * np.where(venv > 0.01, 10 ** (-4 / 20), 1.0).astype(np.float32)
mix = vp * 10 ** (4 / 20) + mus * duck * 0.45 + hits * 0.7
fade = int(1.8 * SR); mix[-fade:] *= (np.linspace(1, 0, fade) ** 2).astype(np.float32)
mix /= max(1e-6, np.abs(mix).max()) / 0.95
v = 1
while os.path.exists(f'{B}sound/mix_v{v}.wav'): v += 1
wavfile.write(B + 'sound/premix.wav', SR, mix.astype(np.float32))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', B + 'sound/premix.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11,volume=1.9dB,alimiter=limit=0.89:level=false', '-ar', '48000', '-ac', '2', f'{B}sound/mix_v{v}.wav'])
print('mix', round(TOT, 2), 's ->', f'mix_v{v}.wav')
