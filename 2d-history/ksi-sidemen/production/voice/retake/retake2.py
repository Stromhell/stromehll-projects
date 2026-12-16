# KS retake v2: python3 retake/retake2.py act2/vo-02 act3/vo-02 ... (run from production/voice)
# Regenerates each clip (respelled text) up to 4 takes; accepts a take only if whisper hears KSI as one word,
# no repeated words/phrases, and the words match the script. Keeps _orig copies; never deletes takes.
import subprocess, sys, os, re, glob, shutil, difflib, numpy as np
from scipy.io import wavfile; from scipy.signal import resample_poly; from faster_whisper import WhisperModel
PY='/root/.cache/pushpam-voice/venv/bin/python'; SPEAK=glob.glob('/root/.claude/skills/synced/*/pushpam-voice/scripts/speak.py')[0]
src=open('/home/user/stromehll-projects/2d-history/shared/voice_batch.py').read(); i=src.index('def respell'); j=src.index('\n',src.index('return',i))
g={}; exec(compile(src[:i].split('\nfor ')[0]+src[i:j+1],'vb','exec'),g); respell=g['respell']
m=WhisperModel('small.en',compute_type='int8'); norm=lambda w: re.sub(r"[^a-z0-9']","",w.lower())
def check(path,script):
    sr,x=wavfile.read(path); x=x.astype(np.float32); x/=(32768 if np.abs(x).max()>2 else 1)
    if x.ndim>1: x=x.mean(1)
    s,_=m.transcribe(resample_poly(x,16000,sr).astype(np.float32),language='en',condition_on_previous_text=False)
    t=' '.join(norm(w) for q in s for w in q.text.split()); bad=[]
    want=len(re.findall(r'\bKSI',script)); got=len(re.findall(r"\bksi('?s)?\b",t))
    if got<want: bad.append(f'KSI heard {got}/{want}')
    tw=t.split(); sw=[norm(w) for w in script.split()]
    for k in range(1,len(tw)):
        if tw[k]==tw[k-1] and f'{tw[k]} {tw[k]}' not in ' '.join(sw): bad.append('repeat '+tw[k])
    for k in range(3,len(tw)):
        if tw[k-3:k-1]==tw[k-1:k+1]: bad.append('repeat '+' '.join(tw[k-1:k+1]))
    r=difflib.SequenceMatcher(None,sw,[w for w in re.sub(r'\bks i\b','ksi',' '.join(tw)).split()]).ratio()
    if r<0.85: bad.append(f'match {r:.2f}')
    return bad,t,r
for job in sys.argv[1:]:
    a,v=job.split('/'); k=int(v.split('-')[1])-1; f=f'{a}/{v}.wav'
    script=[p.strip() for p in open(f'{a}.txt').read().split('\n\n') if p.strip()][k]; say=respell(script)
    best=None
    for n in range(4):
        out=f'{os.getcwd()}/retake/{a}_{v}_r2_{n}.wav'
        if not os.path.exists(out):
            subprocess.run([PY,SPEAK,'--text',say,'--energy','0.45','--pace','0.42','--pause','0.4','--out',out],capture_output=True,cwd='/tmp')
        bad,t,r=check(out,script); print(job,n,'OK' if not bad else bad,'|',t,flush=True)
        if best is None or (len(bad),-r)<(len(best[1]),-best[2]): best=(out,bad,r)
        if not bad: break
    if not os.path.exists(f'retake/{a}_{v}.wav_orig.wav'): shutil.copy(f,f'retake/{a}_{v}.wav_orig.wav')
    sr,y=wavfile.read(best[0]); pad=np.zeros((int(sr*.2),)+y.shape[1:],y.dtype); wavfile.write(f,sr,np.concatenate([y,pad]))
    print('PICKED',job,best[0].split('/')[-1],best[1] or 'clean',flush=True)
print('RETAKE2_DONE',flush=True)
