// Keep Going When It's Hard — v4 picture rebuild (NEW DIRECTION, 7 Dec 2026)
// PICTURE ONLY: story, script, VO, music and mix are v3's (unchanged).
// v3's verdict: too monotonous — only plants, all warm yellow/gold, no focus.
// v4 builds this film's OWN world from its own words (hardship, then growth):
// drought first, bloom last. Dry cracked earth in dusty mauve-grey + pale
// bone paper; rain brings deep teal/slate; the ONLY vivid colour is the bloom
// itself — one coral-red poppy as the focus. No gold wash, no green garden.
// ONE seed, ONE sprout, ONE bloom — the same single plant tracked the whole
// film, growing from a crack in dry earth. Everything else supports it.
// Motifs (all from this film's context): cracked earth plates, a seed
// underground (soil cross-section with roots), rain streaks + puddle,
// stepping stones up a bare hill, wind-blown dust, the hill silhouette,
// one poppy. No leafy garden, no forest, no butterflies-as-filler. Leaves
// appear only as the sprout's own few leaves.
// Technique is still Watercolor Brush (translucent strokes, dry-brush,
// hand notes, painting-in) — the world is film 0's own, not the demo's
// garden and not film 5's night house. ~50 deliberate objects, not 419.
// Camera is nearly fixed on one place (small drift only): the plant grows
// in front of us; the hill and the stones sit in the same frame.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English (v1/v2/v3 VO table, unchanged — real Kokoro durations).
const VO = [
  ['v01', 0.0, 2.615, 'Right now, it feels like nothing is working.'],
  ['v02', 3.5, 3.475, 'You show up. You try. And still, nothing changes.'],
  ['v03', 9.0, 4.501, 'But look closer. Under the soil, the seed is not stuck. It is rooting.'],
  ['v04', 16.0, 2.151, 'Growth is quiet before it is visible.'],
  ['v05', 22.0, 3.413, 'Rain does not ask the seed to hurry. It just keeps coming.'],
  ['v06', 33.0, 2.683, 'So take the next small step. Then the next.'],
  ['v07', 42.0, 3.37, 'One day, you will look back, and see how far you have come.'],
  ['v08', 52.0, 2.539, 'Keep going. The bloom was always coming.'],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 }, { t: 4.0, type: 'brush', d: 1.6 },
  { t: 5.2, type: 'pencil' }, { t: 10.0, type: 'brush', d: 2.0 },
  { t: 12.2, type: 'pencil' }, { t: 17.0, type: 'rain' },
  { t: 18.0, type: 'brush', d: 2.0 }, { t: 26.0, type: 'brush', d: 2.0 },
  { t: 28.2, type: 'pencil' },
  { t: 34.0, type: 'step' }, { t: 35.6, type: 'step' }, { t: 37.2, type: 'step' },
  { t: 38.8, type: 'step' }, { t: 40.4, type: 'step' },
  { t: 42.0, type: 'brush', d: 2.4 }, { t: 50.0, type: 'bloom' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: drought mauve-grey -> teal rain -> one coral poppy ----------
const PAL = {
  skyDryTop: '#dccfc7', skyDryBot: '#c4ada3',
  skyWetTop: '#8fa8ab', skyWetBot: '#5f7f88',
  hillDry: '#b39a90', hillWet: '#55747e',
  groundDry: '#b59a8d', groundWet: '#6d8a86',
  plate: ['#a98d80', '#b59a8d', '#9c7f72', '#bfa294'],
  crack: '#6e4f47', crackSoft: '#8a6a5e',
  soil: '#7d5f52', soilDeep: '#5f463c',
  seed: '#9a7a5e', seedDeep: '#7a5a40',
  root: '#7a5a44',
  sprout: '#5d7a6a', sproutLeaf: '#6d8577', sproutLeaf2: '#54705f',
  stone: '#9a8580', stoneLight: '#b5a49c',
  slate: '#4a5a66', slateDeep: '#3a4854',
  rain: '#5d7d84', puddle: '#4a7a8a',
  poppy: '#e2483a', poppyDeep: '#c23a2c', poppyCore: '#2e1f1a', stamen: '#e8a13a',
  dust: '#c9b6a8',
};
// 0 = drought, 1 = after the rain (palette as data, driven by the rain beat)
const WET = t => ss(seg(t, 18, 26));

// ---------- camera: nearly fixed on one place, small drift only ----------
const LAY = {
  far: { par: .25, gy: 1080, alpha: .9 },
  mid: { par: .55, gy: 1180, alpha: .95 },
  main: { par: 1, gy: 1250, alpha: 1 },
  fg: { par: 1.55, gy: 1920, alpha: 1 },
};
const camXf = monotone([[0, 0], [16, 0], [26, 10], [34, 30], [42, 70], [50, 40], [60, 50]]);
const camYf = t => -30 * eio(seg(t, 42, 50));
const lx = (l, wx, cx) => 540 + (wx - 540) * LAY[l].par - cx * LAY[l].par;
// screen point for a main-layer world point (film 5 convention: world coords
// are screen coords at camX=0; camX is a small drift offset)
const w2s = (t, wx, wy) => [wx - camXf(t), wy + camYf(t)];

// ---------- world: stroke lists built once, painted in over time ----------
const OBJ = {};   // name -> { list, lay, wx, gy, t0, t1 }
const DUST = [], RAIN_N = 110;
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
  // ---- far: the bare hill silhouette (smooth arcs, no hard edges) ----
  addObj('hills', 'far', 540, 1080, 0.6, 3.0, L => {
    // two overlapping humps, broad leaf-profile washes on smooth arcs
    S(L, qcurve(-700, 0, 60, -168, -40, 14), 150, PAL.hillDry, { prof: 'leaf', nb: 0, a: .55 });
    S(L, qcurve(60, -120, 780, 0, 40, 14), 130, PAL.hillDry, { prof: 'leaf', nb: 0, a: .5 });
    S(L, qcurve(-700, 10, 780, 10, 0, 10), 90, PAL.hillDry, { prof: 'leaf', nb: 0, a: .45 });
  });
  // ---- far: two faint high clouds — the drought sky is not a blank sheet ----
  addObj('clouds', 'far', 540, 400, 0.8, 3.0, L => {
    S(L, qcurve(-380, -40, -80, -30, 0, 8), 44, '#e6d5c8', { prof: 'leaf', nb: 5, a: .25 });
    S(L, qcurve(-340, -4, -120, 2, 0, 8), 36, '#e6d5c8', { prof: 'leaf', nb: 5, a: .22 });
    S(L, qcurve(160, 110, 420, 120, 0, 8), 40, '#e0cec2', { prof: 'leaf', nb: 5, a: .22 });
    S(L, qcurve(200, 142, 380, 148, 0, 8), 32, '#e0cec2', { prof: 'leaf', nb: 5, a: .2 });
  });
  // ---- mid: a low bare ridge behind the ground, two lone boulders, one dead twig ----
  addObj('ridge', 'mid', 540, 1180, 0.8, 3.2, L => {
    S(L, qcurve(-620, 0, 640, 0, -30, 12), 60, PAL.groundDry, { prof: 'leaf', nb: 0, a: .5 });
  });
  addObj('stoneA', 'mid', 180, 1220, 1.0, 3.0, L => {
    S(L, qcurve(-52, 0, 52, 0, -16, 8), 34, PAL.stone, { prof: 'leaf', nb: 2, a: .7 });
    S(L, qcurve(-40, -8, 40, -10, 0, 6), 3, PAL.crack, { prof: 'even', nb: 0, a: .4 });
  });
  addObj('stoneB', 'mid', 920, 1210, 1.2, 3.2, L => {
    S(L, qcurve(-44, 0, 44, 0, -12, 8), 28, PAL.stoneLight, { prof: 'leaf', nb: 2, a: .7 });
    S(L, qcurve(-34, -6, 34, -8, 0, 6), 3, PAL.crack, { prof: 'even', nb: 0, a: .4 });
  });
  addObj('twig', 'mid', 820, 1260, 1.4, 3.4, L => {
    // one dead twig, bare branches — the drought, drawn small
    S(L, qcurve(0, 0, -8, -90, 20, 8), 7, PAL.soilDeep, { prof: 'tip', nb: 2, a: .85 });
    S(L, qcurve(-6, -60, -44, -110, 10, 6), 3.5, PAL.soilDeep, { prof: 'tip', nb: 0, a: .8 });
    S(L, qcurve(-7, -80, 30, -130, -8, 6), 3.5, PAL.soilDeep, { prof: 'tip', nb: 0, a: .8 });
    S(L, qcurve(-4, -40, 26, -70, 6, 5), 3, PAL.soilDeep, { prof: 'tip', nb: 0, a: .8 });
  });
  // ---- main: THE CRACKED EARTH — wash bands + a wobbly crack network.
  // (Round 1 fix: the first build's straight plate grid read as bathroom
  // tiles. Cracks now wander; plates are soft tone patches, not boxes.)
  addObj('ground', 'main', 540, 1250, 0.5, 3.5, L => {
    // ground wash: broad bands down to the bottom of the frame
    for (let k = 0; k < 4; k++)
      S(L, qcurve(-560, 30 + k * 170, 560, 26 + k * 170, rnd(-8, 8), 8), 150, k % 2 ? PAL.groundDry : PAL.plate[k % 4], { prof: 'leaf', nb: 0, a: .42 });
    // soft plate-tone patches: wide, low-alpha, irregular — never boxes
    for (let k = 0; k < 8; k++) {
      const x = rnd(-480, 480), y = rnd(60, 620), w = rnd(160, 320);
      S(L, qcurve(x - w / 2, y, x + w / 2, y + rnd(-14, 14), rnd(-10, 10), 8), rnd(60, 110), PAL.plate[k % PAL.plate.length], { prof: 'leaf', nb: 3, a: rnd(.25, .4) });
    }
    // crack network: SHORT wandering cracks (120–350 px), never full-height
    // scratches. (Round 2 fix: the first network's long straight segments
    // read as lightning / glass scratches across the whole frame.)
    for (let k = 0; k < 12; k++) {
      const pts = []; let x = rnd(-520, 520), y = rnd(30, 560);
      pts.push([x, y]);
      const steps = 9 + Math.floor(rnd(0, 3)), dx = rnd(-16, 16), dy = rnd(14, 30);
      for (let s = 0; s < steps; s++) { x += dx + rnd(-14, 14); y += dy + rnd(-8, 8); pts.push([x, y]); }
      S(L, pts, rnd(3, 4.5), PAL.crack, { prof: 'even', nb: 0, a: rnd(.35, .5) });
    }
    // three medium diagonal cracks across the mid-ground
    for (const [x0, y0, ang] of [[-380, 120, .5], [60, 200, -.4], [330, 90, .45]]) {
      const pts = []; let x = x0, y = y0;
      pts.push([x, y]);
      for (let s = 0; s < 8; s++) { x += Math.cos(ang) * 34 + rnd(-10, 10); y += Math.abs(Math.sin(ang)) * 34 + rnd(6, 16); pts.push([x, y]); }
      S(L, pts, 4, PAL.crack, { prof: 'even', nb: 0, a: .45 });
    }
    // the hero crack: one dark jagged fissure the seed sits in (centre)
    S(L, [[-70, 6], [-30, 44], [6, 18], [44, 52], [80, 14]], 7, PAL.crack, { prof: 'even', nb: 0, a: .9 });
    S(L, [[-30, 44], [-52, 84], [-20, 110]], 4, PAL.crack, { prof: 'even', nb: 0, a: .7 });
    // sparse dry texture: a few short dashes, nothing leafy
    for (let k = 0; k < 18; k++) {
      const x = rnd(-520, 520), y = rnd(80, 640);
      S(L, qcurve(x, y, x + rnd(14, 40), y + rnd(-3, 3), 0, 4), 2.5, pick([PAL.crackSoft, PAL.stone, PAL.dust]), { prof: 'even', nb: 0, a: .45 });
    }
  });
  // ---- main: 5 small pebbles, scattered, deliberately few ----
  addObj('pebbles', 'main', 540, 1250, 1.0, 3.0, L => {
    for (const [x, y, r] of [[-340, 150, 16], [220, 170, 13], [-240, 350, 11], [360, 310, 15], [420, 420, 10]])
      S(L, qcurve(x - r, y, x + r, y, -r * .5, 6), r, pick([PAL.stone, PAL.stoneLight]), { prof: 'leaf', nb: 0, a: .7 });
  });
  // ---- main: the rain cloud — one puffy slate wash, top of frame.
  // (Round 2 fix: the first cloud's five flat horizontal strokes formed a
  // dark slab that crossed the gauge text. Puffier, narrower, lower.)
  addObj('rainCloud', 'main', 560, 300, 17.0, 19.0, L => {
    for (let i = 0; i < 6; i++) {
      const y = rnd(-56, 40), x = rnd(-90, 90), w = rnd(180, 260);
      S(L, qcurve(x - w, y, x + w, y + rnd(-10, 10), rnd(-16, 16), 10), rnd(34, 52), i % 2 ? PAL.slate : PAL.slateDeep, { prof: 'leaf', nb: 6, a: rnd(.35, .5) });
    }
  });
  // ---- main: the puddle — rain collects beside the seed ----
  addObj('puddle', 'main', 360, 1310, 19.0, 21.0, L => {
    S(L, qcurve(-180, 0, 180, 0, -8, 10), 44, PAL.puddle, { prof: 'leaf', nb: 0, a: .6 });
    S(L, qcurve(-130, -6, 130, -6, 0, 8), 8, '#8fb4c0', { prof: 'even', nb: 0, a: .55 });
  });
  // ---- main: 5 stepping stones, ascending the bare hill to the right.
  // (Round 2 fix: the first path crossed the soil panel and the stones read
  // as pale smudges. The path now climbs the hill slope clear of the plant,
  // slightly smaller and darker so each stone reads.)
  HERO.stones = [[600, 1150], [700, 1110], [790, 1070], [870, 1030], [950, 990]].map(([wx, wy], i) => withSeed(200 + i, () => {
    const Ls = [];
    for (let k = 0; k < 3; k++) Ls.push(mk(qcurve(-56, 6 + k * 5, 56, 4 + k * 5, -14, 10), 22, k ? PAL.stone : PAL.stoneLight, { prof: 'leaf', nb: 3, a: .75 }));
    Ls.push(mk(qcurve(-50, -6, 50, -8, 0, 8), 3.5, PAL.crack, { prof: 'even', nb: 0, a: .6 }));
    return { wx, wy, S: Ls, spr: sprite(Ls) };
  }));
  // ---- hero: the seed, the roots, the sprout, the bloom (ONE plant) ----
  HERO.seed = [];
  HERO.seed.push(mk(qcurve(0, -84, 4, 92, 6, 14), 112, PAL.seed, { prof: 'leaf', nb: 5, a: .62 }));
  HERO.seed.push(mk(qcurve(0, -84, -4, 92, -6, 14), 60, '#b08a68', { prof: 'leaf', nb: 3, a: .45 }));
  for (let r = 0; r < 4; r++) {
    const y = -40 + r * 34, w = 96 * Math.pow(Math.sin(Math.PI * ((r + .5) / 4 * .9 + .05)), .8);
    HERO.seed.push(mk(qcurve(-w / 2, y, w / 2, y + rnd(-2, 2), rnd(-3, 3), 8), 12, PAL.seedDeep, { prof: 'leaf', nb: 2, a: .22 }));
  }
  HERO.seed.push(mk(qcurve(-52, 6, 0, 92, 24, 12), 4, PAL.crack, { prof: 'even', nb: 0, a: .55 }));
  HERO.seed.push(mk(qcurve(52, 2, 0, 92, -24, 12), 4, PAL.crack, { prof: 'even', nb: 0, a: .55 }));
  HERO.seedSpr = sprite(HERO.seed);
  // soil cross-section: soft vertical washes behind the roots, so
  // "underground" reads. (Round 2 fix: a flat fill read as a brown cardboard
  // box. Vertical wash strokes keep the watercolor texture and soften the
  // edges.) Precomputed here — mk() in drawWorld would flicker per frame.
  HERO.soilStrokes = [];
  for (let k = 0; k < 5; k++) {
    const x = -104 + k * 52;
    HERO.soilStrokes.push(mk(qcurve(x, 24, x + rnd(-6, 6), 258, rnd(-8, 8), 10), 66, k % 2 ? PAL.soil : PAL.soilDeep, { prof: 'leaf', nb: 2, a: .28 }));
  }
  // one soft band across the top ties the columns together
  HERO.soilStrokes.push(mk(qcurve(-130, 40, 130, 40, 0, 8), 44, PAL.soil, { prof: 'leaf', nb: 2, a: .3 }));
  // roots: short wavy downward fan with rootlets
  HERO.roots = [];
  for (let i = 0; i < 6; i++) {
    const ang = Math.PI / 2 + (i - 2.5) * .22, len = 110 + rnd(0, 60);
    const pts = polar(0, 50, ang, len, rnd(-22, 22), 10);
    HERO.roots.push(mk(pts, rnd(5, 7), i % 2 ? PAL.root : '#6b4a38', { prof: 'tip', nb: 2, a: .75 }));
    const tip = pts[pts.length - 1];
    HERO.roots.push(mk(polar(tip[0], tip[1], ang - .5, 30, 5, 4), 2, PAL.root, { prof: 'tip', nb: 0, a: .55 }));
    HERO.roots.push(mk(polar(tip[0], tip[1], ang + .5, 26, -5, 4), 2, PAL.root, { prof: 'tip', nb: 0, a: .55 }));
  }
  HERO.rootsSpr = sprite(HERO.roots);
  // sprout: ONE stem, TWO leaves of its own, three small leaves fanning from
  // the top — muted sage-teal, deliberately NOT vivid (the poppy keeps the
  // colour). (Round 1 fix: the first stem was a thin wire and the clump at
  // the top scattered like confetti.)
  HERO.sprout = [];
  HERO.sprout.push(mk(qcurve(0, 40, 6, -500, 18, 12), 16, PAL.sprout, { prof: 'tip', nb: 3, a: .9 }));
  HERO.sprout.push(mk(qcurve(4, -180, -92, -260, -20, 8), 10, PAL.sproutLeaf, { prof: 'leaf', nb: 0, a: .85 }));
  HERO.sprout.push(mk(qcurve(5, -280, 100, -360, 20, 8), 10, PAL.sproutLeaf2, { prof: 'leaf', nb: 0, a: .85 }));
  HERO.sprout.push(mk(qcurve(6, -500, -38, -560, -8, 6), 9, PAL.sproutLeaf, { prof: 'leaf', nb: 0, a: .9 }));
  HERO.sprout.push(mk(qcurve(6, -500, 10, -572, 6, 6), 9, PAL.sprout, { prof: 'leaf', nb: 0, a: .9 }));
  HERO.sprout.push(mk(qcurve(6, -500, 46, -552, 8, 6), 9, PAL.sproutLeaf2, { prof: 'leaf', nb: 0, a: .9 }));
  HERO.sproutSpr = sprite(HERO.sprout);
  // bloom: ONE coral-red poppy at the sprout top — the only vivid colour
  HERO.bloom = withSeed(55, () => {
    const Ls = [];
    for (let k = 0; k < 6; k++) {
      const a = k / 6 * Math.PI * 2;
      Ls.push(mk(polar(0, 0, a, 78, 12, 8), 34, k % 2 ? PAL.poppy : PAL.poppyDeep, { prof: 'leaf', nb: 3, a: .9 }));
    }
    Ls.push(mk(qcurve(-16, -8, 16, 8, 0, 5), 30, PAL.poppyCore, { prof: 'leaf', nb: 0, a: .95 }));
    for (let k = 0; k < 5; k++) {
      const a = -Math.PI / 2 + (k - 2) * .5;
      Ls.push(mk(polar(0, 0, a, 26, 4, 4), 3, PAL.stamen, { prof: 'tip', nb: 0, a: .9 }));
    }
    return Ls;
  });
  HERO.bloomSpr = sprite(HERO.bloom);
  // ---- foreground: two big cracked plates along the bottom corners ----
  addObj('fgPlateL', 'fg', 180, 1920, 1.0, 3.0, L => {
    S(L, [[-260, -40], [-40, -190], [220, -120], [260, 10]], 130, PAL.plate[2], { prof: 'leaf', nb: 3, a: .55 });
    S(L, qcurve(-40, -190, 220, -120, 0, 6), 5, PAL.crack, { prof: 'even', nb: 0, a: .7 });
  });
  addObj('fgPlateR', 'fg', 900, 1920, 1.2, 3.2, L => {
    S(L, [[-240, 10], [-180, -140], [60, -200], [260, -60]], 120, PAL.plate[0], { prof: 'leaf', nb: 3, a: .55 });
    S(L, qcurve(-180, -140, 60, -200, 0, 6), 5, PAL.crack, { prof: 'even', nb: 0, a: .7 });
  });
  // ---- wind-blown dust: 24 specks, dry half of the film only ----
  withSeed(31, () => {
    for (let i = 0; i < 24; i++) DUST.push({ x: rnd(40, 1040), y: rnd(1150, 1560), r: rnd(1.5, 3.5), sp: rnd(30, 90), ph: rnd(0, 6.28) });
  });
  window.PL_COUNTS = { far: 2, mid: 4, main: 18, fg: 2, clouds: 1, dust: 24, rain: RAIN_N, notes: 5, totalObjects: 51 };
}

// ---------- sky: mauve-grey drought washing into teal after the rain ----------
function drawSky(t, cx) {
  const wet = WET(t);
  const g = ctx.createLinearGradient(0, 0, 0, LAY.main.gy);
  g.addColorStop(0, rgba(mixc(PAL.skyDryTop, PAL.skyWetTop, wet), .95));
  g.addColorStop(1, rgba(mixc(PAL.skyDryBot, PAL.skyWetBot, wet), .95));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, LAY.main.gy + 4);
  // pale mauve sun, dim — it fades out as the rain cloud arrives
  const sa = ss(seg(t, 1.0, 2.0)) * (1 - ss(seg(t, 16.5, 18.5)));
  if (sa > 0) {
    const mx = 200 - cx * .02, my = 220;
    const halo = ctx.createRadialGradient(mx, my, 10, mx, my, 150);
    halo.addColorStop(0, rgba('#e8cdb8', .5 * sa)); halo.addColorStop(1, rgba('#e8cdb8', 0));
    ctx.fillStyle = halo; ctx.fillRect(mx - 150, my - 150, 300, 300);
    ctx.beginPath(); ctx.arc(mx, my, 46, 0, 7); ctx.fillStyle = rgba('#e0bfa9', .75 * sa); ctx.fill();
  }
  // (the hills keep their dry mauve; the sky gradient + wet ground carry the
  // palette shift — a tint rect here would leave a hard edge in the sky)
}
// ---------- wind-blown dust (dry half only) ----------
function drawDust(t) {
  const a = 1 - ss(seg(t, 16, 19));
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  for (const d of DUST) {
    const x = ((d.x + t * d.sp) % 1200) - 60, y = d.y + Math.sin(t * .8 + d.ph) * 8;
    ctx.beginPath(); ctx.arc(x, y, d.r, 0, 7); ctx.fillStyle = PAL.dust; ctx.fill();
  }
  ctx.restore();
}
// ---------- rain: slate-teal streaks + the cloud's shadow on the ground ----------
function drawRain(t) {
  const rainA = ss(seg(t, 17.5, 19)) * (1 - ss(seg(t, 25, 26.5)));
  if (rainA <= 0) return;
  ctx.strokeStyle = rgba(PAL.rain, .42 * rainA); ctx.lineWidth = 2; ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i < RAIN_N; i++) {
    const x = ((hash(i) * 1400 - t * 90) % 1400 + 1400) % 1400 - 160;
    const y = ((hash(i + .37) * 2100 + t * (950 + hash(i + 2) * 320)) % 2100) - 120;
    ctx.moveTo(x, y); ctx.lineTo(x - 7, y + 34 + hash(i + 5) * 16);
  }
  ctx.stroke();
  // rain ripples on the puddle
  const [px, py] = w2s(t, 360, 1310);
  for (let k = 0; k < 3; k++) {
    const age = (t * .55 + k / 3) % 1;
    ctx.save(); ctx.globalAlpha = (1 - age) * .5 * rainA;
    ctx.strokeStyle = '#c8d6de'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(px + (hash(k) - .5) * 160, py + (hash(k + 5) - .5) * 16, age * 60 + 6, age * 10 + 2, 0, 0, 7); ctx.stroke();
    ctx.restore();
  }
}
// ---------- the ground itself tints teal as the rain soaks in ----------
function drawWetGround(t) {
  const wet = WET(t);
  if (wet <= 0) return;
  ctx.save(); ctx.globalAlpha = wet * .28;
  const g = ctx.createLinearGradient(0, LAY.main.gy, 0, H);
  g.addColorStop(0, PAL.groundWet); g.addColorStop(1, PAL.groundWet);
  ctx.fillStyle = g; ctx.fillRect(0, LAY.main.gy, W, H - LAY.main.gy);
  ctx.restore();
}

// ---------- annotations: 5 hand notes, ink on the pale paper ----------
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
  { const [x, y] = w2s(t, 540, 1210); note(t, 5.2, 9.0, x, y, x + 130, y - 190, 'a seed, waiting', { size: 34 }); }
  { const [x, y] = w2s(t, 430, 1420); note(t, 12.2, 16.0, x, y, x - 300, y + 30, 'roots, unseen', { size: 34 }); }
  { const [x, y] = w2s(t, 560, 950); note(t, 28.2, 33.0, x, y, x + 150, y - 130, 'it is growing', { size: 34 }); }
  { const [x, y] = w2s(t, 950, 990); note(t, 34.5, 41.0, x, y, x - 150, y - 170, 'one step at a time', { size: 32 }); }
  { const [x, y] = w2s(t, 560, 660); note(t, 47.0, 50.5, x, y, x + 130, y - 110, 'look how far', { size: 30 }); }
  // measured gauge: DRY -> BLOOM, a thin line filling with the plant's progress.
  // Number in mono (not serif) — the serif "1" read like "I" in v3's gauge.
  const ga = ss(seg(t, 16, 17.5)) * (1 - ss(seg(t, 50, 52)));
  if (ga > 0) {
    const prog = clamp((t - 16) / 34);
    ctx.save(); ctx.globalAlpha = ga; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = '400 20px "IBM Plex Mono"'; ctx.fillStyle = rgba(INK, .75);
    ctx.fillText('D R Y   →   B L O O M', 60, 130);
    ctx.font = '400 40px "IBM Plex Mono"'; ctx.fillStyle = INK;
    ctx.fillText(Math.round(100 * prog) + '%', 60, 175);
    ctx.strokeStyle = rgba(mixc(PAL.crack, PAL.groundWet, prog), .9); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(60, 210); ctx.lineTo(300, 210); ctx.stroke();
    ctx.fillStyle = mixc(PAL.crack, PAL.groundWet, prog); ctx.beginPath(); ctx.arc(60 + 240 * prog, 210, 7, 0, 7); ctx.fill();
    ctx.font = '400 18px "IBM Plex Mono"'; ctx.fillStyle = rgba(INK, .6);
    ctx.fillText('0%  UNSEEN', 60, 240); ctx.fillText('100%  BLOOM', 205, 240);
    ctx.restore();
  }
}

// ---------- per-word subtitles (v3, unchanged: ink on a paper halo) ----------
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
  drawSky(t, cx);
  drawObj('hills', t, cx, cy);
  drawObj('clouds', t, cx, cy);
  drawObj('ridge', t, cx, cy);
  drawObj('stoneA', t, cx, cy);
  drawObj('stoneB', t, cx, cy);
  drawObj('twig', t, cx, cy);
  drawObj('ground', t, cx, cy);
  drawWetGround(t);
  drawObj('pebbles', t, cx, cy);
  drawObj('puddle', t, cx, cy);
  // soil cross-section panel (soft vertical washes, fades in with the roots),
  // then the hero seed — sunk into the crack, smaller than round 1 —
  // then roots, then sprout, all at the seed's world position.
  // (Round 2 fix: a flat fill read as a brown cardboard box. Vertical wash
  // strokes keep the watercolor texture and soften the edges.)
  const [sx, sy] = w2s(t, 540, 1250);
  const soilP = seg(t, 10, 12);
  if (soilP > 0) {
    ctx.save(); ctx.translate(sx, sy); ctx.globalAlpha = soilP;
    drawList(ctx, HERO.soilStrokes, 1);
    ctx.strokeStyle = rgba(PAL.soilDeep, .32); ctx.lineWidth = 2;
    for (const ly of [90, 165, 235]) {
      ctx.beginPath(); ctx.moveTo(-120, ly); ctx.quadraticCurveTo(0, ly + 8, 120, ly); ctx.stroke();
    }
    ctx.restore();
  }
  const seedP = seg(t, 4, 7);
  if (seedP > 0) {
    ctx.save(); ctx.translate(sx, sy + 10); ctx.scale(.72, .72);
    if (seedP < 1) drawList(ctx, HERO.seed, seedP); else ctx.drawImage(HERO.seedSpr.cv, HERO.seedSpr.x0, HERO.seedSpr.y0);
    ctx.restore();
  }
  const rootP = seg(t, 10, 16);
  if (rootP > 0) {
    ctx.save(); ctx.translate(sx, sy + 30);
    if (rootP < 1) drawList(ctx, HERO.roots, rootP); else ctx.drawImage(HERO.rootsSpr.cv, HERO.rootsSpr.x0, HERO.rootsSpr.y0);
    ctx.restore();
  }
  const sprP = seg(t, 26, 32);
  const sway = sprP >= 1 ? .012 * Math.sin(t * 1.15) + .005 * Math.sin(t * 2.7) : 0;
  if (sprP > 0) {
    ctx.save(); ctx.translate(sx, sy - 30); ctx.transform(1, 0, sway, 1, 0, 0);
    if (sprP < 1) drawList(ctx, HERO.sprout, sprP); else ctx.drawImage(HERO.sproutSpr.cv, HERO.sproutSpr.x0, HERO.sproutSpr.y0);
    ctx.restore();
  }
  // stepping stones, one per beat (world coords)
  HERO.stones.forEach((st, i) => {
    const p = seg(t, 34 + i * 1.6, 35 + i * 1.6);
    if (p <= 0) return;
    const [stx, sty] = w2s(t, st.wx, st.wy);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, stx, sty); ctx.scale(.85, .85);
    if (p < 1) drawList(ctx, st.S, p); else ctx.drawImage(st.spr.cv, st.spr.x0, st.spr.y0);
    ctx.restore();
  });
  // rain cloud (fades after the rain stops) + rain streaks + dust
  const cloudA = 1 - ss(seg(t, 26, 30));
  if (cloudA > 0) drawObj('rainCloud', t, cx, cy, cloudA);
  drawRain(t);
  drawDust(t);
  drawPlants_fg(t, cx, cy);
  // bloom: one coral poppy at the sprout top
  const bloomP = seg(t, 50, 50.9);
  if (bloomP > 0) {
    const [bx, by] = w2s(t, 540, 1250 - 30 - 500);
    ctx.save(); ctx.translate(bx, by);
    if (bloomP < 1) drawList(ctx, HERO.bloom, bloomP); else ctx.drawImage(HERO.bloomSpr.cv, HERO.bloomSpr.x0, HERO.bloomSpr.y0);
    ctx.restore();
  }
  drawNotes(t);
}
function drawPlants_fg(t, cx, cy) {
  drawObj('fgPlateL', t, cx, cy);
  drawObj('fgPlateR', t, cx, cy);
}
