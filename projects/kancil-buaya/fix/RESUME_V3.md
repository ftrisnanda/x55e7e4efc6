# RESUME — Kore VO fix for job 8 (Kancil dan Buaya), v3

## Status when stopped (2026-11-28 ~12:05 WIB)
- Delivered file (v2, Piper) is UNCHANGED and still live in the app.
- Diagnosis done: fresh transcript of delivered v2 audio
  (`fix/diag-delivered-transcript.json`, 67 words) matches the script —
  the only problem is the voice itself (Piper, not Kore).
- Kore VO: 5 of 14 lines done in `fix/voices3/` (MP3 + 48 kHz WAV +
  `dur.json`): v01 4.29 s, v02 4.97 s, v03 5.37 s, v04 4.81 s, v05 4.89 s.
- STOPPED by Gemini free-tier rate limit: HTTP 429 "Too Many Requests"
  on the counts-combo call. Per policy: no sleep/retry in that attempt.
  Resume later once the quota has reset — DO NOT redo v01–v05.

## Resume steps
1. `python3 fix/gen_kore.py` — resumes automatically (skips existing WAVs).
   It will still fail on n1 "Satu!" (single words fail on Gemini TTS with
   finishReason OTHER — tried "Satu!" and "Satu", both refused).
2. Counts workaround: synthesize ONE clip
   "Satu! Dua! Tiga! Empat! Lima! Enam!" then split it per word with
   faster-whisper word timestamps (see `fix/voices3/counts-combo.*` —
   the combo call is the one that hit the 429, so re-run it first),
   cut each count to `fix/voices3/n<N>.wav`.
   NOTE: the combo call may itself hit the rate limit if resumed too soon;
   wait for quota reset before retrying.
3. v03 is 5.37 s vs its 5.0 s window (14.0→19.0 s). Speech ends ~5.20 s
   (trailing silence 0.17 s). Trim trailing silence, then atempo ~1.05
   so it fits. v02 speech ends ~4.64 s (fits 5.0 s). Others fit.
4. Build captions: `~/workspace/lemo-opuscar-src/.venv/bin/python
   fix/build_captions_v3.py` (same style/grouping as v2, reads
   `fix/voices3/*.wav`, writes `fix/captions-v3.ass`).
5. Mix: copy `fix/mix-v2.sh` → `mix-v3.sh`, replace voices2→voices3,
   mix-v2→mix-v3, voice-v2→voice-v3; same BGM/SFX cues, same loudnorm
   (-14 LUFS, TP -1.5 in WAV so the AAC lands ≤ -1 dBTP).
6. Encode: silent `kancil-buaya-silent.mp4` + `fix/mix-v3-norm.wav` +
   `fix/captions-v3.ass` → `kancil-buaya-final-v3.mp4` (same ffmpeg
   settings as mix.sh step 4: libx264 crf 18, yuv420p, 30 fps, AAC 192k,
   -t 60, faststart).
7. Verify before reporting: ffprobe (1920x1080, 30 fps, 60.000 s);
   loudnorm measure on the MP4 (target -14 LUFS, TP ≤ -1 dBTP);
   frames at 5+ timestamps — subtitles visible, legible, single-layer,
   synced; re-transcribe the final MP4 and compare with the script.
8. Report via reportJobResult job 8, status done, with hosted URL +
   localVideoPath + 5 preview stills (384 px JPEG, ~10/30/50/70/90%).

## Files ready for resume
- `fix/gen_kore.py` (resumable generator), `fix/build_captions_v3.py`
- `fix/voices3/v01–v05.{mp3,wav}`, `fix/voices3/dur.json`
- `fix/diag-delivered.wav`, `fix/diag-delivered-transcript.json`
- Script: `tts/lines.json` (14 lines, unchanged). Start times (story.js):
  v01 0.6, v02 9.0, v03 14.0, v04 19.0, v05 28.0, n1 33.0, n2 35.2,
  n3 37.4, n4 39.6, n5 41.8, n6 44.0, v07 46.5, v08 51.0, v09 56.2.
