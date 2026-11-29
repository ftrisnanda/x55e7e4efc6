#!/usr/bin/env python3
"""Generate Indonesian narration with Piper TTS (id_ID-news_tts-medium,
a VITS voice trained on Indonesian news speech — genuine Indonesian
pronunciation, local/offline after the one-time model download).
Usage: gen_piper.py <lines.json> <outdir> [length_scale]
Writes <id>.wav (48 kHz mono) per line + dur.json.
"""
import json
import os
import subprocess
import sys
import wave

from piper import PiperVoice, SynthesisConfig

PROJ = "/home/hatch/workspace/3d-explainer-render/projects/kancil-buaya"
MODEL = os.path.join(PROJ, "fix/piper/id/id_ID/news_tts/medium/id_ID-news_tts-medium.onnx")
CONFIG = MODEL + ".json"


def synth_line(voice, text, wav48, length_scale):
    tmp = wav48 + ".tmp.wav"
    with wave.open(tmp, "wb") as wf:
        voice.synthesize_wav(
            text, wf,
            syn_config=SynthesisConfig(length_scale=length_scale),
        )
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", tmp,
         "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", wav48],
        check=True)
    os.remove(tmp)
    d = float(subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", wav48]).decode().strip())
    return d


def main():
    lines_path, outdir = sys.argv[1], sys.argv[2]
    length_scale = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
    os.makedirs(outdir, exist_ok=True)
    lines = json.load(open(lines_path))
    voice = PiperVoice.load(MODEL, config_path=CONFIG)
    print(f"voice sr={voice.config.sample_rate} "
          f"length_scale={length_scale}")
    durs = {}
    for ln in lines:
        wav = os.path.join(outdir, f"{ln['id']}.wav")
        durs[ln["id"]] = synth_line(voice, ln["text"], wav, length_scale)
        print(f"{ln['id']}: {durs[ln['id']]:.2f}s  {ln['text'][:60]}")
    json.dump(durs, open(os.path.join(outdir, "dur.json"), "w"), indent=1)
    print("durations:", durs)


if __name__ == "__main__":
    main()
