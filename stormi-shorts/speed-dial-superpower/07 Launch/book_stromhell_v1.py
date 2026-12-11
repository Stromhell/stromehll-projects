# Book story Shorts on Stromhell (@bhothard3brothers) via the anime Zernio key. Pushpam 11 Dec 15:38 UTC: "put this 2 yt channel stromhell".
import json,os,subprocess,urllib.request
key=[l.split('=',1)[1].strip().strip('"') for l in open('/mnt/project-files/secrets/stormi-knows-anime-zernio.env') if l.startswith('ZERNIO_API_KEY')][0]
B='https://zernio.com/api/v1'; ACC='6b00ba1efb1d2b8e73f2318a'
def api(m,p,body=None):
    r=urllib.request.Request(B+p,method=m,data=json.dumps(body).encode() if body else None,headers={'Authorization':'Bearer '+key,'Content-Type':'application/json'})
    return json.load(urllib.request.urlopen(r,timeout=180))
def up(path,ct):
    pr=api('POST','/media/presign',{'filename':os.path.basename(path),'contentType':ct})
    subprocess.run(['curl','-sS','-f','-X','PUT',pr['uploadUrl'],'-H','Content-Type: '+ct,'-T',path,'-o','/dev/null'],check=True); return pr['publicUrl']
SD="""My belt dial sets my speed in metres per second, and today it got stuck climbing. How fast is too fast? 👀

The real numbers:
- Walking: about 1.5 m/s
- Usain Bolt's top speed: about 12.4 m/s (Berlin 2009)
- Cheetah: about 29 m/s
- Speed of sound: 343 m/s at 20 °C. Go faster and the air can't move out of the way, so it piles up into a shock wave: the sonic boom.
- Concorde cruised at about 605 m/s (Mach 2)
- At thousands of m/s the squashed air in front of you heats up (in real life you would burn up long before 2,000 m/s at ground level)
- Escape velocity from Earth: about 11,200 m/s
- Stopping from 11,190 m/s in one second would be over 1,100 G. Fighter pilots can black out at around 9 G.

Would you stop at the speed of sound, or go for 11,200? Tell us in the comments.

Music: "Crossing the Chasm" by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0, http://creativecommons.org/licenses/by/4.0/

#speedofsound #sonicboom #science #physics #shorts"""
TW="""Same job. Same pay. Same flat. So why will my twin have £708,000 at 65 while I end up with less than half of that? 👀
The only difference is ten years. This is compound interest: your money earns money, then that money earns money too.

The maths: £200 a month at 7% a year average growth (after inflation).
- Start at 20: about £708,000 at 65 (£108,000 paid in)
- Start at 30: about £342,000 at 65 (£84,000 paid in)
Growth is not guaranteed and investments can fall as well as rise. This video is education, not financial advice.

What would your counter say? Tell us in the comments.

Music: "Folk Round" by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0, http://creativecommons.org/licenses/by/4.0/

#compoundinterest #investing #personalfinance #money #shorts"""
ITEMS=[
 dict(id='speed-dial',title="I Beat Usain Bolt. Then My Speed Dial Hit 343 m/s",desc=SD,when='2026-12-11T17:30:00Z',
      video='/tmp/pkg/stormi-shorts/speed-dial-superpower/Renders/speed-dial_reel_v5.mp4',thumb='/tmp/sd/thumb/speed-dial_thumb_v3.jpg',
      tags=['speed of sound','sonic boom','usain bolt','escape velocity','physics','science','what if','superpower','animation','shorts'],
      comment="Stop at 343 m/s and hear your own sonic boom, or go for 11,200 and leave Earth forever? Pick one below 👇"),
 dict(id='compound-twins',title="Compound Interest: Same Job as My Twin. He Gets £700K, I Get £0",desc=TW,when='2026-12-12T14:30:00Z',
      video='/tmp/pkg/stormi-shorts/compound-interest-twins/Renders/compound-twins_reel_v5.mp4',thumb='/tmp/pkg/stormi-shorts/compound-interest-twins/Thumbnails/compound-twins_thumb_v2.jpg',
      tags=['compound interest','investing','personal finance','money','saving','twins','animation','shorts'],
      comment="If you started £200 a month today, what age would you be? Drop it below 👇"),
]
out='/tmp/sd/book/stromhell_booked_v1.json'; res=json.load(open(out)) if os.path.exists(out) else {}
for s in ITEMS:
    if s['id'] in res: print(s['id'],'already',res[s['id']]); continue
    vu=up(s['video'],'video/mp4'); tu=up(s['thumb'],'image/jpeg')
    body={'content':s['desc'],'mediaItems':[{'type':'video','url':vu,'thumbnail':tu}],'scheduledFor':s['when'],'timezone':'UTC','tags':s['tags'],'visibility':'public',
     'platforms':[{'platform':'youtube','accountId':ACC,'platformSpecificData':{'title':s['title'][:100],'categoryId':'27','visibility':'public','madeForKids':False,'firstComment':s['comment'],'containsSyntheticMedia':False}}]}
    r=api('POST','/posts',body); p=r.get('post',r)
    res[s['id']]={'_id':p.get('_id'),'status':p.get('status'),'scheduledFor':p.get('scheduledFor'),'title':s['title']}
    json.dump(res,open(out,'w'),ensure_ascii=False,indent=1); print(s['id'],p.get('_id'),p.get('status'),p.get('scheduledFor'))
