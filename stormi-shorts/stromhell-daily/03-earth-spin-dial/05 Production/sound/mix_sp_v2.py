# "Earth Spin 17x" mix: VO (denoised clone, +4 dB, no reverb) + one rhythmic bed (ducked) + SFX cued from timing.json. Writes sound/mix_vN.wav (never overwrites).
import json, subprocess, numpy as np, re, os
from scipy.io import wavfile
from scipy.signal import fftconvolve as fftconv
import scipy.signal as _sg
SR = 48000; B = '/tmp/sp/'; SFX = '/mnt/project-files/2d-dynamic/shared/sfx/'; MUS = '/tmp/sp/music/Pixel Peeker Polka - faster.mp3'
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
lib = {k: load(SFX + k + '.wav') for k in ['alarm', 'tick', 'whoosh', 'whoosh_soft', 'hit', 'thud', 'pop', 'riser', 'swell', 'chime', 'heartbeat', 'scrape', 'breath', 'creak', 'paper_tear', 'tension', 'drone']}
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
# 1 cold open: wind while floating, whoosh on 'seventeen'
place(fx, wind(st(1) - 0.2, 1.0), 0.0, -20); place(fx, lib['whoosh'], W(0, 'seventeen') - 0.2, -10); place(fx, lib['swell'], W(0, 'seventeen'), -14)
# 2 rewind zip, tick on globe, nudge whoosh
place(fx, shrink(0.9, True), st(1), -10); place(fx, shrink(0.6, True), st(1) + 0.5, -13); place(fx, lib['chime'], W(1, 'globe'), -14); place(fx, lib['whoosh_soft'], W(1, 'Spin'), -10)
# 3 flick: whoosh + whirr; sun whoosh; space swell
place(fx, lib['whoosh'], st(2) + 0.45, -8); place(fx, whirr(2.2, 90, 160), st(2) + 0.5, -16); place(fx, lib['pop'], W(2, 'Twelve'), -10); place(fx, lib['whoosh'], W(2, 'Sun'), -9); place(fx, lib['riser'], W(2, 'twice') - 1.2, -15); place(fx, lib['hit'], W(2, 'twice'), -12)
# 4 flick again; sunset; scale chime
place(fx, lib['whoosh'], st(3) + 0.25, -8); place(fx, whirr(1.6, 120, 200), st(3) + 0.3, -16); place(fx, lib['pop'], W(3, 'Six'), -10); place(fx, lib['whoosh_soft'], W(3, 'Sun'), -11); place(fx, lib['tick'], W(3, 'five'), -6); place(fx, lib['chime'], W(3, 'lighter'), -14)
# 5 scale beep, sea rush
place(fx, lib['tick'], W(4, 'fifth'), -6); place(fx, rush(st(5) - W(4, 'sea') - 0.2), W(4, 'sea'), -10); place(fx, splash(0.9), W(4, 'climbed'), -8); place(fx, lib['swell'], W(4, 'oceans'), -14)
# 6 scale, jump whoosh, land thud
place(fx, lib['tick'], W(5, 'half'), -6); place(fx, lib['whoosh'], W(5, 'jump') - 0.2, -7); place(fx, lib['thud'], st(6) - 0.35, -6)
# 7 hard spin: rising whirr + riser, hit on 1.4
place(fx, whirr(st(7) - st(6), 120, 620), st(6) + 0.1, -5); place(fx, rush(st(7) - st(6), 1.0), st(6) + 0.2, -9); place(fx, lib['riser'], W(6, 'One') - 1.5, -10); place(fx, lib['hit'], W(6, 'One'), -3); place(fx, lib['swell'], W(6, 'One'), -10)
# 8 space hum, float swell, wind
place(fx, cut(lib['drone'], W(7, 'All') - st(7)), st(7), -16); place(fx, lib['swell'], W(7, 'All'), -12); place(fx, wind(st(8) - W(7, 'All'), 0.8), W(7, 'All'), -20)
# 9 cat meow-ish pop, pond splash/blob, danger riser
place(fx, lib['pop'], st(8) + 0.3, -10); place(fx, splash(0.9), W(8, 'pond'), -6); place(fx, lib['whoosh_soft'], W(8, 'lifted'), -10); place(fx, lib['riser'], W(8, 'flung') - 1.0, -10); place(fx, lib['tension'][: int(1.6 * SR)], W(8, 'One'), -14)
# 10 grab thud, whirr stops, what-if fly whooshes
place(fx, lib['thud'], st(9) + 0.45, -5); place(fx, whirr(0.8, 520, 380), st(9), -14); place(fx, lib['alarm'][: int(1.2 * SR)] if 'alarm' in lib else lib['tick'], W(9, 'But'), -18)
for k in range(3): place(fx, lib['whoosh'], W(9, 'Everything') + k * 0.5, -8 - k * 2)
# 11 slow-down whirr, padlock click
place(fx, whirr(max(0.5, W(10, 'Now') - st(10)), 380, 70, 0.7), st(10), -16); place(fx, lib['tick'], W(10, 'locked'), -4); place(fx, lib['thud'], W(10, 'locked') + 0.05, -10)
# 12 question chime
place(fx, lib['chime'], W(11, 'How'), -12)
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
