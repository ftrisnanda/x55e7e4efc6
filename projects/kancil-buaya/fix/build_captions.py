#!/usr/bin/env python3
"""Build word-by-word ASS captions for the FIXED (Piper) VO.
Replicates the original pipeline (words.py -> fix_words.py -> make_captions.py)
against fix/voices2/*.wav, with identical style/grouping rules.
Writes fix/words-v2-raw.json (whisper words), fix/words-v2.json (display
words = script words on whisper timings), fix/captions-v2.ass.
Prints a per-line whisper-vs-script comparison for the report.
Run with the lemo venv python (has faster-whisper).
"""
import json, re, sys
from collections import defaultdict
from faster_whisper import WhisperModel

PROJ = "/home/hatch/workspace/3d-explainer-render/projects/kancil-buaya"
story = open(f"{PROJ}/src/story.js").read()
vo = re.findall(r"\['((?:v|n)\d+)',\s*([\d.]+),", story)
lines = {lid: float(t) for lid, t in vo}
texts = dict(re.findall(r"\['((?:v|n)\d+)',\s*[\d.]+,\s*'([^']+)'", story))

# ---- stage 1: whisper word timestamps per clean voice file ----
m = WhisperModel("small", device="cpu", compute_type="int8")
raw = []
for lid, t0 in sorted(lines.items(), key=lambda kv: kv[1]):
    segs, _ = m.transcribe(f"{PROJ}/fix/voices2/{lid}.wav", language="id",
                           beam_size=5, word_timestamps=True)
    ws = []
    for s in segs:
        ws.extend(s.words or [])
    heard = " ".join(w.word.strip() for w in ws)
    script = texts[lid]
    flag = "" if heard.lower().strip(" .!") == script.lower().strip(" .!") else "   <-- DIFFERS"
    print(f"{lid}: heard=[{heard}] script=[{script}]{flag}")
    if not ws:
        print(f"WARN {lid}: no words", file=sys.stderr)
    for w in ws:
        raw.append({"word": w.word.strip(), "start": round(t0 + w.start, 3),
                    "end": round(t0 + w.end, 3), "line": lid})
raw.sort(key=lambda w: w["start"])
json.dump(raw, open(f"{PROJ}/fix/words-v2-raw.json", "w"), indent=1, ensure_ascii=False)
print(f"raw: {len(raw)} whisper words")

# ---- stage 2: display text = script words on whisper timings ----
script = {}
for lid, t0, txt in re.findall(r"\['((?:v|n)\d+)',\s*([\d.]+),\s*'([^']+)'", story):
    script[lid] = (float(t0), txt.split())
byline = defaultdict(list)
for x in raw:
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
        print(f"NOTE {lid}: whisper {len(ww)} words vs script {len(sw)} — distributing by char length")
        span0, span1 = ww[0]["start"], ww[-1]["end"]
        total = sum(len(s) for s in sw)
        cur = span0
        for i, txt in enumerate(sw):
            dur = (span1 - span0) * len(txt) / total
            end = span1 if i == len(sw) - 1 else cur + dur
            out.append({"word": txt, "start": round(cur, 3), "end": round(end, 3), "line": lid})
            cur = end
out.sort(key=lambda w: w["start"])
json.dump(out, open(f"{PROJ}/fix/words-v2.json", "w"), indent=1, ensure_ascii=False)
print(f"fixed: {len(out)} display words")

# ---- stage 3: ASS, same style/grouping as make_captions.py ----
HL = r"{\c&H1ED2FF&}"
HL_OFF = r"{\c&HFFFFFF&}"


def clean(w):
    return re.sub(r"[.,!?;:\u2014\u2019'\"]", "", w)


words = out
groups, cur = [], []
for i, w in enumerate(words):
    cur.append(w)
    nxt = words[i + 1] if i + 1 < len(words) else None
    end_punct = bool(re.search(r"[.!?]$", w["word"]))
    big_gap = nxt is not None and (nxt["start"] - w["end"]) > 0.6
    if len(cur) == 3 or end_punct or big_gap or nxt is None:
        groups.append(cur); cur = []
if cur:
    groups.append(cur)


def fmt(t):
    cs = int(round(t * 100))
    h, r = divmod(cs, 360000)
    m, r = divmod(r, 6000)
    return f"{h}:{m:02d}:{r // 100:02d}.{cs % 100:02d}"


lines_ass = []
for gi, g in enumerate(groups):
    texts_g = []
    for w in g:
        txt = w["word"].strip()
        texts_g.append(txt[0].upper() + txt[1:] if txt and texts_g == [] else txt)
    for j, w in enumerate(g):
        start = w["start"]
        if j + 1 < len(g):
            end = g[j + 1]["start"]
        else:
            nxt = groups[gi + 1][0] if gi + 1 < len(groups) else None
            end = nxt["start"] if (nxt is not None and nxt["start"] - w["end"] < 0.6) else w["end"] + 0.25
        parts = []
        for k, t in enumerate(texts_g):
            parts.append(f"{HL}{t}{HL_OFF}" if k == j else t)
        lines_ass.append(f"Dialogue: 0,{fmt(start)},{fmt(end)},Caption,,0,0,0,,{' '.join(parts)}")

header = """[Script Info]
Title: Kancil dan Buaya captions
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Caption,DejaVu Sans,54,&H00FFFFFF,&H00FFFFFF,&H00000000,&H80000000,-1,0,0,0,100,100,0,0,1,3,1,2,40,40,120,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
open(f"{PROJ}/fix/captions-v2.ass", "w").write(header + "\n".join(lines_ass) + "\n")
print(f"{len(words)} words -> {len(groups)} groups -> {len(lines_ass)} caption events -> fix/captions-v2.ass")
