import sys, html; sys.path.insert(0,'../01 Script'); from shots18 import SHOTS
e=html.escape
ACTN={0:'Cold open: pizza night',1:'1. The Crime Scene',2:'2. Three Suspects',3:'3. Follow the Money',4:'4. The Victims',5:'5. The Ones Who Got Away',6:'6. When the Thief Goes Wild',7:'7. The Stakeout',8:'Your Wallet + ending'}
SETN={'pizza18':'Pizza shop','office18':"Wendell's office",'market18':'Supermarket','lineup18':'Line-up room','auction18':'Auction room','port18':'Container port','paris18':'1720s Paris','village18':'Money-river village','bank18':'Bank lobby','cottage18':"Gran's cottage",'factory18':'Factory floor','apartment18':'Rented flat','porch18':'Suburban porch','capitol18':'Capitol','rome18':'Roman mint','tv70s18':'1971 living room','fed18':'Fed boardroom 1980','berlin18':'Berlin 1923','harare18':'Zimbabwe note / gift shop','depression18':'1930s street','car18':'Stakeout car','wallet18':'Stromi desk'}
WHO={'N':'Narrator','DOT':'Dot','GRAN':'Gran','WENDELL':'Wendell','TONY':'Tony','PIP':'Pip','GUS':'Gus','CASH':'Cash','TANKER':'Tanker','RUMOR':'Rumor','CANTILLON':'Cantillon','DIOCLETIAN':'Diocletian','CLERK':'Clerk','BOSS':'Boss','BAKER':'Baker','STROMI':'Stromi'}
t=0; rows={}; words=0
for s in SHOTS:
    if s.get('card'): d=3.2
    else:
        w=sum(len(x.split()) for _,x in s['lines']); words+=w; d=w/2.7+1.2
    s['_t']=t; t+=d; rows.setdefault(s['act'],[]).append(s)
def mmss(x): return f"{int(x//60)}:{int(x%60):02d}"
out=[]
for a,ss in rows.items():
    out.append(f'<section id="a{a}"><h2>{e(ACTN[a])}</h2><div class="ct">starts ~{mmss(ss[0]["_t"])}</div><div class="grid">')
    for s in ss:
        if s.get('card'):
            sub=("<p class=\"note\">"+e(s["sub"])+"</p>") if s.get("sub") else ""
            out.append(f'<article class="shot card"><div class="top"><span class="id">{s["id"]}</span><span class="tm">{mmss(s["_t"])}</span></div><div class="cardt">{e(s["card"])}</div>{sub}<p class="note">Card, 3 s, piano sting + whoosh.</p></article>'); continue
        ls=''.join(f'<p class="ln {"sk" if w!="N" else ""}"><b>{WHO[w]}</b> {e(x)}</p>' for w,x in s['lines'])
        out.append(f'<article class="shot"><div class="top"><span class="id">{s["id"]}</span><span class="set">{e(SETN.get(s["set"],s["set"]))}</span><span class="tm">{mmss(s["_t"])}</span></div><p class="vis">{e(s["vis"])}</p><div class="vo">{ls}</div></article>')
    out.append('</div></section>')
nav=''.join(f'<a href="#a{a}">{e(ACTN[a])}</a>' for a in rows)
tpl=open('tpl.html').read()
open('Inflation-storyboard-v1.html','w').write(tpl.replace('%NAV%',nav).replace('%BODY%','\n'.join(out)).replace('%LEN%',mmss(t)).replace('%N%',str(len(SHOTS))))
print(mmss(t), words, 'words', len(SHOTS),'shots')
