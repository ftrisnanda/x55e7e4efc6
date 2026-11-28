# TREATMENT — "Kancil dan Buaya" (Paper Pop-up Book, 60 s, 1920×1080, 30 fps, Indonesian)

## Logline
Seekor kancil kecil ingin memakan timun di seberang sungai yang dalam — jadi ia menipu para buaya agar berbaris menjadi jembatan, lalu melompatinya sambil menghitung mereka satu per satu.

## 3 candidate structures
1. **Satu spread, tanpa balik halaman** — seluruh cerita di satu hamparan sungai; buaya berbaris, Kancil melompat, tamat. Paling sederhana, tapi tanpa pergantian warna khas gaya ini (STYLE.md §3: satu keluarga hue per spread; balik halaman = ganti warna) dan tanpa memakai native move terkuat gaya ini.
2. **Dua spread + buku menutup (CHOSEN)** — Bab 1 padang hijau tepi sungai (Kancil melihat timun, memanggil buaya); balik halaman → Bab 2 sungai biru (buaya berbaris jadi jembatan, Kancil menghitung sambil melompat, makan timun, buaya sadar tertipu); buku menutup + kartu akhir "Tamat". Dua keluarga warna (hijau → biru), memakai tiga native move (buku membuka, balik halaman = ganti adegan, buku menutup), dan akhir yang rapi dalam 60 detik.
3. **Almanak tiga bab** — Bab 1 tepi sungai, Bab 2 buaya berbaris, Bab 3 kebun timun + moral. Lebih setia pada struktur demo (3–4 bab), tapi 60 detik terlalu sempit: tiap bab hanya ~12 detik, hitungan melompat akan terasa dikebut dan kartu moral tidak punya ruang bernapas.

**Choice: #2.** Dua warna, satu balik halaman yang terasa, dan hitungan "Satu… Enam!" mendapat ruang penuh sebagai gag utama.

## Shot list (with reason per shot)
| # | Time | Shot | Why |
|---|---|---|---|
| 1 | 0–5 | High over the desk, slow descending dolly to the closed book | STYLE.md "descending dolly from human height" = entering the book's scale; establishes the real world (lamp, wood, pencil, mug) before any paper moves |
| 2 | 5–9 | Low frontal on the page as the cover swings up; spread 1 pops back-to-front | The opening ritual; pop-ups rising back-to-front is the style's signature |
| 3 | 9–20 | Eye-level macro track following Kancil along the near bank | Being inside the story at the actors' size; Kancil's walk + the river strip at the frame edge build the want (timun across) |
| 4 | 20–25 | Pull up to 3/4 view of the spread for the page turn, then drop in | STYLE.md: pull-up = the mechanism / a new setting; the turn must read as a physical event, not a cut |
| 5 | 25–44 | Eye-level lateral track, left → right, following the hops across the crocodile backs | The counting gag needs a steady lateral track so each hop + number badge lands in the same screen grammar |
| 6 | 44–50 | Push-in on Kancil biting the cucumber ("Krek!"), then a wider beat as the crocs snap | Push-in = feeling (triumph); the snap needs the whole row of crocs in frame |
| 7 | 50–56 | Kancil waves from the far bank; crocs sink back into the river | Aftermath at the actors' size; the joke lands when the crocs fold down |
| 8 | 56–60 | Book closes; rising crane leaving the book small on the desk; end card "Tamat" | STYLE.md "the book closes" ending + crane = scale/distance; the moral is the last thing seen |

## Beat sheet (60 s)
- 0.0–5.0 Desk, closed book ("Kancil dan Buaya" on the cover), lamp warm. VO v01.
- 5.0–8.5 Book opens (creak, sparkle); spread 1 pops up: green meadow, hills, trees, Kancil's bush, sign "Kebun Timun →", river strip at the right edge with croc eyes bobbing.
- 8.5–12 Chapter banner "Bab 1 — Tepi Sungai". Kancil hops out, walks to the bank. VO v02.
- 12–18 Kancil stares across; croc eyes bob in the river strip. VO v03.
- 18–22 Kancil gets the idea; bubble "Hai, Buaya! Kemarilah!" VO v04.
- 22–25 Page turn (swish); spread 1 folds down, spread 2 springs up: blue river, 6 crocs lined head-to-tail as a bridge, cucumber vines on the far bank.
- 25–29 Chapter banner "Bab 2 — Jembatan Buaya". VO v05; Kancil steps onto croc 1.
- 29–44 Counting hops: one hop ≈ every 2 s, number badge pops gold above each croc + ding. VO v06 ("Satu! … Enam!").
- 44–49 Kancil lands on the far bank, bites a cucumber — "Krek!" action word. VO v07.
- 49–55 Hero croc snaps its jaws (miss); all crocs sink; Kancil waves, bubble "Terima kasih, Buaya!" VO v08.
- 55–60 Book closes (thump); end card over the desk: "Tamat — Akal mengalahkan kekuatan." VO v09.

## Look (per STYLE.md, not the demo's story)
- Spread 1 hue family: green meadow + sky blue, accents red/yellow (sign, flowers). Spread 2: river blues + far-bank green + cucumber green; gold numbers stitch the spreads.
- Cut-paper finish everywhere: dark-brown ink outlines, off-white borders, grey cardboard edge, paper grain; crescent shading; wobbly shapes.
- Characters: Kancil (new drawing, quadruped, tan + white throat stripes, big ears, no antlers — real kancil has none) and 6 paper crocodiles (side profile, green, toothy snouts), redrawn per quantized pose like Pip.
- Real world: procedural walnut desk, warm lamp (spot + point), pencil, mug; RoomEnvironment for env light (no HDRI file available locally — see NOTES); DOF by hand (post.js), light bloom, vignette, warmth.
- Subtitles: NO in-scene narration subtitles in the render — word-by-word Indonesian captions are burned at mix time (avoids the double-caption trap from the Teardown POC and answers the job-7 complaint). In-scene marks are only chapter banners, speech bubbles, counting badges and the end card.
- Sound: Kokoro af_nicole (speed 0.85, lang 'id' — ASR-verified intelligible; Kokoro has no native Indonesian voice, edge-tts is unreachable from this VM due to an SSL/proxy failure), real Pixabay BGM (whimsical/acoustic) + real SFX (page swish, pop, splash, ding, snap, whoosh); paper foley is the signature.

## What this film does NOT copy from the demo
No Pip, no Crumple/Fold, no whale/boat/sea, no "The End?" card, no day/night slats, no flight out of the book. The book, the engine modules (book/paper/cutmesh/post/lib) and the pop-up grammar are reused; the story, characters, spreads, camera and sound are all new.
