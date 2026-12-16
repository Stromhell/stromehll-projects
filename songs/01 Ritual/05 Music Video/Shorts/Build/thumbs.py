import json,subprocess
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageEnhance
S=json.load(open('/tmp/sh/shorts.json'));W,H=1080,1920
for s in S:
    i=s['id'];f=f'/tmp/sh/fr_{i}.png'
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(s['thumb_t']),'-i','/tmp/mv/bg5/bg_P.mp4','-frames:v','1',f],check=True)
    im=Image.open(f).convert('RGB');im=ImageEnhance.Contrast(im).enhance(1.15);im=ImageEnhance.Color(im).enhance(1.15)
    ov=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(ov)
    for y in range(H):
        a=int(200*max(0,(y-H*.55)/(H*.45))**1.2);d.line([(0,y),(W,y)],fill=(0,0,0,a))
    im=Image.alpha_composite(im.convert('RGBA'),ov)
    lines=s['thumb_txt'].split('\n');fs=170 if max(len(l) for l in lines)<=8 else 130
    fnt=ImageFont.truetype('/tmp/mv/build/Playfair.ttf',fs)
    try:fnt.set_variation_by_name('Black')
    except Exception:pass
    txt=Image.new('RGBA',(W,H),(0,0,0,0));td=ImageDraw.Draw(txt)
    y0=H*.70-len(lines)*fs*.55
    for k,l in enumerate(lines):
        w=td.textlength(l,font=fnt);td.text(((W-w)/2,y0+k*fs*1.05),l,font=fnt,fill=(255,190,95,255),stroke_width=6,stroke_fill=(20,10,5,255))
    glow=txt.filter(ImageFilter.GaussianBlur(18));im=Image.alpha_composite(im,glow);im=Image.alpha_composite(im,txt)
    sm=ImageFont.truetype('/tmp/mv/build/Inter.ttf',44);sd=ImageDraw.Draw(im)
    t='RITUAL  ·  Out of Service';w=sd.textlength(t,font=sm);sd.text(((W-w)/2,H*.88),t,font=sm,fill=(245,233,218,235))
    im.convert('RGB').save(f'/tmp/sh/out/ritual_short_{i}_thumb_v2.jpg',quality=92)
