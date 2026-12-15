# Script 3 VO v3 (Pushpam 15 Dec): Kokoro read "A M" as "uh em" (phoneme ɐ ˈɛm). Re-voice s01 + s08 from phonemes with ˈeɪ ˈɛm, speed matched so each clip keeps its v2 length (timing unchanged). Other clips = af_heart_v2.
import json, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro("/tmp/kmodel/kokoro-v1.0.onnx", "/tmp/kmodel/voices-v1.0.bin")
S = {s["n"]: s["vo"] for s in json.load(open("/mnt/project-files/freelance/tigergraph-explainer/02-storyboard/build/scenes_v6.json"))}
FIX = [("2 a.m", "two A M,"), ("1:44 am", "one forty-four A M"), ("12 premium", "twelve premium"), ("question for you…", "question for you.")]
def say(t):
    for a, b in FIX: t = t.replace(a, b)
    return t
O = "/mnt/project-files/freelance/tigergraph-explainer/script3/production/vo/af_heart_v2/"
for n, sp in ((1, .84 * 10.112 / 9.813), (8, .84 * 11.904 / 11.477)):
    ph = k.tokenizer.phonemize(say(S[n]), "en-us").replace("ɐ ˈɛm", "ˈeɪ ˈɛm")
    a, sr = k.create(ph, voice="af_heart", speed=sp, lang="en-us", is_phonemes=True)
    o, _ = sf.read(O + f"s{n:02d}.wav"); sf.write(f"s{n:02d}.wav", a, sr); print(n, round(sp, 4), round(len(o)/sr, 3), round(len(a)/sr, 3))
