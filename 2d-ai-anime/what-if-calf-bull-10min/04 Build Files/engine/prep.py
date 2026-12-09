import os,sys
from PIL import Image,ImageFilter
for f in sorted(os.listdir('art')):
    n=f[:-4];o=f'/tmp/p10/build/art/{n}.jpg';b=f'/tmp/p10/build/art/{n}_b.jpg'
    if os.path.exists(o): continue
    im=Image.open('art/'+f).convert('RGB')
    big=im.resize((2688,1512),Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=2,percent=60,threshold=2));big.save(o,quality=92)
    im.resize((336,189)).filter(ImageFilter.GaussianBlur(9)).point(lambda v:int(v*0.55)).save(b,quality=85)
print(len(os.listdir('/tmp/p10/build/art')))
