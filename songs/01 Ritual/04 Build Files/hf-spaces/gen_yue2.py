import shutil,sys,os
from gradio_client import Client
tag=sys.argv[1]; seed=int(sys.argv[2])
lyr=open("ace_lyrics.txt").read()
style="Slow sensual contemporary R&B ballad, trap-soul, intimate breathy natural male lead vocal, smooth warm tone, soft verses building to lush choruses with stacked harmonies, sparse falsetto ad-libs, warm Rhodes piano, deep sub bass, soft trap hi-hats, finger snaps, reverb and delay tails, polished radio mix"
c=Client('mrfakename/yue2-3b',verbose=False,token=os.environ['HF_TOKEN'])
r=c.predict(style=style,lyrics=lyr,planning_mode=os.environ.get('PM','full'),render_quality=int(os.environ.get('RQ','16')),seed=seed,api_name='/generate_song')
print(repr(r)[:800])
fs=r if isinstance(r,(list,tuple)) else [r]
for i,f in enumerate(fs):
    if isinstance(f,str) and os.path.exists(f): shutil.copy(f,f"yue_{tag}_{i}{os.path.splitext(f)[1]}"); print("saved",i,f)
