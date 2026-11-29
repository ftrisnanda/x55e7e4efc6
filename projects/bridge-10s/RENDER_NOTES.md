# RENDER NOTES — bridge-10s "How Bridges Work" (10 s sample)

**Date:** 2026-11-29. **Run:** https://github.com/ftrisnanda/3d-explainer-render/actions/runs/46246425659
**Verdict: DONE + VERIFIED.** Three.js / Lemo, Adaptor A (same as the keyboard
teardown POC — no workflow change, single-HTML `renderAt` wrapper, vendor
three.js r170).

## Film
Original 10 s sample, beat 1 only (beam sag + pier). Script (23 words,
Kokoro af_bella): "A short beam holds. / But stretch it longer, and the
middle sags under a truck. / Add piers, and the weight finds the ground."
Scene: segmented concrete beam that bends (parabola sag, red stress tint),
sliding abutments, pier rising out of the river with riprap, load arrows,
low-poly truck (3 crossings), river + banks + trees, smooth dolly.
Project folder: `~/workspace/bridge-10s/` (TREATMENT.md, FACTS.md,
src/main.js, check/stills.cjs, mix.sh, captions.ass).

## GitHub run (project=bridge-10s, fps=24, duration=10, portrait)
- Run 46246425659, conclusion **success**, 20/20 shards + stitch OK.
- Wall trigger→done: **~2 min** (09:14:39Z → ~09:17Z). 240 frames total.
- Artifact `film-bridge-10s-silent` → `~/workspace/bridge-10s/out/`:
  ffprobe **1080×1920, 24 fps, 240 frames, 10.000 s, H.264, 2.53 MB**.
- GH vs local stills (mean abs diff /255): t=1: 2.09, t=5: 2.11, t=8: 1.98,
  median 1.0 — H.264 noise; visual check of GH t=5 confirms the same sag
  frame as local.

## Audio + final
- VO: Kokoro af_bella, 3 lines (v01 1.208 s @0.2, v02 3.029 s @3.0,
  v03 2.516 s @6.5); asr_check (faster-whisper base.en) 0 mismatches;
  word timings → 23 caption events, one ASS layer burned in post (the
  scene carries no narration subtitles, only title + beat labels).
- BGM: Pixabay "Happy Kids" by Dmitrii Kolesnikov (free, commercial OK),
  ducked under VO. SFX: whoosh @3.0 s + @6.0 s, pop @7.0 s.
- Loudnorm two-pass: **−14.41 LUFS, TP −1.50 dBTP** (0.41 LU under the
  −14 target; same band as job 6's −14.42).
- Final: `~/workspace/bridge-10s/out/bridge-10s-final.mp4` (10.000 s,
  1080×1920, 24 fps, H.264 + AAC 192k, 2.27 MB). Frame checks t=1/4/7/9.5
  read: captions match VO words, single layer, no double captions.

## Fixes found in frame checks (3 still rounds)
1. A foreground tree blocked the bridge centre in every shot — moved all
   tall trees/bushes out of the near-camera sightline.
2. The long beam did not fit the portrait frame at t=4–5 (truck + sag out
   of frame) — span 13 → 11.5, FOV 46 → 50, world yaw −0.60 → −0.72,
   camera pulled back at t=5 (d 36 → 40).
3. A bearing box poked above the deck as a black slab past the beam end —
   abutment stack rebuilt to top out exactly at the beam underside and
   the bearing deleted. Also: sag arrow enlarged, top load arrow lowered
   to sit just above the deck, white centre-line dashes added to the road.
