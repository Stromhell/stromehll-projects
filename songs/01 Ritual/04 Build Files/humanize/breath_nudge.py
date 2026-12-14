import sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
inp,out=sys.argv[1],sys.argv[2]; bdb=float(sys.argv[3]) if len(sys.argv)>3 else -24
x,sr=sf.read(inp); st=x.ndim>1; m=x.mean(1) if st else x
hop=int(0.01*sr); n=len(m)//hop
rms=np.array([np.sqrt(np.mean(m[i*hop:(i+1)*hop]**2)+1e-12) for i in range(n)])
db=20*np.log10(rms); thr=np.percentile(db,40)
act=db>thr
# phrase starts: active after >=35 frames (350ms) silence
starts=[]; sil=0
for i,a in enumerate(act):
    if not a: sil+=1
    else:
        if sil>=35 and i>30: starts.append(i)
        sil=0
rng=np.random.default_rng(3); y=x.copy()
peak=np.max(np.abs(m)); bamp=peak*10**(bdb/20)
sos=butter(2,[400,3500],'bandpass',fs=sr,output='sos')
# timing nudges: shift each phrase (start..next start) by -12..+18 ms
bounds=[s*hop for s in starts]+[len(m)]
y2=np.zeros_like(x)
y2[:bounds[0]]=x[:bounds[0]] if bounds else x
for k in range(len(starts)):
    a,b=bounds[k],bounds[k+1]; d=int(rng.uniform(-0.012,0.018)*sr)
    src=x[a:b]; na=max(0,a+d); nb=min(len(x),na+len(src)); y2[na:nb]+=src[:nb-na]
    # breath ~0.28 s ending 60 ms before the phrase
    L=int(rng.uniform(0.22,0.34)*sr); e=max(0,na-int(0.06*sr)); s0=max(0,e-L)
    if e-s0>100:
        nz=sosfilt(sos,rng.standard_normal(e-s0)); env=np.sin(np.linspace(0,np.pi,e-s0))**1.5
        b_=nz/np.max(np.abs(nz))*env*bamp*rng.uniform(0.7,1.1)
        y2[s0:e]+= (b_[:,None] if st else b_)
sf.write(out,y2,sr); print('phrases',len(starts))
