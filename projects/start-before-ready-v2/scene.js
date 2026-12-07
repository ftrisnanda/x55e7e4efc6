// Start Before You're Ready — v2 picture rebuild (Watercolor Brush, 1080x1920, 60 s)
// PICTURE ONLY: story, script, VO, music and mix are v1's (unchanged).
// The v1 picture was too sparse (one boat, flat washes, empty paper). v2 is
// rebuilt on the demo's world-building grammar (technique only — sea-journey
// story, NOT rainforest): a wide continuous coastal world in 5 zones, 4
// parallax layers all populated, hundreds of objects, wash strips, ground
// texture, clouds, sun, mist, gulls, fish, foam, hand notes + measured labels.
// Same approach as film 2's rebuild (374 plants). Palette still travels pale
// paper -> blue-grey -> blue-green sea (palette as data, v1 §1).
const DUR = 60; window.DUR = DUR;
// id, start, duration, English (v1 VO table, unchanged — durations are the
// real Kokoro durations from dur.json).
const VO = [
  ['v01', 0.0, 1.572, "You've been waiting to feel ready."],
  ['v02', 3.5, 5.203, 'Waiting for the perfect moment, the right skills, the perfect plan, the perfect you.'],
  ['v03', 9.5, 5.163, 'But ready never arrives. It is not a feeling you wait for. It is a decision you make.'],
  ['v04', 17.0, 6.443, 'So make one imperfect stroke. Then another. The page does not need perfect. It needs a beginning.'],
  ['v05', 24.0, 5.611, 'Look at the little boat. It was never waiting for calm water. It was waiting for you to push off.'],
  ['v06', 32.5, 5.322, 'It will wobble. The wind will argue. The shore will call you back. Keep steering anyway.'],
  ['v07', 41.0, 5.778, 'Every sailor you admire once left the shore afraid, and unfinished, and far from ready.'],
  ['v08', 51.0, 4.875, "So start before you're ready. The sea will teach you the rest, one wave at a time."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 }, { t: 5.5, type: 'pencil' },
  { t: 10.0, type: 'water' }, { t: 11.0, type: 'brush', d: 2.0 },
  { t: 17.0, type: 'brush', d: 2.0 }, { t: 19.0, type: 'pencil' },
  { t: 26.0, type: 'brush', d: 2.0 }, { t: 27.0, type: 'push' },
  { t: 28.5, type: 'pencil' }, { t: 35.0, type: 'gull' },
  { t: 38.0, type: 'gull' }, { t: 41.0, type: 'brush', d: 2.4 },
  { t: 44.0, type: 'gull' }, { t: 50.0, type: 'sail' },
  { t: 58.5, type: 'page' },
];

// ---------- timeline / layers / zones (demo structure, coastal values) ----------
const LAY = {
  far: { par: .25, gy: 950, sc: .38, alpha: .5 },
  mid: { par: .55, gy: 1100, sc: .62, alpha: .78 },
  main: { par: 1, gy: 1250, sc: 1, alpha: 1 },
  fg: { par: 1.55, gy: 1650, sc: 1.75, alpha: .95 },
};
const ZONES = [['paper', -1600, 400], ['shore', 400, 1800], ['shallows', 1800, 3400], ['open-sea', 3400, 5600], ['horizon', 5600, 8000]];
const zoneOf = wx => { for (const z of ZONES) if (wx < z[2]) return z[0]; return 'horizon'; };
const zoneJit = (wx, w = 240) => zoneOf(wx + rnd(-w, w));
// camera follows the hero boat: boat waits at wx 700 until t=26, then sails
// to wx 6700 by t=56; after t=32 the camera tracks boatWx - 150 so the boat
// stays near screen centre (690) instead of outrunning the camera.
const boatWx = t => 700 + 6000 * eio(seg(t, 26, 56));
const shoreCam = monotone([[0, 500], [10, 600], [16, 700], [22, 780], [26, 800], [32, 800], [60, 800]]);
const camXf = t => lerp(shoreCam(t), boatWx(t) - 150, ss(seg(t, 26, 32)));
const camYf = t => -160 * (eio(seg(t, 41, 45)) - eio(seg(t, 48, 51)));
const REV = t => lerp(-300, 1650, eio(seg(t, 0.5, 4)));

// ---------- world ----------
const PL = { far: [], mid: [], main: [], fg: [] };
const HERO = {};
const CLOUDS = [];
// --- custom sea generators (local coords, origin = waterline / ground, y up) ---
function sailboat(sc, sail) {
  const S = [];
  const sailCol = sail || pick(['#c8442a', '#c8442a', '#d97a6b', '#3f7fa8']);
  S.push(mk(qcurve(-42 * sc, 0, 42 * sc, 0, 14 * sc, 6), 10 * sc, '#5f7486', { prof: 'leaf', nb: 2, a: .8 }));
  S.push(mk(qcurve(0, 0, 0, -70 * sc, 2, 4), 2.5 * sc, INK2, { prof: 'even', nb: 0, a: .8 }));
  S.push(mk(qcurve(2 * sc, -66 * sc, 34 * sc, -8 * sc, 8, 5), 12 * sc, sailCol, { prof: 'leaf', nb: 0, a: .8 }));
  S.push(mk(qcurve(-2 * sc, -60 * sc, -26 * sc, -8 * sc, -6, 5), 9 * sc, '#e8dcc8', { prof: 'leaf', nb: 0, a: .85 }));
  return { S };
}
function buoy(sc) {
  const S = [];
  S.push(mk(qcurve(-10 * sc, 0, 10 * sc, 0, -4 * sc, 6), 12 * sc, '#c8442a', { prof: 'leaf', nb: 0, a: .85 }));
  S.push(mk(qcurve(-7 * sc, -12 * sc, 7 * sc, -12 * sc, 0, 4), 4 * sc, '#e8dcc8', { prof: 'even', nb: 0, a: .8 }));
  S.push(mk(qcurve(0, -14 * sc, 0, -26 * sc, 0, 4), 3 * sc, INK2, { prof: 'even', nb: 0, a: .7 }));
  return { S };
}
function wavecrest(sc) {
  const S = [];
  const L = rnd(40, 90) * sc;
  S.push(mk(qcurve(-L, 0, L, rnd(-4, 4), rnd(-6, 6), 10), rnd(2.5, 4) * sc, pick(['#8aa8b8', '#7d93a0', '#a8c0c8']), { prof: 'even', nb: 0, a: .55 }));
  S.push(mk(qcurve(-L * .6, 6, L * .5, 4, 0, 8), 2 * sc, '#e8f0f0', { prof: 'even', nb: 0, a: .4 }));
  return { S };
}
function reed(sc) {
  const S = [];
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + rnd(-.45, .45), len = rnd(50, 110) * sc;
    S.push(mk(polar(rnd(-8, 8) * sc, 0, a, len, rnd(-6, 6), 6), rnd(2, 3.5) * sc, pick(['#5f8a5a', '#6b8466', '#7f9677']), { prof: 'tip', nb: 0, a: .8 }));
  }
  return { S };
}
function rock(sc) {
  const S = [];
  S.push(mk(qcurve(-30 * sc, 4, 30 * sc, 2, -8 * sc, 8), 16 * sc, pick(['#b0a284', '#9a938a', '#c9b183']), { prof: 'leaf', nb: 2, a: .6 }));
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
  // hero objects: the waiting boat's shore, a headland tree, a dune anchor
  HERO.dune = add('main', 300, spinifex, 1.7, { dy: 16, sway: .02 });
  HERO.headland = add('main', 1200, gum, 1.25, { dy: 4, sway: .006 });
  HERO.shoreTree = add('main', 1500, gum, 1.0, { dy: 8, sway: .006 });
  HERO.farBoat = add('main', 4600, sailboat, 1.1, { dy: 6, sway: .01 });
  HERO.horizonBoat = add('main', 6400, sailboat, 1.0, { dy: 2, args: ['#3f7fa8'] });
  // the hero boat itself (painted stroke by stroke, v1 sprite) — built here,
  // drawn in drawWorld at the sailing boatWx(t) so it moves with the camera.
  HERO.boat = [];
  HERO.boat.push(mk(qcurve(-150, -6, 150, -6, 60, 12), 34, '#5f7486', { prof: 'leaf', nb: 4, a: .8 }));
  HERO.boat.push(mk(qcurve(-150, -6, 150, -6, 60, 12), 30, '#6d8296', { prof: 'leaf', nb: 3, a: .55 }));
  HERO.boat.push(mk(qcurve(-148, -14, 148, -14, 40, 10), 4, INK2, { prof: 'even', nb: 0, a: .6 }));
  HERO.boat.push(mk(qcurve(0, -10, 0, -270, 6, 8), 7, INK2, { prof: 'tip', nb: 0, a: .9 }));
  HERO.boat.push(mk(qcurve(8, -250, 130, -30, 30, 10), 46, '#c8442a', { prof: 'leaf', nb: 3, a: .78 }));
  HERO.boat.push(mk(qcurve(8, -250, 130, -30, 30, 10), 34, '#d97a6b', { prof: 'leaf', nb: 2, a: .55 }));
  HERO.boat.push(mk(qcurve(-6, -240, -110, -30, -20, 8), 30, '#e8dcc8', { prof: 'leaf', nb: 2, a: .85 }));
  HERO.boat.push(mk(qcurve(0, -270, 44, -258, 6, 5), 12, '#c8442a', { prof: 'leaf', nb: 0, a: .9 }));
  HERO.boatSpr = sprite(HERO.boat);
  HERO.outline = [
    mk(qcurve(-150, -6, 150, -6, 60, 12), 5, INK2, { prof: 'even', nb: 0, a: .85 }),
    mk(qcurve(0, -10, 0, -270, 6, 8), 5, INK2, { prof: 'even', nb: 0, a: .85 }),
    mk(qcurve(8, -250, 130, -30, 30, 8), 4, INK2, { prof: 'even', nb: 0, a: .8 }),
  ];
  HERO.outlineSpr = sprite(HERO.outline);
  HERO.first = [mk(qcurve(180, 700, 900, 670, -14, 16), 10, '#3f7fa8', { prof: 'brush', nb: 6, a: .85 })];
  HERO.firstSpr = sprite(HERO.first);
  HERO.refl = [mk(qcurve(-120, 22, 120, 22, 10, 8), 10, '#7d93a0', { prof: 'even', nb: 0, a: .28 })];
  HERO.reflSpr = sprite(HERO.refl);
  HERO.gull = [
    mk(qcurve(-26, 0, 0, -12, 0, 4), 3, INK, { prof: 'even', nb: 0, a: .8 }),
    mk(qcurve(0, -12, 26, 0, 0, 4), 3, INK, { prof: 'even', nb: 0, a: .8 }),
  ];
  HERO.gullSpr = sprite(HERO.gull);

  const heroX = [300, 1200, 1500, 4600, 6400];
  const nearHero = (wx, d) => heroX.some(h => Math.abs(h - wx) < d);
  // main layer: shore plants, then boats + buoys + wave crests on the water
  for (let wx = -1300; wx < 8000;) {
    const z = zoneJit(wx);
    if (z === 'paper') { if (!nearHero(wx, 110)) add('main', wx, rnd() < .2 ? wattle : rnd() < .5 ? spinifex : tussock, rnd(.6, 1.2), { sway: .02 }); wx += rnd(120, 250); }
    else if (z === 'shore') { if (!nearHero(wx, 140) && Math.abs(wx - 700) > 220) add('main', wx, gum, rnd(.85, 1.2), { sway: .006 }); for (let k = 0; k < 4; k++) add('main', wx + rnd(20, 240), tussock, rnd(.8, 1.2), { sway: .03 }); wx += rnd(220, 330); }
    else if (z === 'shallows') { const r = rnd(); if (r < .4) add('main', wx, sailboat, rnd(.7, 1.0), { sway: .01 }); else if (r < .65) add('main', wx, buoy, rnd(.8, 1.1), { sway: .02 }); else add('main', wx, wavecrest, rnd(.8, 1.3), { sway: .01 }); wx += rnd(130, 190); }
    else if (z === 'open-sea') { const r = rnd(); if (r < .55) add('main', wx, sailboat, rnd(.8, 1.15), { sway: .01 }); else if (r < .7) add('main', wx, buoy, rnd(.8, 1.1), { sway: .02 }); else add('main', wx, wavecrest, rnd(.9, 1.4), { sway: .01 }); for (let k = 0; k < 2; k++) add('main', wx + rnd(20, 200), wavecrest, rnd(.8, 1.2), { sway: .01 }); wx += rnd(130, 190); }
    else { const r = rnd(); if (Math.abs(wx - 6400) > 110) add('main', wx, r < .6 ? sailboat : wavecrest, rnd(.85, 1.15), { sway: .01 }); if (rnd() < .5) add('main', wx + rnd(0, 120), buoy, rnd(.8, 1.1), { sway: .02 }); wx += rnd(70, 110); }
  }
  // midground: coastal trees on land, mid-size boats on the water
  for (let wx = -1300; wx < 8000;) {
    const z = zoneJit(wx, 300);
    if (z === 'paper') { add('mid', wx, rnd() < .25 ? wattle : spinifex, rnd(.5, .9)); wx += rnd(140, 280); }
    else if (z === 'shore') { if (Math.abs(wx - 950) > 250) { add('mid', wx, rnd() < .7 ? gum : shrub, rnd(.6, .9)); if (rnd() < .6) add('mid', wx + 60, tussock, .8); } wx += rnd(130, 210); }
    else if (z === 'shallows') { add('mid', wx, rnd() < .6 ? sailboat : buoy, rnd(.55, .8)); wx += rnd(130, 210); }
    else if (z === 'open-sea') { add('mid', wx, rnd() < .7 ? sailboat : wavecrest, rnd(.55, .8)); if (rnd() < .6) add('mid', wx + 60, wavecrest, .8); wx += rnd(110, 170); }
    else { add('mid', wx, rnd() < .8 ? sailboat : wavecrest, rnd(.7, .95)); add('mid', wx + rnd(0, 60), buoy, rnd(.8, 1.1)); wx += rnd(60, 100); }
  }
  // background: headland treeline on land, distant boats on the water
  for (let wx = 400; wx < 8000;) {
    const z = zoneJit(wx, 300);
    const cols = z === 'shore' ? COL.gum : z === 'shallows' ? COL.gum : z === 'open-sea' ? COL.ash : COL.rain;
    if (z === 'paper' || z === 'shore') add('far', wx, farTree, rnd(.8, 1.2), { args: [cols, z === 'shore' ? 1.8 : 1], dy: rnd(-40, 0) + ridgeFar(wx) });
    else add('far', wx, sailboat, rnd(.5, .8), { args: [pick(['#c8442a', '#3f7fa8'])], dy: rnd(-40, 0) + ridgeFar(wx) });
    wx += z === 'shore' ? rnd(160, 300) : z === 'shallows' ? rnd(200, 380) : rnd(110, 190);
  }
  // foreground: reeds, dune grass, rocks along the bottom of the frame
  for (let wx = -800; wx < 8000;) {
    const z = zoneJit(wx, 200);
    const gen = z === 'paper' || z === 'shore' ? (rnd() < .6 ? reed : tussock) : rnd() < .5 ? reed : rock;
    add('fg', wx, gen, rnd(.8, 1.2), { sway: .02, dy: rnd(0, 40) });
    wx += rnd(300, 500);
  }
  for (const k in PL) PL[k].sort((a, b) => a.dy - b.dy);
  // clouds in the sky (~20)
  for (let wx = -500; wx < 8000;) {
    const z = zoneOf(wx);
    CLOUDS.push({ wx, xl: wx * .2, y: rnd(130, 360), g: cloud(rnd(.7, 1.2), z === 'horizon' || z === 'open-sea' ? '#9aa9ae' : '#b6c0c0') });
    wx += z === 'horizon' || z === 'open-sea' ? rnd(350, 650) : rnd(600, 1100);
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
const FAR_AMP = { paper: 14, shore: 55, shallows: 45, 'open-sea': 190, horizon: 110 };
const MID_AMP = { paper: 8, shore: 22, shallows: 26, 'open-sea': 55, horizon: 40 };
const ridgeFar = wx => -ampAt(wx, FAR_AMP) * (fbm(wx / 900) * .75 + fbm(wx / 260 + 9) * .35);
const ridgeMid = wx => -ampAt(wx, MID_AMP) * (fbm(wx / 600 + 3) * .8 + fbm(wx / 180 + 5) * .3);
const ZCOL = {
  far: { paper: '#dcae8e', shore: '#c89b8c', shallows: '#bdb99c', 'open-sea': '#9fb1b8', horizon: '#9ab19f' },
  far2: { paper: '#e6c6ab', shore: '#d9b8ab', shallows: '#d3cfb6', 'open-sea': '#bfcbcf', horizon: '#bccbbe' },
  mid: { paper: '#dba47e', shore: '#d0ae80', shallows: '#a8c0c8', 'open-sea': '#7fa3b0', horizon: '#6f9a8e' },
  ground: { paper: '#e8d9b0', shore: '#dccb92', shallows: '#b9c4c2', 'open-sea': '#7fa3b0', horizon: '#6f9a8e' },
  sky: { paper: '#f0d6b8', shore: '#efdcc6', shallows: '#ece2cd', 'open-sea': '#cfdfe0', horizon: '#cfe0d8' },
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
  // background: two layers of headland hills
  const F = STRIP.far = mkStrip(.25, 200, 1400, -6000), gF = LAY.far.gy;
  for (const [band, dy, a] of [['far2', -40, .5], ['far', 0, .62]]) {
    const pts = []; for (let wx = -6000; wx <= 12000; wx += 16) { pts.push([wx * .25, gF + dy + ridgeFar(wx + (band === 'far2' ? 3000 : 0)) * (band === 'far2' ? 1.3 : 1)]); }
    pts.push([12000 * .25, 1400], [-6000 * .25, 1400]);
    washPoly(F.c, pts, zoneGrad(F.c, .25, ZCOL[band], 0), a);
  }
  // midground sea surface
  const M = STRIP.mid = mkStrip(.55, 300, 1700, -4000), gM = LAY.mid.gy;
  { const pts = []; for (let wx = -4000; wx <= 8000; wx += 12) pts.push([wx * .55, gM + ridgeMid(wx)]); pts.push([8000 * .55, 1700], [-4000 * .55, 1700]); washPoly(M.c, pts, zoneGrad(M.c, .55, ZCOL.mid, 0), .5); }
  // distant treeline wall behind the horizon headland
  for (const [col, lift, a] of [['#8fab92', 250, .45], ['#5f8a68', 170, .5]]) {
    const pts = [];
    for (let wx = 5200; wx <= 8600; wx += 14) { const k = ss(seg(wx, 5500, 6200)); pts.push([wx * .55, gM - k * (lift + fbm(wx / 140 + lift) * 90 + Math.abs(Math.sin(wx / 55 + lift)) * 26)]); }
    pts.push([8600 * .55, gM + 10], [5200 * .55, gM + 10]); washPoly(M.c, pts, col, a, 3, 3);
  }
  for (let wx = 5600; wx < 8600; wx += rnd(10, 22)) { const k = ss(seg(wx, 5600, 6200)); if (rnd() > k) continue; const y = gM - rnd(20, 230) * k; drawS(M.c, mk(qcurve(wx * .55, y, wx * .55 + rnd(8, 16), y + rnd(-4, 4), 2, 4), rnd(7, 12), pick(COL.rain), { prof: 'leaf', nb: 0, a: .45 })); }
  // main-layer ground: shore sand -> sea surface
  const G = STRIP.ground = mkStrip(1, 1150, 1920), gG = LAY.main.gy;
  { const pts = []; for (let wx = -1600; wx <= 8000; wx += 20) pts.push([wx, gG + 2 + Math.sin(wx / 300) * 2]); pts.push([8000, 1920], [-1600, 1920]);
    const grad = zoneGrad(G.c, 1, ZCOL.ground, 0); washPoly(G.c, pts, grad, .5);
    const v = G.c.createLinearGradient(0, gG, 0, 1920); v.addColorStop(0, 'rgba(241,233,218,0)'); v.addColorStop(1, 'rgba(241,233,218,.35)'); G.c.fillStyle = v; G.c.fillRect(-1600, gG, 9600, 1920 - gG); }
  // ground texture: sand ripples on shore, wave dashes + foam on the sea
  for (let wx = -1500; wx < 7900;) {
    const z = zoneOf(wx), y = rnd(gG + 20, 1900);
    if (z === 'paper') { const L = rnd(80, 220); drawS(G.c, mk(qcurve(wx, y, wx + L, y + rnd(-6, 6), rnd(-10, 10), 10), rnd(2, 3.5), '#c07e57', { prof: 'leaf', nb: 0, a: .45 })); for (let k = 0; k < 3; k++) drawS(G.c, mk(polar(wx + k * 5, y + rnd(0, 30), -Math.PI / 2 + rnd(-.4, .4), rnd(8, 18), 2, 4), 2, pick(['#b98f5f', '#8f9a5a', '#c07e57']), { prof: 'tip', nb: 0, a: .55 })); wx += rnd(10, 30); }
    else if (z === 'shore') { drawS(G.c, mk(qcurve(wx, y, wx + rnd(20, 60), y, rnd(-4, 4), 5), rnd(2, 3), '#b98f5f', { prof: 'leaf', nb: 0, a: .4 })); for (let k = 0; k < 2; k++) drawS(G.c, mk(polar(wx + k * 4, y, -Math.PI / 2 + rnd(-.4, .4), rnd(10, 22), 2, 4), 2, pick(COL.gold), { prof: 'tip', nb: 0, a: .6 })); wx += rnd(14, 40); }
    else if (z === 'shallows') { drawS(G.c, mk(qcurve(wx, y, wx + rnd(30, 80), y + rnd(-4, 4), 2, 4), rnd(3, 5), pick(['#8aa8b8', '#a8c0c8', '#e8f0f0']), { prof: 'even', nb: 0, a: .5 })); wx += rnd(12, 34); }
    else { drawS(G.c, mk(qcurve(wx, y, wx + rnd(30, 90), y + rnd(-4, 4), 2, 4), rnd(3, 6), pick(['#7d93a0', '#8aa8b8', '#e8f0f0', '#a8c0c8']), { prof: 'even', nb: 0, a: .55 })); wx += rnd(8, 22); }
  }
}
const HORIZ = [];
function buildHorizon() {
  for (let wx = -1600; wx < 8000; wx += 620) {
    const pts = qcurve(wx, LAY.main.gy + rnd(-2, 2), wx + 660, LAY.main.gy + rnd(-2, 2), rnd(-3, 3), 24);
    const z = zoneOf(wx + 300);
    HORIZ.push({ wx, s: mk(pts, 5.2, z === 'paper' ? '#6e3a24' : z === 'shore' ? '#5b3b27' : INK2, { prof: 'even', nb: 5, a: .88, rough: .3 }) });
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

// ---------- moving life: gulls, leaping fish, drifting foam ----------
function gulls(t) {
  // distant gulls drifting over the shore while waiting (8-26 s)
  const ea = ss(seg(t, 8, 10)) * (1 - ss(seg(t, 24, 26)));
  if (ea > 0) {
    ctx.save(); ctx.globalAlpha = .5 * ea;
    for (let i = 0; i < 3; i++) {
      const gx = ((i * 420 + t * 20) % 1300) - 120, gy = 480 + i * 80 + Math.sin(t + i) * 12;
      ctx.save(); ctx.translate(gx, gy); ctx.scale(.7, .7); ctx.drawImage(HERO.gullSpr.cv, HERO.gullSpr.x0, HERO.gullSpr.y0); ctx.restore();
    }
    ctx.restore();
  }
  const a = ss(seg(t, 34, 36)) * (1 - ss(seg(t, 50, 54)));
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i < 12; i++) {
    const gx = ((i * 137 + t * 42) % 1400) - 160, gy = 420 + i * 46 + Math.sin(t * 1.3 + i * 2) * 18;
    ctx.save(); ctx.translate(gx, gy); ctx.drawImage(HERO.gullSpr.cv, HERO.gullSpr.x0, HERO.gullSpr.y0); ctx.restore();
  }
  ctx.restore();
}
function fish(t) {
  if (t < 41 || t > 50) return;
  for (let i = 0; i < 8; i++) {
    const ph = ((t - 41 - i * 1.1) % 3.2 + 3.2) % 3.2;
    if (ph > 1.4) continue;
    const X = 140 + ((i * 173 + t * 30) % 800), Y = 1420 + Math.sin(t * .8 + i) * 60 - Math.sin(Math.PI * ph / 1.4) * 90;
    const s = .8 + hash(i) * .5;
    ctx.save(); ctx.translate(X, Y); ctx.scale(s, s); ctx.globalAlpha = .9;
    ctx.beginPath(); ctx.ellipse(0, 0, 16, 6, -.4, 0, 7); ctx.fillStyle = rgba('#5f7486', .9); ctx.fill();
    ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(26, -8); ctx.lineTo(26, 8); ctx.closePath(); ctx.fillStyle = rgba('#5f7486', .9); ctx.fill();
    ctx.restore();
  }
}
function foam(t) {
  if (t < 26) return;
  for (let i = 0; i < 40; i++) {
    const x = ((hash(i + 20) * 1200 + t * 18) % 1200) - 60, y = 1300 + ((hash(i + 7) * 500 + t * (30 + hash(i) * 40)) % 500);
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 2 + i) * .6);
    ctx.beginPath(); ctx.ellipse(0, 0, 7, 4, 0, 0, 7); ctx.fillStyle = rgba('#e8f0f0', .7); ctx.fill();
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
const boatScr = (t, dx = 0, dy = 0) => [540 + boatWx(t) - camXf(t) + dx, LAY.main.gy + camYf(t) + dy];
function drawNotes(t) {
  // v1 notes, kept, now anchored to the sailing boat
  { const [x, y] = boatScr(t, 0, 10); note(t, 5.5, 9.0, x, y, x + 100, y - 180, 'not yet', { size: 34 }); }
  note(t, 19.0, 23.5, 560, 700, 680, 920, 'one stroke', { size: 34 });
  { const [x, y] = boatScr(t, 160, -30); note(t, 28.5, 32.0, x, y, x + 60, y - 180, 'push off', { size: 34 }); }
  { const [x, y] = boatScr(t, 160, -260); note(t, 34.5, 40.0, x, y, x, y - 180, 'keep steering', { size: 32 }); }
  { const [x, y] = boatScr(t, 0, -20); note(t, 41.0, 46.0, x, y, x - 260, y - 200, 'the shore, behind you', { size: 30 }); }
  { const [x, y] = boatScr(t, 200, -100); note(t, 46.0, 50.5, x, y, x - 280, y - 190, 'once afraid, too', { size: 30 }); }
  // sea layers (demo-style, t 46-52)
  if (t > 46 && t < 52) {
    const f = 1 - ss(seg(t, 51.4, 52)); ctx.globalAlpha = f;
    const X = 92, lv = [['shore', 500, 46.2], ['shallows', 900, 46.8], ['open sea', 1300, 47.4]];
    const lp = seg(t, 46, 47); ctx.strokeStyle = rgba(INK, .7); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(X, 470); ctx.lineTo(X, lerp(470, 1330, eo(lp))); ctx.stroke();
    for (const [txt, y, t0] of lv) { const q = seg(t, t0, t0 + .5); if (q <= 0) continue; ctx.beginPath(); ctx.moveTo(X - 8, y); ctx.lineTo(X + 8 * eo(q), y); ctx.stroke(); hand(txt, X + 18, y, seg(t, t0, t0 + 1), { size: 30 }); }
    ctx.globalAlpha = 1;
  }
  // dimension line for the hero boat's mast
  if (t > 43 && t < 47) {
    const f = 1 - ss(seg(t, 46.5, 47)), [x, y] = boatScr(t, 150, 0), topY = y - 270;
    const drawTo = Math.max(topY, lerp(y, topY, eo(seg(t, 43, 46.5))));
    ctx.globalAlpha = f; ctx.strokeStyle = rgba(INK, .7); ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, drawTo); ctx.moveTo(x - 10, y); ctx.lineTo(x + 10, y); if (drawTo <= topY + 1) { ctx.moveTo(x - 10, topY); ctx.lineTo(x + 10, topY); } ctx.stroke();
    const labY = clamp((y + drawTo) / 2, 140, 900);
    hand('≈ 12 m', x + 20, labY, seg(t, 44.5, 45.5), { size: 40, w: 600 });
    ctx.globalAlpha = 1;
  }
  // measured gauge: READY? 0% -> 100% — a decision, not a feeling
  const ga = ss(seg(t, 17, 18.5)) * (1 - ss(seg(t, 50, 52)));
  if (ga > 0) {
    ctx.save(); ctx.globalAlpha = ga; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = '400 20px "IBM Plex Mono"'; ctx.fillStyle = rgba(INK, .75);
    ctx.fillText('R E A D Y ?', 60, 130);
    ctx.font = '500 58px "Cormorant Garamond"'; ctx.fillStyle = INK;
    ctx.fillText(Math.round(100 * clamp((t - 17) / 33)) + '%', 60, 180);
    ctx.strokeStyle = rgba('#3f7fa8', .9); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(60, 215); ctx.lineTo(300, 215); ctx.stroke();
    ctx.fillStyle = '#3f7fa8'; ctx.beginPath(); ctx.arc(60 + 240 * clamp((t - 17) / 33), 215, 7, 0, 7); ctx.fill();
    ctx.font = '400 18px "IBM Plex Mono"'; ctx.fillStyle = rgba(INK, .6);
    ctx.fillText('0%  A FEELING', 60, 245); ctx.fillText('100%  A DECISION', 215, 245);
    ctx.restore();
  }
}

// ---------- per-word subtitles (v1, unchanged) ----------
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
  // S1 the first stroke on the paper (screen space, fades once sailing)
  const fsP = seg(t, .5, 2.5), fsA = 1 - ss(seg(t, 26, 32));
  if (fsP > 0 && fsA > 0) {
    ctx.save(); ctx.globalAlpha = fsA;
    if (fsP < 1) drawList(ctx, HERO.first, fsP); else ctx.drawImage(HERO.firstSpr.cv, HERO.firstSpr.x0, HERO.firstSpr.y0);
    ctx.restore();
  }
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
  // the hero boat: unpainted outline while waiting, then paints in and sails
  const [bx, by] = boatScr(t);
  const outA = 1 - ss(seg(t, 17, 21));
  if (outA > 0) {
    // paper halo so the thin outline reads against the busy shore
    ctx.save(); ctx.globalAlpha = .2 * outA;
    ctx.beginPath(); ctx.ellipse(bx, by - 120, 300, 150, 0, 0, 7); ctx.fillStyle = PAPER; ctx.fill();
    ctx.restore();
    ctx.save(); ctx.globalAlpha = outA; ctx.translate(bx, by);
    ctx.drawImage(HERO.outlineSpr.cv, HERO.outlineSpr.x0, HERO.outlineSpr.y0);
    ctx.restore();
  }
  const boatP = seg(t, 17, 25);
  const bob = seg(t, 26, 60) * Math.sin(t * 1.4) * 6;
  const tilt = seg(t, 34, 36) * .06 * Math.sin(t * 1.1) + seg(t, 26, 60) * .02 * Math.sin(t * .9);
  if (boatP > 0) {
    ctx.save(); ctx.translate(bx, by + bob); ctx.rotate(tilt);
    const washA = clamp(boatP * 1.6 - .4);
    if (washA > 0) {
      ctx.save(); ctx.globalAlpha = .55 * washA;
      ctx.beginPath(); ctx.moveTo(10, -250); ctx.lineTo(150, -25); ctx.lineTo(10, -25); ctx.closePath();
      ctx.fillStyle = '#c8442a'; ctx.fill();
      ctx.beginPath(); ctx.moveTo(-8, -240); ctx.lineTo(-120, -30); ctx.lineTo(-8, -30); ctx.closePath();
      ctx.fillStyle = '#e8dcc8'; ctx.fill();
      ctx.restore();
    }
    if (boatP < 1) drawList(ctx, HERO.boat, boatP); else ctx.drawImage(HERO.boatSpr.cv, HERO.boatSpr.x0, HERO.boatSpr.y0);
    ctx.restore();
    ctx.save(); ctx.globalAlpha = .8 * seg(t, 26, 30); ctx.translate(bx, by + 22 + bob);
    ctx.drawImage(HERO.reflSpr.cv, HERO.reflSpr.x0, HERO.reflSpr.y0); ctx.restore();
  }
  gulls(t);
  fish(t);
  drawPlants('fg', t, cx, cy);
  foam(t);
  drawNotes(t);
}
