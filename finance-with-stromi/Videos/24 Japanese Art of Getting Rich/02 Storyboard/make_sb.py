import sys, html; sys.path.insert(0,'../01 Script'); from shots24 import SHOTS
e=html.escape
ACTN={0:'Cold open: the sink with no plug',1:'Ch 1: A notebook from 1904',2:'Ch 2: Save first, spend the rest',3:'Ch 3: Why ink hurts',4:'Ch 4: The four boxes',5:'Ch 5: The 30-day shelf',6:'Ch 6: Mottainai',7:'Ch 7: Big tap, no plug',8:'Ch 8: The monthly mirror',9:'Ch 9: The freedom number',10:'Your Wallet',11:'Ending: the plug'}
SETN={'flat24':"Pip's kitchen",'tokyo24':'Tokyo 1904 (sepia)','office24':"Pip's office",'cafe24':'Coffee shop','bank24':'Old bank lobby','garage24':"Gus's garage (new)",'mabelflat24':"Mabel's flat (new)",'street24':'City street + bus stop','wallet24':'Stromi desk','endcard24':'End screen'}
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
open('Plug-storyboard-v1.html','w').write(tpl.replace('%NAV%',nav).replace('%BODY%','\n'.join(out)).replace('%LEN%',mmss(t)).replace('%N%',str(len(SHOTS))))
print(mmss(t), words, 'words', len(SHOTS),'shots')
