#!/usr/bin/env python3
"""NST thumb v2 (tighter face crop, bigger words): ONE big face (Naruto, ch38 p5 close-up, orange-tinted) on blurred Daikokuten cubes (ch38 p2), 1 word + badge, logo top-right. Readable at 160 px."""
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageOps
V='/tmp/nst/V'; W,H=1280,720
F='/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/Anton.ttf'
LOGO='/mnt/project-files/manga-comics-channel/00 Channel/Branding/01 Drafts v2/ska_logo_1024.png'
OUT=sys.argv[1] if len(sys.argv)>1 else f'{V}/06 Launch/thumb/NST_thumb_ES_v2.jpg'
WORD=sys.argv[2] if len(sys.argv)>2 else '¿VOLVERÁ?'; BADGE=sys.argv[3] if len(sys.argv)>3 else 'SELLADO POR KAWAKI'
p2=Image.open(f'{V}/00 Source/pages/0038-002.png').convert('L'); w,h=p2.size
cubes=p2.crop((int(.17*w),int(.37*h),int(.98*w),int(.95*h)))
bg=ImageOps.colorize(ImageOps.autocontrast(cubes),'#05030f','#5b3cff',mid='#1a1040')
r=max(W/bg.width,H/bg.height); bg=bg.resize((int(bg.width*r)+1,int(bg.height*r)+1)).crop((0,0,W,H)).filter(ImageFilter.GaussianBlur(5))
p5=Image.open(f'{V}/00 Source/pages/0038-005.png').convert('L'); w,h=p5.size
face=p5.crop((int(.47*w),int(.69*h),int(.93*w),int(.955*h)))
face=ImageOps.autocontrast(face); face=ImageOps.colorize(face,'#1a0600','#ffe2b0',mid='#ff7a1a')
fh=H; fw=int(fh*face.width/face.height); face=face.resize((fw,fh),Image.LANCZOS).filter(ImageFilter.UnsharpMask(3,160,2))
m=Image.new('L',(fw,fh),255); md=ImageDraw.Draw(m)
for k in range(160): md.line([(fw-160+k,0),(fw-160+k,fh)],fill=int(255*(1-k/160)))
glow=Image.new('RGB',(W,H),'#ff7a1a'); gm=Image.new('L',(W,H),0); ImageDraw.Draw(gm).rectangle((0,0,fw-60,H),fill=140); gm=gm.filter(ImageFilter.GaussianBlur(40))
bg=Image.composite(glow,bg,gm); bg.paste(face,(-30,0),m)
c=bg; d=ImageDraw.Draw(c)
def big(t,y,size,col,xr=W-40):
    f=ImageFont.truetype(F,size); tw=d.textlength(t,font=f)
    while tw>W-fw+60 and size>60: size-=8; f=ImageFont.truetype(F,size); tw=d.textlength(t,font=f)
    x=xr-tw; d.text((x+7,y+9),t,font=f,fill='black',stroke_width=16,stroke_fill='black'); d.text((x,y),t,font=f,fill=col,stroke_width=12,stroke_fill='black')
big('NARUTO',120,170,'white'); big(WORD,300,190,'#ffd400')
f2=ImageFont.truetype(F,52); tw=d.textlength(BADGE,font=f2)
d.rounded_rectangle((W-tw-90,560,W-40,640),14,fill='#e3262e',outline='white',width=5); d.text((W-tw-65,566),BADGE,font=f2,fill='white')
lg=Image.open(LOGO).convert('RGBA'); sz=int(H*0.14); lg=lg.resize((sz,sz),Image.LANCZOS); c.paste(lg,(W-sz-25,20),lg)
c.save(OUT,quality=92); c.resize((160,90),Image.LANCZOS).save(OUT.replace('.jpg','_160.png')); print('ok',OUT)
