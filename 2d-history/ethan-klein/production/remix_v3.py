# EK remix v3 (8 Dec, Pushpam: audio check must reach 9/10). Chain from the Gaza thread (remix_v2 there):
# - VO: no denoise; EQ/de-click/de-ess/compress chain on vo.raw.wav + faint brown room tone -> acts/actN/vo_clean.wav
# - real composed music per act (Kevin MacLeod, incompetech.com, CC BY 4.0; credited in the description)
# - no per-sentence pops, fewer ticks, softer hits. Old act mp4 kept as actN_mixvK.mp4 before writing actN.mp4.
import json, subprocess, os, sys, shutil
V='/home/user/stromehll-projects/2d-history/ethan-klein/production/acts'; SH='/home/user/stromehll-projects/2d-history/shared'; TMP='/tmp/ekv3'; MUS='/tmp/mus'
os.makedirs(TMP, exist_ok=True)
TRACK={0:('Lightless_Dawn',0),1:('Investigations',0),2:('Darkling',0),3:('Ghost_Story',0),4:('Investigations',40),5:('Sad_Trio',0),6:('Long_Note_Three',0)}
VOCHAIN=os.environ.get('VOCHAIN','highpass=f=95,highpass=f=95,equalizer=f=220:t=q:w=1.6:g=-2,adeclick=w=55:o=75,deesser=i=0.8:m=0.6:f=0.45,equalizer=f=6400:t=q:w=1.4:g=-3.5,equalizer=f=300:t=q:w=1.6:g=-2.5,equalizer=f=450:t=q:w=1.8:g=-2,equalizer=f=700:t=q:w=1.5:g=-1.5,equalizer=f=4500:t=q:w=1.5:g=1,lowpass=f=13500,acompressor=threshold=-22dB:ratio=3:attack=10:release=200:makeup=2')
MDB=os.environ.get('MDB','-20'); ROOM=os.environ.get('ROOM','0.0025')
acts=[int(a) for a in sys.argv[1].split(',')] if len(sys.argv)>1 else range(7)
for a in acts:
    D=f'{V}/act{a}'
    C=json.load(open(f'{D}/cues.json'))
    C['beds']=[b for b in C.get('beds',[]) if b['name']!='hum_loop']
    for c in C['cues']:
        if c['name'] in ('camera_shutter','pop','stamp','thud','hit','door_slam','alarm'): c['gain']=round(c['gain']*.55,3)
    C['cues']=[c for i,c in enumerate(C['cues']) if c['name']!='tick' or i%2==0]
    T=json.load(open(f'{D}/timing.json')); cues=C['cues']; ts=[c['t'] for c in cues]
    def add(t,n,g,gap):
        if t>0 and not any(abs(t-x)<gap for x in ts): cues.append({'t':round(t,3),'name':n,'gain':g}); ts.append(t)
    add(0.02,'hit',.45,.01); cues.append({'t':0.0,'name':'riser','gain':.22})
    for i,s in enumerate(T['shots']):
        if i: add(max(.05,s['start']-.3),'whoosh',.45,.45)
    W=T['words']
    for k in range(1,len(W)):
        if any(ch.isdigit() for ch in W[k]['w']) or W[k]['w'].strip('.,').lower() in ('billion','trillion','million','dollars','percent'): add(W[k]['s'],'tick',.2,1.2)
    json.dump(C,open(f'{D}/cues_v3.json','w'),indent=1)
    subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i',f'{D}/vo.raw.wav','-f','lavfi','-i',f'anoisesrc=c=brown:a={ROOM}:r=48000','-filter_complex',f'[0:a]{VOCHAIN},aresample=48000[v];[1:a]lowpass=f=3000,highpass=f=80[n];[v][n]amix=inputs=2:duration=first:normalize=0','-ac','1',f'{D}/vo_clean.wav'],check=True)
    name,off=TRACK[a]; dur=C['dur']+1
    subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-ss',str(off),'-t',str(dur),'-i',f'{MUS}/{name}.mp3','-af',f'highpass=f=110,equalizer=f=260:t=q:w=1.2:g=-3,equalizer=f=2000:t=q:w=1.2:g=-2.5,loudnorm=I=-16:TP=-1.5,afade=t=in:d=1.5,afade=t=out:st={max(0,dur-3)}:d=3','-ar','48000','-ac','1',f'{TMP}/m{a}.wav'],check=True)
    subprocess.run(['python3',f'{SH}/mix.py',f'{D}/vo_clean.wav',f'{D}/cues_v3.json',f'{D}/mix_v3.wav','--sfx-db','-15','--bed-db','-27','--music',f'{TMP}/m{a}.wav','--music-db',MDB,'--duck-db','-11'],check=True,capture_output=True)
    k=1
    while os.path.exists(f'{D}/act{a}_mixv{k}.mp4'): k+=1
    shutil.copy(f'{D}/act{a}.mp4', f'{D}/act{a}_mixv{k}.mp4')
    subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i',f'{D}/act{a}_dry.mp4','-i',f'{D}/mix_v3.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',f'{D}/act{a}.mp4'],check=True)
    print('act',a,name,'cues',len(cues),flush=True)
print('REMIXV3DONE')
