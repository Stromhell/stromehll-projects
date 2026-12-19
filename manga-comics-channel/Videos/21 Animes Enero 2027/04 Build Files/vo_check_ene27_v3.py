import hashlib,sys
from faster_whisper import WhisperModel
S=sys.argv[1]; D=sys.argv[2]; only=set(map(int,sys.argv[3].split(','))) if len(sys.argv)>3 else None
lines=[l.split('|',2)[2].strip() for l in open(S) if l.startswith('- ')]
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4)
for i,t in enumerate(lines):
    if only and i+1 not in only: continue
    import os
    if not os.path.exists(D+'/l_'+hashlib.md5(t.encode()).hexdigest()[:10]+'.wav'): continue
    f=D+'/l_'+hashlib.md5(t.encode()).hexdigest()[:10]+'.wav'
    import soundfile as sf, numpy as np, scipy.signal as ss
    a,sr=sf.read(f,dtype='float32'); a=ss.resample_poly(a,16000,sr).astype('float32')
    segs,_=m.transcribe(a,language='es',initial_prompt='Yaiba, Gosho Aoyama, Spice and Wolf, Holo, Lawrence, Akane-banashi, rakugo, Historie, Éumenes, Sekiro, FromSoftware, Shangri-La Frontier, Sunraku, Mashle, Sakamoto Days, Jujutsu Kaisen, One Punch Man, Saitama, Garou, Netflix, Crunchyroll, Wit Studio, The Guy She Was Interested In Wasnt a Guy at All, CloverWorks, Bocchi the Rock, Nirvana, Breed, Jump Festa')
    print(i+1,'|',t,'\n   >>',' '.join(s.text.strip() for s in segs),flush=True)
