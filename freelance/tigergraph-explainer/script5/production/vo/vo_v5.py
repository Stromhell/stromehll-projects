"""Script 5 v5 VO timing (client note 29 Nov: pauses too long). Same af_heart_v4 clips and word times; only the rests
between lines are shortened. Writes beats_v5.json + vo_track_v5.wav. usage: python3 vo_v5.py"""
import json, os, numpy as np, soundfile as sf
H = os.path.dirname(os.path.abspath(__file__)); LEAD = .35
B = json.load(open(os.path.join(H, "beats_v4.json")))
REST = {"f01a": .35, "f01b": .45, "f01c": 1.3, "f03a": 1.0, "f05a": .7, "f05b": .7, "f05c": 1.3, "f06a": .7, "f06b": 1.2, "f07": 1.2,
        "f08a": .8, "f08b": 1.4, "f09": 1.3, "f10a": .8, "f10b": 1.3, "f11": 1.3, "f12a": 1.0, "f12b": 1.5}
SILENT = {"f02a": 2.3, "f02b": 2.5, "f04": 5.5, "f13": 6.5, "f14": 7.5}
t = 0.0
for b in B:
    f = b["file"]
    b["dur"] = round(SILENT[f] if not b["wav"] else LEAD + b["vo"] + REST[f], 3); b["start"] = round(t, 3); t += b["dur"]
    if b["wav"]: b["wav"] = os.path.join(H, "af_heart_v4", f + ".wav")
json.dump(B, open(os.path.join(H, "beats_v5.json"), "w"), indent=1)
sr = 24000; track = np.zeros(int(t * sr) + sr, dtype=np.float32)
for b in B:
    if b["wav"]:
        a, r = sf.read(b["wav"], dtype="float32"); assert r == sr; i = int((b["start"] + LEAD) * sr); track[i:i + len(a)] += a
sf.write(os.path.join(H, "vo_track_v5.wav"), track[:int(t * sr)], sr)
for b in B: print(b["scene"], b["file"], b["start"], b["dur"])
print(round(t, 1), "s")
