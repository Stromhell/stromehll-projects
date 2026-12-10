import hashlib, os, numpy as np, soundfile as sf, re, difflib
from faster_whisper import WhisperModel
V='/tmp/claude-0/nla/05 Production/voice_cbx'; m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=1)
norm=lambda s: re.sub(r'[^a-záéíóúñü ]','',s.lower()).split()
for i,ln in enumerate([l.rstrip('\n') for l in open('/tmp/claude-0/nla/04 Build Files/script_nla_es_v8.txt') if l.strip() and l[0] not in '#@']):
    t=ln.split('|',2)[2].strip()
    if not any(w in t for w in ('Jokague','En resumen','Él nunca')): continue
    au,sr=sf.read(f"{V}/c_{hashlib.md5(t.encode()).hexdigest()[:10]}.wav",dtype='float32')
    if au.ndim>1: au=au.mean(1)
    n=int(len(au)*16000/sr); au=np.interp(np.linspace(0,len(au)-1,n),np.arange(len(au)),au).astype("float32")
    h=' '.join(s.text for s in m.transcribe(au,language='es')[0])
    r=difflib.SequenceMatcher(None,norm(t),norm(h)).ratio()
    print(f'{i+1}\t{r:.2f}\t{h.strip()}' , flush=True)
