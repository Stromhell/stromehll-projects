# Thumbnail v5 (packaging guide v1): versus split Tanjiro (vol 10 cover, cyan neon) vs Muzan (vol 22 cover, red neon),
# huge faces, glow aura + rim light paint-over, quote "ESTO ES EL FIN" bottom centre, logo top-right, bottom-right clear.
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageChops
import os, sys
P='/tmp/ds/pages'; F='/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/Anton.ttf'
BR='/mnt/project-files/manga-comics-channel/00 Channel/Branding/01 Drafts v2/ska_logo_1024.png'
OUT=os.path.dirname(os.path.abspath(__file__)); W,H=1280,720
L_BOX=tuple(float(x) for x in os.environ.get('LBOX','0.12,0.06,0.80,0.40').split(','))
R_BOX=tuple(float(x) for x in os.environ.get('RBOX','0.30,0.02,0.98,0.36').split(','))
def crop(f,box,size):
    im=Image.open(f'{P}/{f}.jpg').convert('RGB'); w,h=im.size
    im=im.crop((int(box[0]*w),int(box[1]*h),int(box[2]*w),int(box[3]*h)))
    r=max(size[0]/im.width,size[1]/im.height); im=im.resize((int(im.width*r)+1,int(im.height*r)+1),Image.LANCZOS)
    x=(im.width-size[0])//2; y=(im.height-size[1])//2; return im.crop((x,y,x+size[0],y+size[1]))
def grade(im,tint,amt):
    im=ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(1.45)).enhance(1.2)
    glow=im.filter(ImageFilter.GaussianBlur(18)); im=ImageChops.screen(im,ImageEnhance.Brightness(glow).enhance(0.35))
    return Image.blend(im,ImageChops.multiply(im,Image.new('RGB',im.size,tint)),amt)
a=grade(crop(os.environ.get('LP','c165-002'),L_BOX,(700,H)),'#ff2a2a',0.5)
b=grade(crop(os.environ.get('RP','c178-014'),R_BOX,(700,H)),'#ffd23d',0.3)
c=Image.new('RGB',(W,H),'black'); c.paste(b,(W-700,0))
m=Image.new('L',(W,H),0); ImageDraw.Draw(m).polygon([(0,0),(700,0),(580,H),(0,H)],fill=255); c.paste(a.crop((0,0,700,H)).resize((700,H)),(0,0),m.crop((0,0,700,H)))
# neon seam: cyan/red glow along the diagonal
s=Image.new('RGB',(W,H),'black'); d=ImageDraw.Draw(s); d.line([(700,0),(580,H)],fill='#00e5ff',width=16); d.line([(712,0),(592,H)],fill='#ff1f3d',width=16)
c=ImageChops.screen(c,s.filter(ImageFilter.GaussianBlur(14))); c=ImageChops.screen(c,s.filter(ImageFilter.GaussianBlur(3)))
# edge rim lights
rim=Image.new('RGB',(W,H),'black'); d=ImageDraw.Draw(rim); d.rectangle((0,0,40,H),fill='#00b8ff'); d.rectangle((W-40,0,W,H),fill='#ff1030')
c=ImageChops.screen(c,ImageEnhance.Brightness(rim.filter(ImageFilter.GaussianBlur(60))).enhance(0.9))
# vignette bottom for quote
g=Image.new('L',(1,H)); [g.putpixel((0,y),int(200*max(0,(y-H*0.62)/(H*0.38)))) for y in range(H)]
c.paste(Image.new('RGB',(W,H),'black'),(0,0),g.resize((W,H)))
dr=ImageDraw.Draw(c); q=os.environ.get('QUOTE','"ESTO ES EL FIN"'); f=ImageFont.truetype(F,118)
tw=dr.textlength(q,font=f); x=max(20,(W-tw)/2-60); y=H-180
dr.text((x+6,y+8),q,font=f,fill='black',stroke_width=14,stroke_fill='black'); dr.text((x,y),q,font=f,fill='white',stroke_width=12,stroke_fill='black')
lg=Image.open(os.environ.get('LOGO',BR)).convert('RGBA'); sz=int(H*float(os.environ.get('LOGOSZ','0.15'))); lg=lg.resize((sz,sz),Image.LANCZOS); c.paste(lg,(W-sz-int(W*0.035),int(H*0.035)),lg)
n=sys.argv[1] if len(sys.argv)>1 else 'v5'
c.save(f'{OUT}/DSIC2_thumb_ES_{n}.jpg',quality=92); c.resize((160,90),Image.LANCZOS).save(f'{OUT}/DSIC2_thumb_ES_{n}_160.png')
# v1 extras: arrow to the flute + corner callout
c=Image.open(f'{OUT}/DSIC2_thumb_ES_{n}.jpg'); dr=ImageDraw.Draw(c)
ax=[int(v) for v in os.environ.get('ARROW','1000,430,930,330').split(',')]
dr.line(ax,fill='#ff1f3d',width=22); import math
ang=math.atan2(ax[3]-ax[1],ax[2]-ax[0]); hx,hy=ax[2],ax[3]
dr.polygon([(hx+40*math.cos(ang),hy+40*math.sin(ang)),(hx+40*math.cos(ang+2.4),hy+40*math.sin(ang+2.4)),(hx+40*math.cos(ang-2.4),hy+40*math.sin(ang-2.4))],fill='#ff1f3d')
cf=ImageFont.truetype(F,54); t=os.environ.get('CALL','JUMP FESTA 20 DIC'); tw=dr.textlength(t,font=cf)
dr.rectangle((24,24,24+tw+36,24+84),fill='#e3262e'); dr.text((42,30),t,font=cf,fill='white')
c.save(f'{OUT}/DSIC2_thumb_ES_{n}.jpg',quality=92); c.resize((160,90),Image.LANCZOS).save(f'{OUT}/DSIC2_thumb_ES_{n}_160.png')
# v4: small label by the arrow
lab=os.environ.get('LABEL')
if lab:
    c=Image.open(f'{OUT}/DSIC2_thumb_ES_{n}.jpg'); dr=ImageDraw.Draw(c); lf=ImageFont.truetype(F,52); lx,ly=[int(v) for v in os.environ.get('LABXY','1040,300').split(',')]
    tw=dr.textlength(lab,font=lf); dr.rectangle((lx-12,ly-6,lx+tw+12,ly+66),fill='#ff1f3d'); dr.text((lx,ly),lab,font=lf,fill='white')
    c.save(f'{OUT}/DSIC2_thumb_ES_{n}.jpg',quality=92); c.resize((160,90),Image.LANCZOS).save(f'{OUT}/DSIC2_thumb_ES_{n}_160.png')
