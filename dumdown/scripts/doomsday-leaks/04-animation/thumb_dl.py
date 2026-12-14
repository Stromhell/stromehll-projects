# Doomsday leaks thumbs from engine still /tmp/dl/thumb/th_30.jpg (in-house; text never over faces; subject highlighted)
from PIL import Image, ImageDraw, ImageFont
exec(open('/tmp/eng/thumb_dd.py').read().split("OUT = ")[0])
OUT = '/mnt/project-files/dumdown/scripts/doomsday-leaks/06-launch/'; S = '/tmp/dl/thumb/th_30.jpg'
def stamp(im, t, x, y, sz=84, col=(216, 35, 47), rot=12):
    f = ImageFont.truetype(FB, sz); d = ImageDraw.Draw(im); w, h = d.textbbox((0, 0), t, font=f)[2:]
    L = Image.new('RGBA', (w + 80, h + 70), (0, 0, 0, 0)); g = ImageDraw.Draw(L)
    g.rectangle((6, 6, w + 74, h + 64), outline=col + (255,), width=12); g.text((40, 22), t, font=f, fill=col + (255,))
    L = L.rotate(rot, expand=True, resample=Image.BICUBIC); im.paste(L, (x, y), L)
# A: Bucket + 4 boxed heroes, "4 AVENGERS?" top right, LEAKED stamp
im = base(S, (330, 138, 1760, 942))
d = ImageDraw.Draw(im, 'RGBA'); d.rectangle((420, 0, 1280, 250), fill=(12, 10, 24, 150))
word(im, 'DOOM HAS', 0, 18, 84, (255, 255, 255), left=470); word(im, '4 AVENGERS?', 0, 112, 108, (122, 255, 154), left=440)
stamp(im, 'LEAKED', 40, 20, 70, rot=14)
im.save(OUT + 'thumb_A_4avengers_v1.jpg', quality=95)
# B: "A TOY SPOILED IT"
im = base(S, (330, 138, 1760, 942)); d = ImageDraw.Draw(im, 'RGBA'); d.rectangle((420, 0, 1280, 250), fill=(12, 10, 24, 150))
word(im, 'A TOY', 0, 18, 96, (255, 210, 61), left=480); word(im, 'SPOILED DOOMSDAY', 0, 128, 76, (255, 255, 255), left=440)
stamp(im, 'LEAK', 60, 30, 76, rot=-10)
im.save(OUT + 'thumb_B_toy_v1.jpg', quality=95)
print('ok')
