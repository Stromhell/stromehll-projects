import numpy as np, wave, json, sys
SR=48000
T=json.load(open('timeline.json')); D=T['DUR']
mix=np.zeros(int(SR*(D+1)))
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
add(impact(),0.2,1.0)
add(thunk(),T['h_lb'],.6)
add(whoosh(),T['S2']-0.25); add(impact(0.7),T['S2'],.6)
add(whoosh(.4),T['S2']+T['S2c1']-.2); add(impact(0.6),T['S2']+T['S2c1'],.5)
add(whoosh(.4),T['S2']+T['S2c2']-.2); add(impact(1.2),T['S2']+T['S2c2']+.3,1.0)
add(whoosh(),T['P3']-.25); add(thunk(),T['P3']+T['b80'],.7)
add(whoosh(),T['P4']-.25)
for k in np.arange(T['P4']+1.2,T['P5']-0.5,0.11): add(tick(),k,.35)
add(chalk(),T['P4']+T['m_two']); add(chalk(.6),T['P4']+T['m_bottle'])
add(whoosh(),T['P5']-.25); add(thunk(),T['P5']+.15,.7); add(chalk(.8),T['P5']+T['s_piano'])
add(whoosh(),T['BONE']-.25); add(drone(T['BD']),T['BONE']); add(grow(),T['BONE']+T['Bgrow']); add(thunk(),T['BONE']+.4,.5)
add(whoosh(),T['P6']-.25); add(thunk(),T['P6']+.2,.7)
add(whoosh(.4),T['WALK']-.2)
add(riser(),T['LIFT']-1.9,.8); add(impact(1.6,110,30),T['LIFT'],1.3)
add(whoosh(),T['END']-.25); add(impact(1.0),T['END'],.8)
mix=np.tanh(mix*0.8)
w=wave.open('sfx.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32000).astype(np.int16).tobytes());w.close()
print('sfx ok',len(mix)/SR)
