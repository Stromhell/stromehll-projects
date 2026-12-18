#!/usr/bin/env python3
"""DBJF clip plan v3 (18 Dec 2026, viral panel v3: no image may come back after a clip). Every clip now ENDS at the end of its script
line (tail-aligned, 0.25 s early), so the next thing on screen is the next line's new image. One clip per line max; >= 3 s manga between clips.
Entries: (script line no., source, in, out). usage: python3 clips_dbjf_v3.py SCRIPT VODIR CLIPDIR -> SRC:IN:OUT@AT specs"""
import sys, hashlib, soundfile as sf
S, VO, C = sys.argv[1:4]
PLAN = [(4, 'dbs_latino.mp4', 6.1, 7.9), (7, 'broly.mp4', 4.1, 6.9), (8, 'daima.mp4', 32.1, 35.9), (9, 'superhero.mkv', 9.1, 12.9),
        (10, 'broly.mp4', 26.1, 29.9), (11, 'superhero.mkv', 17.1, 18.9), (12, 'broly.mp4', 8.0, 10.9), (13, 'superhero.mkv', 57.2, 59.9),
        (15, 'superhero.mkv', 70.1, 72.9), (16, 'superhero.mkv', 44.1, 47.8), (17, 'dbs_latino.mp4', 9.1, 10.9), (19, 'broly.mp4', 80.1, 81.9),
        (20, 'broly.mp4', 46.1, 47.9), (21, 'superhero.mkv', 77.0, 79.9), (22, 'superhero.mkv', 52.0, 54.9), (23, 'broly.mp4', 68.1, 69.9),
        (24, 'dbs_latino.mp4', 27.1, 28.9), (25, 'broly.mp4', 12.1, 13.9), (26, 'daima.mp4', 20.1, 21.9), (27, 'dbs_latino.mp4', 12.1, 16.9),
        (28, 'superhero.mkv', 31.0, 32.9), (32, 'daima.mp4', 66.1, 68.5), (33, 'daima.mp4', 89.5, 91.9), (34, 'daima.mp4', 57.0, 59.5),
        (35, 'daima.mp4', 26.0, 29.5), (36, 'superhero.mkv', 62.9, 64.9), (37, 'dbs_latino.mp4', 20.1, 22.9)]
t, n, end = 0.0, 0, {}
for l in open(S):
    l = l.rstrip('\n')
    if not l or l.startswith('#') or l.startswith('@'): continue
    o, tx = l.split('|', 2)[1], l.split('|', 2)[2].strip(); n += 1
    if 'pre=' in o: t += 1.8
    t += sf.info(f'{VO}/l_' + hashlib.md5(tx.encode()).hexdigest()[:10] + '.wav').duration + 0.22; end[n] = t
tot = sum(b - a for _, _, a, b in PLAN)
print(' '.join(f'{C}/{s}:{a}:{b}@{end[ln] - (b - a) - 0.25:.2f}' for ln, s, a, b in PLAN))
print(f'# {len(PLAN)} clips, {tot:.1f} s = {100 * tot / (t + 5):.0f}% of {t + 5:.0f} s', file=sys.stderr)
