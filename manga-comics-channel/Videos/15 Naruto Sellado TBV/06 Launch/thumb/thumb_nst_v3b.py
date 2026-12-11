#!/usr/bin/env python3
"""NST thumb v3b (no overlaps: text lower, badge inside the Kawaki frame). v3 (viral panel 11 Dec: show Kawaki + the cubes, more contrast): sealed Naruto (eyes closed, ch38 p4) big on the left in orange,
Kawaki's face (ch38 p6) bottom-right in a red frame, Daikokuten cubes glowing behind, NARUTO / ¿VOLVERÁ? + badge, logo top-right."""
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps
V='/tmp/nst/V'; W,H=1280,720
F='/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/Anton.ttf'
LOGO='/mnt/project-files/manga-comics-channel/00 Channel/Branding/01 Drafts v2/ska_logo_1024.png'
OUT=sys.argv[1] if len(sys.argv)>1 else f'{V}/06 Launch/thumb/NST_thumb_ES_v3b.jpg'
def crop(p,b): im=Image.open(f'{V}/00 Source/pages/{p}.png').convert('L'); w,h=im.size; return im.crop((int(b[0]*w),int(b[1]*h),int(b[2]*w),int(b[3]*h)))
cubes=crop('0038-002',(.3,.42,.98,.95))
bg=ImageOps.colorize(ImageOps.autocontrast(cubes),'#0a0418','#ff8a1e',mid='#6a2cff')
r=max(W/bg.width,H/bg.height); bg=bg.resize((int(bg.width*r)+1,int(bg.height*r)+1)).crop((0,0,W,H)).filter(ImageFilter.GaussianBlur(3))
nar=ImageOps.autocontrast(crop('0038-004',(.055,.445,.265,.76)),cutoff=1); nar=ImageOps.colorize(nar,'#140400','#fff1d6',mid='#ff7a1a')
fh=H; fw=int(fh*nar.width/nar.height); nar=nar.resize((fw,fh),Image.LANCZOS).filter(ImageFilter.UnsharpMask(3,170,2))
m=Image.new('L',(fw,fh),255); md=ImageDraw.Draw(m)
for k in range(120): md.line([(fw-120+k,0),(fw-120+k,fh)],fill=int(255*(1-k/120)))
bg.paste(nar,(0,0),m)
kaw=ImageOps.autocontrast(crop('0038-006',(.585,.8,.9,.94)),cutoff=1); kaw=ImageOps.colorize(kaw,'#08001a','#f2e8ff',mid='#8a5cff')
kw=420; kh=int(kw*kaw.height/kaw.width); kaw=kaw.resize((kw,kh),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2,150,2))
kx,ky=W-kw-30,H-kh-30; d=ImageDraw.Draw(bg); d.rectangle((kx-8,ky-8,kx+kw+8,ky+kh+8),fill='#e3262e'); bg.paste(kaw,(kx,ky))
def big(t,y,size,col,x0):
    f=ImageFont.truetype(F,size); tw=d.textlength(t,font=f)
    while tw>W-x0-40 and size>60: size-=8; f=ImageFont.truetype(F,size); tw=d.textlength(t,font=f)
    x=W-40-tw; d.text((x+7,y+9),t,font=f,fill='black',stroke_width=16,stroke_fill='black'); d.text((x,y),t,font=f,fill=col,stroke_width=12,stroke_fill='black')
x0=fw-90; big('NARUTO',105,140,'white',x0); big('¿VOLVERÁ?',245,150,'#ffd400',x0)
f2=ImageFont.truetype(F,44); B='SELLADO POR KAWAKI'; tw=d.textlength(B,font=f2)
by=ky+kh-70; d.rounded_rectangle((kx+kw/2-tw/2-22,by,kx+kw/2+tw/2+22,by+60),12,fill='#e3262e',outline='white',width=4); d.text((kx+kw/2-tw/2,by+4),B,font=f2,fill='white')
lg=Image.open(LOGO).convert('RGBA'); sz=int(H*0.12); lg=lg.resize((sz,sz),Image.LANCZOS); bg.paste(lg,(fw-40-sz//2 if False else 20,H-sz-20),lg) if False else bg.paste(lg,(W-sz-20,20),lg)
bg.save(OUT,quality=92); bg.resize((160,90),Image.LANCZOS).save(OUT.replace('.jpg','_160.png')); print('ok',OUT)
