# v7 (16 Dec): spec keys sub (subscribe promise), ask (first-comment question) and tags (extra tags) so non-One-Piece Shorts are not booked with 1202 text.
# v6 (15 Dec, plan v8): args ID=ISO=VIDEO=COVER; description + first comment lead with the subscribe promise (spoilers first).
# Book Stormi Knows Anime Shorts on Zernio (YouTube). usage: book_shorts.py SPEC.json RENDER_DIR OUT_JSON ID=ISO [ID=ISO ...]
import json,sys,os,subprocess,urllib.request
key=[l.split('=',1)[1].strip().strip('"') for l in open('/mnt/project-files/secrets/stormi-knows-anime-zernio.env') if l.startswith('ZERNIO_API_KEY')][0]
B='https://zernio.com/api/v1'
def api(m,p,body=None):
    r=urllib.request.Request(B+p,method=m,data=json.dumps(body).encode() if body else None,headers={'Authorization':'Bearer '+key,'Content-Type':'application/json'})
    return json.load(urllib.request.urlopen(r,timeout=180))
def up(path,ct):
    pr=api('POST','/media/presign',{'filename':os.path.basename(path),'contentType':ct})
    subprocess.run(['curl','-sS','-f','-X','PUT',pr['uploadUrl'],'-H','Content-Type: '+ct,'-T',path,'-o','/dev/null'],check=True)
    return pr['publicUrl']
CRED={'Demon Slayer':'Demon Slayer: Kimetsu no Yaiba © Koyoharu Gotouge / Shueisha','Boruto':'Boruto: Two Blue Vortex © Masashi Kishimoto, Mikio Ikemoto / Shueisha','One Piece':'One Piece © Eiichiro Oda / Shueisha','Black Clover':'Black Clover © Yūki Tabata / Shueisha','The Greatest Estate Developer':'The Greatest Estate Developer © BK_Moon (historia original), Lee Hyun Min (adaptación), Kim Hyunsoo (arte) / WEBTOON'}
TAG={'Demon Slayer':['demon slayer','kimetsu no yaiba','demon slayer español','tanjiro','muzan'],'Boruto':['boruto','boruto two blue vortex','boruto español','sarada','kawaki'],'One Piece':['one piece','one piece 1201','one piece español','luffy','imu','gear 5'],'Black Clover':['black clover','black clover español','asta','yuno','black clover manga'],'The Greatest Estate Developer':['the greatest estate developer','the greatest estate developer español','lloyd frontera','webtoon','manhwa en español']}
CH='https://www.youtube.com/@StormiKnowsAnime'
spec={x['id']:x for x in json.load(open(sys.argv[1]))}; R=sys.argv[2]; out=sys.argv[3]
res=json.load(open(out)) if os.path.exists(out) else {}
for kv in sys.argv[4:]:
    i,when,vid,cov=kv.split('=',3); s=spec[i]
    if i in res: print(i,'already booked',res[i]['_id']); continue
    long=s['long'] if s['long'].startswith('http') else CH
    hook=s['hook'].replace('\n',' ').strip('"')
    desc=(f"{hook} 👀\n\n▶ Video completo: {long}\n🔔 Suscríbete: {s.get('sub','los SPOILERS del One Piece 1202 salen aquí primero')}. Manga y anime explicado en español.\n\n"
          f"#shorts #{s['series'].replace(' ','')[:30]} #anime\n\nCréditos: {CRED[s['series']]}. Usado con fines de comentario y análisis.\n"
          "Música: Kevin MacLeod (incompetech.com), licencia CC BY 4.0 (creativecommons.org/licenses/by/4.0/).")
    tags=TAG[s['series']]+s.get('tags',[])+['anime','manga','anime en español','manga en español','shorts','anime shorts','stormi knows anime']
    vu=up(vid,'video/mp4'); tu=up(cov,'image/jpeg')
    body={'content':desc,'mediaItems':[{'type':'video','url':vu,'thumbnail':tu}],'scheduledFor':when,'timezone':'UTC','tags':tags,'visibility':'public',
     'platforms':[{'platform':'youtube','accountId':'6b00ba86a42f4cf9f57677a1','platformSpecificData':{'title':s['title'][:100],'categoryId':'1','visibility':'public','madeForKids':False,
       'firstComment':f"🔔 Suscríbete: {s.get('sub','los spoilers del 1202 salen aquí primero')}. Historia completa 👉 {long} — {s.get('ask','¿Imu amigo o traidor? 👇')}",'containsSyntheticMedia':False}}]}
    r=api('POST','/posts',body); p=r.get('post',r)
    res[i]={'_id':p.get('_id'),'status':p.get('status'),'scheduledFor':p.get('scheduledFor'),'title':s['title']}
    json.dump(res,open(out,'w'),ensure_ascii=False,indent=1); print(i,p.get('_id'),p.get('status'),p.get('scheduledFor'))
