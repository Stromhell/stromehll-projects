import numpy as np
SR=48000
rng=np.random.default_rng(7)
def lp(x,a):
    y=np.zeros_like(x);acc=0
    for i,v in enumerate(x): acc+=a*(v-acc); y[i]=acc
    return y
def add(sig,t,g=1.0):
    i=int(t*SR); n=min(len(sig),len(mix)-i)
    if n>0: mix[i:i+n]+=sig[:n]*g
def impact(d=1.1,f0=95,f1=34):
    t=np.arange(int(SR*d))/SR; f=f1+(f0-f1)*np.exp(-t*7); ph=2*np.pi*np.cumsum(f)/SR
    s=np.sin(ph)*np.exp(-t*3.2); n=lp(rng.standard_normal(len(t)),0.08)*np.exp(-t*18)*2.2
    return np.tanh((s+n)*1.6)*0.9
def whoosh(d=0.5):
    t=np.arange(int(SR*d))/SR; n=rng.standard_normal(len(t)); a=0.02+0.25*np.sin(np.pi*t/d)**2
    y=np.zeros_like(n);acc=0
    for i in range(len(n)): acc+=a[i]*(n[i]-acc); y[i]=acc
    return (y-lp(y,0.01))*np.sin(np.pi*t/d)**2*1.6
def tick():
    t=np.arange(int(SR*0.03))/SR; return np.sin(2*np.pi*1900*t)*np.exp(-t*160)*0.5
def chalk(d=0.45):
    t=np.arange(int(SR*d))/SR; n=rng.standard_normal(len(t)); h=n-lp(n,0.35)
    env=(0.5+0.5*np.sign(np.sin(2*np.pi*22*t)))*np.sin(np.pi*t/d); return h*env*0.25
def thunk(): return impact(0.35,160,70)*0.7
def riser(d=1.9):
    t=np.arange(int(SR*d))/SR; f=60+260*(t/d)**2; s=np.sin(2*np.pi*np.cumsum(f)/SR)*0.35
    n=whoosh(d)*0.0; return (s+lp(rng.standard_normal(len(t)),0.2)*0.25)*(t/d)**2
def drone(d,f=55):
    t=np.arange(int(SR*d))/SR; e=np.minimum(1,np.minimum(t/0.5,(d-t)/0.5)); return (np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*f*1.5*t))*e*0.16
def grow(d=2.2):
    t=np.arange(int(SR*d))/SR; f=220+220*(t/d); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/d)*0.12
