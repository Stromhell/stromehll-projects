# plan.py : writes reels.json for the BE Shorts. Each Short = one or more segments cut on word boundaries from timing.json.
import json
G = '/home/user/repo/2d-history/mrbeast-empire/production/acts'
# id, [(act, first words, last words)], hook (display), kicker, cover headline
P = [(1, [(3, "Then came that meeting", "two hundred and seventy million.")],
      "MrBeast banged a clothes hanger on the table.", "THE HANGER MEETING"),
     (2, [(2, "Then people start", "They blamed him.")],
      "Fans opened MrBeast's burgers. They were raw.", "\"BRO, THIS IS RAW\""),
     (3, [(8, "So, back to that courtroom.", "seventy million dollars."), (8, "Our read?", "Our read?"), (8, "The likeliest ending", "much more expensive one.")],
      "MrBeast could lose $270 million.", "WHAT'S AT STAKE")]
def norm(s): return ''.join(c for c in s.lower() if c.isalnum() or c == ' ')
# timing.json drifts up to ~1 s from the real VO in places: cut points checked by hand on vo_clean.wav energy + whisper (16 Dec)
OV = {(1, "Then came that meeting"): (10.15, 44.85), (2, "Then people start"): (0.45, 27.0),
      (3, "So, back to that courtroom."): (0.45, 30.38), (3, "Our read?"): (30.6, 31.65), (3, "The likeliest ending"): (39.1, 45.9)}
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
