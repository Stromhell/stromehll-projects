import json,subprocess,os
import sys
ONLY=sys.argv[1:] or [f'{k:02d}' for k in range(1,11)]
from PIL import Image,ImageDraw,ImageFont,ImageFilter
S=json.load(open('/tmp/sh/shorts.json'));SRC='/tmp/mv/ritual_music-video_9x16_v5c.mp4';O='/tmp/sh/out';os.makedirs(O,exist_ok=True)
PF='/tmp/mv/build/Playfair.ttf';IN='/tmp/mv/build/Inter.ttf'
def font(p,s,var=None):
    f=ImageFont.truetype(p,s)
    if var:
        try:f.set_variation_by_name(var)
        except Exception:pass
    return f
W,H=1080,1920
# logo
lg=Image.open('/tmp/mv/logo.png').convert('RGBA').resize((150,150),Image.LANCZOS)
L=Image.new('RGBA',(W,H),(0,0,0,0));a=lg.split()[3].point(lambda v:int(v*.9));lg.putalpha(a);L.paste(lg,(W-150-48,210),lg);L.save('/tmp/sh/logo_ov.png')
# end card
E=Image.new('RGBA',(W,H),(8,6,10,215));d=ImageDraw.Draw(E)
big=Image.open('/tmp/mv/logo.png').convert('RGBA').resize((300,300),Image.LANCZOS);E.paste(big,((W-300)//2,560),big)
def ctext(d,y,t,f,fill):
    w=d.textlength(t,font=f);d.text(((W-w)/2,y),t,font=f,fill=fill)
ctext(d,900,"Watch the full video",font(PF,78,'Bold'),(245,233,218,255))
ctext(d,1000,"on our YouTube channel",font(IN,44,'Medium'),(220,210,200,255))
ctext(d,1090,"Stormi Explain Everything",font(PF,70,'Bold Italic'),(255,179,92,255))
E.save('/tmp/sh/endcard.png')
def hook_png(txt,path,y0=420):
    im=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(im);f=font(PF,62,'Bold Italic')
    words=txt.split();lines=[];cur=''
    for w in words:
        t=(cur+' '+w).strip()
        if d.textlength(t,font=f)>W*.8 and cur:lines.append(cur);cur=w
        else:cur=t
    lines.append(cur);lh=80
    bw=max(d.textlength(l,font=f) for l in lines)+80;bh=lh*len(lines)+50
    d.rounded_rectangle(((W-bw)/2,y0-25,(W+bw)/2,y0-25+bh),radius=34,fill=(10,8,12,170))
    for i,l in enumerate(lines):
        w=d.textlength(l,font=f);d.text(((W-w)/2,y0+i*lh),l,font=f,fill=(255,236,215,255))
    im.save(path)
for s in [x for x in S if x['id'] in ONLY]:
    i=s['id'];D=round(s['b']-s['a'],2);T=D+0.4;hp=f'/tmp/sh/hook_{i}.png';hook_png(s['hook'],hp,s['y'])
    out=f"{O}/ritual_short_{i}_v2.mp4"
    fc=(f"[0:v]null[m2];"
        f"[2:v]format=rgba,fade=t=out:st=2.6:d=0.4:alpha=1[hk];[m2][hk]overlay[m3];[m3][3:v]overlay,fade=t=out:st={D-0.2}:d=0.6,format=yuv420p[v];"
        f"[0:a]afade=t=in:d=0.12,afade=t=out:st={D-0.8}:d=1.2[a]")
    cmd=['ffmpeg','-v','error','-y','-ss',str(s['a']),'-t',str(T),'-i',SRC,'-loop','1','-t',str(T),'-framerate','60','-i','/tmp/sh/endcard.png','-loop','1','-t',str(T),'-framerate','60','-i',hp,'-loop','1','-t',str(T),'-framerate','60','-i','/tmp/sh/logo_ov.png',
         '-filter_complex',fc,'-map','[v]','-map','[a]','-c:v','libx264','-preset','medium','-crf','19','-r','60','-c:a','aac','-b:a','192k','-t',str(T),'-movflags','+faststart',out]
    subprocess.run(cmd,check=True);print('done',i,T,flush=True)
