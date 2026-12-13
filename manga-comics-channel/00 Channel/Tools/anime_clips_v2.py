"""Anime clip inserts for Stormi Knows Anime (Pushpam 13 Dec 2026): mix short REAL anime clips over a finished
manga-page video so it is not all black-and-white static. Rules enforced: each clip <= 5 s target, HARD max 10 s
(Pushpam), clips never back to back, burned subtitles cropped off (crop top 74% of frame), channel logo kept on top,
source audio muted (our VO + music keep playing).
v2 (Pushpam 13 Dec 22:19 UTC "make transitions smooth"): every clip dissolves in and out with a 0.4 s alpha crossfade
(the clip window is padded 0.2 s each side so the full clip still shows); no hard cuts between manga and anime.
Find sources:  python3 anime_clips_v1.py find "one piece elbaph trailer"      (archive.org official trailers/PVs)
Get source:    python3 anime_clips_v1.py get <archive identifier> OUT.mp4
Insert:        python3 anime_clips_v2.py insert BASE.mp4 OUT.mp4 SRC.mp4:IN:OUT@AT [SRC2.mp4:IN:OUT@AT ...]
Pick moments where the VO names the character/place on screen in the clip; check stills before encoding."""
import sys, json, subprocess, urllib.request, urllib.parse
LOGO = "/mnt/project-files/manga-comics-channel/00 Channel/Branding/01 Drafts v2/ska_logo_1024.png"
X = 0.4  # crossfade seconds
CROP = "crop=iw*0.7406:ih*0.7407:(iw-iw*0.7406)/2:0,scale=1920:1080"  # cuts bottom subs/credits

def find(q):
    u = "https://archive.org/advancedsearch.php?" + urllib.parse.urlencode({"q": f"title:({q}) AND mediatype:movies", "fl[]": ["identifier", "title"], "rows": 25, "output": "json"}, doseq=True)
    for d in json.load(urllib.request.urlopen(u, timeout=30))["response"]["docs"]: print(d["identifier"], "|", d["title"][:90])

def get(ident, out):
    m = json.load(urllib.request.urlopen(f"https://archive.org/metadata/{ident}", timeout=30))
    f = max((f for f in m["files"] if f["name"].endswith((".mp4", ".mkv", ".webm"))), key=lambda f: int(f.get("size", 0)))
    subprocess.run(["curl", "-sL", "-o", out, f"https://archive.org/download/{ident}/" + urllib.parse.quote(f["name"])], check=True)

def insert(base, out, specs):
    ins = []
    for s in specs:
        src, rest = s.rsplit(":", 2)[0], s.rsplit(":", 2)[1:]
        a, b_at = rest; b, at = b_at.split("@"); a, b, at = float(a), float(b), float(at)
        assert 0 < b - a <= 10, f"clip {s} is {b-a:.1f} s: max 10 s"
        ins.append((src, a, b, at))
    ins.sort(key=lambda x: x[3])
    for p, q in zip(ins, ins[1:]): assert q[3] - (p[3] + p[2] - p[1]) >= 3, "keep >= 3 s of manga between clips"
    cmd, fc = ["ffmpeg", "-v", "error", "-y", "-i", base], ["[0:v]fps=30,format=yuv420p,setsar=1[v0]"]
    for i, (src, a, b, at) in enumerate(ins, 1):
        cmd += ["-i", src]; a2, b2, at2 = max(0, a - X / 2), b + X / 2, max(0, at - X / 2); d = b2 - a2
        fc.append(f"[{i}:v]{CROP},fps=30,setsar=1,trim={a2}:{b2},setpts=PTS-STARTPTS,format=yuva420p,fade=t=in:st=0:d={X}:alpha=1,fade=t=out:st={d-X:.3f}:d={X}:alpha=1,setpts=PTS+{at2}/TB[c{i}]")
        fc.append(f"[v{i-1}][c{i}]overlay=eof_action=pass[v{i}]")
    cmd += ["-i", LOGO]; n = len(ins)
    en = "+".join(f"between(t,{at},{at+b-a})" for _, a, b, at in ins)
    fc.append(f"[{n+1}:v]scale=110:110[lg];[v{n}][lg]overlay=1700:62:enable='{en}'[v]")
    cmd += ["-filter_complex", ";".join(fc), "-map", "[v]", "-map", "0:a", "-c:v", "libx264", "-crf", "20", "-c:a", "copy", "-movflags", "+faststart", out]
    subprocess.run(cmd, check=True)

if __name__ == "__main__":
    c = sys.argv[1]
    if c == "find": find(" ".join(sys.argv[2:]))
    elif c == "get": get(sys.argv[2], sys.argv[3])
    elif c == "insert": insert(sys.argv[2], sys.argv[3], sys.argv[4:])
