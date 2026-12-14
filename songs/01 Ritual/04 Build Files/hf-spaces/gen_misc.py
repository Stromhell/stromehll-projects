import shutil,sys,os,re
from gradio_client import Client
which=sys.argv[1]; seed=int(sys.argv[2])
lyr=open("ace_lyrics.txt").read()
T=os.environ['HF_TOKEN']
cap="slow sensual contemporary R&B ballad, trap-soul, intimate breathy natural male lead vocal, smooth warm tone, soft verses building to lush choruses with stacked harmonies, sparse falsetto ad-libs, warm Rhodes piano, deep sub bass, soft trap hi-hats, finger snaps, reverb and delay tails, polished radio mix, 68 bpm"
if which=='dr2':
    l=re.sub(r'\[(pre-chorus|hook|ad-libs?)[^\]]*\]','[chorus]',lyr)
    l=re.sub(r'\[(verse|chorus|bridge|intro|outro)[^\]]*\]',lambda m:'['+m.group(1)+']',l)
    l="[start]\n"+l.strip()+"\n[end]"
    c=Client('ASLP-lab/DiffRhythm2',verbose=False,token=T)
    r=c.predict(lrc=l,audio_prompt=None,text_prompt="R&B, Slow Jam, Sensual, Male Vocal, Rhodes, Sub Bass, Trap Hi-hats, Lush Harmonies",seed=seed,randomize_seed=False,steps=32,cfg_strength=1.5,file_type='mp3',odeint_method='euler',api_name='/infer_music')
else:
    c=Client('victor/ace-step-jam',verbose=False,token=T)
    r=c.predict(cap,lyr,240.0,int(os.environ.get('STEPS','8')),7.0,seed,'',0.8,api_name='/generate')
print(repr(r)[:500])
fs=r if isinstance(r,(list,tuple)) else [r]
for i,f in enumerate(fs):
    if isinstance(f,dict): f=f.get('path') or f.get('value')
    if isinstance(f,str) and f.startswith('data:audio/'):
        import base64; ext=f[11:f.index(';')]; open(f"{which}_s{seed}_{i}.{ext}",'wb').write(base64.b64decode(f.split(',',1)[1])); print('saved b64',i); continue
    if isinstance(f,str) and os.path.exists(f): shutil.copy(f,f"{which}_s{seed}_{i}{os.path.splitext(f)[1]}"); print("saved",i)
