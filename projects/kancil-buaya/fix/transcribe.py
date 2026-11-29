#!/usr/bin/env python3
"""Transcribe an audio file with faster-whisper (word timestamps, lang id).
Usage: transcribe.py <audio.wav> <out.json> [model]
"""
import json, sys
from faster_whisper import WhisperModel

audio, out = sys.argv[1], sys.argv[2]
model_name = sys.argv[3] if len(sys.argv) > 3 else "small"
m = WhisperModel(model_name, device="cpu", compute_type="int8")
segs, info = m.transcribe(audio, language="id", beam_size=5, word_timestamps=True)
words = []
full = []
for s in segs:
    full.append(s.text.strip())
    for w in (s.words or []):
        words.append({"word": w.word.strip(), "start": round(w.start, 3),
                      "end": round(w.end, 3), "prob": round(w.probability, 3)})
json.dump({"text": " ".join(full), "words": words}, open(out, "w"), indent=1, ensure_ascii=False)
print(f"{len(words)} words -> {out}")
print("TEXT:", " ".join(full))
