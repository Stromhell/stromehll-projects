import sys, html; sys.path.insert(0,'../01 Script'); from shots19 import SHOTS
e=html.escape
ACTN={0:'Cold open: the will reading, 2026',1:'1. Two Hundred and Twelve Dollars',2:'2. The Leak',3:'3. The Robot',4:'4. The Broken Machine',5:'5. Suds & Sons',6:'6. The Wrong Name',7:'7. The Three Generation Curse',8:'Your Wallet',9:'Ending: Day one'}
SETN={'lawoffice19':"Lawyer's office 2026 (new)",'laundry19':'Hospital laundry basement (new)','garage19':'Roadside garage (new)','kitchen19':'1985 kitchen (new)','bank19':'Bank branch (new)','laundromat19':'Suds & Sons laundromat (new)','planner19':"Planner's office (new)",'dinner19':'Family dinner (new)','wallet19':'Stromi desk'}
WHO={'N':'Narrator','MABEL':'Mabel','DOT':'Dot','WENDELL':'Wendell','PIP':'Pip','GUS':'Gus','RAY':'Ray','HANK':'Hank','OKAFOR':'Ms Okafor','BANKER':'Banker','PLANNER':'Planner','MECHANIC':'Mechanic','OWNER':'Old owner','SON':'Son','STROMI':'Stromi'}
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
open('Shoebox-storyboard-v1.html','w').write(tpl.replace('%NAV%',nav).replace('%BODY%','\n'.join(out)).replace('%LEN%',mmss(t)).replace('%N%',str(len(SHOTS))))
print(mmss(t), words, 'words', len(SHOTS),'shots')
