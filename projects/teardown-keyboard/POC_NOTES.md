# POC: Lemo Exploded Teardown × Keyboard on GitHub 20-shard

**Date:** 2026-11-28. **Run:** https://github.com/ftrisnanda/3d-explainer-render/actions/runs/46122773409
**Verdict: PROVEN.** The Lemo scene renders on GitHub Actions with frames
pixel-identical (within codec noise) to the local render.

## Adapter chosen: A — single-HTML `renderAt` wrapper (no workflow change)

`render-shard.js` and `render.yml` were NOT modified. The Lemo scene was
copied (not moved) into this repo as a self-contained project; the original
in `~/workspace/teardown-keyboard/` is untouched.

Why A over B (new workflow running Lemo's own `core/render/video.mjs`):
- The GH workflow + `render-shard.js` were already proven for Studio films;
  B would need a shard-range mode in `video.mjs`/`still.mjs` (they only split
  by local `--workers`) plus checking out the whole Lemo library into the
  runner — more moving parts, more risk.
- The only real mismatches were small: `window.render` vs `window.renderAt`,
  importmap paths, `#stage`, and the `?test=1` query string (the shard
  loader opens the page with no query). All fixed in the copy.

### Files in this folder

- `teardown-keyboard.html` — wrapper: `#stage` div exactly 1080×1920,
  graphite radial gradient on `#stage` itself (NOT on body — `render-shard.js`
  injects `body{background:#eef1f4 !important}` and the WebGL canvas is
  `alpha:true`, so a body gradient would be lost), importmap to local vendor.
- `src/main.js` — copy of the Lemo scene, scene code untouched except 3
  lines marked `POC ADAPTER` (verify with
  `diff ~/workspace/teardown-keyboard/src/main.js src/main.js`):
  1. `const TEST = true;` — forces the 5 s test timeline, because the shard
     loader loads the page without `?test=1`.
  2. `preserveDrawingBuffer: true` on the WebGL renderer, so Playwright
     screenshots capture the WebGL canvas.
  3. `window.renderAt = render; window.DURATION = P.dur;` — the shard
     contract (P.dur = 5 in TEST mode).
- `vendor/three.module.min.js` — three.js **r170** (from the Lemo library's
  `node_modules/three/build/`), NOT the repo's usual 0.160.0 vendor build.
  The Lemo scene needs r170 APIs; the importmap here points at the local
  file, so no CDN is involved.
- `vendor/addons/{environments/RoomEnvironment.js, geometries/RoundedBoxGeometry.js, utils/BufferGeometryUtils.js}`
  — the only three addons `main.js` imports; each imports only from `three`,
  so the importmap resolves them.
- `compare_frames.py` — pixel-diff helper (mean abs diff, % pixels >10/>25).

## Local test (before pushing)

`PROJECT=teardown-keyboard SHARD_START=0 SHARD_END=13 FPS=24 node render-shard.js`
- Loaded OK, `DURATION = 5`, stage 1080×1920, 13 frames in 53 s
  (~4.1 s/frame, SwiftShader — same speed class as the Lemo local render).
- Frame 12 (t=0.5 s) vs local `~/workspace/teardown-keyboard/out/check/v2_0.5.jpg`:
  **mean abs diff 0.76/255**, median 1.0, 0.83% pixels >10, 0.04% >25.
  (Reference is a JPEG q92 screenshot, so ~0.5–1.0 of that is JPEG noise.)
- Visual check of the PNG: correct scene (65% board, white caps, orange H key).

## GitHub run (project=teardown-keyboard, fps=24, duration=5)

- Run 46122773409, conclusion **success**, 20/20 shards + stitch OK.
- Wall time trigger→done: **2 min 51 s** (07:46:57Z → 07:49:48Z).
  Each shard rendered only 6 frames (120 total / 20), so setup dominated.
- Artifact `film-teardown-keyboard-silent` (downloaded to
  `out-gh/teardown-keyboard-5s/`, NOT committed):
  `ffprobe` — **1080×1920, 24 fps, 120 frames, 5.000 s, H.264, 2.33 MB**.
- Quota used: sum of shard job elapsed = 24.1 min + stitch 0.5 min.
  GitHub bills Linux per job rounded up to whole minutes, so the estimated
  billed cost of this POC run is **~37 min** of the 2,000 min/month free
  allowance (private repo). (The repo's workflow header quotes 80–120 min
  for a 60 s run — see extrapolation below.)

## Frame comparison GH vs local (mean abs diff, /255)

| Frame | GH frame vs local JPEG check | GH frame vs local adapter PNG |
|---|---|---|
| t=0.5 s (f12) | 1.57 | **1.25** |
| t=2.5 s (f60) | 1.58 | — |
| t=4.5 s (f108) | 1.54 | — |

Median diff 1.0 in all cases; only 0.03–0.09% of pixels differ by >25.
The ~1.5 vs the JPEG reference is JPEG noise (~0.8) + one H.264 encode
at crf 18 (~0.8); the PNG-vs-PNG number (1.25) is H.264 noise only.
Visual check of GH f108: finger pressing the orange H cap, hero switch
pulled out with stem + spring + gold leaves + white contact glow — the
same content as the local v2 frame. **The GH render is the same render.**

## Recommendation for the 60 s film: YES, use GitHub

- No change needed to `render.yml` / `render-shard.js`. Extrapolation from
  the measured ~4.1 s/frame: 1440 frames / 20 shards = 72 frames/shard
  ≈ 5 min render + ~1 min setup per shard → **wall ~6–8 min** (vs ~100 min
  local with 3 workers), billed **~100–120 min** (consistent with the
  workflow header's 80–120 min for a 60 s run).
- What must change for the 60 s version (in the COPY only):
  1. `src/main.js`: revert `TEST` to the query-string version
     (`const TEST = QS.get('test') === '1'`) and render the FULL timeline —
     i.e. the adapter must load the page with the film timeline, not the
     test timeline. `window.DURATION` follows `P.dur` (= 60) automatically.
     Keep `renderAt` alias + `preserveDrawingBuffer`.
  2. Trigger with `fps=24, duration=60` (TOTAL=1440, 72 frames/shard).
  3. Re-verify the same way: ffprobe (60.0 s, 1440 frames) + 2–3 frame
     diffs vs local stills, before mixing VO/BGM/SFX/captions (the GH
     output is silent, no burned-in captions, as usual).
- Caveat: the 60 s film has labels/subtitles/title drawn on the `#marks`
  canvas in `render()` — they travel with the frame, so they WILL be in
  the GH video (unlike the Studio films, where captions are added in post).
  That is correct for Lemo (its subtitles are part of the film), but the
  mix step must not add a second caption layer on top.
- Do NOT trigger the 60 s run until Fachri approves it (gate: his verdict
  on the 5 s smoke test + this POC).
