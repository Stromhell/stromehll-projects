import sys, html; sys.path.insert(0,'../01 Script'); from shots21 import SHOTS
e=html.escape
ACTN={0:'Cold open: the Rulebook',1:'Rule 1: Save every penny while young',2:'Rule 2: Renting is throwing money away',3:'Rule 3: All debt is bad',4:'Rule 4: Cash and bonds are always safe',5:'Rule 5: Gold always beats inflation',6:'Rule 6: Dividends are free money',7:'Rule 7: Booming economy = booming stocks',8:'Rule 8: Index funds are only average',9:'Rule 9: Buffett proves stock picking',10:'Rule 10: Wait for the crash',11:'Your Wallet',12:'Ending: the smaller copy'}
SETN={'flat21':"Pip's flat (new)",'street21':'Suburban street (new)','bank21':'Old bank lobby (new)','vault21':'Gold vault (new)','diner21':'Diner','trading21':'Trading floor','racetrack21':'Racetrack (new)','uncle_study21':"Wendell's study (new)",'wallet21':'Stromi desk','endcard21':'End screen'}
WHO={'N':'Narrator','PIP':'Pip','WENDELL':'Uncle Wendell','MABEL':'Mabel','GUS':'Gus','DOT':'Dot','JUNE':'June','STROMI':'Stromi'}
t=0; rows={}; words=0
for s in SHOTS:
    if s.get('card'): d=3.2 if len(s['card'])<80 else 6
    else:
        w=sum(len(x.split()) for _,x in s['lines']); words+=w; d=(w/2.6+1.4) if w else 5
    s['_t']=t; t+=d; rows.setdefault(s['act'],[]).append(s)
def mmss(x): return f"{int(x//60)}:{int(x%60):02d}"
out=[]
for a,ss in rows.items():
    out.append(f'<section id="a{a}"><h2>{e(ACTN[a])}</h2><div class="ct">starts ~{mmss(ss[0]["_t"])}</div><div class="grid">')
    for s in ss:
        if s.get('card'):
            sub=("<p class=\"note\">"+e(s["sub"])+"</p>") if s.get("sub") else ""
            out.append(f'<article class="shot card"><div class="top"><span class="id">{s["id"]}</span><span class="tm">{mmss(s["_t"])}</span></div><div class="cardt">{e(s["card"])}</div>{sub}<p class="note">Card, piano sting + whoosh.</p></article>'); continue
        ls=''.join(f'<p class="ln {"sk" if w!="N" else ""}"><b>{WHO[w]}</b> {e(x)}</p>' for w,x in s['lines'])
        out.append(f'<article class="shot"><div class="top"><span class="id">{s["id"]}</span><span class="set">{e(SETN.get(s["set"],s["set"]))}</span><span class="tm">{mmss(s["_t"])}</span></div><p class="vis">{e(s["vis"])}</p><div class="vo">{ls}</div></article>')
    out.append('</div></section>')
nav=''.join(f'<a href="#a{a}">{e(ACTN[a])}</a>' for a in rows)
tpl=open('tpl.html').read()
open('Myths-storyboard-v1.html','w').write(tpl.replace('%NAV%',nav).replace('%BODY%','\n'.join(out)).replace('%LEN%',mmss(t)).replace('%N%',str(len(SHOTS))))
print(mmss(t), words, 'words', len(SHOTS),'shots')
