# Full-video combine with smoothed chapter breaks (audio-check fix, 8 Dec 2026).
# Like shared/combine_full.sh, plus: at every act boundary the last 1.2 s of the outgoing act is fed through a
# 1.8 s reverb and laid under the cut (-12 dB) so the music never drops to dead air; 35 Hz high-pass tames sub hits;
# 3 s fade at the end. Output: production/full/ethan-klein_full_vN.mp4 (next free N; never overwrites).
import subprocess, os, glob, json, numpy as np, scipy.signal as ss, scipy.io.wavfile as w
P = os.path.dirname(os.path.abspath(__file__)); F = f'{P}/full'; T = '/tmp/ek_comb'; os.makedirs(T, exist_ok=True)
SR = 48000; run = lambda *a: subprocess.run(a, check=True, capture_output=True, text=True)
acts = sorted(glob.glob(f'{P}/acts/act*/act[0-9].mp4'), key=lambda f: int(f.split('/act')[-1][0]))
parts, vlist, bounds, t = [], open(f'{T}/v.txt', 'w'), [], 0
for i, f in enumerate(acts):
    run('ffmpeg', '-y', '-v', 'error', '-i', f, '-an', '-c:v', 'copy', f'{T}/v{i}.mp4'); vlist.write(f"file '{T}/v{i}.mp4'\n")
    fr = int(run('ffprobe', '-v', 'error', '-select_streams', 'v:0', '-count_packets', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', f).stdout); n = round(fr / 30 * SR)
    run('ffmpeg', '-y', '-v', 'error', '-i', f, '-vn', '-ac', '1', '-ar', str(SR), '-f', 'f32le', f'{T}/a{i}.raw')
    a = np.fromfile(f'{T}/a{i}.raw', np.float32); a = np.pad(a, (0, max(0, n - len(a))))[:n]
    a[:int(.06 * SR)] *= np.linspace(0, 1, int(.06 * SR)); a[-int(.2 * SR):] *= np.linspace(1, 0, int(.2 * SR))
    parts.append(a); t += n; bounds.append(t); print(f'act {i}: {fr} frames')
vlist.close(); x = np.concatenate(parts)
rng = np.random.default_rng(7); L = int(1.8 * SR); ir = rng.standard_normal(L) * np.exp(-np.linspace(0, 6, L)); ir /= np.sqrt((ir ** 2).sum())
b, a_ = ss.butter(2, 4000 / (SR / 2)); g = 10 ** (-12 / 20)
for bd in bounds[:-1]:
    tail = parts[0][:0]; s0 = bd - int(1.2 * SR); tail = x[s0:bd].copy()
    wet = ss.lfilter(b, a_, ss.fftconvolve(tail, ir)) * g
    wet *= np.concatenate([np.linspace(0, 1, int(.3 * SR)), np.ones(len(wet) - int(.3 * SR))]) * np.linspace(1, 0, len(wet)) ** 1.5
    e = min(len(x), s0 + len(wet)); x[s0:e] += wet[:e - s0]
hb, ha = ss.butter(2, 35 / (SR / 2), 'high'); x = ss.lfilter(hb, ha, x)
fl = int(3 * SR); x[-fl:] *= np.linspace(1, 0, fl) ** 2
w.write(f'{T}/a.wav', SR, np.stack([x, x], 1).astype(np.float32))
run('ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{T}/v.txt', '-c', 'copy', f'{T}/v.mp4')
J = run('ffmpeg', '-hide_banner', '-i', f'{T}/a.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=7:print_format=json', '-f', 'null', '-').stderr
j = json.loads(J[J.rindex('{'):J.rindex('}') + 1]); k = 1
while os.path.exists(f'{F}/ethan-klein_full_v{k}.mp4'): k += 1
out = f'{F}/ethan-klein_full_v{k}.mp4'
run('ffmpeg', '-y', '-v', 'error', '-i', f'{T}/v.mp4', '-i', f'{T}/a.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af',
    f"loudnorm=I=-14:TP=-1.5:LRA=7:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,alimiter=limit=0.84:level=false,aresample=48000",
    '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out + '.part.mp4')
run('ffmpeg', '-v', 'error', '-i', out + '.part.mp4', '-f', 'null', '-'); os.rename(out + '.part.mp4', out); print('WROTE', out)
