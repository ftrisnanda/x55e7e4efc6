// Keep Going When It's Hard — v3 picture rebuild (Watercolor Brush, 1080x1920, 60 s)
// PICTURE ONLY: story, script, VO, music and mix are v2's (unchanged).
// The v2 picture was too sparse (one seed, flat washes, empty paper). v3 is
// rebuilt on the demo's world-building grammar (technique only — seed-journey
// story, NOT rainforest): a wide continuous garden world in 5 zones, 4
// parallax layers all populated, hundreds of objects, wash strips, ground
// texture, clouds, sun, mist, birds, butterflies, rain, hand notes + measured
// labels. Same approach as film 1 v2 (313 objects) and film 2 (374).
// Palette still travels arid ochre -> sage -> deep green (palette as data).
const DUR = 60; window.DUR = DUR;
// id, start, duration, English (v1/v2 VO table, unchanged — real Kokoro durations).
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

// ---------- timeline / layers / zones (demo structure, garden values) ----------
const LAY = {
  far: { par: .25, gy: 950, sc: .38, alpha: .5 },
  mid: { par: .55, gy: 1100, sc: .62, alpha: .78 },
  main: { par: 1, gy: 1250, sc: 1, alpha: 1 },
  fg: { par: 1.55, gy: 1650, sc: 1.75, alpha: .95 },
};
const ZONES = [['dry', -1600, 400], ['seedbed', 400, 1800], ['rain', 1800, 3400], ['grove', 3400, 5600], ['meadow', 5600, 8000]];
const zoneOf = wx => { for (const z of ZONES) if (wx < z[2]) return z[0]; return 'meadow'; };
const zoneJit = (wx, w = 240) => zoneOf(wx + rnd(-w, w));
// camera: dwells on the hero seed (wx 1100) for the dry/root/rain beats,
// then dollies right along the stepping-stone path to the grove and the
// bloom meadow. Hero seed stays near screen centre while it matters.
const camXf = monotone([[0, 900], [4, 1000], [10, 1100], [16, 1100], [22, 1250], [26, 1350], [33, 1500], [42, 2400], [50, 3500], [60, 3800]]);
const camYf = t => -120 * (eio(seg(t, 42, 46)) - eio(seg(t, 50, 54)));
const REV = t => lerp(-300, 1650, eio(seg(t, 0.5, 4)));

// ---------- world ----------
const PL = { far: [], mid: [], main: [], fg: [] };
const HERO = {};
const CLOUDS = [];
// --- custom garden generators (local coords, origin = ground, y up) ---
function flower(sc) {
  const S = [];
  S.push(mk(polar(0, 0, -Math.PI / 2, rnd(36, 70) * sc, 4, 5), 3.5 * sc, '#4e6e3c', { prof: 'tip', nb: 0, a: .8 }));
  for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; S.push(mk(polar(0, -rnd(36, 70) * sc, a, 16 * sc, 3, 4), 9 * sc, pick(['#c8442a', '#e0ae35', '#d97a6b', '#e8b93a']), { prof: 'leaf', nb: 0, a: .9 })); }
  return { S };
}
function seedling(sc) {
  const S = [];
  S.push(mk(qcurve(0, 0, 4, -52 * sc, 6, 6), 5 * sc, '#4e6e3c', { prof: 'tip', nb: 0, a: .85 }));
  S.push(mk(qcurve(2, -26 * sc, -22 * sc, -40 * sc, -6, 4), 4 * sc, '#5f7a4c', { prof: 'leaf', nb: 0, a: .85 }));
  S.push(mk(qcurve(4, -34 * sc, 24 * sc, -48 * sc, 6, 4), 4 * sc, '#6f8f52', { prof: 'leaf', nb: 0, a: .85 }));
  return { S };
}
function stone(sc) {
  const S = [];
  S.push(mk(qcurve(-30 * sc, 4, 30 * sc, 2, -8 * sc, 8), 16 * sc, pick(['#b0a284', '#9a938a', '#c9b183']), { prof: 'leaf', nb: 2, a: .6 }));
  S.push(mk(qcurve(-22 * sc, -4, 22 * sc, -6, 0, 6), 3 * sc, INK2, { prof: 'even', nb: 0, a: .4 }));
  return { S };
}
function add(lay, wx, gen, sc, o = {}) {
  const L = LAY[lay], g = gen(sc * L.sc, ...(o.args || []));
  const pl = Object.assign({ lay, wx, xl: wx * L.par, dy: o.dy ?? rnd(0, lay === 'main' ? 30 : 10), g, st: g.S, span: o.span ?? 380, sway: o.sway ?? 0, ph: rnd(0, 6.28) }, o.extra || {});
  if (!pl.st.length) return pl;
  pl.spr = sprite(pl.st);
  PL[lay].push(pl);
  return pl;
}
function build() {
  // hero anchors: dry sentinel, hero seed, rain wattle, grove gum, meadow tree
  HERO.sentinel = add('main', 100, desertOak, 1.25, { dy: 4, sway: .012 });
  HERO.rainTree = add('main', 2400, wattle, 1.55, { dy: 12, sway: .01 });
  HERO.groveGum = add('main', 4200, gum, 1.12, { dy: 8, sway: .006 });
  HERO.meadowTree = add('main', 6800, rfTree, 1.05, { dy: 2, sway: .006 });
  // the hero seed (v2 sprite: one fat almond wash stroke, textured) — built
  // here, drawn in drawWorld at the seed's world position so it moves with
  // the camera and the notes can anchor to it.
  HERO.seed = [];
  HERO.seed.push(mk(qcurve(0, -84, 4, 92, 6, 14), 112, '#a97c50', { prof: 'leaf', nb: 5, a: .62 }));
  HERO.seed.push(mk(qcurve(0, -84, -4, 92, -6, 14), 60, '#b98a58', { prof: 'leaf', nb: 3, a: .45 }));
  for (let r = 0; r < 4; r++) {
    const y = -40 + r * 34, w = 96 * Math.pow(Math.sin(Math.PI * ((r + .5) / 4 * .9 + .05)), .8);
    HERO.seed.push(mk(qcurve(-w / 2, y, w / 2, y + rnd(-2, 2), rnd(-3, 3), 8), 12, '#8a6a3e', { prof: 'leaf', nb: 2, a: .35 }));
  }
  HERO.seed.push(mk(qcurve(-52, 6, 0, 92, 24, 12), 4, INK2, { prof: 'even', nb: 0, a: .55 }));
  HERO.seed.push(mk(qcurve(52, 2, 0, 92, -24, 12), 4, INK2, { prof: 'even', nb: 0, a: .55 }));
  HERO.seedSpr = sprite(HERO.seed);
  // roots: short wavy downward fan with rootlets (v2)
  HERO.roots = [];
  for (let i = 0; i < 6; i++) {
    const ang = Math.PI / 2 + (i - 2.5) * .22, len = 110 + rnd(0, 60);
    const pts = polar(0, 50, ang, len, rnd(-22, 22), 10);
    HERO.roots.push(mk(pts, rnd(5, 7), i % 2 ? '#8a6a44' : '#7a5a3a', { prof: 'tip', nb: 2, a: .7 }));
    const tip = pts[pts.length - 1];
    HERO.roots.push(mk(polar(tip[0], tip[1], ang - .5, 30, 5, 4), 2, '#8a6a44', { prof: 'tip', nb: 0, a: .55 }));
    HERO.roots.push(mk(polar(tip[0], tip[1], ang + .5, 26, -5, 4), 2, '#8a6a44', { prof: 'tip', nb: 0, a: .55 }));
  }
  HERO.rootsSpr = sprite(HERO.roots);
  // sprout: stem first, then leaves (v2)
  HERO.sprout = [];
  HERO.sprout.push(mk(qcurve(0, 40, 6, -330, 18, 12), 11, '#4e6e3c', { prof: 'tip', nb: 3, a: .9 }));
  HERO.sprout.push(mk(qcurve(4, -120, -70, -190, -20, 8), 7, '#5f7a4c', { prof: 'leaf', nb: 0, a: .85 }));
  HERO.sprout.push(mk(qcurve(5, -190, 80, -260, 20, 8), 7, '#6f8f52', { prof: 'leaf', nb: 0, a: .85 }));
  clump(HERO.sprout, 6, -350, 46, 16, ['#4e6e3c', '#5f8a52', '#6c9658'], { dir: -Math.PI / 2, spread: .7, l0: 14, l1: 30, w0: 7, w1: 13, sx: 1.2, sy: .8 });
  HERO.sproutSpr = sprite(HERO.sprout);
  // bloom: one big flower at the sprout top (v2)
  HERO.bloom = withSeed(55, () => {
    const L = [];
    for (let k = 0; k < 9; k++) {
      const a = k / 9 * Math.PI * 2;
      L.push(mk(polar(0, 0, a, 74, 12, 8), 30, k % 3 === 0 ? '#e0ae35' : (k % 3 === 1 ? '#c8442a' : '#d97a6b'), { prof: 'leaf', nb: 3, a: .85 }));
    }
    L.push(mk(qcurve(-14, -8, 14, 8, 0, 5), 26, '#e8b93a', { prof: 'leaf', nb: 0, a: .95 }));
    return L;
  });
  HERO.bloomSpr = sprite(HERO.bloom);
  // stepping stones along the path (v2 wash ellipses, world positions)
  HERO.stones = [[1500, 20], [1750, 40], [2000, 10], [2250, 35], [2500, 15]].map(([wx, dy], i) => withSeed(100 + i, () => {
    const L = [];
    for (let k = 0; k < 3; k++) L.push(mk(qcurve(-68, 8 + k * 5, 68, 4 + k * 5, -18, 10), 26, k ? '#b59a55' : '#c9a86a', { prof: 'leaf', nb: 3, a: .55 }));
    L.push(mk(qcurve(-62, -6, 62, -8, 0, 8), 3.5, INK2, { prof: 'even', nb: 0, a: .5 }));
    return { wx, dy, S: L, spr: sprite(L) };
  }));
  // rain cloud sprite
  HERO.cloud = withSeed(12, () => { const g = cloud(1.1, '#9aa9ae'); return sprite(g.S); });
  HERO.bird = [
    mk(qcurve(-26, 0, 0, -12, 0, 4), 3, INK, { prof: 'even', nb: 0, a: .8 }),
    mk(qcurve(0, -12, 26, 0, 0, 4), 3, INK, { prof: 'even', nb: 0, a: .8 }),
  ];
  HERO.birdSpr = sprite(HERO.bird);

  const heroX = [100, 1100, 2400, 4200, 6800];
  const nearHero = (wx, d) => heroX.some(h => Math.abs(h - wx) < d);
  // main layer: dry scrub, seedbed, rain woodland, sprout grove, bloom meadow
  for (let wx = -1300; wx < 8000;) {
    const z = zoneJit(wx);
    if (z === 'dry') { if (!nearHero(wx, 110)) add('main', wx, rnd() < .16 ? desertOak : spinifex, rnd(.6, 1.2), { sway: .01 }); wx += rnd(120, 250); }
    else if (z === 'seedbed') { if (!nearHero(wx, 140)) { const r = rnd(); add('main', wx, r < .45 ? saltbush : r < .75 ? wattle : spinifex, rnd(.75, 1.15), { sway: .01 }); } wx += rnd(120, 220); }
    else if (z === 'rain') { if (!nearHero(wx, 140)) add('main', wx, wattle, rnd(.85, 1.2), { sway: .006 }); for (let k = 0; k < 4; k++) add('main', wx + rnd(20, 240), tussock, rnd(.8, 1.2), { sway: .03 }); if (rnd() < .6) add('main', wx + rnd(40, 160), shrub, rnd(.8, 1.1), { sway: .01 }); wx += rnd(130, 190); }
    else if (z === 'grove') { if (!nearHero(wx, 120)) { if (rnd() < .5) add('main', wx, gum, rnd(.85, 1), { dy: rnd(0, 10) }); } for (let k = 0; k < 4; k++) add('main', wx + rnd(20, 200), seedling, rnd(.8, 1.2), { sway: .02 }); wx += rnd(130, 190); }
    else {
      const r = rnd();
      if (Math.abs(wx - 6800) > 110) add('main', wx, r < .6 ? rfTree : r < .8 ? fanPalm : treeFern, rnd(.85, 1.15), { sway: .006, dy: rnd(0, 14) });
      if (rnd() < .55) add('main', wx + rnd(-60, 60), vine, rnd(.9, 1.1), { dy: 0 });
      add('main', wx + rnd(-40, 80), shrub, rnd(.8, 1.3), { sway: .01, dy: rnd(16, 28) });
      add('main', wx + rnd(0, 120), groundFern, rnd(.9, 1.4), { sway: .02, dy: rnd(22, 34) });
      if (rnd() < .5) add('main', wx + rnd(0, 120), flower, rnd(.7, .95), { dy: rnd(18, 30), sway: .01 });
      wx += rnd(70, 110);
    }
  }
  // midground
  for (let wx = -1300; wx < 8000;) {
    const z = zoneJit(wx, 300);
    if (z === 'dry') { add('mid', wx, rnd() < .25 ? desertOak : spinifex, rnd(.5, .9)); wx += rnd(220, 420); }
    else if (z === 'seedbed') { add('mid', wx, rnd() < .7 ? saltbush : wattle, rnd(.6, .9)); wx += rnd(110, 190); }
    else if (z === 'rain') { add('mid', wx, wattle, rnd(.55, .8)); if (rnd() < .6) add('mid', wx + 60, tussock, .8); wx += rnd(130, 210); }
    else if (z === 'grove') { if (rnd() < .6) add('mid', wx, gum, rnd(.5, .6)); add('mid', wx + rnd(0, 80), seedling, rnd(.7, .9)); wx += rnd(110, 170); }
    else { add('mid', wx, rnd() < .8 ? rfTree : fanPalm, rnd(.7, .95), { args: [{ noButt: true }] }); add('mid', wx + rnd(0, 60), shrub, rnd(.8, 1.1)); wx += rnd(60, 100); }
  }
  // background: dry ridge, then a treeline that thickens into the meadow
  for (let wx = 400; wx < 8000;) {
    const z = zoneJit(wx, 300);
    const cols = z === 'seedbed' ? COL.mulga : z === 'rain' ? COL.gum : z === 'grove' ? COL.ash : COL.rain;
    if (z !== 'dry') add('far', wx, farTree, rnd(.8, 1.2), { args: [cols, z === 'grove' ? 1.8 : 1], dy: rnd(-40, 0) + ridgeFar(wx) });
    wx += z === 'seedbed' ? rnd(260, 520) : z === 'rain' ? rnd(160, 300) : rnd(110, 190);
  }
  // foreground: scrub, grass, ferns along the bottom of the frame
  for (let wx = -800; wx < 8000;) {
    const z = zoneJit(wx, 200);
    const gen = z === 'dry' ? spinifex : z === 'seedbed' ? saltbush : z === 'rain' ? tussock : z === 'grove' ? groundFern : (rnd() < .5 ? groundFern : flower);
    add('fg', wx, gen, rnd(.8, 1.2), { sway: .02, dy: rnd(0, 40) });
    wx += rnd(300, 500);
  }
  for (const k in PL) PL[k].sort((a, b) => a.dy - b.dy);
  // clouds in the sky (~20)
  for (let wx = -500; wx < 8000;) {
    const z = zoneOf(wx);
    CLOUDS.push({ wx, xl: wx * .2, y: rnd(130, 360), g: cloud(rnd(.7, 1.2), z === 'meadow' || z === 'grove' ? '#9aa9ae' : '#b6c0c0') });
    wx += z === 'meadow' || z === 'grove' ? rnd(350, 650) : rnd(600, 1100);
  }
  for (const c of CLOUDS) c.spr = sprite(c.g.S);
  buildStrips();
  buildHorizon();
  window.PL_COUNTS = { far: PL.far.length, mid: PL.mid.length, main: PL.main.length, fg: PL.fg.length, clouds: CLOUDS.length, total: PL.far.length + PL.mid.length + PL.main.length + PL.fg.length };
}

// far/mid ridge profiles (height relative to each layer's horizon, negative is up)
function ampAt(wx, table) {
  let v = 0, wsum = 0;
  for (const [name, a, b] of ZONES) { const c = (a + b) / 2, half = (b - a) / 2 + 300; const w = clamp(1 - Math.abs(wx - c) / half) ** 2; v += w * table[name]; wsum += w; }
  return v / (wsum || 1);
}
const FAR_AMP = { dry: 14, seedbed: 55, rain: 45, grove: 190, meadow: 110 };
const MID_AMP = { dry: 8, seedbed: 22, rain: 26, grove: 55, meadow: 40 };
const ridgeFar = wx => -ampAt(wx, FAR_AMP) * (fbm(wx / 900) * .75 + fbm(wx / 260 + 9) * .35);
const ridgeMid = wx => -ampAt(wx, MID_AMP) * (fbm(wx / 600 + 3) * .8 + fbm(wx / 180 + 5) * .3);
const ZCOL = {
  far: { dry: '#dcae8e', seedbed: '#c89b8c', rain: '#bdb99c', grove: '#9fb1b8', meadow: '#9ab19f' },
  far2: { dry: '#e6c6ab', seedbed: '#d9b8ab', rain: '#d3cfb6', grove: '#bfcbcf', meadow: '#bccbbe' },
  mid: { dry: '#dba47e', seedbed: '#d0ae80', rain: '#a8c0c8', grove: '#7fa3b0', meadow: '#6f9a8e' },
  ground: { dry: '#dda27a', seedbed: '#dbb584', rain: '#b9c4c2', grove: '#8ea860', meadow: '#6f8f52' },
  sky: { dry: '#f0d6b8', seedbed: '#efdcc6', rain: '#ece2cd', grove: '#dfe3dc', meadow: '#cfe0d2' },
};
function zoneGrad(c, par, table, x0) {
  const WX0 = -1600, WX1 = 8000, g = c.createLinearGradient((WX0 * par) - x0, 0, (WX1 * par) - x0, 0);
  for (const [name, a, b] of ZONES) { const m = ((Math.max(a, WX0) + Math.min(b, WX1)) / 2 - WX0) / (WX1 - WX0); g.addColorStop(clamp(m), table[name]); }
  return g;
}
const STRIP = {};
function mkStrip(par, yTop, yBot, wx0 = -1600) {
  const x0 = wx0 * par - 1000, x1 = 8000 * par + 1000, cv = document.createElement('canvas');
  cv.width = Math.ceil(x1 - x0); cv.height = yBot - yTop;
  const c = cv.getContext('2d'); c.translate(-x0, -yTop);
  return { cv, c, x0, yTop, par };
}
function washPoly(c, pts, fill, a, passes = 3, jit = 5) {
  for (let p = 0; p < passes; p++) {
    c.beginPath(); pts.forEach(([x, y], i) => { const yy = y + (i % 3 === 0 ? rnd(-jit, jit) : 0); i ? c.lineTo(x, yy) : c.moveTo(x, yy); });
    c.closePath(); c.globalAlpha = a / passes * 1.6; c.fillStyle = fill; c.fill();
  }
  c.globalAlpha = 1;
}
function buildStrips() {
  // background: two layers of hills
  const F = STRIP.far = mkStrip(.25, 200, 1400, -6000), gF = LAY.far.gy;
  for (const [band, dy, a] of [['far2', -40, .5], ['far', 0, .62]]) {
    const pts = []; for (let wx = -6000; wx <= 12000; wx += 16) { pts.push([wx * .25, gF + dy + ridgeFar(wx + (band === 'far2' ? 3000 : 0)) * (band === 'far2' ? 1.3 : 1)]); }
    pts.push([12000 * .25, 1400], [-6000 * .25, 1400]);
    washPoly(F.c, pts, zoneGrad(F.c, .25, ZCOL[band], 0), a);
  }
  // midground ground
  const M = STRIP.mid = mkStrip(.55, 300, 1700, -4000), gM = LAY.mid.gy;
  { const pts = []; for (let wx = -4000; wx <= 8000; wx += 12) pts.push([wx * .55, gM + ridgeMid(wx)]); pts.push([8000 * .55, 1700], [-4000 * .55, 1700]); washPoly(M.c, pts, zoneGrad(M.c, .55, ZCOL.mid, 0), .5); }
  // canopy wall behind the meadow: layer upon layer of green
  for (const [col, lift, a] of [['#8fab92', 250, .45], ['#5f8a68', 170, .5]]) {
    const pts = [];
    for (let wx = 5200; wx <= 8600; wx += 14) { const k = ss(seg(wx, 5500, 6200)); pts.push([wx * .55, gM - k * (lift + fbm(wx / 140 + lift) * 90 + Math.abs(Math.sin(wx / 55 + lift)) * 26)]); }
    pts.push([8600 * .55, gM + 10], [5200 * .55, gM + 10]); washPoly(M.c, pts, col, a, 3, 3);
  }
  for (let wx = 5600; wx < 8600; wx += rnd(10, 22)) { const k = ss(seg(wx, 5600, 6200)); if (rnd() > k) continue; const y = gM - rnd(20, 230) * k; drawS(M.c, mk(qcurve(wx * .55, y, wx * .55 + rnd(8, 16), y + rnd(-4, 4), 2, 4), rnd(7, 12), pick(COL.rain), { prof: 'leaf', nb: 0, a: .45 })); }
  // main-layer ground
  const G = STRIP.ground = mkStrip(1, 1150, 1920), gG = LAY.main.gy;
  { const pts = []; for (let wx = -1600; wx <= 8000; wx += 20) pts.push([wx, gG + 2 + Math.sin(wx / 300) * 2]); pts.push([8000, 1920], [-1600, 1920]);
    const grad = zoneGrad(G.c, 1, ZCOL.ground, 0); washPoly(G.c, pts, grad, .5);
    const v = G.c.createLinearGradient(0, gG, 0, 1920); v.addColorStop(0, 'rgba(241,233,218,0)'); v.addColorStop(1, 'rgba(241,233,218,.35)'); G.c.fillStyle = v; G.c.fillRect(-1600, gG, 9600, 1920 - gG); }
  // ground texture: sand ripples / soil dashes / grass / leaf litter per zone
  for (let wx = -1500; wx < 7900;) {
    const z = zoneOf(wx), y = rnd(gG + 20, 1900);
    if (z === 'dry') { const L = rnd(80, 220); drawS(G.c, mk(qcurve(wx, y, wx + L, y + rnd(-6, 6), rnd(-10, 10), 10), rnd(2, 3.5), '#c07e57', { prof: 'leaf', nb: 0, a: .45 })); for (let k = 0; k < 3; k++) drawS(G.c, mk(polar(wx + k * 5, y + rnd(0, 30), -Math.PI / 2 + rnd(-.4, .4), rnd(8, 18), 2, 4), 2, pick(['#b98f5f', '#8f9a5a', '#c07e57']), { prof: 'tip', nb: 0, a: .55 })); wx += rnd(10, 30); }
    else if (z === 'seedbed') { drawS(G.c, mk(qcurve(wx, y, wx + rnd(20, 60), y, rnd(-4, 4), 5), rnd(2, 3), '#b98f5f', { prof: 'leaf', nb: 0, a: .4 })); for (let k = 0; k < 2; k++) drawS(G.c, mk(polar(wx + k * 4, y, -Math.PI / 2 + rnd(-.4, .4), rnd(10, 22), 2, 4), 2, pick(COL.gold), { prof: 'tip', nb: 0, a: .6 })); wx += rnd(14, 40); }
    else if (z === 'rain') { drawS(G.c, mk(qcurve(wx, y, wx + rnd(30, 80), y + rnd(-4, 4), 2, 4), rnd(3, 5), pick(['#8aa8b8', '#a8c0c8', '#e8f0f0']), { prof: 'even', nb: 0, a: .5 })); wx += rnd(12, 34); }
    else if (z === 'grove') { for (let k = 0; k < 3; k++) drawS(G.c, mk(polar(wx + k * 4, y, -Math.PI / 2 + rnd(-.4, .4), rnd(10, 22), 2, 4), 2, pick(COL.gold), { prof: 'tip', nb: 0, a: .6 })); wx += rnd(14, 40); }
    else { drawS(G.c, mk(qcurve(wx, y, wx + rnd(8, 20), y + rnd(-4, 4), 2, 4), rnd(5, 8), pick(['#3f6b4f', '#56805a', '#2f5a45', '#6b8f5e']), { prof: 'leaf', nb: 0, a: .55 })); wx += rnd(8, 22); }
  }
}
const HORIZ = [];
function buildHorizon() {
  for (let wx = -1600; wx < 8000; wx += 620) {
    const pts = qcurve(wx, LAY.main.gy + rnd(-2, 2), wx + 660, LAY.main.gy + rnd(-2, 2), rnd(-3, 3), 24);
    const z = zoneOf(wx + 300);
    HORIZ.push({ wx, s: mk(pts, 5.2, z === 'dry' ? '#6e3a24' : z === 'seedbed' ? '#5b3b27' : INK2, { prof: 'even', nb: 5, a: .88, rough: .3 }) });
  }
}

// ---------- drawing: landscape ----------
const lx = (l, xl, cx) => 540 + xl - cx * LAY[l].par;
function drawStripAt(S, cx, cy, reveal) {
  const X = 540 - cx * S.par + S.x0, Y = S.yTop + cy * S.par;
  ctx.save();
  if (reveal < 1) {
    const R = lerp(-150, 1250, reveal); ctx.beginPath(); ctx.moveTo(-10, -10);
    for (let y = -10; y <= 1930; y += 40) ctx.lineTo(R + (vnoise(y * .02) - .5) * 160, y);
    ctx.lineTo(-10, 1930); ctx.closePath(); ctx.clip();
  }
  ctx.drawImage(S.cv, Math.round(X), Math.round(Y));
  ctx.restore();
}
function plantP(pl, t, sx) {
  return clamp((REV(t) - sx) / (pl.span * Math.max(.55, LAY[pl.lay].par)));
}
function drawPlants(lay, t, cx, cy, hook) {
  const L = LAY[lay];
  for (const pl of PL[lay]) {
    const X = lx(lay, pl.xl, cx), Y = L.gy + pl.dy + cy * L.par;
    if (X + pl.spr.x1 < -60 || X + pl.spr.x0 > W + 60) continue;
    const p = plantP(pl, t, X); if (p <= 0) continue;
    const sk = pl.sway ? pl.sway * Math.sin(t * 1.15 + pl.ph) + pl.sway * .4 * Math.sin(t * 2.7 + pl.ph * 2) : 0;
    ctx.setTransform(1, 0, sk, 1, X, Y); ctx.globalAlpha = (pl.alpha ?? L.alpha);
    if (p >= 1) ctx.drawImage(pl.spr.cv, pl.spr.x0, pl.spr.y0);
    else drawList(ctx, pl.st, p);
    if (hook) hook(pl, X, Y, sk, p);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  }
}
const zoneW = (cx, name) => { const [, a, b] = ZONES.find(z => z[0] === name); return clamp(1 - Math.max(a - cx, cx - b, 0) / 500); };
function mixZone(cx, table) {
  let r = 0, g = 0, b = 0, s = 0;
  for (const [name] of ZONES) { const w = zoneW(cx, name); if (!w) continue; const c = hex2rgb(table[name]); r += c[0] * w; g += c[1] * w; b += c[2] * w; s += w; }
  return '#' + [r, g, b].map(v => Math.round(v / s).toString(16).padStart(2, '0')).join('');
}
function drawSky(t, cx, cy) {
  const a = ss(seg(t, 0.5, 3.5));
  if (a > 0) {
    const g = ctx.createLinearGradient(0, 0, 0, LAY.main.gy + cy);
    g.addColorStop(0, rgba(PAPER, 0)); g.addColorStop(1, rgba(mixZone(cx, ZCOL.sky), .9 * a));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, LAY.main.gy + cy);
  }
  // vermilion sun: like a seal stamp
  const sa = ss(seg(t, 1.6, 2.1));
  if (sa > 0) {
    const pop = 1 + .12 * (1 - eo(seg(t, 1.6, 2.2)));
    withSeed(77, () => {
      ctx.save(); ctx.translate(820 - cx * .02, 200 + cy * .1); ctx.scale(pop, pop);
      ctx.beginPath(); ctx.arc(0, 0, 58, 0, Math.PI * 2); ctx.fillStyle = rgba('#cf4f2c', .82 * sa); ctx.fill();
      for (let i = 0; i < 7; i++) { const y = -46 + i * 15; drawS(ctx, mk(qcurve(-Math.sqrt(58 * 58 - y * y) + 4, y, Math.sqrt(58 * 58 - y * y) - 4, y + rnd(-2, 2), 0, 8), 6, '#b8401f', { prof: 'even', nb: 3, a: .35 }), 1, null, sa); }
      ctx.restore();
    });
  }
  for (const c of CLOUDS) {
    const X = 540 + c.xl - cx * .2, Y = c.y + cy * .15;
    if (X + c.spr.x1 < 0 || X + c.spr.x0 > W) continue;
    const ca = ss(seg(cx, c.wx - 1900, c.wx - 1000)) * (1 - ss(seg(cx, c.wx + 2600, c.wx + 3600))); if (ca <= 0) continue;
    ctx.globalAlpha = ca; ctx.drawImage(c.spr.cv, X + c.spr.x0, Y + c.spr.y0); ctx.globalAlpha = 1;
  }
}
function drawHorizon(t, cx, cy) {
  const sweep = lerp(-100, 1250, eio(seg(t, .5, 2.8)));
  for (const h of HORIZ) {
    const X = 540 + h.wx - cx; if (X > W || X + 700 < 0) continue;
    ctx.setTransform(1, 0, 0, 1, 540 - cx, cy);
    drawS(ctx, h.s, clamp((sweep - X) / 660));
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}
function mistBand(y0, y1, a, col = PAPER) {
  if (a <= 0) return; const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, rgba(col, 0)); g.addColorStop(.5, rgba(col, a)); g.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0);
}

// ---------- moving life: rain, birds, butterflies, petals ----------
function drawRain(t) {
  const rainA = ss(seg(t, 17.5, 19)) * (1 - ss(seg(t, 25, 26.5)));
  if (rainA <= 0) return;
  ctx.save();
  ctx.globalAlpha = rainA; ctx.drawImage(HERO.cloud.cv, 540 + HERO.cloud.x0 - 260, 180 + HERO.cloud.y0); ctx.restore();
  ctx.strokeStyle = rgba('#7d93a0', .4 * rainA); ctx.lineWidth = 2; ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i < 170; i++) {
    const x = ((hash(i) * 1400 - t * 90) % 1400 + 1400) % 1400 - 160;
    const y = ((hash(i + .37) * 2100 + t * (950 + hash(i + 2) * 320)) % 2100) - 120;
    ctx.moveTo(x, y); ctx.lineTo(x - 7, y + 34 + hash(i + 5) * 16);
  }
  ctx.stroke();
  ctx.beginPath(); ctx.ellipse(540, 1240, 260, 26, 0, 0, 7); ctx.fillStyle = rgba('#5a8fb0', .16 * rainA); ctx.fill();
}
function birds(t) {
  const a = ss(seg(t, 34, 36)) * (1 - ss(seg(t, 50, 54)));
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i < 12; i++) {
    const gx = ((i * 137 + t * 42) % 1400) - 160, gy = 420 + i * 46 + Math.sin(t * 1.3 + i * 2) * 18;
    ctx.save(); ctx.translate(gx, gy); ctx.drawImage(HERO.birdSpr.cv, HERO.birdSpr.x0, HERO.birdSpr.y0); ctx.restore();
  }
  ctx.restore();
}
function butterflies(t) {
  const a = ss(seg(t, 41, 43)) * (1 - ss(seg(t, 58, 60)));
  if (a <= 0) return;
  const cols = ['#c8442a', '#e0ae35', '#3f7fa8', '#d97a6b'];
  for (let i = 0; i < 8; i++) {
    const bx = ((i * 173 + t * 26) % 1200) - 60, by = 700 + i * 90 + Math.sin(t * 1.6 + i * 2) * 30;
    const f = Math.sin(t * 9 + i * 1.7), s = 1 + hash(i) * .4;
    ctx.save(); ctx.translate(bx, by); ctx.scale(s, s); ctx.globalAlpha = a;
    ctx.fillStyle = cols[i % 4];
    ctx.beginPath(); ctx.ellipse(-8, -f * 5, 10, 6, -.5, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(8, -f * 5, 10, 6, .5, 0, 7); ctx.fill();
    ctx.restore();
  }
}
function petals(t) {
  const a = ss(seg(t, 50, 51.5));
  if (a <= 0) return;
  for (let i = 0; i < 40; i++) {
    const x = ((hash(i) * 1200 - t * 30) % 1200 + 1200) % 1200 - 60;
    const y = ((hash(i + .37) * 1500 + t * (60 + hash(i + 2) * 50)) % 1500) + 300;
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 2 + i) * .8);
    ctx.beginPath(); ctx.ellipse(0, 0, 7, 4, 0, 0, 7); ctx.fillStyle = rgba(pick(['#d97a6b', '#e0ae35', '#c8442a']), .8 * a); ctx.fill();
    ctx.restore();
  }
}

// ---------- annotations (handwritten) ----------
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
const fade2 = (t, a, b, fi = .5, fo = .5) => ss(seg(t, a, a + fi)) * (1 - ss(seg(t, b - fo, b)));
function note(t, t0, t1, ax, ay, lx_, ly_, txt, o = {}) {
  const f = 1 - ss(seg(t, t1 - .5, t1)); if (t < t0 || f <= 0) return;
  ctx.globalAlpha = f;
  leader(lx_ + (o.lead ?? 0), ly_ + 18, ax, ay, seg(t, t0, t0 + .6), o.bend ?? 18);
  hand(txt, lx_, ly_, seg(t, t0 + .3, t0 + 1.3), o);
  ctx.globalAlpha = 1;
}
const seedScr = (t, dx = 0, dy = 0) => [540 + 1100 - camXf(t) + dx, LAY.main.gy + camYf(t) + dy];
// the bloom bursts in the meadow at the end of the journey (wx 3800), where
// the camera is at t=50 — NOT at the seed, which has left the frame by then.
const bloomScr = (t, dx = 0, dy = 0) => [540 + 3800 - camXf(t) + dx, LAY.main.gy - 320 + camYf(t) + dy];
function drawNotes(t) {
  // v2 notes, kept, now anchored to the hero seed in world space
  { const [x, y] = seedScr(t, 0, -40); note(t, 5.2, 9.0, x, y, x + 120, y - 160, 'a seed, waiting', { size: 34 }); }
  { const [x, y] = seedScr(t, 60, 200); note(t, 12.2, 16.0, x, y, x - 40, y + 180, 'roots, unseen', { size: 34 }); }
  note(t, 22.0, 26.0, 560, 420, 680, 300, 'rain, patient', { size: 34 });
  { const [x, y] = seedScr(t, 20, -360); note(t, 28.2, 33.0, x, y, x + 140, y - 100, 'it is growing', { size: 34 }); }
  note(t, 34.5, 41.0, 560, 1250, 700, 1080, 'one step at a time', { size: 32 });
  note(t, 42.0, 46.0, 560, 900, 700, 760, 'the hill, behind you', { size: 30 });
  { const [x, y] = bloomScr(t); note(t, 47.0, 50.5, x, y, x - 300, y - 180, 'look how far', { size: 30 }); }
  // soil layers (demo-style, t 46-52)
  if (t > 46 && t < 52) {
    const f = 1 - ss(seg(t, 51.4, 52)); ctx.globalAlpha = f;
    const X = 92, lv = [['topsoil', 500, 46.2], ['roots', 900, 46.8], ['sprout', 1300, 47.4]];
    const lp = seg(t, 46, 47); ctx.strokeStyle = rgba(INK, .7); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(X, 470); ctx.lineTo(X, lerp(470, 1330, eo(lp))); ctx.stroke();
    for (const [txt, y, t0] of lv) { const q = seg(t, t0, t0 + .5); if (q <= 0) continue; ctx.beginPath(); ctx.moveTo(X - 8, y); ctx.lineTo(X + 8 * eo(q), y); ctx.stroke(); hand(txt, X + 18, y, seg(t, t0, t0 + 1), { size: 30 }); }
    ctx.globalAlpha = 1;
  }
  // dimension line for the hero sprout, while it is still on screen
  if (t > 30.5 && t < 34) {
    const f = 1 - ss(seg(t, 33.5, 34)), [x, y] = seedScr(t, 150, 0), topY = y - 360;
    const drawTo = Math.max(topY, lerp(y, topY, eo(seg(t, 30.5, 33.5))));
    ctx.globalAlpha = f; ctx.strokeStyle = rgba(INK, .7); ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, drawTo); ctx.moveTo(x - 10, y); ctx.lineTo(x + 10, y); if (drawTo <= topY + 1) { ctx.moveTo(x - 10, topY); ctx.lineTo(x + 10, topY); } ctx.stroke();
    const labY = clamp((y + drawTo) / 2, 140, 900);
    hand('≈ 1 m', x + 20, labY, seg(t, 31.5, 32.5), { size: 40, w: 600 });
    ctx.globalAlpha = 1;
  }
  // measured gauge: QUIET GROWTH 0% UNSEEN -> 100% BLOOM
  const ga = ss(seg(t, 16, 17.5)) * (1 - ss(seg(t, 50, 52)));
  if (ga > 0) {
    ctx.save(); ctx.globalAlpha = ga; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = '400 20px "IBM Plex Mono"'; ctx.fillStyle = rgba(INK, .75);
    ctx.fillText('Q U I E T   G R O W T H', 60, 130);
    ctx.font = '500 58px "Cormorant Garamond"'; ctx.fillStyle = INK;
    ctx.fillText(Math.round(100 * clamp((t - 16) / 34)) + '%', 60, 180);
    ctx.strokeStyle = rgba('#4e6e3c', .9); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(60, 215); ctx.lineTo(300, 215); ctx.stroke();
    ctx.fillStyle = '#4e6e3c'; ctx.beginPath(); ctx.arc(60 + 240 * clamp((t - 16) / 34), 215, 7, 0, 7); ctx.fill();
    ctx.font = '400 18px "IBM Plex Mono"'; ctx.fillStyle = rgba(INK, .6);
    ctx.fillText('0%  UNSEEN', 60, 245); ctx.fillText('100%  BLOOM', 215, 245);
    ctx.restore();
  }
}

// ---------- per-word subtitles (v2, unchanged) ----------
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
  drawSky(t, cx, cy);
  drawStripAt(STRIP.far, cx, cy, seg(t, 0.5, 3.5));
  drawPlants('far', t, cx, cy);
  const mist = ss(seg(cx, 4800, 5400));
  mistBand(700 + cy * .3, 950 + cy * .3, .55 * mist);
  drawStripAt(STRIP.mid, cx, cy, seg(t, 0.5, 3.5));
  drawPlants('mid', t, cx, cy);
  mistBand(900 + cy * .6, 1150 + cy * .6, .35 * mist);
  drawStripAt(STRIP.ground, cx, cy, seg(t, 0.5, 3.5));
  drawHorizon(t, cx, cy);
  drawPlants('main', t, cx, cy);
  // hero seed + roots + sprout + bloom, at the seed's world position
  const [sx, sy] = seedScr(t);
  const seedP = seg(t, 4, 7);
  if (seedP > 0) {
    ctx.save(); ctx.translate(sx, sy - 30);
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
  const bloomP = seg(t, 50, 50.9);
  if (bloomP > 0) {
    const [bx2, by2] = bloomScr(t);
    ctx.save(); ctx.translate(bx2, by2);
    if (bloomP < 1) drawList(ctx, HERO.bloom, bloomP); else ctx.drawImage(HERO.bloomSpr.cv, HERO.bloomSpr.x0, HERO.bloomSpr.y0);
    ctx.restore();
  }
  // stepping stones, one per beat (world coords)
  HERO.stones.forEach((st, i) => {
    const p = seg(t, 34 + i * 1.6, 35 + i * 1.6);
    if (p <= 0) return;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 540 - cx, cy); ctx.translate(st.wx, LAY.main.gy + st.dy);
    if (p < 1) drawList(ctx, st.S, p); else ctx.drawImage(st.spr.cv, st.spr.x0, st.spr.y0);
    ctx.restore();
  });
  drawRain(t);
  birds(t);
  drawPlants('fg', t, cx, cy);
  butterflies(t);
  petals(t);
  drawNotes(t);
}
