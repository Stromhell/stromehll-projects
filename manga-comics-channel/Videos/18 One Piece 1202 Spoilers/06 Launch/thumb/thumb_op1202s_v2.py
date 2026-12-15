# OP 1202 SPOILERS thumbnail v1: own colour art (Animagine, t1_thumb.png) full bleed + Imu face panel (1201 p18, older official page) tinted red on the right + one line.
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageOps, ImageChops
import os
H=os.path.dirname(os.path.abspath(__file__)); F='/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/Anton.ttf'
LOGO='/mnt/project-files/manga-comics-channel/00 Channel/Branding/01 Drafts v2/ska_logo_1024.png'
W,Hh=1280,720
a=Image.open(f'{H}/t1_thumb.png').convert('RGB'); r=W/a.width; a=a.resize((W,int(a.height*r)),Image.LANCZOS); a=a.crop((0,0,W,Hh))
a=ImageEnhance.Contrast(ImageEnhance.Color(a).enhance(1.3)).enhance(1.15)
p=Image.open('/tmp/claude-0/op/p1201/c1201-018.jpg').convert('L'); w,h=p.size
p=p.crop((int(0.47*w),int(0.69*h),int(0.80*w),int(0.99*h))); p=ImageOps.colorize(ImageOps.autocontrast(p),'#1a0000','#ffe9e0',mid='#d1121f')
ph=600; p=p.resize((int(p.width*ph/p.height),ph),Image.LANCZOS)
m=Image.new('L',p.size,0); ImageDraw.Draw(m).polygon([(70,0),(p.width,0),(p.width,ph),(0,ph)],fill=255)
x0=W-p.width+10; a.paste(p,(x0,0),m)
d=ImageDraw.Draw(a); d.line([(x0+70,0),(x0,ph)],fill='#ffd23d',width=10)
f1=ImageFont.truetype(F,150); f2=ImageFont.truetype(F,64)
def txt(xy,s,f,fill):
    for dx in range(-7,8,2):
        for dy in range(-7,8,2): d.text((xy[0]+dx,xy[1]+dy),s,font=f,fill='black')
    d.text(xy,s,font=f,fill=fill)
txt((40,520),'BROOK',f1,'#ffd23d'); bw=d.textlength('BROOK ',font=f1); txt((40+bw,520),'vs IMU',f1,'white')
d.rectangle((40,440,40+d.textlength('1202 SPOILERS',font=f2)+30,520),fill='#e3262e'); d.text((55,440),'1202 SPOILERS',font=f2,fill='white')
lg=Image.open(LOGO).convert('RGBA').resize((110,110)); a.paste(lg,(W-130,20),lg)
a.save(f'{H}/OP1202S_thumb_ES_v2.jpg',quality=92); a.resize((160,90),Image.LANCZOS).save(f'{H}/OP1202S_thumb_ES_v2_160.png')
