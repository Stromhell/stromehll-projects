#!/usr/bin/env python3
"""Whisper check per VO line (lesson: Chatterbox can drop words / add junk). usage: vo_check_gv_v1.py SCRIPT VODIR OUT.json
Flags lines whose transcript covers < 85% of script words, or is > 1.35x longer (junk)."""
import sys, os, re, json, hashlib, unicodedata
from faster_whisper import WhisperModel
S, D, O = sys.argv[1:4]
norm = lambda t: [w for w in re.sub(r'[^a-z0-9ñ ]', ' ', ''.join(c for c in unicodedata.normalize('NFD', t.lower()) if unicodedata.category(c) != 'Mn')).split() if w]
m = WhisperModel('small', device='cpu', compute_type='int8')
P = 'God Valley, Rocks, Xebec, Davy, Roger, Garp, Shakky, Garling, Teach, Imu, Harald, Kuma, Kaido, Big Mom, Barbablanca, Barbanegra, Shanks, Dragon, Toei'
res = []
lines = [l.split('|', 2)[2].strip() for l in open(S) if '|' in l and not l.startswith('#')]
for i, t in enumerate(lines):
    f = os.path.join(D, 'l_' + hashlib.md5(t.encode()).hexdigest()[:10] + '.wav')
    import librosa; au, _ = librosa.load(f, sr=16000)
    segs, _ = m.transcribe(au, language='es', initial_prompt=P, beam_size=1)
    h = ' '.join(s.text for s in segs); a, b = norm(t), norm(h)
    cov = sum(1 for w in set(a) if w in set(b)) / max(1, len(set(a))); ratio = len(b) / max(1, len(a))
    flag = cov < 0.85 or ratio > 1.35 or ratio < 0.8
    res.append(dict(n=i + 1, cov=round(cov, 2), ratio=round(ratio, 2), flag=flag, heard=h.strip()))
    print(i + 1, round(cov, 2), round(ratio, 2), 'FLAG' if flag else '', flush=True)
json.dump(res, open(O, 'w'), ensure_ascii=False, indent=1)
print('flagged:', [r['n'] for r in res if r['flag']])
