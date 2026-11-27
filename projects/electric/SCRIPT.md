# Script — What If Every Vehicle Ran on Electricity?

60-second vertical explainer, 1080×1920, English narration (US audience).
Facts verified in FACTS.md — no number in this script is invented.

## Narration (final)

> What if every vehicle on Earth ran on electricity? One and a half billion
> cars, trucks, and buses — all electric. Nothing from the tailpipe. No
> exhaust at all. A petrol car doesn't just burn fuel — it breathes out
> poison. Road traffic feeds dirty air that kills four point two million
> people a year. Road vehicles cause about fifteen percent of all the carbon
> dioxide we emit. But here's the twist: an electric car, over its whole
> life — battery included — emits over fifty percent less — and its battery
> pays for itself in about two years. Oil? Today's electric cars push aside
> one point seven million barrels a day. Cities would sound different —
> three to four decibels quieter. The catch? The grid has to grow, and get
> cleaner — and charging has to reach everyone. But the switch is already
> on. More than one in five new cars sold is electric. The question isn't
> if. It's how fast.

Word count: 162 (verified with python split; em dashes count as tokens).
At ~168 wpm the narration runs ~58 s; the VO take must be timed and its
speed adjusted so the last word ends by ~59.5 s. Voice: Kokoro af_bella,
as in the dispenser/ozone films (ozone: speed 0.83 gave 59.79 s for 154
words — start at 0.90 and adjust from the measured duration).

TTS notes: numbers are written out as words (Kokoro reads digits
unreliably); "four point two" is used for 4.2; "CO2" is written as
"carbon dioxide" so Kokoro reads it cleanly; "EV" is never used in the
narration (always "electric car" / "electric").

## Deliberate wording choices (accuracy)

- "Nothing from the tailpipe. No exhaust at all." — exact: an EV
  has no tailpipe. The film never claims zero pollution of any kind; brake
  and tyre wear are real but out of scope for 60 seconds.
- "It breathes out poison" — plain-language framing of exhaust fumes; the
  fact pill carries the sourced number (4.2 million deaths a year, WHO).
- "Road vehicles cause about fifteen percent of all the carbon dioxide
  humans emit" — OWID/IEA: road is 3/4 of transport's 21% = ~15% of total
  CO2 (FACTS.md Fact 2).
- "Over fifty percent less" — IEA GEVO 2026 says more than 55% lower for a
  medium BEV; "over fifty percent" is the conservative rounding.
- "After about two years ... paid back" — IEA: battery's extra emissions
  offset after around 2 years (Fact 5).
- "Push aside around one point seven million barrels a day" — IEA GEVO
  2026: EVs displaced ~1.7 million barrels/day in 2025 (Fact 6).
- "Three to four decibels quieter" — RIVM: fully electric fleet 3–4 dB
  quieter in cities; the fact pill adds "a third fewer people annoyed by
  traffic noise" (RIVM: severely annoyed down by one third, Fact 7). The
  on-screen pill adds the honest qualifier: "at city speeds — tyre noise
  wins on the highway".
- "The grid has to grow — and get cleaner" — qualitative catch, no
  invented number (Fact 9).
- "More than one in five new cars sold is electric" — IEA GEVO 2025: 17M+
  sold in 2024, >20% share (Fact 8).

## Step / caption map (10 steps × ~6 s, from FACTS.md)

| # | Time | Step | Caption (short, on screen) | On-screen fact |
|---|------|------|----------------------------|----------------|
| 1 | 0–6 s | The question | "What if every vehicle on Earth ran on electricity?" | ~1.5 billion vehicles on Earth |
| 2 | 6–12 s | The switch | "One and a half billion cars, trucks, and buses — all electric." | EVs today: ~58 million · 4% of the fleet |
| 3 | 12–18 s | Tailpipe | "Nothing from the tailpipe. No exhaust at all." | Zero tailpipe emissions |
| 4 | 18–24 s | Dirty air | "Road traffic feeds dirty air that kills 4.2 million people a year." | 4.2 million deaths a year (WHO) |
| 5 | 24–30 s | Climate math | "Road vehicles cause about fifteen percent of all the CO2 we emit." | Transport 21% · road is 3/4 of it |
| 6 | 30–36 s | Lifecycle | "An electric car, over its whole life, emits over fifty percent less." | Battery pays for itself in ~2 years |
| 7 | 36–42 s | Oil | "Today's electric cars push aside 1.7 million barrels a day." | ~1.7M barrels a day displaced |
| 8 | 42–48 s | Quiet streets | "Cities would sound different — three to four decibels quieter." | A third fewer people annoyed (RIVM) |
| 9 | 48–54 s | The catch | "The grid has to grow, and get cleaner. Charging has to reach everyone." | Grid must grow + get cleaner |
| 10 | 54–60 s | End card | "More than one in five new cars sold is electric. The question isn't if. It's how fast." | 2024: 17M+ sold · >20% of new sales |

## Voice

Kokoro, clear explainer voice. First choice: af_bella (female, clear),
speed tuned so the take lands at ~59–60 s total; per-word timings from
forced alignment (faster-whisper) for caption sync.

## Audio plan

- VO: Kokoro narration above, lead in the mix.
- BGM: original procedural composition, bright and forward-moving — clean
  major-key pads + a light driving pulse that lifts as the switch happens
  (6 s), warms for the air/climate steps, and resolves to an optimistic
  major lift for the end card. 60 s, mixed well under the VO.
- SFX (subtle, under VO): electric "switch-on" hum + zap as the fleet
  flips to electric, a soft "poof" as exhaust stops, a gentle whoosh as
  the smog clears, a low thud for the CO2 bar, a rising chime for the
  lifecycle bars, a hollow clunk for the oil barrels, a fading hum for the
  quiet streets, a plug-in click for the charger, soft ding at the end.
- Mix target: −14 LUFS, true peak ≤ −1 dBTP.
- Captions: bold white, black outline, key words highlighted, per-word
  timing from the VO.
