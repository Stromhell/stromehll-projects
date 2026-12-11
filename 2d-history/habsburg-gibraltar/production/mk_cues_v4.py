# cues_v3.json from the render's cues.json + timing.json (cue recipe from remix_v3.py, no audio work). Usage: python3 mk_cues_v4.py N[,N]
import json, sys
V='/home/user/stromehll-projects/2d-history/habsburg-gibraltar/production/acts'
for a in [int(x) for x in sys.argv[1].split(',')]:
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
    print('cues_v3 act',a,len(cues))
