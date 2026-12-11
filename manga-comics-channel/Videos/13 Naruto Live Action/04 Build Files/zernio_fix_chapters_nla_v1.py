# Shift chapter timestamps (>= 2:54 by -1 s) in a booked Zernio post's content. Usage: POST_ID OUT_JSON. Key from secrets env, never printed.
import json,re,sys,urllib.request
key=[l.split('=',1)[1].strip().strip('"') for l in open('/mnt/project-files/secrets/stormi-knows-anime-zernio.env') if l.startswith('ZERNIO_API_KEY')][0]
B='https://zernio.com/api/v1'
def api(m,p,body=None):
    r=urllib.request.Request(B+p,method=m,data=json.dumps(body).encode() if body else None,headers={'Authorization':'Bearer '+key,'Content-Type':'application/json'})
    return json.load(urllib.request.urlopen(r,timeout=120))
pid,out=sys.argv[1:3]
p=api('GET','/posts/'+pid); p=p.get('post',p); c=p['content']
n=re.sub(r'(?m)^(\d+):(\d{2}) ',lambda m:(lambda s:f"{s//60}:{s%60:02d} ")(int(m.group(1))*60+int(m.group(2))-(1 if int(m.group(1))*60+int(m.group(2))>=174 else 0)),c)
print('changed lines',sum(a!=b for a,b in zip(c.split('\n'),n.split('\n'))))
if n!=c: api('PUT','/posts/'+pid,{'content':n})
q=api('GET','/posts/'+pid); q=q.get('post',q)
json.dump({'post_id':pid,'old_content':c,'new_content':q['content'],'status':q.get('status'),'scheduledFor':q.get('scheduledFor')},open(out,'w'),indent=1,ensure_ascii=False)
print([l for l in q['content'].split('\n') if re.match(r'^\d+:\d{2} ',l)], q.get('status'), q.get('scheduledFor'))
