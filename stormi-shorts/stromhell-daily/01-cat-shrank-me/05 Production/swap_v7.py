# Swap the 14 Dec YouTube post's video to v7 (overlap fixes). Thumbnail kept.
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
vu=up('/tmp/sd/out/cat-shrank-me_short_v7.mp4','video/mp4'); tu=up('/tmp/sh/thumb/sh_thumb_v2.jpg','image/jpeg')
r=api('PUT','/posts/6b1c4939ee91f4539a990dd2',{'mediaItems':[{'type':'video','url':vu,'thumbnail':tu}]}); p=r.get('post',r)
print(json.dumps({'id':p.get('_id'),'status':p.get('status'),'when':p.get('scheduledFor'),'media':[m.get('url') for m in p.get('mediaItems',[])]}))
json.dump({'video_v7':vu},open('/tmp/sh/book/swap_v7.json','w'))
