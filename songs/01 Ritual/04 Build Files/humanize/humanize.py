import sys, numpy as np, soundfile as sf, pyworld as pw
from scipy.ndimage import gaussian_filter1d
inp,out=sys.argv[1],sys.argv[2]
smooth_ms=float(sys.argv[3]) if len(sys.argv)>3 else 25
vib_c=float(sys.argv[4]) if len(sys.argv)>4 else 16
x,sr=sf.read(inp); mono=x.mean(1) if x.ndim>1 else x
mono=mono.astype(np.float64); fp=5.0
f0,t=pw.dio(mono,sr,frame_period=fp,f0_floor=70,f0_ceil=900); f0=pw.stonemask(mono,f0,t,sr)
sp=pw.cheaptrick(mono,f0,t,sr); ap=pw.d4c(mono,f0,t,sr)
v=f0>0; cents=np.zeros_like(f0); cents[v]=1200*np.log2(f0[v]/440)
rng=np.random.default_rng(7); new=cents.copy()
# segments
idx=np.where(np.diff(np.concatenate([[0],v.astype(int),[0]])))[0].reshape(-1,2)
for a,b in idx:
    seg=cents[a:b]; n=b-a
    if n<4: continue
    s=gaussian_filter1d(seg,sigma=smooth_ms/fp,mode='nearest')     # turn snaps into glides
    tt=np.arange(n)*fp/1000
    drift=gaussian_filter1d(rng.standard_normal(n),sigma=80)*np.sqrt(80)*6  # slow ±~6c wander
    vib=np.zeros(n)
    if n*fp>400:
        env=np.clip((tt-0.25)/0.35,0,1)
        vib=vib_c*env*np.sin(2*np.pi*(5.0+0.4*np.sin(2*np.pi*0.3*tt))*tt+rng.uniform(0,6.28))
    # only add vibrato where note is steady (low local slope)
    slope=np.abs(np.gradient(s))
    steady=gaussian_filter1d((slope<2).astype(float),3)
    new[a:b]=s+drift+vib*steady
f0n=f0.copy(); f0n[v]=440*2**(new[v]/1200)
y=pw.synthesize(f0n,sp,ap,sr,frame_period=fp)[:len(mono)]
y=y/np.max(np.abs(y))*np.max(np.abs(mono))
if x.ndim>1:  # keep original stereo side info
    side=(x[:,0]-x[:,1])/2; L=y+side[:len(y)]; R=y-side[:len(y)]; y=np.stack([L,R],1)
sf.write(out,y,sr)
print('voiced %.1f%% frames, segments %d'%(100*v.mean(),len(idx)))
