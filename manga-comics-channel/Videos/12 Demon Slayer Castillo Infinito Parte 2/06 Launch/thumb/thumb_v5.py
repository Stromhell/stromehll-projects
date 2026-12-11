# Thumbnail v5 (viral-gate lessons 10 Dec: ONE big face + 2-3 words, readable at 160 px): Kokushibo's six-eye face full right,
# red neon grade, 2 huge words left, small series badge, mascot top-right.
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops
import os, sys
P='/tmp/ds/pages'; F='/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/Anton.ttf'
OUT=os.path.dirname(os.path.abspath(__file__)); W,H=1280,720
PG=os.environ.get('PG','c165-006'); BOX=tuple(float(x) for x in os.environ.get('BOX','0.28,0.0,0.68,0.44').split(','))
im=Image.open(f'{P}/{PG}.jpg').convert('RGB'); w,h=im.size; im=im.crop((int(BOX[0]*w),int(BOX[1]*h),int(BOX[2]*w),int(BOX[3]*h)))
FW=820; r=max(FW/im.width,H/im.height); im=im.resize((int(im.width*r)+1,int(im.height*r)+1),Image.LANCZOS); x=(im.width-FW)//2; im=im.crop((x,0,x+FW,H))
im=ImageEnhance.Contrast(im).enhance(1.35); im=Image.blend(im,ImageChops.multiply(im,Image.new('RGB',im.size,'#ff2a2a')),0.55)
im=ImageChops.screen(im,ImageEnhance.Brightness(im.filter(ImageFilter.GaussianBlur(16))).enhance(0.4))
c=Image.new('RGB',(W,H),'#120004'); m=Image.new('L',(FW,H),255); d=ImageDraw.Draw(m)
for i in range(160): d.line([(i,0),(i,H)],fill=int(255*i/160))
c.paste(im,(W-FW,0),m)
rim=Image.new('RGB',(W,H),'black'); ImageDraw.Draw(rim).rectangle((W-40,0,W,H),fill='#ff1030'); c=ImageChops.screen(c,rim.filter(ImageFilter.GaussianBlur(60)))
dr=ImageDraw.Draw(c); words=os.environ.get('WORDS','¿SALDRÁ\nESTO?').split('\n'); f=ImageFont.truetype(F,int(os.environ.get('FS','170')))
y=int(os.environ.get('Y','150'))
for k,t in enumerate(words):
    col='#ffd23d' if k==len(words)-1 else 'white'
    dr.text((40+6,y+8),t,font=f,fill='black',stroke_width=16,stroke_fill='black'); dr.text((40,y),t,font=f,fill=col,stroke_width=12,stroke_fill='black'); y+=int(f.size*1.08)
bf=ImageFont.truetype(F,46); t=os.environ.get('BADGE','CASTILLO INFINITO 2'); tw=dr.textlength(t,font=bf)
dr.rectangle((28,28,28+tw+32,28+70),fill='#e3262e'); dr.text((44,34),t,font=bf,fill='white')
lg=Image.open(os.environ['LOGO']).convert('RGBA'); sz=int(H*0.2); lg=lg.resize((sz,sz),Image.LANCZOS); c.paste(lg,(W-sz-int(W*0.03),int(H*0.03)),lg)
n=sys.argv[1]; c.save(f'{OUT}/DSIC2_thumb_ES_{n}.jpg',quality=92); c.resize((160,90),Image.LANCZOS).save(f'{OUT}/DSIC2_thumb_ES_{n}_160.png')
print('ok')
