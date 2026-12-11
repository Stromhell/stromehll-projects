# Book the NST long on Zernio (YouTube, Stormi Knows Anime) from the launch kit. usage: book_long_nst.py KIT.md VIDEO THUMB ISO OUT.json
import json,sys,os,re,subprocess,urllib.request
key=[l.split('=',1)[1].strip().strip('"') for l in open('/mnt/project-files/secrets/stormi-knows-anime-zernio.env') if l.startswith('ZERNIO_API_KEY')][0]
B='https://zernio.com/api/v1'
def api(m,p,body=None):
    r=urllib.request.Request(B+p,method=m,data=json.dumps(body).encode() if body else None,headers={'Authorization':'Bearer '+key,'Content-Type':'application/json'})
    return json.load(urllib.request.urlopen(r,timeout=300))
def up(path,ct):
    pr=api('POST','/media/presign',{'filename':os.path.basename(path),'contentType':ct})
    subprocess.run(['curl','-sS','-f','-X','PUT',pr['uploadUrl'],'-H','Content-Type: '+ct,'-T',path,'-o','/dev/null'],check=True)
    return pr['publicUrl']
kit,vid,th,when,out=sys.argv[1:6]; k=open(kit).read()
sec=lambda n: re.search(r'## '+n+r'[^\n]*\n(.*?)(?=\n## |\Z)',k,re.S).group(1).strip()
title=sec('Título').split('\n')[0].strip(); desc=sec('Descripción'); tags=[t.strip() for t in sec('Etiquetas').split(',')]; pin=sec('Comentario fijado')
assert len(title)<=100 and len(desc)<5000
if os.path.exists(out): print('already booked',open(out).read()); sys.exit()
vu=up(vid,'video/mp4'); tu=up(th,'image/jpeg')
body={'content':desc,'mediaItems':[{'type':'video','url':vu,'thumbnail':tu}],'scheduledFor':when,'timezone':'UTC','tags':tags[:40],'visibility':'public',
 'platforms':[{'platform':'youtube','accountId':'6b00ba86a42f4cf9f57677a1','platformSpecificData':{'title':title,'categoryId':'1','visibility':'public','madeForKids':False,'firstComment':pin,'containsSyntheticMedia':False}}]}
r=api('POST','/posts',body); p=r.get('post',r)
res={'_id':p.get('_id'),'status':p.get('status'),'scheduledFor':p.get('scheduledFor'),'title':title,'video':os.path.basename(vid),'thumb':os.path.basename(th)}
json.dump(res,open(out,'w'),ensure_ascii=False,indent=1); print(res)
