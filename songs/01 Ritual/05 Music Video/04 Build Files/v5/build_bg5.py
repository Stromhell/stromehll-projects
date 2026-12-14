import json,subprocess,sys,os
O=sys.argv[1];W,H=(1920,1080) if O=='L' else (1080,1920)
SC=json.loads(open('/tmp/mv/sc.json').read())  # [st,a,b]
TRT=[None,'fadewhite','zoomin','smoothleft','circleopen','hlwind','slideup','pixelize','radial','smoothright','dissolve','vertopen','hblur','diagtr','distance','fadeblack','horzclose','circlecrop','smoothup','coverleft','rectcrop','vuwind','revealdown','diagbl','fadegrays','hrslice','fade']
TRD=[0,.6,.5,.4,.5,.4,.4,.35,.5,.4,.6,.45,.4,.45,.35,.6,.3,.45,.4,.4,.5,.4,.4,.45,.5,.35,1.0]
LEAK={1,10,20,15}
SC=SC[:26]+[[SC[26][0],SC[26][1],194.5]]  # merge outro+end
C='/tmp/mk/clips/'
LOOK={
 'tealamber':"colorbalance=rs=-.06:bs=.06:rh=.1:bh=-.08,eq=contrast=1.08:saturation=1.1",
 'mono':"hue=s=.25,colorbalance=bs=.06,eq=contrast=1.12",
 'warm':"colorbalance=rs=.1:gs=.02:bs=-.1:rm=.06:bm=-.06,eq=saturation=1.05",
 'amberdark':"colorbalance=rs=.12:bs=-.14:rm=.1:bm=-.1,eq=gamma=.62:contrast=1.15:saturation=.9",
 'olive':"colorbalance=rs=.02:gs=.08:bs=-.12:gm=.06:bm=-.08,eq=saturation=1.2",
 'blue':"colorbalance=rs=-.08:bs=.14:bm=.08,eq=saturation=.95",
 'green':"colorbalance=gs=.06:gm=.04:rm=-.04,eq=contrast=1.15",
 'screenblue':"colorbalance=bs=.12:bm=.1:rh=-.05,eq=saturation=.85",
 'neonred':"colorbalance=rs=.1:rm=.06:bs=.04,eq=contrast=1.1:saturation=1.15",
 'gold':"colorchannelmixer=.393:.769:.189:0:.349:.686:.168:0:.272:.534:.131,eq=contrast=1.1",
 'lime':"colorbalance=gs=.1:gm=.1:bs=-.1:bm=-.1,eq=saturation=1.2",
 'deepblue':"colorbalance=bs=.18:bm=.12:rs=-.06,eq=contrast=1.1",
 'coldgrey':"hue=s=.35,colorbalance=bs=.08,eq=contrast=1.15",
 'nightwin':"colorbalance=bs=.2:bm=.16:rs=-.1:rm=-.08,eq=gamma=.55:contrast=1.2:saturation=.7",
 'teal':"colorbalance=gs=.05:bs=.1:rh=.05,eq=saturation=1.05",
 'redtrail':"colorbalance=rs=.08:rm=.08:bs=-.06,eq=saturation=1.2",
 'nightcurve':"curves=all='0/0 0.5/0.2 1/0.65',colorbalance=bs=.12:rs=.04,eq=saturation=.9",
 'dusk':"colorbalance=rs=-.04:bs=.08:rh=.1:bh=-.1,eq=saturation=1.1:contrast=1.05",
}
# clip, start, look, brightness, blur
P=[('c003',0,'tealamber',-.06,0),('c000',2,'mono',-.12,0),('c027',0,'warm',-.1,5),('c900',0,'warm',-.02,0),('c059',0,'mono',-.05,0),
 ('c028',0,'olive',-.08,0),('c067',2,'blue',-.04,0),('c014',0,'green',-.1,0),('c043',0,'warm',-.12,6),('c056',0,'screenblue',-.12,5),
 ('c108',0,'neonred',-.05,0),('c071',2,'gold',-.04,0),('c025',0,'lime',-.08,0),('c072',0,'deepblue',-.04,0),('c017',0,'green',-.1,0),
 ('c119',0,'coldgrey',-.08,0),('c901',0,'warm',0,0),('c075',0,'teal',-.04,0),('c026',0,'redtrail',-.08,0),('c053',0,'nightcurve',0,5),
 ('c111',0,'amberdark',-.02,0),('c022',0,'blue',-.06,0),('c069',0,'deepblue',0,0),('c012',0,'green',-.08,0),('c059',20,'mono',-.05,0),
 ('c021',0,'deepblue',-.05,0),('c109',0,'dusk',-.06,0)]
assert len(P)==len(SC)==27
F=lambda t:int(round(t*60))
A=[F(s[1]) for s in SC]+[F(194.5)]
Hh=[0]+[int(round(TRD[k]*60/2)) for k in range(1,27)]+[0]
D=f'/tmp/mv/bg5/{O}';os.makedirs(D,exist_ok=True)
def dur(f):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
X264=['-c:v','libx264','-preset','fast','-crf','16','-pix_fmt','yuv420p','-r','60']
N=[]
for i,(c,off,look,br,bl) in enumerate(P):
  n=(A[i+1]+Hh[i+1])-(A[i]-Hh[i]);N.append(n);need=n/60
  L=dur(C+c+'.mp4')-off-.1;f=max(1.0,need/L*1.02)
  vf=f"setpts={f:.4f}*PTS,fps=60,scale={W}:{H}:force_original_aspect_ratio=increase:flags=lanczos,crop={W}:{H},{LOOK[look]},eq=brightness={br}"
  if bl: vf+=f",gblur=sigma={bl*(W/1920 if O=='L' else 1080/1080)}"
  vf+=",format=yuv420p"
  out=f'{D}/S{i:02d}.mp4'
  if not os.path.exists(out): subprocess.run(['ffmpeg','-v','error','-y','-ss',str(off),'-i',C+c+'.mp4','-vf',vf,'-frames:v',str(n),'-an']+X264+[out],check=True)
  print('S',i,n,round(f,2),flush=True)
lst=[]
for i in range(27):
  if i>0:
    k=i;h2=2*Hh[k];out=f'{D}/T{k:02d}.mp4'
    fc=f"[0:v]trim=start_frame={N[k-1]-h2}:end_frame={N[k-1]},setpts=PTS-STARTPTS[a];[1:v]trim=start_frame=0:end_frame={h2},setpts=PTS-STARTPTS[b];[a][b]xfade=transition={TRT[k]}:duration={h2/60-0.0001:.4f}:offset=0[x]"
    ins=['-i',f'{D}/S{k-1:02d}.mp4','-i',f'{D}/S{k:02d}.mp4']
    if k in LEAK:
      ins+=['-i','/tmp/mk/clips/c129.mp4'];fc+=f";[2:v]fps=60,scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},trim=start_frame=30:end_frame={30+h2},setpts=PTS-STARTPTS,format=gbrp,colorchannelmixer=rr=.5:rg=.3:rb=.2:gr=.3:gg=.2:gb=.12:br=.12:bg=.08:bb=.05[l];[x]format=gbrp[xr];[xr][l]blend=all_mode=screen:all_opacity=0.55,format=yuv420p[x2]";lab='[x2]'
    else: lab='[x]'
    subprocess.run(['ffmpeg','-v','error','-y']+ins+['-filter_complex',fc,'-map',lab,'-frames:v',str(h2)]+X264+[out],check=True)
    lst.append(out)
  s=2*Hh[i];e=N[i]-2*Hh[i+1];out=f'{D}/B{i:02d}.mp4'
  subprocess.run(['ffmpeg','-v','error','-y','-i',f'{D}/S{i:02d}.mp4','-vf',f'trim=start_frame={s}:end_frame={e},setpts=PTS-STARTPTS','-frames:v',str(e-s)]+X264+[out],check=True)
  lst.append(out);print('piece',i,flush=True)
open(f'{D}/list.txt','w').write(''.join(f"file '{p}'\n" for p in lst))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'{D}/list.txt','-c','copy',f'/tmp/mv/bg5/bg_{O}.mp4'],check=True)
print('BGDONE',O)
