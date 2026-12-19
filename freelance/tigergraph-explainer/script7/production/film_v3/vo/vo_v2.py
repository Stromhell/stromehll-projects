"""Script 7 VO v2 (Pushpam 18 Dec: make the VO slow): Kokoro af_heart (approved voice), speed .76, one clip per storyboard frame.
python3 vo_v2.py            -> af_heart_v2/fNN.wav
python3 vo_v2.py --time     -> faster-whisper word times -> beats_v2.json + vo_track_v2.wav"""
import json, os, re, sys, numpy as np, soundfile as sf
H = os.path.dirname(os.path.abspath(__file__)); LEAD = .35; SPEED = .76; OUT = os.path.join(H, "af_heart_v2")
S = json.load(open(os.path.join(H, "..", "scenes_v10.json")))
FIX = [("Neo4j", "Neo four J"), ("AI-ready", "AI ready"), ("Like, can", "Like: can"), ('"does it have vectors?"', "does it have vectors?"), ("role-based", "role based"), ("Not slides:", "Not slides."), ("45 minutes", "forty-five minutes"), ("15 properties", "fifteen properties"), ("50 million", "fifty million")]
def say(t):
    for a, b in FIX: t = t.replace(a, b)
    return t
REST = {"f01": .6, "f02": .5, "f03": .7, "f04": .5, "f05": .6, "f06": .6, "f07": .9, "f08": .5, "f09": .5, "f10": .6, "f11": .9, "f12": .5, "f13": .6, "f14": .6, "f15": .9, "f16": .5, "f17": .7, "f18": .6, "f19": .8, "f20": 4.2}
if "--time" not in sys.argv:
    from kokoro_onnx import Kokoro
    k = Kokoro("/tmp/kmodel/kokoro-v1.0.onnx", "/tmp/kmodel/voices-v1.0.bin"); os.makedirs(OUT, exist_ok=True)
    for s in S:
        t = say(s["vo"])
        if "--ph" in sys.argv: print(s["id"], k.tokenizer.phonemize(t, "en-us")); continue
        a, sr = k.create(t, voice="af_heart", speed=SPEED, lang="en-us")
        sf.write(os.path.join(OUT, s["id"] + ".wav"), a, sr); print(s["id"], round(len(a) / sr, 2), flush=True)
    sys.exit()
from faster_whisper import WhisperModel
asr = WhisperModel("small.en", device="cpu", compute_type="int8")
out, t = [], 0.0
for s in S:
    wav = os.path.join(OUT, s["id"] + ".wav"); a, sr = sf.read(wav); vo = len(a) / sr; d = LEAD + vo + REST[s["id"]]
    from scipy.signal import resample_poly
    a16 = resample_poly(a.astype("float32"), 2, 3).astype("float32")  # 24k -> 16k (the av decoder in faster-whisper is broken here)
    segs, _ = asr.transcribe(a16, word_timestamps=True, beam_size=5)
    ws = [w for g in segs for w in g.words]
    words = [[re.sub(r"[^a-z0-9%'-]", "", w.word.lower()), round(LEAD + w.start, 3)] for w in ws]
    out.append(dict(id=s["id"], text=s["vo"], heard=" ".join(w.word.strip() for w in ws), vo=round(vo, 3), dur=round(d, 3), start=round(t, 3), words=words))
    t += d
json.dump(out, open(os.path.join(H, "beats_v2.json"), "w"), indent=1)
sr = 24000; track = np.zeros(int(t * sr) + sr, dtype=np.float32)
for b in out:
    a, _ = sf.read(os.path.join(OUT, b["id"] + ".wav"), dtype="float32"); i = int((b["start"] + LEAD) * sr); track[i:i + len(a)] += a
sf.write(os.path.join(H, "vo_track_v2.wav"), track[:int(t * sr)], sr)
for b in out: print(b["id"], b["start"], b["dur"], "|", b["heard"])
print(len(out), "beats", round(t, 1), "s")
