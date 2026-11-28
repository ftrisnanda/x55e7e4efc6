# QA — Kancil dan Buaya (Paper Pop-up Book)

Stills (local, render-shard.js, 1920×1080, 30 fps): `~/workspace/3d-explainer-render/out/stills/`
- `still-t2.png` — desk, closed book (cover "Kancil dan Buaya", walnut desk, pencil, lamp) — PASS
- `still-t12d.png` — spread 1, Bab 1 banner, Kancil walking by the "Kebun Timun" sign — PASS
- `still-t35b.png` — spread 2, Kancil standing on croc #1, crocodile bridge distinct — PASS

## Checks against STYLE.md
- Paper finish: cut-paper white borders, dark-brown ink, crescent shading, grain — present on all props.
- Colours: spread 1 green meadow + sky blue; spread 2 river blues + far-bank green; gold numbers — as specified.
- Type: Lilita One chapter banners + sign; Fredoka bubbles — as specified.
- Camera: desk dolly → eye-level macro track → lateral track — as specified.
- No demo story/props copied (no Pip, whale, boat, day/night slats, flight, "The End?").

## Bugs found and fixed (all in this project's copies; the Lemo library is untouched)
1. `K.crocEyes is not a function` — `const K = book.sky` shadowed the `import * as K` in sets.js → renamed local to `SKY`.
2. Chapter banner / bubbles / badges invisible — `#ov` was under the WebGL canvas (appended later) → `#ov { z-index: 2 }`.
3. Frame washed out — hemi .5→.35 in-story, env .35→.22, sun 2.4→2.2.
4. Camera did not track Kancil (he was at the frame edge) — shot-1 keys re-keyed to follow his walk.
5. Foreground flowers filled the frame with blur — shrunk, moved to the sides / further back.
6. Bottom-right green blob — a bush at z=.27 (near-lens) → moved to z=.03 mid-ground.
7. Kancil hidden behind the crocodiles — crocs and Kancil shared z=.17 and the croc's front card (+.0012) won the LEQUAL depth test → Kancil now stands ON the crocs (feet y=.010) one card-thickness in front (z=.175).
8. Crocs merged into one green band — spacing .028 < width .06 → width .045, spacing .04, CROC_X=[-.10,-.06,-.02,.02,.06,.10]; HOPS/FINAL_HOP updated to match.
9. Vertical wave strips read as blue banners hanging from the sky → removed (painted river band + squiggles already say "river").
10. Kancil's neck too long / llama-like → neck+head group translated down 30 px in drawKancil.
11. Screenshot timeout (30 s) on heavy frames — render-shard.js screenshot timeout 180 s.
12. render-shard.js + render.yml extended for LANDSCAPE=1 / orientation=landscape (1920×1080 stage, 1944×1104 viewport, .woff2 MIME).

## Performance (local VM, 1.5 shared CPUs — noisy, SwiftShader)
- ~21–38 s/frame steady state; first frame ~21 s (shader warmup). GH runners will be measured by the 5 s test.

## Remaining nits (accepted, "enak dipandang" over perfection)
- Kancil's neck still slightly long in side profile; reads as a cute paper deer.
- Foreground flowers soft (DOF) — they frame the shot, acceptable.
- Sky/backdrop pale — matches the demo's pale sky.
