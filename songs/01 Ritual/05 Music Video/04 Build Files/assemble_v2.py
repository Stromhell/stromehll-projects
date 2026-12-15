import subprocess,os,sys
os.chdir('/tmp/mv/seg'); os.makedirs('pc3',exist_ok=True)
M={'L':[('L_r0b',0,510),('L_h1',0,340),('L_h2',0,335),('L_a',1185,1830),('L_r1',0,210),('L_a',2040,2165),('L_h3',0,285),('L_a',2450,2918),('L_b',0,292),('L_r2',0,165),('L_b',457,1002),('L_h4',0,150),('L_b',1152,1777),('L_r3',0,1140)],
'P':[('P_r0b',0,420),('P_fA',0,90),('P_h1',0,340),('P_h2',0,335),('P_a',1185,1365),('P_fB',0,675),('P_a',2040,2165),('P_h3',0,285),('P_a',2450,2745),('P_fC',0,630),('P_c',457,787),('P_fD',0,215),('P_h4',0,150),('P_d',180,385),('P_fE1',0,780),('P_fE2',0,780)]}
for O in sys.argv[1:]:
  lst=[];tot=0
  for i,(f,a,b) in enumerate(M[O]):
    out=f'pc3/{O}{i:02d}.mp4';tot+=b-a
    subprocess.run(['ffmpeg','-v','error','-y','-i',f+'.mp4','-vf',f'trim=start_frame={a}:end_frame={b},setpts=PTS-STARTPTS,eq=gamma=1.12:saturation=1.05','-c:v','libx264','-preset','fast','-crf','22','-pix_fmt','yuv420p','-r','30','-an',out],check=True)
    lst.append(f"file '{out}'")
  assert tot==5835,tot
  open(f'{O}3.lst','w').write('\n'.join(lst)+'\n')
  N='16x9' if O=='L' else '9x16'
  subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'{O}3.lst','-i','../song.mp3','-map','0:v','-map','1:a','-c:v','copy','-af','alimiter=limit=0.8:level=false','-c:a','aac','-b:a','256k','-shortest','-movflags','+faststart',f'../ritual_music-video_{N}_v2.mp4'],check=True)
  print('done',O,flush=True)
