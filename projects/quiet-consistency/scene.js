// Quiet Consistency Wins — Watercolor Brush, vertical 1080x1920, 60 s
// WORLD-BUILDING: demo architecture (Follow the Rain) adapted to a rain/jar/river story.
// A wide continuous rain garden world (-1600..8000) walked by the camera in 5 zones:
// drops -> filling -> overflow -> stone -> river. 4 parallax layers
// (far .25 / mid .55 / main 1 / fg 1.55), hundreds of plants, wash strips,
// ground texture, clouds, rain, butterflies, birds, hand notes +
// measured labels. Same element TYPES and COUNTS as the demo — different story:
// one drop of rain falls into an empty jar, the jar fills, the same patient
// water wears a stone down to a river. NO demo story/characters/zones copied.
// Uses the demo's stroke engine (engine.js) and plant generators (plants.js)
// for technique only.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 2.934, 'Watch one drop of rain fall into an empty jar.'],
  ['v02', 4.5, 6.592, 'Nothing seems to happen. The jar is still almost empty, and the stone beside it has not changed at all.'],
  ['v03', 12.0, 6.8, 'But the drops keep coming. Day after day, one small drop at a time, whether anyone is watching or not.'],
  ['v04', 19.8, 4.843, 'And the jar begins to fill. Slowly. Quietly. Without any hurry at all.'],
  ['v05', 26.0, 6.656, 'The same patient water runs over stone. It does not push. It does not shout. It simply stays.'],
  ['v06', 34.0, 6.093, 'Yet, drop by drop, the stone wears smooth. A groove forms, then a channel, then a riverbed.'],
  ['v07', 41.5, 5.95, 'And one day, a quiet river runs where the stone used to be, and the jar overflows into it.'],
  ['v08', 49.0, 4.307, 'Quiet consistency wins. Keep showing up, one drop at a time.'],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 5.5, type: 'pencil' }, { t: 10.0, type: 'brush', d: 2.0 },
  { t: 12.0, type: 'pencil' }, { t: 17.0, type: 'brush', d: 2.0 },
  { t: 19.8, type: 'pour' }, { t: 23.0, type: 'brush', d: 2.0 },
  { t: 25.0, type: 'pencil' }, { t: 30.0, type: 'brush', d: 2.0 },
  { t: 33.0, type: 'birds' }, { t: 38.0, type: 'brush', d: 2.4 },
  { t: 42.0, type: 'pencil' }, { t: 47.0, type: 'bloom' }, { t: 58.5, type: 'page' },
];

// ---------- timeline / layers / zones (demo structure, rain-garden values) ----------
const LAY = {
  far: { par: .25, gy: 900, sc: .38, alpha: .5 },
  mid: { par: .55, gy: 1050, sc: .62, alpha: .78 },
  main: { par: 1, gy: 1250, sc: 1, alpha: 1 },
  fg: { par: 1.55, gy: 1650, sc: 1.75, alpha: .95 },
};
const ZONES = [['drops', -1600, 800], ['filling', 800, 2600], ['stone', 2600, 4200], ['stream', 4200, 6000], ['river', 6000, 8000]];
const zoneOf = wx => { for (const z of ZONES) if (wx < z[2]) return z[0]; return 'river'; };
const zoneJit = (wx, w = 240) => zoneOf(wx + rnd(-w, w));
const camXf = monotone([[0, 400], [4, 400], [6, 450], [8, 500], [10, 520], [12, 540], [14, 600], [16, 650], [18, 700], [20, 750], [22, 800], [24, 900], [26, 1300], [28, 1800], [30, 2200], [32, 2500], [34, 2700], [36, 2900], [38, 3200], [40, 3800], [42, 4500], [44, 5000], [47, 5400], [50, 5500], [56, 5600], [60, 5700]]);
const camYf = t => -120 * (eio(seg(t, 38, 46)) - eio(seg(t, 52, 56)));
const REV = t => lerp(-300, 1650, eio(seg(t, 0.5, 4)));
// the jar fills as the film goes: 0 at t=4, full at t=44, then it overflows
const LEVEL = t => ss(seg(t, 4, 44));
// the groove in the stone deepens drop by drop: 0 at t=30, full at t=46
const GROOVE = t => ss(seg(t, 30, 46));

// ---------- world ----------
const PL = { far: [], mid: [], main: [], fg: [] };
const HERO = {};
const CLOUDS = [];
function jarPlant(sc) { // empty glass jar on a stone ledge: glass outline, water drawn live
  const S = [];
  // stone ledge under the jar
  S.push(mk(qcurve(-110 * sc, 0, 110 * sc, 0, -10 * sc, 8), 26 * sc, pick(['#b8a67e', '#c9b892', '#a89a72']), { prof: 'leaf', nb: 0, a: .9 }));
  S.push(mk(qcurve(-110 * sc, -6, 110 * sc, -6, 0, 6), 4 * sc, '#8a7a58', { prof: 'even', nb: 0, a: .7 }));
  // glass sides + bottom + rim
  S.push(mk(qcurve(-70 * sc, -8, -70 * sc, -230 * sc, 0, 8), 5 * sc, '#7d93a0', { prof: 'even', nb: 0, a: .85 }));
  S.push(mk(qcurve(70 * sc, -8, 70 * sc, -230 * sc, 0, 8), 5 * sc, '#7d93a0', { prof: 'even', nb: 0, a: .85 }));
  S.push(mk(qcurve(-70 * sc, -8, 70 * sc, -8, -14 * sc, 8), 5 * sc, '#7d93a0', { prof: 'even', nb: 0, a: .85 }));
  S.push(mk(qcurve(-70 * sc, -230 * sc, 70 * sc, -230 * sc, 0, 6), 5 * sc, '#8aa5b5', { prof: 'even', nb: 0, a: .9 }));
  // glass highlight
  S.push(mk(qcurve(-48 * sc, -30, -48 * sc, -200 * sc, 0, 6), 3 * sc, '#e8f0f4', { prof: 'even', nb: 0, a: .7 }));
  return { S, top: -230 * sc };
}
function stonePlant(sc) { // the great boulder: layered grey washes, groove drawn live
  const S = [];
  for (let k = 0; k < 4; k++) S.push(mk(qcurve(-160 * sc + k * 14, -10 + k * 6, 160 * sc - k * 14, -10 + k * 6, -70 * sc, 10), 30 * sc, pick(['#8a8578', '#9a958a', '#7a756a', '#a8a398']), { prof: 'leaf', nb: 0, a: .55 }));
  S.push(mk(qcurve(-160 * sc, -10, 160 * sc, -10, -90 * sc, 10), 8 * sc, '#6e6a60', { prof: 'even', nb: 0, a: .8 }));
  S.push(mk(qcurve(-120 * sc, -90, -40 * sc, -140 * sc, 0, 8), 5 * sc, '#b8b3a6', { prof: 'even', nb: 0, a: .6 }));
  // moss on the stone's shaded side
  for (let k = 0; k < 5; k++) S.push(mk(qcurve(-140 * sc + k * 22, -30 - k * 8, -120 * sc + k * 22, -70 - k * 8, 0, 4), 4 * sc, pick(['#7f9268', '#6f835c']), { prof: 'tip', nb: 0, a: .6 }));
  return { S, top: -150 * sc };
}
function riverStonePlant(sc) { // smaller worn stones along the riverbank
  const S = [];
  for (let k = 0; k < 3; k++) S.push(mk(qcurve(-50 * sc + k * 8, -4 + k * 4, 50 * sc - k * 8, -4 + k * 4, -22 * sc, 8), 14 * sc, pick(['#9a958a', '#8a8578', '#a8a398']), { prof: 'leaf', nb: 0, a: .6 }));
  return { S };
}
function add(lay, wx, gen, sc, o = {}) {
  const L = LAY[lay], g = gen(sc * L.sc, ...(o.args || []));
  const pl = Object.assign({ lay, wx, xl: wx * L.par, dy: o.dy ?? rnd(0, lay === 'main' ? 30 : 10), g, st: g.S, span: o.span ?? 380, sway: o.sway ?? 0, ph: rnd(0, 6.28), early: false }, o.extra || {});
  if (!pl.st.length) return pl;
  pl.spr = sprite(pl.st);
  PL[lay].push(pl);
  return pl;
}
function build() {
  // main layer: hero plants placed first
  HERO.jar = add('main', 650, jarPlant, 1.15, { dy: 6, sway: 0, extra: { early: true } });
  HERO.stoneSmall = add('main', 480, riverStonePlant, 1.5, { dy: 10, sway: 0, extra: { early: true } });
  HERO.stone = add('main', 3000, stonePlant, 1.25, { dy: 4, sway: 0 });
  HERO.riverTree = add('main', 5600, rfTree, 1, { dy: 6, args: [{ emergent: true }] });
  HERO.groveTree = add('main', 6200, rfTree, 1.0, { dy: 2, args: [{ emergent: true }] });
  const heroX = [650, 480, 3000, 5600, 6200];
  const nearHero = (wx, d) => heroX.some(h => Math.abs(h - wx) < d);
  for (let wx = -1300; wx < 8000;) {
    const z = zoneJit(wx);
    if (z === 'drops') { if (!nearHero(wx, 110)) { const r = rnd(); add('main', wx, r < .35 ? wattle : r < .6 ? tussock : r < .8 ? spinifex : saltbush, rnd(.6, 1.2), { sway: .01 }); } wx += rnd(120, 250); }
    else if (z === 'filling') { if (!nearHero(wx, 120)) { const r = rnd(); add('main', wx, r < .4 ? gum : r < .7 ? wattle : tussock, rnd(.75, 1.15), { sway: .008 }); for (let k = 0; k < 3; k++) add('main', wx + rnd(20, 200), tussock, rnd(.8, 1.2), { sway: .03 }); } wx += rnd(200, 320); }
    else if (z === 'stone') { if (!nearHero(wx, 180)) add('main', wx, gum, rnd(.85, 1.2), { sway: .006 }); for (let k = 0; k < 4; k++) add('main', wx + rnd(20, 240), tussock, rnd(.8, 1.2), { sway: .03 }); if (rnd() < .5) add('main', wx + rnd(0, 150), riverStonePlant, rnd(.9, 1.2), { dy: rnd(0, 20) }); wx += rnd(200, 320); }
    else if (z === 'stream') { if (!nearHero(wx, 140)) add('main', wx, gum, rnd(.85, 1.2), { sway: .006 }); for (let k = 0; k < 4; k++) add('main', wx + rnd(20, 240), tussock, rnd(.8, 1.2), { sway: .03 }); if (rnd() < .5) add('main', wx + rnd(0, 150), riverStonePlant, rnd(.9, 1.2), { dy: rnd(0, 20) }); wx += rnd(220, 330); }
    else {
      const r = rnd();
      if (Math.abs(wx - 7400) > 110) add('main', wx, r < .6 ? rfTree : r < .8 ? fanPalm : treeFern, rnd(.85, 1.15), { sway: .006, dy: rnd(0, 14) });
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
    if (z === 'drops') { add('mid', wx, rnd() < .4 ? wattle : spinifex, rnd(.5, .9)); wx += rnd(140, 280); }
    else if (z === 'filling') { add('mid', wx, rnd() < .7 ? gum : saltbush, rnd(.6, .9)); wx += rnd(110, 190); }
    else if (z === 'stone') { add('mid', wx, gum, rnd(.55, .8), { args: [.9] }); if (rnd() < .6) add('mid', wx + 60, tussock, .8); wx += rnd(130, 210); }
    else if (z === 'stream') { if (rnd() < .6) add('mid', wx, ash, rnd(.5, .6)); add('mid', wx + rnd(0, 80), treeFern, rnd(.7, .9)); wx += rnd(110, 170); }
    else { add('mid', wx, rnd() < .8 ? rfTree : fanPalm, rnd(.7, .95), { args: [{ noButt: true }] }); add('mid', wx + rnd(0, 60), shrub, rnd(.8, 1.1)); wx += rnd(60, 100); }
  }
  // background treeline
  for (let wx = 2000; wx < 8000;) {
    const z = zoneJit(wx, 300);
    const cols = z === 'filling' ? COL.mulga : z === 'stone' ? COL.gum : z === 'stream' ? COL.ash : COL.rain;
    if (z !== 'drops') add('far', wx, farTree, rnd(.8, 1.2), { args: [cols, z === 'river' ? 1.8 : 1], dy: rnd(-40, 0) + ridgeFar(wx) });
    wx += z === 'stone' ? rnd(260, 520) : z === 'stream' ? rnd(160, 300) : rnd(110, 190);
  }
  // foreground
  for (let wx = -800; wx < 8000;) {
    const z = zoneJit(wx, 200);
    const gen = z === 'drops' ? spinifex : z === 'filling' ? tussock : z === 'overflow' ? tussock : z === 'stone' ? tussock : groundFern;
    add('fg', wx, gen, rnd(.8, 1.2), { sway: .02, dy: rnd(0, 40) });
    wx += z === 'river' ? rnd(180, 300) : rnd(250, 450);
  }
  for (const k in PL) PL[k].sort((a, b) => a.dy - b.dy);
  // clouds in the sky (~20)
  for (let wx = -500; wx < 8000;) {
    const z = zoneOf(wx);
    CLOUDS.push({ wx, xl: wx * .2, y: rnd(130, 360), g: cloud(rnd(.7, 1.2), z === 'river' || z === 'stone' ? '#9aa9ae' : '#b6c0c0') });
    wx += z === 'river' || z === 'stone' ? rnd(350, 650) : rnd(600, 1100);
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
const FAR_AMP = { drops: 14, filling: 30, stone: 55, stream: 110, river: 190 };
const MID_AMP = { drops: 8, filling: 18, stone: 30, stream: 45, river: 55 };
const ridgeFar = wx => -ampAt(wx, FAR_AMP) * (fbm(wx / 900) * .75 + fbm(wx / 260 + 9) * .35);
const ridgeMid = wx => -ampAt(wx, MID_AMP) * (fbm(wx / 600 + 3) * .8 + fbm(wx / 180 + 5) * .3);
const ZCOL = {
  far: { drops: '#dcae8e', filling: '#c89b8c', stone: '#bdb99c', stream: '#9fb1b8', river: '#9ab19f' },
  far2: { drops: '#e6c6ab', filling: '#d9b8ab', stone: '#d3cfb6', stream: '#bfcbcf', river: '#bccbbe' },
  mid: { drops: '#dba47e', filling: '#d0ae80', stone: '#cbc28f', stream: '#98aa8a', river: '#6f8d6d' },
  ground: { drops: '#dda27a', filling: '#dbb584', stone: '#dccb92', stream: '#a7b48e', river: '#6e8b69' },
  sky: { drops: '#f0d6b8', filling: '#efdcc6', stone: '#ece2cd', stream: '#dfe3dc', river: '#dbe3d8' },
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
  // canopy wall behind the river grove: layer upon layer of canopy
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
  // the riverbed: a blue wash ribbon along the ground in the river zone, painted into the strip
  { const pts = [];
    for (let wx = 5600; wx <= 8000; wx += 40) { const k = ss(seg(wx, 5600, 6200)); pts.push([wx, gG + 260 - k * 200 + Math.sin(wx / 300) * 8 * k]); }
    pts.push([8000, gG + 260], [5600, gG + 260]);
    washPoly(G.c, pts, '#7fa8c8', .5);
    const pts2 = [];
    for (let wx = 5600; wx <= 8000; wx += 40) { const k = ss(seg(wx, 5600, 6200)); pts2.push([wx, gG + 260 - k * 170 + Math.sin(wx / 260 + 2) * 6 * k]); }
    pts2.push([8000, gG + 260], [5600, gG + 260]);
    washPoly(G.c, pts2, '#5a8fb0', .45);
  }
  // ground texture: hundreds of small strokes per zone (grass / petals / pebbles / leaf litter)
  for (let wx = -1500; wx < 7900;) {
    const z = zoneOf(wx), y = rnd(gG + 20, 1900);
    if (z === 'drops') { const L = rnd(80, 220); drawS(G.c, mk(qcurve(wx, y, wx + L, y + rnd(-6, 6), rnd(-10, 10), 10), rnd(2, 3.5), '#c07e57', { prof: 'leaf', nb: 0, a: .45 })); for (let k = 0; k < 3; k++) drawS(G.c, mk(polar(wx + k * 5, y + rnd(0, 30), -Math.PI / 2 + rnd(-.4, .4), rnd(8, 18), 2, 4), 2, pick(['#b98f5f', '#8f9a5a', '#c07e57']), { prof: 'tip', nb: 0, a: .55 })); wx += rnd(10, 30); }
    else if (z === 'filling') { for (let k = 0; k < 3; k++) drawS(G.c, mk(polar(wx + k * 4, y, -Math.PI / 2 + rnd(-.4, .4), rnd(10, 22), 2, 4), 2, pick(COL.gold), { prof: 'tip', nb: 0, a: .6 })); drawS(G.c, mk(qcurve(wx, y, wx + rnd(8, 18), y + rnd(-4, 4), 2, 4), rnd(4, 6), pick(['#7f9268', '#6f835c']), { prof: 'leaf', nb: 0, a: .5 })); wx += rnd(8, 22); }
    else if (z === 'stone') { drawS(G.c, mk(qcurve(wx, y, wx + rnd(10, 25), y + rnd(-3, 3), 2, 4), rnd(2, 3), '#b98f5f', { prof: 'leaf', nb: 0, a: .4 })); drawS(G.c, mk(qcurve(wx, y, wx + rnd(8, 16), y + rnd(-4, 4), 2, 4), rnd(5, 8), pick(['#7fa8c8', '#5a8fb0', '#9ab8cc']), { prof: 'leaf', nb: 0, a: .5 })); wx += rnd(8, 20); }
    else if (z === 'stream') { for (let k = 0; k < 4; k++) drawS(G.c, mk(polar(wx + k * 4, y, -Math.PI / 2 + rnd(-.4, .4), rnd(10, 22), 2, 4), 2, pick(COL.gold), { prof: 'tip', nb: 0, a: .6 })); drawS(G.c, mk(qcurve(wx, y + rnd(0, 20), wx + rnd(8, 18), y + rnd(-4, 4), 2, 4), rnd(4, 6), pick(['#8a8578', '#9a958a']), { prof: 'leaf', nb: 0, a: .55 })); wx += rnd(6, 16); }
    else { drawS(G.c, mk(qcurve(wx, y, wx + rnd(8, 20), y + rnd(-4, 4), 2, 4), rnd(5, 8), pick(['#e88a7a', '#ecc24a', '#8a6a3a', '#6f835c']), { prof: 'leaf', nb: 0, a: .55 })); wx += rnd(8, 22); }
  }
}
const HORIZ = [];
function buildHorizon() {
  for (let wx = -1600; wx < 8000; wx += 620) {
    const pts = qcurve(wx, LAY.main.gy + rnd(-2, 2), wx + 660, LAY.main.gy + rnd(-2, 2), rnd(-3, 3), 24);
    const z = zoneOf(wx + 300);
    HORIZ.push({ wx, s: mk(pts, 5.2, z === 'drops' ? '#6e3a24' : z === 'filling' ? '#5b3b27' : INK2, { prof: 'even', nb: 5, a: .88, rough: .3 }) });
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
  let p = clamp((REV(t) - sx) / (pl.span * Math.max(.55, LAY[pl.lay].par)));
  if (pl.early) p = Math.max(p, ss(seg(t, 0.8, 2.0))); // hook heroes paint in by t=2
  return p;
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
  const sweep = lerp(-100, 1250, eio(seg(t, .3, 2.0)));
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

// ---------- the jar, the stone, the river (live, time-driven) ----------
// Water level inside the jar: rises 0 -> 1 over t=4..44, then the jar overflows.
function drawJarWater(t, cx, cy) {
  const lv = LEVEL(t); if (lv <= 0) return;
  const X = lx('main', HERO.jar.xl, cx), Y = LAY.main.gy + HERO.jar.dy + cy;
  if (X < -200 || X > W + 200) return;
  const wH = lv * 200, top = Y - 12 - wH;
  ctx.save();
  ctx.beginPath(); ctx.rect(X - 64, top, 128, wH + 4); ctx.clip();
  ctx.fillStyle = rgba('#5a8fb0', .55); ctx.fillRect(X - 64, top, 128, wH + 4);
  ctx.fillStyle = rgba('#3f7fa8', .35); ctx.fillRect(X - 64, Y - 12 - wH * .5, 128, wH * .5 + 4);
  ctx.restore();
  // water surface line + a ripple
  ctx.save(); ctx.strokeStyle = rgba('#e8f0f4', .85); ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(X - 62, top); ctx.quadraticCurveTo(X - 20, top + Math.sin(t * 3) * 3, X + 62, top); ctx.stroke();
  ctx.restore();
  // overflow: from t=44 a thin stream spills from the jar's rim to the right
  const ov = ss(seg(t, 44, 46));
  if (ov > 0) {
    ctx.save(); ctx.globalAlpha = ov; ctx.strokeStyle = rgba('#5a8fb0', .6); ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(X + 70, Y - 230); ctx.quadraticCurveTo(X + 130, Y - 180, X + 150, Y - 10); ctx.stroke();
    ctx.restore();
  }
}
// One hero drop falls into the jar every ~2 s (the film's hook image, kept alive).
function heroDrop(t, cx, cy) {
  if (t < 0.4 || t > 46) return;
  const X = lx('main', HERO.jar.xl, cx), Y = LAY.main.gy + HERO.jar.dy + cy;
  if (X < -100 || X > W + 100) return;
  const cyc = (t * 0.8) % 1, y = lerp(400, Y - 12 - LEVEL(t) * 200, cyc * cyc);
  const a = cyc < .9 ? 1 : 1 - (cyc - .9) / .1;
  ctx.save(); ctx.globalAlpha = a;
  ctx.beginPath(); ctx.ellipse(X, y, 5, 8, 0, 0, 7); ctx.fillStyle = rgba('#3f7fa8', .9); ctx.fill();
  ctx.restore();
}
// The groove in the great stone: a dark channel that deepens drop by drop.
function drawGroove(t, cx, cy) {
  const g = GROOVE(t); if (g <= 0) return;
  const X = lx('main', HERO.stone.xl, cx), Y = LAY.main.gy + HERO.stone.dy + cy;
  if (X < -300 || X > W + 300) return;
  ctx.save(); ctx.globalAlpha = .9;
  ctx.strokeStyle = rgba('#4a4640', .85); ctx.lineWidth = 4 + 14 * g; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(X - 150, Y - 80); ctx.quadraticCurveTo(X - 40, Y - 50 - 20 * g, X + 60, Y - 60); ctx.quadraticCurveTo(X + 120, Y - 70, X + 155, Y - 40); ctx.stroke();
  // water trickling in the groove
  ctx.strokeStyle = rgba('#5a8fb0', .7); ctx.lineWidth = 3 + 6 * g; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(X - 140, Y - 78); ctx.quadraticCurveTo(X - 40, Y - 48 - 20 * g, X + 60, Y - 58); ctx.stroke();
  ctx.restore();
}
// The quiet river: a wide blue wash where the stone was, widening from t=38.
function drawRiver(t, cx, cy) {
  const pa = ss(seg(t, 40, 43)); if (pa <= 0) return;
  const gy = LAY.main.gy + cy, X = 540 + 5600 - cx;
  if (X < -500 || X > W + 500) return;
  const rx = 140 + 300 * pa, ry = 60 + 40 * pa;
  ctx.save(); ctx.globalAlpha = pa;
  ctx.beginPath(); ctx.ellipse(X, gy + 130, rx, ry, 0, 0, 7); ctx.fillStyle = rgba('#7fa8c8', .55); ctx.fill();
  ctx.beginPath(); ctx.ellipse(X, gy + 130, rx, ry, 0, 0, 7); ctx.strokeStyle = rgba('#5a8fb0', .6); ctx.lineWidth = 3; ctx.stroke();
  for (let k = 0; k < 5; k++) {
    const rxk = rx * .8 - k * 40, ryk = gy + 130 - 34 + k * 22;
    ctx.beginPath(); ctx.ellipse(X - rx * .2 + k * 30, ryk, Math.max(20, rxk * .5), 6, 0, 0, 7); ctx.strokeStyle = rgba('#e8f0f4', .5); ctx.lineWidth = 2; ctx.stroke();
  }
  // reflections: soft vertical smears of the grove trees in the water
  ctx.globalAlpha = pa * .3;
  for (const [rx2, col] of [[-120, '#3f6b4f'], [60, '#56805a'], [180, '#2f5a45']]) {
    ctx.beginPath(); ctx.ellipse(X + rx2, gy + 150, 18, 34, 0, 0, 7); ctx.fillStyle = rgba(col, .8); ctx.fill();
  }
  ctx.restore();
}
// The jar's overflow puddle in the filling zone (wx 1800), t 26-31, plus the
// stream that runs from it toward the stone: the "water runs" visual of line 5.
function drawStreamPool(t, cx, cy) {
  const pa = ss(seg(t, 26, 28)) * (1 - ss(seg(t, 30, 31))); if (pa <= 0) return;
  const gy = LAY.main.gy + cy, X = 540 + 1800 - cx;
  if (X < -300 || X > W + 300) return;
  ctx.save(); ctx.globalAlpha = pa;
  // wet soil darkening under the puddle
  ctx.beginPath(); ctx.ellipse(X, gy + 60, 280, 60, 0, 0, 7); ctx.fillStyle = rgba('#8a7a58', .5); ctx.fill();
  ctx.beginPath(); ctx.ellipse(X, gy + 60, 220, 40, 0, 0, 7); ctx.fillStyle = rgba('#5a8fb0', .65); ctx.fill();
  ctx.beginPath(); ctx.ellipse(X, gy + 60, 220, 40, 0, 0, 7); ctx.strokeStyle = rgba('#3f7fa8', .7); ctx.lineWidth = 3; ctx.stroke();
  for (let k = 0; k < 3; k++) {
    ctx.beginPath(); ctx.ellipse(X - 80 + k * 80, gy + 50 + k * 10, 60 - k * 12, 6, 0, 0, 7); ctx.strokeStyle = rgba('#e8f0f4', .55); ctx.lineWidth = 2; ctx.stroke();
  }
  // two worn stones at the puddle's edge
  for (const [dx, rr] of [[-240, 26], [250, 20]]) {
    ctx.beginPath(); ctx.ellipse(X + dx, gy + 66, rr, rr * .5, 0, 0, 7); ctx.fillStyle = rgba('#9a958a', .8); ctx.fill();
  }
  ctx.restore();
}
function drawStream(t, cx, cy) { // stream ribbon from the puddle toward the stone
  const a = ss(seg(t, 26, 29)) * (1 - ss(seg(t, 44, 47))); if (a <= 0) return;
  const gy = LAY.main.gy + cy, X0 = 540 + 1800 - cx, X1 = 540 + 3000 - cx;
  if (X1 < -100 || X0 > W + 100) return;
  ctx.save(); ctx.fillStyle = '#5a8fb0';
  const nSeg = 14;
  for (let k = 0; k < nSeg; k++) {
    const u0 = k / nSeg, u1 = (k + 1) / nSeg, xm = (X0 + (X1 - X0) * (u0 + u1) / 2);
    const ym = gy + 42 + Math.sin((u0 + u1) / 2 * Math.PI * 2.2) * 10;
    ctx.globalAlpha = a * .42;
    ctx.beginPath(); ctx.ellipse(xm, ym, (X1 - X0) / nSeg * .75, 11, 0, 0, 7); ctx.fill();
  }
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
  if (t < 33 || t > 41) return;
  for (let i = 0; i < 12; i++) {
    const X = 1250 - 260 * (t - 33) + (hash(i) - .5) * 260 + Math.sin(t * 1.7 + i) * 10, Y = 300 + 45 * Math.sin(t * 1.2) + (hash(i + 9) - .5) * 110 + Math.sin(t * 2.3 + i * 2) * 8;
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
function fallingPetals(t, cx) { // petals drifting down in the river grove
  if (t < 32 || cx < 4000) return;
  const cols = ['#e88a7a', '#ecc24a', '#c9a15e', '#e8b4a0'];
  for (let i = 0; i < 40; i++) {
    const x = ((hash(i + 20) * 1200 + t * 18) % 1200) - 60, y = ((hash(i + 7) * 900 + t * (60 + hash(i) * 50)) % 900) + 500;
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 2 + i) * .6);
    ctx.beginPath(); ctx.ellipse(0, 0, 8, 5, 0, 0, 7); ctx.fillStyle = rgba(cols[i % 4], .85); ctx.fill();
    ctx.restore();
  }
}
// Rain: the film's central motion — ~170 drops, falling the whole film,
// thicker over the filling and stone zones.
function drawRain(t, cx) {
  const I = .45 + .55 * (ss(seg(cx, 800, 1600)) * .6 + ss(seg(cx, 4200, 5000)) * .4);
  if (I <= 0) return;
  ctx.strokeStyle = rgba('#7d93a0', .32); ctx.lineWidth = 1.4; ctx.lineCap = 'round';
  ctx.beginPath();
  const N = Math.round(170 * I);
  for (let i = 0; i < N; i++) {
    const x = ((hash(i) * 2300 - t * 120) % 2300 + 2300) % 2300 - 150, y = ((hash(i + .37) * 1250 + t * (900 + hash(i + 2) * 300)) % 1250) - 100;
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
function drawNotes(t) {
  const cy = camYf(t), gy = LAY.main.gy + cy;
  { const [x, y] = scr(HERO.jar, 0, -120, t); note(t, 1.0, 8.0, x, y, x - 280, y - 150, 'one drop, almost nothing'); }
  { const [x, y] = scr(HERO.stoneSmall, 0, -60, t); note(t, 5.0, 10.5, x, y, x - 330, y - 160, 'the stone · unchanged, for now'); }
  { const [x, y] = scr(HERO.jar, 0, -120, t); note(t, 11.0, 16.5, x, y, x + 110, y - 150, 'day after day'); }
  { const [x, y] = scr(HERO.jar, 0, -60, t); note(t, 18.0, 23.5, x, y, x + 110, y - 140, 'the water never hurries'); }
  { const [x, y] = scr(HERO.stone, 0, -80, t); note(t, 25.0, 31.0, x, y, x + 110, y - 150, 'worn by drops, not by force'); }
  { const [x, y] = scr(HERO.stone, 0, -100, t); note(t, 33.0, 38.5, x, y, x + 110, y - 150, 'the groove, one drop deep'); }
  { const [x, y] = scr(HERO.riverTree, 10, -500, t); note(t, 42.0, 47.0, x + 14, y, x + 150, y - 60, 'the river remembers every drop'); }
  note(t, 44.0, 50.0, 540, gy + 130, 660, gy - 90, 'the river, from down here');
  // garden layers (demo-style, t 46-52)
  if (t > 46 && t < 52) {
    const f = 1 - ss(seg(t, 51.4, 52)); ctx.globalAlpha = f;
    const X = 92, lv = [['canopy', 500, 46.2], ['understorey', 900, 46.8], ['riverbank', 1300, 47.4]];
    const lp = seg(t, 46, 47); ctx.strokeStyle = rgba(INK, .7); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(X, 470); ctx.lineTo(X, lerp(470, 1330, eo(lp))); ctx.stroke();
    for (const [txt, y, t0] of lv) { const q = seg(t, t0, t0 + .5); if (q <= 0) continue; ctx.beginPath(); ctx.moveTo(X - 8, y); ctx.lineTo(X + 8 * eo(q), y); ctx.stroke(); hand(txt, X + 18, y, seg(t, t0, t0 + 1), { size: 30 }); }
    ctx.globalAlpha = 1;
  }
  // dimension line for the jar fill (≈ 1 cm a day)
  if (t > 18 && t < 23) {
    const f = 1 - ss(seg(t, 22.5, 23)), [x, y] = scr(HERO.jar, -110, 0, t), topY = y - 200;
    const drawTo = Math.max(topY, lerp(y, topY, eo(seg(t, 18, 21.5))));
    ctx.globalAlpha = f; ctx.strokeStyle = rgba(INK, .7); ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, drawTo); ctx.moveTo(x - 10, y); ctx.lineTo(x + 10, y); if (drawTo <= topY + 1) { ctx.moveTo(x - 10, topY); ctx.lineTo(x + 10, topY); } ctx.stroke();
    const labY = clamp((y + drawTo) / 2, 140, 900);
    hand('≈ 1 cm a day', x + 20, labY, seg(t, 19.5, 20.5), { size: 34, w: 600 });
    ctx.globalAlpha = 1;
  }
  // measured gauge: JAR FILLS · DAY 1 → DAY 365 (fill bar grows with the jar level)
  const ga = (ss(seg(t, 12, 13.5)) * (1 - ss(seg(t, 23, 24.5)))) + (ss(seg(t, 41, 42.5)) * (1 - ss(seg(t, 47, 48))));
  if (ga > 0) {
    const prog = LEVEL(t);
    ctx.save(); ctx.globalAlpha = clamp(ga, 0, 1); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = '400 20px "IBM Plex Mono"'; ctx.fillStyle = rgba(INK, .75);
    ctx.fillText('J A R   F I L L S   ·   D A Y   1   →   D A Y   3 6 5', 60, 130);
    ctx.font = '400 18px "IBM Plex Mono"'; ctx.fillStyle = rgba('#5a6a7a', .9);
    ctx.fillText('DAY 1', 60, 180);
    ctx.strokeStyle = rgba('#5a6a7a', .9); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(60, 205); ctx.lineTo(180, 205); ctx.stroke();
    ctx.fillStyle = '#5a6a7a'; ctx.beginPath(); ctx.arc(180, 205, 7, 0, 7); ctx.fill();
    ctx.fillStyle = rgba('#3f7fa8', .95);
    ctx.fillText('DAY 365', 60, 250);
    ctx.strokeStyle = rgba('#3f7fa8', .9); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(60, 275); ctx.lineTo(60 + 120 + 180 * prog, 275); ctx.stroke();
    ctx.fillStyle = '#3f7fa8'; ctx.beginPath(); ctx.arc(60 + 120 + 180 * prog, 275, 7, 0, 7); ctx.fill();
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
  drawStripAt(STRIP.far, cx, cy, seg(t, 0.3, 2.2));
  drawPlants('far', t, cx, cy);
  const mist = ss(seg(cx, 4800, 5400));
  mistBand(700 + cy * .3, 950 + cy * .3, .55 * mist);
  drawStripAt(STRIP.mid, cx, cy, seg(t, 0.3, 2.2));
  drawPlants('mid', t, cx, cy);
  mistBand(900 + cy * .6, 1150 + cy * .6, .35 * mist);
  drawStripAt(STRIP.ground, cx, cy, seg(t, 0.3, 2.2));
  drawHorizon(t, cx, cy);
  drawPlants('main', t, cx, cy, (pl, X, Y, sk, p) => {
    if (pl === HERO.jar) { ctx.setTransform(1, 0, 0, 1, 0, 0); drawJarWater(t, cx, cy); heroDrop(t, cx, cy); }
    if (pl === HERO.stone) { ctx.setTransform(1, 0, 0, 1, 0, 0); drawGroove(t, cx, cy); }
  });
  drawStreamPool(t, cx, cy);
  drawStream(t, cx, cy);
  drawRiver(t, cx, cy);
  butterflies(t);
  birds(t);
  drawPlants('fg', t, cx, cy);
  drawRain(t, cx);
  fallingPetals(t, cx);
  drawNotes(t);
}
