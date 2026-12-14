import shutil,sys,os
from gradio_client import Client
tag=sys.argv[1]; seed=sys.argv[2]
lyr=open("ace_lyrics.txt").read()
tags="r&b, slow jam, trap soul, sensual, intimate, male vocal, breathy, smooth, rhodes, sub bass, trap hi-hats, finger snaps, lush pads, harmonies, 68 bpm, D minor, polished mix"
c=Client('ACE-Music/ACE-Step',verbose=False,token=os.environ['HF_TOKEN'])
r=c.predict(audio_duration=240,prompt=tags,lyrics=lyr,manual_seeds=seed,api_name='/__call__')
print(repr(r)[:600])
fs=r if isinstance(r,(list,tuple)) else [r]
for i,f in enumerate(fs):
    if isinstance(f,str) and os.path.exists(f): shutil.copy(f,f"acev1_{tag}_{i}{os.path.splitext(f)[1]}"); print("saved",i)
