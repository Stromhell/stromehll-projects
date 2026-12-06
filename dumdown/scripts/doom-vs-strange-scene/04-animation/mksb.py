import re,base64,io,html,os,sys
from PIL import Image
B='/mnt/project-files/dumdown/scripts/doom-vs-strange-scene/'
src=open(B+'01-script/doom-vs-strange-script-v1.md').read()
PL={'U1':'dvs_undercroft','U2':'dvs_mirrorworld','U3':'dvs_sanctum_hall','B1':'dvs_bunker','M1':'dvs_maproom','D1':'ds_office','BATH':'dvs_bathroom','TVA':'dvs_retro_office','KIT':'dvs_kitchen'}
SETN={'U1':'Undercroft (mirror vault)','U2':'Mirror world','U3':'Sanctum hall','B1':"Bruce's bunker",'M1':"The Bucket's map room",'D1':'Detective office','BATH':'Bathroom (gag)','TVA':'Retro time office (gag)','KIT':'Castle kitchen (gag)'}
GAGSET={'3':'BATH','12':'KIT'}
cache={}
def img(k,w=360):
    f=f'/tmp/eng/plates/{PL[k]}.jpg'
    if not os.path.exists(f): return None
    if (k,w) not in cache:
        im=Image.open(f).convert('RGB'); im.thumbnail((w,w*9//16)); b=io.BytesIO(); im.save(b,'JPEG',quality=64); cache[(k,w)]=base64.b64encode(b.getvalue()).decode()
    return cache[(k,w)]
acts=re.split(r'^## (ACT \d+: [^\n]+)\n',src,flags=re.M)
out=[];n=0
for i in range(1,len(acts),2):
    title=acts[i]; body=acts[i+1].split('## Packaging')[0]; cur='U1' if i==1 else cur; cards=[]
    for l in body.split('\n'):
        l=l.strip()
        m=re.match(r'^\*\*\[([^\]]+)\]\*\*\s*(.*)',l)
        g=re.match(r'^> \*\*GAG (\d+) \(([^)]+)\) "([^"]+)"\*\*\s*(.*)',l)
        if m:
            inside=m.group(1); s=re.search(r'\b(U1|U2|U3|B1|M1|D1)\b',inside)
            if 'TVA' in inside or 'retro office' in inside: s=None; cur='TVA'
            if s: cur=s.group(1)
            desc=re.sub(r'^\d+\.\d+,\s*','',inside); desc=re.sub(r'\b(U1|U2|U3|B1|M1|D1)\b,?\s*','',desc)
            n+=1; cards.append(dict(n=n,gag=False,set=cur,desc=desc,vo=m.group(2)))
        elif g:
            gs=GAGSET.get(g.group(1)); s=re.search(r'\[(U1|U2|U3|B1|M1|D1)\b',g.group(4)); gset=gs or (s.group(1) if s else cur)
            n+=1; cards.append(dict(n=n,gag=True,set=gset,desc=f'GAG {g.group(1)} · {g.group(3)} · {g.group(2)}',vo=re.sub(r'^\[(U1|U2|U3|B1|M1|D1)[,\]]\s*','',g.group(4))))
    out.append((title,cards))
E=html.escape
cast=base64.b64encode(open('/tmp/dvs/castsheet.jpg','rb').read()).decode()
H=[open('/tmp/dvs/sb/head.html').read()]
H.append(f'<section class="sec"><div class="sechead"><span class="tc">Cast</span><h2>Parody cast (original designs)</h2></div><img class="cast" alt="Cast sheet: Stormi, Dum, Down, The Wizard, purple Wizard, third-eye Wizard, The Librarian (new), The Bucket, Bruce, The Captain, The Witch, Spider Kid, Purple Chin" src="data:image/jpeg;base64,{cast}"></section>')
for title,cards in out:
    H.append(f'<section class="sec"><div class="sechead"><h2>{E(title)}</h2><span class="cnt">{len(cards)} shots</span></div><div class="grid">')
    for c in cards:
        b=img(c['set']); ref=f'<img alt="{E(SETN[c["set"]])} plate" src="data:image/jpeg;base64,{b}">' if b else '<div class="none">plate pending</div>'
        H.append(f'<article class="shot{" gag" if c["gag"] else ""}"><div class="ref">{ref}<span class="no">{c["n"]}</span>{"<span class=gagtag>GAG</span>" if c["gag"] else ""}</div><div class="txt"><div class="set"><b>{c["set"]}</b> {E(SETN[c["set"]])}</div><p>{E(c["desc"])}</p><p class="vo"><i>{"" if c["gag"] else "VO: "}{E(c["vo"][:260])}</i></p></div></article>')
    H.append('</div></section>')
H.append('<section class="sec"><div class="sechead"><h2>Sets</h2></div><div class="grid sets">')
for k in PL:
    b=img(k,480)
    H.append(f'<article class="shot"><div class="ref">{"<img alt=\""+E(SETN[k])+"\" src=\"data:image/jpeg;base64,"+b+"\">" if b else "<div class=none>pending</div>"}</div><div class="txt"><div class="set"><b>{k}</b> {E(SETN[k])}</div></div></article>')
H.append('</div></section></div>')
open(sys.argv[1],'w').write(''.join(H)); print(n,'cards')
