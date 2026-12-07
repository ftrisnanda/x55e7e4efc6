// Your Only Competition Is Yesterday's You — Watercolor Brush, vertical 1080x1920, 60 s
// WORLD-BUILDING: demo architecture (Follow the Rain) adapted to a twin-path garden story.
// A wide continuous garden world (-1600..8000) walked by the camera in 5 zones:
// fork -> twin paths -> steps -> climb -> hilltop. 4 parallax layers
// (far .25 / mid .55 / main 1 / fg 1.55), hundreds of plants, wash strips,
// ground texture, clouds, petals, butterflies, birds, hand notes +
// measured labels. Same element TYPES and COUNTS as the demo — different story:
// the same walker twice — yesterday (grey-blue, heavy pack, flat looping path)
// and today (warm amber, light pack, climbing steps) — meeting at a hilltop pond.
// NO demo story/characters/zones copied.
// Uses the demo's stroke engine (engine.js) and plant generators (plants.js)
// for technique only.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 3.876, 'Look at the two paths ahead of you. One of them belongs to yesterday.'],
  ['v02', 4.6, 4.407, "Yesterday's you walks it slowly, with a heavier pack, and a longer shadow."],
  ['v03', 10.2, 3.951, 'You are not racing the world. You are only racing the person you were.'],
  ['v04', 16.0, 5.982, 'So take one step further than yesterday. Then another. The path climbs, a little at a time.'],
  ['v05', 24.0, 4.747, "Yesterday's path stays flat. It loops back on itself, again and again."],
  ['v06', 32.0, 4.928, 'But yours climbs. One small step, then another, and the view begins to change.'],
  ['v07', 41.0, 5.688, 'At the top, the two of you meet. And today thanks yesterday, for every step that came before.'],
  ['v08', 51.0, 4.51, "Your only competition is yesterday's you. Walk past them, gently."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 5.5, type: 'pencil' }, { t: 10.0, type: 'brush', d: 2.0 },
  { t: 12.0, type: 'pencil' }, { t: 16.0, type: 'brush', d: 2.0 },
  { t: 17.5, type: 'step' }, { t: 18.4, type: 'step' }, { t: 19.3, type: 'step' },
  { t: 20.2, type: 'step' }, { t: 21.1, type: 'step' }, { t: 22.0, type: 'step' },
  { t: 22.9, type: 'step' }, { t: 24.0, type: 'brush', d: 2.0 },
  { t: 25.0, type: 'pencil' }, { t: 32.0, type: 'brush', d: 2.0 },
  { t: 38.0, type: 'birds' }, { t: 41.0, type: 'brush', d: 2.4 },
  { t: 42.0, type: 'water' }, { t: 50.0, type: 'bloom' }, { t: 58.5, type: 'page' },
];

// ---------- timeline / layers / zones (demo structure, twin-path values) ----------
const LAY = {
  far: { par: .25, gy: 900, sc: .38, alpha: .5 },
  mid: { par: .55, gy: 1050, sc: .62, alpha: .78 },
  main: { par: 1, gy: 1250, sc: 1, alpha: 1 },
  fg: { par: 1.55, gy: 1650, sc: 1.75, alpha: .95 },
};
const ZONES = [['fork', -1600, 800], ['twin', 800, 2600], ['steps', 2600, 4200], ['climb', 4200, 6000], ['hilltop', 6000, 8000]];
const zoneOf = wx => { for (const z of ZONES) if (wx < z[2]) return z[0]; return 'hilltop'; };
const zoneJit = (wx, w = 240) => zoneOf(wx + rnd(-w, w));
const camXf = monotone([[0, 400], [4, 400], [6, 700], [8, 1000], [10, 1050], [14, 1100], [16, 1150], [18, 1800], [20, 2200], [22, 2400], [24, 2400], [25, 2700], [26, 2900], [28, 3000], [30, 3100], [32, 3400], [34, 4000], [36, 4600], [38, 5000], [40, 5200], [41, 5200], [44, 5700], [47, 6100], [50, 6200], [51, 6200], [56, 6500], [60, 6700]]);
const camYf = t => -160 * (eio(seg(t, 32, 40)) - eio(seg(t, 48, 52)));
const REV = t => lerp(-300, 1650, eio(seg(t, 0.5, 4)));
// today's terrace rises 140 px as the steps are climbed (t 16-40)
const RISE = t => 140 * ss(seg(t, 16, 40));

// ---------- world ----------
const PL = { far: [], mid: [], main: [], fg: [] };
const HERO = {};
const CLOUDS = [];
function signpostPlant(sc) { // fork signpost: post + two arrow boards
  const S = [];
  S.push(mk(qcurve(-4 * sc, 0, 4 * sc, -190 * sc, 0, 8), 9 * sc, '#7a5a3a', { prof: 'even', nb: 0, a: .9 }));
  S.push(mk([[-95 * sc, -170 * sc], [0, -170 * sc], [0, -140 * sc], [-95 * sc, -140 * sc]], 5 * sc, '#5a4a34', { prof: 'even', nb: 0, a: .8 }));
  S.push(mk([[-95 * sc, -170 * sc], [-70 * sc, -155 * sc], [-95 * sc, -140 * sc]], 4 * sc, '#5a4a34', { prof: 'even', nb: 0, a: .8 }));
  S.push(mk([[0, -125 * sc], [95 * sc, -125 * sc], [95 * sc, -95 * sc], [0, -95 * sc]], 5 * sc, '#8a6a42', { prof: 'even', nb: 0, a: .8 }));
  S.push(mk([[95 * sc, -125 * sc], [70 * sc, -110 * sc], [95 * sc, -95 * sc]], 4 * sc, '#8a6a42', { prof: 'even', nb: 0, a: .8 }));
  return { S, top: -190 * sc };
}
function stepPlant(sc) { // one painted stone step slab
  const S = [];
  S.push(mk(qcurve(-70 * sc, 0, 70 * sc, 0, -8 * sc, 8), 16 * sc, pick(['#b8a67e', '#c9b892', '#a89a72']), { prof: 'leaf', nb: 0, a: .9 }));
  S.push(mk(qcurve(-70 * sc, -4, 70 * sc, -4, 0, 6), 4 * sc, '#8a7a58', { prof: 'even', nb: 0, a: .7 }));
  return { S };
}
function pondPlant(sc) { // hilltop pond: wide blue wash ellipse
  const S = [];
  for (let k = 0; k < 4; k++) S.push(mk(qcurve(-260 * sc + k * 10, -14 + k * 7, 260 * sc - k * 10, -14 + k * 7, -30 * sc, 10), 22 * sc, pick(['#7fa8c8', '#5a8fb0', '#9ab8cc']), { prof: 'leaf', nb: 0, a: .5 }));
  return { S, top: -40 * sc };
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
  HERO.fork = add('main', 400, signpostPlant, 1.1, { dy: 6, sway: .004 });
  HERO.steps = add('main', 3400, stepPlant, 1.3, { dy: -60, sway: 0 });
  HERO.step2 = add('main', 3900, stepPlant, 1.3, { dy: -110, sway: 0 });
  HERO.tree = add('main', 6200, rfTree, 1, { dy: 6, args: [{ emergent: true }] });
  HERO.hillTree = add('main', 7200, rfTree, 1.0, { dy: 2, args: [{ emergent: true }] });
  const heroX = [400, 3400, 3900, 6200, 7200];
  const nearHero = (wx, d) => heroX.some(h => Math.abs(h - wx) < d);
  for (let wx = -1300; wx < 8000;) {
    const z = zoneJit(wx);
    if (z === 'fork') { if (!nearHero(wx, 110)) { const r = rnd(); add('main', wx, r < .35 ? wattle : r < .6 ? tussock : r < .8 ? spinifex : saltbush, rnd(.6, 1.2), { sway: .01 }); } wx += rnd(120, 250); }
    else if (z === 'twin') { if (!nearHero(wx, 120)) { const r = rnd(); add('main', wx, r < .4 ? gum : r < .7 ? wattle : tussock, rnd(.75, 1.15), { sway: .008 }); for (let k = 0; k < 3; k++) add('main', wx + rnd(20, 200), tussock, rnd(.8, 1.2), { sway: .03 }); } wx += rnd(200, 320); }
    else if (z === 'steps') { if (!nearHero(wx, 130)) add('main', wx, gum, rnd(.85, 1.2), { sway: .006 }); for (let k = 0; k < 4; k++) add('main', wx + rnd(20, 240), tussock, rnd(.8, 1.2), { sway: .03 }); if (rnd() < .5) add('main', wx + rnd(0, 150), stepPlant, rnd(.9, 1.2), { dy: rnd(-120, -20) }); wx += rnd(200, 320); }
    else if (z === 'climb') { if (!nearHero(wx, 140)) add('main', wx, gum, rnd(.85, 1.2), { sway: .006 }); for (let k = 0; k < 4; k++) add('main', wx + rnd(20, 240), tussock, rnd(.8, 1.2), { sway: .03 }); wx += rnd(220, 330); }
    else {
      const r = rnd();
      if (Math.abs(wx - 7200) > 110) add('main', wx, r < .6 ? rfTree : r < .8 ? fanPalm : treeFern, rnd(.85, 1.15), { sway: .006, dy: rnd(0, 14) });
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
    if (z === 'fork') { add('mid', wx, rnd() < .4 ? wattle : spinifex, rnd(.5, .9)); wx += rnd(140, 280); }
    else if (z === 'twin') { add('mid', wx, rnd() < .7 ? gum : saltbush, rnd(.6, .9)); wx += rnd(110, 190); }
    else if (z === 'steps') { add('mid', wx, gum, rnd(.55, .8), { args: [.9] }); if (rnd() < .6) add('mid', wx + 60, tussock, .8); wx += rnd(130, 210); }
    else if (z === 'climb') { if (rnd() < .6) add('mid', wx, ash, rnd(.5, .6)); add('mid', wx + rnd(0, 80), treeFern, rnd(.7, .9)); wx += rnd(110, 170); }
    else { add('mid', wx, rnd() < .8 ? rfTree : fanPalm, rnd(.7, .95), { args: [{ noButt: true }] }); add('mid', wx + rnd(0, 60), shrub, rnd(.8, 1.1)); wx += rnd(60, 100); }
  }
  // background treeline
  for (let wx = 2000; wx < 8000;) {
    const z = zoneJit(wx, 300);
    const cols = z === 'twin' ? COL.mulga : z === 'steps' ? COL.gum : z === 'climb' ? COL.ash : COL.rain;
    if (z !== 'fork') add('far', wx, farTree, rnd(.8, 1.2), { args: [cols, z === 'hilltop' ? 1.8 : 1], dy: rnd(-40, 0) + ridgeFar(wx) });
    wx += z === 'steps' ? rnd(260, 520) : z === 'climb' ? rnd(160, 300) : rnd(110, 190);
  }
  // foreground
  for (let wx = -800; wx < 8000;) {
    const z = zoneJit(wx, 200);
    const gen = z === 'fork' ? spinifex : z === 'twin' ? tussock : z === 'steps' ? tussock : z === 'climb' ? tussock : groundFern;
    add('fg', wx, gen, rnd(.8, 1.2), { sway: .02, dy: rnd(0, 40) });
    wx += z === 'hilltop' ? rnd(180, 300) : rnd(250, 450);
  }
  for (const k in PL) PL[k].sort((a, b) => a.dy - b.dy);
  // clouds in the sky (~20)
  for (let wx = -500; wx < 8000;) {
    const z = zoneOf(wx);
    CLOUDS.push({ wx, xl: wx * .2, y: rnd(130, 360), g: cloud(rnd(.7, 1.2), z === 'hilltop' || z === 'climb' ? '#9aa9ae' : '#b6c0c0') });
    wx += z === 'hilltop' || z === 'climb' ? rnd(350, 650) : rnd(600, 1100);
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
const FAR_AMP = { fork: 14, twin: 30, steps: 55, climb: 110, hilltop: 190 };
const MID_AMP = { fork: 8, twin: 18, steps: 30, climb: 45, hilltop: 55 };
const ridgeFar = wx => -ampAt(wx, FAR_AMP) * (fbm(wx / 900) * .75 + fbm(wx / 260 + 9) * .35);
const ridgeMid = wx => -ampAt(wx, MID_AMP) * (fbm(wx / 600 + 3) * .8 + fbm(wx / 180 + 5) * .3);
const ZCOL = {
  far: { fork: '#dcae8e', twin: '#c89b8c', steps: '#bdb99c', climb: '#9fb1b8', hilltop: '#9ab19f' },
  far2: { fork: '#e6c6ab', twin: '#d9b8ab', steps: '#d3cfb6', climb: '#bfcbcf', hilltop: '#bccbbe' },
  mid: { fork: '#dba47e', twin: '#d0ae80', steps: '#cbc28f', climb: '#98aa8a', hilltop: '#6f8d6d' },
  ground: { fork: '#dda27a', twin: '#dbb584', steps: '#dccb92', climb: '#a7b48e', hilltop: '#6e8b69' },
  sky: { fork: '#f0d6b8', twin: '#efdcc6', steps: '#ece2cd', climb: '#dfe3dc', hilltop: '#dbe3d8' },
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
// today's terrace: rises in 7 steps of 20 px across the steps zone (wx 2600..4200)
const terraceH = wx => {
  if (wx < 2600) return 0;
  if (wx > 4200) return 140;
  return Math.floor((wx - 2600) / 230) * 20;
};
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
  // canopy wall behind the hilltop: layer upon layer of canopy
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
  // today's terrace: warm raised path from the fork to the hilltop, stepped up
  { const pts = [];
    for (let wx = 800; wx <= 8000; wx += 40) pts.push([wx, gG - terraceH(wx)]);
    pts.push([8000, gG + 40], [800, gG + 40]);
    washPoly(G.c, pts, '#cbb98a', .55);
    // dark top edge along the stepped terrace so the raised path reads as solid ground
    G.c.beginPath();
    for (let wx = 800; wx <= 8000; wx += 40) { const y = gG - terraceH(wx); wx === 800 ? G.c.moveTo(wx, y) : G.c.lineTo(wx, y); }
    G.c.strokeStyle = 'rgba(122,106,66,.75)'; G.c.lineWidth = 4; G.c.stroke();
  }
  // ground texture: hundreds of small strokes per zone (grass / petals / leaf litter)
  for (let wx = -1500; wx < 7900;) {
    const z = zoneOf(wx), y = rnd(gG + 20, 1900);
    if (z === 'fork') { const L = rnd(80, 220); drawS(G.c, mk(qcurve(wx, y, wx + L, y + rnd(-6, 6), rnd(-10, 10), 10), rnd(2, 3.5), '#c07e57', { prof: 'leaf', nb: 0, a: .45 })); for (let k = 0; k < 3; k++) drawS(G.c, mk(polar(wx + k * 5, y + rnd(0, 30), -Math.PI / 2 + rnd(-.4, .4), rnd(8, 18), 2, 4), 2, pick(['#b98f5f', '#8f9a5a', '#c07e57']), { prof: 'tip', nb: 0, a: .55 })); wx += rnd(10, 30); }
    else if (z === 'twin') { for (let k = 0; k < 3; k++) drawS(G.c, mk(polar(wx + k * 4, y, -Math.PI / 2 + rnd(-.4, .4), rnd(10, 22), 2, 4), 2, pick(COL.gold), { prof: 'tip', nb: 0, a: .6 })); drawS(G.c, mk(qcurve(wx, y, wx + rnd(8, 18), y + rnd(-4, 4), 2, 4), rnd(4, 6), pick(['#7f9268', '#6f835c']), { prof: 'leaf', nb: 0, a: .5 })); wx += rnd(8, 22); }
    else if (z === 'steps') { drawS(G.c, mk(qcurve(wx, y, wx + rnd(10, 25), y + rnd(-3, 3), 2, 4), rnd(2, 3), '#b98f5f', { prof: 'leaf', nb: 0, a: .4 })); drawS(G.c, mk(polar(wx, y, -Math.PI / 2 + rnd(-.4, .4), rnd(6, 14), 2, 4), 2, pick(['#d4af37', '#c9a227']), { prof: 'tip', nb: 0, a: .6 })); wx += rnd(12, 30); }
    else if (z === 'climb') { for (let k = 0; k < 4; k++) drawS(G.c, mk(polar(wx + k * 4, y, -Math.PI / 2 + rnd(-.4, .4), rnd(10, 22), 2, 4), 2, pick(COL.gold), { prof: 'tip', nb: 0, a: .6 })); drawS(G.c, mk(qcurve(wx, y + rnd(0, 20), wx + rnd(8, 18), y + rnd(-4, 4), 2, 4), rnd(4, 6), pick(['#7f9268', '#6f835c']), { prof: 'leaf', nb: 0, a: .5 })); wx += rnd(8, 22); }
    else { drawS(G.c, mk(qcurve(wx, y, wx + rnd(8, 20), y + rnd(-4, 4), 2, 4), rnd(5, 8), pick(['#e88a7a', '#ecc24a', '#8a6a3a', '#6f835c']), { prof: 'leaf', nb: 0, a: .55 })); wx += rnd(8, 22); }
  }
}
const HORIZ = [];
function buildHorizon() {
  for (let wx = -1600; wx < 8000; wx += 620) {
    const pts = qcurve(wx, LAY.main.gy + rnd(-2, 2), wx + 660, LAY.main.gy + rnd(-2, 2), rnd(-3, 3), 24);
    const z = zoneOf(wx + 300);
    HORIZ.push({ wx, s: mk(pts, 5.2, z === 'fork' ? '#6e3a24' : z === 'twin' ? '#5b3b27' : INK2, { prof: 'even', nb: 5, a: .88, rough: .3 }) });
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

// ---------- the two walkers (drawn procedurally each frame: leg swing + bob) ----------
// Yesterday: grey-blue, heavy pack, hunched, slow (1.1 Hz). Today: warm amber,
// light pack, upright, quicker (1.6 Hz). Both walk in place in screen space while
// the world dollies past them, so they are visible side by side in every
// comparison beat. Yesterday stays on the low flat path; today rises with the
// terrace (RISE(t)) and with the camera lift (cy).
function drawWalker(X, Y, t, o) {
  const ph = t * o.freq * Math.PI * 2 + o.phase;
  const sw = Math.sin(ph), sw2 = Math.sin(ph + Math.PI);
  const bob = Math.abs(Math.cos(ph)) * 5;
  const lean = o.lean;
  ctx.save(); ctx.translate(X, Y - bob); ctx.rotate(lean);
  // long shadow, stretched for yesterday
  ctx.save(); ctx.translate(0, bob); ctx.rotate(-lean);
  ctx.beginPath(); ctx.ellipse(o.shadowDx, 4, 52 * o.shadowLen, 9, 0, 0, 7); ctx.fillStyle = rgba('#5a4a34', .22); ctx.fill();
  ctx.restore();
  const leg = (s, col) => {
    const fx = s * 16, fy = -Math.max(0, Math.cos(ph * (s > 0 ? 1 : 1))) * 0; // feet lift via knee below
    const lift = s > 0 ? Math.max(0, sw) * 14 : Math.max(0, sw2) * 14;
    drawS(ctx, mk(qcurve(0, -52, fx * .5, -26, 0, 4), 7, col, { prof: 'even', nb: 0 }));
    drawS(ctx, mk(qcurve(fx * .5, -26, fx, -lift, 0, 4), 6, col, { prof: 'even', nb: 0 }));
    ctx.beginPath(); ctx.ellipse(fx, -lift, 7, 4, 0, 0, 7); ctx.fillStyle = rgba(col, .9); ctx.fill();
  };
  leg(-1, o.legDark); leg(1, o.leg);
  // cloak body
  drawS(ctx, mk(qcurve(-18, -118, 20, -118, 0, 8), 36, o.body, { prof: 'leaf', nb: 0, a: .92 }));
  drawS(ctx, mk(qcurve(-14, -118, -20, -52, 4, 8), 8, o.bodyDark, { prof: 'even', nb: 0, a: .8 }));
  drawS(ctx, mk(qcurve(16, -118, 22, -52, -4, 8), 8, o.bodyDark, { prof: 'even', nb: 0, a: .8 }));
  // arm swinging with the walk
  const armSw = sw * 10;
  drawS(ctx, mk(qcurve(8, -108, 20 + armSw, -72, 4, 4), 6, o.bodyDark, { prof: 'even', nb: 0 }));
  // heavy / light pack on the back
  ctx.save(); ctx.translate(-26, -110);
  ctx.beginPath(); ctx.ellipse(0, 0, o.packW, o.packH, -.15, 0, 7); ctx.fillStyle = rgba(o.pack, .92); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -o.packH * .4, o.packW * .7, o.packH * .45, -.15, 0, 7); ctx.fillStyle = rgba(o.packDark, .8); ctx.fill();
  ctx.restore();
  // head + hat
  ctx.beginPath(); ctx.arc(2, -136, 13, 0, 7); ctx.fillStyle = rgba('#e8c9a0', .95); ctx.fill();
  drawS(ctx, mk(qcurve(-12, -146, 16, -146, 0, 6), 5, o.hat, { prof: 'even', nb: 0 }));
  ctx.beginPath(); ctx.arc(-10, -146, 2, 0, 7); ctx.fillStyle = INK; ctx.fill();
  ctx.restore();
}
const WALK_Y = { grey: { body: '#7a8a99', bodyDark: '#5a6a7a', leg: '#5a6a7a', legDark: '#46525e', pack: '#6a7a8a', packDark: '#4a5a68', packW: 15, packH: 24, hat: '#5a6a7a', freq: 1.1, phase: 0, lean: .12, shadowDx: -34, shadowLen: 1.7 },
  warm: { body: '#c96a3a', bodyDark: '#a8532f', leg: '#8a5a3a', legDark: '#6e4526', pack: '#b8a67e', packDark: '#8a7a58', packW: 13, packH: 19, hat: '#a8532f', freq: 1.6, phase: 1.2, lean: .02, shadowDx: -14, shadowLen: 1.0 } };
function drawWalkers(t, cy) {
  const a = ss(seg(t, 0.8, 2.0)); if (a <= 0) return;
  const gy = LAY.main.gy + cy;
  ctx.globalAlpha = a;
  drawWalker(300, gy + 10, t, WALK_Y.grey);
  drawWalker(760, gy + 10 - RISE(t), t, WALK_Y.warm);
  ctx.globalAlpha = 1;
}
function drawPond(t, cy) { // hilltop pond + reflections, t 41-51
  const pa = ss(seg(t, 41, 43)) * (1 - ss(seg(t, 50.5, 51.5))); if (pa <= 0) return;
  const gy = LAY.main.gy + cy, py = gy + 95;
  ctx.save(); ctx.globalAlpha = pa;
  ctx.beginPath(); ctx.ellipse(540, py, 300, 66, 0, 0, 7); ctx.fillStyle = rgba('#7fa8c8', .55); ctx.fill();
  ctx.beginPath(); ctx.ellipse(540, py, 300, 66, 0, 0, 7); ctx.strokeStyle = rgba('#5a8fb0', .6); ctx.lineWidth = 3; ctx.stroke();
  for (let k = 0; k < 5; k++) {
    const rx = 200 + k * 90, ry = py - 30 + k * 26;
    ctx.beginPath(); ctx.ellipse(rx, ry, 90 - k * 10, 6, 0, 0, 7); ctx.strokeStyle = rgba('#e8f0f4', .5); ctx.lineWidth = 2; ctx.stroke();
  }
  // reflections: soft vertical smears under each walker in the water
  ctx.globalAlpha = pa * .3;
  for (const [rx, ry, col] of [[300, py + 8, '#5a6a7a'], [760, py + 8, '#a8532f']]) {
    ctx.beginPath(); ctx.ellipse(rx, ry, 16, 34, 0, 0, 7); ctx.fillStyle = rgba(col, .8); ctx.fill();
    ctx.beginPath(); ctx.ellipse(rx, ry + 26, 10, 18, 0, 0, 7); ctx.fillStyle = rgba(col, .5); ctx.fill();
  }
  ctx.restore();
}
function drawLoopArrow(t, cy) { // yesterday's flat path loops back on itself, t 24-32
  const la = ss(seg(t, 24, 25.5)) * (1 - ss(seg(t, 31, 32))); if (la <= 0) return;
  const gy = LAY.main.gy + cy;
  ctx.save(); ctx.globalAlpha = la; ctx.strokeStyle = rgba('#5a6a7a', .85); ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.ellipse(300, gy + 90, 150, 26, 0, Math.PI * .15, Math.PI * 1.85); ctx.stroke();
  const ax = 300 + 150 * Math.cos(Math.PI * .15), ay = gy + 90 + 26 * Math.sin(Math.PI * .15);
  ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax - 18, ay - 4); ctx.lineTo(ax - 6, ay + 12); ctx.closePath(); ctx.fillStyle = rgba('#5a6a7a', .85); ctx.fill();
  ctx.restore();
}

// ---------- animals: butterflies + garden birds + falling petals ----------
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
  if (t < 32 || t > 60) return;
  const cols = [['#c8442a', '#e88a7a'], ['#e0ae35', '#ecc24a'], ['#3f7fa8', '#7fa8c8']];
  for (let i = 0; i < 8; i++) {
    const X = 120 + ((i * 137 + t * 26) % 840), Y = 700 + 180 * Math.sin(t * .7 + i * 1.3) + (hash(i + 4) - .5) * 220;
    const a = ss(seg(t, 32 + i * .4, 33.5 + i * .4)); if (a <= 0) continue;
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
function fallingPetals(t, cx) { // petals drifting down on the climb + hilltop
  if (t < 32 || cx < 4000) return;
  const cols = ['#e88a7a', '#ecc24a', '#c9a15e', '#e8b4a0'];
  for (let i = 0; i < 40; i++) {
    const x = ((hash(i + 20) * 1200 + t * 18) % 1200) - 60, y = ((hash(i + 7) * 900 + t * (60 + hash(i) * 50)) % 900) + 500;
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 2 + i) * .6);
    ctx.beginPath(); ctx.ellipse(0, 0, 8, 5, 0, 0, 7); ctx.fillStyle = rgba(cols[i % 4], .85); ctx.fill();
    ctx.restore();
  }
}
function drawDrizzle(t, cx) { // light drizzle over the steps zone
  const I = ss(seg(cx, 2600, 3000)) * .55 + ss(seg(cx, 3200, 3600)) * .45;
  if (I <= 0 || t < 16 || t > 24) return;
  ctx.strokeStyle = rgba('#7d93a0', .32); ctx.lineWidth = 1.4; ctx.lineCap = 'round';
  ctx.beginPath();
  const N = Math.round(90 * I);
  for (let i = 0; i < N; i++) {
    const x = ((hash(i) * 1500 - t * 120) % 1500 + 1500) % 1500 - 150, y = ((hash(i + .37) * 2000 + t * (900 + hash(i + 2) * 300)) % 2000) - 100;
    ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 26 + hash(i + 5) * 14);
  }
  ctx.stroke();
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
  const cy = camYf(t), gy = LAY.main.gy + cy;
  { const [x, y] = scr(HERO.fork, 0, -120, t); note(t, 1.0, 8.0, x, y, x + 70, y - 150, 'two paths, one walker'); }
  note(t, 5.0, 9.5, 300, gy - 120, 380, gy - 280, 'yesterday · slower, heavier');
  note(t, 11.0, 15.5, 760, gy - 120 - RISE(t), 640, gy - 300 - RISE(t), 'today · lighter, one step more');
  { const [x, y] = scr(HERO.steps, 0, -40, t); note(t, 18.0, 23.5, x, y, x + 110, y - 140, 'the climbing path'); }
  note(t, 25.0, 31.0, 300, gy + 90, 420, gy - 60, 'the flat path loops back');
  { const [x, y] = scr(HERO.tree, 90, 0, t); note(t, 42.0, 46.5, x + 4, y - 16, x + 70, y - 110, 'the same face, twice', { size: 26 }); }
  { const [x, y] = scr(HERO.tree, 10, -500, t); note(t, 43.0, 46.5, x + 14, y, x + 150, y - 60, 'the view, from up here'); }
  note(t, 44.0, 50.0, 540, gy + 60, 660, gy - 90, 'the pond remembers both');
  // garden layers (demo-style, t 46-52)
  if (t > 46 && t < 52) {
    const f = 1 - ss(seg(t, 51.4, 52)); ctx.globalAlpha = f;
    const X = 92, lv = [['canopy', 500, 46.2], ['understorey', 900, 46.8], ['forest floor', 1300, 47.4]];
    const lp = seg(t, 46, 47); ctx.strokeStyle = rgba(INK, .7); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(X, 470); ctx.lineTo(X, lerp(470, 1330, eo(lp))); ctx.stroke();
    for (const [txt, y, t0] of lv) { const q = seg(t, t0, t0 + .5); if (q <= 0) continue; ctx.beginPath(); ctx.moveTo(X - 8, y); ctx.lineTo(X + 8 * eo(q), y); ctx.stroke(); hand(txt, X + 18, y, seg(t, t0, t0 + 1), { size: 30 }); }
    ctx.globalAlpha = 1;
  }
  // dimension line for one step (≈ 30 cm)
  if (t > 18 && t < 23) {
    const f = 1 - ss(seg(t, 22.5, 23)), [x, y] = scr(HERO.steps, -110, 0, t), topY = y - 20;
    const drawTo = Math.max(topY, lerp(y, topY, eo(seg(t, 18, 21.5))));
    ctx.globalAlpha = f; ctx.strokeStyle = rgba(INK, .7); ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, drawTo); ctx.moveTo(x - 10, y); ctx.lineTo(x + 10, y); if (drawTo <= topY + 1) { ctx.moveTo(x - 10, topY); ctx.lineTo(x + 10, topY); } ctx.stroke();
    const labY = clamp((y + drawTo) / 2, 140, 900);
    hand('≈ 30 cm a step', x + 20, labY, seg(t, 19.5, 20.5), { size: 34, w: 600 });
    ctx.globalAlpha = 1;
  }
  // measured gauge: YESTERDAY vs TODAY (two bars; yesterday fixed, today grows past it)
  const ga = (ss(seg(t, 12, 13.5)) * (1 - ss(seg(t, 23, 24.5)))) + (ss(seg(t, 41, 42.5)) * (1 - ss(seg(t, 47, 48))));
  if (ga > 0) {
    const prog = clamp((t - 16) / 24, 0, 1);
    ctx.save(); ctx.globalAlpha = clamp(ga, 0, 1); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = '400 20px "IBM Plex Mono"'; ctx.fillStyle = rgba(INK, .75);
    ctx.fillText('Y E S T E R D A Y   v s   T O D A Y', 60, 130);
    ctx.font = '400 18px "IBM Plex Mono"'; ctx.fillStyle = rgba('#5a6a7a', .9);
    ctx.fillText('YESTERDAY', 60, 180);
    ctx.strokeStyle = rgba('#5a6a7a', .9); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(60, 205); ctx.lineTo(180, 205); ctx.stroke();
    ctx.fillStyle = '#5a6a7a'; ctx.beginPath(); ctx.arc(180, 205, 7, 0, 7); ctx.fill();
    ctx.fillStyle = rgba('#c96a3a', .95);
    ctx.fillText('TODAY', 60, 250);
    ctx.strokeStyle = rgba('#c96a3a', .9); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(60, 275); ctx.lineTo(60 + 120 + 180 * prog, 275); ctx.stroke();
    ctx.fillStyle = '#c96a3a'; ctx.beginPath(); ctx.arc(60 + 120 + 180 * prog, 275, 7, 0, 7); ctx.fill();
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
  });
  drawWalkers(t, cy);
  drawLoopArrow(t, cy);
  drawPond(t, cy);
  butterflies(t);
  birds(t);
  drawPlants('fg', t, cx, cy);
  drawDrizzle(t, cx);
  fallingPetals(t, cx);
  drawNotes(t);
}
