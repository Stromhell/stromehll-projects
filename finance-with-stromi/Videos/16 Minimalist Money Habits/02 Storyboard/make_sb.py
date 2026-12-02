import sys, html; sys.path.insert(0,'../01 Script'); from shots16 import SHOTS
e=html.escape
ACTN={0:'Cold open: payday, 5 pm',1:'Suspect 1. The Price Tag',2:'Suspect 2. The Replacement Reflex',3:'Suspect 3. The Multiplier',4:'Suspect 4. The Upgrade Itch',5:'Suspect 5. The One-Click Gremlin',6:'Suspect 6. The Leftovers Lie',7:'Suspect 7. The Zombies',8:'Suspect 8. The Future-Self Salesman',9:'Case Closed: The Gap',10:'Your Wallet + ending'}
SETN={'flat16':"Wendell's flat (new)",'office16':"Mabel's detective office (new)",'carlot16':'Car lot (new)','spare16':'Spare room (new)','diderot16':"Diderot's study, Paris 1769 (new)",'garage16':'Garage / bike shop (new)','phonestore16':'Phone store (new)','couch16':'Late-night sofa (new)','bank16':'Cartoon bank, valves + gauges (new)','crypt16':'Subscription crypt (new)','attic16':'Attic evidence room (new)','wallet16':'Stromi desk'}
WHO={'N':'Narrator','WENDELL':'Wendell','MABEL':'Mabel','PIP':'Pip','GUS':'Gus','DENIS':'Diderot','GREMLIN':'Gremlin','ZOMBIE':'Zombie','STROMI':'Stromi'}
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
open('Payday-Robbery-storyboard-v1.html','w').write(tpl.replace('%NAV%',nav).replace('%BODY%','\n'.join(out)).replace('%LEN%',mmss(t)).replace('%N%',str(len(SHOTS))))
print(mmss(t), words, 'words', len(SHOTS),'shots')
