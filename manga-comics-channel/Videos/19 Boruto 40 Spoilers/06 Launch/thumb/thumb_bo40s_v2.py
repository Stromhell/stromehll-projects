# BO40S thumbnail v2 (girl panel 640 wide, both eyes visible) (16 Dec 2026): in-house (ElevenLabs out of credits). Own Animagine art: Boruto-like boy (t1) left, girl in tears (t2) right,
# diagonal yellow split, red chip "BORUTO 40 SPOILERS", one line "¡PERDIÓ EL BRAZO!", logo top-right.
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
import os
H=os.path.dirname(os.path.abspath(__file__)); F='/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/Anton.ttf'
LOGO='/mnt/project-files/manga-comics-channel/00 Channel/Branding/01 Drafts v2/ska_logo_1024.png'
W,Hh=1280,720
a=Image.open(f'{H}/t1_thumb.png').convert('RGB'); a=a.resize((int(a.width*Hh/a.height),Hh),Image.LANCZOS).crop((120,0,120+W,Hh))
b=Image.open(f'{H}/t2_thumb.png').convert('RGB'); b=b.resize((int(b.width*Hh/b.height),Hh),Image.LANCZOS); b=b.crop((200,0,200+640,Hh))
a=ImageEnhance.Contrast(ImageEnhance.Color(a).enhance(1.25)).enhance(1.1); b=ImageEnhance.Contrast(ImageEnhance.Color(b).enhance(1.2)).enhance(1.1)
m=Image.new('L',(640,Hh),0); ImageDraw.Draw(m).polygon([(130,0),(640,0),(640,Hh),(0,Hh)],fill=255)
x0=W-640; a.paste(b,(x0,0),m)
d=ImageDraw.Draw(a); d.line([(x0+130,0),(x0,Hh)],fill='#ffd23d',width=12)
f1=ImageFont.truetype(F,128); f2=ImageFont.truetype(F,58)
def txt(xy,s,f,fill):
    d.text(xy,s,font=f,fill=fill,stroke_width=9,stroke_fill='black')
txt((36,548),'¡PERDIÓ EL BRAZO!',f1,'#ffd23d')
tw=d.textlength('BORUTO 40 SPOILERS',font=f2); d.rectangle((36,470,36+tw+30,546),fill='#e3262e'); d.text((51,474),'BORUTO 40 SPOILERS',font=f2,fill='white')
lg=Image.open(LOGO).convert('RGBA').resize((110,110)); a.paste(lg,(W-130,20),lg)
a.save(f'{H}/BO40S_thumb_ES_v2.jpg',quality=92); a.resize((160,90),Image.LANCZOS).save(f'{H}/BO40S_thumb_ES_v2_160.png')
