import re,json,subprocess,sys
res={};
for t in sys.argv[1:]:
  for pg in ['','?page=2']:
    h=subprocess.run(['curl','-sL','-m','30',f'https://mixkit.co/free-stock-video/{t}/{pg}'],capture_output=True,text=True).stdout
    for ch in h.split('"@type":"VideoObject"')[1:]:
      n=re.search(r'"name":"([^"]+)"',ch);c=re.search(r'"contentUrl":"([^"]+)"',ch);th=re.search(r'"thumbnailUrl":"([^"]+)"',ch);d=re.search(r'"description":"([^"]*)"',ch)
      if n and c and c.group(1) not in res: res[c.group(1)]=dict(term=t,name=n.group(1),desc=(d.group(1) if d else '')[:120],url=c.group(1),thumb=th.group(1) if th else '')
r=list(res.values());json.dump(r,open('/tmp/mk/cat.json','w'))
for i,o in enumerate(r): print(i,o['term'],'|',o['name'])
