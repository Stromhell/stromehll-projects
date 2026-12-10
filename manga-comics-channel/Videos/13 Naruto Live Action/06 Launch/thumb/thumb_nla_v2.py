#!/usr/bin/env python3
"""NLA long thumb, in-house (ElevenLabs connector unavailable). Versus split: Naruto (vol.1 colour cover) vs Hiruzen (ch1 panel, gold duotone) on our own film-set art; one quote line; LIVE ACTION callout; logo."""
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageOps
V='/mnt/project-files/manga-comics-channel/Videos/13 Naruto Live Action'; W,H=1280,720
F='/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/Anton.ttf'
LOGO='/mnt/project-files/manga-comics-channel/00 Channel/Branding/01 Drafts v2/ska_logo_1024.png'
OUT=sys.argv[1] if len(sys.argv)>1 else 'NLA_thumb_ES_v1.jpg'
bg=Image.open(f'{V}/03 Frames/art/clapper.png').convert('L'); bg=ImageOps.colorize(ImageOps.autocontrast(bg),'#1a0600','#ff7a00',mid='#5a1d00')
r=max(W/bg.width,H/bg.height); bg=bg.resize((int(bg.width*r)+1,int(bg.height*r)+1)).crop((0,0,W,H)).filter(ImageFilter.GaussianBlur(2)).convert('RGBA')
def card(img,h,tilt,border='white'):
    w=int(h*img.width/img.height); img=img.resize((w,h),Image.LANCZOS)
    fr=Image.new('RGB',(w+20,h+20),border); fr.paste(img,(10,10)); fr=fr.convert('RGBA').rotate(tilt,expand=True,resample=Image.BICUBIC)
    sh=Image.new('RGBA',fr.size,(0,0,0,0)); sh.paste((0,0,0,210),mask=fr.split()[3]); return fr,sh.filter(ImageFilter.GaussianBlur(14))
cov=Image.open(f'{V}/00 Source/pages/0001-001.png').convert('RGB'); w,h=cov.size
nar=ImageEnhance.Color(cov.crop((int(.22*w),int(.02*h),int(.80*w),int(.40*h)))).enhance(1.25)
hz=Image.open(f'{V}/00 Source/pages/0001-043.png').convert('L'); w,h=hz.size
hz=ImageOps.colorize(ImageOps.autocontrast(hz.crop((int(.30*w),int(.68*h),int(.62*w),int(.87*h))),cutoff=1),'#2a1200','#ffd23d',mid='#b86a00')
for img,x,y,hh,t in ((nar,18,30,500,-3),(hz,690,135,320,4)):
    fr,sh=card(img,hh,t); bg.alpha_composite(sh,(x+10,y+14)); bg.alpha_composite(fr,(x,y))
c=bg.convert('RGB'); d=ImageDraw.Draw(c)
# VS burst
d.polygon([(585,300),(660,300),(660,270),(715,330),(660,390),(660,360),(585,360)],fill='#ffd400',outline='black',width=6)
f3=ImageFont.truetype(F,50); t3='¿EL DE SHŌGUN?'; d.rectangle((740,420,740+d.textlength(t3,font=f3)+30,490),fill='black'); d.text((755,425),t3,font=f3,fill='white')
# callout
f2=ImageFont.truetype(F,56); t='LIVE ACTION'; tw=d.textlength(t,font=f2)
d.rounded_rectangle((690,30,690+tw+40,110),12,fill='#e3262e',outline='white',width=4); d.text((710,36),t,font=f2,fill='white')
# bottom gradient + quote
g=Image.new('L',(1,H)); [g.putpixel((0,yy),int(225*max(0,(yy-H*0.55)/(H*0.45)))) for yy in range(H)]
c.paste(Image.new('RGB',(W,H),'black'),(0,0),g.resize((W,H)))
q='"¡YA ES OFICIAL!"'; size=150
while True:
    f=ImageFont.truetype(F,size)
    if d.textlength(q,font=f)<W*0.9: break
    size-=6
tw=d.textlength(q,font=f); x=(W-tw)/2; y=H-size-48
for wd in q.split(' '):
    s=wd+' '; col='#ffd400' if 'OFICIAL' in wd else 'white'
    d.text((x+6,y+8),s,font=f,fill='black',stroke_width=16,stroke_fill='black'); d.text((x,y),s,font=f,fill=col,stroke_width=12,stroke_fill='black'); x+=d.textlength(s,font=f)
lg=Image.open(LOGO).convert('RGBA'); sz=int(H*0.14); lg=lg.resize((sz,sz),Image.LANCZOS); c.paste(lg,(W-sz-25,25),lg)
c.save(OUT,quality=92); c.resize((160,90),Image.LANCZOS).save(OUT.replace('.jpg','_160.png')); print('ok',OUT)
