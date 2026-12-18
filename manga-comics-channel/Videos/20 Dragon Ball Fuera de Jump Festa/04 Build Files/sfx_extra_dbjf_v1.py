#!/usr/bin/env python3
"""DBJF extra SFX track v1 (18 Dec 2026, ANIME-EDIT-RULES-v3 E9 "sound effects everywhere", Pushpam 21:35 UTC).
On top of the one-per-shot SFX that mix.py already lays from the timeline, this adds: animated-slate events (whoosh in, impact, pops,
whoosh out), a comic pop when each mascot sticker appears, a stamp hit, a whoosh on every anime clip insert, then fills any gap so there is
>= 1 SFX per 5 s in the first minute and >= 1 per 10 s after. Writes a 48 kHz stereo wav to mix in before final levelling, plus a json log.
usage: python3 sfx_extra_dbjf_v1.py SHOTS_JSON CLIPSPEC_TXT SFX_DIR OUT.wav"""
import sys, json, os
import numpy as np, soundfile as sf
SH, CS, SD, OUT = sys.argv[1:5]
GAIN = {'hit': 0.32, 'pop': 0.38, 'whoosh_soft': 0.36, 'whoosh': 0.28, 'stamp': 0.3, 'riser': 0.25}
shots = json.load(open(SH))['shots']; t = 0.0; ev = []; base = []
for sh in shots:
    if sh.get('sfx'): base.append(t)
    for e in sh.get('sfx_events', []): ev.append((t + e['t'], e['sfx']))
    for g in ('gif', 'gif2'):
        c = sh.get(g)
        if c and not c.get('stream'): ev.append((t + c.get('at', 0) * sh['dur'] + 0.05, 'pop'))
    if sh.get('stamp'): ev.append((t + sh['stamp'].get('at', 0.3) * sh['dur'], 'stamp'))
    t += round(sh['dur'] * 30) / 30
total = t
cuts = np.cumsum([0] + [round(s['dur'] * 30) / 30 for s in shots])
for spec in open(CS).read().split():
    if '@' in spec: ev.append((float(spec.split('@')[1]) + 0.2, 'whoosh_soft'))
def have(a, b): return any(a <= x < b for x in [e[0] for e in ev] + base)
x = 0.0
while x < total - 5:
    win = 5.0 if x < 60 else 10.0
    if not have(x, x + win):
        c = [k for k in cuts if x <= k < x + win]; at = c[len(c) // 2] if c else x + win / 2
        ev.append((at, 'whoosh_soft'))
    x += win
ev.sort(); sr = 48000; out = np.zeros((int((total + 1) * sr), 2), 'float32'); cache = {}
for at, name in ev:
    if name not in cache:
        a, r = sf.read(os.path.join(SD, name + '.wav'), dtype='float32')
        if a.ndim == 1: a = np.stack([a, a], 1)
        if r != sr:
            idx = np.arange(0, len(a), r / sr); a = np.stack([np.interp(idx, np.arange(len(a)), a[:, k]) for k in range(2)], 1).astype('float32')
        cache[name] = a[:, :2] * GAIN.get(name, 0.3)
    a = cache[name]; i = int(at * sr); j = min(len(out), i + len(a)); out[i:j] += a[:j - i]
sf.write(OUT, out, sr)
allt = sorted([e[0] for e in ev] + base)
d1 = sum(1 for v in allt if v < 60) / 60 * 5; d2 = sum(1 for v in allt if v >= 60) / max(1, total - 60) * 10
json.dump({'events': [[round(a, 2), n] for a, n in ev], 'shot_sfx': len(base), 'per5s_first_min': round(d1, 2), 'per10s_after': round(d2, 2)}, open(OUT[:-4] + '.json', 'w'), indent=0)
print(f'{len(ev)} extra SFX + {len(base)} shot SFX; first minute {d1:.1f} per 5 s, after {d2:.1f} per 10 s')
