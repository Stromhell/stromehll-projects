# BO40P2 thumbnail v1 (18 Dec 2026): in-house. Own Animagine art: horned possessed boy (b1) left, shocked girl with glasses (b2) right,
# diagonal red split, chip "BORUTO 40 SPOILERS", one line "¡ATACÓ A SARADA!" with the name highlighted, logo top-right.
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
import os
H=os.path.dirname(os.path.abspath(__file__)); A=os.path.join(H,'../../03 Frames/art'); F='/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/Anton.ttf'
LOGO='/mnt/project-files/manga-comics-channel/00 Channel/Branding/01 Drafts v2/ska_logo_1024.png'
W,Hh=1280,720
a=Image.open(f'{A}/b1_horn.png').convert('RGB'); a=a.resize((int(a.width*Hh*1.15/a.height),int(Hh*1.15)),Image.LANCZOS); a=a.crop((260,40,260+W,40+Hh))
b=Image.open(f'{A}/b2_glasses_shock.png').convert('RGB'); b=b.resize((int(b.width*Hh*1.1/b.height),int(Hh*1.1)),Image.LANCZOS); b=b.crop((330,20,330+600,20+Hh))
a=ImageEnhance.Contrast(ImageEnhance.Color(a).enhance(1.3)).enhance(1.15); b=ImageEnhance.Contrast(ImageEnhance.Color(b).enhance(1.25)).enhance(1.1)
m=Image.new('L',(600,Hh),0); ImageDraw.Draw(m).polygon([(130,0),(600,0),(600,Hh),(0,Hh)],fill=255)
x0=W-600; a.paste(b,(x0,0),m)
d=ImageDraw.Draw(a); d.line([(x0+130,0),(x0,Hh)],fill='#e3262e',width=14)
f1=ImageFont.truetype(F,122); f2=ImageFont.truetype(F,56)
def txt(xy,s,f,fill): d.text(xy,s,font=f,fill=fill,stroke_width=9,stroke_fill='black')
x=34; y=560
for word,col in [('¡ATACÓ A ','white'),('SARADA!','#ffd23d')]:
    txt((x,y),word,f1,col); x+=d.textlength(word,font=f1)
tw=d.textlength('BORUTO 40 SPOILERS',font=f2); d.rectangle((36,482,36+tw+30,556),fill='#e3262e'); d.text((51,486),'BORUTO 40 SPOILERS',font=f2,fill='white')
lg=Image.open(LOGO).convert('RGBA').resize((110,110)); a.paste(lg,(W-130,20),lg)
a.save(f'{H}/BO40P2_thumb_ES_v1.jpg',quality=92); a.resize((168,94),Image.LANCZOS).save(f'{H}/BO40P2_thumb_ES_v1_168.png')
