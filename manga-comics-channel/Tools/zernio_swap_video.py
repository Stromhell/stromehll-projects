# Swap the video file on an already-booked Stormi Knows Anime Zernio post, keeping its thumbnail, time and metadata.
# Usage: python3 zernio_swap_video.py POST_ID NEW_VIDEO.mp4 OUT_JSON
import json,sys,subprocess,urllib.request
key=[l.split('=',1)[1].strip().strip('"') for l in open('/mnt/project-files/secrets/stormi-knows-anime-zernio.env') if l.startswith('ZERNIO_API_KEY')][0]
B='https://zernio.com/api/v1'
def api(m,p,body=None):
    r=urllib.request.Request(B+p,method=m,data=json.dumps(body).encode() if body else None,headers={'Authorization':'Bearer '+key,'Content-Type':'application/json'})
    return json.load(urllib.request.urlopen(r,timeout=120))
pid,vid,out=sys.argv[1:4]
cur=api('GET','/posts/'+pid); cur=cur.get('post',cur); mi=cur['mediaItems'][0]
pr=api('POST','/media/presign',{'filename':vid.rsplit('/',1)[-1],'contentType':'video/mp4'})
subprocess.run(['curl','-sS','-f','-X','PUT',pr['uploadUrl'],'-H','Content-Type: video/mp4','-T',vid,'-o','/dev/null'],check=True)
item={'type':'video','url':pr['publicUrl']}
if mi.get('thumbnail'): item['thumbnail']=mi['thumbnail']
res=api('PUT','/posts/'+pid,{'mediaItems':[item]}); json.dump({'before':cur,'after':res},open(out,'w'),ensure_ascii=False,indent=1)
q=res.get('post',res); print(q.get('status'),q.get('scheduledFor'),q['mediaItems'][0].get('url'),q['mediaItems'][0].get('thumbnail'))
