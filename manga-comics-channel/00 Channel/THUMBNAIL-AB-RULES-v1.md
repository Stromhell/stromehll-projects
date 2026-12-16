# Thumbnail + A/B test rules v1 (16 Dec 2026, Pushpam)
Sources: Pushpam 16 Dec 21:18 UTC ("create thumbnail on YouTube Studio with the AI tools there when posting videos; if the laptop is not open, wait and create when it opens; also create the thumbnail test there with 3 thumbnails and titles") and 21:23 UTC ("check every thumbnail with the viral tool, it must score 8/10 in engagement and click-through rate").

## Every long video, once it is live on YouTube (Zernio uploads at the booked time)
1. In Pushpam's Chrome: Studio > video > Ask Studio > "Create 3 thumbnails for my video '<title>' (<yt id>). Spanish text, 2-3 words, one huge emotional face, high contrast, no logo in corners." Takes ~5-8 min.
2. Pull the images out: JS in the Studio tab, fetch(img.src,{credentials:'include'}) -> PUT to a Zernio /media/presign uploadUrl -> curl the publicUrl into 06 Launch/thumb_studio_ai/.
3. `python3 Tools/thumbs/thumb_gate_v1.py fix IN.png OUT.jpg` (1280x720, our logo top-right covers Studio's stray logos).
4. `thumb_gate_v1.py grid GRID.jpg CANDS...` -> judge each at tiny size among niche outliers (Tools/thumbs/niche_ref, refreshed by the daily Studio research job); `thumb_gate_v1.py score --id ID --cand F --ctr X --eng Y --notes "..."`. Use ONLY thumbs with CTR >= 8 AND engagement >= 8 (our own thumbs too).
5. Video > A/B testing > "Title and thumbnail": 3 passing thumbs + 3 titles (current title, reveal-first title, WHY-question title). Upload thumbs via JS DataTransfer into the hidden file inputs (fetch from media.zernio.com, CORS ok). Set test, then Save.
6. If fewer than 3 thumbs pass, ask Ask Studio again (new concepts) before testing; never test a failing thumb.
7. Laptop/Chrome not reachable: retry every hour until it is (max 24 h), then do it.
Log results in GATE-LOG and the lessons hub. Never stop a test someone else started; add ours on videos without a running test.
