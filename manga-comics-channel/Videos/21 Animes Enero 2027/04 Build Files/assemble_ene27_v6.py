#!/usr/bin/env python3
"""ENE27 v6 (19 Dec): bonus clip top_la 0-5 (weak ocean shot) -> 9.1-13.4.
ENE27 v5 (19 Dec): #2 is now The Guy She Was Interested In (source guy.mp4 = KV motion), JJK clip sits under the JJK news line.
ENE27 v3 overlay plan (18 Dec 2026): from shots_ene27_<ver>.json + sections_ene27_<ver>.json write
bursts_ene27_<ver>.json (burst_overlay_v1 spec: hook burst + title card at 0 s, re-hook at the bonus-tease line, 3-shot mini re-hook at each title)
and clips_ene27_<ver>.txt (anime_clips_v2 insert args: CLIP-PLAN_v1 clips placed inside their own title, never over a burst, card or mascot reaction).
Usage: ENE_VER=v3 python3 assemble_ene27_v3.py"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__)); VER = os.environ.get('ENE_VER', 'v3'); S = '/tmp/claude-0/clips/s/'
shots = json.load(open(f'{HERE}/shots_ene27_{VER}.json'))['shots']; secs = json.load(open(f'{HERE}/sections_ene27_{VER}.json'))
t = 0; busy = []; rehook = None
for s in shots:
    if s.get('sting') or s.get('gif'): busy.append((t - 0.3, t + s['dur'] + 0.3))
    if s.get('stamp', {}).get('text') == '+ BONUS ONE PIECE': rehook = t; busy.append((t, t + 10.0))
    t += s['dur']
END = t - 5.0
B = lambda src, a, d=0.5: [S + src + '.mp4', a, d]
hook = [B('guy', 1.0), B('slf', 51.3), B('opm_viz', 48.2), B('opm_pv2', 27.0), B('sak_pv', 27.95), B('sak_pv', 17.9), B('sekiro', 34.15),
        B('mash', 22.8), B('yaiba2', 43.6), B('opm_pv2', 78.65)]
bursts = [{'at': 0.0, 'shots': hook, 'card': {'title': 'TOP 10 ANIME', 'sub': 'ENERO 2027', 'dur': 1.2}}]
bursts.append({'at': rehook, 'shots': [B('top_la', 46.2), B('top_la', 6.4), B('jjk4', 27.37), B('opm_pv2', 18.0), B('top_la', 26.3)]})
mini = {'10': [('yaiba2', 93.9), ('yaiba2', 61.7), ('yaiba2', 5.8)], '9': [('sw2', 8.55), ('sw2', 62.6), ('sw2', 66.3)],
        '8': [('akane', 21.8), ('akane', 39.3), ('akane', 35.3)], '7': [('hist2', 112.4), ('hist1', 32.7), ('hist2', 89.1)],
        '6': [('sekiro', 49.45), ('sekiro', 6.95)], '5': [('slf', 49.3), ('slf', 88.7), ('slf', 85.35)],
        '4': [('mash', 28.8), ('mash', 12.0), ('mash', 15.15)], '3': [('sak_pv', 37.35), ('sak_pv', 19.05), ('sak_pv', 30.2)],
        '2': [('guy', 2.0), ('guy', 7.5), ('guy', 10.5)], '1': [('opm_viz', 48.2 + 0.0 if False else 47.15), ('opm_viz', 17.35), ('opm_pv2', 10.75)],
        'B': [('top_la', 25.15), ('top_la', 20.1), ('top_la', 55.4)]}
CLIPS = {'10': [('yaiba2', 0.0, 5.0), ('yaiba2', 55.0, 59.4)], '9': [('sw2', 1.8, 6.8), ('sw2', 55.7, 60.2)], '8': [('akane', 25.9, 30.4), ('akane', 0.0, 5.0)],
         '7': [('hist2', 3.0, 8.0), ('hist2', 71.5, 75.9)], '6': [('sekiro', 17.4, 22.4), ('sekiro', 50.7, 55.7)], '5': [('slf', 29.3, 34.2), ('slf', 65.3, 69.8)],
         '4': [('mash', 6.4, 11.1)], '3': [('sak_pv', 0.0, 4.6), ('sak_pv', 32.6, 36.0)], '2': [('jjk4', 15.3, 20.3)],
         '1': [('opm_pv2', 36.8, 41.8), ('opm_pv2', 1.0, 6.0), ('opm_pv2', 28.2, 33.2), ('opm_viz', 41.0, 45.9)], 'B': [('top_la', 9.1, 13.4), ('top_la', 71.8, 75.9)]}
sec = [x for x in secs if x['kind'] == 'section']; key = lambda n: 'B' if 'Bonus' in n else (n.split('?')[-1].strip().split('.')[0] if '.' in n else None)
clips = []
for i, x in enumerate(sec):
    k = key(x['name']); end = sec[i + 1]['t'] - (1.4 if any(c['kind'] == 'card' and abs(c['t'] + 1.4 - sec[i + 1]['t']) < 0.01 for c in secs) else 0) if i + 1 < len(sec) else END
    if k not in mini: continue
    bursts.append({'at': x['t'], 'shots': [B(s, a, 0.45) for s, a in mini[k]]}); bb = (x['t'], x['t'] + 0.45 * len(mini[k]))
    blocked = busy + [bb] + [(b['at'], b['at'] + 0.5 * len(b['shots']) + 1.2) for b in bursts[:2]]
    cs = CLIPS[k]; slots = []; cur = bb[1] + 1.2
    if k == '2': cur = max(cur, [sum(z['dur'] for z in shots[:j]) for j, z in enumerate(shots) if z.get('stamp', {}).get('text') == 'OCTUBRE 2027'][0] + 0.5)  # v5: JJK clip only under the JJK news line
    for src, a, b in cs:
        L = b - a + 0.4
        while cur + L < end - 0.6 and any(not (cur + L <= u or cur >= v) for u, v in blocked + slots): cur += 0.2
        if cur + L >= end - 0.6: print('NO ROOM', k, src, a); continue
        slots.append((cur - 3.3, cur + L + 3.3)); clips.append(f'{S}{src}.mp4:{a}:{b}@{round(cur + 0.2, 2)}'); cur += L + 3.3
json.dump({'bursts': bursts}, open(f'{HERE}/bursts_ene27_{VER}.json', 'w'), indent=1)
open(f'{HERE}/clips_ene27_{VER}.txt', 'w').write('\n'.join(clips) + '\n')
tot = sum(float(c.split(':')[2].split('@')[0]) - float(c.split(':')[1]) for c in clips)
print(len(bursts), 'bursts', len(clips), 'clips', round(tot, 1), 's of', round(END, 1), f'= {100 * tot / END:.0f}%')
