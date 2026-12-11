# build vo.wav + timing.json from per-line clean clips: trim silence, 0.32 s gaps, whisper word times
import sys, json, subprocess, numpy as np, glob, os
from scipy.io import wavfile
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
CLEAN, OUT, SCRIPT = sys.argv[1], sys.argv[2], sys.argv[3]
paras = [p.strip() for p in open(SCRIPT).read().split('\n\n') if p.strip()]
SR = 48000; GAP = 0.32; LEAD = 0.25
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).copy()
M = WhisperModel('small.en', compute_type='int8', cpu_threads=2)
t = LEAD; buf = [np.zeros(int(LEAD * SR), np.float32)]; shots = []; words = []
for i, p in enumerate(paras, 1):
    x = load(f'{CLEAN}/vo-{i:02d}.wav'); d = len(x) / SR
    segs, _ = M.transcribe(resample_poly(x, 1, 3).astype(np.float32), word_timestamps=True)
    ww = [w for s in segs for w in s.words]; toks = p.split()
    for j, tok in enumerate(toks):  # script words carry the captions; whisper only gives times
        k = min(len(ww) - 1, round(j * len(ww) / len(toks))) if ww else None
        a = ww[k].start if ww else d * j / len(toks); b = ww[k].end if ww else d * (j + 1) / len(toks)
        if ww and len(ww) == len(toks): a, b = ww[j].start, ww[j].end
        words.append({'w': tok, 's': round(t + a, 3), 'e': round(t + b, 3)})
    shots.append({'start': round(t - (0 if i == 1 else 0.16), 3), 'end': round(t + d + GAP, 3), 'vo_start': round(t, 3), 'vo_end': round(t + d, 3), 'text': p})
    buf += [x, np.zeros(int(GAP * SR), np.float32)]; t += d + GAP
os.makedirs(OUT, exist_ok=True)
vo = np.concatenate(buf); wavfile.write(f'{OUT}/vo.wav', SR, (np.clip(vo, -1, 1) * 32767).astype(np.int16))
json.dump({'shots': shots, 'words': words}, open(f'{OUT}/timing.json', 'w'), indent=1)
print('total vo', round(t, 2), 'words', len(words))
