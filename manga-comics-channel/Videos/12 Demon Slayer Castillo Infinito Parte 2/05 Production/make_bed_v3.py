# Music bed for DSIC2: one track per section, 2 s crossfades, music muted on the 'silence' line.
import subprocess,sys,json
M='/tmp/ds/music/'
ver=sys.argv[1]; out=sys.argv[2]
# v3: silence window = shots flagged 'silence' (build v4). v2: section times from the chapters file, silence = the 'PROBABILIDAD 50%' (flute) shot
sh=json.load(open(f'../04 Build Files/shots_dsic2_es_{ver}.json'))['shots']
ch={}
for l in open(f'../01 Script/DSIC2_chapters_ES_{ver}.txt'):
    t,n=l.strip().split(' ',1); m_,s_=t.split(':'); ch[n]=int(m_)*60+int(s_)
c=lambda k:[v for n,v in ch.items() if n.startswith(k)][0]-0.5
SEG=[('Ishikari Lore',0,c('Número 7')),('Unholy Knight',c('Número 7'),c('Número 2')),('Five Armies',c('Número 2'),c('Número 1')),('Sad Trio',c('Número 1'),c('Dónde')),('Darkest Child',c('Dónde'),None)]
t0=0
for x in sh:
    if x.get('silence') and 'SIL' not in dir(): SIL=(t0,t0+x['dur'])
    if x.get('silence'): SIL=(SIL[0],t0+x['dur'])
    t0+=x['dur']
print(SEG,SIL)
total=sum(s['dur'] for s in sh)
ins=[];f=[]
for i,(n,a,b) in enumerate(SEG):
    b=b or total; d=b-a+(2 if i<len(SEG)-1 else 0)
    ins+=['-stream_loop','-1','-i',M+n+'.mp3']
    f.append(f'[{i}:a]atrim=0:{d:.2f},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo[s{i}]')
cur='s0'
for i in range(1,len(SEG)):
    f.append(f'[{cur}][s{i}]acrossfade=d=2[x{i}]'); cur=f'x{i}'
a,b=SIL
f.append(f"[{cur}]volume='if(between(t,{a},{b}),0.0,if(between(t,{a-0.8},{a}),({a}-t)/0.8,if(between(t,{b},{b+1.5}),(t-{b})/1.5,1)))':eval=frame,afade=t=out:st={total-3:.2f}:d=3[o]")
subprocess.run(['ffmpeg','-y','-v','error',*ins,'-filter_complex',';'.join(f),'-map','[o]','-t',f'{total:.2f}',out],check=True)
print('bed',out,round(total,1))
