import sys, numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
m=WhisperModel('small.en',compute_type='int8')
for f in sys.argv[1:]:
    sr,a=wavfile.read(f); a=a.astype(np.float32)
    if a.ndim>1: a=a.mean(1)
    if np.abs(a).max()>2: a/=32768
    a=resample_poly(a,16000,sr).astype(np.float32)
    s,_=m.transcribe(a,initial_prompt='Umm, uh. Thirteen, thirty, one and a half, three hundred and forty-three, eleven thousand.')
    print(f.split('/')[-1],'%.1fs'%(len(a)/16000),'|',' '.join(x.text for x in s),flush=True)
