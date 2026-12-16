# Build KS_Title_Description_v3.txt (chapters from act lengths) + KS_launch_kit_v2.html. Never overwrites earlier versions.
import subprocess, base64, html, os, sys
D = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(D, '..', 'production', 'acts')
CH = ["The video that changed everything", "The bedroom in Watford", "The fighter", "The year of losses",
      "Leaving the Sidemen", "Two stories", "Falling upwards"]
def dur(f): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
t = 0; lines = []
for i, c in enumerate(CH):
    lines.append(f"{int(t//60)}:{int(t%60):02d} {c}"); t += dur(f'{A}/act{i}/act{i}.mp4')
total = f"{int(t//60)}:{int(t%60):02d}"
src = open(f'{D}/KS_Title_Description_v1.txt').read().replace('CHAPTERS (filled from the final cut)', '\n'.join(lines))
src = src.replace('He never said who, when or what. The Sidemen have never answered.', 'He never said who, when or what. One member, Harry, has reacted online, but the Sidemen as a group have never officially answered.')
src = src.replace('and the summer his story kept changing.', 'the summer his story kept changing, and where he is now: retired from boxing at the Copper Box in October 2026, back in charge at Misfits and signing Michael "Venom" Page.')
src = src.replace('and his October 2026 video;', 'and his October 2026 video; his retirement fight at the Copper Box Arena (October 2026); Misfits Boxing announcements;')
src = src.replace('is his own claim; the Sidemen have not responded', 'is his own claim; the Sidemen have not officially responded')
src = src.replace('ksi downfall,', 'ksi downfall, ksi retires, ksi misfits,')
out = f'{D}/KS_Title_Description_v3.txt'
open(out, 'w').write(src) if not os.path.exists(out) else None
title = src.split('TITLE\n')[1].split('\n')[0]; others = src.split('(Other options: ')[1].split(')')[0]
desc = src.split('DESCRIPTION\n')[1].split('\nTAGS')[0].strip(); tags = src.split('TAGS\n')[1].strip()
thumb = base64.b64encode(open(f'{D}/KS_Thumbnail_v1.jpg', 'rb').read()).decode()
e = html.escape
kit = f'''<title>KSI Sidemen Launch Kit</title>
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
<section><h2>Thumbnail</h2><img src="data:image/jpeg;base64,{thumb}" alt="Thumbnail: TWO STORIES, a sad KSI on the left and the six Sidemen walking away"><pre style="color:var(--muted);font-size:13px">Made in-house: the ElevenLabs connector sign-in has expired, so no credits were used.</pre></section>
<section><h2>Watch</h2><div>Full video: ksi-sidemen_full_v2.mp4 (1080p), attached in the thread and in project files (2d-history/ksi-sidemen/04 Renders).</div>
<div class="facts"><div><b>Length</b><span class="big">{total}</span></div><div><b>Loudness</b><span class="big">-14 LUFS</span></div><div><b>Proposed slot</b><span class="big">Fri 4 Dec</span><span>16:00 UTC (9:30 PM IST), 48 h after Linus Tech Tips (booked Wed 2 Dec). Every later regular long video moves back 48 h; Christmas 23 Dec and New Year 30 Dec stay fixed</span></div><div><b>End screen</b><span class="big">Last 5 s clean</span></div></div></section>
<section><h2>Title <button data-c="ti">Copy</button></h2><pre id="ti">{e(title)}</pre><pre style="color:var(--muted);font-size:13px">Other options: {e(others)}</pre></section>
<section><h2>Description + chapters <button data-c="de">Copy</button></h2><pre id="de">{e(desc)}</pre></section>
<section><h2>Tags ({len(tags)} chars) <button data-c="tg">Copy</button></h2><pre id="tg">{e(tags)}</pre></section>
<section><h2>Care taken</h2><pre>Source video used for research only; script is original, en-GB, about 1,170 words, 7 parts.
KSI's "toxic" and "physical" account is framed as his claim. Harry's online reaction is noted, and the Sidemen have no official response. The slur from 2023 is never written or spoken (bleep card).
Updated with the latest news: retired at the Copper Box in October, MVP signed to Misfits, and his "cute" verdict on Jake Paul's Christmas Eve fight in Dubai.
No invented figures: Prime sales are labelled Bloomberg (2023) and Forbes (2025) estimates.
Real people are stylised cartoons with no likeness; brands appear only as plain text, with no logos.
Voice: your voice clone, louder mix (VO over SFX and music). Lines that failed voice QA were re-recorded.</pre></section>
</main>
<script>
document.querySelectorAll('button[data-c]').forEach(b=>b.addEventListener('click',()=>{{const el=document.getElementById(b.dataset.c);navigator.clipboard.writeText(el.textContent).then(()=>{{b.textContent='Copied'}},()=>{{const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Selected'}});}}));
</script>
'''
open(f'{D}/KS_launch_kit_v2.html', 'w').write(kit); print(total); print('\n'.join(lines))
