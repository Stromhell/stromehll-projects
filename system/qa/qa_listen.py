#!/usr/bin/env python3
"""qa_listen.py (v1, 8 Dec 2026) - AUDIO listening QA for every render (acts, full videos, reels, shorts, songs).
Pushpam 8 Dec: "now u can listen to audio so apply that to all the videos going forward and include it in qc test".
Claude can't hear; this sends the render's audio to Google Gemini (free tier, project GEMINI_API_KEY) and gets a
timestamped report. Bake-off 8 Dec (Ritual song, known answers): gemini-3.5-flash got every section time right
within ~1 s and most lyrics; flash-lite models got the singer's gender and lyrics wrong -> default gemini-3.5-flash.

  python3 /mnt/project-files/system/qa/qa_listen.py FILE --kind act|full|reel|song [--script SCRIPT.md|VO.txt ...] [--out DIR]

Writes DIR/qa_listen.md. Every report states AUDIO TOKENS (>0 = the model really received the audio; 0 = do not trust).
Treat it as a second opinion: confirm any HIGH issue against voice_qa.py / qa_auto.py numbers or the transcript before fixing.
"""
import argparse, base64, json, os, subprocess, sys, tempfile, urllib.request, time
MODELS = ["gemini-3.5-flash", "gemini-3.8-flash", "gemini-flash-latest", "gemini-3.5-flash-lite"]
BASE = """You are a strict broadcast audio QC engineer and YouTube editor. Listen to the WHOLE audio track of this {kind}.
Report every problem with a timestamp (m:ss) and a severity HIGH / MEDIUM / LOW:
- Voice-over: robotic or AI-sounding delivery, glitches, metallic artefacts, mispronounced words or names, words cut off, lines repeated or missing, unnatural pauses, monotone, wrong emotion.
- Levels: music or SFX too loud over speech, speech too quiet, sudden volume jumps, clipping/distortion, hiss/noise, hum.
- Sound design: silent stretches with no music or SFX, missing SFX where action clearly happens, abrupt music cuts, music ending badly.
- Ending: abrupt end, last seconds (end screen) not clean.
Then give scores /10: voice naturalness, clarity, mix balance, sound design, overall. Then a prioritised fix list.
Only report what you actually hear; say "unsure" instead of guessing. Do not flatter."""
SONG = """You are a strict, experienced music producer and vocal coach. Listen to the whole track.
With timestamps (m:ss) and severity HIGH/MEDIUM/LOW, report: vocal pitch (warble, pitch-snapping, wobbly holds, off-key),
naturalness (AI/voice-conversion artefacts, metallic/phasey sound, slurred words), lyric clarity, dynamics (soft verses vs bigger
choruses, emotional build), mix (vocal vs music level, sibilance, mud, clipped endings, reverb/delay, width, doubles/harmonies, ad-libs).
Scores /10: vocal naturalness, pitch, clarity, emotion, mix, overall. Then a prioritised fix list. Be honest, do not flatter."""

def to_audio(src, dur):
    out = tempfile.mktemp(suffix=".mp3"); br = "96k" if dur < 900 else "48k"
    subprocess.run(["ffmpeg","-loglevel","error","-y","-i",src,"-vn","-ac","1" if dur>=900 else "2","-b:a",br,out], check=True)
    return out

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("file"); ap.add_argument("--kind", default="full", choices=["act","full","reel","song"])
    ap.add_argument("--script", nargs="+"); ap.add_argument("--out"); ap.add_argument("--model"); a = ap.parse_args()
    key = os.environ.get("GEMINI_API_KEY") or sys.exit("GEMINI_API_KEY not set")
    dur = float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",a.file],capture_output=True,text=True).stdout.strip() or 0)
    aud = to_audio(a.file, dur)
    prompt = SONG if a.kind == "song" else BASE.format(kind={"act":"video act","full":"full YouTube video","reel":"short / reel"}[a.kind])
    if a.script:
        txt = "\n".join(open(p, errors="ignore").read() for p in a.script)[:12000]
        prompt += "\n\nThe intended script / lyrics are below. Flag lines that are missing, cut, changed or mispronounced:\n" + txt
    body = {"contents":[{"parts":[{"inline_data":{"mime_type":"audio/mpeg","data":base64.b64encode(open(aud,"rb").read()).decode()}},{"text":prompt}]}]}
    text = None
    for m in ([a.model] if a.model else []) + MODELS:
        for attempt in range(2):
            try:
                req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent",
                    data=json.dumps(body).encode(), headers={"Content-Type":"application/json","x-goog-api-key":key})
                r = json.load(urllib.request.urlopen(req, timeout=600))
                text = "".join(p.get("text","") for p in r["candidates"][0]["content"]["parts"])
                at = sum(d.get("tokenCount",0) for d in r.get("usageMetadata",{}).get("promptTokensDetails",[]) if d.get("modality")=="AUDIO")
                break
            except Exception as e:
                msg = e.read().decode()[:200] if hasattr(e,"read") else str(e)[:200]
                print(f"[{m} attempt {attempt+1} failed] {msg}", file=sys.stderr); time.sleep(5)
        if text: break
    if not text: sys.exit("qa_listen: all models failed")
    verdict = "VERIFIED (model received the audio)" if at > 0 else "UNVERIFIED - 0 audio tokens, do NOT trust this report"
    out_dir = a.out or os.path.splitext(a.file)[0] + "_qa"; os.makedirs(out_dir, exist_ok=True)
    md = f"# qa_listen: {os.path.basename(a.file)}\nkind {a.kind} | {dur/60:.1f} min | model {m} | AUDIO TOKENS {at}: {verdict}\n\n{text}\n"
    open(os.path.join(out_dir,"qa_listen.md"),"w").write(md); print(md); print("written:", os.path.join(out_dir,"qa_listen.md"))
if __name__ == "__main__": main()
