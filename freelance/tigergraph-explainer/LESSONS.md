
## Script 7 animation v1 (18 Dec 2026)

14. **Frame the camera from element boxes, not typed coordinates.** Hand-typed look-at points and push distances cropped cards at the frame edge and left 1 to 3 s empty frames on 12 of 20 scenes. `h.fr(t, elements, share, yaw, pitch)` in Script 7 film.js measures each element's storyboard box (before any tween, station forced visible) and centres the union at a chosen share of the frame. Use it for every key; keep yaw/pitch for motion.
15. **Review the whole film at 2 stills per second before the long render.** 424 quarter-size stills take about 2 minutes and read as twelve 6x6 sheets; the 80-minute render only starts when those are clean. Spot stills at chosen times missed the cropping.
16. **Hold the headline until the first card enters.** If the camera leaves the headline before the first element of the next beat is in frame, the frame is empty. Add a key on the headline just before the first card's entrance and land on the card as it arrives.
17. **4x sub-frame blur ghosts on fast flights between stations; use 8x.** Slow frames can reuse every second capture, so the cost is only about 1.4x.
18. **A straight fly-through fills the frame with one flat panel.** Use a diagonal dive or an orbit, start fading the outgoing station early on through-moves, and pre-roll the next station's first entrance so mid-flight is never empty. An orange light rail and glowing graph nodes beside the path keep the flight alive.
