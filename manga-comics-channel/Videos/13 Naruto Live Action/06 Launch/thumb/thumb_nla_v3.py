#!/usr/bin/env python3
"""v3 (Boruto-40 lessons): ONE big face (Naruto, vol.1 colour cover) + 2-3 words, no quote marks, readable at 160 px. Own film-set art behind; logo top-right."""
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageOps
V='/tmp/claude-0/nla'; W,H=1280,720
F='/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/Anton.ttf'
LOGO='/mnt/project-files/manga-comics-channel/00 Channel/Branding/01 Drafts v2/ska_logo_1024.png'
OUT=sys.argv[1] if len(sys.argv)>1 else 'NLA_thumb_ES_v3.jpg'
bg=Image.open(f'{V}/03 Frames/art/clapper.png').convert('L'); bg=ImageOps.colorize(ImageOps.autocontrast(bg),'#120400','#ff7a00',mid='#4a1600')
r=max(W/bg.width,H/bg.height); bg=bg.resize((int(bg.width*r)+1,int(bg.height*r)+1)).crop((0,0,W,H)).filter(ImageFilter.GaussianBlur(4)).convert('RGBA')
cov=Image.open(f'{V}/00 Source/pages/0001-001.png').convert('RGB'); w,h=cov.size
face=ImageEnhance.Contrast(ImageEnhance.Color(cov.crop((int(.26*w),int(.05*h),int(.76*w),int(.36*h)))).enhance(1.3)).enhance(1.1)
fh=H+40; fw=int(fh*face.width/face.height); face=face.resize((fw,fh),Image.LANCZOS)
m=Image.new('L',(fw,fh),255); md=ImageDraw.Draw(m)
for k in range(140): md.line([(fw-140+k,0),(fw-140+k,fh)],fill=int(255*(1-k/140)))
bg.paste(face,(-40,-20),m)
c=bg.convert('RGB'); d=ImageDraw.Draw(c)
def big(t,y,size,col,xr=W-40):
    f=ImageFont.truetype(F,size); tw=d.textlength(t,font=f); x=xr-tw
    d.text((x+7,y+9),t,font=f,fill='black',stroke_width=16,stroke_fill='black'); d.text((x,y),t,font=f,fill=col,stroke_width=12,stroke_fill='black')
big('¡ES',150,190,'white'); big('OFICIAL!',345,190,'#ffd400')
f2=ImageFont.truetype(F,64); t='LIVE ACTION'; tw=d.textlength(t,font=f2)
d.rounded_rectangle((W-tw-90,592,W-40,682),14,fill='#e3262e',outline='white',width=5); d.text((W-tw-65,598),t,font=f2,fill='white')
lg=Image.open(LOGO).convert('RGBA'); sz=int(H*0.14); lg=lg.resize((sz,sz),Image.LANCZOS); c.paste(lg,(W-sz-25,20),lg)
c.save(OUT,quality=92); c.resize((160,90),Image.LANCZOS).save(OUT.replace('.jpg','_160.png')); print('ok',OUT)
