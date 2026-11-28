# Script — How the Burj Khalifa Was Built

90-second vertical explainer, 1080×1920, English narration (US audience).
Facts verified in FACTS.md — no number in this script is invented.

## Narration (final)

> Eight hundred and twenty-eight metres tall. One hundred and sixty-three
> floors. The Burj Khalifa is the tallest building ever built — twice the
> Empire State Building. And it started as a flower. The architect shaped it
> like a desert spider lily — three wings around a central core, each
> bracing the others. But first, the ground. Dubai is sand, not rock. So
> builders drilled one hundred and ninety-two piles, about fifty metres
> deep, and poured a concrete raft almost four metres thick. A
> half-million-tonne tower, held up by friction. Then the concrete: three
> hundred and thirty thousand cubic metres, pumped straight up more than
> six hundred metres — a world record. They poured at night, mixing the
> concrete with ice, so it would not crack. The tower rose fast — a new
> floor every three days — with more than twelve thousand workers on site.
> But the higher it climbed, the harder the wind pushed. So the tower steps
> back, twenty-seven times, spiralling upward — each setback confuses the
> wind, so it can never find a rhythm. Even so, the top sways up to two
> metres. Three cranes lifted sixty-three thousand tonnes above seven
> hundred metres — then came the hardest job: getting the cranes back down.
> Next, the skin: twenty-six thousand glass panels, each hand-cut, because
> no two floors are the same. And the spire: built inside the tower, then
> jacked up two hundred metres into the sky. It opened on the fourth of
> January, two thousand ten. One and a half billion dollars. Six years. One
> flower, reaching for the sky.

Word count: 263 (verified with python split; em dashes count as tokens).
At ~2.87 wps (Kokoro speed 1.0, cf. electric: 162 words in 59.98 s at 0.94)
the narration runs ~91.6 s; the VO take must be timed and its speed tuned
so the last word ends by ~89.5 s. Voice: Kokoro af_bella, as in the
dispenser/ozone/electric films.

TTS notes: numbers are written out as words (Kokoro reads digits
unreliably); "828" is "eight hundred and twenty-eight"; "163" is "one
hundred and sixty-three". "Burj Khalifa" reads cleanly in Kokoro en-us.
No acronyms in the narration.

## Deliberate wording choices (accuracy)

- "twice the Empire State Building" — 828 m vs 381 m roof (443 m to tip):
  more than twice the roof height; "twice" is the conservative rounding.
- "about fifty metres deep" — sources give 43–50 m depending on datum
  (FACTS.md §5); "about" carries the uncertainty.
- "almost four metres thick" — raft is 3.7 m.
- "pumped straight up more than six hundred metres" — record 601 m, later
  606 m; "more than six hundred" is safe.
- "a new floor every three days" — the planned 3-day cycle at peak pace.
- "each setback confuses the wind" — architect Adrian Smith's own words.
- "up to two metres" sway — sources say ~1.5–2 m; "up to two" is the safe
  upper phrasing.
- "sixty-three thousand tonnes" — cranes lifted "over 63,300 tonnes".
- "each hand-cut" — panels were individually hand-cut (FACTS.md §8).
- "jacked up two hundred metres" — spire over 200 m, jacked up from inside.
- "One and a half billion dollars" — widely reported estimate; the film
  does not claim it as an official figure (fact pill says "~$1.5B").

## Step / caption map (10 steps × 9 s, from FACTS.md)

| # | Time | Step | Caption (short, on screen) | On-screen fact |
|---|------|------|----------------------------|----------------|
| 1 | 0–9 s | Hook: tallest ever | "The tallest building ever built." | 828 m · 163 floors |
| 2 | 9–18 s | Design: desert flower | "It started as a flower." | Y-shaped · buttressed core |
| 3 | 18–27 s | Foundation: sand | "Dubai is sand, not rock." | 192 piles · ~50 m deep |
| 4 | 27–36 s | Concrete: record pump | "Pumped six hundred metres up." | 330,000 m³ · night + ice |
| 5 | 36–45 s | Rise: a floor every 3 days | "A new floor every three days." | 12,000 workers · 6 years |
| 6 | 45–54 s | Wind: confuse the wind | "Each setback confuses the wind." | 27 setbacks · sways ~2 m |
| 7 | 54–63 s | Cranes: getting them down | "Then came the hardest job." | 63,300 t lifted · above 700 m |
| 8 | 63–72 s | Glass skin | "Twenty-six thousand glass panels." | Each hand-cut · facade to 512 m |
| 9 | 72–81 s | Spire + elevators | "Jacked up two hundred metres." | Spire 4,000 t steel · lifts 10 m/s |
| 10 | 81–90 s | End: opened 2010 | "One flower, reaching for the sky." | Opened 4 Jan 2010 · ~$1.5B |

## Voice

Kokoro af_bella. Start at speed 1.0, measure, then tune so the last word
ends by ~89.5 s (electric: 0.94 gave 59.98 s for 162 words).

## Audio plan

- VO: Kokoro narration above, lead in the mix.
- BGM: original procedural composition, 90 s, majestic/desert — warm pads
  in a major key with a slow building pulse that rises with the tower,
  dips for the wind step, resolves for the end card. Mixed well under VO.
- SFX (subtle, under VO): deep foundation thud, concrete pump pulse,
  crane clank + cable whirr, glass chime, spire jack lift, end-card ding.
- Mix target: −14 LUFS, true peak ≤ −1 dBTP.
- Captions: bold white, black outline, key words highlighted, per-word
  timing from the VO (faster-whisper).
