# qa_listen: DBJF_ES_v3.mp4
kind full | 5.3 min | model gemini-3.8-flash | AUDIO TOKENS 7998: VERIFIED (model received the audio)

Here is the detailed audio quality control report for the video:

---

### Timestamped Problem Log

| Timestamp | Severity | Category | Description |
|---|---|---|---|
| **0:01 – 0:04** | **MEDIUM** | Voice-over | Pronunciation of *"Jump Festa"* is heavily anglicized/phonetic Spanish (*"Yomp Festa"*), and *"Goku"* lacks natural conversational inflections, displaying noticeable TTS synthetic cadence. |
| **0:12 – 0:14** | **LOW** | Voice-over | Mechanical cadence and flat pitch on title *"Metaphor: ReFantazio"*. |
| **0:15** | **MEDIUM** | Levels / SFX | Transition swoosh/riser hits noticeably hotter than the underlying ambient background track. |
| **0:31 – 0:34** | **MEDIUM** | Voice-over | Unnatural robotic pronunciation of publisher name *"Shueisha"* (*"Chueisha"*), repeated later at 0:45, 2:24, and 3:17. |
| **1:08 – 1:16** | **LOW** | Voice-over / Cadence | Rigid rhythmic pacing and lack of breath/pauses between listing titles (*"Dragon Ball Super, Dragon Ball SD y Dragon Ball Super Divers"*). |
| **2:03** | **MEDIUM** | Voice-over | Pronunciation of *"V Jump"* sounds like *"Biyomp"*, phonetically garbled by the TTS engine. |
| **2:21 – 2:24** | **LOW** | Voice-over | Name articulation *"Akio Iyoku"* blends unnaturally into *"Akio Yoku"*. |
| **2:30 – 2:33** | **LOW** | Voice-over | Robotic inflection on English corporate name *"Capsule Corporation Tokyo"*. |
| **3:46 – 3:48** | **MEDIUM** | Voice-over | Mispronunciation / unnatural stress on *"Beerus"* (spoken almost as a single flat syllable *"Birs"* / *"Beers"* rather than the recognized anime pronunciation *"Birus"*). |
| **4:56 – 4:58** | **LOW** | Sound Design | Comic yawn/sigh SFX is slightly dissonant with the serious tone of the copyright/licensing analysis. |
| **5:14 – 5:19** | **LOW** | Mix / Ending | Outro music bed remains very quiet and distant under the tail, leaving the final call to action slightly dry before the cut. |

---

### Script Verification
* **Lines:** All 37 lines from the provided script are present and spoken completely without omitted sentences or major word substitutions.
* **Accuracy:** 100% text match; variances are strictly phonetic/TTS engine misreadings of Japanese/English brand names (*Shueisha*, *V Jump*, *Beerus*).

---

### Quality Scores

* **Voice Naturalness:** 5.5 / 10 *(Synthetic/TTS generation is very apparent; rigid cadences, flat pitch contour, and stiff syllable duration).*
* **Clarity:** 9.0 / 10 *(Every word is intelligible, clean, and free of mud or clipping).*
* **Mix Balance:** 7.5 / 10 *(Voice is consistently loud and clear, but background music is pushed very low, causing transitions and occasional SFX to feel disproportionately loud).*
* **Sound Design:** 7.0 / 10 *(Functional whooshes and punctuation effects on graphic cuts, though repetitive and lacking subtle spatial bed variety).*
* **Overall Audio Score:** 7.0 / 10

---

### Prioritised Fix List

1. **Phonetic Corrections (TTS Pronunciation Dictionary):**
   * Adjust phonetic spelling for key franchise terms: *V Jump* (render phonetically as *"Uve Yamp"* or *"Vi Yamp"*), *Shueisha* (*"Shu-ei-sha"*), and *Beerus* (*"Bí-rus"*).
2. **SFX & Transition Leveling:**
   * Attenuate high-energy transition whooshes (notably at **0:15**, **2:15**, and **4:44**) by **-2 dB to -3 dB** so they integrate smoothly with the background bed.
3. **Music Bed Automation & Presence:**
   * Raise the background music track slightly (**+1.5 dB to +2 dB**) during mid-sentence gaps to avoid dead air/dry room sensation between TTS phrase blocks.
4. **Outro Swell:**
   * Allow the outro music to swell slightly more prominently from **5:12** to **5:19** to give the final card a more polished broadcast finish.
