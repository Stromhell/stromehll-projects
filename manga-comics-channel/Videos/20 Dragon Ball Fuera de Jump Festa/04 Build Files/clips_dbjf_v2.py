#!/usr/bin/env python3
"""DBJF clip plan v2 (18 Dec 2026: line 35 clips moved later so they don't cover the mascot reaction). v1 ( ANIME-CLIPS-RULES-v3: 20-30% runtime, <=10 s each, never on burst/re-hook stills' moments).
Each entry: (script line no., offset s into that line, source, in, out). Line start times come from the VO + pre-card layout that
build_dbjf_v2.py writes (re-computed here from the same script + VO dir), so a re-voiced line moves its clips with it.
usage: python3 clips_dbjf_v1.py SCRIPT VODIR CLIPDIR -> prints SRC:IN:OUT@AT specs for anime_clips_v2.py insert"""
import sys, hashlib, soundfile as sf
S, VO, C = sys.argv[1:4]
PLAN = [(7, 2.5, 'broly.mp4', 4.1, 6.9), (8, 2.8, 'daima.mp4', 32.1, 35.9), (9, 3.8, 'superhero.mkv', 9.1, 12.9), (10, 1.4, 'broly.mp4', 26.1, 29.9),
        (11, 4.4, 'superhero.mkv', 17.1, 18.9), (13, 0.7, 'superhero.mkv', 57.2, 59.9), (15, 2.3, 'superhero.mkv', 70.1, 72.9), (16, 1.7, 'superhero.mkv', 44.1, 47.8),
        (17, 3.8, 'dbs_latino.mp4', 9.1, 10.9), (19, 3.5, 'broly.mp4', 80.1, 81.9), (20, 1.3, 'broly.mp4', 46.1, 47.9), (21, 5.9, 'superhero.mkv', 77.0, 79.9),
        (22, 5.3, 'superhero.mkv', 52.0, 54.9), (23, 4.2, 'broly.mp4', 68.1, 69.9), (24, 2.0, 'dbs_latino.mp4', 27.1, 28.9), (25, 2.4, 'broly.mp4', 12.1, 13.9),
        (26, 1.3, 'daima.mp4', 20.1, 21.9), (27, 1.6, 'dbs_latino.mp4', 12.1, 16.9), (30, 1.5, 'superhero.mkv', 31.0, 32.9), (32, 1.8, 'daima.mp4', 66.1, 68.5), (33, 1.5, 'daima.mp4', 89.5, 91.9),
        (34, 2.0, 'daima.mp4', 57.0, 59.5), (35, 5.0, 'daima.mp4', 26.0, 29.5), (35, 11.6, 'superhero.mkv', 62.9, 64.9), (37, 1.1, 'dbs_latino.mp4', 20.1, 22.9)]
t, n, start = 0.0, 0, {}
for l in open(S):
    l = l.rstrip('\n')
    if not l or l.startswith('#') or l.startswith('@'): continue
    o, tx = l.split('|', 2)[1], l.split('|', 2)[2].strip(); n += 1
    if 'pre=' in o: t += 1.8
    start[n] = t; t += sf.info(f'{VO}/l_' + hashlib.md5(tx.encode()).hexdigest()[:10] + '.wav').duration + 0.22
tot = sum(b - a for _, _, _, a, b in PLAN)
print(' '.join(f'{C}/{s}:{a}:{b}@{start[ln] + off:.2f}' for ln, off, s, a, b in PLAN))
print(f'# {len(PLAN)} clips, {tot:.1f} s = {100 * tot / (t + 5):.0f}% of {t + 5:.0f} s', file=sys.stderr)
