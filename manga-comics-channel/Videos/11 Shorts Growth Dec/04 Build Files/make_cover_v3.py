# Full-bleed Short cover v3: source frame filling 9:16 (zoomed), saturated, red slanted hook box, big series tag. usage: make_cover_v3.py SPEC ID T_SECONDS OUTDIR
import json,sys,subprocess
from PIL import Image,ImageDraw,ImageFont,ImageEnhance,ImageFilter
SPEC,ID,T,OUT=sys.argv[1:5]; s=[x for x in json.load(open(SPEC)) if x['id']==ID][0]
FONT='/mnt/project-files/manga-comics-channel/Tools/mangacut/fonts/Anton.ttf'
LOGO='/mnt/project-files/manga-comics-channel/00 Channel/Branding/01 Drafts v2/ska_logo_1024.png'
W,H=1080,1920; tmp=f'/tmp/ska/sh/{ID}/cv.png'
subprocess.run(['ffmpeg','-y','-v','error','-ss',T,'-i',s['src'],'-frames:v','1',tmp],check=True)
f=Image.open(tmp).convert('RGB'); f=f.crop((int(f.width*0.12),0,int(f.width*0.88),f.height))  # drop the long video's watermark edge
sc=H/f.height; f=f.resize((int(f.width*sc),H)); x0=(f.width-W)//2; f=f.crop((x0,0,x0+W,H))
f=ImageEnhance.Contrast(ImageEnhance.Color(f).enhance(1.4)).enhance(1.15).convert('RGBA')
g=Image.new('RGBA',(W,H),(0,0,0,0)); gd=ImageDraw.Draw(g)
for y in range(H):  # dark gradient top and bottom for text
    a=int(170*max(0,1-y/700)+190*max(0,(y-1300)/620)); gd.line([(0,y),(W,y)],fill=(0,0,0,min(230,a)))
f.alpha_composite(g); d=ImageDraw.Draw(f)
def fit(t,mw,sz):
    while max(ImageFont.truetype(FONT,sz).getlength(l) for l in t.split('\n'))>mw: sz-=4
    return sz
lines=s['hook'].split('\n'); sz=fit(s['hook'],960,170); lh=sz*1.12; cy=330
top=cy-lh*0.72; bot=cy+(len(lines)-1)*lh+lh*0.72
d.polygon([(20,top+18),(1060,top-14),(1060,bot-10),(20,bot+20)],fill=(227,38,46,245))
for i,l in enumerate(lines): d.text((W/2,cy+i*lh),l,font=ImageFont.truetype(FONT,sz),fill='white' if i==0 else (255,224,0),stroke_width=9,stroke_fill='black',anchor='mm')
ser=s['series'].upper(); ss=fit(ser,900,150)
d.text((W/2,1640),ser,font=ImageFont.truetype(FONT,ss),fill=(255,224,0),stroke_width=10,stroke_fill='black',anchor='mm')
f.alpha_composite(Image.open(LOGO).convert('RGBA').resize((130,130)),(W-130-48,40))
f.convert('RGB').save(f'{OUT}/SKA_{ID}_cover_v3.jpg',quality=92); print(ID,'cover v3')
