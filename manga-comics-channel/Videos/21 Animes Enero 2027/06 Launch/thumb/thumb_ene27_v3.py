# ENE27 thumbnail v3 (v2 + Saitama crop clears the Japanese caption, no edge glow strip) (18 Dec 2026), in-house (ElevenLabs connector expired / credits out): official OPM S3P2 PV2 frames,
# Saitama calm (left) vs Garou monster grin (right), diagonal yellow split, red chip "TOP 10 ANIME ENERO 2027", one line "¡SAITAMA VUELVE!", logo top-right.
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
import os
H=os.path.dirname(os.path.abspath(__file__)); F='/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/Anton.ttf'
LOGO='/mnt/project-files/manga-comics-channel/00 Channel/Branding/01 Drafts v2/ska_logo_1024.png'
W,Hh=1280,720
sa=Image.open(f'{H}/src_opm_90.0.png').convert('RGB').crop((590,40,590+780,40+878)).resize((640,720),Image.LANCZOS)
ga=Image.open(f'{H}/src_opm_87.4.png').convert('RGB').crop((600,0,600+700,788)).resize((640,720),Image.LANCZOS)
sa=ImageEnhance.Contrast(ImageEnhance.Color(sa).enhance(1.3)).enhance(1.15); ga=ImageEnhance.Contrast(ImageEnhance.Color(ga).enhance(1.35)).enhance(1.2)
im=Image.new('RGB',(W,Hh)); im.paste(sa,(0,0))
m=Image.new('L',(760,Hh),0); ImageDraw.Draw(m).polygon([(160,0),(760,0),(760,Hh),(0,Hh)],fill=255)
g2=Image.new('RGB',(760,Hh)); g2.paste(ga,(120,0)); im.paste(g2,(W-760,0),m)
# red/orange rim glow on Garou side
glow=Image.new('RGB',(W,Hh),(255,60,20)); gm=Image.new('L',(W,Hh),0); ImageDraw.Draw(gm).rectangle((W-90,0,W,Hh),fill=0); im.paste(glow,(0,0),gm)
d=ImageDraw.Draw(im); d.line([(W-760+160,0),(W-760,Hh)],fill='#ffd23d',width=12)
f1=ImageFont.truetype(F,124); f2=ImageFont.truetype(F,54)
s1='¡SAITAMA VUELVE!'; tw=d.textlength(s1,font=f1)
d.text(((W-tw)/2,560),s1,font=f1,fill='white',stroke_width=10,stroke_fill='black')
s2='TOP 10 ANIME · ENERO 2027'; tw2=d.textlength(s2,font=f2); d.rectangle((30,26,30+tw2+30,98),fill='#e3262e'); d.text((45,30),s2,font=f2,fill='white')
lg=Image.open(LOGO).convert('RGBA').resize((110,110)); im.paste(lg,(W-130,20),lg)
im.save(f'{H}/ENE27_thumb_ES_v3.jpg',quality=92); im.resize((168,94),Image.LANCZOS).save(f'{H}/ENE27_thumb_ES_v3_168.png')
