# plan.py : writes reels.json for the SC (Kai Cenat) Shorts. Each Short = one or more segments cut on word boundaries from timing.json.
import json
G = '/home/user/stromehll-projects/2d-history/speed-circle/production/acts'
# id, [(act, first words, last words)], hook (display), kicker, cover headline
P = [(1, [(3, "Then the bills came in.", "for not doing the same.")],
      "Kai Cenat spent three point seven million dollars on his friends.", "$3.7M ON FRIENDS"),
     (2, [(5, "Here's what the comments missed.", "he streamed with another creator.")],
      "The Speed clip everyone shared was cut short.", "THE CLIP WAS CUT"),
     (3, [(2, "A young fan from Taiwan called Ray", "had become family."), (4, "I'm done, Kai said", "was gone as well.")],
      "Kai Cenat took a fan from his stream and gave him a home.", "FAN TO FAMILY... THEN GONE")]
def norm(s): return ''.join(c for c in s.lower() if c.isalnum() or c == ' ')
# cut points checked on vo_clean.wav energy + whisper (capt.py prints DIFFs)
OV = {(2, "Here's what the comments missed."): (2.85, 18.98)}  # timing.json starts "Here's" late: VO starts 3.15 s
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
