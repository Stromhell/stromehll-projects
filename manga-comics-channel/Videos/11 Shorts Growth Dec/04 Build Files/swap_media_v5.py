import sys,os,subprocess,json
sys.path.insert(0,'/tmp/ska'); from z import api
FIX="/mnt/project-files/manga-comics-channel/Videos/11 Shorts Growth Dec/04 Build Files/fix_endaudio_v5.py"
R="/mnt/project-files/manga-comics-channel/Videos/11 Shorts Growth Dec/Renders/"
ids=['6b15d7ac15aace93492deb80','6b15d7b1af9a62db9b8d0d5a','6b15d7b6af9a62db9b8d0d6d','6b15d7baaf9a62db9b8d0d8e','6b15d7bfb7227bf808dbe98a','6b15d7c36032ec9d835e1aa0','6b15d7c7af9a62db9b8d0e07','6b15d7cb6032ec9d835e1ac2','6b15d7cf487c779c5d2ea551','6b15d7d46032ec9d835e1ad8']
log=[]
for pid in ids:
    p=api('GET','/posts/'+pid); p=p.get('post',p); mi=p['mediaItems'][0]
    name=mi['url'].split('_',2)[-1].replace('_v4.','_v3.'); sid=name.split('_')[1]
    src=R+name if os.path.exists(R+name) else f'/tmp/ska/v4/{name}'
    if not os.path.exists(src): subprocess.run(['curl','-sS','-f','-o',src,mi['url']],check=True)
    out=f'/tmp/ska/v4/SKA_{sid}_v5.mp4'
    r=subprocess.run(['python3',FIX,src,out],capture_output=True,text=True); print(r.stdout.strip(),r.stderr[-300:])
    pr=api('POST','/media/presign',{'filename':os.path.basename(out),'contentType':'video/mp4'})
    subprocess.run(['curl','-sS','-f','-X','PUT',pr['uploadUrl'],'-H','Content-Type: video/mp4','-T',out,'-o','/dev/null'],check=True)
    new={'type':'video','url':pr['publicUrl'],'thumbnail':mi.get('thumbnail')}
    api('PUT','/posts/'+pid,{'mediaItems':[new]})
    chk=api('GET','/posts/'+pid); chk=chk.get('post',chk)
    log.append({'id':sid,'post':pid,'old':mi['url'],'new':chk['mediaItems'][0]['url'],'status':chk.get('status'),'scheduledFor':chk.get('scheduledFor')})
    print(log[-1])
json.dump(log,open('/tmp/ska/v4/swap_log.json','w'),indent=1)
