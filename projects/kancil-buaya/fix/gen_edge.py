#!/usr/bin/env python3
"""Generate Indonesian narration with edge-tts (native id-ID neural voices).

Why the patch: edge-tts builds its SSL context from certifi's bundle only
(edge_tts/communicate.py: _SSL_CTX = ssl.create_default_context(cafile=
certifi.where())), which does not contain this VM's egress-proxy CA, so the
TLS handshake to speech.platform.bing.com fails with CERTIFICATE_VERIFY_FAILED.
The VM's own CA bundle (/run/hatch/egress-tls/ca-bundle.pem, the same bundle
Python's ssl and curl already trust via SSL_CERT_FILE) is used instead.
No credentials are involved: edge-tts's public endpoint is unauthenticated.

Usage:
  gen_edge.py <lines.json> <outdir> <voice> [rate]
  gen_edge.py --test   (one line, Gadis + Ardi, for A/B)
"""
import asyncio
import json
import os
import ssl
import subprocess
import sys

import edge_tts.communicate as _comm

CA = "/run/hatch/egress-tls/ca-bundle.pem"
_comm._SSL_CTX = ssl.create_default_context(cafile=CA)

from edge_tts import Communicate  # noqa: E402


async def synth(text, voice, rate, out_mp3):
    # NB: ws_connect(proxy=None) does NOT fall back to the env proxy in this
    # aiohttp version, so the wss connection goes direct and the VM's network
    # answers it with plain HTTP (WRONG_VERSION_NUMBER). Pass the egress
    # proxy explicitly — the same proxy every other tool on this VM uses.
    proxy = os.environ.get("https_proxy") or os.environ.get("HTTPS_PROXY")
    c = Communicate(text, voice, rate=rate, proxy=proxy)
    await c.save(out_mp3)


def to_wav(mp3, wav):
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", mp3,
         "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", wav],
        check=True)


def gen_one(text, voice, rate, outdir, lid):
    mp3 = os.path.join(outdir, f"{lid}.mp3")
    wav = os.path.join(outdir, f"{lid}.wav")
    asyncio.run(synth(text, voice, rate, mp3))
    to_wav(mp3, wav)
    d = float(subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", wav]).decode().strip())
    print(f"{lid}: {d:.2f}s  {text[:60]}")
    return d


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "--test":
        outdir = "/home/hatch/workspace/3d-explainer-render/projects/kancil-buaya/fix/test"
        os.makedirs(outdir, exist_ok=True)
        text = "Di tepi sungai yang lebar, hiduplah seekor kancil yang cerdik."
        for voice, tag in [("id-ID-GadisNeural", "gadis"),
                           ("id-ID-ArdiNeural", "ardi")]:
            gen_one(text, voice, "+0%", outdir, f"test-{tag}")
        sys.exit(0)
    lines_path, outdir, voice = sys.argv[1], sys.argv[2], sys.argv[3]
    rate = sys.argv[4] if len(sys.argv) > 4 else "+0%"
    os.makedirs(outdir, exist_ok=True)
    lines = json.load(open(lines_path))
    durs = {}
    for ln in lines:
        durs[ln["id"]] = gen_one(ln["text"], voice, rate, outdir, ln["id"])
    json.dump(durs, open(os.path.join(outdir, "dur.json"), "w"), indent=1)
    print("durations:", durs)
