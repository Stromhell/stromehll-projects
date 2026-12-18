import hashlib,sys
from faster_whisper import WhisperModel
S=sys.argv[1]; D=sys.argv[2]; only=set(map(int,sys.argv[3].split(','))) if len(sys.argv)>3 else None
lines=[l.split('|',2)[2].strip() for l in open(S) if '|' in l and not l.startswith('#')]
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4)
for i,t in enumerate(lines):
    if only and i+1 not in only: continue
    f=D+'/l_'+hashlib.md5(t.encode()).hexdigest()[:10]+'.wav'
    import soundfile as sf, numpy as np, scipy.signal as ss
    a,sr=sf.read(f,dtype='float32'); a=ss.resample_poly(a,16000,sr).astype('float32')
    segs,_=m.transcribe(a,language='es',initial_prompt='Dragon Ball, Goku, Toriyama, Toyotaro, Shueisha, Jump Festa, Metaphor ReFantazio, Saiyaman, Goten, Trunks, Akio Iyoku, Capsule Corporation Tokyo, Bird Studio, Beerus, Freezer, Moro, Genkidamatsuri, Fuji TV, V Jump, Bulma')
    print(i+1,'|',t,'\n   >>',' '.join(s.text.strip() for s in segs),flush=True)
