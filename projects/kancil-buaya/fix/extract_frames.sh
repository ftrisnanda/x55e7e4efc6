#!/usr/bin/env bash
# Extract verification frames + report preview JPEGs from the corrected MP4.
set -euo pipefail
DIR=/home/hatch/workspace/3d-explainer-render/projects/kancil-buaya
cd "$DIR"
V2=kancil-buaya-final-v2.mp4
[ -f "$V2" ] || { echo "missing $V2"; exit 1; }
mkdir -p fix/verify-frames fix/report-frames
# Verification frames (full res, for reading the burned subtitles)
for t in 2 10.5 15.5 20.5 30 33.5 37.8 47.5 52.5 57.5; do
  ffmpeg -y -v error -ss "$t" -i "$V2" -frames:v 1 "fix/verify-frames/t${t}.png"
done
# Report previews: 10/30/50/70/90% of 60 s, 384 px wide JPEG
for t in 6 18 30 42 54; do
  ffmpeg -y -v error -ss "$t" -i "$V2" -frames:v 1 -vf scale=384:-1 "fix/report-frames/f${t}.jpg"
done
ls -la fix/verify-frames fix/report-frames
python3 - <<'EOF'
import base64, json, os
out = []
for t in [6, 18, 30, 42, 54]:
    p = f"/home/hatch/workspace/3d-explainer-render/projects/kancil-buaya/fix/report-frames/f{t}.jpg"
    b = base64.b64encode(open(p, "rb").read()).decode()
    print(t, len(b), "base64 chars")
    out.append(b)
json.dump(out, open("/home/hatch/workspace/3d-explainer-render/projects/kancil-buaya/fix/report-frames.json", "w"))
print("wrote fix/report-frames.json")
EOF
