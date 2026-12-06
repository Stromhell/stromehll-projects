import sys,glob
from PIL import Image,ImageDraw
fs=sorted(glob.glob(sys.argv[1])); cols=4; w=480; h=270
W=Image.new('RGB',(cols*w,((len(fs)+cols-1)//cols)*h),'black'); d=ImageDraw.Draw(W)
for i,f in enumerate(fs):
  im=Image.open(f).resize((w,h)); W.paste(im,((i%cols)*w,(i//cols)*h)); d.text(((i%cols)*w+6,(i//cols)*h+4),f.split('/')[-1][:-4],fill='yellow')
W.save(sys.argv[2],quality=70)
