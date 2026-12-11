# Speed dial superpower reel: VO (denoised clone, +4 dB) + 2 music beds (ducked) + SFX cued from timing.json words. Writes sound/mix_vN.wav (never overwrites).
import json, subprocess, numpy as np, re, os, sys
from scipy.io import wavfile
from scipy.signal import fftconvolve as fftconv
SR = 48000; B = '/tmp/sd/'; SFX = '/mnt/project-files/2d-dynamic/shared/sfx/'; AUD = '/mnt/project-files/2d-ai-anime/what-if-calf-bull-10min/04 Build Files/engine/aud/'
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).copy()
T = json.load(open(B + 'production/acts/act1/timing.json')); S = T['shots']
for s in S: s['w'] = [w for w in T['words'] if w['s'] >= s['start'] - 0.05 and w['s'] < s['end']]
END = 3.2; TOT = S[-1]['end'] + END; N = int(TOT * SR)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', B + 'production/acts/act1/vo.wav', '-af', 'adeclick=w=55:o=75,agate=threshold=0.012:ratio=6:attack=4:release=180:range=0.02', '-ar', str(SR), '-ac', '1', B + 'sound/vo_gated.wav'], check=True)
vo = load(B + 'sound/vo_gated.wav')
# Mia's shouted line (shot 10) in a higher kid-sister voice, same length (Pushpam's clone pitched +5 semitones)
_s = S[9]; _a, _b = int((_s['vo_start'] - 0.05) * SR), int((_s['vo_end'] + 0.1) * SR)
wavfile.write(B + 'sound/_mia_in.wav', SR, vo[_a:_b])
_r = 2 ** (5 / 12)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', B + 'sound/_mia_in.wav', '-af', f'asetrate={int(SR * _r)},aresample={SR},atempo={1 / _r:.5f},volume=2dB', B + 'sound/_mia_out.wav'], check=True)
_m = load(B + 'sound/_mia_out.wav')[: _b - _a]; vo = vo.copy(); vo[_a:_a + len(_m)] = _m
import scipy.signal as _sg
_ir = (np.random.default_rng(3).standard_normal(int(0.3 * SR)) * np.exp(-np.arange(int(0.3 * SR)) / SR * 16)).astype(np.float32) * 0.03
# no reverb on VO (Pushpam 9 Dec: voice had echo)
def place(buf, x, t, db=0.0):
    i = int(t * SR)
    if i >= N or i < 0: return
    x = x[: N - i] * (10 ** (db / 20)); buf[i:i + len(x)] += x
def st(i): return 0.0 if i == 0 else S[i]['start']
def W(i, rx, fb=0.5):
    for w in S[i]['w']:
        if re.search(rx, w['w'], re.I): return w['s']
    return st(i) + fb
lib = {k: load(SFX + k + '.wav') for k in ['tick', 'whoosh', 'whoosh_soft', 'hit', 'thud', 'pop', 'riser', 'swell', 'chime', 'run_steps', 'footsteps', 'heartbeat', 'scrape', 'alarm']}
rng = np.random.default_rng(7)
def boom(d=2.2):
    n = int(d * SR); t = np.arange(n) / SR; f = 70 * np.exp(-t * 1.4) + 28
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.2) + rng.standard_normal(n) * np.exp(-t * 9) * 0.6
    x = _sg.sosfilt(_sg.butter(4, 900, 'lp', fs=SR, output='sos'), x); x[:int(0.004 * SR)] *= np.linspace(0, 1, int(0.004 * SR))
    return (x / np.abs(x).max()).astype(np.float32)
def glass(d=1.6):
    n = int(d * SR); x = np.zeros(n, np.float32)
    for k in range(38):
        i = int(abs(rng.normal(0, 0.25)) * SR) % (n - 4000); L = int(rng.uniform(0.04, 0.25) * SR); t = np.arange(L) / SR
        tone = sum(np.sin(2 * np.pi * rng.uniform(2500, 9000) * t) for _ in range(3)) / 3 + rng.standard_normal(L) * 0.5
        x[i:i + L] += (tone * np.exp(-t * rng.uniform(12, 40)) * rng.uniform(0.3, 1)).astype(np.float32)
    x = _sg.sosfilt(_sg.butter(4, 1800, 'hp', fs=SR, output='sos'), x); return (x / np.abs(x).max()).astype(np.float32)
def wind(d, lvl):
    n = int(d * SR); x = rng.standard_normal(n); x = _sg.sosfilt(_sg.butter(2, [250, 2200], 'bp', fs=SR, output='sos'), x)
    x *= 1 + 0.35 * np.sin(2 * np.pi * 0.7 * np.arange(n) / SR); return (x / np.abs(x).max() * lvl).astype(np.float32)
def cut(x, d):
    x = x[: int(d * SR)].copy(); f = min(len(x), int(0.35 * SR)); x[-f:] *= np.linspace(1, 0, f); return x
fx = np.zeros(N, np.float32)
# 1 cold open: flash, boom, glass
place(fx, boom(), 0.0, -5); place(fx, glass(), 0.05, -11); place(fx, glass(), W(0, 'exploded'), -15)
# 2 belt dial clicks while it climbs
for k in range(10): place(fx, lib['tick'], st(1) + 1.2 + k * 0.45, -10)
place(fx, lib['pop'], W(1, 'stuck'), -6)
# 3 walking
place(fx, cut(lib['footsteps'], (st(3) - st(2))), st(2), -14)
# 4 Bolt: running steps + whoosh past board
place(fx, cut(lib['run_steps'], (st(4) - st(3))), st(3), -12); place(fx, lib['whoosh'], st(3) + 1.2, -8); place(fx, lib['hit'], W(3, 'Bolt'), -8)
# 5 cheetah, Mia jumps on
place(fx, cut(lib['run_steps'], (st(5) - st(4))), st(4), -12); place(fx, lib['thud'], W(4, 'jumped'), -9); place(fx, lib['whoosh'], st(4) + 0.4, -12)
# 6 sound barrier: riser into boom + glass at 'slammed', small boom on 'boom'
place(fx, lib['riser'], W(5, 'slammed') - 2.0, -10); place(fx, boom(), W(5, 'slammed'), -9); place(fx, glass(), W(5, 'slammed') + 0.05, -12); place(fx, boom(1.4), W(5, r'^boom'), -13)
# 7 Concorde jet roar
place(fx, wind(st(7) - st(6), 1.0), st(6), -13); place(fx, lib['whoosh'], W(6, 'Concorde'), -4)
# 8 heat: scrape sizzle
place(fx, lib['scrape'], W(7, 'heated'), -12); place(fx, lib['hit'], W(7, 'red'), -8)
# 9 Mia scream: hit
place(fx, lib['hit'], st(8) + 0.1, -6)
# 10 11,200: alarm
place(fx, cut(lib['alarm'], 2.0), W(9, 'Hit'), -16); place(fx, lib['riser'], st(9), -12)
# 11 dial clicks to 11,190
for k in range(8): place(fx, lib['tick'], st(10) + 0.2 + k * 0.22, -6)
place(fx, cut(lib['heartbeat'], (st(11) - st(10))), st(10), -10)
# 12 grab + G numbers
place(fx, lib['thud'], st(11) + 0.4, -6); place(fx, lib['hit'], W(11, 'thousand'), -6); place(fx, lib['hit'], W(11, 'Fighter'), -8)
# 13 spin down: falling clicks, skid, chime on the question
TQ = W(12, '^you')
for k in range(22): place(fx, lib['tick'], st(12) + 0.2 + (TQ - st(12) - 0.8) * (k / 22) ** 0.8, -9)
place(fx, lib['scrape'], TQ - 1.4, -9); place(fx, lib['chime'], TQ - 0.2, -10)
# wind under every fast shot, louder as speed grows
for i, lv in [(4, 0.25), (5, 0.4), (7, 0.55), (8, 0.6), (9, 0.65), (10, 0.5), (11, 0.6)]:
    e = st(i + 1) if i + 1 < len(S) else S[i]['end']; place(fx, wind(e - st(i), lv), st(i), -17)
for i in range(1, len(S)): place(fx, lib['whoosh_soft'], S[i]['start'] - 0.15, -16)
mus = np.zeros(N, np.float32)
def bed_m(p, t0, t1, off=0.0):
    x = load(AUD + p)[int(off * SR):]; L = int((t1 - t0 + 1.0) * SR); x = np.resize(x, L) if len(x) < L else x[:L]
    e = np.ones(L, np.float32); f = int(SR * 1.0); e[:f] = np.linspace(0, 1, f); e[-f:] = np.linspace(1, 0, f); place(mus, x * e, max(0.0, t0 - 0.5))
AUD = '/tmp/sd/sound/music/'; bed_m('Crossing the Chasm.mp3', 0.0, TOT + 1.0, 0); place(fx, lib['swell'], S[-1]['end'] - 0.2, -12)
vp = np.pad(vo, (0, max(0, N - len(vo))))[:N]
venv = fftconv(np.abs(vp), np.ones(int(0.25 * SR)) / (0.25 * SR), 'same')
duck = np.where(venv > 0.01, 10 ** (-22 / 20), 10 ** (-12 / 20)).astype(np.float32); duck[int((S[-1]['end'] - 0.3) * SR):] = 10 ** (-3 / 20); duck = fftconv(duck, np.ones(int(0.2 * SR)) / (0.2 * SR), 'same').astype(np.float32)
hits = fx * np.where(venv > 0.01, 10 ** (-8 / 20), 1.0).astype(np.float32)
mix = vp * 10 ** (4 / 20) + mus * duck * 0.45 + hits * 0.7
fade = int(2.0 * SR); mix[-fade:] *= np.linspace(1, 0, fade).astype(np.float32)
mix /= max(1e-6, np.abs(mix).max()) / 0.95
v = 1
while os.path.exists(f'{B}sound/mix_v{v}.wav'): v += 1
wavfile.write(B + 'sound/premix.wav', SR, mix.astype(np.float32))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', B + 'sound/premix.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', '-ac', '2', f'{B}sound/mix_v{v}.wav'])
print('mix', TOT, 's ->', f'mix_v{v}.wav')
