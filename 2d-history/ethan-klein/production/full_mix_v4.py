# Whole-film mix v4 (8 Dec, script v4/v5 re-order): cuts each kept shot out of its act render by timing.json and
# lays them in the script's order. Same audio recipe as full_mix_v3 (one timeline, continuous music with equal-power
# crossfades between blocks, VO-driven ducking, one linear loudnorm). Consecutive shots from the same act form one
# music block. Act 6's final end-screen shot (no VO) is appended as the clean tail.
# Inputs per act: acts/actN/vo_clean.wav, cues_v3.json, timing.json, actN_dry.mp4. Script: v2/$SCRIPT (default script_v4.json).
import subprocess, os, json, re, numpy as np, scipy.signal as ss, scipy.io.wavfile as w
P = os.path.dirname(os.path.abspath(__file__)); A = f'{P}/acts'; F = f'{P}/full'; T = '/tmp/ek_fm4'; os.makedirs(T, exist_ok=True)
SR = 48000; FPS = 30; LIB = '/home/user/stromehll-projects/2d-history/shared/sfx'; MUS = '/tmp/mus'
TRACK = {0: ('Lightless_Dawn', 0), 1: ('Investigations', 0), 2: ('Darkling', 0), 3: ('Ghost_Story', 0), 4: ('Investigations', 40), 5: ('Sad_Trio', 0), 6: ('Long_Note_Three', 0)}
SFX_DB, BED_DB, MUS_DB, DUCK_DB = -15, -27, float(os.environ.get('MDB', -20)), -11
run = lambda *a: subprocess.run(a, check=True, capture_output=True, text=True)
norm = lambda s: ' '.join(re.sub(r"[^a-z0-9' ]", ' ', s.lower()).split())
def load(p):
    sr, x = w.read(p); x = x.astype(np.float32)
    if x.ndim > 1: x = x.mean(1)
    x /= 32768 if np.max(np.abs(x)) > 2 else 1
    if sr != SR: g = np.gcd(sr, SR); x = ss.resample_poly(x, SR // g, sr // g)
    return x
TM = {a: json.load(open(f'{A}/act{a}/timing.json')) for a in range(7)}
order = json.load(open(f'{P}/v2/' + os.environ.get('SCRIPT', 'script_v6.json')))['order']
segs = []  # (act, t0, t1)
for sid, text in order:
    hit = [(a, s) for a in range(7) for s in TM[a]['shots'] if norm(s['text']) == norm(text)]
    assert len(hit) == 1, (sid, len(hit)); a, s = hit[0]; segs.append((a, s['start'], s['end']))
a6 = TM[6]; last = max(s['end'] for s in a6['shots']); vd = float(run('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{A}/act6/act6_dry.mp4').stdout); segs.append((6, last, vd - .05))  # end-screen tail
# skip the engine's cross-fade from a shot that isn't the one before it in the film
segs = [(a, t0 + (.25 if t0 > 0 and not (k and segs[k - 1][0] == a and abs(segs[k - 1][2] - t0) < .01) else 0), t1) for k, (a, t0, t1) in enumerate(segs)]
# snap to frames
segs = [(a, round(t0 * FPS) / FPS, round(t1 * FPS) / FPS) for a, t0, t1 in segs if t1 - t0 > .05]
starts = []; t = 0
for a, t0, t1 in segs: starts.append(t); t += round((t1 - t0) * SR)
N = t; VO = np.zeros(N); SFX = np.zeros(N); BED = np.zeros(N); MU = np.zeros(N); cache = {}
def get(name):
    if name not in cache:
        p = f'{LIB}/{name}.wav'; cache[name] = load(p) if os.path.exists(p) else None
    return cache[name]
VOA = {a: load(f'{A}/act{a}/vo_clean.wav') for a in range(7)}; CU = {a: json.load(open(f'{A}/act{a}/cues_v3.json')) for a in range(7)}
with open(f'{T}/v.txt', 'w') as vl:
    for k, ((a, t0, t1), s0) in enumerate(zip(segs, starts)):
        L = round((t1 - t0) * SR); i0 = round(t0 * SR); v = VOA[a][i0:i0 + L]; VO[s0:s0 + len(v)] += v
        for c in CU[a]['cues']:
            if not (t0 - .02 <= c['t'] < t1 - .1): continue
            x = get(c['name']); s = s0 + int((c['t'] - t0) * SR)
            if x is None: continue
            m = min(len(x), N - s); SFX[s:s + m] += x[:m] * c.get('gain', 1)
        for b in CU[a].get('beds', []):
            x = get(b['name']); bs, be = max(t0, b['start']), min(t1, b['end'])
            if x is None or be - bs < .3: continue
            s, e = s0 + int((bs - t0) * SR), s0 + int((be - t0) * SR); Lb = e - s
            rep = np.tile(x, Lb // len(x) + 1)[:Lb]; f = min(Lb // 2, int(SR * .5)); r = np.ones(Lb); r[:f] = np.linspace(0, 1, f); r[-f:] = np.linspace(1, 0, f); BED[s:e] += rep * r * b.get('gain', 1)
        run('ffmpeg', '-y', '-v', 'error', '-ss', f'{t0:.4f}', '-i', f'{A}/act{a}/act{a}_dry.mp4', '-t', f'{t1 - t0:.4f}', '-an', '-r', str(FPS),
            '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', f'{T}/s{k:02d}.mp4')
        vl.write(f"file '{T}/s{k:02d}.mp4'\n")
# music blocks: runs of consecutive segments with the same track
X = int(float(os.environ.get('XF', 3)) * SR); blocks = []
for k, (a, t0, t1) in enumerate(segs):
    e = starts[k] + round((t1 - t0) * SR)
    if blocks and TRACK[blocks[-1][0]] == TRACK[a]: blocks[-1][2] = e
    else: blocks.append([a, starts[k], e])
used = {}
for bi, (a, s0, e0) in enumerate(blocks):
    name, off = TRACK[a]; off += used.get(name, 0); a0 = max(0, s0 - X // 2); a1 = min(N, e0 + X // 2); D = (a1 - a0) / SR; used[name] = off - TRACK[a][1] + D
    run('ffmpeg', '-y', '-v', 'error', '-stream_loop', '-1', '-ss', str(off), '-t', str(D + .1), '-i', f'{MUS}/{name}.mp3', '-af', 'highpass=f=110,equalizer=f=260:t=q:w=1.2:g=-3,equalizer=f=2000:t=q:w=1.2:g=-2.5,acompressor=threshold=-26dB:ratio=4:attack=60:release=600:makeup=3,loudnorm=I=-16:TP=-1.5:linear=true', '-ar', str(SR), '-ac', '1', f'{T}/m{bi}.wav')
    m = load(f'{T}/m{bi}.wav'); m = np.pad(m, (0, max(0, a1 - a0 - len(m))))[:a1 - a0]
    env = np.ones(len(m)); fi = min(len(m) // 2, X if bi else SR); fo = min(len(m) // 2, X if bi < len(blocks) - 1 else 3 * SR)
    env[:fi] = np.sin(np.linspace(0, np.pi / 2, fi)); env[-fo:] = np.cos(np.linspace(0, np.pi / 2, fo)); MU[a0:a1] += m * env
fr = SR // 100; k = N // fr; rms = np.sqrt((VO[:k * fr].reshape(k, fr) ** 2).mean(1) + 1e-12)
act = (rms > .02).astype(float); act = np.convolve(act, np.ones(25) / 25, 'same'); act = np.clip(act * 1.5, 0, 1)
g = np.repeat(10 ** (DUCK_DB * act / 20), fr); g = np.pad(g, (0, N - len(g)), constant_values=1)
db = lambda d: 10 ** (d / 20)
mix = VO + SFX * g * db(SFX_DB) + BED * g * db(BED_DB) + MU * db(MUS_DB) * g ** .5
hb, ha = ss.butter(2, 35 / (SR / 2), 'high'); mix = ss.lfilter(hb, ha, mix)
fl = int(3 * SR); mix[-fl:] *= np.linspace(1, 0, fl) ** 2
mix /= max(1, np.max(np.abs(mix)) / .95)
w.write(f'{T}/a.wav', SR, np.stack([mix, mix], 1).astype(np.float32)); w.write(f'{T}/vo.wav', SR, VO.astype(np.float32))
run('ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{T}/v.txt', '-c', 'copy', f'{T}/v.mp4')
J = run('ffmpeg', '-hide_banner', '-i', f'{T}/a.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-').stderr
j = json.loads(J[J.rindex('{'):J.rindex('}') + 1]); k = 1
while os.path.exists(f'{F}/ethan-klein_full_v{k}.mp4'): k += 1
out = f'{F}/ethan-klein_full_v{k}.mp4'
run('ffmpeg', '-y', '-v', 'error', '-i', f'{T}/v.mp4', '-i', f'{T}/a.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af',
    f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,alimiter=limit=0.84:level=false,aresample=48000",
    '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out + '.part.mp4')
run('ffmpeg', '-v', 'error', '-i', out + '.part.mp4', '-f', 'null', '-'); os.rename(out + '.part.mp4', out)
json.dump({'segs': segs, 'starts_s': [s / SR for s in starts], 'dur': N / SR}, open(out[:-4] + '_segs.json', 'w'), indent=1); print('WROTE', out, round(N / SR, 1), 's')
