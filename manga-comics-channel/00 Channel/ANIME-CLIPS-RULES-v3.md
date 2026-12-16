# Anime clips + hi-res manga rules v3 (16 Dec 2026)
Source: Pushpam 16 Dec 17:25 UTC (Boruto 40 review): "use high resolution image of manga and use more anime clips; if the images are not high, increase the resolution". Applies to NEW videos only; booked videos (Boruto 40 spoilers 17 Dec etc.) stay as they are.
Keeps everything in v2 (official footage only, 0.4 s crossfades via Tools/anime_clips_v2.py, matched motion/brightness, crop burnt-in subs, logo on top).

## More clips
- Clips now fill 20-30% of runtime (v2: 10-20%). Each clip 2-6 s, hard max 10 s, at least 3 s of other material between clips.
- Use a clip at every big reveal / character intro / fight beat that has official footage; static pages fill the rest.
- Never the same clip twice in one video (no-repeat rule).

## Hi-res manga pages
- Every manga page or panel used must have short side >= 1400 px BEFORE cropping/zooming.
- Low-res pages: run `python3 Tools/upscale/upscale_manga_v2.py IN_DIR OUT_DIR --min 1400` (Real-ESRGAN x4plus_anime_6B, CPU, ~18 s for a 420x300 crop, scale ~1-2 min per full page). Use the *_up.png output.
- Setup in a fresh container: `pip install --index-url https://download.pytorch.org/whl/cpu torch && pip install spandrel pillow`. Model file sits next to the script.
- Zooms never past 1.0 source pixel per output pixel (no soft/blurry pans). Check 2 stills of the zoomiest shots in QA.
- Test result: Tools/upscale/compare_bicubic_vs_esrgan_v1.jpg (left bicubic, right v2): clean sharp line art. v1 (EDSR) is kept but not used.
