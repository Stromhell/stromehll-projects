# Build EK_launch_kit_v2.html from EK_Title_Description_v3.txt. Never overwrites earlier versions.
import subprocess, base64, html, os, sys
D = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(D, '..', 'production', 'acts')
CH = ["Ethan Klein wrote his own rules","Hila and the brand","Mr Fair Use","The rulebook","Suing the reactors","How it came apart","Seven stories"]
def dur(f): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
t = 0; lines = []
for i, c in enumerate(CH):
    lines.append(f"{int(t//60)}:{int(t%60):02d} {c}"); t += dur(f'{A}/act{i}/act{i}.mp4')
total = f"{int(t//60)}:{int(t%60):02d}"
src = open(f'{D}/EK_Title_Description_v3.txt').read()
title = src.split('TITLE\n')[1].split('\n')[0]; others = src.split('(Other options: ')[1].split(')')[0]
desc = src.split('DESCRIPTION\n')[1].split('\nTAGS')[0].strip(); tags = src.split('TAGS\n')[1].strip()
thumb = base64.b64encode(open(f'{D}/EK_Thumbnail_v2.jpg', 'rb').read()).decode()
e = html.escape
kit = f'''<title>Ethan Klein Hila Klein Launch Kit</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;600&display=swap">
<style>
:root{{--bg:#f3f1ee;--fg:#1c1b22;--muted:#5d5a66;--card:#fff;--line:#dcd8d2;--gold:#b8860b;--display:'Anton',Impact,sans-serif;--body:'Inter',system-ui,sans-serif}}
@media (prefers-color-scheme:dark){{:root:not([data-theme="light"]){{--bg:#121117;--fg:#ecebf0;--muted:#a19eab;--card:#1c1b23;--line:#2e2c37;--gold:#e0b341;color-scheme:dark}}}}
:root[data-theme="dark"]{{--bg:#121117;--fg:#ecebf0;--muted:#a19eab;--card:#1c1b23;--line:#2e2c37;--gold:#e0b341;color-scheme:dark}}
body{{background:var(--bg);color:var(--fg);font:15px/1.55 var(--body);margin:0}}
main{{max-width:820px;margin:0 auto;padding-block:28px 60px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));display:grid;gap:22px}}
h1{{font:400 clamp(28px,5vw,42px)/1.1 var(--display);margin:0;text-wrap:balance}}
.eyebrow{{text-transform:uppercase;letter-spacing:.12em;font-size:12px;color:var(--gold);font-weight:600}}
img{{width:100%;border-radius:8px;display:block}}
section{{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:16px 18px;display:grid;gap:8px;min-width:0}}
h2{{margin:0;font-size:13px;text-transform:uppercase;letter-spacing:.1em;color:var(--muted);display:flex;justify-content:space-between;align-items:center;gap:8px}}
pre{{white-space:pre-wrap;word-break:break-word;margin:0;font:14px/1.55 var(--body)}}
button{{font:600 12px var(--body);border:1px solid var(--line);background:transparent;color:var(--fg);border-radius:6px;padding:4px 10px;cursor:pointer}}
button:focus-visible{{outline:2px solid var(--gold);outline-offset:2px}}
.facts{{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px}}
.facts div{{display:grid;gap:2px}} .facts b{{font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.08em}}
.big{{font:400 24px var(--display)}} .facts span:not(.big){{font-size:13px;color:var(--muted)}}
</style>
<main>
<div><div class="eyebrow">Stormi Explain Everything · launch kit · waiting for your OK</div><h1>{e(title)}</h1></div>
<section><h2>Thumbnail</h2><img src="data:image/jpeg;base64,{thumb}" alt="Thumbnail: HE BROKE THEM, a shocked cartoon Ethan beside his MY RULES notebook stamped BROKEN"></section>
<section><h2>Watch</h2><div>Full video: ethan-klein_full_v4.mp4 (1080p) plus a 720p copy, in project files (2d-history/ethan-klein/04 Renders) and Drive.</div>
<div class="facts"><div><b>Length</b><span class="big">{total}</span></div><div><b>Loudness</b><span class="big">-14 LUFS</span></div><div><b>Proposed slot</b><span class="big">Sat 12 Dec</span><span>16:00 UTC (9:30 PM IST), 48 h after the Gaza video (Thu 10 Dec). Every later regular long video moves back 48 h; Christmas 23 Dec and New Year 30 Dec stay fixed</span></div><div><b>End screen</b><span class="big">Last 5 s clean</span></div></div></section>
<section><h2>Title <button data-c="ti">Copy</button></h2><pre id="ti">{e(title)}</pre><pre style="color:var(--muted);font-size:13px">Other options: {e(others)}</pre></section>
<section><h2>Description + chapters <button data-c="de">Copy</button></h2><pre id="de">{e(desc)}</pre></section>
<section><h2>Tags ({len(tags)} chars) <button data-c="tg">Copy</button></h2><pre id="tg">{e(tags)}</pre></section>
<section><h2>Care taken</h2><pre>Source video used for research only; script is original, en-GB, about 1,190 words, 7 parts. Device: THE RULEBOOK, Ethan's own on-air rules, stamped BROKEN or PASSED as the story goes.
The woman involved is never named or shown. No children are drawn.
The October 2026 timeline is labelled HILA'S ACCOUNT on screen; the spousal support detail is labelled as a TMZ report; Ethan's words come from his own episodes and his 24 Nov statement, and he gets credit where he kept a rule (rule 4: PASSED).
Left out because they couldn't be confirmed: leaked private messages and the stream claims about other creators.
Real people are stylised cartoons with no likeness; no real logos.
Voice: your voice clone, louder mix. Voice QA, whisper word check and a listening check on the full mix; three lines were re-recorded after the listen (a garbled or swallowed word), the opening riser was turned down and the music now fades out at the end.
Thumbnail made in-house: the ElevenLabs connector needs reconnecting, so no credits were used.</pre></section>
</main>
<script>
document.querySelectorAll('button[data-c]').forEach(b=>b.addEventListener('click',()=>{{const el=document.getElementById(b.dataset.c);navigator.clipboard.writeText(el.textContent).then(()=>{{b.textContent='Copied'}},()=>{{const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Selected'}});}}));
</script>
'''
open(f'{D}/EK_launch_kit_v2.html', 'w').write(kit); print(total); print('\n'.join(lines))
