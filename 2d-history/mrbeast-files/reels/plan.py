# plan.py : writes reels.json for the BE Shorts. Each Short = one or more segments cut on word boundaries from timing.json.
import json
G = '/home/user/stromehll-projects/2d-history/mrbeast-files/production/acts'
# id, [(act, first words, last words)], hook (display), kicker, cover headline
P = [(1, [(2, "By Jake's account", "Hold that thought.")],
      "Jake's lights never went off. Not once.", "LIGHTS ON. ALWAYS."),
     (2, [(4, "A New Zealand YouTuber", "people a day.")],
      "People spent 23 years inside MrBeast's challenges.", "8,450 DAYS INSIDE"),
     (3, [(3, "Some said it went wrong fast.", "MrBeast's side said meals were offered."), (3, "Jimmy's reply?", "a single broken bone.")],
      "Beast Games players say it went wrong fast.", "IT WENT WRONG FAST?")]
def norm(s): return ''.join(c for c in s.lower() if c.isalnum() or c == ' ')
# timing.json drifts up to ~1 s from the real VO in places: cut points checked by hand on vo_clean.wav energy + whisper (16 Dec)
OV = {}
out = []
for rid, segs, hook, kick in P:
    S = []
    for a, fw, lw in segs:
        W = json.load(open(f'{G}/act{a}/timing.json'))['words']; ws = [norm(w['w']) for w in W]; f = norm(fw).split(); l = norm(lw).split()
        i = next(k for k in range(len(ws)) if ws[k:k + len(f)] == f)
        j = next(k for k in range(i, len(ws)) if ws[k:k + len(l)] == l) + len(l) - 1
        t0 = round(max(0, W[i]['s'] - .15), 2) if i == 0 or W[i]['s'] - W[i - 1]['e'] > .3 else round((W[i - 1]['e'] + W[i]['s']) / 2, 2)
        if i > 0: t0 = round(max(t0, W[i - 1]['e'] + .03), 2)
        t1 = round(W[j]['e'] + .3, 2)
        if j + 1 < len(W): t1 = round(min(t1, W[j + 1]['s'] - .05), 2)
        S.append(dict(act=a, t0=OV.get((rid, fw), (t0, t1))[0], t1=OV.get((rid, fw), (t0, t1))[1], wi=i, wj=j)); print(rid, a, t0, t1, round(t1 - t0, 1), ' '.join(w['w'] for w in W[i:j + 1])[:100])
    out.append(dict(id=rid, segs=S, hook=hook, kicker=kick)); print('  total clip', round(sum(s['t1'] - s['t0'] for s in S), 1))
json.dump(out, open('reels.json', 'w'), indent=1, ensure_ascii=False)
