import shutil,sys,os
from gradio_client import Client
tag=sys.argv[1]; seed=int(sys.argv[2]) if len(sys.argv)>2 else -1
lyr=open("ace_lyrics.txt").read()
cap="slow sensual contemporary R&B ballad, trap-soul, intimate breathy natural male lead vocal, smooth warm tone, soft verses that build into full lush choruses, stacked harmonies and doubles on chorus, sparse falsetto ad-libs, warm Rhodes piano, deep sub bass, soft trap hi-hats, finger snaps, lush pads, reverb and delay tails, polished professional radio mix, clear diction, late-night candlelit mood"
c=Client(os.environ.get('ACE_SPACE','ACE-Music/Ace-Step-v1.5'),verbose=False,token=os.environ['HF_TOKEN'])
r=c.predict(selected_model=os.environ.get('ACE_MODEL','acestep-v15-turbo'),generation_mode='custom',simple_query_input='',param_17=None,param_18='',param_14=None,param_47='vocals',
  param_4=cap,param_5=lyr,param_6=68,param_7='D minor',param_8='4',param_9='en',param_15=240,param_16=2,param_30='mp3',
  param_12=(seed<0),param_13=seed,param_32=True,api_name='/generation_wrapper')
print(repr(r)[:1500])
for i,f in enumerate(r[:2]):
    if f: shutil.copy(f,f"ace_{tag}_{i+1}.mp3"); print("saved",tag,i+1)
