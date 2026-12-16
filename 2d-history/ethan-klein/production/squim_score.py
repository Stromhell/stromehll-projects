import sys,torch,torchaudio,subprocess,numpy as np
from torchaudio.pipelines import SQUIM_OBJECTIVE as O
m=O.get_model().eval()
def load(f,ss=0,t=None):
    a=['ffmpeg','-v','error','-ss',str(ss),'-i',f]+(['-t',str(t)] if t else [])+['-ac','1','-ar','16000','-f','f32le','-']
    return torch.from_numpy(np.frombuffer(subprocess.run(a,capture_output=True).stdout,np.float32).copy())
for f in sys.argv[1:]:
    x=load(f); seg=16000*10; R=[]
    for i in (range(0,len(x)-seg//2,seg) if len(x)>seg else [0]):
        c=x[i:i+seg][None]
        with torch.no_grad(): s,p,sd=m(c)
        R.append((s.item(),p.item(),sd.item()))
    R=np.array(R); print(f"{f}: STOI {R[:,0].mean():.3f} PESQ {R[:,1].mean():.2f} SI-SDR {R[:,2].mean():.1f}dB (worst seg SI-SDR {R[:,2].min():.1f})")
