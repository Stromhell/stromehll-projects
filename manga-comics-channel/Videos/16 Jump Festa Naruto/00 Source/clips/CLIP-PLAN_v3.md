# JFN anime clip plan v1 (ANIME-CLIPS-RULES-v1, Pushpam 13 Dec)
Insert with 00 Channel/Tools/anime_clips_v2.py (0.4 s crossfade in/out, rules v2: match motion + brightness, check mid-dissolve still). Each clip 2-5 s (max 10), >=3 s manga/art between, ~1 per 15-25 s (10-20% of runtime), audio muted, bottom 26% cropped by tool, logo kept, no clip reused.
Sources (official, archive.org; full files on Drive AI/Stormi Knows Anime/Clip Sources/Naruto):
- storm_connections_trailer.mp4 (youtube-8nleAz4z160, Bandai Namco official, 1080p)
- boruto_pv.mp4 (nuevo-trailer-de-boruto-kawaki-vs-boruto-official-pv, 480p)
- shippuden_op9.mp4 (naruto-shippuden-opening-9-lovers-360p, 360p: use only if nothing better)
Best: any NEW official PV shown at the 19 Dec stage (e.g. NARUTO x NINKU) via Colab -> Drive.

| Script beat | Source | in-out | Shows |
|---|---|---|---|
| Hook / "Kishimoto volvió a dibujar a Naruto" | storm_connections | 24.0-27.5 | Naruto Rasengan close-up |
| Project Rasengan context | storm_connections | 36.0-39.5 | Kurama chakra burst |
| Cast: Sasuke + Sakura voices | storm_connections | 92.0-95.5 | Sakura + Sasuke |
| News block (battle) | storm_connections | 64.0-67.5 | Naruto vs Madara-era fight |
| Boruto 10th anniversary | storm_connections | 96.0-99.0 | Boruto Rasengan |
| Theory: Sarada / timeline | boruto_pv | 12.0-15.5 | Sarada, Boruto, Mitsuki |
| Boruto news extra | boruto_pv | 64.0-67.5 | Kawaki Karma eye |
Times are first picks from the 4 s contact sheets; snap to word gaps (whisper) and check stills before encoding.

## v3 (ANIME-CLIPS-RULES-v3, Pushpam 16 Dec)
- Real anime clips = 20-30% of runtime: for ~8 min that is ~100-140 s, about 16-20 clips of 5-8 s (max 10 s each), crossfades via anime_clips_v2.py.
- Manga/scan images >= 1400 px on the short side before crop/zoom; upscale low-res with Tools/upscale/upscale_manga_v2.py.
- Extra picks from storm_connections (official): 16-23 Naruto vs Sasuke intro, 28-31 Boro glasses, 44-47 title burst (skip text), 52-56 Legendary ninjas, 56-60 Kaguya, 72-76 Susanoo, 76-80 Raikage, 80-84 Karin, 84-88 Shikamaru, 88-92 Sasuke ink-style, 148-152 Boruto battle. Boruto PV: 4-12 Kawaki silhouette, 16-24 Team 7 hill, 28-32 Karma arm, 48-52 Boruto vs Kawaki, 56-60 Isshiki.
- On 19 Dec: fetch any new official PV from the stage (Naruto x Ninku, Shadow Rising teaser) via Colab -> Drive; these get priority.
