# GZ remix v3 (8 Dec 16:30 UTC, Pushpam 'still noise in the vo'): VO = acts/actN/vo_vc.wav (lines voice-converted to a denoised copy of the clone reference, asm_vc.py),
# then only highpass 80 + RNNoise mix .5 (SQUIM best: act1 PESQ 2.18 -> 3.16); no room tone, no heavy EQ/compression. Writes actN_v3.mp4.
# Based on remix v2 (8 Dec, Pushpam "VO very noisy" + audio check 9/10):
# - VO clean chain (de-click, de-ess, tame 6-8 kHz, light warmth, gentle compression) -> acts/actN/vo_clean.wav (vo.wav kept)
# - real composed music bed per act (Kevin MacLeod, incompetech, CC BY 4.0) instead of mkmusic synth drone
# - no per-sentence 'pop' cues; ticks softer. Video copied from actN_dry.mp4, writes actN_v2.mp4 (old act mp4 kept).
import json, subprocess, os, sys
V='/home/user/repo/2d-history/gaza-changed/production/acts'; SH='/home/user/repo/2d-history/shared'; TMP='/tmp/gzv4'; MUS='/tmp/mus'
os.makedirs(TMP, exist_ok=True)
TRACK={0:('Lightless_Dawn',0),1:('Long_Note_Three',0),2:('Heartbreaking',0),3:('Ghost_Story',0),4:('Lightless_Dawn',150),5:('Sad_Trio',0),6:('Long_Note_Three',70)}
VOCHAIN=os.environ.get('VOCHAIN','highpass=f=80,arnndn=m=/home/user/repo/2d-history/gaza-changed/production/voice_vc/sh.rnnn:mix=0.5,equalizer=f=400:t=q:w=1.4:g=-2.5,equalizer=f=650:t=q:w=1.4:g=-1.5,deesser=i=0.5:f=0.5,equalizer=f=7200:t=q:w=1.5:g=-2')
MDB=os.environ.get('MDB','-21'); 
acts=[int(a) for a in sys.argv[1].split(',')] if len(sys.argv)>1 else range(7)
for a in acts:
    D=f'{V}/act{a}'
    C=json.load(open(f'{D}/cues.json'))
    C['beds']=[b for b in C.get('beds',[]) if b['name'] not in ('hum_loop','drone')]; C['cues']=[c for c in C['cues'] if c['name'] not in ('hum_loop','drone')]  # listener heard hum
    for c in C['cues']:
        if c['name'] in ('camera_shutter','pop','stamp','thud','hit','door_slam','alarm'): c['gain']=round(c['gain']*.55,3)
        if c['name'] in ('drone','scrape','heartbeat','tension','swell','alarm','siren','paper','paper_tear','riser','engine','truck','crowd_cheer','phone_ring'): c['gain']=round(c['gain']*.6,3)  # listener: rumble/harsh SFX over VO
    C['cues']=[c for i,c in enumerate(C['cues']) if c['name']!='tick' or i%2==0]  # fewer ticks
    for c in C['cues']: c['gain']=min(c['gain'],.22)  # no single effect jumps out over the voice (listener: impact spikes)
    T=json.load(open(f'{D}/timing.json')); cues=C['cues']; ts=[c['t'] for c in cues]
    def add(t,n,g,gap):
        if t>0 and not any(abs(t-x)<gap for x in ts): cues.append({'t':round(t,3),'name':n,'gain':g}); ts.append(t)
    add(0.02,'hit',.3,.01); cues.append({'t':0.0,'name':'riser','gain':.2})
    for i,s in enumerate(T['shots']):
        if i: add(max(.05,s['start']-.3),'whoosh',.45,.45)
    W=T['words']
    for k in range(1,len(W)):
        if any(ch.isdigit() for ch in W[k]['w']) or W[k]['w'].strip('.,').lower() in ('billion','trillion','million','dollars','percent'): add(W[k]['s'],'tick',.2,1.2)
    json.dump(C,open(f'{D}/cues_v2.json','w'),indent=1)
    subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i',f'{D}/vo_vc.wav','-af',VOCHAIN,'-ar','48000','-ac','1',f'{D}/vo_v3.wav'],check=True)
    name,off=TRACK[a]; dur=C['dur']+1
    subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-ss',str(off),'-t',str(dur),'-i',f'{MUS}/{name}.mp3','-af',f'highpass=f=120,equalizer=f=260:t=q:w=1.2:g=-4.5,equalizer=f=450:t=q:w=1.2:g=-2,acompressor=threshold=-26dB:ratio=4:attack=200:release=1000,equalizer=f=2000:t=q:w=1.2:g=-2.5,loudnorm=I=-16:TP=-1.5,afade=t=in:d=3.5,afade=t=out:st={max(0,dur-3)}:d=3','-ar','48000','-ac','1',f'{TMP}/m{a}.wav'],check=True)
    subprocess.run(['python3',f'{SH}/mix.py',f'{D}/vo_v3.wav',f'{D}/cues_v2.json',f'{D}/mix_v3.wav','--sfx-db','-22','--bed-db','-29','--music',f'{TMP}/m{a}.wav','--music-db',MDB,'--duck-db','-14'],check=True,capture_output=True)
    subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i',f'{D}/act{a}_dry.mp4','-i',f'{D}/mix_v3.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',f'{D}/act{a}_v3.mp4'],check=True)
    print('act',a,name,'cues',len(cues),flush=True)
print('REMIXV3DONE')
