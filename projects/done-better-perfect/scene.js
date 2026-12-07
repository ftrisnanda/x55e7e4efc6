// Done Is Better Than Perfect — film 14 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE sketchbook page on a desk, tracked the whole film. The page starts as
// a rough pencil sketch of a small house and is inked in stroke by stroke
// until it becomes a finished drawing with a red checkmark. Palette: warm
// cream paper, graphite grey, ink black, one soft indigo wash — the ONLY
// warm accents are a small red eraser and one red checkmark. No gold wash,
// no garden, no forest, no leaves.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: window + sketchbook + pencil +
// eraser + pen + bin + pinned page + lamp. LESSON from film 8: mid-layer
// parallax (0.55) shifts objects toward centre — objects beside the focus
// live on the MAIN layer (or much wider world-x). Camera nearly fixed.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 5.248, 'Look at this page. It is messy, crooked, full of crossed-out lines — and it exists.'],
  ['v02', 7.0, 4.13, 'Perfect would still be in your head. Done is here, in your hands, breathing.'],
  ['v03', 14.5, 5.056, 'You keep waiting for the perfect first line. But the pencil only moves when you do.'],
  ['v04', 20.5, 4.514, 'So draw the rough sketch. Let it be ugly. Ugly is the price of real.'],
  ['v05', 27.5, 5.376, 'A finished page teaches you more than a perfect plan ever will — it shows you what works.'],
  ['v06', 34.5, 4.497, 'Ship the draft. You can sharpen it tomorrow, but only if it exists today.'],
  ['v07', 42.5, 6.229, 'The masters you admire did not start with masterpieces. They started with pages like this one.'],
  ['v08', 49.0, 3.786, 'Done is better than perfect. Put the pencil down — and begin.'],
];
window.VO = VO;
// First pencil lines ~8 s. Eraser rubs out the chimney ~17 s. Rough sketch
// completes ~24 s. Ink begins ~28 s. Indigo wash ~36 s. Ball in bin ~38 s.
// Red checkmark lands ~45 s. Finished page joins the wall ~41–49 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 7.0, type: 'pencil' },
  { t: 8.0, type: 'pencil' },
  { t: 10.0, type: 'brush', d: 2.0 },
  { t: 14.0, type: 'pencil' },
  { t: 17.0, type: 'erase' },
  { t: 20.0, type: 'brush', d: 2.0 },
  { t: 24.0, type: 'pencil' }, { t: 24.0, type: 'brush', d: 2.0 },
  { t: 28.0, type: 'pen' },
  { t: 30.0, type: 'brush', d: 2.0 },
  { t: 36.0, type: 'brush', d: 2.4 },
  { t: 38.0, type: 'crumple' },
  { t: 41.0, type: 'pencil' },
  { t: 44.0, type: 'birds' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: paper and ink; red eraser + red check only ----------
const PAL = {
  wallTop: '#f2ecdc', wallLow: '#e7dcc2',
  deskTop: '#7a5c42', deskLow: '#5e4630', deskEdge: '#96754f',
  skyTop: '#b3c4d4', skyLow: '#f4e8cd',
  skyBrightTop: '#a5bcd2', skyBrightLow: '#f8efdb',
  sun: '#f5edd8',
  frameWood: '#5d4630', frameEdge: '#7d6244',
  page: '#fbf7ec', pageShade: '#efe6d0', pageEdge: '#d8cfb8',
  cover: '#6b6f75', coverDark: '#4a4e54',
  graphite: '#6b6f75', graphiteLight: '#9aa0a6',
  ink: '#1f2326', inkSoft: '#3a3f45',
  indigo: '#5a6b8a', indigoLight: '#7d90b0',
  red: '#c0392b', redDark: '#96281b',
  lampMetal: '#4a4e54', lampShade: '#5d6167',
  binWire: '#8a8d92',
  note: '#7d6a4d', mono: '#8a7a5e',
};

// ---------- camera: nearly fixed, tiny drift only ----------
const LAY = {
  far: { par: .25, gy: 400, alpha: .95 },
  mid: { par: .55, gy: 900, alpha: .97 },
  main: { par: 1, gy: 1500, alpha: 1 },
  fg: { par: 1.4, gy: 1920, alpha: 1 },
};
const camXf = monotone([[0, 0], [20, 5], [40, -4], [60, 3]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const lx = (l, wx, cx) => 540 + (wx - 540) * LAY[l].par - cx * LAY[l].par;

// ---------- world: stroke lists built once, painted in over time ----------
const MOTES = [];
let PENCIL = [], PENCIL_CHIMNEY = [], INKSTROKES = [], CHECK = [];
function circlePts(cx, cy, r, n = 20) {
  const pts = [];
  for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
  return pts;
}
// The house sketch, in absolute page coordinates. Page: x 190–890, y 1290–1640.
function houseStrokes(list, col, w, o) {
  const S = (pts, ww) => list.push(mk(pts, ww ?? w, col, o));
  S(qcurve(330, 1560, 750, 1560, 0, 8), 5);            // ground line
  S(qcurve(430, 1420, 430, 1560, 0, 8), 5);            // left wall
  S(qcurve(650, 1420, 650, 1560, 0, 8), 5);            // right wall
  S(qcurve(410, 1420, 540, 1340, 0, 8), 6);            // roof left
  S(qcurve(670, 1420, 540, 1340, 0, 8), 6);            // roof right
  S(qcurve(510, 1480, 510, 1560, 0, 6), 5);            // door left
  S(qcurve(570, 1480, 570, 1560, 0, 6), 5);            // door right
  S(qcurve(510, 1480, 570, 1480, 0, 6), 5);            // door top
  S(qcurve(455, 1450, 500, 1450, 0, 6), 5);            // window top
  S(qcurve(500, 1450, 500, 1495, 0, 6), 5);            // window right
  S(qcurve(500, 1495, 455, 1495, 0, 6), 5);            // window bottom
  S(qcurve(455, 1495, 455, 1450, 0, 6), 5);            // window left
  S(qcurve(455, 1472, 500, 1472, 0, 4), 3);            // window cross h
  S(qcurve(477, 1450, 477, 1495, 0, 4), 3);            // window cross v
  S(circlePts(720, 1385, 26), 5);                      // sun
  return list;
}
function build() {
  withSeed(14, () => {
    for (let i = 0; i < 10; i++) MOTES.push({ x: rnd(300, 780), y: rnd(200, 560), r: rnd(1.5, 3), ph: rnd(0, 6.28), sp: rnd(4, 10), a: rnd(.3, .6) });
  });
  // rough pencil sketch of the house (graphite, sketchy) — appears 8–24 s
  houseStrokes(PENCIL, PAL.graphite, 5, { prof: 'even', nb: 0, a: .8, rough: .4 });
  // the chimney is its own pencil list: the eraser rubs it out 16.5–18.5 s
  PENCIL_CHIMNEY.push(mk(qcurve(600, 1330, 600, 1395, 0, 6), 5, PAL.graphite, { prof: 'even', nb: 0, a: .8, rough: .4 }));
  PENCIL_CHIMNEY.push(mk(qcurve(630, 1330, 630, 1380, 0, 6), 5, PAL.graphite, { prof: 'even', nb: 0, a: .8, rough: .4 }));
  PENCIL_CHIMNEY.push(mk(qcurve(600, 1330, 630, 1330, 0, 4), 5, PAL.graphite, { prof: 'even', nb: 0, a: .8, rough: .4 }));
  // ink over the pencil (clean, darker) — appears 28–40 s
  houseStrokes(INKSTROKES, PAL.ink, 7, { prof: 'even', nb: 2, a: .95, rough: .18 });
  INKSTROKES.push(mk(qcurve(600, 1330, 600, 1395, 0, 6), 7, PAL.ink, { prof: 'even', nb: 2, a: .95, rough: .18 }));
  INKSTROKES.push(mk(qcurve(630, 1330, 630, 1380, 0, 6), 7, PAL.ink, { prof: 'even', nb: 2, a: .95, rough: .18 }));
  INKSTROKES.push(mk(qcurve(600, 1330, 630, 1330, 0, 4), 7, PAL.ink, { prof: 'even', nb: 2, a: .95, rough: .18 }));
  // sun rays, ink only
  for (let k = 0; k < 6; k++) {
    const a = -Math.PI / 2 + k * Math.PI / 3;
    INKSTROKES.push(mk(qcurve(720 + Math.cos(a) * 34, 1385 + Math.sin(a) * 34, 720 + Math.cos(a) * 48, 1385 + Math.sin(a) * 48, 0, 3), 4, PAL.ink, { prof: 'tip', nb: 0, a: .9, rough: .2 }));
  }
  // red checkmark at the page corner — lands 44.5–46 s
  CHECK.push(mk(qcurve(762, 1568, 788, 1596, 0, 4), 11, PAL.red, { prof: 'even', nb: 0, a: .95, rough: .15 }));
  CHECK.push(mk(qcurve(788, 1596, 832, 1544, 0, 4), 11, PAL.red, { prof: 'even', nb: 0, a: .95, rough: .15 }));
  window.PL_COUNTS = { far: 4, mid: 0, main: 30, fg: 1, motes: 10, notes: 4, mono: 1, totalObjects: 52 };
}

// ---------- room: wall + desk as flat gradient rects (film 3 lesson) ----------
function drawRoom(t) {
  const g = ctx.createLinearGradient(0, 0, 0, 1250);
  g.addColorStop(0, rgba(PAL.wallTop, .96)); g.addColorStop(1, rgba(PAL.wallLow, .96));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1250);
  const f = ctx.createLinearGradient(0, 1250, 0, H);
  f.addColorStop(0, rgba(PAL.deskTop, .96)); f.addColorStop(1, rgba(PAL.deskLow, .96));
  ctx.fillStyle = f; ctx.fillRect(0, 1250, W, H - 1250);
  ctx.fillStyle = rgba(PAL.deskEdge, .9); ctx.fillRect(0, 1244, W, 8);
}
// ---------- window: pale afternoon sky, warm at the horizon ----------
function drawWindow(t, cx, cy) {
  const X0 = 240 - cx, Y0 = 120 + cy, X1 = 840 - cx, Y1 = 600 + cy;
  ctx.save();
  ctx.beginPath(); ctx.rect(X0, Y0, X1 - X0, Y1 - Y0); ctx.clip();
  const g = ctx.createLinearGradient(0, Y0, 0, Y1);
  g.addColorStop(0, rgba(PAL.skyTop, .97));
  g.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = g; ctx.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  // afternoon sun glow, low in the window
  const gx = 700 - cx * .25, gy = 540 + cy * .25;
  const halo = ctx.createRadialGradient(gx, gy, 10, gx, gy, 240);
  halo.addColorStop(0, rgba(PAL.sun, .5)); halo.addColorStop(1, rgba(PAL.sun, 0));
  ctx.fillStyle = halo; ctx.fillRect(gx - 240, gy - 240, 480, 480);
  // two soft clouds
  ctx.globalAlpha = .5;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.ellipse(420 - cx * .25, 260 + cy * .25, 90, 22, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(640 - cx * .25, 200 + cy * .25, 70, 18, 0, 0, 7); ctx.fill();
  ctx.globalAlpha = 1;
  ctx.restore();
  // frame: four bars + cross
  const p = ss(seg(t, 0.5, 2.5)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  ctx.fillStyle = rgba(PAL.frameWood, .97);
  ctx.fillRect(X0 - 14, Y0 - 14, X1 - X0 + 28, 16);
  ctx.fillRect(X0 - 14, Y1 - 2, X1 - X0 + 28, 16);
  ctx.fillRect(X0 - 14, Y0 - 14, 16, Y1 - Y0 + 28);
  ctx.fillRect(X1 - 2, Y0 - 14, 16, Y1 - Y0 + 28);
  ctx.fillStyle = rgba(PAL.frameWood, .9);
  ctx.fillRect((X0 + X1) / 2 - 6, Y0, 12, Y1 - Y0);
  ctx.fillRect(X0, (Y0 + Y1) / 2 - 6, X1 - X0, 12);
  ctx.strokeStyle = rgba(PAL.frameEdge, .7); ctx.lineWidth = 2;
  ctx.strokeRect(X0 - 14, Y0 - 14, X1 - X0 + 28, Y1 - Y0 + 28);
  ctx.restore();
}
// ---------- mini finished house (for the pinned pages): ink + red check ----------
function miniHouse(x0, y0, s) {
  ctx.save(); ctx.translate(x0, y0); ctx.scale(s, s);
  ctx.strokeStyle = rgba(PAL.ink, .95); ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(10, 90); ctx.lineTo(10, 50); ctx.lineTo(50, 20); ctx.lineTo(90, 50); ctx.lineTo(90, 90); ctx.closePath();
  ctx.moveTo(10, 50); ctx.lineTo(50, 20); ctx.lineTo(90, 50);
  ctx.moveTo(42, 90); ctx.lineTo(42, 68); ctx.lineTo(58, 68); ctx.lineTo(58, 90);
  ctx.moveTo(18, 58); ctx.lineTo(34, 58); ctx.lineTo(34, 74); ctx.lineTo(18, 74); ctx.closePath();
  ctx.stroke();
  ctx.fillStyle = rgba(PAL.indigo, .35);
  ctx.beginPath(); ctx.moveTo(10, 50); ctx.lineTo(50, 20); ctx.lineTo(90, 50); ctx.lineTo(90, 58); ctx.lineTo(50, 30); ctx.lineTo(10, 58); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAL.red, .95); ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(68, 96); ctx.lineTo(76, 104); ctx.lineTo(92, 86); ctx.stroke();
  ctx.restore();
}
// ---------- pinned finished page on the wall (left) ----------
function drawPinnedPage(t, cx, cy) {
  const p = ss(seg(t, 0.8, 2.6)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  ctx.translate(210 - cx, 855 + cy); ctx.rotate(-0.05);
  ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(-112, -148, 240, 310);
  const g = ctx.createLinearGradient(0, -155, 0, 155);
  g.addColorStop(0, rgba(PAL.page, .97)); g.addColorStop(1, rgba(PAL.pageShade, .97));
  ctx.fillStyle = g; ctx.fillRect(-120, -155, 240, 310);
  ctx.strokeStyle = rgba(PAL.pageEdge, .8); ctx.lineWidth = 2; ctx.strokeRect(-120, -155, 240, 310);
  miniHouse(-50, -120, 1.35);
  // pin
  ctx.beginPath(); ctx.arc(0, -140, 7, 0, 7); ctx.fillStyle = rgba(PAL.inkSoft, .9); ctx.fill();
  ctx.restore();
}
// ---------- the finished page joins the wall (41–49 s, wipe-in) ----------
function drawWallPage2(t, cx, cy) {
  const p = ss(seg(t, 41, 49)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  ctx.translate(500 - cx, 855 + cy); ctx.rotate(0.04);
  ctx.beginPath(); ctx.rect(-120, -155, 240 * eio(p) + 0, 310); ctx.clip();
  const g = ctx.createLinearGradient(0, -155, 0, 155);
  g.addColorStop(0, rgba(PAL.page, .97)); g.addColorStop(1, rgba(PAL.pageShade, .97));
  ctx.fillStyle = g; ctx.fillRect(-120, -155, 240, 310);
  ctx.strokeStyle = rgba(PAL.pageEdge, .8); ctx.lineWidth = 2; ctx.strokeRect(-120, -155, 240, 310);
  miniHouse(-50, -120, 1.35);
  ctx.beginPath(); ctx.arc(0, -140, 7, 0, 7); ctx.fillStyle = rgba(PAL.inkSoft, .9); ctx.fill();
  ctx.restore();
}
// ---------- desk lamp, unlit (graphite silhouette — afternoon light is the light) ----------
function drawLamp(t, cx, cy) {
  const p = ss(seg(t, 1.0, 3.0)); if (p <= 0) return;
  const X = 950 - cx, Y = cy;
  ctx.save(); ctx.globalAlpha = p;
  ctx.fillStyle = rgba(PAL.lampMetal, .95);
  ctx.beginPath(); ctx.ellipse(X, 1246 + Y, 52, 12, 0, 0, 7); ctx.fill();
  ctx.fillRect(X - 6, 1010 + Y, 12, 240);
  ctx.save(); ctx.translate(X, 1010 + Y); ctx.rotate(-0.6);
  ctx.fillRect(-6, -60, 12, 70); ctx.restore();
  // shade: trapezoid, open at the bottom
  ctx.fillStyle = rgba(PAL.lampShade, .95);
  ctx.beginPath();
  ctx.moveTo(X - 78, 962 + Y); ctx.lineTo(X - 8, 962 + Y);
  ctx.lineTo(X - 22, 1022 + Y); ctx.lineTo(X - 64, 1022 + Y);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAL.lampMetal, .8); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(X - 78, 962 + Y); ctx.lineTo(X - 8, 962 + Y); ctx.stroke();
  ctx.restore();
}
// ---------- the sketchbook: page + spiral rings + staged drawing ----------
function drawSketchbook(t, cx, cy) {
  const p = ss(seg(t, 0.6, 2.8)); if (p <= 0) return;
  const X = -cx, Y = cy;
  ctx.save(); ctx.globalAlpha = p;
  // cover edge behind the page
  ctx.fillStyle = rgba(PAL.coverDark, .95);
  ctx.fillRect(182 + X, 1282 + Y, 716, 366);
  // page
  const g = ctx.createLinearGradient(190 + X, 1290 + Y, 890 + X, 1640 + Y);
  g.addColorStop(0, rgba(PAL.page, .97)); g.addColorStop(1, rgba(PAL.pageShade, .97));
  ctx.fillStyle = g; ctx.fillRect(190 + X, 1290 + Y, 700, 350);
  ctx.strokeStyle = rgba(PAL.pageEdge, .8); ctx.lineWidth = 2;
  ctx.strokeRect(190 + X, 1290 + Y, 700, 350);
  // spiral rings along the left edge
  ctx.strokeStyle = rgba(PAL.cover, .9); ctx.lineWidth = 4;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath(); ctx.arc(192 + X, 1330 + i * 60 + Y, 9, 0, 7); ctx.stroke();
  }
  // shadow under the book
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  ctx.fillRect(196 + X, 1640 + Y, 700, 10);
  ctx.restore();
  // --- the drawing, staged: pencil 8–24 s, ink 28–40 s, wash 36–41 s, check 44.5–46 s ---
  ctx.save();
  ctx.translate(X, Y);
  drawList(ctx, PENCIL, ss(seg(t, 8, 24)));
  // the chimney pencil lines fade as the eraser rubs them out (16.5–18.5 s)
  const erase = ss(seg(t, 16.5, 18.5));
  ctx.globalAlpha = 1 - erase;
  drawList(ctx, PENCIL_CHIMNEY, ss(seg(t, 8, 24)));
  ctx.globalAlpha = 1;
  drawList(ctx, INKSTROKES, ss(seg(t, 28, 40)));
  // indigo wash on the roof
  const wa = ss(seg(t, 36, 41)) * .35;
  if (wa > 0) {
    ctx.fillStyle = `rgba(90,107,138,${wa.toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(410, 1420); ctx.lineTo(540, 1340); ctx.lineTo(670, 1420);
    ctx.lineTo(670, 1432); ctx.lineTo(540, 1356); ctx.lineTo(410, 1432);
    ctx.closePath(); ctx.fill();
  }
  drawList(ctx, CHECK, ss(seg(t, 44.5, 46)));
  ctx.restore();
}
// ---------- pencil: graphite body, red eraser on top; rubs the chimney 16.5–18.5 s ----------
function drawPencil(t, cx, cy) {
  const p = ss(seg(t, 0.9, 2.9)); if (p <= 0) return;
  // rub envelope: move to the chimney, wiggle, return
  const rub = ss(seg(t, 16, 16.8)) * (1 - ss(seg(t, 18, 18.8)));
  const ox = -295 * rub + (rub > 0 ? Math.sin(t * 25) * 8 * rub : 0);
  const oy = 20 * rub;
  ctx.save(); ctx.globalAlpha = p;
  ctx.translate(910 - cx + ox, 1340 + cy + oy);
  ctx.rotate(0.32);
  // body: graphite barrel
  ctx.fillStyle = rgba(PAL.graphite, .95);
  ctx.fillRect(-11, 0, 22, 190);
  ctx.fillStyle = rgba(PAL.graphiteLight, .9);
  ctx.fillRect(-11, 0, 7, 190);
  // ferrule + red eraser on top
  ctx.fillStyle = rgba(PAL.inkSoft, .95); ctx.fillRect(-11, -16, 22, 16);
  ctx.fillStyle = rgba(PAL.red, .95);
  ctx.beginPath();
  ctx.moveTo(-11, -16); ctx.lineTo(11, -16); ctx.lineTo(8, -38); ctx.lineTo(-8, -38);
  ctx.closePath(); ctx.fill();
  // tip: wood + graphite point
  ctx.fillStyle = rgba('#c8a06a', .95);
  ctx.beginPath(); ctx.moveTo(-11, 190); ctx.lineTo(11, 190); ctx.lineTo(0, 222); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.ink, .95);
  ctx.beginPath(); ctx.moveTo(-4, 210); ctx.lineTo(4, 210); ctx.lineTo(0, 222); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// ---------- ink pen, left of the sketchbook ----------
function drawPen(t, cx, cy) {
  const p = ss(seg(t, 1.1, 3.1)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  ctx.translate(130 - cx, 1340 + cy);
  ctx.rotate(-0.28);
  ctx.fillStyle = rgba(PAL.ink, .95);
  ctx.fillRect(-9, 0, 18, 150);
  ctx.fillStyle = rgba(PAL.inkSoft, .9);
  ctx.fillRect(-9, 0, 5, 150);
  // nib
  ctx.fillStyle = rgba(PAL.graphiteLight, .95);
  ctx.beginPath(); ctx.moveTo(-9, 150); ctx.lineTo(9, 150); ctx.lineTo(0, 184); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.ink, .95);
  ctx.beginPath(); ctx.moveTo(-2, 172); ctx.lineTo(2, 172); ctx.lineTo(0, 184); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// ---------- wire bin, bottom-left; the crumpled ball arcs in at 37.5–38.5 s ----------
function drawBin(t, cx, cy) {
  const p = ss(seg(t, 1.2, 3.2)); if (p <= 0) return;
  const X = 20 - cx, Y = 1760 + cy;
  ctx.save(); ctx.globalAlpha = p;
  ctx.strokeStyle = rgba(PAL.binWire, .9); ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(X, Y); ctx.lineTo(X + 150, Y);
  ctx.lineTo(X + 138, Y + 140); ctx.lineTo(X + 12, Y + 140); ctx.closePath();
  ctx.stroke();
  ctx.lineWidth = 2;
  for (const fx of [0.25, 0.5, 0.75]) {
    ctx.beginPath();
    ctx.moveTo(X + 150 * fx, Y); ctx.lineTo(X + 12 + 126 * fx, Y + 140);
    ctx.stroke();
  }
  ctx.restore();
  // crumpled ball: arcs from the page to the bin, then rests in it
  const fly = seg(t, 37.5, 38.5);
  if (fly > 0) {
    const sx = 700 - cx, sy = 1500 + cy, ex = 95 - cx, ey = 1800 + cy;
    const bx = lerp(sx, ex, fly), by = lerp(sy, ey, fly) - Math.sin(fly * Math.PI) * 160;
    const settle = ss(seg(t, 38.5, 39));
    const r = 16 - 4 * settle;
    ctx.save(); ctx.globalAlpha = p;
    ctx.fillStyle = rgba(PAL.page, .97);
    ctx.beginPath(); ctx.arc(bx, by, r, 0, 7); ctx.fill();
    ctx.strokeStyle = rgba(PAL.pageEdge, .9); ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(bx - r * .6, by - r * .2); ctx.lineTo(bx, by + r * .3); ctx.lineTo(bx + r * .5, by - r * .4);
    ctx.stroke();
    ctx.beginPath(); ctx.moveTo(bx - r * .3, by - r * .6); ctx.lineTo(bx + r * .4, by + r * .1); ctx.stroke();
    ctx.restore();
  }
}
// ---------- dust motes drifting in the window light ----------
function drawMotes(t, cx, cy) {
  ctx.save();
  for (const m of MOTES) {
    const y = m.y + Math.sin(t * .4 + m.ph) * 12 + cy;
    const x = m.x + Math.sin(t * .25 + m.ph) * 10 - cx;
    ctx.globalAlpha = m.a * (.6 + .4 * Math.sin(t * .8 + m.ph));
    ctx.beginPath(); ctx.arc(x, y, m.r, 0, 7); ctx.fillStyle = '#f5edd8'; ctx.fill();
  }
  ctx.restore();
}
// ---------- mono label: DONE > PERFECT, 31–40.5 s ----------
// It sits in the wall band at y 645 — no note shows in that window, so nothing
// strikes through it (film 12 lesson: keep labels out of other objects' way).
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 31.0, 32.0)) * (1 - ss(seg(t, 39.5, 40.5))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.fillText('DONE > PERFECT', 540 - cx, 645 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in warm sepia-brown, max 4 ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba(PAPER, .95); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || PAL.note, (o.a ?? .95)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
  ctx.restore();
}
function leader(x0, y0, x1, y1, p, bend = 20, a = .7) {
  if (p <= 0) return;
  const pts = qcurve(x0, y0, x1, y1, bend, 16), m = Math.max(1, Math.round(16 * clamp(p)));
  ctx.beginPath(); for (let i = 0; i <= m; i++) i ? ctx.lineTo(pts[i][0], pts[i][1]) : ctx.moveTo(pts[i][0], pts[i][1]);
  ctx.strokeStyle = rgba(PAL.note, a); ctx.lineWidth = 1.6; ctx.lineCap = 'round'; ctx.stroke();
  if (p >= 1) { ctx.beginPath(); ctx.arc(x1, y1, 3, 0, 7); ctx.fillStyle = rgba(PAL.note, a); ctx.fill(); }
}
function note(t, t0, t1, ax, ay, lx_, ly_, txt, o = {}) {
  const f = 1 - ss(seg(t, t1 - .5, t1)); if (t < t0 || f <= 0) return;
  ctx.globalAlpha = f;
  leader(lx_ + (o.lead ?? 0), ly_ + 18, ax, ay, seg(t, t0, t0 + .6), o.bend ?? 18);
  hand(txt, lx_, ly_, seg(t, t0 + .3, t0 + 1.3), o);
  ctx.globalAlpha = 1;
}
function drawNotes(t, cx, cy) {
  // all notes live in the wall band at y 645 — one line each, at different
  // times, never overlapping. Anchors point at the sketchbook, the pencil,
  // the page, and the checkmark in turn.
  note(t, 7.0, 14.0, 540 - cx, 1400 + cy, 540, 645, 'rough is real', { align: 'center', bend: 90 });
  note(t, 14.0, 20.0, 910 - cx, 1340 + cy, 540, 645, 'ugly is the price', { align: 'center', bend: 60 });
  note(t, 24.0, 30.0, 700 - cx, 1500 + cy, 540, 645, 'ship the draft', { align: 'center', bend: 90 });
  note(t, 41.0, 47.0, 800 - cx, 1570 + cy, 540, 645, 'done teaches you', { align: 'center', bend: 90 });
}

// ---------- per-word subtitles: deep slate ink on the paper, paper halo ----------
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
  const lh = 58, y0 = 1700;
  ctx.shadowColor = rgba(PAPER, .95); ctx.shadowBlur = 18;
  lines.forEach((line, li) => {
    const total = line.reduce((a, wd) => a + ctx.measureText(wd[0] + ' ').width, 0);
    let x = 540 - total / 2;
    for (const wd of line) {
      const spoken = t >= wd[2], current = t >= wd[1] && t < wd[2];
      ctx.fillStyle = current ? PAL.ink : spoken ? rgba(PAL.ink, .9) : rgba(PAL.ink, .45);
      ctx.fillText(wd[0], x, y0 + li * lh); ctx.fillText(wd[0], x, y0 + li * lh);
      x += ctx.measureText(wd[0] + ' ').width;
    }
  });
  ctx.restore();
}
window.TEXTS = t => {
  for (const [id, s, d, en] of VO) if (t >= s - .15 && t <= s + d + .45) return [{ id: 'sub-' + id, text: en, x0: 60, y0: 1640, x1: 1020, y1: 1820 }];
  return [];
};

// ---------- the frame ----------
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawRoom(t);
  drawWindow(t, cx, cy);
  drawPinnedPage(t, cx, cy);
  drawWallPage2(t, cx, cy);
  drawLamp(t, cx, cy);
  drawSketchbook(t, cx, cy);
  drawPencil(t, cx, cy);
  drawPen(t, cx, cy);
  drawBin(t, cx, cy);
  drawMotes(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
