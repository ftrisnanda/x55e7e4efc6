// Failure Is a Teacher, Not an Ending — Watercolor Brush, vertical 1080x1920, 60 s
// WORLD-BUILDING: demo architecture (Follow the Rain) adapted to a pottery-garden story.
// A wide continuous garden world (-1600..8000) walked by the camera in 5 zones:
// nursery -> crack -> mending -> sprout -> grove. 4 parallax layers
// (far .25 / mid .55 / main 1 / fg 1.55), hundreds of plants, wash strips,
// ground texture, clouds, drizzle, falling leaves, butterflies, birds, hand notes +
// measured labels. Same element TYPES and COUNTS as the demo — different story:
// a pot cracks, is mended with gold seams, holds a sprout; fallen leaves become
// compost that feeds a tree. NO demo story/characters/zones copied.
// Uses the demo's stroke engine (engine.js) and plant generators (plants.js)
// for technique only.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English (form kept so mix.py can parse it with the
// same regex as the demo: \['(v\d\d)', ([\d.]+),)
// Durations are the real Kokoro durations (dur.json).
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
  { t: 38.0, type: 'birds' }, { t: 41.0, type: 'brush', d: 2.4 },
  { t: 50.0, type: 'bloom' }, { t: 58.5, type: 'page' },
];

// ---------- timeline / layers / zones (demo structure, pottery-garden values) ----------
const LAY = {
  far: { par: .25, gy: 900, sc: .38, alpha: .5 },
  mid: { par: .55, gy: 1050, sc: .62, alpha: .78 },
  main: { par: 1, gy: 1250, sc: 1, alpha: 1 },
  fg: { par: 1.55, gy: 1650, sc: 1.75, alpha: .95 },
};
const ZONES = [['nursery', -1600, 800], ['crack', 800, 2000], ['mending', 2000, 2900], ['sprout', 2900, 5200], ['grove', 5200, 8000]];
const zoneOf = wx => { for (const z of ZONES) if (wx < z[2]) return z[0]; return 'grove'; };
const zoneJit = (wx, w = 240) => zoneOf(wx + rnd(-w, w));
const camXf = monotone([[0, 400], [4, 400], [6, 700], [8, 1000], [10, 1050], [14, 1100], [16, 1150], [18, 1800], [20, 2200], [22, 2400], [24, 2400], [25, 2700], [26, 2900], [28, 3000], [30, 3100], [32, 3400], [34, 4000], [36, 4600], [38, 5000], [40, 5200], [41, 5200], [44, 5700], [47, 6100], [50, 6200], [51, 6200], [56, 6500], [60, 6700]]);
const camYf = t => -140 * (eio(seg(t, 41, 45)) - eio(seg(t, 48, 51)));
const REV = t => lerp(-300, 1650, eio(seg(t, 0.5, 4)));

// ---------- world ----------
const PL = { far: [], mid: [], main: [], fg: [] };
const HERO = {};
const CLOUDS = [];
function sproutPlant(sc) { // small sprout: stem + two leaves + one tiny flower
  const S = [];
  S.push(mk(qcurve(0, 0, 6, -70 * sc, 4, 8), 6 * sc, '#4e6e3c', { prof: 'tip', nb: 0, a: .9 }));
  S.push(mk(qcurve(4, -30 * sc, -34, -52 * sc, -8, 6), 13 * sc, '#6a9565', { prof: 'leaf', nb: 0, a: .85 }));
  S.push(mk(qcurve(4, -44 * sc, 36, -64 * sc, 8, 6), 13 * sc, '#7aa06c', { prof: 'leaf', nb: 0, a: .85 }));
  S.push(mk(qcurve(2, -55 * sc, -16, -84 * sc, -4, 6), 10 * sc, '#56805a', { prof: 'leaf', nb: 0, a: .85 }));
  clump(S, 6, -76 * sc, 12, 5, COL.wattle, { l0: 6, l1: 10, w0: 4, w1: 6, sx: 1, sy: 1 });
  return { S };
}
function potPlant(sc, o = {}) { // terracotta pot, origin at ground, y negative up
  const S = [];
  const w = 56 * sc, h = 92 * sc;
  const cols = ['#b4623a', '#a8532f', '#c07a4e'];
  S.push(mk(qcurve(-w, -h, w, -h, 0, 10), 9 * sc, '#8a4526', { prof: 'even', nb: 0, a: .95 }));
  // body: overlapping wash bands + closed side walls so the pot reads as a
  // solid vessel, not a stack of discs
  for (let k = 0; k < 5; k++) {
    const y0 = -h + (k + 0.5) * (h / 5), ww = w * (1 + 0.10 * Math.sin(k * 1.3));
    S.push(mk(qcurve(-ww, y0, ww, y0, 0, 8), 30 * sc, pick(cols), { prof: 'leaf', nb: 0, a: .92 }));
  }
  S.push(mk(qcurve(-w, -h + 4, -w * .62, -4, 6, 10), 6 * sc, '#8a4526', { prof: 'even', nb: 0, a: .7 }));
  S.push(mk(qcurve(w, -h + 4, w * .62, -4, -6, 10), 6 * sc, '#8a4526', { prof: 'even', nb: 0, a: .7 }));
  S.push(mk(qcurve(-w * .3, -h + 8, -w * .2, -8, 2, 8), 10 * sc, '#d98a5a', { prof: 'even', nb: 0, a: .35 }));
  S.push(mk(qcurve(-w * .6, -2, w * .6, -2, 0, 6), 6 * sc, '#7a3d20', { prof: 'even', nb: 0, a: .8 }));
  S.push(mk(qcurve(w * .7, -h + 6, w * .45, -6, 4, 8), 5 * sc, '#8a4526', { prof: 'even', nb: 0, a: .5 }));
  const g = { S, top: -h, mouth: [0, -h], h };
  if (o.crack) {
    g.crack = [mk([[-14 * sc, -h], [8 * sc, -h * .7], [-6 * sc, -h * .45], [12 * sc, -h * .2], [0, -4]], 3.5 * sc, INK, { prof: 'even', nb: 0 })];
  }
  if (o.gold) {
    g.seams = [];
    const seamDefs = [[-44, -72, 34, -60], [-50, -44, 44, -34], [-40, -20, 30, -12]];
    for (const [x0, y0, x1, y1] of seamDefs) g.seams.push(mk(qcurve(x0 * sc, y0 * sc, x1 * sc, y1 * sc, 6 * sc, 8), 4.5 * sc, '#d4af37', { prof: 'even', nb: 0, a: .95 }));
    for (let k = 0; k < 4; k++) g.seams.push(mk(qcurve((-30 + k * 16) * sc, (-80 + k * 4) * sc, (-14 + k * 16) * sc, (-76 + k * 4) * sc, 2 * sc, 4), 3.5 * sc, '#c9a227', { prof: 'even', nb: 0, a: .9 }));
  }
  if (o.sprout) g.sprout = sproutPlant(sc * 1.6);
  return g;
}
function shardPlant(sc) { // one broken terracotta shard
  const S = [];
  S.push(mk([[-20 * sc, 0], [0, -26 * sc], [22 * sc, -2]], 5 * sc, '#b4623a', { prof: 'leaf', nb: 0, a: .9 }));
  S.push(mk([[-20 * sc, 0], [22 * sc, -2]], 3 * sc, '#8a4526', { prof: 'even', nb: 0 }));
  return { S };
}
function compostPlant(sc) { // dark compost mound with leaf litter
  const S = [];
  for (let k = 0; k < 3; k++) S.push(mk(qcurve(-70 * sc + k * 8, -6, 70 * sc - k * 8, -6, -34 * sc - k * 10, 10), 14 * sc, pick(['#4a3524', '#5a4228', '#3a2a1c']), { prof: 'leaf', nb: 0, a: .85 }));
  clump(S, 0, -30 * sc, 50 * sc, 12, ['#b4623a', '#c9a15e', '#8a6a3a', '#6f835c'], { l0: 6 * sc, l1: 12 * sc, w0: 4 * sc, w1: 7 * sc, sx: 1.4, sy: .7 });
  return { S, top: -70 * sc };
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
  // main layer: hero plants placed first
  HERO.pot1 = add('main', 180, potPlant, 1.1, { dy: 8, sway: .004 });
  HERO.pot2 = add('main', 380, potPlant, 1.3, { dy: 6, sway: .004 });
  HERO.pot3 = add('main', 560, potPlant, 0.9, { dy: 10, sway: .004 });
  HERO.cracked = add('main', 1000, potPlant, 1.4, { dy: 6, sway: .004, args: [{ crack: true }] });
  HERO.mended = add('main', 2400, potPlant, 1.4, { dy: 6, sway: .004, args: [{ gold: true }] });
  HERO.sproutPot = add('main', 2900, potPlant, 1.3, { dy: 8, sway: .004, args: [{ sprout: true }] });
  HERO.compost = add('main', 5200, compostPlant, 1.2, { dy: 10 });
  HERO.tree = add('main', 6200, rfTree, 1, { dy: 6, args: [{ emergent: true }] });
  HERO.groveTree = add('main', 7000, rfTree, 1.0, { dy: 2, args: [{ emergent: true }] });
  const heroX = [180, 380, 560, 1000, 2400, 2900, 5200, 6200, 7000];
  const nearHero = (wx, d) => heroX.some(h => Math.abs(h - wx) < d);
  for (let wx = -1300; wx < 8000;) {
    const z = zoneJit(wx);
    if (z === 'nursery') { if (!nearHero(wx, 110)) { const r = rnd(); add('main', wx, r < .35 ? potPlant : r < .6 ? wattle : r < .8 ? tussock : spinifex, rnd(.6, 1.2), { sway: .01 }); } wx += rnd(120, 250); }
    else if (z === 'crack') { if (!nearHero(wx, 120)) { const r = rnd(); add('main', wx, r < .4 ? shardPlant : r < .7 ? potPlant : spinifex, rnd(.6, 1.1), { sway: .005 }); if (rnd() < .6) add('main', wx + rnd(20, 90), shardPlant, rnd(.7, 1), { sway: .005 }); } wx += rnd(90, 180); }
    else if (z === 'mending') { if (!nearHero(wx, 120)) { const r = rnd(); add('main', wx, r < .4 ? potPlant : r < .7 ? saltbush : wattle, rnd(.75, 1.15), { sway: .01 }); } wx += rnd(120, 220); }
    else if (z === 'sprout') { if (!nearHero(wx, 140)) add('main', wx, gum, rnd(.85, 1.2), { sway: .006 }); for (let k = 0; k < 4; k++) add('main', wx + rnd(20, 240), tussock, rnd(.8, 1.2), { sway: .03 }); wx += rnd(220, 330); }
    else {
      const r = rnd();
      if (Math.abs(wx - 7000) > 110) add('main', wx, r < .6 ? rfTree : r < .8 ? fanPalm : treeFern, rnd(.85, 1.15), { sway: .006, dy: rnd(0, 14) });
      if (rnd() < .55) add('main', wx + rnd(-60, 60), vine, rnd(.9, 1.1), { dy: 0 });
      add('main', wx + rnd(-40, 80), shrub, rnd(.8, 1.3), { sway: .01, dy: rnd(16, 28) });
      add('main', wx + rnd(0, 120), groundFern, rnd(.9, 1.4), { sway: .02, dy: rnd(22, 34) });
      if (rnd() < .5) add('main', wx + rnd(0, 120), fanPalm, rnd(.7, .95), { dy: rnd(18, 30), sway: .01 });
      wx += rnd(70, 110);
    }
  }
  // midground
  for (let wx = -1300; wx < 8000;) {
    const z = zoneJit(wx, 300);
    if (z === 'nursery') { add('mid', wx, rnd() < .4 ? potPlant : spinifex, rnd(.5, .9)); wx += rnd(140, 280); }
    else if (z === 'crack') { add('mid', wx, rnd() < .5 ? shardPlant : spinifex, rnd(.5, .9)); wx += rnd(130, 240); }
    else if (z === 'mending') { add('mid', wx, rnd() < .7 ? potPlant : saltbush, rnd(.6, .9)); wx += rnd(110, 190); }
    else if (z === 'sprout') { add('mid', wx, gum, rnd(.55, .8), { args: [.9] }); if (rnd() < .6) add('mid', wx + 60, tussock, .8); wx += rnd(130, 210); }
    else { add('mid', wx, rnd() < .8 ? rfTree : fanPalm, rnd(.7, .95), { args: [{ noButt: true }] }); add('mid', wx + rnd(0, 60), shrub, rnd(.8, 1.1)); wx += rnd(60, 100); }
  }
  // background treeline
  for (let wx = 2000; wx < 8000;) {
    const z = zoneJit(wx, 300);
    const cols = z === 'crack' ? COL.mulga : z === 'mending' ? COL.mulga : z === 'sprout' ? COL.gum : z === 'grove' ? COL.ash : COL.rain;
    if (z !== 'nursery') add('far', wx, farTree, rnd(.8, 1.2), { args: [cols, z === 'grove' ? 1.8 : 1], dy: rnd(-40, 0) + ridgeFar(wx) });
    wx += z === 'mending' ? rnd(260, 520) : z === 'sprout' ? rnd(160, 300) : rnd(110, 190);
  }
  // foreground
  for (let wx = -800; wx < 8000;) {
    const z = zoneJit(wx, 200);
    const gen = z === 'nursery' ? spinifex : z === 'crack' ? shardPlant : z === 'mending' ? saltbush : z === 'sprout' ? tussock : groundFern;
    add('fg', wx, gen, rnd(.8, 1.2), { sway: .02, dy: rnd(0, 40) });
    wx += z === 'grove' ? rnd(300, 500) : z === 'nursery' ? rnd(300, 500) : z === 'sprout' ? rnd(300, 500) : rnd(400, 700);
  }
  for (const k in PL) PL[k].sort((a, b) => a.dy - b.dy);
  // clouds in the sky (~20)
  for (let wx = -500; wx < 8000;) {
    const z = zoneOf(wx);
    CLOUDS.push({ wx, xl: wx * .2, y: rnd(130, 360), g: cloud(rnd(.7, 1.2), z === 'grove' || z === 'sprout' ? '#9aa9ae' : '#b6c0c0') });
    wx += z === 'grove' || z === 'sprout' ? rnd(350, 650) : rnd(600, 1100);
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
const FAR_AMP = { nursery: 14, crack: 30, mending: 45, sprout: 60, grove: 190 };
const MID_AMP = { nursery: 8, crack: 18, mending: 26, sprout: 40, grove: 55 };
const ridgeFar = wx => -ampAt(wx, FAR_AMP) * (fbm(wx / 900) * .75 + fbm(wx / 260 + 9) * .35);
const ridgeMid = wx => -ampAt(wx, MID_AMP) * (fbm(wx / 600 + 3) * .8 + fbm(wx / 180 + 5) * .3);
const ZCOL = {
  far: { nursery: '#dcae8e', crack: '#c89b8c', mending: '#bdb99c', sprout: '#9fb1b8', grove: '#9ab19f' },
  far2: { nursery: '#e6c6ab', crack: '#d9b8ab', mending: '#d3cfb6', sprout: '#bfcbcf', grove: '#bccbbe' },
  mid: { nursery: '#dba47e', crack: '#d0ae80', mending: '#cbc28f', sprout: '#98aa8a', grove: '#6f8d6d' },
  ground: { nursery: '#dda27a', crack: '#dbb584', mending: '#dccb92', sprout: '#a7b48e', grove: '#6e8b69' },
  sky: { nursery: '#f0d6b8', crack: '#efdcc6', mending: '#ece2cd', sprout: '#dfe3dc', grove: '#dbe3d8' },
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
    const pts = []; for (let wx = -6000; wx <= 8000; wx += 16) { pts.push([wx * .25, gF + dy + ridgeFar(wx + (band === 'far2' ? 3000 : 0)) * (band === 'far2' ? 1.3 : 1)]); }
    pts.push([8000 * .25, 1400], [-6000 * .25, 1400]);
    washPoly(F.c, pts, zoneGrad(F.c, .25, ZCOL[band], 0), a);
  }
  // midground ground
  const M = STRIP.mid = mkStrip(.55, 300, 1700, -4000), gM = LAY.mid.gy;
  { const pts = []; for (let wx = -4000; wx <= 8000; wx += 12) pts.push([wx * .55, gM + ridgeMid(wx)]); pts.push([8000 * .55, 1700], [-4000 * .55, 1700]); washPoly(M.c, pts, zoneGrad(M.c, .55, ZCOL.mid, 0), .5); }
  // canopy wall behind the grove: layer upon layer of canopy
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
  // ground texture: hundreds of small strokes per zone (soil / shards / gold flecks / leaf litter)
  for (let wx = -1500; wx < 7900;) {
    const z = zoneOf(wx), y = rnd(gG + 20, 1900);
    if (z === 'nursery') { const L = rnd(80, 220); drawS(G.c, mk(qcurve(wx, y, wx + L, y + rnd(-6, 6), rnd(-10, 10), 10), rnd(2, 3.5), '#c07e57', { prof: 'leaf', nb: 0, a: .45 })); for (let k = 0; k < 3; k++) drawS(G.c, mk(polar(wx + k * 5, y + rnd(0, 30), -Math.PI / 2 + rnd(-.4, .4), rnd(8, 18), 2, 4), 2, pick(['#b98f5f', '#8f9a5a', '#c07e57']), { prof: 'tip', nb: 0, a: .55 })); wx += rnd(10, 30); }
    else if (z === 'crack') { drawS(G.c, mk([[-8, y], [0, y - rnd(6, 14)], [10, y]], rnd(3, 5), pick(['#b4623a', '#a8532f', '#c07a4e']), { prof: 'leaf', nb: 0, a: .55 })); drawS(G.c, mk(qcurve(wx, y, wx + rnd(20, 60), y, rnd(-4, 4), 5), rnd(2, 3), '#b98f5f', { prof: 'leaf', nb: 0, a: .4 })); wx += rnd(12, 34); }
    else if (z === 'mending') { for (let k = 0; k < 2; k++) drawS(G.c, mk(polar(wx + k * 4, y, -Math.PI / 2 + rnd(-.4, .4), rnd(6, 14), 2, 4), 2, pick(['#d4af37', '#c9a227', '#c9b06a']), { prof: 'tip', nb: 0, a: .6 })); drawS(G.c, mk(qcurve(wx, y, wx + rnd(10, 25), y + rnd(-3, 3), 2, 4), rnd(2, 3), '#b98f5f', { prof: 'leaf', nb: 0, a: .4 })); wx += rnd(14, 40); }
    else if (z === 'sprout') { for (let k = 0; k < 4; k++) drawS(G.c, mk(polar(wx + k * 4, y, -Math.PI / 2 + rnd(-.4, .4), rnd(10, 22), 2, 4), 2, pick(COL.gold), { prof: 'tip', nb: 0, a: .6 })); drawS(G.c, mk(qcurve(wx, y + rnd(0, 20), wx + rnd(8, 18), y + rnd(-4, 4), 2, 4), rnd(4, 6), pick(['#7f9268', '#6f835c']), { prof: 'leaf', nb: 0, a: .5 })); wx += rnd(8, 22); }
    else { drawS(G.c, mk(qcurve(wx, y, wx + rnd(8, 20), y + rnd(-4, 4), 2, 4), rnd(5, 8), pick(['#b4623a', '#c9a15e', '#8a6a3a', '#6f835c']), { prof: 'leaf', nb: 0, a: .55 })); wx += rnd(8, 22); }
  }
}
const HORIZ = [];
function buildHorizon() {
  for (let wx = -1600; wx < 8000; wx += 620) {
    const pts = qcurve(wx, LAY.main.gy + rnd(-2, 2), wx + 660, LAY.main.gy + rnd(-2, 2), rnd(-3, 3), 24);
    const z = zoneOf(wx + 300);
    HORIZ.push({ wx, s: mk(pts, 5.2, z === 'nursery' ? '#6e3a24' : z === 'crack' ? '#5b3b27' : INK2, { prof: 'even', nb: 5, a: .88, rough: .3 }) });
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

// ---------- animals: butterflies + garden birds ----------
function butterfly(X, Y, s, t, seed, col1, col2) {
  const f = Math.sin(t * 16 + seed * 2);
  withSeed(seed, () => {
    ctx.save(); ctx.translate(X, Y); ctx.scale(s, s);
    for (const side of [-1, 1]) {
      ctx.save(); ctx.rotate(side * .5 * f);
      ctx.beginPath(); ctx.ellipse(side * 10, -4, 11, 7, side * .5, 0, 7); ctx.fillStyle = rgba(col1, .9); ctx.fill();
      ctx.beginPath(); ctx.ellipse(side * 8, 6, 8, 5, -side * .4, 0, 7); ctx.fillStyle = rgba(col2, .85); ctx.fill();
      ctx.restore();
    }
    drawS(ctx, mk(qcurve(0, -8, 0, 10, 0, 4), 2.5, INK, { prof: 'even', nb: 0 }));
    ctx.restore();
  });
}
function butterflies(t) {
  if (t < 41 || t > 60) return;
  const cols = [['#c8442a', '#e88a7a'], ['#e0ae35', '#ecc24a'], ['#3f7fa8', '#7fa8c8']];
  for (let i = 0; i < 8; i++) {
    const X = 120 + ((i * 137 + t * 26) % 840), Y = 700 + 180 * Math.sin(t * .7 + i * 1.3) + (hash(i + 4) - .5) * 220;
    const a = ss(seg(t, 41 + i * .4, 42.5 + i * .4)); if (a <= 0) continue;
    ctx.globalAlpha = a; butterfly(X, Y, .9 + hash(i) * .5, t, 40 + i, cols[i % 3][0], cols[i % 3][1]); ctx.globalAlpha = 1;
  }
}
function birds(t) {
  if (t < 38 || t > 46) return;
  for (let i = 0; i < 12; i++) {
    const X = 1250 - 260 * (t - 38) + (hash(i) - .5) * 260 + Math.sin(t * 1.7 + i) * 10, Y = 300 + 45 * Math.sin(t * 1.2) + (hash(i + 9) - .5) * 110 + Math.sin(t * 2.3 + i * 2) * 8;
    if (X < -30 || X > W + 30) continue;
    const f = Math.sin(t * 19 + i * 1.7), s = 1.2 + hash(i + 3) * .5;
    ctx.save(); ctx.translate(X, Y); ctx.scale(s, s);
    ctx.strokeStyle = rgba('#4f8a3a', .9); ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-9, -f * 7); ctx.quadraticCurveTo(-4, -3, 0, 0); ctx.quadraticCurveTo(4, -3, 9, -f * 7); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 1, 5, 2.6, 0, 0, 7); ctx.fillStyle = rgba('#6fae4a', .95); ctx.fill();
    ctx.beginPath(); ctx.arc(-4.5, 0, 2.2, 0, 7); ctx.fillStyle = rgba('#e3c64a', .95); ctx.fill();
    ctx.restore();
  }
}
function drawDrizzle(t, cx) { // watering-can drizzle over the sprout zone
  const I = ss(seg(cx, 2600, 3000)) * .55 + ss(seg(cx, 3200, 3600)) * .45;
  if (I <= 0 || t < 24 || t > 30) return;
  ctx.strokeStyle = rgba('#7d93a0', .32); ctx.lineWidth = 1.4; ctx.lineCap = 'round';
  ctx.beginPath();
  const N = Math.round(90 * I);
  for (let i = 0; i < N; i++) {
    const x = ((hash(i) * 1500 - t * 120) % 1500 + 1500) % 1500 - 150, y = ((hash(i + .37) * 2000 + t * (900 + hash(i + 2) * 300)) % 2000) - 100;
    ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 26 + hash(i + 5) * 14);
  }
  ctx.stroke();
}
function fallingLeaves(t, cx) { // autumn leaves drifting down in the grove
  if (t < 32 || cx < 4800) return;
  const cols = ['#b4623a', '#c9a15e', '#d4af37', '#8a6a3a'];
  for (let i = 0; i < 40; i++) {
    const x = ((hash(i + 20) * 1200 + t * 18) % 1200) - 60, y = ((hash(i + 7) * 900 + t * (60 + hash(i) * 50)) % 900) + 500;
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 2 + i) * .6);
    ctx.beginPath(); ctx.ellipse(0, 0, 8, 5, 0, 0, 7); ctx.fillStyle = rgba(cols[i % 4], .85); ctx.fill();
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
const scr = (pl, lxx, lyy, t) => [lx(pl.lay, pl.xl, camXf(t)) + lxx, LAY[pl.lay].gy + pl.dy + camYf(t) * LAY[pl.lay].par + lyy];
function tinyHuman(X, Y) {
  ctx.save(); ctx.translate(X, Y); ctx.strokeStyle = INK; ctx.fillStyle = INK; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, -25, 3.4, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, -21); ctx.lineTo(0, -9); ctx.moveTo(0, -9); ctx.lineTo(-3, 0); ctx.moveTo(0, -9); ctx.lineTo(3, 0); ctx.moveTo(0, -18); ctx.lineTo(-4, -12); ctx.moveTo(0, -18); ctx.lineTo(4, -13); ctx.stroke();
  ctx.restore();
}
function drawNotes(t) {
  { const [x, y] = scr(HERO.pot2, 20, -120, t); note(t, 1.0, 8.0, x, y, x + 70, y - 150, 'a shelf of whole pots'); }
  { const [x, y] = scr(HERO.cracked, 0, -60, t); note(t, 5.0, 9.5, x, y, x + 110, y - 140, 'the crack'); }
  { const [x, y] = scr(HERO.cracked, 10, -100, t); note(t, 11.0, 15.5, x, y, x + 120, y - 130, 'light gets in here'); }
  { const [x, y] = scr(HERO.mended, 0, -100, t); note(t, 18.0, 23.5, x, y, x + 110, y - 140, 'gold in the seam'); }
  { const [x, y] = scr(HERO.sproutPot, 0, -160, t); note(t, 25.0, 31.0, x, y, x + 100, y - 130, 'it holds water again'); }
  { const [x, y] = scr(HERO.compost, 0, -70, t); note(t, 33.0, 40.0, x, y, x + 110, y - 140, 'fallen leaves  ·  compost'); }
  { const [x, y] = scr(HERO.tree, 90, 0, t); note(t, 42.0, 46.5, x + 4, y - 16, x + 70, y - 110, 'a person, for scale', { size: 26 }); }
  { const [x, y] = scr(HERO.tree, 10, -500, t); note(t, 43.0, 46.5, x + 14, y, x + 150, y - 60, 'a tree, fed by failure'); }
  // garden layers (demo-style, t 46-52)
  if (t > 46 && t < 52) {
    const f = 1 - ss(seg(t, 51.4, 52)); ctx.globalAlpha = f;
    const X = 92, lv = [['canopy', 500, 46.2], ['understorey', 900, 46.8], ['forest floor', 1300, 47.4]];
    const lp = seg(t, 46, 47); ctx.strokeStyle = rgba(INK, .7); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(X, 470); ctx.lineTo(X, lerp(470, 1330, eo(lp))); ctx.stroke();
    for (const [txt, y, t0] of lv) { const q = seg(t, t0, t0 + .5); if (q <= 0) continue; ctx.beginPath(); ctx.moveTo(X - 8, y); ctx.lineTo(X + 8 * eo(q), y); ctx.stroke(); hand(txt, X + 18, y, seg(t, t0, t0 + 1), { size: 30 }); }
    ctx.globalAlpha = 1;
  }
  // dimension line for the tall tree
  if (t > 43 && t < 47) {
    const f = 1 - ss(seg(t, 46.5, 47)), [x, y] = scr(HERO.tree, 150, 0, t), topY = y + HERO.tree.g.top;
    const drawTo = Math.max(topY, lerp(y, topY, eo(seg(t, 43, 46.5))));
    ctx.globalAlpha = f; ctx.strokeStyle = rgba(INK, .7); ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, drawTo); ctx.moveTo(x - 10, y); ctx.lineTo(x + 10, y); if (drawTo <= topY + 1) { ctx.moveTo(x - 10, topY); ctx.lineTo(x + 10, topY); } ctx.stroke();
    const labY = clamp((y + drawTo) / 2, 140, 900);
    hand('≈ 12 m', x + 20, labY, seg(t, 44.5, 45.5), { size: 40, w: 600 });
    ctx.globalAlpha = 1;
  }
  // dimension line for the mended pot (≈ 30 cm)
  if (t > 18 && t < 23) {
    const f = 1 - ss(seg(t, 22.5, 23)), [x, y] = scr(HERO.mended, -110, 0, t), topY = y + HERO.mended.g.top;
    const drawTo = Math.max(topY, lerp(y, topY, eo(seg(t, 18, 21.5))));
    ctx.globalAlpha = f; ctx.strokeStyle = rgba(INK, .7); ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, drawTo); ctx.moveTo(x - 10, y); ctx.lineTo(x + 10, y); if (drawTo <= topY + 1) { ctx.moveTo(x - 10, topY); ctx.lineTo(x + 10, topY); } ctx.stroke();
    const labY = clamp((y + drawTo) / 2, 140, 900);
    hand('≈ 30 cm', x + 20, labY, seg(t, 19.5, 20.5), { size: 34, w: 600 });
    ctx.globalAlpha = 1;
  }
  // measured gauge: SEAMS MENDED, counting 0 -> 7 as the gold seams paint in
  const ga = ss(seg(t, 17, 18.5)) * (1 - ss(seg(t, 50, 52)));
  if (ga > 0) {
    const n = Math.floor(clamp((t - 17.5) / 6.5, 0, 1) * 7);
    ctx.save(); ctx.globalAlpha = ga; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = '400 20px "IBM Plex Mono"'; ctx.fillStyle = rgba(INK, .75);
    ctx.fillText('S E A M S   M E N D E D', 60, 130);
    ctx.font = '500 58px "Cormorant Garamond"'; ctx.fillStyle = INK;
    ctx.fillText(n + ' / 7', 60, 180);
    ctx.strokeStyle = rgba('#c9a227', .9); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(60, 215); ctx.lineTo(300, 215); ctx.stroke();
    ctx.fillStyle = '#c9a227'; ctx.beginPath(); ctx.arc(60 + 240 * clamp((t - 17.5) / 6.5, 0, 1), 215, 7, 0, 7); ctx.fill();
    ctx.font = '400 18px "IBM Plex Mono"'; ctx.fillStyle = rgba(INK, .6);
    ctx.fillText('CRACKED', 60, 245); ctx.fillText('MENDED', 210, 245);
    ctx.restore();
  }
}

// ---------- per-word subtitles ----------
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
  drawPlants('main', t, cx, cy, (pl, X, Y, sk, p) => {
    if (pl === HERO.tree) { ctx.setTransform(1, 0, 0, 1, X, Y); tinyHuman(90, 0); }
    if (pl === HERO.cracked && pl.g.crack) {
      const cp = ss(seg(t, 1.0, 1.6)); if (cp > 0) { ctx.setTransform(1, 0, sk, 1, X, Y); drawList(ctx, pl.g.crack, cp); }
    }
    if (pl === HERO.mended && pl.g.seams) {
      ctx.setTransform(1, 0, sk, 1, X, Y);
      pl.g.seams.forEach((s, k) => { const sp = ss(seg(t, 17.5 + k * 0.9, 18.4 + k * 0.9)); if (sp > 0) drawS(ctx, s, sp); });
    }
    if (pl === HERO.sproutPot && pl.g.sprout) {
      const h = pl.g.h;
      const wp = ss(seg(t, 23.5, 25)) * (1 - ss(seg(t, 28, 29)));
      if (wp > 0) {
        ctx.setTransform(1, 0, 0, 1, X, Y);
        ctx.beginPath(); ctx.ellipse(0, -h - 24, 42 * wp, 10 * wp, 0, 0, 7); ctx.fillStyle = rgba('#5a8fb0', .3 * wp); ctx.fill();
        for (let k = 0; k < 3; k++) { const dy = ((t * 300 + k * 40) % 60); ctx.beginPath(); ctx.ellipse(-14 + k * 14, -h - 18 + dy * wp, 3.5, 5, 0, 0, 7); ctx.fillStyle = rgba('#3f7fa8', .85 * wp); ctx.fill(); }
      }
      const sp = ss(seg(t, 24.5, 30)); if (sp > 0) { ctx.setTransform(1, 0, sk, 1, X, Y - h); drawList(ctx, pl.g.sprout.S, sp); }
    }
  });
  butterflies(t);
  birds(t);
  drawPlants('fg', t, cx, cy);
  drawDrizzle(t, cx);
  fallingLeaves(t, cx);
  drawNotes(t);
}
