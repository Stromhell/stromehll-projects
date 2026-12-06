# Build LJ_Title_Description_v2.txt (chapters from final act lengths) + LJ_launch_kit_v1.html. Never overwrites earlier versions.
import subprocess, base64, html, os, sys
D = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(D, '..', 'production', 'acts')
CH = ["Who pays the bill?", "The seat next to Logan", "The walk-off", "The money", "The closet", "The strangers", "The prayer"]
def dur(f): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
t = 0; lines = []
for i, c in enumerate(CH):
    lines.append(f"{int(t//60)}:{int(t%60):02d} {c}"); t += dur(f'{A}/act{i}/act{i}.mp4')
total = f"{int(t//60)}:{int(t%60):02d}"
import re
src = open(f'{D}/LJ_Title_Description_v1.txt').read()
src = re.sub(r'0:00 Who pays the bill\?.*?5:45 The prayer', '\n'.join(lines), src, flags=re.S)
out = f'{D}/LJ_Title_Description_v2.txt'
open(out, 'w').write(src) if not os.path.exists(out) else None
title = src.split('TITLE\n')[1].split('\n')[0]; others = src.split('(Other options: ')[1].split(')')[0]
desc = src.split('DESCRIPTION\n')[1].split('\nTAGS')[0].strip(); tags = src.split('TAGS\n')[1].strip()
thumb = base64.b64encode(open(f'{D}/LJ_Thumbnail_v2.jpg', 'rb').read()).decode()
e = html.escape
kit = f'''<title>Logan Paul George Janko Launch Kit</title>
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
<section><h2>Thumbnail</h2><img src="data:image/jpeg;base64,{thumb}" alt="Thumbnail: HE WAS RIGHT, a grinning Logan hands a long receipt to a worried George"><pre style="color:var(--muted);font-size:13px">Made in-house: the ElevenLabs connector sign-in has expired, so no credits were used.</pre></section>
<section><h2>Watch</h2><div>Full video: logan-janko_full_v1.mp4 (1080p), attached in the thread and in project files (2d-history/logan-janko/04 Renders).</div>
<div class="facts"><div><b>Length</b><span class="big">{total}</span></div><div><b>Loudness</b><span class="big">-14 LUFS</span></div><div><b>Proposed slot</b><span class="big">Tue 8 Dec</span><span>16:00 UTC (9:30 PM IST), 48 h after the Undersea Cable video (live Sun 6 Dec). Every later regular long video moves back 48 h; Christmas 23 Dec and New Year 30 Dec stay fixed</span></div><div><b>End screen</b><span class="big">Last 5 s clean</span></div></div></section>
<section><h2>Title <button data-c="ti">Copy</button></h2><pre id="ti">{e(title)}</pre><pre style="color:var(--muted);font-size:13px">Other options: {e(others)}</pre></section>
<section><h2>Description + chapters <button data-c="de">Copy</button></h2><pre id="de">{e(desc)}</pre></section>
<section><h2>Tags ({len(tags)} chars) <button data-c="tg">Copy</button></h2><pre id="tg">{e(tags)}</pre></section>
<section><h2>Care taken</h2><pre>Source video used for research only; script is original, en-GB, about 1,170 words, 7 parts.
Every allegation is labelled on screen as GEORGE'S ACCOUNT, MARK'S ACCOUNT or LOGAN'S VERSION, and Logan's receipts get a fair shot of their own.
Left out because they couldn't be confirmed: a reported 2026 Coffeezilla settlement and a refiled buyer lawsuit. 2025 reports say the CryptoZoo case was dismissed with prejudice.
Bobby Lee's alleged grabbing is never shown, only a warning icon.
Real people are stylised cartoons with no likeness; brands (Impaulsive, Prime, Celsius, CryptoZoo) appear only as plain text, with no logos.
Voice: your voice clone, louder mix (VO over SFX and music). Voice QA clean on every part.</pre></section>
</main>
<script>
document.querySelectorAll('button[data-c]').forEach(b=>b.addEventListener('click',()=>{{const el=document.getElementById(b.dataset.c);navigator.clipboard.writeText(el.textContent).then(()=>{{b.textContent='Copied'}},()=>{{const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Selected'}});}}));
</script>
'''
open(f'{D}/LJ_launch_kit_v1.html', 'w').write(kit); print(total); print('\n'.join(lines))
