# EK remix v2 (8 Dec audio check: music -25 dB + duck -12 dB under VO, VO denoise light nr=6).
# EK remix (from PR remix2). VO LOUDER vs SFX/music (Pushpam 21 Nov): sfx -8, beds -22, music -20 dB under VO.
import json, subprocess, os, shutil, sys
os.makedirs('/tmp/ekfix', exist_ok=True)
V='/home/user/stromehll-projects/2d-history/ethan-klein/production/acts'; SH='/home/user/stromehll-projects/2d-history/shared'
MOOD='tense,drive,drive,tense,drive,sad,sad'.split(',')
acts=[int(a) for a in sys.argv[1].split(',')] if len(sys.argv)>1 else range(7)
for a in acts:
    D=f'{V}/act{a}'
    if not os.path.exists(f'{D}/act{a}_dry.mp4'): os.rename(f'{D}/act{a}.mp4', f'{D}/act{a}_dry.mp4')
    C=json.load(open(f'{D}/cues.json')); T=json.load(open(f'{D}/timing.json')); cues=C['cues']; ts=[c['t'] for c in cues]
    def add(t,n,g,gap):
        if t>0 and not any(abs(t-x)<gap for x in ts): cues.append({'t':round(t,3),'name':n,'gain':g}); ts.append(t)
    add(0.02,'hit',.55,.01); cues.append({'t':0.0,'name':'riser','gain':.22})
    for i,s in enumerate(T['shots']):
        if i: add(max(.05,s['start']-.3),'whoosh',.55,.45)
    W=T['words']
    for k in range(1,len(W)):
        if W[k-1]['w'].rstrip('"\'').endswith(('.','?','!',':')): add(W[k]['s']-.04,'pop',.32,.6)
        if any(ch.isdigit() for ch in W[k]['w']) or W[k]['w'].strip('.,').lower() in ('billion','trillion','million','dollars','percent'): add(W[k]['s'],'tick',.35,.5)
    json.dump(C,open(f'{D}/cues_plus.json','w'),indent=1)
    json.dump([{'dur':C['dur']+1,'mood':MOOD[a],'key':0}],open(f'/tmp/ekfix/m{a}.json','w'))
    subprocess.run(['python3',f'{SH}/mkmusic.py',f'/tmp/ekfix/m{a}.wav',f'/tmp/ekfix/m{a}.json'],check=True,capture_output=True)
    subprocess.run(['python3',f'{SH}/mix.py',f'{D}/vo.wav',f'{D}/cues_plus.json',f'{D}/mix_plus.wav','--sfx-db','-8','--bed-db','-22','--music',f'/tmp/ekfix/m{a}.wav','--music-db','-25','--duck-db','-12'],check=True,capture_output=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{D}/act{a}_dry.mp4','-i',f'{D}/mix_plus.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',f'{D}/act{a}.mp4'],check=True)
    print('act',a,'cues',len(cues),flush=True)
print('REMIX2DONE')
