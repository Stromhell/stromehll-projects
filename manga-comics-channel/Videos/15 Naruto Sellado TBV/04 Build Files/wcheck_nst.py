"""Whisper check of every Chatterbox line vs script text (ratio < 0.8 = regenerate). Usage: python3 wcheck_nst.py SCRIPT [only_line_numbers...]"""
import hashlib, sys, numpy as np, soundfile as sf, re, difflib
from faster_whisper import WhisperModel
V='/tmp/nst/V/05 Production/voice_cbx'; m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=2)
norm=lambda s: re.sub(r'[^a-záéíóúñü ]','',s.lower()).split()
only={int(x) for x in sys.argv[2:]}
for i,ln in enumerate([l.rstrip('\n') for l in open(sys.argv[1]) if l.strip() and l[0] not in '#@']):
    if only and i+1 not in only: continue
    t=ln.split('|',2)[2].strip()
    au,sr=sf.read(f"{V}/l_{hashlib.md5(t.encode()).hexdigest()[:10]}.wav",dtype='float32')
    if au.ndim>1: au=au.mean(1)
    n=int(len(au)*16000/sr); au=np.interp(np.linspace(0,len(au)-1,n),np.arange(len(au)),au).astype("float32")
    h=' '.join(s.text for s in m.transcribe(au,language='es')[0])
    r=difflib.SequenceMatcher(None,norm(t),norm(h)).ratio()
    print(f'{i+1}\t{r:.2f}\t{len(au)/16000:.1f}s\t{h.strip()}', flush=True)
