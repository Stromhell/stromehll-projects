# Whole-film mix (8 Dec, audio check 9/10 push): mixes VO + SFX + beds + music on ONE timeline instead of per act,
# so music runs continuously across chapter breaks (1.5 s equal-power crossfades between act tracks), ducking follows
# the VO everywhere, and loudness is one linear two-pass loudnorm (no per-act dynamic levelling = no "volume drops").
# Inputs per act: acts/actN/vo_clean.wav, cues_v3.json, actN_dry.mp4 (video). Writes full/ethan-klein_full_vN.mp4.
import subprocess, os, json, glob, numpy as np, scipy.signal as ss, scipy.io.wavfile as w
P = os.path.dirname(os.path.abspath(__file__)); A = f'{P}/acts'; F = f'{P}/full'; T = '/tmp/ek_fm'; os.makedirs(T, exist_ok=True)
SR = 48000; LIB = '/home/user/stromehll-projects/2d-history/shared/sfx'; MUS = '/tmp/mus'
TRACK = {0: ('Lightless_Dawn', 0), 1: ('Investigations', 0), 2: ('Darkling', 0), 3: ('Ghost_Story', 0), 4: ('Investigations', 40), 5: ('Sad_Trio', 0), 6: ('Long_Note_Three', 0)}
SFX_DB, BED_DB, MUS_DB, DUCK_DB = -15, -27, float(os.environ.get('MDB', -20)), -11
run = lambda *a: subprocess.run(a, check=True, capture_output=True, text=True)
def load(p):
    sr, x = w.read(p); x = x.astype(np.float32)
    if x.ndim > 1: x = x.mean(1)
    x /= 32768 if np.max(np.abs(x)) > 2 else 1
    if sr != SR: g = np.gcd(sr, SR); x = ss.resample_poly(x, SR // g, sr // g)
    return x
starts, lens = [], []; t = 0
with open(f'{T}/v.txt', 'w') as vl:
    for i in range(7):
        f = f'{A}/act{i}/act{i}_dry.mp4'; run('ffmpeg', '-y', '-v', 'error', '-i', f, '-an', '-c:v', 'copy', f'{T}/v{i}.mp4'); vl.write(f"file '{T}/v{i}.mp4'\n")
        fr = int(run('ffprobe', '-v', 'error', '-select_streams', 'v:0', '-count_packets', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', f).stdout)
        n = round(fr / 30 * SR); starts.append(t); lens.append(n); t += n
N = t; VO = np.zeros(N); SFX = np.zeros(N); BED = np.zeros(N); MU = np.zeros(N); cache = {}
def get(name):
    if name not in cache:
        p = f'{LIB}/{name}.wav'; cache[name] = load(p) if os.path.exists(p) else None
    return cache[name]
X = int(float(os.environ.get("XF", 1.5)) * SR)
for i in range(7):
    s0, L = starts[i], lens[i]; v = load(f'{A}/act{i}/vo_clean.wav')[:L]; VO[s0:s0 + len(v)] += v
    C = json.load(open(f'{A}/act{i}/cues_v3.json'))
    for c in C['cues']:
        x = get(c['name']); s = s0 + int(c['t'] * SR)
        if x is None or s >= s0 + L: continue
        m = min(len(x), N - s); SFX[s:s + m] += x[:m] * c.get('gain', 1)
    for b in C.get('beds', []):
        x = get(b['name'])
        if x is None: continue
        s, e = s0 + int(b['start'] * SR), min(s0 + L, s0 + int(b['end'] * SR)); Lb = e - s
        if Lb <= 0: continue
        rep = np.tile(x, Lb // len(x) + 1)[:Lb]; f = min(Lb // 2, int(SR * .8)); r = np.ones(Lb); r[:f] = np.linspace(0, 1, f); r[-f:] = np.linspace(1, 0, f); BED[s:e] += rep * r * b.get('gain', 1)
    # music for this act, extended X/2 on both sides, equal-power fades at the joins
    name, off = TRACK[i]; a0 = max(0, s0 - X // 2); a1 = min(N, s0 + L + X // 2); D = (a1 - a0) / SR
    run('ffmpeg', '-y', '-v', 'error', '-ss', str(off), '-t', str(D + .1), '-i', f'{MUS}/{name}.mp3', '-af', 'highpass=f=110,equalizer=f=260:t=q:w=1.2:g=-3,equalizer=f=2000:t=q:w=1.2:g=-2.5,acompressor=threshold=-26dB:ratio=4:attack=60:release=600:makeup=3,loudnorm=I=-16:TP=-1.5:linear=true', '-ar', str(SR), '-ac', '1', f'{T}/m{i}.wav')
    m = load(f'{T}/m{i}.wav'); m = np.pad(m, (0, max(0, a1 - a0 - len(m))))[:a1 - a0]
    env = np.ones(len(m)); fi = X if i > 0 else int(1.0 * SR); fo = X if i < 6 else int(3 * SR)
    env[:fi] = np.sin(np.linspace(0, np.pi / 2, fi)); env[-fo:] = np.cos(np.linspace(0, np.pi / 2, fo))
    MU[a0:a1] += m * env
fr = SR // 100; k = N // fr; rms = np.sqrt((VO[:k * fr].reshape(k, fr) ** 2).mean(1) + 1e-12)
act = (rms > .02).astype(float); act = np.convolve(act, np.ones(25) / 25, 'same'); act = np.clip(act * 1.5, 0, 1)
g = np.repeat(10 ** (DUCK_DB * act / 20), fr); g = np.pad(g, (0, N - len(g)), constant_values=1)
db = lambda d: 10 ** (d / 20)
mix = VO + SFX * g * db(SFX_DB) + BED * g * db(BED_DB) + MU * db(MUS_DB) * g ** .5
hb, ha = ss.butter(2, 35 / (SR / 2), 'high'); mix = ss.lfilter(hb, ha, mix)
fl = int(3 * SR); mix[-fl:] *= np.linspace(1, 0, fl) ** 2
mix /= max(1, np.max(np.abs(mix)) / .95)
w.write(f'{T}/a.wav', SR, np.stack([mix, mix], 1).astype(np.float32))
run('ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{T}/v.txt', '-c', 'copy', f'{T}/v.mp4')
J = run('ffmpeg', '-hide_banner', '-i', f'{T}/a.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-').stderr
j = json.loads(J[J.rindex('{'):J.rindex('}') + 1]); k = 1
while os.path.exists(f'{F}/ethan-klein_full_v{k}.mp4'): k += 1
out = f'{F}/ethan-klein_full_v{k}.mp4'
run('ffmpeg', '-y', '-v', 'error', '-i', f'{T}/v.mp4', '-i', f'{T}/a.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af',
    f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,alimiter=limit=0.84:level=false,aresample=48000",
    '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out + '.part.mp4')
run('ffmpeg', '-v', 'error', '-i', out + '.part.mp4', '-f', 'null', '-'); os.rename(out + '.part.mp4', out); print('WROTE', out)
