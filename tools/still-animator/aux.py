# aux.py: per painting -> depth, subject mask, inpainted background plate, eye boxes
import os,sys,json,numpy as np,cv2,torch
from PIL import Image
torch.set_num_threads(1)
from transformers import pipeline
from rembg import remove,new_session
SRC='/tmp/gk/art';OUT='/tmp/p10/build/art'
dp=pipeline('depth-estimation',model='depth-anything/Depth-Anything-V2-Small-hf')
ses=new_session('u2net')
meta=json.load(open('/tmp/an/meta.json')) if os.path.exists('/tmp/an/meta.json') else {}
names=sorted(f[:-4] for f in os.listdir(SRC) if f.endswith('.png'))
if len(sys.argv)>1: names=sys.argv[1:]
for n in names:
    if n in meta and os.path.exists(f'{OUT}/{n}_x.png'): continue
    im=Image.open(f'{SRC}/{n}.png').convert('RGB');W,H=im.size
    d=np.array(dp(im)['depth'].resize((W,H))).astype(np.float32);d=(d-d.min())/(d.max()-d.min()+1e-6)
    m=np.array(remove(im,session=ses,only_mask=True)).astype(np.float32)/255
    # keep mask only where reasonably near; soften
    m=cv2.GaussianBlur(m,(0,0),2.0)
    cov=float((m>0.5).mean())
    use=1 if 0.02<cov<0.62 else 0
    if not use: m[:]=0
    rgb=np.array(im)
    # background plate: inpaint behind subject
    mk=(cv2.dilate((m>0.15).astype(np.uint8),np.ones((25,25),np.uint8))*255)
    if use:
        small=cv2.resize(rgb,(W//2,H//2));ms=cv2.resize(mk,(W//2,H//2),interpolation=cv2.INTER_NEAREST)
        bg=cv2.inpaint(small,ms,9,cv2.INPAINT_TELEA);bg=cv2.resize(bg,(W,H),interpolation=cv2.INTER_CUBIC)
        a=cv2.GaussianBlur(mk.astype(np.float32)/255,(0,0),6)[...,None]
        bgp=(rgb*(1-a)+cv2.GaussianBlur(bg,(0,0),3)*a).astype(np.uint8)
        dbg=cv2.inpaint((d*255).astype(np.uint8),mk,9,cv2.INPAINT_TELEA).astype(np.float32)/255
    else: bgp=rgb;dbg=d
    Image.fromarray(bgp).save(f'{OUT}/{n}_p.jpg',quality=90)
    aux=np.dstack([d,m,dbg])
    Image.fromarray((aux*255).astype(np.uint8)).save(f'{OUT}/{n}_x.png')
    # eyes of the mascot: white round head -> dark blobs inside
    eyes=[]
    g=cv2.cvtColor(rgb,cv2.COLOR_RGB2GRAY);hsv=cv2.cvtColor(rgb,cv2.COLOR_RGB2HSV)
    white=((hsv[...,2]>225)&(hsv[...,1]<28)).astype(np.uint8)
    nlab,lab,st,cen=cv2.connectedComponentsWithStats(white,8)
    best=None
    for i in range(1,nlab):
        x,y,w,h,a=st[i]
        if a<1800 or w<50 or h<50: continue
        fill=a/(w*h);asp=w/h
        if 0.55<fill<0.9 and 0.75<asp<1.35:
            if best is None or a>best[4]: best=(x,y,w,h,a)
    if best:
        x,y,w,h,a=best
        roi=g[y:y+h,x:x+w];wm=cv2.morphologyEx(white[y:y+h,x:x+w],cv2.MORPH_CLOSE,np.ones((int(w*.35)|1,int(w*.35)|1),np.uint8))
        dark=((roi<90)&(wm>0)).astype(np.uint8)
        n2,l2,s2,c2=cv2.connectedComponentsWithStats(dark,8)
        cand=[]
        for j in range(1,n2):
            ex,ey,ew,eh,ea=s2[j]
            if ea<w*h*0.002 or ea>w*h*0.06: continue
            if eh<ew*0.5 or eh>ew*4: continue     # round/tall ovals only (skip mouths, brows)
            if not (0.2*h<ey+eh/2<0.7*h): continue
            cand.append((ea,ex+ew/2,ey+eh/2,ew,eh))
        cand.sort(reverse=True)
        # need a pair at similar height
        for i1 in range(len(cand)):
            for i2 in range(i1+1,len(cand)):
                a1,a2=cand[i1],cand[i2]
                if abs(a1[2]-a2[2])<0.12*h and 0.15*w<abs(a1[1]-a2[1])<0.75*w and 0.4<a1[0]/a2[0]<2.5:
                    eyes=[[ (x+e[1])/W,(y+e[2])/H,(e[3]/2+3)/W,(e[4]/2+3)/H ] for e in (a1,a2)];break
            if eyes: break
    lumL=float(g[:H//2,:W//3].mean());lumR=float(g[:H//2,2*W//3:].mean())
    # subject bbox
    if use:
        ys,xs=np.where(m>0.5);bb=[float(xs.min()/W),float(ys.min()/H),float(xs.max()/W),float(ys.max()/H)]
    else: bb=[0,0,1,1]
    meta[n]=dict(use=use,cov=round(cov,3),eyes=[[round(v,4) for v in e] for e in eyes],light=-1 if lumL>lumR+6 else (1 if lumR>lumL+6 else 0),bb=[round(v,3) for v in bb])
    json.dump(meta,open('/tmp/an/meta.json','w'));print(n,meta[n],flush=True)
