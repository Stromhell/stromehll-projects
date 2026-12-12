# repeat_check_v1.py (11 Dec 2026, gate v7 "no repeated frames"): dHash the middle frame of every shot
# (from mangacut timeline json) and list pairs of different shots that look the same. usage: video.mp4 timeline.json
import json, sys, subprocess, numpy as np, cv2
V, T = sys.argv[1:3]; TH = int(sys.argv[3]) if len(sys.argv) > 3 else 20
tl = json.load(open(T)); sh = tl['shots'] if isinstance(tl, dict) and 'shots' in tl else tl
def mid(s):
    a = s.get('start', s.get('t0', 0)); b = s.get('end', a + s.get('dur', 0)); return (a + b) / 2
hs = []
cap = cv2.VideoCapture(V)
for i, s in enumerate(sh):
    cap.set(cv2.CAP_PROP_POS_MSEC, mid(s) * 1000); ok, f = cap.read()
    if not ok: continue
    g = cv2.resize(cv2.cvtColor(f, cv2.COLOR_BGR2GRAY), (17, 16)); hs.append((i, mid(s), (g[:, 1:] > g[:, :-1]).flatten()))
rep = [(a[0], round(a[1], 1), b[0], round(b[1], 1), int((a[2] != b[2]).sum())) for k, a in enumerate(hs) for b in hs[k+1:] if (a[2] != b[2]).sum() <= TH]
for r in rep: print('shot %d @%ss ~ shot %d @%ss (dist %d)' % r)
print('repeat_frames:', len(rep), 'of', len(hs), 'shots')
