import json, html, sys
link = sys.argv[1]; LEN = sys.argv[2]; VER = sys.argv[3]; LUFS = sys.argv[4]
src = open('base-kit.html').read()
head = src[:src.index('<body>')]; tail = src[src.index('</main><script>'):]
desc = open('youtube-description_v2.txt').read(); tags = json.load(open('youtube-tags_v1.json'))
chap = [l for l in desc.split('\n') if len(l) > 4 and l[0].isdigit() and ':' in l[:6]]
T = "The CRAZIEST Financial Scams In History"
E = html.escape
b = f"<body><main>\n<h1>{E(T)}</h1>\n<p class=\"sub\">Finance with Stromi · video 17 · launch kit {VER}. Waiting for Pushpam's OK. Nothing is booked yet.</p>\n"
b += f'<section><h2>Full video ({VER})</h2><div class="meta"><div><b>Length</b>{LEN}</div><div><b>Format</b>1920×1080, 24 fps CFR, {LUFS}</div><div><b>End screen</b>clean last 5 s</div><div><b>Watch</b><a href="{link}">Open on Drive</a></div><div><b>Thumbnail note</b>Made in-house: ElevenLabs image credits ran out</div></div></section>\n'
b += '<section><h2>Thumbnail</h2><img src="thumb.jpg" alt="Thumbnail: THE CRAZIEST SCAMS IN HISTORY, a con man beside a giant money machine with cash flying, red tag BILLIONS GONE"></section>\n'
b += f'<section><h2>Title</h2><ol class="titles"><li><span class="n">1</span><span class="t">{E(T)}</span><span class="c">{len(T)} chars</span><span class=pill>Pushpam\'s title (used as given)</span></li></ol></section>\n'
b += f'<section><h2>Description <button data-copy="desc">Copy</button></h2><pre id="desc">{E(desc)}</pre></section>\n'
b += '<section><h2>Chapters</h2><ul class="chap">' + ''.join(f'<li><code>{c.split(" ",1)[0]}</code> {E(c.split(" ",1)[1])}</li>' for c in chap) + '</ul></section>\n'
b += '<section><h2>Tags <button data-copy="tagtxt">Copy</button></h2><div class="tags">' + ''.join(f'<span class="tag{" const" if i < 10 else ""}">{E(t)}</span>' for i, t in enumerate(tags)) + '</div><p class="sub" style="margin:10px 0 0;font-size:12px">Dashed = constant Finance channel tags (always kept). Others are this video\'s own.</p><span id="tagtxt" hidden>' + E(', '.join(tags)) + '</span></section>\n'
b += '<section><h2>Pinned first comment <button data-copy="fc">Copy</button></h2><p id="fc" style="margin:0">Ponzi, Madoff, Theranos, FTX: which one would have fooled you? Be honest. Drop the scam that shocked you most below, and the one you want us to cover next.</p></section>\n'
b += '<section><h2>Posting plan</h2><div class="meta"><div><b>Channel</b>Finance with Stromi (YouTube)</div><div><b>Proposed slot</b>Tue 15 Dec 2026, 16:00 UTC (9:30 PM IST)</div><div><b>Status</b>Not booked. Books after Pushpam\'s OK</div></div></section>\n'
open(sys.argv[5] if len(sys.argv) > 5 else 'launch-kit.html', 'w').write(head + b + tail)
