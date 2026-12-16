# Soften hard word stops in a VO wav (voice_qa 'clipped word'): at each time, replace the dead drop with a 70 ms natural decay.
import sys, numpy as np
from scipy.io import wavfile
src, dst = sys.argv[1], sys.argv[2]; times=[float(x) for x in sys.argv[3].split(',')]
sr, x0 = wavfile.read(src); x = x0.astype(np.float64)
h=int(sr*.005)
def lv(i): s=x[i:i+h]; return 20*np.log10(np.sqrt((s**2).mean())+1e-9)
for t in times:
    a=int((t-.12)*sr); b=int((t+.12)*sr); fr=list(range(a,b,h)); L=[lv(i) for i in fr]; m=max(L)
    k=max(j for j in range(len(L)) if L[j]>m-12); p=fr[k]+h
    g=int(sr*.025); n=int(sr*.07)
    grain=x[p-g:p]; tail=np.concatenate([grain[::-1],grain,grain[::-1]])[:n]
    env=np.exp(-np.linspace(0,6,n))
    x[p:p+n]=tail*env + x[p:p+n]*(1-env)
    print('patched',t,'at',round(p/sr,3))
wavfile.write(dst, sr, np.clip(x,-32768,32767).astype(np.int16))
