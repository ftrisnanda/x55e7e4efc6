#!/usr/bin/env bash
# Fix-up mix for job 8 (kancil-buaya): SAME picture, SAME BGM/SFX cues and
# SAME line start times as mix.sh — only the VO track is re-recorded
# (Piper id_ID-news_tts-medium, native Indonesian, replacing Kokoro af_bella).
# Outputs live in fix/ so the original files are untouched.
set -euo pipefail
DIR=/home/hatch/workspace/3d-explainer-render/projects/kancil-buaya
cd "$DIR"
V=fix/voices2

# ---- 1. voice-v2.wav: 14 Piper lines at their story.js start times ----
ffmpeg -y -v error \
  -i $V/v01.wav -i $V/v02.wav -i $V/v03.wav -i $V/v04.wav \
  -i $V/v05.wav -i $V/n1.wav -i $V/n2.wav -i $V/n3.wav \
  -i $V/n4.wav -i $V/n5.wav -i $V/n6.wav -i $V/v07.wav \
  -i $V/v08.wav -i $V/v09.wav \
  -filter_complex "\
[0:a]aresample=48000,adelay=600|600[v01]; \
[1:a]aresample=48000,adelay=9000|9000[v02]; \
[2:a]aresample=48000,adelay=14000|14000[v03]; \
[3:a]aresample=48000,adelay=19000|19000[v04]; \
[4:a]aresample=48000,adelay=28000|28000[v05]; \
[5:a]aresample=48000,adelay=33000|33000[n1]; \
[6:a]aresample=48000,adelay=35200|35200[n2]; \
[7:a]aresample=48000,adelay=37400|37400[n3]; \
[8:a]aresample=48000,adelay=39600|39600[n4]; \
[9:a]aresample=48000,adelay=41800|41800[n5]; \
[10:a]aresample=48000,adelay=44000|44000[n6]; \
[11:a]aresample=48000,adelay=46500|46500[v07]; \
[12:a]aresample=48000,adelay=51000|51000[v08]; \
[13:a]aresample=48000,adelay=56200|56200[v09]; \
[v01][v02][v03][v04][v05][n1][n2][n3][n4][n5][n6][v07][v08][v09]amix=inputs=14:normalize=0,atrim=0:60[voice]" \
  -map "[voice]" -c:a pcm_s16le fix/voice-v2.wav
echo "voice-v2.wav done"

# ---- 2. mix-v2: new VO + ducked BGM + SFX cues (identical to mix.sh) ----
ffmpeg -y -v error \
  -i fix/voice-v2.wav \
  -i audio/bgm.mp3 \
  -i audio/sfx-page.mp3 \
  -i audio/sfx-pageflip.mp3 \
  -i audio/sfx-droplet.mp3 \
  -i audio/sfx-bell.mp3 \
  -i audio/sfx-whoosh.mp3 \
  -i audio/sfx-pop.mp3 \
  -filter_complex "\
[0:a]aresample=48000,apad=whole_dur=60,volume=1.0[vo]; \
[1:a]aresample=48000,atrim=0:60,afade=t=out:st=57:d=3,volume=0.45[bgm0]; \
[bgm0][vo]sidechaincompress=threshold=0.05:ratio=6:attack=100:release=800[bgm]; \
[2:a]aresample=48000,atrim=0:2.0,afade=t=out:st=1.2:d=0.8,volume=0.7,adelay=5000|5000[page1]; \
[2:a]aresample=48000,atrim=0:2.0,afade=t=out:st=1.2:d=0.8,volume=0.7,adelay=55500|55500[page2]; \
[3:a]aresample=48000,volume=0.8,adelay=24450|24450[flip]; \
[4:a]aresample=48000,volume=0.6,adelay=25900|25900[drop1]; \
[4:a]aresample=48000,volume=0.6,adelay=26400|26400[drop2]; \
[4:a]aresample=48000,volume=0.6,adelay=26900|26900[drop3]; \
[6:a]aresample=48000,atrim=0:1.2,afade=t=out:st=0.7:d=0.5,volume=0.5,adelay=32800|32800[whoosh1]; \
[6:a]aresample=48000,atrim=0:1.2,afade=t=out:st=0.7:d=0.5,volume=0.5,adelay=35000|35000[whoosh2]; \
[6:a]aresample=48000,atrim=0:1.2,afade=t=out:st=0.7:d=0.5,volume=0.5,adelay=37200|37200[whoosh3]; \
[6:a]aresample=48000,atrim=0:1.2,afade=t=out:st=0.7:d=0.5,volume=0.5,adelay=39400|39400[whoosh4]; \
[6:a]aresample=48000,atrim=0:1.2,afade=t=out:st=0.7:d=0.5,volume=0.5,adelay=41600|41600[whoosh5]; \
[6:a]aresample=48000,atrim=0:1.2,afade=t=out:st=0.7:d=0.5,volume=0.5,adelay=43800|43800[whoosh6]; \
[5:a]aresample=48000,atrim=0:1.2,afade=t=out:st=0.7:d=0.5,volume=0.7,adelay=33000|33000[bell1]; \
[5:a]aresample=48000,atrim=0:1.2,afade=t=out:st=0.7:d=0.5,volume=0.7,adelay=35200|35200[bell2]; \
[5:a]aresample=48000,atrim=0:1.2,afade=t=out:st=0.7:d=0.5,volume=0.7,adelay=37400|37400[bell3]; \
[5:a]aresample=48000,atrim=0:1.2,afade=t=out:st=0.7:d=0.5,volume=0.7,adelay=39600|39600[bell4]; \
[5:a]aresample=48000,atrim=0:1.2,afade=t=out:st=0.7:d=0.5,volume=0.7,adelay=41800|41800[bell5]; \
[5:a]aresample=48000,atrim=0:1.2,afade=t=out:st=0.7:d=0.5,volume=0.7,adelay=44000|44000[bell6]; \
[7:a]aresample=48000,volume=0.7,adelay=49300|49300[pop1]; \
[7:a]aresample=48000,volume=0.7,adelay=51200|51200[pop2]; \
[vo][bgm][page1][page2][flip][drop1][drop2][drop3][whoosh1][whoosh2][whoosh3][whoosh4][whoosh5][whoosh6][bell1][bell2][bell3][bell4][bell5][bell6][pop1][pop2]amix=inputs=22:normalize=0,atrim=0:60[aout]" \
  -map "[aout]" -c:a pcm_s16le fix/mix-v2.wav
echo "mix-v2.wav done"

# ---- 3. two-pass loudnorm to -14 LUFS, TP <= -1 dBTP (same as mix.sh) ----
MEAS=$(ffmpeg -i fix/mix-v2.wav -vn -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p')
echo "$MEAS" > fix/loudnorm-v2-pass1.json
python3 - "$MEAS" <<'EOF'
import json, sys, subprocess
m = json.loads(sys.argv[1])
args = ["ffmpeg","-y","-v","error","-i","fix/mix-v2.wav","-af",
  f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true",
  "-c:a","pcm_s16le","fix/mix-v2-norm.wav"]
subprocess.run(args, check=True)
print("loudnorm applied:", {k: m[k] for k in ("input_i","input_tp","input_lra")})
EOF
ffmpeg -i fix/mix-v2-norm.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p' | tee fix/loudnorm-v2-final.json
