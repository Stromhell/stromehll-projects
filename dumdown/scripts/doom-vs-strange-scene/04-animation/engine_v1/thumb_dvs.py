# Doom vs Strange thumbs from engine stills (/tmp/dvs/thumb). Text never over faces; subject highlighted.
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
exec(open('/tmp/eng/thumb_dd.py').read().split("OUT = ")[0])
OUT = '/mnt/project-files/dumdown/scripts/doom-vs-strange-scene/06-launch/'; T = '/tmp/dvs/thumb/'
# A: the Wizard hiding inside the mirror, text left
im = base(T + 'f_102.5.png', (0, 138, 1430, 942)); im = band(im, 0, 560)
word(im, "HE'S HIDING", 0, 40, 72, (255, 255, 255), left=10); word(im, 'IN THE', 0, 140, 72, (255, 255, 255), left=10)
word(im, 'MIRROR', 0, 240, 112, (190, 130, 255), left=10)
word(im, 'NEW DOOMSDAY SCENE', 0, 600, 40, INK, box=(255, 210, 61), rot=2, left=12)
im.save(OUT + 'thumb_A_mirror_v1.jpg', quality=95)
# B: angry purple Wizard, WHY PURPLE?
im = base(T + 'f_405.5.png', (0, 138, 1430, 942)); im = band(im, 0, 560)
word(im, 'WHY IS HIS', 0, 60, 76, (255, 255, 255), left=14); word(im, 'MAGIC', 0, 170, 76, (255, 255, 255), left=14)
word(im, 'PURPLE?', 0, 270, 118, (190, 130, 255), left=14)
word(im, 'DOOMSDAY SCENE', 0, 600, 40, INK, box=(255, 210, 61), rot=-2, left=14)
im.save(OUT + 'thumb_B_purple_v1.jpg', quality=95)
# C: the Bucket's hit list
im = base(T + 'f_459.5.png', (150, 138, 1580, 942))
d = ImageDraw.Draw(im); d.rectangle((0, 560, 1280, 720), fill=(12, 10, 24))
word(im, "DOOM'S", 0, 572, 90, (255, 255, 255), left=380); word(im, 'HIT LIST', 0, 572, 90, (122, 255, 154), left=760)
im.save(OUT + 'thumb_C_hitlist_v1.jpg', quality=95)
print('ok')
