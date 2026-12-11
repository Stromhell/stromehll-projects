# wt.py CLEAN_DIR SCRIPT OUT_DIR : trim each line, join with gaps, word timings aligned to script words
import sys, os, re, json, difflib, numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
D, SCR, OUT = sys.argv[1:4]; os.makedirs(OUT, exist_ok=True)
paras = [p.strip() for p in open(SCR).read().split('\n\n') if p.strip()]
GAP = {}; DEF_GAP = 0.32; LEAD = 0.25
m = WhisperModel('small.en', compute_type='int8', cpu_threads=3)
norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())
SR = 24000; parts = []; t = LEAD; shots = []; words = []
for i, p in enumerate(paras, 1):
    sr, x = wavfile.read(f'{D}/vo-{i:02d}.wav'); x = x.astype(np.float32); x = x.mean(1) if x.ndim > 1 else x
    if np.abs(x).max() > 2: x /= 32768
    if sr != SR: x = resample_poly(x, SR, sr).astype(np.float32)
    env = np.convolve(np.abs(x), np.ones(240) / 240, 'same'); th = max(env.max() * 0.04, 0.003); idx = np.where(env > th)[0]
    a, b = max(0, idx[0] - int(0.04 * SR)), min(len(x), idx[-1] + int(0.08 * SR)); x = x[a:b]
    seg, _ = m.transcribe(resample_poly(x, 16000, SR).astype(np.float32), word_timestamps=True, initial_prompt=p)
    hw = [w for s in seg for w in s.words]
    sw = p.split(); hs = [norm(w.word) for w in hw]; ss = [norm(w) for w in sw]
    tim = [None] * len(sw)
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, ss, hs, autojunk=False).get_opcodes():
        if tag == 'equal':
            for k in range(i2 - i1): tim[i1 + k] = (hw[j1 + k].start, hw[j1 + k].end)
        elif tag == 'replace' and j2 > j1:
            s0, e0 = hw[j1].start, hw[j2 - 1].end; n = i2 - i1
            for k in range(n): tim[i1 + k] = (s0 + (e0 - s0) * k / n, s0 + (e0 - s0) * (k + 1) / n)
    L = len(x) / SR
    for k in range(len(sw)):  # fill gaps by interpolation
        if tim[k] is None:
            pk = next((tim[j][1] for j in range(k - 1, -1, -1) if tim[j]), 0.0); nk = next((tim[j][0] for j in range(k + 1, len(sw)) if tim[j]), L)
            gapn = next((j for j in range(k + 1, len(sw)) if tim[j]), len(sw)) - k; st = pk + (nk - pk) * 0 / max(1, gapn); tim[k] = (pk, pk + (nk - pk) / max(1, gapn))
    for w, (s0, e0) in zip(sw, tim): words.append({'w': w, 's': round(t + s0, 3), 'e': round(t + e0, 3)})
    shots.append({'start': round(t - (0 if i == 1 else 0.12), 3), 'end': round(t + L, 3), 'vo_start': round(t, 3), 'vo_end': round(t + L, 3), 'text': p})
    parts.append(np.zeros(int((t - sum(len(q) for q in parts) / SR) * SR), np.float32)); parts.append(x)
    t += L + GAP.get(i, DEF_GAP)
    print(i, f'{L:.2f}s', ' '.join(w.word for w in hw), flush=True)
shots[0]['start'] = 0
vo = np.concatenate(parts); wavfile.write(f'{OUT}/vo.wav', SR, (np.clip(vo, -1, 1) * 32767).astype(np.int16))
json.dump({'shots': shots, 'words': words}, open(f'{OUT}/timing.json', 'w'), indent=1)
print('total vo', round(len(vo) / SR, 2))
