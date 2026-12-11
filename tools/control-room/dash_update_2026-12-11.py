import json,sys
ST=sys.argv[1]; p=ST+'/dash.json'; d=json.load(open(p))
d['channels']=[
 {"id":"S","name":"Stormi Explain Everything","short":"Stormi","about":"History, business and creator-drama explainers in 2D, for a UK audience.",
  "status":"Gaza went live 10 Dec. Ethan Klein goes live 12 Dec 16:00 UTC, then Secret Service 14 Dec and Hunter-Gatherers 16 Dec. A new video from youtu.be/0bQmmugJ99A is queued next.",
  "cadence":"One long video every 48 h at 16:00 UTC, grouped by topic. Christmas (23 Dec) and New Year (30 Dec) stay at 18:30 UTC. Shorts in UK evenings.",
  "voice":"Pushpam's voice clone, made louder"},
 {"id":"F","name":"Finance with Stromi","short":"Finance","about":"Money explainers in the rubber-hose cartoon style, with character skits between the narration.",
  "status":"Rockefeller went live 11 Dec. Booked every other day to 29 Dec (Minimalist 13, Scams 15, Inflation 17, Generational Wealth 19, Myths 23, Investing Order 25, Questions 27, Kakeibo 29). Next free slot 31 Dec.",
  "todo":"Video 20 Money Laundering is still waiting for your OK (slot 21 Dec).",
  "cadence":"At least 48 h after the channel's previous video, at a best time (13:00, 16:00, 17:00 or 22:00 UTC).","voice":"Kokoro narrator and character voices"},
 {"id":"D","name":"DumDown","short":"DumDown","about":"Funny Marvel and pop-culture explainers. Long-form only, painted backgrounds, cinematic camera.",
  "status":"Wakanda Forever went live 11 Dec. Doomsday trailer at 0.25x books 13 Dec and Doom vs Strange 15 Dec. Backlog is empty; next free slot 17 Dec.",
  "cadence":"At least 48 h after the channel's previous video, at a best time (13:00, 16:00, 17:00 or 22:00 UTC).","voice":"Narrator voice (Kokoro, ElevenLabs allowed)"},
 {"id":"A","name":"Stormi Knows Anime","short":"Anime","about":"One Piece, Boruto and Naruto spoilers, theories and news in Spanish for Latin America. Claude runs it end to end.",
  "status":"8 subscribers on 11 Dec, target more than 30 by 15 Jan (milestones 11 by 15 Dec, 15 by 22 Dec, 20 by 29 Dec, 25 by 5 Jan, 29 by 12 Jan). A long video every night at 23:00 UTC: OP 1202 theory 11 Dec, Naruto live action 13, Imu 14, God Valley 15, Naruto sealed 16, Sarada Mangekyo 17 Dec. Demon Slayer Infinity Castle Part 2 is shelved.",
  "cadence":"One long video a day at 23:00 UTC, plus Shorts that point to it.","voice":"Chatterbox Spanish for longs, Kokoro for Shorts"},
 {"id":"B","name":"Stromhell daily Shorts","short":"Stromhell","about":"A new blocky-3D story Short every day on the Stromhell YouTube channel (@bhothard3brothers), also posted to the Stormi Instagram.",
  "status":"Reels go out 12 and 13 Dec. Daily stories start 14 Dec: 1 'My Cat Shrank Me to 1.7 mm' (booked), 2 'Doors to other worlds' (15 Dec), 3 'My Brother Made Earth Spin 17x Faster' (16 Dec, script passed the gate at 8.17).",
  "cadence":"Daily at 14:30 UTC from 14 Dec, about 75 seconds each.","voice":"Pushpam's voice clone"},
 {"id":"C","name":"Clips channel","short":"Clips","about":"9:16 clips cut from long streams for YouTube.",
  "status":"Stopped on 26 Nov at your ask. Clips that were already booked on YouTube stay as they are. Restarts only when you say so.",
  "cadence":"Paused.","voice":"Original stream audio"}]
d['now']=[
 {"area":"Stromhell Shorts","ch":"B","state":"making","title":"Story 3: My Brother Made Earth Spin 17x Faster","note":"Script passed the viral gate (8.17). Rendering for 16 Dec 14:30 UTC on YouTube and the Stormi Instagram."},
 {"area":"Stromhell Shorts","ch":"B","state":"booked","title":"Story 1: My Cat Shrank Me to 1.7 mm","note":"Booked 14 Dec 14:30 UTC on YouTube and Instagram. Views will be checked against its gate score."},
 {"area":"Anime","ch":"A","state":"making","title":"Sarada's Mangekyo explained","note":"One rework round, then it books 17 Dec 23:00 UTC whatever the score. Shorts only if they reach 8/10."},
 {"area":"Anime","ch":"A","state":"booked","title":"Test posts: OP 1202, Imu, God Valley, Naruto sealed","note":"Posted below the gate on purpose. The daily scout compares 72 h views with the gate scores and tunes the gate."},
 {"area":"Stormi","ch":"S","state":"queued","title":"New video from youtu.be/0bQmmugJ99A","note":"Next Stormi long in production; it takes the next free 48 h slot."},
 {"area":"Freelance","ch":"X","state":"waiting","title":"TigerGraph Script 7 storyboard v8","note":"Sent for review."},
 {"area":"Freelance","ch":"X","state":"waiting","title":"TigerGraph Script 3 animation v5","note":"Sent for final OK."},
 {"area":"Freelance","ch":"X","state":"done","title":"TigerGraph Script 5 v17 (.mov)","note":"Delivered."},
 {"area":"Songs","ch":"X","state":"waiting","title":"Create songs","note":"The songs thread is waiting on you since 9 Dec."}]
d['stormiLines']=[
 {"line":"2D long videos","state":"working","video":"Next: video from youtu.be/0bQmmugJ99A","note":"Every new Stormi long is 2D (since 22 Nov). Ethan Klein is booked for 12 Dec."},
 {"line":"Blocky-3D Shorts","state":"working","video":"Story 3 Earth Spin","note":"One story a day for Stromhell YouTube and the Stormi Instagram."},
 {"line":"3D","state":"stopped","note":"No new 3D videos. Stormi is 2D only."},
 {"line":"Facts shorts","state":"stopped","note":"Stopped. Shorts 35-84 ran to 13 Dec; next number is 85."}]
R=lambda t,dd,new=False:({"t":t,"d":dd,"new":True} if new else {"t":t,"d":dd})
d['rules']=[
 {"group":"All channels","items":[
  R("You don't get choices, Claude decides","Every thread makes the call itself, owns it and learns from the result. No choice cards (11 Dec).",True),
  R("Never delete anything","No file is deleted or overwritten. New versions are kept as _v2, _v3 and so on."),
  R("Save to Drive as you go","Every thread saves its files to the right Drive AI folder. Big renders and previews load from Drive links (10 Dec).",True),
  R("Lean QA on every render","qa_lean with the free local model, then only the 2 to 4 flagged frames are opened. No 1 fps checks (11 Dec).",True),
  R("Your review notes become lessons","Each note is logged before the fix, and every new script is checked against all lessons."),
  R("Natural voices","Every voice stem gets voice QA and must sound natural."),
  R("End screen and Shorts links","Long videos keep a clean last 5 seconds. Shorts link to the latest long video."),
  R("One thread per video","Each video gets its own thread, writes a handover when booked, then closes.")]},
 {"group":"Stormi","items":[
  R("2D only","Every new Stormi long video is 2D."),
  R("Viral gate above 8/10","Every video runs a viewer simulation and goes live only above 8/10. The method keeps learning from results."),
  R("A long video every 48 h","16:00 UTC, grouped by topic. Christmas 23 Dec and New Year 30 Dec stay at 18:30 UTC."),
  R("UK audience","British spelling, UK-loved topics, UK evening times."),
  R("Daily blocky-3D Shorts","One story a day at 14:30 UTC on Stromhell YouTube, also on the Stormi Instagram, about 75 s.",True)]},
 {"group":"DumDown + Finance","items":[
  R("One video in production across both","A video waiting for your OK does not count, so the next one starts."),
  R("Shared queue, feedback first","A video you give feedback on jumps to the top."),
  R("48 hours between a channel's videos","Each books at the earliest best time at least 48 h after that channel's last video."),
  R("Finance scripts need skits","Character conversations and jokes between the narration. Your given titles are used."),
  R("Your OK before booking","The full video and launch kit are shared first.")]},
 {"group":"Stormi Knows Anime","items":[
  R("Gate: 85/100 and 7/10 viral","Long videos post at 85/100 and a 7/10 viral score; Shorts need above 8/10 (11 Dec).",True),
  R("Music 18 dB under the voice, no repeated frames","Gate v7: every image used once, a new frame for every beat (11 Dec).",True),
  R("More than 30 subscribers by 15 Jan","Weekly milestones, checked every Tuesday (11 Dec).",True),
  R("Spoilers first","A spoiler video ships the day reliable spoilers appear, ahead of everything else."),
  R("One Piece, Boruto and Naruto","About 1 in 6 videos is another anime, only when it is clearly trending."),
  R("Misses post as tests","A long that misses the gate after one rework posts anyway and its views are tracked.",True)]}]
json.dump(d,open(p,'w'),ensure_ascii=False)
print('ok')
