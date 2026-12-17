# LT retake helper: python3 retake/retake.py (run from production/voice). Edit J. Keeps _orig copies.
import subprocess, sys, numpy as np, shutil, glob, os
from scipy.io import wavfile; from scipy.signal import resample_poly; from faster_whisper import WhisperModel
PY='/root/.cache/pushpam-voice/venv/bin/python'; SPEAK=glob.glob('/root/.claude/skills/synced/*/pushpam-voice/scripts/speak.py')[0]
J=[('act0/vo-05.wav',"And it always came with the same three words... Trust me, bro.",['trust me','bro'])]
m=WhisperModel('base.en',compute_type='int8')
for f,t,need in J:
  for k in range(3):
    out=f'{os.getcwd()}/retake/{f.replace("/","_")}_{k}.wav'
    subprocess.run([PY,SPEAK,'--text',t,'--energy','0.45','--pace','0.42','--pause','0.4','--out',out],capture_output=True,cwd='/tmp')
    sr,x=wavfile.read(out); x=x.astype(np.float32); x=x/(32768 if np.abs(x).max()>2 else 1)
    if x.ndim>1: x=x.mean(1)
    x=resample_poly(x,16000,sr).astype(np.float32); s,_=m.transcribe(x,language='en'); tr=' '.join(y.text for y in s)
    ok=all(n in tr.lower() for n in need); print(f,k,ok,tr,flush=True)
    if ok or k==2:
      if not os.path.exists(f'retake/{f.replace("/","_")}_orig.wav'): shutil.copy(f,f'retake/{f.replace("/","_")}_orig.wav')
      # pad 200 ms tail so the last word isn't cut
      sr2,y=wavfile.read(out); pad=np.zeros((int(sr2*.2),)+y.shape[1:],y.dtype); wavfile.write(f,sr2,np.concatenate([y,pad])); break
