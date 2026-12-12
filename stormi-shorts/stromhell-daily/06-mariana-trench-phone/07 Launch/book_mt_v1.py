# Book Stromhell story Short 6 (Mariana Trench phone) on Stromhell (@bhothard3brothers) via the anime Zernio key. Pushpam 11 Dec 15:38 UTC: "put this 2 yt channel stromhell".
import json,os,subprocess,urllib.request
key=[l.split('=',1)[1].strip().strip('"') for l in open('/mnt/project-files/secrets/stormi-knows-anime-zernio.env') if l.startswith('ZERNIO_API_KEY')][0]
B='https://zernio.com/api/v1'; ACC='6b00ba1efb1d2b8e73f2318a'
def api(m,p,body=None):
    r=urllib.request.Request(B+p,method=m,data=json.dumps(body).encode() if body else None,headers={'Authorization':'Bearer '+key,'Content-Type':'application/json'})
    return json.load(urllib.request.urlopen(r,timeout=180))
def up(path,ct):
    pr=api('POST','/media/presign',{'filename':os.path.basename(path),'contentType':ct})
    subprocess.run(['curl','-sS','-f','-X','PUT',pr['uploadUrl'],'-H','Content-Type: '+ct,'-T',path,'-o','/dev/null'],check=True)
    return pr['publicUrl']
DESC=open('/tmp/mt/launch/desc_yt_v1.txt').read()
S=dict(id='mariana-phone',title="My £1,200 Phone Sank 11 km Into the Mariana Trench 😳 #shorts",desc=DESC,when='2026-12-19T14:30:00Z',
      video='/tmp/mt/b/out/mt_reel_v2.mp4',thumb='/tmp/mt/b/thumb/mt_thumb_v1.jpg',
      tags=['mariana trench','deep sea','challenger deep','ocean','titanic','sperm whale','snailfish','water pressure','submarine','science','animation','shorts'],
      comment="1% battery and THAT'S the text she sends 😭 What would you go 11 km down for? 👇")
out='/tmp/mt/launch/stromhell_booked_v1.json'; res=json.load(open(out)) if os.path.exists(out) else {}
if S['id'] in res: print('already',res[S['id']]); raise SystemExit
vu=up(S['video'],'video/mp4'); tu=up(S['thumb'],'image/jpeg'); assert vu and tu
body={'content':S['desc'],'mediaItems':[{'type':'video','url':vu,'thumbnail':tu}],'scheduledFor':S['when'],'timezone':'UTC','tags':S['tags'],'visibility':'public',
 'platforms':[{'platform':'youtube','accountId':ACC,'platformSpecificData':{'title':S['title'][:100],'categoryId':'27','visibility':'public','madeForKids':False,'firstComment':S['comment'],'containsSyntheticMedia':False}}]}
r=api('POST','/posts',body); p=r.get('post',r)
res[S['id']]={'_id':p.get('_id'),'status':p.get('status'),'scheduledFor':p.get('scheduledFor'),'title':S['title'],'video_url':vu,'thumb_url':tu}
json.dump(res,open(out,'w'),ensure_ascii=False,indent=1); print(res[S['id']])
