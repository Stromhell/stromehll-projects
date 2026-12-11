# Book Stromhell story Short 4 (0% friction floor) on Stromhell (@bhothard3brothers) via the anime Zernio key, 17 Dec 2026 14:30 UTC.
import json,os,subprocess,urllib.request,sys
key=[l.split('=',1)[1].strip().strip('"') for l in open('/mnt/project-files/secrets/stormi-knows-anime-zernio.env') if l.startswith('ZERNIO_API_KEY')][0]
B='https://zernio.com/api/v1'; ACC='6b00ba1efb1d2b8e73f2318a'
def api(m,p,body=None):
    r=urllib.request.Request(B+p,method=m,data=json.dumps(body).encode() if body else None,headers={'Authorization':'Bearer '+key,'Content-Type':'application/json'})
    return json.load(urllib.request.urlopen(r,timeout=180))
def up(path,ct):
    pr=api('POST','/media/presign',{'filename':os.path.basename(path),'contentType':ct})
    subprocess.run(['curl','-sS','-f','-X','PUT',pr['uploadUrl'],'-H','Content-Type: '+ct,'-T',path,'-o','/dev/null'],check=True)
    assert pr.get('publicUrl'), pr
    return pr['publicUrl']
DESC=open('/tmp/fr/07 Launch/desc_v1.txt').read().strip()
S=dict(id='friction',title="I Had 2 Minutes to Cross a 0% Friction Floor. Newton Saved Me",desc=DESC,when='2026-12-17T14:30:00Z',
      video=sys.argv[1],thumb=sys.argv[2],
      tags=['what if','zero friction','no friction','newtons third law','physics','science','ice','grandad','dog','animation','shorts'],
      comment="Shoe or phone: which one are you throwing to get off the floor? 👇")
out='/tmp/fr/07 Launch/stromhell_booked_v1.json'; res=json.load(open(out)) if os.path.exists(out) else {}
if S['id'] in res: print('already',res[S['id']]); raise SystemExit
vu=up(S['video'],'video/mp4'); tu=up(S['thumb'],'image/jpeg')
body={'content':S['desc'],'mediaItems':[{'type':'video','url':vu,'thumbnail':tu}],'scheduledFor':S['when'],'timezone':'UTC','tags':S['tags'],'visibility':'public',
 'platforms':[{'platform':'youtube','accountId':ACC,'platformSpecificData':{'title':S['title'][:100],'categoryId':'27','visibility':'public','madeForKids':False,'firstComment':S['comment'],'containsSyntheticMedia':False}}]}
r=api('POST','/posts',body); p=r.get('post',r)
res[S['id']]={'_id':p.get('_id'),'status':p.get('status'),'scheduledFor':p.get('scheduledFor'),'title':S['title'],'video_url':vu,'thumb_url':tu}
json.dump(res,open(out,'w'),ensure_ascii=False,indent=1); print(res[S['id']])
