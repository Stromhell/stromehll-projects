# TigerGraph Script 7 animation v2 (18 Dec 2026)

Built from Pushpam's review of v1 (`../feedback/v1_review_pushpam_2026-12-18.docx`) plus "make the vo slow".
v1 stays untouched in `film_v1/`; v2 lives in `film_v2/`.

## What changed
- Voice-over slower: Kokoro af_heart speed .76 (v1 .84). `vo/vo_v2.py`, `vo/beats_v2.json`, `vo/vo_track_v2.wav`. Film 4:07 (247.4 s), end-card hold cut to 3.2 s after the last word.
- Camera is stable: no breathing, no shake, no idle floating, rotation offsets cut to a third. Every move inside a scene starts and ends at rest (hold keys) with easy ease; scenes hold still while objects and data move.
- Less blur: 90 degree shutter (render_film.js SHUT=.25, SUB=4), kinetic type has no blur, no edge-fade dimming of text, no bounce/elastic eases.
- New code-drawn mini-scenes (`minis.js`), each timed to its VO line:
  - f01 a graph network grows behind Neo4j, Neptune and TigerGraph and links them; "A developer's call" becomes "An AI infrastructure decision".
  - f02 data flows through the background graph; brand tiles fade on "not the brand".
  - f03 one demo per question: query expanding hop by hop, graph growing and changing, AI pulling connected context, a query typed and run (results Acct 1042/2210/3175), Analyst allowed / Guest denied / logged.
  - f04 "1 lookup on tiny test data"; f05 test data grows into the real graph, query rings light at 5, 10, 15 steps, then billions of connections.
  - f06 under each gauge: simultaneous requests, new data arriving mid-query, response time vs target.
  - f09 query point pulls its nearest neighbours; a pulse walks the graph path; cube no longer spins.
  - f10 bigger node labels + "One query. Similarity + relationships. Connected context."
  - f12 account card filled: Alert A-1187 · Rule v3.2 / Account flagged / Reason not shown.
  - f13 a lit pulse travels node to node along the approved path (transfer, device D-77, Holder 50977, watchlist); framing never crops a card.
  - f14 access control (allowed vs blocked), encryption (text turns to cipher), audit log entries.
  - f17 inside the cards: transaction network with one flagged, 3-week bar collapsing to 45 min, 15 properties joining one hub.
  - f18 bigger columns, rows one by one, one still frame; f19 checklist ticks 1-4 in sequence, row 5 highlighted.
- Client-approved storyboard v10 data kept (the review's D-41 example in scene 6 was not used; the approved f13 path stays).

## Rebuild
```
cd film_v2 && python3 gen_film.py
SUB=4 SHUT=.25 bash render_chunks.sh /abs/WORKDIR
bash audio/mix_s7_v2.sh /abs/WORKDIR OUT.mp4
```
Stills check: `node render_film.js DIR --still t1,t2 --scale 0.25`.
