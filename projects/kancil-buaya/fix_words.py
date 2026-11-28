#!/usr/bin/env python3
"""Fix up audio/words.json: keep faster-whisper's word TIMINGS but use the
SCRIPT's words for display text (whisper mis-hears Kokoro's Indonesian:
'Dewa' for 'Dua!', 'Crack!' for 'Krek!', 'kukuatan' for 'kekuatan.').
Per line: if whisper's word count matches the script's, map 1:1; else
distribute the script's words across the line's whisper span, weighted by
character length.
"""
import json, re
from collections import defaultdict

PROJ = "/home/hatch/workspace/3d-explainer-render/projects/kancil-buaya"
story = open(f"{PROJ}/src/story.js").read()
script = {}
for lid, t0, txt in re.findall(r"\['((?:v|n)\d+)',\s*([\d.]+),\s*'([^']+)'", story):
    script[lid] = (float(t0), txt.split())
w = json.load(open(f"{PROJ}/audio/words.json"))
byline = defaultdict(list)
for x in w:
    byline[x["line"]].append(x)

out = []
for lid, (t0, sw) in sorted(script.items(), key=lambda kv: kv[1][0]):
    ww = sorted(byline[lid], key=lambda x: x["start"])
    if not ww:
        print(f"WARN {lid}: no whisper words"); continue
    if len(ww) == len(sw):
        for txt, seg in zip(sw, ww):
            out.append({"word": txt, "start": seg["start"], "end": seg["end"], "line": lid})
    else:
        span0, span1 = ww[0]["start"], ww[-1]["end"]
        total = sum(len(s) for s in sw)
        cur = span0
        for i, txt in enumerate(sw):
            dur = (span1 - span0) * len(txt) / total
            end = span1 if i == len(sw) - 1 else cur + dur
            out.append({"word": txt, "start": round(cur, 3), "end": round(end, 3), "line": lid})
            cur = end
        print(f"{lid}: count mismatch whisper={len(ww)} script={len(sw)} -> distributed")
out.sort(key=lambda x: x["start"])
json.dump(out, open(f"{PROJ}/audio/words.json", "w"), indent=1)
print(f"{len(out)} words (script text, whisper timings) -> audio/words.json")
# sanity: print the counting words and the last line
for x in out:
    if x["line"].startswith("n") or x["line"] == "v09":
        print(f"  {x['start']:.2f}-{x['end']:.2f} {x['word']}")
