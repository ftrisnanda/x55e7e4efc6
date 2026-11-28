#!/usr/bin/env python3
"""Build word-by-word ASS captions from audio/words.json (Kancil dan Buaya).
One event per word: from the word's start to the next word's start (or its
own end + 0.25 s). Each event shows its 1-3-word chunk with the active word
highlighted yellow (#FFD21E -> ASS &H1ED2FF&), rest white, sentence case.
Bottom-centre, DejaVu Sans Bold 54 px, MarginV 120 (clear of the in-scene
number badges / bubbles / banners, which sit mid-frame and top).
"""
import json, re

PROJ = "/home/hatch/workspace/3d-explainer-render/projects/kancil-buaya"
HL = r"{\c&H1ED2FF&}"
HL_OFF = r"{\c&HFFFFFF&}"

words = json.load(open(f"{PROJ}/audio/words.json"))

def clean(w):
    return re.sub(r"[.,!?;:\u2014\u2019'\"]", "", w)

# group: up to 3 words, break on sentence punctuation or a >0.6 s gap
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

lines = []
for gi, g in enumerate(groups):
    texts = []
    for w in g:
        txt = w["word"].strip()
        texts.append(txt[0].upper() + txt[1:] if txt and texts == [] else txt)
    for j, w in enumerate(g):
        start = w["start"]
        if j + 1 < len(g):
            end = g[j + 1]["start"]
        else:
            # last word of the group: end at the next word's start if it
            # follows immediately (same line), else hold +0.25 s — never
            # overlap the next group's first word
            nxt = groups[gi + 1][0] if gi + 1 < len(groups) else None
            end = nxt["start"] if (nxt is not None and nxt["start"] - w["end"] < 0.6) else w["end"] + 0.25
        parts = []
        for k, t in enumerate(texts):
            parts.append(f"{HL}{t}{HL_OFF}" if k == j else t)
        lines.append(f"Dialogue: 0,{fmt(start)},{fmt(end)},Caption,,0,0,0,,{' '.join(parts)}")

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
open(f"{PROJ}/captions.ass", "w").write(header + "\n".join(lines) + "\n")
print(f"{len(words)} words -> {len(groups)} groups -> {len(lines)} caption events")
for g in groups[:4]:
    print(f"  {g[0]['start']:.2f}-{g[-1]['end']:.2f}: {' '.join(w['word'] for w in g)}")
for g in groups[-2:]:
    print(f"  {g[0]['start']:.2f}-{g[-1]['end']:.2f}: {' '.join(w['word'] for w in g)}")
