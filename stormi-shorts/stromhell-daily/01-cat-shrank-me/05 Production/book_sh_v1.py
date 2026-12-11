# Book Stromhell daily Short 01 (My Cat Shrank Me) on Zernio YouTube. Writes booked_v1.json.
import json,os,subprocess,urllib.request
key=[l.split('=',1)[1].strip().strip('"') for l in open('/mnt/project-files/secrets/stormi-knows-anime-zernio.env') if l.startswith('ZERNIO_API_KEY')][0]
B='https://zernio.com/api/v1'
def api(m,p,body=None):
    r=urllib.request.Request(B+p,method=m,data=json.dumps(body).encode() if body else None,headers={'Authorization':'Bearer '+key,'Content-Type':'application/json'})
    return json.load(urllib.request.urlopen(r,timeout=300))
def up(path,ct):
    pr=api('POST','/media/presign',{'filename':os.path.basename(path),'contentType':ct})
    subprocess.run(['curl','-sS','-f','-X','PUT',pr['uploadUrl'],'-H','Content-Type: '+ct,'-T',path,'-o','/dev/null'],check=True)
    return pr['publicUrl']
title='My Cat Shrank Me to 1.7 mm. Then a Water Drop Trapped Me 😳'
desc=open('/tmp/sh/book/desc.txt').read()
tags=['shorts','what if','science','physics','shrinking','cat','surface tension','micro world','dust mite','tiny','animation','3d animation','story','stromhell','scale','virus','red blood cell']
vu=up('/tmp/sd/out/cat-shrank-me_short_v6.mp4','video/mp4'); tu=up('/tmp/sh/thumb/sh_thumb_v2.jpg','image/jpeg')
body={'content':desc,'mediaItems':[{'type':'video','url':vu,'thumbnail':tu}],'scheduledFor':'2026-12-14T14:30:00Z','timezone':'UTC','tags':tags,'visibility':'public',
 'platforms':[{'platform':'youtube','accountId':'6b00ba1efb1d2b8e73f2318a','platformSpecificData':{'title':title,'categoryId':'27','visibility':'public','madeForKids':False,
   'firstComment':'Would you stop at the size of an ant, or click three more times to meet a virus? 👇','containsSyntheticMedia':False}}]}
r=api('POST','/posts',body); p=r.get('post',r)
res={'_id':p.get('_id'),'status':p.get('status'),'scheduledFor':p.get('scheduledFor'),'title':title,'video':vu}
json.dump(res,open('/tmp/sh/book/booked_v1.json','w'),ensure_ascii=False,indent=1); print(res)
