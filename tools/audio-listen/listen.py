#!/usr/bin/env python3
"""Listen to an audio file with Gemini (audio-understanding model) and get a critique.
Usage: python3 listen.py FILE.mp3 [--ask "question"] [--mode song|voice|general] [--model gemini-3.5-flash-lite] [--out report.md]
Needs GEMINI_API_KEY in env (never print it). Sends the audio to Google's Gemini API."""
import argparse, base64, json, os, subprocess, sys, tempfile, urllib.request, mimetypes
PROMPTS = {
"song": """You are a strict, experienced music producer and vocal coach. Listen to the whole track carefully.
Report with timestamps (m:ss) for every issue:
1. Vocal pitch: warble, robotic pitch-snapping, wobbly sustained notes, off-key notes.
2. Voice quality: does it sound like a natural human singer or AI/voice-converted artefacts (metallic, phasey, glitches, slurred words)?
3. Lyrics: list any words/lines that are unclear, mumbled, or missing.
4. Dynamics: are verses softer and choruses bigger? Does it build emotionally?
5. Mix: vocal level vs music, sibilance, muddiness, clipped endings, reverb/delay, stereo width, harmonies/doubles, ad-libs.
6. Arrangement and overall feel.
Then give: scores out of 10 (vocal naturalness, pitch, clarity, emotion, mix, overall) and a prioritised fix list. Be honest; do not flatter.""",
"voice": "You are a voice director. Listen and report with timestamps: naturalness, robotic artefacts, pronunciation errors, pacing, emotion, noise/hiss, clipping. Score each /10 and list fixes.",
"general": "Listen carefully and describe exactly what you hear, with timestamps, then note any audio problems.",
}
def main():
    ap = argparse.ArgumentParser(); ap.add_argument("file"); ap.add_argument("--ask", default="")
    ap.add_argument("--mode", default="song", choices=PROMPTS); ap.add_argument("--model", default="gemini-3.5-flash")
    ap.add_argument("--out"); a = ap.parse_args()
    key = os.environ.get("GEMINI_API_KEY") or sys.exit("GEMINI_API_KEY not set")
    src = a.file
    if os.path.getsize(src) > 14_000_000 or not src.lower().endswith((".mp3", ".wav", ".m4a", ".flac", ".ogg", ".aac")):
        tmp = tempfile.mktemp(suffix=".mp3"); subprocess.run(["ffmpeg","-loglevel","error","-y","-i",src,"-vn","-ac","2","-b:a","128k",tmp],check=True); src = tmp
    mime = mimetypes.guess_type(src)[0] or "audio/mpeg"
    if mime == "audio/x-wav": mime = "audio/wav"
    data = base64.b64encode(open(src,"rb").read()).decode()
    prompt = PROMPTS[a.mode] + ("\n\nAlso answer: " + a.ask if a.ask else "")
    body = {"contents":[{"parts":[{"inline_data":{"mime_type":mime,"data":data}},{"text":prompt}]}]}
    for model in [a.model, "gemini-3.8-flash", "gemini-flash-latest", "gemini-3.5-flash-lite"]:
        req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
            data=json.dumps(body).encode(), headers={"Content-Type":"application/json","x-goog-api-key":key})
        try:
            r = json.load(urllib.request.urlopen(req, timeout=300))
            text = "".join(p.get("text","") for p in r["candidates"][0]["content"]["parts"]); break
        except Exception as e:
            msg = e.read().decode()[:300] if hasattr(e,"read") else str(e); print(f"[{model} failed] {msg}", file=sys.stderr); text = None
    if not text: sys.exit("all models failed")
    out = f"# Listen report: {os.path.basename(a.file)} (model {model}, mode {a.mode})\n\n{text}\n"
    if a.out: open(a.out,"w").write(out)
    print(out)
if __name__ == "__main__": main()
