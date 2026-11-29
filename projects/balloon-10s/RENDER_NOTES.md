# RENDER NOTES — balloon-10s "How a Hot Air Balloon Works" (10 s sample)

**Date:** 2026-11-29. **Run:** https://github.com/ftrisnanda/3d-explainer-render/actions/runs/46248665662
**Verdict: DONE + VERIFIED.** Three.js / Lemo, Adaptor A (same as the
keyboard teardown POC + bridge-10s — no workflow change, single-HTML
`renderAt` wrapper, vendor three.js r170).

## Film
Original 10 s sample: cold air holds the balloon down, the burner fills
the envelope with hot air, hot air is lighter so the balloon lifts off
and rises. Script (26 words, Kokoro af_bella): "Cold air is heavy, so
the balloon stays down. / Fire the burner, and hot air fills the
envelope. / Hot air is lighter — and up it goes."
Scene: gore-coloured envelope (12 gores) that inflates from slumped to
upright, burner with tilting flame + hot-air particles + inner glow,
wicker basket, fuel tank + hose (detaches at lift-off), sandbags left
on the field, low-poly pilot who waves once airborne, morning field +
hills + trees + drifting clouds + sun, smooth dolly.
Project folder: `~/workspace/hot-air-balloon-10s/` (TREATMENT.md,
FACTS.md, src/main.js, check/stills.cjs, mix.sh, captions.ass).

## GitHub run (project=balloon-10s, fps=24, duration=10, portrait)
- Run 46248665662, conclusion **success**, 20/20 shards + stitch OK.
- Wall trigger→done: **~2-3 min**. 240 frames total.
- Artifact `film-balloon-10s-silent` → `~/workspace/hot-air-balloon-10s/out/`:
  ffprobe **1080×1920, 24 fps, 240 frames, 10.000 s, H.264, 2.68 MB**.
- GH vs local stills (mean abs diff /255): t=1: 1.93, t=4: 2.18, t=8: 2.41,
  median 1.0 — H.264 noise; visual check of GH t=5 confirms the same
  near-upright envelope frame as local.

## Audio + final
- VO: Kokoro af_bella, 3 lines (v01 2.887 s @0.2, v02 2.985 s @3.15,
  v03 2.068 s @6.5); asr_check (faster-whisper base.en) 0 mismatches;
  word timings → 26 caption events, one ASS layer burned in post (the
  scene carries no narration subtitles, only title + beat labels).
  NOTE: v02 was moved 3.0 → 3.15 because v01 runs 2.887 s and would
  have overlapped it by 87 ms.
- BGM: Pixabay "Happy Kids" by Dmitrii Kolesnikov (free, commercial OK).
  FIX vs bridge-10s: base BGM volume 0.25 (was 0.4) + stronger ducking
  (sidechain ratio 8), so the BGM stays below the VO in every part,
  including the gaps with no VO. SFX: whoosh @3.0 s (burner ignites) +
  @6.2 s (lift-off), pop @7.6 s (pilot waves).
- Loudnorm two-pass: **−14.42 LUFS, TP −1.50 dBTP** (same band as
  bridge-10s −14.41).
- Final: `~/workspace/hot-air-balloon-10s/out/balloon-10s-final.mp4`
  (10.000 s, 1080×1920, 24 fps, H.264 + AAC 192k, 2.63 MB). Frame
  checks t=1/4/7/9.5 read: captions match VO words (highlight on the
  word being spoken, held during gaps), single layer, no double
  captions, balloon fully in frame at all times.

## Fixes found in frame checks (4 still rounds)
1. Flame invisible at t=4 (vertical flame hidden inside the tilted
   envelope) — flame now tilts toward the mouth while the envelope is
   still leaning (rotZ −1.05 → −0.55 after round 2, when the first tilt
   made the flame read as a giant arrow), and is bigger during the burn.
2. Equator band read as a loose white loop while the envelope was
   slumped — hidden until inflate > 0.55, and its height follows the
   envelope squash.
3. Pilot read as a blue blob hanging from the mouth (body hidden by the
   skirt; wave arm pointed down into the basket, rotZ −2.4) — pilot
   moved to the basket's front-right corner and raised so head + cap
   clear the rim, skirt shortened/narrowed (0.9 → 0.45 high), wave arm
   fixed to −0.85 so it points up-out and is visible.
4. Hot-air arrows cluttered the flame (orange on orange, overlapping) —
   deleted; flame + rising particles + envelope glow carry the beat.
