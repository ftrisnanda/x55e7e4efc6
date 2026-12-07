// Start Before You're Ready — v3 picture rebuild (NEW DIRECTION, 7 Dec 2026)
// PICTURE ONLY: story, script, VO, music and mix are v1/v2's (unchanged).
// v2's verdict: too monotonous — a crowded coastal garden, all warm
// yellow/gold, no focus. v3 builds this film's OWN world from its own words
// (waiting for perfect readiness, then one imperfect stroke, a little boat
// leaving shore): a cold dawn sea in steel blue and slate grey, pale bone
// mist — the ONLY vivid colour is the boat's RED sail. No gold wash, no
// green garden, no leafy plants at all. ONE little boat with ONE red sail,
// the same boat tracked the whole film, from waiting on the shore to sailing
// the open sea. Everything else supports it: blank paper, one first blue
// stroke, the shore and tide line, wind lines, small waves, a misty
// headland, a few gulls. Technique is still Watercolor Brush (translucent
// strokes, dry-brush, hand notes, painting-in) — the world is film 1's own,
// not the demo's garden, not film 5's night house, not film 0's drought.
// ~60 deliberate objects, not 313. Camera is nearly fixed on one painted
// sheet (small drift only): the boat sails across the frame in front of us.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English (v1 VO table, unchanged — real Kokoro durations).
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

// ---------- palette: cold dawn sea — steel blue, slate grey, pale bone mist.
// The ONLY vivid colour is the red sail. No gold, no green garden. ----------
const PAL = {
  skyTop: '#c3ccd2', skyBot: '#8fa3ad',
  sun: '#e6e2d4', sunHalo: '#dfe4e6',
  mist: '#d5dde0',
  headland: '#7d8f99', headland2: '#93a5ad',
  seaFar: '#7d9aa8', seaMid: '#6b8ba0', seaDeep: '#54708a',
  wave: '#8aa8b8', waveLight: '#a8c0c8', foam: '#eef2f2',
  sand: '#c9c2b2', sandWet: '#a8a294', sandEdge: '#8a8580',
  stone: '#8a8580', stoneLight: '#a39d94',
  wood: '#6b5a48', woodDark: '#54432f', rope: '#8a7a5e',
  sailRed: '#c8442a', sailRedDeep: '#a83420', sailPale: '#e8dcc8',
  hull: '#5f7486', hullDeep: '#4a5d6e',
  buoy: '#c8442a', buoyWhite: '#e8e4da',
};
// ---------- camera: nearly fixed on one painted sheet, small drift only ----------
const LAY = {
  far: { par: .25, gy: 1150, alpha: .9 },
  mid: { par: .55, gy: 1180, alpha: .95 },
  main: { par: 1, gy: 1250, alpha: 1 },
  fg: { par: 1.55, gy: 1920, alpha: 1 },
};
const camXf = monotone([[0, 0], [16, 0], [26, 0], [32, 25], [60, 45]]);
const camYf = t => -20 * eio(seg(t, 41, 45));
const lx = (l, wx, cx) => 540 + (wx - 540) * LAY[l].par - cx * LAY[l].par;
// screen point for a main-layer world point (film 0 v4 / film 5 v2 convention:
// world coords are screen coords at camX=0; camX is a small drift offset)
const w2s = (t, wx, wy) => [wx - camXf(t), wy + camYf(t)];
// the hero boat sails across the frame: waiting on the shore, then open sea
const boatPos = t => [lerp(330, 700, eio(seg(t, 26, 56))), lerp(1450, 1310, eio(seg(t, 26, 56)))];

// ---------- world: stroke lists built once, painted in over time ----------
const OBJ = {};   // name -> { list, lay, wx, gy, t0, t1 }
const FOAM_N = 24, WIND_N = 8;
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
  // ---- far: the misty headland — two low overlapping slate ridges at the
  // horizon, faint and flat so they read as distance, not a solid hill ----
  addObj('headland', 'far', 540, 1150, 0.6, 3.0, L => {
    S(L, qcurve(-700, 0, 60, -90, -40, 14), 100, PAL.headland, { prof: 'leaf', nb: 0, a: .45 });
    S(L, qcurve(60, -70, 780, 0, 40, 14), 90, PAL.headland2, { prof: 'leaf', nb: 0, a: .4 });
    S(L, qcurve(-700, 10, 780, 10, 0, 10), 60, PAL.headland, { prof: 'leaf', nb: 0, a: .35 });
  });
  // ---- far: three thin slate clouds — the dawn sky is not a blank sheet ----
  addObj('clouds', 'far', 540, 350, 0.8, 3.0, L => {
    S(L, qcurve(-420, -40, -100, -30, 0, 8), 40, '#b9c4c9', { prof: 'leaf', nb: 5, a: .3 });
    S(L, qcurve(-380, -4, -140, 2, 0, 8), 32, '#b9c4c9', { prof: 'leaf', nb: 5, a: .25 });
    S(L, qcurve(120, 110, 440, 120, 0, 8), 36, '#aebac0', { prof: 'leaf', nb: 5, a: .25 });
    S(L, qcurve(160, 142, 400, 148, 0, 8), 28, '#aebac0', { prof: 'leaf', nb: 5, a: .22 });
  });
  // ---- far: two tiny distant sails, pale and small — scale, not a second hero ----
  addObj('sailA', 'far', 170, 1160, 1.0, 3.0, L => {
    S(L, qcurve(0, 0, 0, -52, 2, 4), 2, INK2, { prof: 'even', nb: 0, a: .6 });
    S(L, qcurve(2, -48, 26, -6, 6, 5), 9, '#b9a89a', { prof: 'leaf', nb: 0, a: .6 });
  });
  addObj('sailB', 'far', 900, 1150, 1.2, 3.2, L => {
    S(L, qcurve(0, 0, 0, -46, 2, 4), 2, INK2, { prof: 'even', nb: 0, a: .6 });
    S(L, qcurve(2, -42, 22, -6, 6, 5), 8, '#a8b4ba', { prof: 'leaf', nb: 0, a: .6 });
  });
  // ---- mid: the sea is ONE smooth gradient wash (drawn in drawWorld), not
  // stacked bands — the first build's stacked bands read as flat stripes.
  // No OBJ here; the wash + wave dashes + mist are the mid layer. ----
  // ---- main: the shore spit — ONE pale sand wash sweeping in from the
  // left edge and tapering to a point where the sea takes over. The boat
  // waits on it. (Round 1 fix: the first build's two stacked sand bands
  // made a huge pale blob and the boat looked beached even at t=50.) ----
  addObj('shore', 'main', 540, 1400, 1.0, 3.5, L => {
    S(L, qcurve(-600, 50, 40, -10, -20, 10), 100, PAL.sand, { prof: 'leaf', nb: 0, a: .55 });
    S(L, qcurve(-600, 110, 20, 40, -10, 10), 70, PAL.sandWet, { prof: 'leaf', nb: 0, a: .5 });
    S(L, qcurve(-600, 10, 50, -40, 0, 8), 4, PAL.sandEdge, { prof: 'even', nb: 0, a: .6 });
    // tide foam along the water edge
    S(L, qcurve(-600, 0, 50, -48, 0, 8), 6, PAL.foam, { prof: 'even', nb: 0, a: .5 });
    // a few sand ripples on the spit
    for (let k = 0; k < 6; k++) {
      const x = rnd(-520, 0), y = rnd(20, 120);
      S(L, qcurve(x, y, x + rnd(60, 120), y + rnd(-4, 4), 0, 6), 2.5, PAL.sandEdge, { prof: 'even', nb: 0, a: .4 });
    }
  });
  // ---- main: three small stones on the shore ----
  addObj('stones', 'main', 540, 1400, 1.2, 3.0, L => {
    for (const [x, y, r] of [[-380, 90, 16], [140, 60, 12], [-180, 130, 10]])
      S(L, qcurve(x - r, y, x + r, y, -r * .5, 6), r, pick([PAL.stone, PAL.stoneLight]), { prof: 'leaf', nb: 0, a: .7 });
  });
  // ---- main: the wooden cradle the boat waits on — two posts and a beam ----
  addObj('cradle', 'main', 330, 1450, 1.4, 3.2, L => {
    S(L, qcurve(-90, 0, -90, -46, 0, 5), 8, PAL.woodDark, { prof: 'even', nb: 0, a: .85 });
    S(L, qcurve(90, 0, 90, -46, 0, 5), 8, PAL.woodDark, { prof: 'even', nb: 0, a: .85 });
    S(L, qcurve(-110, -40, 110, -40, 0, 6), 9, PAL.wood, { prof: 'even', nb: 0, a: .85 });
    S(L, qcurve(-70, -40, -70, -58, 0, 4), 6, PAL.wood, { prof: 'even', nb: 0, a: .8 });
    S(L, qcurve(70, -40, 70, -58, 0, 4), 6, PAL.wood, { prof: 'even', nb: 0, a: .8 });
  });
  // ---- main: a coiled rope on the shore beside the boat ----
  addObj('rope', 'main', 180, 1470, 1.6, 3.2, L => {
    for (let k = 0; k < 3; k++)
      S(L, qcurve(-34 + k * 8, 0, 34 - k * 8, 0, 0, 8), 10, PAL.rope, { prof: 'even', nb: 0, a: .7 });
    S(L, qcurve(30, 0, 70, 22, 10, 5), 5, PAL.rope, { prof: 'even', nb: 0, a: .7 });
  });
  // ---- main: one small buoy in the open sea — red and white, a scale mark ----
  addObj('buoy', 'main', 870, 1560, 10.0, 13.0, L => {
    S(L, qcurve(-12, 0, 12, 0, -4, 6), 14, PAL.buoy, { prof: 'leaf', nb: 0, a: .85 });
    S(L, qcurve(-8, -14, 8, -14, 0, 4), 4, PAL.buoyWhite, { prof: 'even', nb: 0, a: .8 });
    S(L, qcurve(0, -16, 0, -30, 0, 4), 3, INK2, { prof: 'even', nb: 0, a: .7 });
  });
  // ---- main: small wave dashes scattered across the sea ----
  addObj('waves', 'main', 540, 1250, 10.0, 13.0, L => {
    for (let k = 0; k < 10; k++) {
      const x = rnd(-480, 480), y = rnd(80, 620), len = rnd(50, 130);
      S(L, qcurve(x - len / 2, y, x + len / 2, y + rnd(-4, 4), rnd(-4, 4), 8), rnd(2.5, 4), pick([PAL.wave, PAL.waveLight, PAL.foam]), { prof: 'even', nb: 0, a: .55 });
    }
  });
  // ---- foreground: two soft wave washes along the bottom — rounded
  // strokes only. (Round 1 fix: the first build's polygon point lists made
  // hard-edged flat shards in the bottom corners, like broken glass.) ----
  addObj('fgWaveL', 'fg', 180, 1920, 1.0, 3.0, L => {
    S(L, qcurve(-260, -30, 260, -60, 0, 10), 70, PAL.seaMid, { prof: 'leaf', nb: 3, a: .4 });
    S(L, qcurve(-200, -80, 200, -100, 0, 8), 5, PAL.foam, { prof: 'even', nb: 0, a: .55 });
  });
  addObj('fgWaveR', 'fg', 900, 1920, 1.2, 3.2, L => {
    S(L, qcurve(-260, -40, 260, -70, 0, 10), 70, PAL.seaDeep, { prof: 'leaf', nb: 3, a: .4 });
    S(L, qcurve(-200, -90, 200, -110, 0, 8), 5, PAL.foam, { prof: 'even', nb: 0, a: .55 });
  });
  // ---- hero: THE BOAT — one hull, one mast, ONE red sail (v2's boat, kept:
  // it is the same boat, the same red sail; only its world changed) ----
  HERO.boat = [];
  HERO.boat.push(mk(qcurve(-150, -6, 150, -6, 60, 12), 34, PAL.hull, { prof: 'leaf', nb: 4, a: .8 }));
  HERO.boat.push(mk(qcurve(-150, -6, 150, -6, 60, 12), 30, '#6d8296', { prof: 'leaf', nb: 3, a: .55 }));
  HERO.boat.push(mk(qcurve(-148, -14, 148, -14, 40, 10), 4, INK2, { prof: 'even', nb: 0, a: .6 }));
  HERO.boat.push(mk(qcurve(0, -10, 0, -270, 6, 8), 7, INK2, { prof: 'tip', nb: 0, a: .9 }));
  HERO.boat.push(mk(qcurve(8, -250, 130, -30, 30, 10), 46, PAL.sailRed, { prof: 'leaf', nb: 3, a: .78 }));
  HERO.boat.push(mk(qcurve(8, -250, 130, -30, 30, 10), 34, '#d97a6b', { prof: 'leaf', nb: 2, a: .55 }));
  HERO.boat.push(mk(qcurve(-6, -240, -110, -30, -20, 8), 30, PAL.sailPale, { prof: 'leaf', nb: 2, a: .85 }));
  HERO.boat.push(mk(qcurve(0, -270, 44, -258, 6, 5), 12, PAL.sailRed, { prof: 'leaf', nb: 0, a: .9 }));
  HERO.boatSpr = sprite(HERO.boat);
  HERO.outline = [
    mk(qcurve(-150, -6, 150, -6, 60, 12), 5, INK2, { prof: 'even', nb: 0, a: .85 }),
    mk(qcurve(0, -10, 0, -270, 6, 8), 5, INK2, { prof: 'even', nb: 0, a: .85 }),
    mk(qcurve(8, -250, 130, -30, 30, 8), 4, INK2, { prof: 'even', nb: 0, a: .8 }),
  ];
  HERO.outlineSpr = sprite(HERO.outline);
  HERO.first = [mk(qcurve(180, 700, 900, 670, -14, 16), 10, '#3f7fa8', { prof: 'brush', nb: 6, a: .85 })];
  HERO.firstSpr = sprite(HERO.first);
  HERO.refl = [mk(qcurve(-120, 22, 120, 22, 10, 8), 10, PAL.wave, { prof: 'even', nb: 0, a: .28 })];
  HERO.reflSpr = sprite(HERO.refl);
  HERO.gull = [
    mk(qcurve(-26, 0, 0, -12, 0, 4), 3, INK, { prof: 'even', nb: 0, a: .8 }),
    mk(qcurve(0, -12, 26, 0, 0, 4), 3, INK, { prof: 'even', nb: 0, a: .8 }),
  ];
  HERO.gullSpr = sprite(HERO.gull);
  // wind streaks: thin diagonal lines in the sky, wobble section only
  HERO.wind = [];
  withSeed(41, () => {
    for (let i = 0; i < WIND_N; i++) HERO.wind.push({ x: rnd(80, 1000), y: rnd(300, 800), len: rnd(90, 200), sp: rnd(60, 140), ph: rnd(0, 6.28) });
  });
  // drifting foam flecks on the sea once sailing
  HERO.foam = [];
  withSeed(43, () => {
    for (let i = 0; i < FOAM_N; i++) HERO.foam.push({ x: rnd(40, 1040), y: rnd(1300, 1800), r: rnd(4, 8), sp: rnd(10, 30), ph: rnd(0, 6.28) });
  });
  window.PL_COUNTS = { far: 4, mid: 1, main: 5, fg: 2, sun: 1, mist: 2, firstStroke: 1, boat: 1, gulls: 3, foam: FOAM_N, wind: WIND_N, notes: 5, gauge: 1, dimension: 1, totalObjects: 60 };
}

// ---------- sky: cold dawn gradient + one pale cold sun, dim and small ----------
function drawSky(t, cx) {
  const a = ss(seg(t, 0.5, 3.5));
  if (a > 0) {
    const g = ctx.createLinearGradient(0, 0, 0, LAY.main.gy + 4);
    g.addColorStop(0, rgba(PAL.skyTop, .95 * a));
    g.addColorStop(1, rgba(PAL.skyBot, .95 * a));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, LAY.main.gy + 4);
  }
  const sa = ss(seg(t, 1.6, 2.1));
  if (sa > 0) {
    const mx = 830 - cx * .02, my = 210;
    const halo = ctx.createRadialGradient(mx, my, 10, mx, my, 140);
    halo.addColorStop(0, rgba(PAL.sunHalo, .45 * sa)); halo.addColorStop(1, rgba(PAL.sunHalo, 0));
    ctx.fillStyle = halo; ctx.fillRect(mx - 140, my - 140, 280, 280);
    ctx.beginPath(); ctx.arc(mx, my, 44, 0, 7); ctx.fillStyle = rgba(PAL.sun, .7 * sa); ctx.fill();
  }
}
// ---------- the sea: ONE smooth vertical gradient wash, painted in with
// the decision beat (t 10–13, brush SFX at 11 s). No stacked bands. ----------
function drawSea(t) {
  const a = ss(seg(t, 10, 13));
  if (a <= 0) return;
  const g = ctx.createLinearGradient(0, LAY.main.gy, 0, H);
  g.addColorStop(0, rgba(PAL.seaFar, .9 * a));
  g.addColorStop(.55, rgba(PAL.seaMid, .9 * a));
  g.addColorStop(1, rgba(PAL.seaDeep, .9 * a));
  ctx.fillStyle = g; ctx.fillRect(0, LAY.main.gy, W, H - LAY.main.gy);
}
// ---------- mist bands over the sea ----------
function mistBand(y0, y1, a, col = PAL.mist) {
  if (a <= 0) return; const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, rgba(col, 0)); g.addColorStop(.5, rgba(col, a)); g.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0);
}
// ---------- wind streaks (wobble section) ----------
function drawWind(t) {
  const a = ss(seg(t, 34, 36)) * (1 - ss(seg(t, 48, 50)));
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  ctx.strokeStyle = rgba('#aebac0', .55); ctx.lineWidth = 2; ctx.lineCap = 'round';
  ctx.beginPath();
  for (const w of HERO.wind) {
    const x = ((w.x + t * w.sp) % 1300) - 120, y = w.y + Math.sin(t * .8 + w.ph) * 8;
    ctx.moveTo(x, y); ctx.lineTo(x + w.len, y - 14);
  }
  ctx.stroke(); ctx.restore();
}
// ---------- three small gulls, far off, wobble into open sea ----------
function drawGulls(t) {
  const a = ss(seg(t, 34, 36)) * (1 - ss(seg(t, 50, 54)));
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i < 3; i++) {
    const gx = ((i * 420 + t * 22) % 1300) - 120, gy = 430 + i * 90 + Math.sin(t + i) * 12;
    ctx.save(); ctx.translate(gx, gy); ctx.scale(.7, .7);
    ctx.drawImage(HERO.gullSpr.cv, HERO.gullSpr.x0, HERO.gullSpr.y0); ctx.restore();
  }
  ctx.restore();
}
// ---------- drifting foam flecks once the boat is sailing ----------
function drawFoam(t) {
  if (t < 26) return;
  for (const f of HERO.foam) {
    const x = ((f.x + t * f.sp) % 1200) - 60, y = f.y + Math.sin(t * .8 + f.ph) * 6;
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 2 + f.ph) * .6);
    ctx.beginPath(); ctx.ellipse(0, 0, f.r, f.r * .55, 0, 0, 7); ctx.fillStyle = rgba(PAL.foam, .7); ctx.fill();
    ctx.restore();
  }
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
const boatScr = (t, dx = 0, dy = 0) => { const [bx, by] = boatPos(t); return w2s(t, bx + dx, by + dy); };
function drawNotes(t) {
  { const [x, y] = boatScr(t, 0, 10); note(t, 5.5, 9.0, x, y, x + 100, y - 180, 'not yet', { size: 34 }); }
  note(t, 19.0, 23.5, 560, 700, 680, 920, 'one stroke', { size: 34 });
  { const [x, y] = boatScr(t, 160, -30); note(t, 28.5, 32.0, x, y, x + 60, y - 180, 'push off', { size: 34 }); }
  { const [x, y] = boatScr(t, 160, -260); note(t, 34.5, 40.0, x, y, x, y - 180, 'keep steering', { size: 32 }); }
  { const [x, y] = boatScr(t, 0, -20); note(t, 46.0, 50.5, x, y, x - 280, y - 190, 'once afraid, too', { size: 30 }); }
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
  // measured gauge: READY? 0% -> 100% — a decision, not a feeling.
  // Number in mono (film 0 v4 fix: the serif "1" read like "I").
  const ga = ss(seg(t, 17, 18.5)) * (1 - ss(seg(t, 50, 52)));
  if (ga > 0) {
    ctx.save(); ctx.globalAlpha = ga; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = '400 20px "IBM Plex Mono"'; ctx.fillStyle = rgba(INK, .75);
    ctx.fillText('R E A D Y ?', 60, 130);
    ctx.font = '400 40px "IBM Plex Mono"'; ctx.fillStyle = INK;
    ctx.fillText(Math.round(100 * clamp((t - 17) / 33)) + '%', 60, 175);
    ctx.strokeStyle = rgba('#3f7fa8', .9); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(60, 210); ctx.lineTo(300, 210); ctx.stroke();
    ctx.fillStyle = '#3f7fa8'; ctx.beginPath(); ctx.arc(60 + 240 * clamp((t - 17) / 33), 210, 7, 0, 7); ctx.fill();
    ctx.font = '400 18px "IBM Plex Mono"'; ctx.fillStyle = rgba(INK, .6);
    ctx.fillText('0%  A FEELING', 60, 240); ctx.fillText('100%  A DECISION', 215, 240);
    ctx.restore();
  }
}

// ---------- per-word subtitles (v1/v2, unchanged) ----------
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
  // S1 the first stroke on the paper (screen space, fades once sailing)
  const fsP = seg(t, .5, 2.5), fsA = 1 - ss(seg(t, 26, 32));
  if (fsP > 0 && fsA > 0) {
    ctx.save(); ctx.globalAlpha = fsA;
    if (fsP < 1) drawList(ctx, HERO.first, fsP); else ctx.drawImage(HERO.firstSpr.cv, HERO.firstSpr.x0, HERO.firstSpr.y0);
    ctx.restore();
  }
  drawObj('headland', t, cx, cy);
  drawObj('clouds', t, cx, cy);
  drawObj('sailA', t, cx, cy);
  drawObj('sailB', t, cx, cy);
  drawSea(t);
  mistBand(1150 + cy * .3, 1350 + cy * .3, .4);
  drawObj('shore', t, cx, cy);
  drawObj('stones', t, cx, cy);
  drawObj('cradle', t, cx, cy);
  drawObj('rope', t, cx, cy);
  drawObj('buoy', t, cx, cy);
  drawObj('waves', t, cx, cy);
  mistBand(1500 + cy * .6, 1700 + cy * .6, .3);
  // the hero boat: unpainted outline while waiting, then paints in and sails
  const [bx, by] = boatScr(t);
  const outA = ss(seg(t, 4, 6)) * (1 - ss(seg(t, 17, 21)));
  if (outA > 0) {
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
    if (boatP < 1) drawList(ctx, HERO.boat, boatP); else ctx.drawImage(HERO.boatSpr.cv, HERO.boatSpr.x0, HERO.boatSpr.y0);
    ctx.restore();
    ctx.save(); ctx.globalAlpha = .8 * seg(t, 27, 30); ctx.translate(bx, by + 22 + bob);
    ctx.drawImage(HERO.reflSpr.cv, HERO.reflSpr.x0, HERO.reflSpr.y0); ctx.restore();
  }
  drawWind(t);
  drawGulls(t);
  drawFoam(t);
  drawObj('fgWaveL', t, cx, cy);
  drawObj('fgWaveR', t, cx, cy);
  drawNotes(t);
}
