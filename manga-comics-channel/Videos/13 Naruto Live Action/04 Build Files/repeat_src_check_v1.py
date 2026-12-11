# gate v7: perceptual-hash check of every shot's source crop; counts pairs with dHash distance <=6 (excluding art/gif not yet present)
import json,sys,os
from PIL import Image
S=json.load(open(sys.argv[1]))['shots']; H=[]
def dh(im):
    im=im.convert('L').resize((17,16)); p=list(im.getdata()); return [p[r*17+c]>p[r*17+c+1] for r in range(16) for c in range(16)]
for i,s in enumerate(S):
    if not os.path.exists(s['img']) or s['img'].endswith('.gif'): H.append(None); continue
    im=Image.open(s['img']); c=s.get('crop')
    if c: W,Hh=im.size; im=im.crop((int(c[0]*W),int(c[1]*Hh),int((c[0]+c[2])*W),int((c[1]+c[3])*Hh)))
    H.append(dh(im))
rep=[(i,j,sum(a!=b for a,b in zip(H[i],H[j]))) for i in range(len(H)) for j in range(i+1,len(H)) if H[i] and H[j] and sum(a!=b for a,b in zip(H[i],H[j]))<=20]
print('shots',len(S),'missing',sum(h is None for h in H),'repeat_pairs',len(rep)); [print(r) for r in rep]
