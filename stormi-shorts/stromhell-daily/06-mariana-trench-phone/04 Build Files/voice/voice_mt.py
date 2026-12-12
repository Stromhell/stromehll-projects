# voice each paragraph, retake until whisper hears >= 85% of the words and voice_qa has no FAIL (max 4 takes)
import os, re, subprocess, sys, shutil, numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
PY = os.path.expanduser('~/.cache/pushpam-voice/venv/bin/python'); SPEAK = '/root/.claude/skills/synced/28996af7-eb85-4e49-9dd9-f273fd537747_5b2788dc-eca9-4918-911b-4b5aaf7c3164/pushpam-voice/scripts/speak.py'
D = '/tmp/mt/voice/raw'; paras = [p.strip() for p in open('/tmp/mt/script.txt').read().split('\n\n') if p.strip()]
SAY = {}
URGENT = {1, 9}
M = WhisperModel('small.en', compute_type='int8', cpu_threads=2)
NUMW = set('micrometres millimetres centimetres seventeen seven point zero one two three four five six seven eight nine ten twenty thirty forty sixty sixtyfive hundred thousand pounds and eleven thirteen ninety fortythree half g metres meters kilometres thirtyfive twothousand ninehundred seventysix thirtyeight million twelve eighty sixty percent tonnes'.split())
norm = lambda s: [w for w in re.sub(r"[^a-z0-9 ]", '', s.lower().replace("'", '').replace('-', '')).split() if w not in NUMW and not w.isdigit()]
def hear(f):
    sr, x = wavfile.read(f); x = x.astype(np.float32) / 32768; x = x.mean(1) if x.ndim > 1 else x
    s, _ = M.transcribe(resample_poly(x, 16000, sr).astype(np.float32)); return ' '.join(t.text for t in s)
env = dict(os.environ, OMP_NUM_THREADS='3', MKL_NUM_THREADS='3')
only = [int(x) for x in sys.argv[1:]] or None
for i, p in enumerate(paras, 1):
    out = f'{D}/vo-{i:02d}.wav'
    if only is None and os.path.exists(out): continue
    if only and i not in only: continue
    say = p
    for a, b in SAY.items(): say = say.replace(a, b)
    en, pa = ('0.68', '0.38') if i in URGENT else ('0.5', '0.42')
    best = None
    for tr in range(4):
        tmp = f'/tmp/mt_take_{i}.wav'
        if os.path.exists(tmp): os.remove(tmp)
        subprocess.run([PY, SPEAK, '--text', say, '--energy', en, '--pace', pa, '--pause', '0.35', '--out', tmp], capture_output=True, cwd='/tmp', env=env)
        if not os.path.exists(tmp): print('FAIL speak', i, flush=True); continue
        h = hear(tmp); want = norm(p); got = set(norm(h))
        score = sum(w in got for w in want) / max(1, len(want)) - 0.15 * max(0, len(norm(h)) - len(want))
        q = subprocess.run(['python3', '/mnt/project-files/system/qa/voice_qa.py', tmp], capture_output=True, text=True).stdout
        bad = [l for l in q.splitlines() if l.startswith('| FAIL')]
        print(i, 'take', tr + 1, f'{score:.2f}', 'VQA-FAIL' if bad else 'ok', '|', h, flush=True)
        key = score - (1 if bad else 0)
        if best is None or key > best[0]: best = (key, tmp + f'.{tr}'); shutil.copy(tmp, best[1])
        if score >= 0.97 and not bad: break
    if best: shutil.copy(best[1], out)
print('VOICEDONE', flush=True)
