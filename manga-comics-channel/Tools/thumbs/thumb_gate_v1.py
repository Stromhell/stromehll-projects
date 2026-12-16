"""thumb_gate_v1.py (16 Dec 2026) - Stormi Knows Anime thumbnail gate.
Pushpam 16 Dec 21:23 UTC: every thumbnail is checked with the viral tool and must score 8/10+ on engagement AND click-through before use.
  fix  IN.png OUT.jpg            -> 1280x720 jpg, our logo pasted top-right (covers Ask Studio's stray corner logos)
  grid OUT.jpg CAND...           -> mobile-feed mockup: each candidate among niche outlier thumbs (Tools/thumbs/niche_ref/*.jpg), big + tiny size
  score --id ID --cand FILE --ctr X --eng Y --notes "..."  -> 06 Launch/THUMBGATE_<ID>_vN.json next to FILE's video, PASS if ctr>=8 and eng>=8
Scoring rubric (harsh, judged on the grid at TINY size first): CTR = stops the thumb in a feed of real outliers (face emotion size,
2-4 word Spanish text readable at 168 px, one clear subject, contrast vs neighbours, curiosity). ENG = promise the video pays off,
matches title, spoiler/theory hook that makes people comment. Never overwrite: new vN each run."""
import sys, os, glob, json, random, re
from PIL import Image, ImageDraw
H = os.path.dirname(os.path.abspath(__file__))
LOGO = '/mnt/project-files/manga-comics-channel/00 Channel/Branding/01 Drafts v2/ska_logo_1024.png'
def fix(i, o):
    im = Image.open(i).convert('RGB').resize((1280, 720), Image.LANCZOS)
    lg = Image.open(LOGO).convert('RGBA').resize((118, 118))
    d = ImageDraw.Draw(im); im.paste(lg, (1280 - 118 - 22, 20), lg); im.save(o, quality=92); print(o)
def grid(o, cands):
    refs = sorted(glob.glob(os.path.join(H, 'niche_ref', '*.jpg')))
    rows = []
    for c in cands:
        pick = random.Random(c).sample(refs, 5); pos = random.Random(c + 'p').randrange(6); pick.insert(pos, c)
        big = Image.new('RGB', (3 * 330, 2 * 196), (15, 15, 15))
        for k, f in enumerate(pick):
            big.paste(Image.open(f).convert('RGB').resize((320, 180)), (5 + 330 * (k % 3), 8 + 196 * (k // 3)))
        tiny = Image.new('RGB', (6 * 172, 100), (15, 15, 15))
        for k, f in enumerate(pick):
            tiny.paste(Image.open(f).convert('RGB').resize((168, 94)), (2 + 172 * k, 3))
        row = Image.new('RGB', (990, 392 + 100)); row.paste(big, (0, 0)); row.paste(tiny.resize((990, 96)), (0, 394)); rows.append(row)
    out = Image.new('RGB', (990, 500 * len(rows)), (0, 0, 0))
    for k, r in enumerate(rows): out.paste(r, (0, 500 * k))
    out.save(o, quality=88); print(o, 'positions saved in name order')
def score(a):
    g = lambda k: a[a.index(k) + 1]
    idd, cand, ctr, eng, notes = g('--id'), g('--cand'), float(g('--ctr')), float(g('--eng')), g('--notes')
    d = os.path.dirname(os.path.abspath(cand))
    d = d if os.path.basename(d) == '06 Launch' else os.path.dirname(d)
    vs = [int(m.group(1)) for f in glob.glob(os.path.join(d, f'THUMBGATE_{idd}_v*.json')) for m in [re.search(r'_v(\d+)\.json', f)] if m]
    out = os.path.join(d, f'THUMBGATE_{idd}_v{max(vs or [0]) + 1}.json')
    r = {'id': idd, 'thumb': cand, 'ctr': ctr, 'engagement': eng, 'pass': ctr >= 8 and eng >= 8, 'notes': notes}
    json.dump(r, open(out, 'w'), ensure_ascii=False, indent=1); print(out, 'PASS' if r['pass'] else 'FAIL')
if __name__ == '__main__':
    c = sys.argv[1]
    if c == 'fix': fix(sys.argv[2], sys.argv[3])
    elif c == 'grid': grid(sys.argv[2], sys.argv[3:])
    elif c == 'score': score(sys.argv[2:])
