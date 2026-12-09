import sys,json,struct,urllib.request,os
sys.path.insert(0,'/mnt/project-files/tools');import gdrive_upload as g
from PIL import Image
tok=g.access_token();names=[]
for fid in sys.argv[1:]:
    d=urllib.request.urlopen(urllib.request.Request(f"https://www.googleapis.com/drive/v3/files/{fid}?alt=media",headers={"Authorization":"Bearer "+tok})).read()
    n=struct.unpack('>I',d[:4])[0];idx=json.loads(d[4:4+n]);o=4+n
    for name,size in idx:
        open(f'/tmp/gk/art/{name}.png','wb').write(d[o:o+size]);o+=size;names.append(name)
print(names)
cols=3;rows=(len(names)+cols-1)//cols;W=Image.new('RGB',(cols*640,rows*360))
for i,nm in enumerate(names): W.paste(Image.open(f'/tmp/gk/art/{nm}.png').convert('RGB').resize((640,360)),((i%cols)*640,(i//cols)*360))
W.save('/tmp/gk/sheet_last.jpg',quality=85)
