import sys, html; sys.path.insert(0,'../01 Script'); from shots17 import SHOTS
e=html.escape
ACTN={0:'Cold open: Boston, 1920',1:'1. The Stamp That Fooled Boston',2:'2. The Phone Room',3:'3. The Most Trusted Man on Wall Street',4:'4. The Spy Network',5:'5. One Drop of Blood',6:"6. The Country's Piggy Bank",7:'7. The Back Door',8:'8. The Bank She Secretly Owned',9:'Your Wallet',10:'Ending: step out of the line'}
SETN={'boston17':'Boston 1920 street + Ponzi office (new)','machine17':'The Scam Machine (new)','newsroom17':'Newsroom (new)','phoneroom17':'1990s phone room (new)','courthouse17':'Courthouse (new)','madoffoffice17':'Madoff office (new)','harrydesk17':"Markopolos' desk (new)",'galleon17':'Hedge fund office (new)','fbivan17':'FBI van (new)','theranoslab17':'Palo Alto lab (new)','kl17':'Kuala Lumpur (new)','yacht17':'Superyacht montage (new)','ftx17':'Bahamas crypto office (new)','saigon17':'Saigon street + bank (new)','wallet17':'Stromi desk','phone17':'2026 bench (new)'}
WHO={'N':'Narrator','CHARLES':'Ponzi','GUS':'Gus','DOT':'Dot','PIP':'Pip','BROKER':'Broker','BERNIE':'Bernie','HARRY':'Harry','CLERK':'Clerk','AGENT':'Agent','AGENT2':'Agent 2','LIZ':'Elizabeth','INVESTOR':'Investor','SAM':'Sam','STROMI':'Stromi'}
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
open('Scams-storyboard-v1.html','w').write(tpl.replace('%NAV%',nav).replace('%BODY%','\n'.join(out)).replace('%LEN%',mmss(t)).replace('%N%',str(len(SHOTS))))
print(mmss(t), words, 'words', len(SHOTS),'shots')
