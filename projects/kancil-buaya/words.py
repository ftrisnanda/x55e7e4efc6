#!/usr/bin/env python3
"""Word timestamps for the Indonesian VO (for word-by-word ASS captions).
Runs faster-whisper 'small' with word_timestamps on each voices/*.wav and
shifts each word by its line start time from src/story.js.
Writes audio/words.json: [{word, start, end, line}, ...] in film time.
"""
import json, re, sys
from faster_whisper import WhisperModel

PROJ = "/home/hatch/workspace/3d-explainer-render/projects/kancil-buaya"
story = open(f"{PROJ}/src/story.js").read()
# VO = [ ['v01', 0.6, '...'], ... ] — ids are vNN / nN only (not the BUB 'kancil' rows)
vo = re.findall(r"\['((?:v|n)\d+)',\s*([\d.]+),", story)
lines = {lid: float(t) for lid, t in vo}
texts = dict(re.findall(r"\['((?:v|n)\d+)',\s*[\d.]+,\s*'([^']+)'", story))

m = WhisperModel("small", device="cpu", compute_type="int8")
out = []
for lid, t0 in lines.items():
    segs, _ = m.transcribe(f"{PROJ}/voices/{lid}.wav", language="id",
                           beam_size=5, word_timestamps=True)
    ws = []
    for s in segs:
        ws.extend(s.words or [])
    if not ws:
        print(f"WARN {lid}: no words", file=sys.stderr)
    for w in ws:
        out.append({"word": w.word.strip(), "start": round(t0 + w.start, 3),
                    "end": round(t0 + w.end, 3), "line": lid})
    print(f"{lid}: {len(ws)} words, {texts.get(lid,'')[:50]}")
out.sort(key=lambda w: w["start"])
json.dump(out, open(f"{PROJ}/audio/words.json", "w"), indent=1)
print(f"total {len(out)} words -> audio/words.json")
