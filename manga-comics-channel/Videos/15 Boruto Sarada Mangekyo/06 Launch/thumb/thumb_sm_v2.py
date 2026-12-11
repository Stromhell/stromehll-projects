#!/usr/bin/env python3
"""Sarada Mangekyo long thumb v2 (Koji card without English balloons), in-house: huge Sarada face (TBV ch20 p41) with red glowing Mangekyo irises + black Ohirume sphere,
hooded Koji card (ch21 p36, red duotone), one line '¡LA DEJÓ MORIR!', logo top-right."""
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps
V='/mnt/project-files/manga-comics-channel/Videos/15 Boruto Sarada Mangekyo'; W,H=1280,720
F='/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/Anton.ttf'
LOGO='/mnt/project-files/manga-comics-channel/00 Channel/Branding/01 Drafts v2/ska_logo_1024.png'
OUT=sys.argv[1] if len(sys.argv)>1 else f'{V}/06 Launch/thumb/SM_thumb_ES_v2.jpg'
P=f'{V}/00 Source/pages_en/'
# background: deep red radial
bg=Image.new('RGB',(W,H),'#140000'); g=Image.radial_gradient('L').resize((W*2,H*2)).crop((W//2-200,H//2,W//2-200+W,H//2+H))
bg=Image.composite(Image.new('RGB',(W,H),'#140000'),Image.new('RGB',(W,H),'#b0101a'),g).convert('RGBA')
# Ohirume sphere behind face
sp=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(sp)
d.ellipse((90,40,560,510),fill=(0,0,0,255)); glow=sp.filter(ImageFilter.GaussianBlur(30)); bg.alpha_composite(Image.eval(glow,lambda v:v)); bg.alpha_composite(sp)
d2=ImageDraw.Draw(bg); d2.ellipse((90,40,560,510),outline=(255,60,60,255),width=5)
# face
pg=Image.open(P+'c0020-041.jpg').convert('L'); face=pg.crop((330,330,740,800))
face=ImageOps.colorize(ImageOps.autocontrast(face,cutoff=1),'#0a0000','#fff1ea',mid='#c9a79c').convert('RGBA')
fs=760/face.height; face=face.resize((int(face.width*fs),760),Image.LANCZOS)
# red irises (page eye centres (450,535),(583,597) -> face coords)
ir=Image.new('RGBA',face.size,(0,0,0,0)); di=ImageDraw.Draw(ir)
for ex,ey in ((450,535),(583,597)):
    cx,cy=(ex-330)*fs,(ey-330)*fs; r=27*fs
    di.ellipse((cx-r,cy-r,cx+r,cy+r),fill=(255,0,20,150))
face.alpha_composite(ir); gl=ir.filter(ImageFilter.GaussianBlur(18)); face.alpha_composite(gl)
mask=Image.new('L',face.size,255); ImageDraw.Draw(mask).rectangle((0,0,40,face.height),fill=0); mask=mask.filter(ImageFilter.GaussianBlur(25))
bg.paste(face,(W-face.width+40,-10),Image.composite(face.split()[3],Image.new('L',face.size,0),mask))
# rim glow on face edge
# Koji card
kj=Image.open(P+'c0021-036.jpg').convert('L').crop((556,62,742,428)); kj=ImageOps.colorize(ImageOps.autocontrast(kj),'#1a0000','#ffd0c0',mid='#8a1010')
kj=kj.resize((250,int(250*kj.height/kj.width))); fr=Image.new('RGB',(kj.width+14,kj.height+14),'white'); fr.paste(kj,(7,7))
fr=fr.convert('RGBA').rotate(-5,expand=True,resample=Image.BICUBIC); shd=Image.new('RGBA',fr.size,(0,0,0,0)); shd.paste((0,0,0,200),mask=fr.split()[3])
bg.alpha_composite(shd.filter(ImageFilter.GaussianBlur(12)),(70,70)); bg.alpha_composite(fr,(55,55))
c=bg.convert('RGB'); d=ImageDraw.Draw(c)
f2=ImageFont.truetype(F,46); t='KOJI'; d.rounded_rectangle((70,40,70+d.textlength(t,font=f2)+30,100),10,fill='black',outline='white',width=3); d.text((85,42),t,font=f2,fill='white')
# bottom gradient + one line
gr=Image.new('L',(1,H)); [gr.putpixel((0,yy),int(235*max(0,(yy-H*0.5)/(H*0.5)))) for yy in range(H)]
c.paste(Image.new('RGB',(W,H),'black'),(0,0),gr.resize((W,H)))
q='¡LA DEJÓ MORIR!'; size=170
while True:
    f=ImageFont.truetype(F,size)
    if d.textlength(q,font=f)<W*0.92: break
    size-=6
x=(W-d.textlength(q,font=f))/2; y=H-size-40
for wd in q.split(' '):
    s=wd+' '; col='#ff2a2a' if 'MORIR' in wd else 'white'
    d.text((x+6,y+8),s,font=f,fill='black',stroke_width=16,stroke_fill='black'); d.text((x,y),s,font=f,fill=col,stroke_width=12,stroke_fill='black'); x+=d.textlength(s,font=f)
lg=Image.open(LOGO).convert('RGBA'); sz=int(H*0.13); lg=lg.resize((sz,sz),Image.LANCZOS); c.paste(lg,(W-sz-22,22),lg)
c.save(OUT,quality=92); c.resize((160,90),Image.LANCZOS).save(OUT.replace('.jpg','_160.png')); print('ok',OUT)
