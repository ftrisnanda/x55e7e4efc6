// Quiet Consistency Wins — v2 (NEW DIRECTION, 7 Dec 2026)
// A small house at night in dark blue rain. ONE warm window glows the whole
// film — that light is the only focus. Rain falls, the light stays on.
// Motifs are all from this film's own context: warm window, rain on glass,
// jar on the windowsill, tally marks on the doorframe, stone step worn by
// water, footprints on the same path, puddles + window-light reflections on
// the wet road, a wall calendar's day count, a quiet runoff becoming a river.
// NO demo world leftovers: no garden zones, no rfTree/fanPalm/gum/ash,
// no leaf clumps, no gold/green demo palette, no canopy/understorey labels.
// Technique is still Watercolor Brush (translucent strokes, dry-brush,
// hand notes, parallax layers, painting-in) — the world is film 5's own.
// Elements are FEW and BIG and deliberate: ~50 objects, not 363 plants.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
// SCRIPT UNCHANGED from v1 — same 8 lines, same VO files, same words.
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
  { t: 19.8, type: 'brush', d: 2.0 }, { t: 23.0, type: 'brush', d: 2.0 },
  { t: 25.0, type: 'pencil' }, { t: 30.0, type: 'brush', d: 2.0 },
  { t: 38.0, type: 'brush', d: 2.4 },
  { t: 42.0, type: 'pencil' }, { t: 44.0, type: 'pour' }, { t: 58.5, type: 'page' },
];

// ---------- palette: dark blue night + ONE warm window ----------
const NIGHT = {
  skyTop: '#1b2c4e', skyMid: '#1a2a4a', skyBot: '#0e1830',
  far: '#24365c', far2: '#1e2f52', mid: '#1a2a44',
  wall: '#2c3f63', wallEdge: '#3a5178', roof: '#141f33', roofEdge: '#233252',
  door: '#1c2a44', step: '#2a3a58', stepWet: '#3a4f78', path: '#223350',
  road: '#101a2e', puddle: '#1d3050',
  warm: '#f7b733', warmDeep: '#e89b3c', warmCore: '#ffca5f',
  rain: '#9fb4c8', cloud: '#22345a', smoke: '#8a97a8',
  cream: '#f1e9da', note: '#ece2c8', mono: '#c8d2e0',
};
const LEVEL = t => ss(seg(t, 4, 44));   // jar fills 0 -> 1 over t=4..44, then overflows
const GROOVE = t => ss(seg(t, 30, 46)); // groove in the stone step deepens 30..46

// ---------- camera: slow drift across one fixed street, not a wide world ----------
const LAY = {
  far: { par: .25, gy: 900, alpha: .9 },
  mid: { par: .55, gy: 1260, alpha: .95 },
  main: { par: 1, gy: 1420, alpha: 1 },
  fg: { par: 1.55, gy: 1920, alpha: 1 },
};
const camXf = monotone([[0, 0], [12, 20], [23, 60], [38, 120], [48, 90], [60, 100]]);
const camYf = t => 6 * eio(seg(t, 0, 60));
const REV = t => lerp(-300, 1400, eio(seg(t, 0.5, 4)));
// screen X for a world x on a layer (main layer is identity at cx=0)
const lx = (l, wx, cx) => 540 + (wx - 540) * LAY[l].par - cx * LAY[l].par;

// ---------- world: stroke lists built once, painted in over time ----------
const OBJ = {};   // name -> { list, lay, wx, gy, t0, t1 }
const STARS = [], CLOUDS = [];
function S(list, pts, w, col, o = {}) { list.push(mk(pts, w, col, o)); return list; }
function addObj(name, lay, wx, gy, t0, t1, buildFn) {
  const list = []; buildFn(list);
  OBJ[name] = { list, lay, wx, gy, t0, t1 };
  return OBJ[name];
}
function drawObj(name, t, cx, cy) {
  const o = OBJ[name]; if (!o) return;
  const p = ss(seg(t, o.t0, o.t1)); if (p <= 0) return;
  const X = lx(o.lay, o.wx, cx), Y = o.gy + cy * LAY[o.lay].par;
  ctx.setTransform(1, 0, 0, 1, X, Y);
  ctx.globalAlpha = LAY[o.lay].alpha;
  drawList(ctx, o.list, p);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
}

function build() {
  // ---- far: distant rooftops + one church tower, dark silhouettes ----
  addObj('rooftops', 'far', 540, 900, 0.6, 3.0, L => {
    // five neighbouring rooftops across the street
    const roofs = [[-620, 150, 190], [-420, 120, 150], [-190, 170, 210], [60, 130, 170], [330, 150, 200]];
    for (const [x, w, h] of roofs) {
      S(L, qcurve(x, 0, x + w, 0, 0, 4), 10, NIGHT.far2, { prof: 'even', nb: 0, a: .9 });
      S(L, [[x + 8, 0], [x + w / 2, -h], [x + w - 8, 0]], 34, NIGHT.far, { prof: 'leaf', nb: 0, a: .85 });
      S(L, qcurve(x + w / 2 - 14, -h + 10, x + w / 2 - 14, -h - 34, 0, 4), 10, NIGHT.far, { prof: 'even', nb: 0, a: .85 });
    }
    // church tower, far right, with a tiny cold bell window (NOT warm — the house window is the only warm light)
    S(L, qcurve(470, 0, 470, -260, 0, 4), 44, NIGHT.far, { prof: 'even', nb: 0, a: .85 });
    S(L, [[470, -260], [492, -300], [514, -260]], 16, NIGHT.far, { prof: 'leaf', nb: 0, a: .85 });
    S(L, qcurve(492, -238, 492, -206, 0, 4), 8, '#5a6f92', { prof: 'even', nb: 0, a: .7 });
  });
  // ---- mid: wooden fence (left), one bare winter tree (right, NO leaves) ----
  addObj('fence', 'mid', 180, 1260, 1.0, 3.2, L => {
    for (let k = 0; k < 4; k++) {
      const x = -140 + k * 95;
      S(L, qcurve(x, 0, x, -150, 0, 4), 14, NIGHT.mid, { prof: 'even', nb: 0, a: .95 });
      S(L, qcurve(x - 8, -150, x + 8, -150, 0, 2), 6, NIGHT.mid, { prof: 'even', nb: 0, a: .95 });
    }
    S(L, qcurve(-160, -60, 160, -60, 0, 6), 10, NIGHT.mid, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-160, -110, 160, -110, 0, 6), 10, NIGHT.mid, { prof: 'even', nb: 0, a: .9 });
  });
  addObj('bareTree', 'mid', 930, 1260, 1.2, 3.6, L => {
    // trunk + bare branches: a winter tree, drawn with trunk-profile strokes
    S(L, qcurve(0, 0, -14, -260, 30, 10), 26, NIGHT.mid, { prof: 'trunk', nb: 3, a: .95 });
    const branches = [[-14, -260, -120, -380], [-14, -260, 40, -400], [-10, -200, -90, -300], [-8, -220, 90, -330], [-12, -160, 70, -250], [-14, -280, -60, -360]];
    for (const [x0, y0, x1, y1] of branches)
      S(L, qcurve(x0, y0, x1, y1, rnd(-30, 30), 8), 7, NIGHT.mid, { prof: 'tip', nb: 0, a: .9 });
  });
  // (no gate object: it sat behind the house wall and was invisible.
  //  The footprints carry the "same walk, every night" ritual instead.)
  // ---- main: THE HOUSE ----
  addObj('house', 'main', 540, 1420, 0.5, 3.0, L => {
    // walls: solid wash (vertical broad strokes) so the house reads as a house, not a wireframe
    S(L, qcurve(-260, 0, 260, 0, 0, 6), 14, NIGHT.wallEdge, { prof: 'even', nb: 0, a: .9 });
    for (let k = 0; k < 5; k++) S(L, qcurve(-230 + k * 115, -16, -230 + k * 115, -545, 0, 6), 74, NIGHT.wall, { prof: 'even', nb: 0, a: .5 });
    for (let k = 0; k < 3; k++) S(L, qcurve(-250 + k * 8, -10 - k * 4, 250 - k * 8, -10 - k * 4, -180, 8), 46, NIGHT.wall, { prof: 'leaf', nb: 0, a: .55 });
    S(L, qcurve(-260, 0, -260, -560, 0, 8), 10, NIGHT.wallEdge, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(260, 0, 260, -560, 0, 8), 10, NIGHT.wallEdge, { prof: 'even', nb: 0, a: .9 });
    // roof: filled triangle (bands under the ridge), not just a ridge line
    S(L, [[-300, -560], [0, -800], [300, -560]], 40, NIGHT.roof, { prof: 'leaf', nb: 0, a: .9 });
    S(L, qcurve(-225, -600, 225, -600, 0, 6), 56, NIGHT.roof, { prof: 'leaf', nb: 0, a: .7 });
    S(L, qcurve(-165, -665, 165, -665, 0, 6), 52, NIGHT.roof, { prof: 'leaf', nb: 0, a: .7 });
    S(L, qcurve(-105, -730, 105, -730, 0, 6), 48, NIGHT.roof, { prof: 'leaf', nb: 0, a: .7 });
    S(L, qcurve(-300, -560, 0, -800, 0, 8), 12, NIGHT.roofEdge, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(0, -800, 300, -560, 0, 8), 12, NIGHT.roofEdge, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-310, -552, 310, -552, 0, 8), 10, NIGHT.roofEdge, { prof: 'even', nb: 0, a: .9 });
    // chimney
    S(L, qcurve(150, -700, 150, -830, 0, 4), 34, NIGHT.roof, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(130, -830, 190, -830, 0, 3), 10, NIGHT.roofEdge, { prof: 'even', nb: 0, a: .9 });
    // door (left), with a thin warm sliver: someone is home
    S(L, qcurve(-220, 0, -220, -330, 0, 6), 10, NIGHT.wallEdge, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-110, 0, -110, -330, 0, 6), 10, NIGHT.wallEdge, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-220, -330, -110, -330, -40, 6), 10, NIGHT.wallEdge, { prof: 'even', nb: 0, a: .9 });
    for (let k = 0; k < 3; k++) S(L, qcurve(-212 + k * 6, -8 - k * 4, -118 + k * 6, -8 - k * 4, -120, 6), 30, NIGHT.door, { prof: 'leaf', nb: 0, a: .6 });
    S(L, qcurve(-118, -20, -118, -310, 0, 6), 4, NIGHT.warmDeep, { prof: 'even', nb: 0, a: .85 });
    // window frame (right) — the glow itself is drawn live, the frame is strokes
    // (mullion cross is drawn in drawWindow, AFTER the warm fill, so it stays visible)
    S(L, qcurve(-50, -540, -50, -300, 0, 6), 10, NIGHT.wallEdge, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(140, -540, 140, -300, 0, 6), 10, NIGHT.wallEdge, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(-50, -540, 140, -540, 0, 4), 10, NIGHT.wallEdge, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(-50, -300, 140, -300, 0, 4), 12, NIGHT.wallEdge, { prof: 'even', nb: 0, a: .95 });
    // mullion cross (drawn after the warm fill, so it stays visible)
    S(L, qcurve(45, -540, 45, -300, 0, 4), 7, NIGHT.door, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-50, -420, 140, -420, 0, 4), 7, NIGHT.door, { prof: 'even', nb: 0, a: .9 });
    // (mullions are also re-drawn live in drawWindow over the glow)
    // windowsill (jar + one pot sit on it)
    S(L, qcurve(-70, -292, 170, -292, 0, 4), 12, NIGHT.wallEdge, { prof: 'even', nb: 0, a: .95 });
  });
  // ---- main: the jar on the windowsill (glass outline; water drawn live) ----
  addObj('jar', 'main', 700, 1128, 0.8, 2.2, L => {
    S(L, qcurve(-26, 0, -26, -86, 0, 6), 4, '#8aa5b5', { prof: 'even', nb: 0, a: .85 });
    S(L, qcurve(26, 0, 26, -86, 0, 6), 4, '#8aa5b5', { prof: 'even', nb: 0, a: .85 });
    S(L, qcurve(-26, 0, 26, 0, -5, 6), 4, '#8aa5b5', { prof: 'even', nb: 0, a: .85 });
    S(L, qcurve(-26, -86, 26, -86, 0, 4), 4, '#a8bfcc', { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-18, -12, -18, -72, 0, 4), 2.5, '#dfe9f2', { prof: 'even', nb: 0, a: .7 });
  });
  // ---- main: ONE pot on the sill — the only plant in the film, and it is small ----
  addObj('pot', 'main', 452, 1128, 1.0, 2.4, L => {
    S(L, [[-16, 0], [16, 0], [12, -26], [-12, -26]], 8, '#7a4a3a', { prof: 'leaf', nb: 0, a: .9 });
    S(L, qcurve(-6, -26, -14, -58, 0, 4), 4, '#4a6b4f', { prof: 'tip', nb: 0, a: .9 });
    S(L, qcurve(0, -26, 4, -62, 0, 4), 4, '#557a58', { prof: 'tip', nb: 0, a: .9 });
    S(L, qcurve(6, -26, 16, -54, 0, 4), 4, '#4a6b4f', { prof: 'tip', nb: 0, a: .9 });
    S(L, qcurve(-14, -58, -24, -52, 0, 3), 5, '#557a58', { prof: 'leaf', nb: 0, a: .85 });
    S(L, qcurve(4, -62, 12, -72, 0, 3), 5, '#4a6b4f', { prof: 'leaf', nb: 0, a: .85 });
  });
  // ---- main: stone steps + path (the worn step is the film's second focus) ----
  addObj('steps', 'main', 375, 1420, 1.2, 3.2, L => {
    for (let k = 0; k < 3; k++) {
      const y = k * 34, w = 190 - k * 22;
      S(L, qcurve(-w / 2, y, w / 2, y, 0, 6), 30, k === 0 ? NIGHT.stepWet : NIGHT.step, { prof: 'leaf', nb: 0, a: .8 });
      S(L, qcurve(-w / 2, y - 6, w / 2, y - 6, 0, 6), 5, NIGHT.stepWet, { prof: 'even', nb: 0, a: .7 });
    }
    // wet sheen on the top step
    S(L, qcurve(-70, 8, 70, 8, 0, 4), 8, '#4a628c', { prof: 'even', nb: 0, a: .5 });
  });
  addObj('path', 'main', 540, 1520, 1.4, 3.4, L => {
    // flagstones from the steps to the gate
    const stones = [[-160, 30, 90], [-40, 60, 80], [70, 40, 90], [-120, 120, 100], [10, 140, 90], [120, 130, 100], [-60, 220, 110], [80, 230, 110]];
    for (const [x, y, w] of stones)
      S(L, qcurve(x - w / 2, y, x + w / 2, y, 0, 4), 16, NIGHT.path, { prof: 'leaf', nb: 0, a: .7 });
  });
  // ---- stars + clouds (screen-fixed sky, drawn live) ----
  withSeed(5, () => {
    for (let i = 0; i < 24; i++) STARS.push({ x: rnd(40, 1040), y: rnd(50, 520), r: rnd(1, 2.2), ph: rnd(0, 6.28) });
  });
  withSeed(9, () => {
    for (let i = 0; i < 3; i++) CLOUDS.push({ x: rnd(0, 900), y: rnd(120, 420), w: rnd(260, 420), sp: rnd(4, 9), ph: rnd(0, 6.28) });
  });
  window.PL_COUNTS = { far: 7, mid: 2, main: 7, fg: 4, clouds: 3, stars: 24, rain: 120, notes: 4, totalObjects: 47 };
}

// ---------- night wash: dark blue over the warm paper, texture still showing ----------
function drawNight(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, rgba(NIGHT.skyTop, .93)); g.addColorStop(.5, rgba(NIGHT.skyMid, .94)); g.addColorStop(1, rgba(NIGHT.skyBot, .96));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function drawSky(t, cx) {
  // stars (twinkle very slowly — night, not a disco)
  for (let i = 0; i < STARS.length; i++) {
    const s = STARS[i];
    ctx.globalAlpha = .3 + .25 * Math.sin(t * .6 + s.ph);
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fillStyle = '#dfe6ee'; ctx.fill();
  }
  ctx.globalAlpha = 1;
  // pale moon, small and dim — the window is the warm light, the moon is just night
  const mx = 860 - cx * .05, my = 180;
  const halo = ctx.createRadialGradient(mx, my, 10, mx, my, 130);
  halo.addColorStop(0, rgba('#dfe6ee', .28)); halo.addColorStop(1, rgba('#dfe6ee', 0));
  ctx.fillStyle = halo; ctx.fillRect(mx - 130, my - 130, 260, 260);
  ctx.beginPath(); ctx.arc(mx, my, 44, 0, 7); ctx.fillStyle = rgba('#dfe6ee', .6); ctx.fill();
  // three slow cloud washes crossing the moon
  for (const c of CLOUDS) {
    const X = ((c.x + t * c.sp) % 1400) - 160;
    ctx.save(); ctx.globalAlpha = .8;
    drawS(ctx, mk(qcurve(X, c.y, X + c.w, c.y + 8, 0, 8), 30, NIGHT.cloud, { prof: 'leaf', nb: 0, a: .85 }));
    drawS(ctx, mk(qcurve(X + 40, c.y + 26, X + c.w - 60, c.y + 30, 0, 8), 22, NIGHT.cloud, { prof: 'leaf', nb: 0, a: .8 }));
    ctx.restore();
  }
}
function mistBand(y0, y1, a) {
  if (a <= 0) return; const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, rgba('#8a97a8', 0)); g.addColorStop(.5, rgba('#8a97a8', a)); g.addColorStop(1, rgba('#8a97a8', 0));
  ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0);
}

// ---------- THE WINDOW: the one warm focus, glowing the whole film ----------
function drawWindow(t, cx, cy) {
  const X = lx('main', 540, cx), Y = LAY.main.gy + cy; // house anchor
  const wx0 = X - 50, wy0 = Y - 540, wx1 = X + 140, wy1 = Y - 300;
  const cxw = (wx0 + wx1) / 2, cyw = (wy0 + wy1) / 2;
  const flick = .86 + .06 * Math.sin(t * .7) + .04 * Math.sin(t * 1.9 + 2); // stays ON, breathes slightly
  // halo spilling onto the wall
  const halo = ctx.createRadialGradient(cxw, cyw, 20, cxw, cyw, 340);
  halo.addColorStop(0, rgba(NIGHT.warm, .34 * flick)); halo.addColorStop(1, rgba(NIGHT.warm, 0));
  ctx.fillStyle = halo; ctx.fillRect(cxw - 340, cyw - 340, 680, 680);
  // warm panes
  const g = ctx.createLinearGradient(wx0, wy0, wx1, wy1);
  g.addColorStop(0, rgba(NIGHT.warmCore, .98 * flick)); g.addColorStop(1, rgba(NIGHT.warmDeep, .95 * flick));
  ctx.fillStyle = g; ctx.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
  // mullion cross over the glow
  ctx.strokeStyle = rgba(NIGHT.door, .92); ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cxw, wy0); ctx.lineTo(cxw, wy1); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(wx0, cyw); ctx.lineTo(wx1, cyw); ctx.stroke();
  // a curtain edge, half-drawn: someone is awake in there
  ctx.fillStyle = rgba('#c98f3e', .5 * flick);
  ctx.beginPath(); ctx.moveTo(wx0, wy0); ctx.quadraticCurveTo(wx0 + 46, cyw, wx0, wy1); ctx.lineTo(wx0 + 26, wy1); ctx.quadraticCurveTo(wx0 + 58, cyw, wx0 + 26, wy0); ctx.closePath(); ctx.fill();
  // warm spill on the sill + the jar beside it
  ctx.fillStyle = rgba(NIGHT.warm, .22 * flick);
  ctx.beginPath(); ctx.ellipse(cxw, Y - 292, 130, 16, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(X + 160, Y - 292, 70, 12, 0, 0, 7); ctx.fill();
}
// rain sliding down the window glass (seen against the warm light)
function drawWindowDrops(t, cx, cy) {
  const X = lx('main', 540, cx), Y = LAY.main.gy + cy;
  const x0 = X - 50, y0 = Y - 540, x1 = X + 140, y1 = Y - 300;
  for (let i = 0; i < 10; i++) {
    const dx = x0 + 12 + hash(i + 11) * (x1 - x0 - 24);
    const dy = y0 + ((hash(i + 3) * 200 + t * (16 + hash(i) * 26)) % 220);
    ctx.save(); ctx.globalAlpha = .85;
    ctx.beginPath(); ctx.ellipse(dx, dy, 3, 5.5, 0, 0, 7); ctx.fillStyle = '#e8f0f4'; ctx.fill();
    ctx.beginPath(); ctx.ellipse(dx, dy + 8, 1.5, 4, 0, 0, 7); ctx.fillStyle = rgba('#e8f0f4', .5); ctx.fill();
    ctx.restore();
  }
}
// chimney smoke: faint curls, the house is alive
function drawSmoke(t, cx, cy) {
  const X = lx('main', 540, cx), Y = LAY.main.gy + cy;
  for (let k = 0; k < 3; k++) {
    const age = (t * .1 + k / 3) % 1;
    const sx = X + 160 + age * 70 + Math.sin(t + k * 2) * 8, sy = Y - 830 - age * 170;
    ctx.save(); ctx.globalAlpha = (1 - age) * .16;
    ctx.beginPath(); ctx.arc(sx, sy, 16 + age * 30, 0, 7); ctx.fillStyle = NIGHT.smoke; ctx.fill();
    ctx.restore();
  }
}

// ---------- the jar: water rises 4..44, then overflows ----------
function drawJarWater(t, cx, cy) {
  const X = lx('main', 700, cx), Y = LAY.main.gy + cy - 292; // jar sits on the sill
  const lv = LEVEL(t); if (lv <= 0) return;
  const wH = lv * 78, top = Y - wH;
  ctx.save();
  ctx.beginPath(); ctx.rect(X - 22, top, 44, wH); ctx.clip();
  ctx.fillStyle = rgba('#5a8fb0', .6); ctx.fillRect(X - 22, top, 44, wH);
  ctx.fillStyle = rgba('#3f7fa8', .4); ctx.fillRect(X - 22, Y - wH * .5, 44, wH * .5);
  ctx.restore();
  ctx.save(); ctx.strokeStyle = rgba('#e8f0f4', .85); ctx.lineWidth = 2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(X - 20, top); ctx.quadraticCurveTo(X, top + Math.sin(t * 3) * 2, X + 20, top); ctx.stroke();
  ctx.restore();
  // overflow from t=44: a thin stream spills from the rim down the wall to the step
  const ov = ss(seg(t, 44, 46));
  if (ov > 0) {
    ctx.save(); ctx.globalAlpha = ov; ctx.strokeStyle = rgba('#5a8fb0', .65); ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(X + 24, Y - 80); ctx.quadraticCurveTo(X + 60, Y + 60, X + 40, LAY.main.gy + cy + 40); ctx.stroke();
    ctx.restore();
  }
}
function heroDrop(t, cx, cy) {
  if (t < 0.4 || t > 46) return;
  const X = lx('main', 700, cx), Y = LAY.main.gy + cy - 292;
  const cyc = (t * 0.5) % 1, y = lerp(Y - 300, Y - LEVEL(t) * 78, cyc * cyc);
  const a = cyc < .9 ? 1 : 1 - (cyc - .9) / .1;
  ctx.save(); ctx.globalAlpha = a;
  ctx.beginPath(); ctx.ellipse(X, y, 4, 6.5, 0, 0, 7); ctx.fillStyle = rgba('#7fb4d8', .95); ctx.fill();
  ctx.restore();
}
// ---------- the stone step: groove deepens 30..46 ----------
function drawGroove(t, cx, cy) {
  const g = GROOVE(t); if (g <= 0) return;
  const X = lx('main', 375, cx), Y = LAY.main.gy + cy;
  ctx.save(); ctx.globalAlpha = .9;
  ctx.strokeStyle = rgba('#0e1830', .9); ctx.lineWidth = 3 + 10 * g; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(X - 80, Y + 6); ctx.quadraticCurveTo(X - 10, Y + 2 - 8 * g, X + 80, Y + 8); ctx.stroke();
  ctx.strokeStyle = rgba('#5a8fb0', .7); ctx.lineWidth = 2 + 4 * g;
  ctx.beginPath(); ctx.moveTo(X - 70, Y + 5); ctx.quadraticCurveTo(X - 10, Y + 1 - 8 * g, X + 70, Y + 7); ctx.stroke();
  ctx.restore();
}
// ---------- tally marks ON THE DOOR: day after day ----------
function drawTally(t, cx, cy) {
  const X = lx('main', 540, cx), Y = LAY.main.gy + cy;
  const x0 = X - 210, y0 = Y - 240; // on the door, upper half
  for (let gI = 0; gI < 4; gI++) {
    const gt = seg(t, 12 + gI * .9, 12.9 + gI * .9); if (gt <= 0) continue;
    const gx = x0 + gI * 24;
    ctx.save(); ctx.globalAlpha = .85; ctx.strokeStyle = NIGHT.note; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    for (let k = 0; k < 4; k++) {
      const mt = seg(t, 12 + gI * .9 + k * .15, 12.4 + gI * .9 + k * .15); if (mt <= 0) continue;
      ctx.beginPath(); ctx.moveTo(gx + k * 4.5, y0); ctx.lineTo(gx + k * 4.5, y0 - 26 * mt); ctx.stroke();
    }
    const dt = seg(t, 12.6 + gI * .9, 13.1 + gI * .9);
    if (dt > 0) { ctx.beginPath(); ctx.moveTo(gx - 3, y0 - 4); ctx.lineTo(gx + 16, y0 - 22 * dt); ctx.stroke(); }
    ctx.restore();
  }
}
// ---------- footprints on the path: the same walk, every night ----------
function drawFootprints(t, cx, cy) {
  const X = lx('main', 540, cx), Y = LAY.main.gy + cy;
  for (let k = 0; k < 8; k++) {
    const a = ss(seg(t, 12 + k * 3.2, 13.5 + k * 3.2)); if (a <= 0) continue;
    const u = k / 7, px = X - 60 + u * 120 + (k % 2 ? 14 : -14), py = Y + 110 + u * 190;
    ctx.save(); ctx.globalAlpha = a * .5;
    ctx.beginPath(); ctx.ellipse(px, py, 12, 22, (k % 2 ? .12 : -.12), 0, 7); ctx.fillStyle = '#0e1830'; ctx.fill();
    ctx.restore();
  }
}
// ---------- the wet road: puddles, window-light reflections, rain ripples ----------
function drawRoad(t, cx, cy) {
  const Y0 = 1650 + cy * LAY.fg.par;
  // road wash
  ctx.fillStyle = rgba(NIGHT.road, .92); ctx.fillRect(0, Y0, W, H - Y0);
  const puddles = [[210, 1740, 150, 34], [540, 1800, 190, 40], [870, 1745, 140, 32]];
  for (let pi = 0; pi < puddles.length; pi++) {
    const [wx, wy, rx, ry] = puddles[pi];
    const X = lx('fg', wx, cx), Y = wy + cy * LAY.fg.par;
    // puddle
    ctx.save(); ctx.globalAlpha = .95;
    ctx.beginPath(); ctx.ellipse(X, Y, rx, ry, 0, 0, 7); ctx.fillStyle = NIGHT.puddle; ctx.fill();
    ctx.restore();
    // the warm window, reflected: vertical streaks that wobble with the rain
    const wx0 = lx('main', 540, cx);
    const reflX = X + (wx0 - X) * .12;
    for (let k = 0; k < 4; k++) {
      const wob = Math.sin(t * 1.3 + pi * 2 + k) * 6;
      ctx.save(); ctx.globalAlpha = .3 + .14 * Math.sin(t * 1.1 + pi + k * 1.7);
      ctx.strokeStyle = NIGHT.warm; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(reflX - 24 + k * 16 + wob, Y - ry * .55); ctx.lineTo(reflX - 24 + k * 16 - wob, Y + ry * .55); ctx.stroke();
      ctx.restore();
    }
    // rain ripples: expanding rings
    for (let k = 0; k < 3; k++) {
      const age = (t * .55 + pi * .31 + k / 3) % 1;
      ctx.save(); ctx.globalAlpha = (1 - age) * .45;
      ctx.strokeStyle = '#c8d6e4'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(X + (hash(pi * 7 + k) - .5) * rx, Y + (hash(pi * 3 + k) - .5) * ry, age * rx * .5 + 4, age * ry * .5 + 2, 0, 0, 7); ctx.stroke();
      ctx.restore();
    }
  }
}
// ---------- the runoff becomes a quiet river along the road (38..48) ----------
function drawRunoff(t, cx, cy) {
  const pa = ss(seg(t, 38, 42)); if (pa <= 0) return;
  const Y0 = 1760 + cy * LAY.fg.par;
  ctx.save(); ctx.globalAlpha = pa;
  ctx.beginPath();
  for (let x = -20; x <= 1100; x += 40) {
    const y = Y0 + 60 + Math.sin(x / 180) * 14 - ss(seg(x, 500, 800)) * 30;
    x === -20 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  for (let x = 1100; x >= -20; x -= 40) {
    const y = Y0 + 110 + Math.sin(x / 180 + 1) * 12 - ss(seg(x, 500, 800)) * 30;
    ctx.lineTo(x, y);
  }
  ctx.closePath(); ctx.fillStyle = rgba('#2a4a6e', .75); ctx.fill();
  // window light shimmering on the little river
  for (let k = 0; k < 6; k++) {
    const x = 200 + k * 130 + Math.sin(t * .8 + k) * 10;
    ctx.globalAlpha = pa * (.25 + .12 * Math.sin(t * 1.5 + k * 2));
    ctx.strokeStyle = NIGHT.warm; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, Y0 + 78); ctx.lineTo(x + 14, Y0 + 92); ctx.stroke();
  }
  ctx.restore();
}
// ---------- rain: the film's central motion, falling the whole film ----------
function drawRain(t, cx) {
  ctx.strokeStyle = rgba(NIGHT.rain, .3); ctx.lineWidth = 1.5; ctx.lineCap = 'round';
  ctx.beginPath();
  const N = 120;
  for (let i = 0; i < N; i++) {
    const x = ((hash(i) * 2300 - t * 140) % 2300 + 2300) % 2300 - 150;
    const y = ((hash(i + .37) * 1250 + t * (950 + hash(i + 2) * 320)) % 1250) - 100;
    ctx.moveTo(x, y); ctx.lineTo(x - 7, y + 28 + hash(i + 5) * 14);
  }
  ctx.stroke();
  // a few brighter streaks crossing the window light
  ctx.strokeStyle = rgba('#ffd98a', .45); ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const x = 480 + ((hash(i + 40) * 300 - t * 160) % 300 + 300) % 300;
    const y = ((hash(i + 9) * 500 + t * 1000) % 500) + 820;
    ctx.moveTo(x, y); ctx.lineTo(x - 6, y + 26);
  }
  ctx.stroke();
}

// ---------- annotations: hand notes in pale cream, max 4 + one gauge ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba('#0b1526', .9); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || NIGHT.note, (o.a ?? .92)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
  ctx.restore();
}
function leader(x0, y0, x1, y1, p, bend = 20, a = .7) {
  if (p <= 0) return;
  const pts = qcurve(x0, y0, x1, y1, bend, 16), m = Math.max(1, Math.round(16 * clamp(p)));
  ctx.beginPath(); for (let i = 0; i <= m; i++) i ? ctx.lineTo(pts[i][0], pts[i][1]) : ctx.moveTo(pts[i][0], pts[i][1]);
  ctx.strokeStyle = rgba(NIGHT.note, a); ctx.lineWidth = 1.6; ctx.lineCap = 'round'; ctx.stroke();
  if (p >= 1) { ctx.beginPath(); ctx.arc(x1, y1, 3, 0, 7); ctx.fillStyle = rgba(NIGHT.note, a); ctx.fill(); }
}
function note(t, t0, t1, ax, ay, lx_, ly_, txt, o = {}) {
  const f = 1 - ss(seg(t, t1 - .5, t1)); if (t < t0 || f <= 0) return;
  ctx.globalAlpha = f;
  leader(lx_ + (o.lead ?? 0), ly_ + 18, ax, ay, seg(t, t0, t0 + .6), o.bend ?? 18);
  hand(txt, lx_, ly_, seg(t, t0 + .3, t0 + 1.3), o);
  ctx.globalAlpha = 1;
}
function drawNotes(t, cx, cy) {
  const X = lx('main', 540, cx), Y = LAY.main.gy + cy;
  // jar note
  note(t, 1.0, 8.0, X + 160, Y - 380, X + 220, Y - 520, 'one drop, almost nothing');
  // tally note (anchor: the marks on the door)
  note(t, 11.0, 16.5, X - 160, Y - 250, X - 330, Y - 460, 'day after day');
  // step note
  note(t, 25.0, 31.0, X - 160, Y + 10, X - 330, Y - 150, 'worn by drops, not by force');
  // river note
  note(t, 42.0, 47.0, X + 200, Y + 380, X + 330, Y + 220, 'the river remembers every drop');
  // measured gauge: DAY 1 → DAY 365, a thin line growing with the jar level
  const ga = (ss(seg(t, 12, 13.5)) * (1 - ss(seg(t, 23, 24.5)))) + (ss(seg(t, 41, 42.5)) * (1 - ss(seg(t, 47, 48))));
  if (ga > 0) {
    const prog = LEVEL(t);
    ctx.save(); ctx.globalAlpha = clamp(ga, 0, 1); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = '400 20px "IBM Plex Mono"'; ctx.fillStyle = rgba(NIGHT.mono, .85);
    ctx.fillText('D A Y   1   →   D A Y   3 6 5', 60, 1560);
    ctx.strokeStyle = rgba(NIGHT.mono, .8); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(60, 1590); ctx.lineTo(60 + 120 + 180 * prog, 1590); ctx.stroke();
    ctx.fillStyle = NIGHT.warm; ctx.beginPath(); ctx.arc(60 + 120 + 180 * prog, 1590, 7, 0, 7); ctx.fill();
    ctx.restore();
  }
}

// ---------- per-word subtitles: cream text on the dark road, dark halo ----------
function wrapWords(words, maxW) {
  const lines = []; let cur = []; let w = 0;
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
  ctx.shadowColor = rgba('#0b1526', .95); ctx.shadowBlur = 18;
  lines.forEach((line, li) => {
    const total = line.reduce((a, wd) => a + ctx.measureText(wd[0] + ' ').width, 0);
    let x = 540 - total / 2;
    for (const wd of line) {
      const spoken = t >= wd[2], current = t >= wd[1] && t < wd[2];
      ctx.fillStyle = current ? NIGHT.cream : spoken ? rgba(NIGHT.cream, .9) : rgba(NIGHT.cream, .5);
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
  drawNight(t);
  drawSky(t, cx);
  drawObj('rooftops', t, cx, cy);
  mistBand(820 + cy * .3, 1000 + cy * .3, .14);
  drawObj('fence', t, cx, cy);
  drawObj('bareTree', t, cx, cy);
  drawObj('house', t, cx, cy);
  drawWindow(t, cx, cy);
  drawSmoke(t, cx, cy);
  drawObj('jar', t, cx, cy);
  drawObj('pot', t, cx, cy);
  drawObj('steps', t, cx, cy);
  drawObj('path', t, cx, cy);
  drawTally(t, cx, cy);
  drawFootprints(t, cx, cy);
  drawJarWater(t, cx, cy);
  heroDrop(t, cx, cy);
  drawGroove(t, cx, cy);
  drawRoad(t, cx, cy);
  drawRunoff(t, cx, cy);
  drawRain(t, cx);
  drawWindowDrops(t, cx, cy);
  drawNotes(t, cx, cy);
}
