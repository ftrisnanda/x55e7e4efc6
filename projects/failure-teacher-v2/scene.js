// Failure Is a Teacher, Not an Ending — v2 picture rebuild (NEW DIRECTION, 7 Dec 2026)
// PICTURE ONLY: story, script, VO, music and mix are v1's (unchanged).
// v1's verdict: too monotonous — only plants, all warm yellow/gold, no focus.
// v2 builds this film's OWN world from its own words (a cracked pot, mended
// with gold, holding new life; fallen leaves becoming compost):
// dusk indigo + terracotta. Deep indigo/charcoal evening, warm terracotta
// clay, and gold ONLY as the thin kintsugi seams (gold is meaningful here —
// the mending — not a generic gold wash). No green garden mass.
// ONE cracked terracotta pot, mended with gold seams, holding ONE sprout —
// the same pot tracked the whole film, camera nearly fixed on one room.
// Motifs (all from this film's context): the pot on a workbench, its crack,
// gold seams painted in one by one, a brush + gold paint dish, shards, a
// small pile of fallen leaves turning into dark compost in a corner, a
// watering can, the sprout growing from the mended pot. No garden, no
// forest, no grove. Leaves appear only as the fallen leaves of the story
// and the sprout's own few leaves — never as filler.
// Technique is still Watercolor Brush (translucent strokes, dry-brush,
// hand notes, painting-in) — the world is film 3's own, not the demo's
// garden, not film 5's night house, not film 0's drought, not film 1's
// dawn sea, not film 2's desk. ~56 deliberate objects, not 361.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English (v1 VO table, unchanged — real Kokoro durations).
const VO = [
  ['v01', 0.0, 4.266, 'You dropped the pot. It cracked, and for a moment, that felt like the end.'],
  ['v02', 4.8, 5.129, 'You set the pieces quietly aside. Broken things, you thought, belong in the bin.'],
  ['v03', 10.5, 3.898, 'But a crack is not a verdict. It is a line where the light gets in.'],
  ['v04', 16.0, 5.167, 'So you gather the pieces. You paint the seams gold, one careful stroke at a time.'],
  ['v05', 24.0, 5.021, 'The pot holds water again. And in it, something small and green begins to grow.'],
  ['v06', 32.0, 5.674, 'Even the leaves that fall are not wasted. They sink into the soil and turn dark and rich.'],
  ['v07', 41.0, 4.885, 'Nothing here is thrown away. What broke becomes the food for what grows next.'],
  ['v08', 51.0, 4.211, 'Failure is a teacher, not an ending. Keep the lesson. Grow again.'],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 }, { t: 1.2, type: 'crack' },
  { t: 5.5, type: 'pencil' }, { t: 10.0, type: 'brush', d: 2.0 },
  { t: 12.0, type: 'pencil' }, { t: 17.0, type: 'brush', d: 2.0 },
  { t: 17.5, type: 'seam' }, { t: 18.4, type: 'seam' }, { t: 19.3, type: 'seam' },
  { t: 20.2, type: 'seam' }, { t: 21.1, type: 'seam' }, { t: 22.0, type: 'seam' },
  { t: 22.9, type: 'seam' }, { t: 23.5, type: 'pour' }, { t: 24.0, type: 'page' },
  { t: 25.0, type: 'brush', d: 2.0 }, { t: 32.0, type: 'leaves' },
  { t: 41.0, type: 'brush', d: 2.4 }, { t: 50.0, type: 'bloom' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: dusk indigo + terracotta + gold seams only ----------
const PAL = {
  wallTop: '#2a3352', wallBot: '#1a2138', wallDeep: '#141a2e',
  skyWin: '#2e3a5e', skyWinDeep: '#1c2540',
  roof: '#12172a', star: '#d8dcea',
  bench: '#6b4a38', benchDeep: '#54382a', benchLight: '#8a6248', benchEdge: '#4a2f22',
  terra: '#b5653f', terraDeep: '#96502f', terraLight: '#cf8358', terraPale: '#d99a6b',
  gold: '#d4a437', goldLight: '#e8c15a', goldDeep: '#a87f24',
  sprout: '#5d7a5a', sproutLeaf: '#6d8577', sproutLeaf2: '#54705f',
  water: '#5d7d84', waterLight: '#8fb4c0',
  compost: '#3a2c22', compostDeep: '#2c211a', leafFall: '#a8763e', leafFall2: '#8a5f34',
  dish: '#3d3129', brushWood: '#7a5a40', brushHair: '#2e2620',
  can: '#46586a', canDeep: '#33414f',
  glow: '#c98a4a',
};
// ---------- camera: nearly fixed on one room, small drift only ----------
const LAY = {
  far: { par: .25, gy: 400, alpha: .9 },
  mid: { par: .55, gy: 1250, alpha: .95 },
  main: { par: 1, gy: 1250, alpha: 1 },
  fg: { par: 1.55, gy: 1920, alpha: 1 },
};
const camXf = monotone([[0, 0], [16, 0], [26, 12], [34, 28], [42, 44], [50, 30], [60, 36]]);
const camYf = t => -12 * eio(seg(t, 41, 47));
const lx = (l, wx, cx) => 540 + (wx - 540) * LAY[l].par - cx * LAY[l].par;
const w2s = (t, wx, wy) => [wx - camXf(t), wy + camYf(t)];

// ---------- world: stroke lists built once, painted in over time ----------
const OBJ = {};
const LEAVES = [];
function S(list, pts, w, col, o = {}) { list.push(mk(pts, w, col, o)); return list; }
function addObj(name, lay, wx, gy, t0, t1, buildFn) {
  const list = []; buildFn(list);
  OBJ[name] = { list, lay, wx, gy, t0, t1 };
  return OBJ[name];
}
function drawObj(name, t, cx, cy, alphaMul = 1) {
  const o = OBJ[name]; if (!o) return;
  const p = ss(seg(t, o.t0, o.t1)); if (p <= 0) return;
  const X = lx(o.lay, o.wx, cx), Y = o.gy + cy * LAY[o.lay].par;
  ctx.setTransform(1, 0, 0, 1, X, Y);
  ctx.globalAlpha = LAY[o.lay].alpha * alphaMul;
  drawList(ctx, o.list, p);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
}

const HERO = {};
function build() {
  // ---- far: the window — indigo dusk sky, rooftops, early stars.
  // Top-right corner only (y 90–380) so the end card (y 380+) never overlaps it.
  // (Room furniture is on the 'main' layer so its wx/gy are literal screen
  // coords: the parallax lx() mapping would squeeze far/mid objects toward
  // centre and misalign the pour spout with the can.
  // NOTE: wide horizontal washes must NOT use prof 'leaf' — the leaf profile
  // tapers to zero at both ends, so a 1120 px stroke becomes a giant lens /
  // diamond. Big surfaces are flat gradient rects (drawRoom); brush strokes
  // are only for texture, edges and small objects, with prof 'even'.)
  addObj('windowSky', 'main', 860, 235, 0.7, 3.0, L => {
    S(L, qcurve(-160, -145, 160, -145, 0, 8), 290, PAL.skyWin, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-160, -40, 160, -40, 0, 8), 200, PAL.skyWinDeep, { prof: 'even', nb: 0, a: .85 });
    // rooftops silhouette
    S(L, [[-160, 145], [-110, 60], [-60, 145]], 10, PAL.roof, { prof: 'even', nb: 0, a: .9 });
    S(L, [[-70, 145], [-10, 40], [50, 145]], 10, PAL.roof, { prof: 'even', nb: 0, a: .9 });
    S(L, [[40, 145], [100, 80], [160, 145]], 10, PAL.roof, { prof: 'even', nb: 0, a: .9 });
    S(L, [[-160, 145], [160, 145]], 14, PAL.roof, { prof: 'even', nb: 0, a: .9 });
    // one chimney with a faint smoke curl
    S(L, qcurve(96, 84, 96, 44, 4, 6), 12, PAL.roof, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(96, 40, 116, -6, 10, 8), 5, '#8a90a8', { prof: 'even', nb: 0, a: .4 });
  });
  addObj('windowStars', 'main', 860, 235, 1.2, 3.2, L => {
    withSeed(71, () => {
      for (let i = 0; i < 10; i++) {
        const x = rnd(-140, 140), y = rnd(-130, 20);
        S(L, [[x, y], [x + 2, y]], 2.5, PAL.star, { prof: 'even', nb: 0, a: rnd(.5, .85) });
      }
    });
  });
  addObj('windowFrame', 'main', 860, 235, 0.6, 2.8, L => {
    // frame + mullion cross, dark indigo wood
    S(L, [[-170, -155], [170, -155]], 14, PAL.wallDeep, { prof: 'even', nb: 0, a: .95 });
    S(L, [[-170, 155], [170, 155]], 14, PAL.wallDeep, { prof: 'even', nb: 0, a: .95 });
    S(L, [[-170, -155], [-170, 155]], 14, PAL.wallDeep, { prof: 'even', nb: 0, a: .95 });
    S(L, [[170, -155], [170, 155]], 14, PAL.wallDeep, { prof: 'even', nb: 0, a: .95 });
    S(L, [[0, -155], [0, 155]], 8, PAL.wallDeep, { prof: 'even', nb: 0, a: .9 });
    S(L, [[-170, 0], [170, 0]], 8, PAL.wallDeep, { prof: 'even', nb: 0, a: .9 });
    // sill
    S(L, [[-190, 160], [190, 160]], 16, PAL.benchDeep, { prof: 'even', nb: 0, a: .9 });
  });
  // ---- mid: the dusk wall is a flat gradient rect in drawRoom (a wide
  // leaf-profile wash would become a giant lens). This OBJ is kept only for
  // one soft darker band near the top, for texture.
  addObj('wallBand', 'mid', 540, 1250, 0.5, 3.0, L => {
    S(L, qcurve(-560, -1080, 560, -1080, 0, 8), 160, PAL.wallDeep, { prof: 'even', nb: 0, a: .25 });
  });
  // ---- mid: the workbench — flat gradient rect in drawRoom; here only the
  // wood grain + front edge line survive as strokes.
  addObj('benchGrain', 'mid', 540, 1250, 0.5, 3.2, L => {
    // wood grain: a few long low strokes
    for (let k = 0; k < 6; k++) {
      const y = rnd(60, 620);
      S(L, qcurve(rnd(-520, -100), y, rnd(100, 520), y + rnd(-10, 10), rnd(-6, 6), 10), 3, PAL.benchEdge, { prof: 'even', nb: 0, a: .35 });
    }
    // front edge line
    S(L, [[-560, 6], [560, 6]], 4, PAL.benchEdge, { prof: 'even', nb: 0, a: .7 });
  });
  // ---- mid: gold paint dish + brush, resting on the bench left of the pot.
  addObj('dish', 'main', 300, 1330, 2.0, 3.5, L => {
    S(L, qcurve(-46, 0, 46, 0, -10, 8), 26, PAL.dish, { prof: 'leaf', nb: 2, a: .9 });
    S(L, qcurve(-30, -6, 30, -6, 0, 6), 14, PAL.gold, { prof: 'leaf', nb: 0, a: .85 });
    S(L, qcurve(-24, -10, 24, -10, 0, 6), 6, PAL.goldLight, { prof: 'even', nb: 0, a: .8 });
  });
  addObj('brush', 'main', 330, 1400, 2.2, 3.6, L => {
    S(L, qcurve(-70, 14, 70, -14, 6, 8), 10, PAL.brushWood, { prof: 'tip', nb: 0, a: .9 });
    S(L, qcurve(70, -14, 96, -22, 2, 5), 12, PAL.brushHair, { prof: 'tip', nb: 0, a: .9 });
    S(L, qcurve(92, -20, 100, -23, 0, 4), 4, PAL.gold, { prof: 'tip', nb: 0, a: .8 });
  });
  // ---- mid: the watering can, small, on the bench right of the pot.
  // 'even' profiles only — a leaf-profile body band would read as a blob.
  addObj('can', 'main', 830, 1340, 2.0, 3.5, L => {
    // body: a soft-edged rectangle, not a lens
    S(L, qcurve(-56, -6, 56, -6, 0, 8), 68, PAL.can, { prof: 'even', nb: 2, a: .9 });
    S(L, qcurve(-56, -34, 56, -34, 0, 8), 8, PAL.canDeep, { prof: 'even', nb: 0, a: .8 });
    S(L, [[-56, -40], [-56, 28]], 8, PAL.canDeep, { prof: 'even', nb: 0, a: .8 });
    S(L, [[56, -40], [56, 28]], 8, PAL.canDeep, { prof: 'even', nb: 0, a: .8 });
    // handle (right) and spout (left, pointing at the pot)
    S(L, qcurve(56, -10, 92, -44, 10, 6), 8, PAL.canDeep, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-56, -16, -106, -52, -6, 6), 10, PAL.can, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-106, -52, -116, -60, 0, 4), 14, PAL.canDeep, { prof: 'even', nb: 0, a: .9 });
  });
  // ---- main: THE POT — terracotta, 5 overlapping wash bands + closed side
  // walls + centre highlight (v1 round-1 lesson: separated bands read as
  // stacked discs). Local origin = pot base centre; pot drawn upward.
  // Rim y -300, belly y -150, base y 0. Pot world pos (540, 1250).
  HERO.pot = [];
  const potBand = (y, w, col, a) => HERO.pot.push(mk(qcurve(-150, y, 150, y, 0, 10), w, col, { prof: 'leaf', nb: 3, a }));
  potBand(-290, 44, PAL.terraLight, .85);
  potBand(-250, 84, PAL.terra, .92);
  potBand(-190, 104, PAL.terra, .92);
  potBand(-120, 96, PAL.terraDeep, .9);
  potBand(-50, 70, PAL.terraDeep, .9);
  potBand(-10, 30, PAL.terraDeep, .85);
  // closed side walls
  HERO.pot.push(mk(qcurve(-152, -292, -128, -20, 6, 8), 8, PAL.terraDeep, { prof: 'even', nb: 0, a: .8 }));
  HERO.pot.push(mk(qcurve(152, -292, 128, -20, -6, 8), 8, PAL.terraDeep, { prof: 'even', nb: 0, a: .8 }));
  // rim: a darker lip + pale inner edge
  HERO.pot.push(mk(qcurve(-162, -296, 162, -296, 0, 10), 16, PAL.terraDeep, { prof: 'even', nb: 0, a: .95 }));
  HERO.pot.push(mk(qcurve(-140, -306, 140, -306, 0, 10), 6, PAL.terraPale, { prof: 'even', nb: 0, a: .6 }));
  // centre highlight: one soft pale vertical wash
  HERO.pot.push(mk(qcurve(-18, -280, -6, -40, 4, 10), 26, PAL.terraPale, { prof: 'even', nb: 0, a: .3 }));
  // soil line inside the rim (dark, where the sprout will root)
  HERO.pot.push(mk(qcurve(-120, -292, 120, -292, 0, 8), 14, PAL.compostDeep, { prof: 'even', nb: 0, a: .8 }));
  HERO.potSpr = sprite(HERO.pot);
  // the crack: one dark jagged fissure down the pot's left face, painted
  // across the pot at the drop (1.2–2.0 s), then gold-lit from 10 s.
  HERO.crack = [];
  HERO.crack.push(mk([[-52, -296], [-30, -240], [-58, -190], [-22, -140], [-48, -96]], 6, '#4a2c20', { prof: 'even', nb: 0, a: .95 }));
  HERO.crack.push(mk([[-30, -240], [-8, -210], [-30, -180]], 3.5, '#4a2c20', { prof: 'even', nb: 0, a: .8 }));
  HERO.crackSpr = sprite(HERO.crack);
  // the 7 gold seams: the crack path + six more across the body, each
  // painted in one by one (17.5 + k*0.9 s) — the mending, made literal.
  HERO.seams = withSeed(91, () => {
    const paths = [
      [[-52, -296], [-30, -240], [-58, -190], [-22, -140], [-48, -96]],           // the crack itself, gilded
      [[-140, -260], [-90, -220], [-120, -170]],                                   // left flank
      [[-100, -120], [-60, -80], [-90, -40]],                                      // lower left
      [[40, -280], [80, -230], [52, -180]],                                        // right shoulder
      [[90, -160], [60, -110], [96, -60]],                                         // right belly
      [[-20, -290], [10, -250], [-8, -210]],                                       // top centre
      [[-130, -60], [-70, -30], [-20, -14]],                                       // base
    ];
    return paths.map(p => {
      const Ls = [mk(p, 5, PAL.gold, { prof: 'even', nb: 0, a: .95 })];
      Ls.push(mk(p, 2.5, PAL.goldLight, { prof: 'even', nb: 0, a: .9 }));
      return Ls;
    });
  });
  HERO.seamSprs = HERO.seams.map(Ls => sprite(Ls));
  // the fallen shard: one terracotta piece that drops off the pot at 1.2 s
  // and lies on the bench, then returns to the pot at 16–17.5 s.
  HERO.shard = [];
  HERO.shard.push(mk([[-26, 0], [26, -6], [10, 22]], 14, PAL.terra, { prof: 'leaf', nb: 2, a: .9 }));
  HERO.shard.push(mk([[-26, 0], [26, -6], [10, 22]], 5, PAL.terraDeep, { prof: 'even', nb: 0, a: .7 }));
  HERO.shardSpr = sprite(HERO.shard);
  // two more small shards, set aside on the bench right (5–7 s).
  HERO.shard2 = [];
  HERO.shard2.push(mk([[-18, 0], [18, -4], [6, 16]], 12, PAL.terraLight, { prof: 'leaf', nb: 2, a: .9 }));
  HERO.shard2Spr = sprite(HERO.shard2);
  HERO.shard3 = [];
  HERO.shard3.push(mk([[-14, 0], [14, -3], [4, 12]], 10, PAL.terraDeep, { prof: 'leaf', nb: 2, a: .9 }));
  HERO.shard3Spr = sprite(HERO.shard3);
  // ---- main: the compost heap — a small dark mound at the bench's right
  // corner, with the fallen leaves of the story on it. NOT a garden.
  HERO.compost = [];
  HERO.compost.push(mk(qcurve(-90, 0, 90, 0, -26, 10), 56, PAL.compost, { prof: 'leaf', nb: 3, a: .9 }));
  HERO.compost.push(mk(qcurve(-60, -18, 60, -18, 0, 8), 30, PAL.compostDeep, { prof: 'leaf', nb: 2, a: .85 }));
  HERO.compost.push(mk(qcurve(-40, -30, 40, -30, 0, 6), 4, '#5a4636', { prof: 'even', nb: 0, a: .6 }));
  HERO.compostSpr = sprite(HERO.compost);
  // ---- main: the sprout — ONE stem, its own two leaves, one tiny bud.
  // Phase 1 (25–31 s): stem to -180. Phase 2 (41–48 s): grows taller, bud opens.
  // (Round-1 fix: phase 2's strokes started at -180 relative to its own
  // translate, leaving a gap between the two stem segments. Phase 2 now
  // starts at 0 — the top of phase 1 — and the bud sits at its top.)
  HERO.sprout1 = [];
  HERO.sprout1.push(mk(qcurve(0, 0, 6, -180, 10, 10), 12, PAL.sprout, { prof: 'tip', nb: 2, a: .9 }));
  HERO.sprout1.push(mk(qcurve(4, -70, -56, -110, -12, 6), 12, PAL.sproutLeaf, { prof: 'leaf', nb: 0, a: .85 }));
  HERO.sprout1.push(mk(qcurve(5, -110, 60, -150, 12, 6), 12, PAL.sproutLeaf2, { prof: 'leaf', nb: 0, a: .85 }));
  HERO.sprout1Spr = sprite(HERO.sprout1);
  HERO.sprout2 = [];
  HERO.sprout2.push(mk(qcurve(6, 0, 10, -120, 6, 10), 10, PAL.sprout, { prof: 'tip', nb: 2, a: .9 }));
  HERO.sprout2.push(mk(qcurve(8, -50, -44, -90, -8, 6), 10, PAL.sproutLeaf, { prof: 'leaf', nb: 0, a: .85 }));
  HERO.sprout2.push(mk(qcurve(9, -110, -30, -150, -6, 6), 9, PAL.sproutLeaf2, { prof: 'leaf', nb: 0, a: .9 }));
  HERO.sprout2.push(mk(qcurve(9, -110, 12, -154, 4, 6), 9, PAL.sprout, { prof: 'leaf', nb: 0, a: .9 }));
  HERO.sprout2.push(mk(qcurve(9, -110, 40, -142, 6, 6), 9, PAL.sproutLeaf, { prof: 'leaf', nb: 0, a: .9 }));
  HERO.sprout2Spr = sprite(HERO.sprout2);
  // tiny bud: five small petals, the bloom of the lesson
  HERO.bud = withSeed(55, () => {
    const Ls = [];
    for (let k = 0; k < 5; k++) {
      const a = -Math.PI / 2 + (k - 2) * .55;
      Ls.push(mk(polar(0, 0, a, 26, 4, 5), 11, k % 2 ? '#c98a5a' : '#b5653f', { prof: 'leaf', nb: 0, a: .9 }));
    }
    Ls.push(mk(qcurve(-6, -4, 6, 4, 0, 4), 10, PAL.goldDeep, { prof: 'leaf', nb: 0, a: .9 }));
    return Ls;
  });
  HERO.budSpr = sprite(HERO.bud);
  // ---- main: water surface inside the pot rim (after the pour).
  HERO.water = [];
  HERO.water.push(mk(qcurve(-110, -288, 110, -288, 0, 8), 12, PAL.water, { prof: 'even', nb: 0, a: .75 }));
  HERO.water.push(mk(qcurve(-70, -292, 70, -292, 0, 8), 4, PAL.waterLight, { prof: 'even', nb: 0, a: .7 }));
  HERO.waterSpr = sprite(HERO.water);
  // ---- foreground: the bench's front edge is part of the flat bench
  // gradient in drawRoom; no lens-shaped plate here (see the note above).
  // ---- fallen leaves: 10 leaves of the story, drifting down 32–40 s
  // onto the compost heap (not garden filler — they ARE the lesson).
  withSeed(41, () => {
    for (let i = 0; i < 10; i++) {
      LEAVES.push({
        x0: rnd(640, 1020), y0: rnd(120, 320), x1: 880 + rnd(-70, 70), y1: 1500 + rnd(-16, 10),
        t0: 32 + i * 0.7, dur: rnd(3.6, 4.6), ph: rnd(0, 6.28), col: i % 2 ? PAL.leafFall : PAL.leafFall2,
        rot: rnd(-.6, .6), sc: rnd(.8, 1.25),
      });
    }
  });
  window.PL_COUNTS = { far: 0, mid: 2, main: 20, fg: 0, stars: 10, leaves: 10, notes: 6, gauge: 1, dimension: 1, totalObjects: 52 };
}

// ---------- the room: flat gradient washes for wall + bench (big surfaces
// are rects, not leaf-profile strokes — see the note in build()), plus a
// warm lamplight glow behind the pot ----------
function drawRoom(t, cx) {
  const g = ctx.createLinearGradient(0, 0, 0, LAY.mid.gy);
  g.addColorStop(0, PAL.wallTop); g.addColorStop(1, PAL.wallBot);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, LAY.mid.gy + 4);
  const bg = ctx.createLinearGradient(0, LAY.mid.gy, 0, H);
  bg.addColorStop(0, PAL.bench); bg.addColorStop(1, PAL.benchDeep);
  ctx.fillStyle = bg; ctx.fillRect(0, LAY.mid.gy, W, H - LAY.mid.gy);
  // warm glow behind the pot — lamplight off-frame left, faint, so the
  // gold seams have a source in the room. Fades in with the mending.
  const glowA = .16 * ss(seg(t, 16, 20));
  if (glowA > 0) {
    const [gx, gy] = w2s(t, 540, 1080);
    const rg = ctx.createRadialGradient(gx, gy, 20, gx, gy, 520);
    rg.addColorStop(0, rgba(PAL.glow, glowA)); rg.addColorStop(1, rgba(PAL.glow, 0));
    ctx.fillStyle = rg; ctx.fillRect(gx - 520, gy - 520, 1040, 1040);
  }
}

// ---------- the pot, drawn at its world position ----------
function drawPot(t) {
  const [px, py] = w2s(t, 540, 1250);
  const potP = seg(t, 0.8, 3.0);
  if (potP <= 0) return;
  ctx.save(); ctx.translate(px, py);
  if (potP < 1) drawList(ctx, HERO.pot, potP); else ctx.drawImage(HERO.potSpr.cv, HERO.potSpr.x0, HERO.potSpr.y0);
  ctx.restore();
  // the crack: paints across the pot at the drop (1.2–2.0 s), stays dark
  // until the gold light wash at 10 s, then glows faintly gold.
  const crackP = seg(t, 1.2, 2.0);
  if (crackP > 0) {
    const goldLit = ss(seg(t, 10, 13));
    ctx.save(); ctx.translate(px, py);
    if (crackP < 1) drawList(ctx, HERO.crack, crackP);
    else ctx.drawImage(HERO.crackSpr.cv, HERO.crackSpr.x0, HERO.crackSpr.y0);
    if (goldLit > 0) { ctx.globalAlpha = goldLit * .55; ctx.drawImage(HERO.crackSpr.cv, HERO.crackSpr.x0, HERO.crackSpr.y0); }
    ctx.restore();
  }
  // the 7 gold seams, one by one (17.5 + k*0.9 s) — the mending, literal.
  HERO.seams.forEach((Ls, k) => {
    const p = seg(t, 17.5 + k * .9, 18.1 + k * .9);
    if (p <= 0) return;
    ctx.save(); ctx.translate(px, py);
    if (p < 1) drawList(ctx, Ls, p); else ctx.drawImage(HERO.seamSprs[k].cv, HERO.seamSprs[k].x0, HERO.seamSprs[k].y0);
    ctx.restore();
  });
  // water surface inside the rim (after the pour, 24–27 s).
  const wp = seg(t, 24, 27);
  if (wp > 0) {
    ctx.save(); ctx.translate(px, py);
    if (wp < 1) drawList(ctx, HERO.water, wp); else ctx.drawImage(HERO.waterSpr.cv, HERO.waterSpr.x0, HERO.waterSpr.y0);
    ctx.restore();
  }
  // sprout: phase 1 paints in 25–31 s, phase 2 grows 41–48 s, bud opens 46–50 s.
  const sway = .012 * Math.sin(t * 1.15) + .005 * Math.sin(t * 2.7);
  const sp1 = seg(t, 25, 31);
  if (sp1 > 0) {
    ctx.save(); ctx.translate(px, py - 296); ctx.transform(1, 0, sp1 >= 1 ? sway : 0, 1, 0, 0);
    if (sp1 < 1) drawList(ctx, HERO.sprout1, sp1); else ctx.drawImage(HERO.sprout1Spr.cv, HERO.sprout1Spr.x0, HERO.sprout1Spr.y0);
    ctx.restore();
  }
  const sp2 = seg(t, 41, 48);
  if (sp2 > 0) {
    ctx.save(); ctx.translate(px, py - 296 - 180); ctx.transform(1, 0, sp2 >= 1 ? sway : 0, 1, 0, 0);
    if (sp2 < 1) drawList(ctx, HERO.sprout2, sp2); else ctx.drawImage(HERO.sprout2Spr.cv, HERO.sprout2Spr.x0, HERO.sprout2Spr.y0);
    ctx.restore();
  }
  const budP = seg(t, 46, 50);
  if (budP > 0) {
    ctx.save(); ctx.translate(px, py - 296 - 180 - 120);
    if (budP < 1) drawList(ctx, HERO.bud, budP); else ctx.drawImage(HERO.budSpr.cv, HERO.budSpr.x0, HERO.budSpr.y0);
    ctx.restore();
  }
}

// ---------- the fallen shard: drops at 1.2 s, lies on the bench, returns at 16 s ----------
function drawShard(t) {
  const [px, py] = w2s(t, 540, 1250);
  // resting spot on the bench right of the pot
  const rx = 760, ry = 1330;
  let x, y, a = 1;
  if (t < 1.2) return;
  if (t < 2.5) { // the fall: from the pot's side down to the bench
    const p = eio(seg(t, 1.2, 2.5));
    x = lerp(px + 130, rx, p); y = lerp(py - 160, ry, p);
  } else if (t < 16) { x = rx; y = ry; }
  else if (t < 17.5) { // gathered back: flies to the pot and merges
    const p = eio(seg(t, 16, 17.5));
    x = lerp(rx, px + 130, p); y = lerp(ry, py - 160, p); a = 1 - p;
  } else return; // merged into the mended pot
  ctx.save(); ctx.translate(x, y); ctx.rotate(.3 * Math.sin(t)); ctx.globalAlpha = a;
  ctx.drawImage(HERO.shardSpr.cv, HERO.shardSpr.x0, HERO.shardSpr.y0);
  ctx.restore();
  // the two smaller shards, set aside on the bench (5–7 s), gathered at 16 s.
  const smallP = seg(t, 5, 7), gone = ss(seg(t, 16, 17.5));
  if (smallP > 0 && gone < 1) {
    ctx.save(); ctx.globalAlpha = smallP * (1 - gone);
    ctx.translate(830, 1360); ctx.drawImage(HERO.shard2Spr.cv, HERO.shard2Spr.x0, HERO.shard2Spr.y0);
    ctx.translate(60, 26); ctx.drawImage(HERO.shard3Spr.cv, HERO.shard3Spr.x0, HERO.shard3Spr.y0);
    ctx.restore();
  }
}

// ---------- the pour: water arcs from the can's spout into the pot (23.5–28 s) ----------
function drawPour(t) {
  const p = seg(t, 23.5, 25), out = ss(seg(t, 27, 28));
  if (p <= 0 || out >= 1) return;
  const [cx0, cy0] = w2s(t, 712, 1288); // spout tip
  const [cx1, cy1] = w2s(t, 600, 954);  // pot rim
  const pts = qcurve(cx0, cy0, cx1, cy1, 60, 12);
  ctx.save(); ctx.globalAlpha = (1 - out) * .8;
  for (let k = 0; k < 3; k++) {
    const off = (k - 1) * 7;
    ctx.beginPath();
    pts.forEach(([x, y], i) => { const yy = y + off * (1 - i / pts.length); i ? ctx.lineTo(x + off * .4, yy) : ctx.moveTo(x + off * .4, yy); });
    ctx.strokeStyle = rgba(k === 1 ? PAL.waterLight : PAL.water, .7); ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.stroke();
  }
  // falling drops along the arc
  for (let k = 0; k < 5; k++) {
    const u = ((t * 1.4 + k / 5) % 1) * p;
    const i = Math.min(pts.length - 1, Math.floor(u * (pts.length - 1)));
    ctx.beginPath(); ctx.arc(pts[i][0], pts[i][1], 3.5, 0, 7); ctx.fillStyle = rgba(PAL.waterLight, .85); ctx.fill();
  }
  ctx.restore();
}

// ---------- fallen leaves drift onto the compost heap (32–40 s) ----------
function drawLeaves(t) {
  for (const lf of LEAVES) {
    const p = seg(t, lf.t0, lf.t0 + lf.dur);
    if (p <= 0) continue;
    const x = lerp(lf.x0, lf.x1, p) + Math.sin(p * 9 + lf.ph) * 26 * (1 - p);
    const y = lerp(lf.y0, lf.y1, p * p * .6 + p * .4);
    ctx.save(); ctx.translate(x, y); ctx.rotate(lf.rot * p + Math.sin(p * 6 + lf.ph) * .3);
    ctx.globalAlpha = p < .9 ? 1 : 1 - (p - .9) / .1 * .35;
    drawS(ctx, mk(qcurve(-14 * lf.sc, 0, 14 * lf.sc, 0, 0, 5), 12 * lf.sc, lf.col, { prof: 'leaf', nb: 0, a: .9 }));
    ctx.restore();
  }
}

// ---------- annotations: 6 hand notes, ink on the pale paper ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba(PAPER, .95); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || INK, (o.a ?? .9)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
  ctx.restore();
}
function leader(x0, y0, x1, y1, p, bend = 20, a = .75) {
  if (p <= 0) return;
  const pts = qcurve(x0, y0, x1, y1, bend, 16), m = Math.max(1, Math.round(16 * clamp(p)));
  ctx.beginPath(); for (let i = 0; i <= m; i++) i ? ctx.lineTo(pts[i][0], pts[i][1]) : ctx.moveTo(pts[i][0], pts[i][1]);
  ctx.strokeStyle = rgba(INK, a); ctx.lineWidth = 1.6; ctx.lineCap = 'round'; ctx.stroke();
  if (p >= 1) { ctx.beginPath(); ctx.arc(x1, y1, 3, 0, 7); ctx.fillStyle = rgba(INK, a); ctx.fill(); }
}
function note(t, t0, t1, ax, ay, lx_, ly_, txt, o = {}) {
  const f = 1 - ss(seg(t, t1 - .5, t1)); if (t < t0 || f <= 0) return;
  ctx.globalAlpha = f;
  leader(lx_ + (o.lead ?? 0), ly_ + 18, ax, ay, seg(t, t0, t0 + .6), o.bend ?? 18);
  hand(txt, lx_, ly_, seg(t, t0 + .3, t0 + 1.3), o);
  ctx.globalAlpha = 1;
}
function drawNotes(t) {
  { const [x, y] = w2s(t, 660, 1090); note(t, 5.5, 9.0, x, y, x - 420, y - 120, 'a pot, dropped', { size: 34 }); }
  { const [x, y] = w2s(t, 500, 1050); note(t, 12.0, 16.0, x, y, x - 380, y - 260, 'a crack — not a verdict', { size: 32 }); }
  { const [x, y] = w2s(t, 470, 1080); note(t, 18.0, 23.0, x, y, x - 400, y + 60, 'gold in the seam', { size: 34 }); }
  { const [x, y] = w2s(t, 540, 950); note(t, 25.0, 30.0, x, y, x + 220, y - 220, 'it holds water again', { size: 32 }); }
  { const [x, y] = w2s(t, 880, 1480); note(t, 33.0, 38.0, x, y, x - 260, y + 80, 'nothing wasted', { size: 34 }); }
  { const [x, y] = w2s(t, 540, 660); note(t, 42.0, 48.0, x, y, x + 180, y - 60, 'what broke feeds what grows', { size: 30 }); }
  // measured gauge: SEAMS MENDED 0 → 7, counting as the gold seams paint in.
  // Number in mono (not serif) — the serif "1" read like "I" in earlier films.
  const ga = ss(seg(t, 16, 17.5)) * (1 - ss(seg(t, 23.5, 24.5)));
  if (ga > 0) {
    const n = Math.min(7, Math.floor(seg(t, 17.5, 22.9) * 7 + .001));
    ctx.save(); ctx.globalAlpha = ga; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = '400 20px "IBM Plex Mono"'; ctx.fillStyle = rgba(INK, .75);
    ctx.fillText('S E A M S   M E N D E D', 60, 130);
    ctx.font = '400 40px "IBM Plex Mono"'; ctx.fillStyle = INK;
    ctx.fillText(n + ' / 7', 60, 175);
    ctx.strokeStyle = rgba(PAL.gold, .9); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(60, 210); ctx.lineTo(300, 210); ctx.stroke();
    ctx.fillStyle = PAL.gold; ctx.beginPath(); ctx.arc(60 + 240 * (n / 7), 210, 7, 0, 7); ctx.fill();
    ctx.font = '400 18px "IBM Plex Mono"'; ctx.fillStyle = rgba(INK, .6);
    ctx.fillText('0  BROKEN', 60, 240); ctx.fillText('7  WHOLE', 215, 240);
    ctx.restore();
  }
  // dimension line: the pot, ≈ 30 cm tall, drawn beside it as the water pours.
  const da = ss(seg(t, 24, 25)) * (1 - ss(seg(t, 28.5, 29.5)));
  if (da > 0) {
    const [x, y0] = w2s(t, 760, 950), [, y1] = w2s(t, 760, 1250);
    ctx.save(); ctx.globalAlpha = da; ctx.strokeStyle = rgba(INK, .7); ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1);
    ctx.moveTo(x - 10, y0); ctx.lineTo(x + 10, y0); ctx.moveTo(x - 10, y1); ctx.lineTo(x + 10, y1); ctx.stroke();
    hand('≈ 30 cm', x + 20, (y0 + y1) / 2, seg(t, 24.5, 25.5), { size: 36, w: 600 });
    ctx.restore();
  }
}

// ---------- per-word subtitles (v1, unchanged: ink on a paper halo) ----------
function wrapWords(words, maxW) {
  const lines = []; let cur = [];
  let w = 0;
  for (const wd of words) {
    const ww = ctx.measureText(wd[0] + ' ').width;
    if (cur.length && w + ww > maxW) { lines.push(cur); cur = []; w = 0; }
    cur.push(wd); w += ww;
  }
  if (cur.length) lines.push(cur);
  return lines;
}
function drawSubs(t) {
  let active = null;
  for (const [id, s, d, en] of VO) if (t >= s - .15 && t <= s + d + .45) { active = [id, s, d, en]; break; }
  if (!active) return;
  const [id, s, d] = active, words = WORDS[id];
  ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.font = 'italic 500 46px "Cormorant Garamond"';
  const lines = wrapWords(words, 920);
  const lh = 58, y0 = 1680;
  ctx.shadowColor = rgba(PAPER, 1); ctx.shadowBlur = 18;
  lines.forEach((line, li) => {
    const total = line.reduce((a, wd) => a + ctx.measureText(wd[0] + ' ').width, 0);
    let x = 540 - total / 2;
    for (const wd of line) {
      const spoken = t >= wd[2], current = t >= wd[1] && t < wd[2];
      ctx.fillStyle = current ? INK : spoken ? rgba(INK, .85) : rgba(INK, .45);
      ctx.fillText(wd[0], x, y0 + li * lh); ctx.fillText(wd[0], x, y0 + li * lh);
      x += ctx.measureText(wd[0] + ' ').width;
    }
  });
  ctx.restore();
}
window.TEXTS = t => {
  for (const [id, s, d, en] of VO) if (t >= s - .15 && t <= s + d + .45) return [{ id: 'sub-' + id, text: en, x0: 60, y0: 1620, x1: 1020, y1: 1800 }];
  return [];
};

// ---------- the frame ----------
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawRoom(t, cx);
  drawObj('wallBand', t, cx, cy);
  drawObj('windowSky', t, cx, cy);
  drawObj('windowStars', t, cx, cy);
  drawObj('windowFrame', t, cx, cy);
  drawObj('benchGrain', t, cx, cy);
  drawObj('dish', t, cx, cy);
  drawObj('brush', t, cx, cy);
  drawObj('can', t, cx, cy);
  // compost heap (paints in as the leaves fall, 34–38 s) + leaves
  const compP = seg(t, 34, 38);
  if (compP > 0) {
    const [hx, hy] = w2s(t, 880, 1500);
    ctx.save(); ctx.translate(hx, hy);
    if (compP < 1) drawList(ctx, HERO.compost, compP); else ctx.drawImage(HERO.compostSpr.cv, HERO.compostSpr.x0, HERO.compostSpr.y0);
    ctx.restore();
  }
  drawLeaves(t);
  drawPot(t);
  drawShard(t);
  drawPour(t);
  drawNotes(t);
}
