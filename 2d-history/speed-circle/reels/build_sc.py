# build_sc.py ID [VER] : Kai Cenat (speed-circle) Short, adapted from mrbeast-files/reels/build_mb.py.
# Act segments are re-rendered WITHOUT the burned-in subtitles (/tmp/sc_reels/render_nosub.sh -> /tmp/sc_reels/fr/actN/f%05d.jpg).
# Face card (cartoon Kai/Speed art + hook, ~3 s) -> act clip(s) cut straight from the act MP4 with ffmpeg, in a 16:9 band
# (blurred backdrop, kicker on top, word captions below, Stormi logo top-right) -> centred end card (watch the full video on
# our YouTube channel, Stormi Explain Everything). Writes out/SC_Short_ID_vVER.mp4 + out/SC_Short_ID_cover_vVER.jpg. Never overwrites (VER auto-bumps).
import sys, json, os, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy.io import wavfile
from scipy.signal import resample_poly
RID = int(sys.argv[1]); VER = int(sys.argv[2]) if len(sys.argv) > 2 else 1
G = '/home/user/stromehll-projects/2d-history'; B = f'{G}/speed-circle/reels'; ACTS = f'{G}/speed-circle/production/acts'; FR = '/tmp/sc_reels/fr'
R = {r['id']: r for r in json.load(open(f'{B}/reels.json'))}[RID]; SEGS = R['segs']
while os.path.exists(f'{B}/out/SC_Short_{RID}_v{VER}.mp4') or os.path.exists(f'{B}/out/SC_Short_{RID}_cover_v{VER}.jpg'): VER += 1
OUT, COV = f'{B}/out/SC_Short_{RID}_v{VER}.mp4', f'{B}/out/SC_Short_{RID}_cover_v{VER}.jpg'
W, H, FPS, SR = 1080, 1920, 30, 48000; FA = f'{G}/shared/fonts/Anton.ttf'; WK = f'/tmp/sc_reels/w{RID}'; os.makedirs(WK, exist_ok=True); os.makedirs(f'{B}/out', exist_ok=True)
GOLD, INK, RED, YEL = (255, 216, 74), (12, 9, 7), (235, 48, 40), (255, 214, 64)
def load(p):
    sr, x = wavfile.read(p); x = x.astype(np.float32)
    if np.max(np.abs(x)) > 2: x /= 32768
    if x.ndim > 1: x = x.mean(1)
    if sr != SR: g = np.gcd(sr, SR); x = resample_poly(x, SR // g, sr // g)
    return x
def trim(x, th=.01):
    i = np.where(np.abs(x) > th)[0]; return x[max(0, i[0] - 300): i[-1] + 1800] if len(i) else x
HV = f'{B}/voice/hooks/vo-{RID:02d}.wav'
hook = trim(load(HV))
if len(hook) / SR > 2.75:  # keep the face card at 3 s or less
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', HV, '-af', f'atempo={min(1.3, len(hook) / SR / 2.7):.3f}', f'{WK}/hook.wav'], check=True)
    hook = trim(load(f'{WK}/hook.wav'))
cta = trim(load(f'{B}/voice/cta.wav'))
HD = min(3.3, len(hook) / SR + .45); HS = .3; ED = len(cta) / SR + 1.0  # hook starts at 0.3 s: lead-in, nothing loud on the first frame
# ---- audio: clip(s) from the act MP4s, short crossfades at the joins ----
clips = []
for k, S in enumerate(SEGS):
    p = f'{WK}/clip{k}.wav'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(S['t0']), '-t', str(S['t1'] - S['t0']), '-i', f'{ACTS}/act{S["act"]}/act{S["act"]}.mp4', '-vn', '-ac', '1', '-ar', str(SR), p], check=True)
    x = load(p); n = int(round((S['t1'] - S['t0']) * FPS) / FPS * SR); x = np.pad(x, (0, max(0, n - len(x))))[:n]
    f = int((.12 if k == 0 else .05) * SR); x[:f] *= np.linspace(0, 1, f); f = int((.3 if k == len(SEGS) - 1 else .05) * SR); x[-f:] *= np.linspace(1, 0, f); clips.append(x)
clip = np.concatenate(clips); nC = len(clip)
nH, nE = int(HD * SR), int(ED * SR); N = nH + nC + nE; aud = np.zeros(N, np.float32)
aud[int(HS * SR):int(HS * SR) + len(hook)] += hook[:nH - int(HS * SR)]
aud[nH:nH + nC] += clip * .95; aud[nH + nC + int(.3 * SR):nH + nC + int(.3 * SR) + len(cta)] += cta[:nE - int(.3 * SR)]
SX = f'{G}/shared/sfx'
def sfx(name, t, g):
    x = load(f'{SX}/{name}.wav'); a0 = int(t * SR)
    if a0 >= N: return
    x = x[:N - a0]; aud[a0:a0 + len(x)] += x * g
for p, g in [('hit', .55), ('riser', .25)]: sfx(p, .15, g)
sfx('whoosh', max(0, HD - .3), .45); sfx('hit', HD, .3)
sfx({1: 'coins', 2: 'pop', 3: 'chime'}[RID], .9, .35)
sfx('whoosh', HD + nC / SR - .25, .5); sfx('chime', HD + nC / SR + .2, .35)
# music bed under the hook and the end card only (the act clips carry their own music)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/mus/Investigations.mp3', '-ac', '1', '-ar', str(SR), f'{WK}/mus.wav'], check=True)
mu = load(f'{WK}/mus.wav'); m = np.tile(mu, N // len(mu) + 1)[:N] * .22; gm = np.ones(N); gm[nH:nH + nC] = 0
m *= np.convolve(gm, np.ones(9600) / 9600, 'same'); aud += m
aud = aud / max(1e-6, np.max(np.abs(aud))) * .9; wavfile.write(f'{WK}/aud_raw.wav', SR, (aud * 32767).astype(np.int16))
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{WK}/aud_raw.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', f'{WK}/aud.wav'], check=True)
# ---- visuals ----
LOGO = Image.open(f'{G}/shared/brand/stormi-watermark.png').convert('RGBA'); LOGO = LOGO.crop(LOGO.getbbox())
LS = LOGO.resize((130, 130 * LOGO.height // LOGO.width), Image.LANCZOS); LB = LOGO.resize((380, 380 * LOGO.height // LOGO.width), Image.LANCZOS)
LXY = (W - 130 - 70, 140)  # top-right, below the Shorts top bar, left of the right-edge buttons
FC = {}
def font(sz): return FC.setdefault(sz, ImageFont.truetype(FA, sz))
def wrap(d, txt, fnt, maxw):
    lines, cur = [], ''
    for w in txt.split():
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=fnt) > maxw and cur: lines.append(cur); cur = w
        else: cur = t
    return lines + [cur]
def st(d, xy, txt, fnt, fill, sw=8, anchor='mm'): d.text(xy, txt, font=fnt, fill=fill, stroke_width=sw, stroke_fill=INK, anchor=anchor)
ART = Image.open(f'{B}/art/art_{RID}.png').convert('RGB')
def pill(d, cx, cy, txt, fs, bg=GOLD, fg=(20, 16, 12)):
    f = font(fs); tw = d.textlength(txt, font=f) + 70; h = fs * 1.32
    d.rounded_rectangle([cx - tw / 2, cy - h / 2, cx + tw / 2, cy + h / 2], 16, fill=bg, outline=INK, width=7); d.text((cx, cy + fs * .04), txt, font=f, fill=fg, anchor='mm')
def words_red(d, txt, y, size, maxw=960, n_red=2, maxlines=3, red_words=None):
    hw = txt.upper().split(); fh = font(size); lines = wrap(d, ' '.join(hw), fh, maxw)
    while len(lines) > maxlines and fh.size > 70: fh = font(fh.size - 8); lines = wrap(d, ' '.join(hw), fh, maxw)
    red = {i for i, w in enumerate(hw) if w in red_words} if red_words else set(range(len(hw) - n_red, len(hw))); k = 0
    for l in lines:
        x = W / 2 - d.textlength(l, font=fh) / 2
        for w in l.split():
            d.text((x, y), w, font=fh, fill=RED if k in red else (255, 255, 255), stroke_width=10, stroke_fill=INK, anchor='lm'); x += d.textlength(w + ' ', font=fh); k += 1
        y += fh.size * 1.16
def base_art(z, dy):
    cw, ch = W / z, H / z; cx, cy = W / 2, H / 2 - dy
    im = ART.crop((cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2)).resize((W, H), Image.LANCZOS).convert('RGBA')
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); od = ImageDraw.Draw(ov)
    for y in range(1040, H, 4): od.rectangle([0, y, W, y + 4], fill=(0, 0, 0, int(min(200, (y - 1040) * .45))))
    return Image.alpha_composite(im, ov)
NAME = {1: 'KAI CENAT', 2: 'ISHOWSPEED', 3: 'KAI CENAT'}[RID]
HOOK_TXT = {1: 'Kai Cenat spent $3.7 million on his friends.', 2: 'The Speed clip everyone shared was cut short.', 3: 'Kai Cenat took a fan from his stream and gave him a home.'}[RID]
HOOK_RED = {1: {'$3.7', 'MILLION'}, 2: {'CUT', 'SHORT.'}, 3: {'A', 'HOME.'}}[RID]
def face_card(t):
    im = base_art(1.0 + .06 * t / 3, 12 * t / 3); d = ImageDraw.Draw(im)
    pill(d, W / 2, 1150, NAME, 100)
    words_red(d, HOOK_TXT, 1330, 112, red_words=HOOK_RED)
    im.alpha_composite(LS, LXY); return im.convert('RGB')
COVER = {1: [('$3.7M', YEL, 250), ('ON FRIENDS', (255, 255, 255), 170)], 2: [('THE CLIP', (255, 255, 255), 150), ('WAS CUT', RED, 230)],
         3: [('FAN TO FAMILY...', (255, 255, 255), 130), ('THEN GONE', RED, 220)]}[RID]
def cover():
    im = base_art(1.0, 0); d = ImageDraw.Draw(im)
    pill(d, W / 2, 1150, NAME, 140, bg=YEL)
    y = 1290
    for txt, col, sz in COVER:
        f = font(sz)
        while d.textlength(txt, font=f) > 1000: f = font(f.size - 6)
        st(d, (W / 2, y + f.size * .5), txt, f, col, sw=14); y += f.size * 1.08
    im.alpha_composite(LS, LXY); return im.convert('RGB')
cover().save(COV, quality=92)
words = [dict(w=w['w'].upper().strip('"\''), s=w['s'], e=w['e']) for w in json.load(open(f'{B}/caps/caps_{RID}.json'))]
caps, cur = [], []
for w in words:
    cur.append(w)
    if len(cur) >= 3 or w['w'][-1] in '.,?!:': caps.append(cur); cur = []
if cur: caps.append(cur)
SHOW = [(g[0]['s'] - .05, min(caps[k + 1][0]['s'] - .05, g[-1]['e'] + .8) if k + 1 < len(caps) else g[-1]['e'] + .4) for k, g in enumerate(caps)]  # hold each line until the next
def kicker(d):
    fk = font(80)
    while d.textlength(R['kicker'], font=fk) > 900 and fk.size > 56: fk = font(fk.size - 4)  # one line where it fits (SC 3's kicker is long)
    ls = wrap(d, R['kicker'], fk, 900); y = 520 - (len(ls) - 1) * 112; cx = W / 2
    for l in ls:
        tw = d.textlength(l, font=fk); d.rounded_rectangle([cx - tw / 2 - 30, y - 56, cx + tw / 2 + 30, y + 54], 18, fill=(232, 180, 74), outline=INK, width=6)
        d.text((cx, y), l, font=fk, fill=(18, 13, 10), anchor='mm'); y += 112
TOT = nC / SR
def clean(im):  # the act renders carry burned-in subtitles in the bottom strip (y 940-1080): replace it with a soft blur of the floor just above,
    s = im.crop((0, 880, 1920, 940)).resize((1920, 140)).filter(ImageFilter.GaussianBlur(10))  # so the band stays full-frame 16:9 with our own captions only
    s = Image.blend(s, Image.new('RGB', s.size, (0, 0, 0)), .25); o = im.copy(); o.paste(s, (0, 940)); return o
def band(img16, t, end=False):
    bg = img16.resize((240, 135)).filter(ImageFilter.GaussianBlur(6)).crop((52, 0, 188, 135)).resize((W, H), Image.BILINEAR)
    cv = Image.blend(bg, Image.new('RGB', (W, H), (0, 0, 0)), .45)
    if end:
        cv = Image.blend(cv, Image.new('RGB', (W, H), (10, 10, 14)), .82).convert('RGBA'); d = ImageDraw.Draw(cv)
        s = min(1, t / .35); L = LB.resize((int(LB.width * (.8 + .2 * s)), int(LB.height * (.8 + .2 * s)))); cv.alpha_composite(L, (W // 2 - L.width // 2, 640 - L.height // 2))
        st(d, (W / 2, 960), 'WATCH THE FULL VIDEO', font(88), (255, 255, 255)); st(d, (W / 2, 1075), 'ON OUR YOUTUBE CHANNEL', font(80), (255, 255, 255))
        pill(d, W / 2, 1230, 'STORMI EXPLAIN EVERYTHING', 70, bg=(255, 214, 64))
        return cv.convert('RGB')
    cv.paste(img16.resize((W, 608), Image.LANCZOS), (0, 656)); d = ImageDraw.Draw(cv)
    d.rectangle([0, 650, W, 656], fill=(232, 180, 74)); d.rectangle([0, 1264, W, 1270], fill=(232, 180, 74)); kicker(d)
    for g, (a0, a1) in zip(caps, SHOW):
        if a0 <= t < a1:
            line = ' '.join(w['w'] for w in g); fc = font(96)
            while d.textlength(line, font=fc) > 960 and fc.size > 50: fc = font(fc.size - 4)
            x = W / 2 - d.textlength(line, font=fc) / 2
            for w in g:
                on = w['s'] <= t < w['e'] + .05
                d.text((x, 1450), w['w'], font=fc, fill=YEL if on else (255, 255, 255), stroke_width=8, stroke_fill=INK, anchor='ls'); x += d.textlength(w['w'] + ' ', font=fc)
            break
    cv = cv.convert('RGBA'); cv.alpha_composite(LS, LXY); return cv.convert('RGB')
enc = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', f'{WK}/aud.wav',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
nHf, nEf = round(HD * FPS), round(ED * FPS)
for k in range(nHf): enc.stdin.write(face_card(k / FPS).tobytes())
FW, FH = 1920, 1080; k0 = 0; last = None
for S in SEGS:  # frames re-rendered from the act page with subtitles off (same frame index as the act MP4)
    nf = round((S['t1'] - S['t0']) * FPS); f0 = round(S['t0'] * FPS)
    for k in range(nf):
        p = f'{FR}/act{S["act"]}/f{f0 + k:05d}.jpg'
        if os.path.exists(p): last = Image.open(p).convert('RGB')
        else: print('missing frame', p)
        enc.stdin.write(band(last, (k0 + k) / FPS).tobytes())
    k0 += nf
for k in range(nEf): enc.stdin.write(band(last, k / FPS, end=True).tobytes())
enc.stdin.close(); enc.wait(); print('SHORT', RID, f'{N / SR:.1f}s', 'hook', f'{HD:.2f}s', OUT)
