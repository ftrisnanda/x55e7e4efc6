# 3D Explainer Render — GitHub Actions, 20 parallel shards

Renders a deterministic three.js HTML explainer (`window.renderAt(t)`) on 20
GitHub-hosted runners at once, then stitches the shards into one silent MP4.

## Why

The dispenser video took **~49 min** to render 1,800 frames sequentially on
this CPU-only VM (SwiftShader, ~1.6 s/frame). Split across 20 runners the
same frames take **~5–10 min wall time**. The pattern is proven: the Bandung
film rendered the same way on 10 shards in ~6 min (vs ~26 min locally).

## Projects

- `projects/dispenser/` — "How a Hot & Cold Water Dispenser Works", 60 s, 30 fps.
  First project, rendered end-to-end locally first, then via this workflow.
- `projects/eiffel/` — "How the Eiffel Tower Was Built", 20 s, 30 fps.
  Second project (HTML already fixed + Preview/Export buttons). Verified
  locally via `render-shard.js` (frames 0 and 300 clean, toolbar + progress
  bar hidden by the render overrides). Run with project `eiffel`,
  duration `20`. Render is on hold at the user's request ("Nanti dulu").
- A new topic = a new folder `projects/<name>/<name>.html` (+ `vendor/` copy of
  three.js 0.160.0 if the HTML's importmap points at cdnjs) — same contract:
  `window.renderAt(t)` draws frame `t`, `window.DURATION` is the length.

## Run it

Actions tab → **Render 3D explainer (20 shards)** → Run workflow → pick the
project, fps, duration. Output artifact: `film-<project>-silent` (H.264,
1080×1920, no audio, no burned-in captions).

Audio (VO Kokoro + BGM + SFX) and captions are still mixed locally afterwards
— that part only took ~15 min for the dispenser, the render was the bottleneck.

## Cost

Private repo, free plan: ~20 shards × ~4–6 min ≈ **80–120 min per run** out of
2,000 min/month. Public repo: unlimited minutes.

## How it works

- `render-shard.js` — serves the project over local HTTP, opens it in
  headless Chromium (SwiftShader), calls `renderAt(i/fps)` per frame and
  screenshots the 1080×1920 stage. Env: `PROJECT`, `SHARD_START`,
  `SHARD_END`, `FPS`, `OUT_DIR`. Three.js is served from the local vendor
  copy so the render never depends on CDN reachability.
- `.github/workflows/render.yml` — matrix of 20 shards → per-shard MP4 via
  ffmpeg → stitch job concats them in order and verifies with ffprobe.

## Verification

Shard frames are pixel-identical to the same frames rendered locally
(mean abs diff ~0.02/255 on the dispenser test frames 0 and 5).
