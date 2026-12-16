# MB long thumbnail: ElevenLabs bg (gemini-3.1-flash-lite-image) + text in code. Usage: mk_thumb_v1.py BG OUT
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
F='/home/user/stromehll-projects/2d-history/shared/fonts/Anton.ttf'
bg=Image.open(sys.argv[1]).convert('RGB').resize((1280,714)); im=Image.new('RGB',(1280,720),(8,8,12)); im.paste(bg,(0,3))
d=ImageDraw.Draw(im)
def text(xy,s,size,fill,stroke=8,anchor='mm'):
    f=ImageFont.truetype(F,size); d.text(xy,s,font=f,fill=fill,stroke_width=stroke,stroke_fill=(0,0,0),anchor=anchor)
# yellow name bar
f=ImageFont.truetype(F,86); w=d.textlength('MRBEAST',font=f)
cx=1035; d.rounded_rectangle((cx-w/2-22,150,cx+w/2+22,262),12,fill=(255,214,10))
d.text((cx,206),'MRBEAST',font=f,fill=(10,10,10),anchor='mm')
text((cx,365),'23 YEARS',132,(255,255,255),10)
text((cx,490),'INSIDE',118,(255,60,50),9)
im.save(sys.argv[2],quality=92); im.resize((160,90)).save(sys.argv[2].replace('.jpg','_160.png'))
