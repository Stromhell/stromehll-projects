import sys, os, hashlib, re, unicodedata, json, subprocess, numpy as np
def load(f):
    b=subprocess.run(['ffmpeg','-v','quiet','-i',f,'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout
    return np.frombuffer(b,np.int16).astype(np.float32)/32768
from faster_whisper import WhisperModel
S, D = sys.argv[1], sys.argv[2]
m = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=1)
norm = lambda s: re.sub(r'[^a-z0-9 ]', ' ', unicodedata.normalize('NFKD', s.lower()).encode('ascii','ignore').decode()).split()
lines = [l.split('|', 2)[2].strip() for l in open(S) if '|' in l and not l.startswith('#')]
out = []
for i, t in enumerate(lines):
    f = os.path.join(D, 'l_' + hashlib.md5(t.encode()).hexdigest()[:10] + '.wav')
    segs, _ = m.transcribe(load(f), language='es', initial_prompt='Sarada, Manguekió, Sharinguan, Kóyi, Yodo, Ohirume, Boruto, Coud')
    h = ' '.join(s.text for s in segs)
    a, b = norm(t), norm(h)
    miss = [w for w in a if w not in b]
    r = len(b) / max(len(a), 1)
    flag = r < 0.85 or r > 1.2 or len(miss) > max(2, len(a) * 0.15)
    out.append(dict(i=i+1, ratio=round(r, 2), miss=miss, flag=flag, text=t, heard=h.strip()))
    print(i+1, 'FLAG' if flag else 'ok', round(r, 2), miss[:6], flush=True)
json.dump(out, open(sys.argv[3], 'w'), ensure_ascii=False, indent=1)
