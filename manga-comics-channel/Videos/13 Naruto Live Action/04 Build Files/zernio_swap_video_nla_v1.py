# Swap the video file of a booked Zernio post (keeps thumbnail + other mediaItem fields). Usage: POST_ID VIDEO OUT_JSON. Key from secrets env, never printed.
import json,os,sys,subprocess,urllib.request
key=[l.split('=',1)[1].strip().strip('"') for l in open('/mnt/project-files/secrets/stormi-knows-anime-zernio.env') if l.startswith('ZERNIO_API_KEY')][0]
B='https://zernio.com/api/v1'
def api(m,p,body=None):
    r=urllib.request.Request(B+p,method=m,data=json.dumps(body).encode() if body else None,headers={'Authorization':'Bearer '+key,'Content-Type':'application/json'})
    return json.load(urllib.request.urlopen(r,timeout=300))
pid,video,out=sys.argv[1:4]
post=api('GET','/posts/'+pid); post=post.get('post',post)
old=post['mediaItems']; print('status',post.get('status'),'scheduledFor',post.get('scheduledFor'),'items',[(m.get('type'),m.get('url','')[-40:]) for m in old])
pr=api('POST','/media/presign',{'filename':os.path.basename(video),'contentType':'video/mp4'})
subprocess.run(['curl','-sS','-f','-X','PUT',pr['uploadUrl'],'-H','Content-Type: video/mp4','-T',video,'-o','/dev/null'],check=True)
new=[dict(m,url=pr['publicUrl']) if m.get('type')=='video' else m for m in old]
for m in new:
    if m.get('type')=='video': [m.pop(k,None) for k in ('size','duration','filename','id','_id')]; m['filename']=os.path.basename(video)
res=api('PUT','/posts/'+pid,{'mediaItems':new}); res=res.get('post',res)
chk=api('GET','/posts/'+pid); chk=chk.get('post',chk)
rec={'post_id':pid,'video':os.path.basename(video),'new_url':pr['publicUrl'],'old_items':old,'after_items':chk['mediaItems'],'status':chk.get('status'),'scheduledFor':chk.get('scheduledFor')}
json.dump(rec,open(out,'w'),indent=1); print('after',chk.get('status'),chk.get('scheduledFor'),[(m.get('type'),m.get('url','')[-40:]) for m in chk['mediaItems']])
