"""Script 3 VO v2 (slower, Pushpam 30 Nov): Kokoro af_heart (the voice approved on Script 5), one clip per scene, short rests (LESSONS.md 1.13).
Step 1 (python3 vo_v1.py): clips -> af_heart_v2/sNN.wav
Step 2 (~/.venvs/hf/bin/python vo_v1.py --time): Whisper word times -> beats_v2.json + vo_track_v2.wav"""
import json, os, re, sys, numpy as np, soundfile as sf
H = os.path.dirname(os.path.abspath(__file__)); LEAD = .35; SPEED = .84; OUT = os.path.join(H, "af_heart_v2")
S = json.load(open(os.path.join(H, "..", "..", "..", "02-storyboard", "build", "scenes_v6.json")))
FIX = [("2 a.m", "two A M,"), ("1:44 am", "one forty-four A M"), ("AND", "and"), ("12 premium", "twelve premium"), ("question for you…", "question for you."), ('"confidence score"', "confidence score"), ('"why does this need a graph?"', "why does this need a graph?")]
def say(t):
    for a, b in FIX: t = t.replace(a, b)
    return t
SILENT = {3: 3.8}
REST = {1: .7, 2: .6, 4: .7, 5: .9, 6: .5, 7: .6, 8: .7, 9: .7, 10: .8, 11: .8, 12: .9, 13: .7, 14: .7, 15: .7, 16: .8, 17: .5, 18: .9, 19: 4.6}
if "--time" not in sys.argv:
    from kokoro_onnx import Kokoro
    k = Kokoro("/tmp/kmodel/kokoro-v1.0.onnx", "/tmp/kmodel/voices-v1.0.bin"); os.makedirs(OUT, exist_ok=True)
    for s in S:
        if s["n"] in SILENT: continue
        a, sr = k.create(say(s["vo"]), voice="af_heart", speed=SPEED, lang="en-us")
        sf.write(os.path.join(OUT, f"s{s['n']:02d}.wav"), a, sr); print(s["n"], round(len(a) / sr, 2))
    sys.exit()
from transformers import pipeline
asr = pipeline("automatic-speech-recognition", model="openai/whisper-small.en")
out, t = [], 0.0
for s in S:
    n = s["n"]; wav = os.path.join(OUT, f"s{n:02d}.wav")
    if n in SILENT: d, words, vo, txt, wav = SILENT[n], [], 0, "", None
    else:
        a, sr = sf.read(wav); vo = len(a) / sr; d = LEAD + vo + REST[n]
        r = asr(wav, return_timestamps="word", chunk_length_s=30)["chunks"]
        words = [[re.sub(r"[^a-z0-9%'-]", "", c["text"].lower()), round(LEAD + (c["timestamp"][0] or 0), 3)] for c in r]
        txt = " ".join(c["text"].strip() for c in r)
    out.append(dict(scene=n, file=f"s{n:02d}", text=s["vo"], heard=txt, vo=round(vo, 3), wav=wav, dur=round(d, 3), start=round(t, 3), words=words))
    t += d
json.dump(out, open(os.path.join(H, "beats_v2.json"), "w"), indent=1)
sr = 24000; track = np.zeros(int(t * sr) + sr, dtype=np.float32)
for b in out:
    if b["wav"]:
        a, _ = sf.read(b["wav"], dtype="float32"); i = int((b["start"] + LEAD) * sr); track[i:i + len(a)] += a
sf.write(os.path.join(H, "vo_track_v2.wav"), track[:int(t * sr)], sr)
for b in out: print(b["file"], b["start"], b["dur"], "|", b["heard"])
print(len(out), "beats", round(t, 1), "s")
