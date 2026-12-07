# Retake chosen VO lines (keeps the old take as vo-NN_vK.wav). Usage: retake.py "a:i:must1|must2:override text" ...
# Whisper (small.en) must hear every 'must' word, up to 4 takes.
import sys, os, re, subprocess, shutil, numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly
JOBS = sys.argv[1:]; sys.argv = ['x', '0', '1']
src = open('/root/repo/2d-history/gaza-changed/production/voice_gz.py').read().split("w, nw = int")[0]
g = {}; exec(src, g)
from faster_whisper import WhisperModel
M = WhisperModel('small.en', compute_type='int8', cpu_threads=2)
V = '/root/repo/2d-history/gaza-changed/production/voice'
def hear(f):
    sr, x = wavfile.read(f); x = x.astype(np.float32) / 32768
    if x.ndim > 1: x = x.mean(1)
    s, _ = M.transcribe(resample_poly(x, 16000, sr).astype(np.float32)); return ' '.join(t.text for t in s)
env = dict(os.environ, OMP_NUM_THREADS='2', MKL_NUM_THREADS='2')
for job in JOBS:
    a, i, must, *rest = job.split('#', 3); a, i = int(a), int(i)
    paras = [p.strip() for p in open(f'{V}/act{a}.txt').read().split('\n\n') if p.strip()]
    txt = rest[0] if rest and rest[0] else g['respell'](paras[i - 1])
    out = f'{V}/act{a}/vo-{i:02d}.wav'; k = 1
    os.makedirs(f'{V}/old_takes', exist_ok=True)
    while os.path.exists(f'{V}/old_takes/act{a}_vo-{i:02d}_v{k}.wav'): k += 1
    if os.path.exists(out): shutil.copy(out, f'{V}/old_takes/act{a}_vo-{i:02d}_v{k}.wav')
    for tr in range(4):
        tmp = f'/tmp/rt_{a}_{i}.wav'
        if os.path.exists(tmp): os.remove(tmp)
        r = subprocess.run([g['g']['PY'], g['g']['SPEAK'], '--text', txt, '--energy', '0.45', '--pace', '0.42', '--pause', '0.4', '--out', tmp], capture_output=True, text=True, cwd='/tmp', env=env)
        if not os.path.exists(tmp): print('SPEAKFAIL', r.stderr[-600:], flush=True); continue
        h = hear(tmp); ok = all(m.lower() in h.lower() for m in must.split('|') if m)
        q = subprocess.run(['python3', '/mnt/project-files/system/qa/voice_qa.py', tmp], capture_output=True, text=True).stdout
        bad = [l.split('|')[3].strip() for l in q.splitlines() if l.startswith('| FAIL') or 'pitch glitches' in l or 'clipped word' in l]
        if bad: ok = False; h += ' [VQA: ' + ', '.join(bad) + ']'
        print(a, i, 'take', tr + 1, 'OK' if ok else 'miss', '|', h, flush=True)
        if ok: shutil.copy(tmp, out); break
    else:
        if os.path.exists(tmp): shutil.copy(tmp, out); print(a, i, 'kept last take')
