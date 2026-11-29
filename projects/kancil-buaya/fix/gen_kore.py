#!/usr/bin/env python3
"""Generate job 8 narration with Gemini TTS voice Kore (Fachri's pick for
Indonesian narration), one MP3 per script line + 48 kHz mono WAV.
Skips lines whose WAV already exists. Writes fix/voices3/dur.json.
"""
import json
import os
import subprocess
import sys
import time

PROJ = "/home/hatch/workspace/3d-explainer-render/projects/kancil-buaya"
OUT = os.path.join(PROJ, "fix/voices3")
HELPER = "/home/hatch/workspace/custom-connectors/custom.gemini/bin/gemini_tts.py"

lines = json.load(open(os.path.join(PROJ, "tts/lines.json")))
durs = {}
if os.path.exists(os.path.join(OUT, "dur.json")):
    durs = json.load(open(os.path.join(OUT, "dur.json")))
for ln in lines:
    wav = os.path.join(OUT, f"{ln['id']}.wav")
    if os.path.exists(wav) and ln["id"] in durs:
        print(f"{ln['id']}: exists {durs[ln['id']]:.2f}s")
        continue
    mp3 = os.path.join(OUT, f"{ln['id']}.mp3")
    r = subprocess.run(["python3", HELPER, "tts", "--text", ln["text"],
                        "--voice", "Kore", "--out", mp3],
                       capture_output=True, text=True)
    print(r.stdout.strip())
    if r.returncode != 0:
        print(r.stderr[-1000:], file=sys.stderr)
        sys.exit(1)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", mp3,
                    "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", wav],
                   check=True)
    d = float(subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", wav]).decode().strip())
    durs[ln["id"]] = d
    print(f"{ln['id']}: {d:.2f}s  {ln['text'][:60]}")
    json.dump(durs, open(os.path.join(OUT, "dur.json"), "w"), indent=1)
    time.sleep(2)
print("durations:", durs)
