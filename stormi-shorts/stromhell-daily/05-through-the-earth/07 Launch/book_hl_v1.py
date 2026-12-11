# Book Stromhell story Short 5 (Through the Earth) on Stromhell (@bhothard3brothers) via the anime Zernio key. Pushpam 11 Dec 15:38 UTC: "put this 2 yt channel stromhell".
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
DESC=open('/tmp/hl/desc_yt.txt').read()
S=dict(id='through-earth',title="I Jumped Through the Earth for £1,000,000 😳 #shorts",desc=DESC,when='2026-12-18T14:30:00Z',
      video='/tmp/hl/b/out/hl_reel_v2.mp4',thumb='/tmp/hl/b/thumb/hl_thumb_v2.jpg',
      tags=['what if','fall through the earth','hole through the earth','gravity tunnel','38 minutes','earth core','new zealand','science','physics','animation','shorts'],
      comment="Day 3 and he STILL won't pay 😤 Would you have grabbed me, or let me fall? 👇")
out=180))
def up(path,ct):
    pr=api('POST','/media/presign',{'filename':os.path.basename(path),'contentType':ct})
    subprocess.run(['curl','-sS','-f','-X','PUT',pr['uploadUrl'],'-H','Content-Type: '+ct,'-T',path,'-o','/dev/null'],check=True)
    return pr['publicUrl']
DESC='Grandad\'s old globe isn\'t a toy. Spin it, and the real Earth spins with it. My little brother kept flicking it. 🌍💨\n\nReal spin physics (we live on the equator):\n- Normal day: 24 hours. The ground at the equator already moves at about 1,670 km/h, faster than a jet.\n- 12-hour day: twice as fast. 6 hours: you weigh about 5% less. 3 hours: about 22% less, and the oceans pile up toward the equator.\n- 2 hours: about half your weight. 1.4 hours (84 minutes): the ground moves at orbit speed, about 28,400 km/h, the same as the International Space Station. All of gravity goes into keeping you going round, so you float.\n- You can\'t stop the Earth fast: everything would keep flying east at the old speed.\n\n👉 How short would you make the day: 12 hours, or 1.4? Tell us in the comments.\n\nWatch the full videos on our YouTube channel, Stormi Explain Everything.\n\n#shorts #science #physics #whatif #earth #space #animation\n\nMusic: "Pixel Peeker Polka - faster" by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0, http://creativecommons.org/licenses/by/4.0/'
S=dict(id='earth-spin',title="My Brother Made Earth Spin 17x Faster. I Floated Off the Lawn 😳",desc=DESC,when='2026-12-16T14:30:00Z',
      video='/tmp/sp/b/out/sp_reel_v2.mp4',thumb='/tmp/sp/s3/Thumbnails/sp_thumb_v2.jpg',
      tags=['what if','earth spin','day length','equator','orbit','weightless','space station','science','physics','animation','shorts'],
      comment="Stop at a 12-hour day, or go all the way to 1.4 and float? Pick one below 👇")
out='/tmp/hl/s/07 Launch/stromhell_booked_v1.json'; res=json.load(open(out)) if os.path.exists(out) else {}
if S['id'] in res: print('already',res[S['id']]); raise SystemExit
vu=up(S['video'],'video/mp4'); tu=up(S['thumb'],'image/jpeg')
body={'content':S['desc'],'mediaItems':[{'type':'video','url':vu,'thumbnail':tu}],'scheduledFor':S['when'],'timezone':'UTC','tags':S['tags'],'visibility':'public',
 'platforms':[{'platform':'youtube','accountId':ACC,'platformSpecificData':{'title':S['title'][:100],'categoryId':'27','visibility':'public','madeForKids':False,'firstComment':S['comment'],'containsSyntheticMedia':False}}]}
r=api('POST','/posts',body); p=r.get('post',r)
res[S['id']]={'_id':p.get('_id'),'status':p.get('status'),'scheduledFor':p.get('scheduledFor'),'title':S['title'],'video_url':vu,'thumb_url':tu}
json.dump(res,open(out,'w'),ensure_ascii=False,indent=1); print(res[S['id']])
