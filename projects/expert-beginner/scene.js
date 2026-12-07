// Every Expert Was Once a Beginner — film 26 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE easel with two canvases, tracked the whole film. A shaky first sketch
// on the left canvas and a finished masterpiece on the right canvas — both
// painted by the same hand. A brush moves between them, painting the
// masterpiece stroke by stroke while the sketch stays shaky and honest.
// Palette: artist's studio — soft cream walls, warm wood floor, pale north
// light from a big window; the ONLY strong colours are the three paint dabs
// on the palette (red, blue, yellow). No gold wash, no garden.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: cream wall + window + easel +
// two canvases + palette + tubes + brush jar + stool + rag.
// LESSON from film 8: mid-layer parallax (0.55) shifts objects toward centre
// — objects beside the focus live on the MAIN layer (or much wider world-x).
// Camera nearly fixed. LIGHT FILM: the wall is soft cream and the floor is
// warm wood, so subtitles, hand notes and end-card text are DARK ink over
// a light halo (film 20's approach) — the inverse of film 18's dark film.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 7.957, 'Look at this easel. On the left, a shaky first sketch — on the right, a masterpiece. Both were painted by the same hand.'],
  ['v02', 8.5, 7.531, 'Every expert you admire started exactly where you are now: a beginner, holding a brush, afraid of the first line.'],
  ['v03', 16.5, 7.710, 'That masterpiece on the wall was once a sketch like yours — crooked lines, wrong colours, a page full of trying.'],
  ['v04', 24.7, 6.441, 'Do not compare your first page to someone\u2019s thousandth. Compare it to your yesterday — and keep painting.'],
  ['v05', 31.6, 5.205, 'The only difference between you and the expert is the number of times they began again.'],
  ['v06', 37.3, 3.933, 'They failed more times than you have tried. That is the whole secret.'],
  ['v07', 41.7, 5.196, 'So pick up the brush. Be a beginner proudly — the masterpiece needs its first sketch.'],
  ['v08', 49.0, 1.862, 'Every expert was once a beginner.'],
];
window.VO = VO;
// Easel reveal ~1 s. Sketch lines 8–16 s. Brush dip ~24 s. First sky wash
// ~28 s. Masterpiece builds 32–44 s. Brush rests ~44 s. End card ~49 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 8.5, type: 'pencil' },
  { t: 16.5, type: 'pencil' },
  { t: 24.0, type: 'dip' },
  { t: 24.7, type: 'pencil' },
  { t: 28.0, type: 'wash' },
  { t: 36.0, type: 'stroke' },
  { t: 38.5, type: 'dab' },
  { t: 44.5, type: 'setdown' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: cream wall, warm wood, three paint dabs ----------
const PAL = {
  wallTop: '#f2e9d8', wallLow: '#e8dcc2',
  floorTop: '#9a6a3e', floorLow: '#7a4e2c', floorDark: '#5f3a20',
  easel: '#8a5f30', easelDark: '#6b4520', easelLite: '#a8763e',
  canvas: '#f6f1e4', canvasShade: '#e6dcc4', canvasFrame: '#5f4526',
  graphite: '#5a5148', graphiteLite: '#8a8074',
  sky: '#c3d2dc', skyLow: '#e9eff1', sun: '#f2c96a',
  paintRed: '#c33a2a', paintBlue: '#3a6ea8', paintYellow: '#e8b93a',
  paintGreen: '#6a8a4a', paintBrown: '#8a5a34',
  frame: '#6b4a2e', frameDark: '#54371f',
  ink: '#2b2520',            // DARK ink for subtitles/title on light ground
  note: '#3d3129',           // dark brown for hand notes
  mono: '#5a4a38',           // warm dark mono
};

// ---------- camera: nearly fixed, tiny drift only ----------
const LAY = {
  far: { par: .25, gy: 400, alpha: .95 },
  mid: { par: .55, gy: 900, alpha: .97 },
  main: { par: 1, gy: 1500, alpha: 1 },
  fg: { par: 1.4, gy: 1920, alpha: 1 },
};
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const lx = (l, wx, cx) => 540 + (wx - 540) * LAY[l].par - cx * LAY[l].par;

// ---------- world: the easel, built once ----------
// Wall cream to y 1250, warm wood floor below. Window top-right x 660–1020,
// y 100–440. Left canvas centre (335, 970), right canvas centre (745, 970),
// each 350x420 (y 760–1180). Side table right (880–1060, 1300–1500).
// Stool left (60–260, 1450–1700).
const MOTES = [];
const SKETCH = [];   // graphite strokes on the left canvas: [stroke, t0, t1]
const PAINT = [];    // masterpiece elements on the right canvas
function build() {
  withSeed(26, () => {
    for (let i = 0; i < 8; i++) MOTES.push({ x: rnd(680, 1000), y: rnd(500, 1100), r: rnd(1.5, 3.5), ph: rnd(0, 6.28), sp: rnd(6, 14) });
  });
  // --- the shaky sketch: a wobbly little house, drawn line by line 8–16 s ---
  const g = PAL.graphite;
  const wob = (x0, y0, x1, y1, n = 5) => { // a slightly wobbly straight line
    const pts = [];
    for (let i = 0; i <= n; i++) { const s = i / n; pts.push([lerp(x0, x1, s) + Math.sin(s * 9 + x0) * 3, lerp(y0, y1, s) + Math.cos(s * 7 + y0) * 3]); }
    return mk(pts, 5, g, { prof: 'even', nb: 0, a: .9, rough: .4 });
  };
  SKETCH.push([wob(230, 900, 335, 820), 8.0, 9.2]);    // roof, left slope
  SKETCH.push([wob(335, 820, 440, 900), 9.2, 10.4]);   // roof, right slope
  SKETCH.push([wob(245, 900, 245, 1060), 10.4, 11.4]); // left wall
  SKETCH.push([wob(425, 900, 425, 1060), 11.4, 12.4]); // right wall
  SKETCH.push([wob(245, 1060, 425, 1060), 12.4, 13.2]);// ground line
  SKETCH.push([wob(310, 1060, 310, 980), 13.2, 13.9]); // door, left
  SKETCH.push([wob(310, 980, 360, 980), 13.9, 14.4]);  // door, top
  SKETCH.push([wob(360, 980, 360, 1060), 14.4, 15.0]); // door, right
  SKETCH.push([wob(375, 930, 405, 930), 15.0, 15.4]);  // window, top
  SKETCH.push([wob(405, 930, 405, 960), 15.4, 15.8]);  // window, right
  SKETCH.push([wob(405, 960, 375, 960), 15.8, 16.2]);  // window, bottom
  // a sun scribble, top-left of the sketch
  SKETCH.push([mk(qcurve(220, 800, 250, 800, 6, 6), 5, g, { prof: 'even', nb: 0, a: .8, rough: .5 }), 16.2, 16.8]);
  window.PL_COUNTS = { far: 8, mid: 0, main: 30, fg: 1, motes: 8, notes: 4, mono: 1, totalObjects: 52 };
}

// ---------- sun glow strengthening, 34–49 s ----------
const sunF = t => 0.55 + 0.45 * ss(seg(t, 34, 49));
// ---------- brush: palette 0–24 s, canvas 28–44 s, palette 44+ s ----------
// Tip path across the right canvas while painting, keyed to the masterpiece
// phases: sky (28–32), sun (32–34), hill (34–37), house (37–40), tree (40–43).
const brushTip = t => {
  if (t < 24) return [975, 1395];
  if (t < 26) { const p = ss(seg(t, 24, 26)); return [lerp(975, 700, p), lerp(1395, 850, p)]; }
  if (t < 28) return [700 + Math.sin(t * 2) * 8, 850];
  if (t < 32) { const p = ss(seg(t, 28, 32)); return [lerp(640, 850, p), lerp(820, 900, p)]; }
  if (t < 34) return [800, 820];
  if (t < 37) { const p = ss(seg(t, 34, 37)); return [lerp(620, 880, p), lerp(1080, 1040, p)]; }
  if (t < 40) { const p = ss(seg(t, 37, 40)); return [lerp(700, 790, p), lerp(980, 1060, p)]; }
  if (t < 43) return [860 + Math.sin(t * 3) * 6, 950];
  if (t < 45) { const p = ss(seg(t, 43, 45)); return [lerp(860, 975, p), lerp(950, 1395, p)]; }
  return [975, 1395];
};
const brushCol = t => {
  if (t < 28) return PAL.paintBlue;
  if (t < 32) return PAL.paintBlue;
  if (t < 34) return PAL.paintYellow;
  if (t < 37) return PAL.paintGreen;
  if (t < 40) return PAL.paintBrown;
  if (t < 43) return PAL.paintGreen;
  return PAL.paintBlue;
};

// ---------- wall, window, floor ----------
function drawSkyGround(t, cx, cy) {
  // cream wall
  const wg = ctx.createLinearGradient(0, 0, 0, 1250);
  wg.addColorStop(0, rgba(PAL.wallTop, .97));
  wg.addColorStop(1, rgba(PAL.wallLow, .97));
  ctx.fillStyle = wg; ctx.fillRect(0, 0, W, 1250);
  // soft vertical lightening toward the window
  const vg = ctx.createLinearGradient(620, 0, 1080, 0);
  vg.addColorStop(0, 'rgba(255,250,235,0)');
  vg.addColorStop(1, 'rgba(255,250,235,0.18)');
  ctx.fillStyle = vg; ctx.fillRect(620, 0, 460, 1250);
  // window: frame + pale north sky + sun glow, top-right
  const WX0 = 660 - cx * .25, WY0 = 100 + cy * .25, WX1 = 1020 - cx * .25, WY1 = 440 + cy * .25;
  const sg = ctx.createLinearGradient(0, WY0, 0, WY1);
  sg.addColorStop(0, rgba(PAL.sky, .97));
  sg.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(WX0, WY0, WX1 - WX0, WY1 - WY0);
  // soft sun glow in the top-right pane
  const SX = 960 - cx * .25, SY = 170 + cy * .25;
  const sunG = ctx.createRadialGradient(SX, SY, 4, SX, SY, 110);
  sunG.addColorStop(0, `rgba(242,201,106,${(0.5 * sunF(t)).toFixed(3)})`);
  sunG.addColorStop(1, 'rgba(242,201,106,0)');
  ctx.fillStyle = sunG; ctx.fillRect(SX - 110, SY - 110, 220, 220);
  ctx.fillStyle = rgba(PAL.sun, .9);
  ctx.beginPath(); ctx.arc(SX, SY, 24, 0, 7); ctx.fill();
  // one small cloud drifting in the window
  ctx.fillStyle = 'rgba(246,242,232,0.75)';
  ctx.beginPath(); ctx.ellipse(730 + t * 1.0 - cx * .25, 330 + cy * .25, 44, 10, 0, 0, 7); ctx.fill();
  // window frame: outer + centre bars
  ctx.fillStyle = rgba(PAL.frame, .97);
  ctx.fillRect(WX0 - 10, WY0 - 10, WX1 - WX0 + 20, 14);
  ctx.fillRect(WX0 - 10, WY1 - 4, WX1 - WX0 + 20, 14);
  ctx.fillRect(WX0 - 10, WY0 - 10, 14, WY1 - WY0 + 20);
  ctx.fillRect(WX1 - 4, WY0 - 10, 14, WY1 - WY0 + 20);
  ctx.fillRect((WX0 + WX1) / 2 - 6, WY0, 12, WY1 - WY0);
  ctx.fillRect(WX0, (WY0 + WY1) / 2 - 6, WX1 - WX0, 12);
  // light shaft from the window onto the wall, subtle
  ctx.fillStyle = 'rgba(255,248,225,0.10)';
  ctx.beginPath();
  ctx.moveTo(680 - cx * .25, 440 + cy * .25); ctx.lineTo(1020 - cx * .25, 440 + cy * .25);
  ctx.lineTo(1080 - cx * .25, 1250 + cy * .25); ctx.lineTo(820 - cx * .25, 1250 + cy * .25);
  ctx.closePath(); ctx.fill();
  // the floor: warm wood band from y 1250
  const gg = ctx.createLinearGradient(0, 1250, 0, H);
  gg.addColorStop(0, rgba(PAL.floorTop, .97));
  gg.addColorStop(1, rgba(PAL.floorLow, .97));
  ctx.fillStyle = gg; ctx.fillRect(0, 1250, W, H - 1250);
  // wood grain: a few soft horizontal strokes
  ctx.strokeStyle = 'rgba(95,58,32,0.25)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  const grainYs = [1340, 1560, 1720, 1860];
  for (const gy of grainYs) {
    ctx.beginPath(); ctx.moveTo(40, gy + cy); ctx.quadraticCurveTo(540, gy + 14 + cy, 1040, gy + cy); ctx.stroke();
  }
  // a soft shadow where the floor meets the wall
  ctx.fillStyle = 'rgba(95,58,32,0.35)';
  ctx.fillRect(0, 1246, W, 6);
}

// ---------- the easel: legs, ledge, two canvas frames ----------
function drawEasel(t, cx, cy) {
  const p = ss(seg(t, 0.8, 3.0)); if (p <= 0) return;
  ctx.save();
  const topY = 1920 - (1920 - 700) * p;
  ctx.beginPath(); ctx.rect(0, topY, W, H - topY); ctx.clip();
  // A-frame legs, splaying to the floor
  ctx.strokeStyle = rgba(PAL.easel, .97); ctx.lineCap = 'round';
  ctx.lineWidth = 22;
  ctx.beginPath(); ctx.moveTo(430 - cx, 1180 + cy); ctx.lineTo(300 - cx, 1700 + cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(650 - cx, 1180 + cy); ctx.lineTo(780 - cx, 1700 + cy); ctx.stroke();
  // back leg, centre, darker
  ctx.strokeStyle = rgba(PAL.easelDark, .9); ctx.lineWidth = 18;
  ctx.beginPath(); ctx.moveTo(540 - cx, 1180 + cy); ctx.lineTo(540 - cx, 1650 + cy); ctx.stroke();
  // ledge the canvases sit on
  ctx.fillStyle = rgba(PAL.easelLite, .97);
  ctx.fillRect(140 - cx, 1180 + cy, 800, 18);
  ctx.fillStyle = rgba(PAL.easelDark, .9);
  ctx.fillRect(140 - cx, 1196 + cy, 800, 5);
  // canvas papers + frames
  for (const ccx of [335, 745]) {
    ctx.fillStyle = rgba(PAL.canvasFrame, .97);
    ctx.fillRect(ccx - 183 - cx, 748 + cy, 366, 444);
    ctx.fillStyle = rgba(PAL.canvas, .97);
    ctx.fillRect(ccx - 175 - cx, 756 + cy, 350, 428);
    // a soft inner shadow on the canvas paper
    ctx.fillStyle = 'rgba(180,168,140,0.18)';
    ctx.fillRect(ccx - 175 - cx, 756 + cy, 350, 10);
  }
  ctx.restore();
}

// ---------- the shaky sketch on the left canvas, lines 8–16.8 s ----------
function drawSketch(t, cx, cy) {
  ctx.save();
  // clip to the left canvas paper so no stroke escapes it
  ctx.beginPath(); ctx.rect(160 - cx, 756 + cy, 350, 428); ctx.clip();
  ctx.translate(-cx, cy); // strokes are built in world coords
  for (const [s, t0, t1] of SKETCH) drawS(ctx, s, seg(t, t0, t1));
  // an erased smudge under the house, faint, after the lines
  const e = ss(seg(t, 16.0, 17.5));
  if (e > 0) {
    ctx.fillStyle = `rgba(138,128,116,${(0.35 * e).toFixed(3)})`;
    ctx.beginPath(); ctx.ellipse(335, 1090, 70, 14, 0, 0, 7); ctx.fill();
  }
  ctx.restore();
}

// ---------- the masterpiece on the right canvas, painted 28–44 s ----------
function drawMasterpiece(t, cx, cy) {
  const X0 = 570 - cx, Y0 = 756 + cy, X1 = 920 - cx, Y1 = 1184 + cy;
  ctx.save();
  ctx.beginPath(); ctx.rect(X0, Y0, X1 - X0, Y1 - Y0); ctx.clip();
  // sky wash, 28–31 s
  const skyP = ss(seg(t, 28, 31));
  if (skyP > 0) {
    const g = ctx.createLinearGradient(0, Y0, 0, Y1);
    g.addColorStop(0, `rgba(195,210,220,${(0.95 * skyP).toFixed(3)})`);
    g.addColorStop(1, `rgba(233,239,241,${(0.95 * skyP).toFixed(3)})`);
    ctx.fillStyle = g; ctx.fillRect(X0, Y0, X1 - X0, (Y1 - Y0) * 0.55);
  }
  // sun, 32–34 s
  const sunP = ss(seg(t, 32, 34));
  if (sunP > 0) {
    ctx.fillStyle = `rgba(242,201,106,${(0.95 * sunP).toFixed(3)})`;
    ctx.beginPath(); ctx.arc(830 - cx, 830 + cy, 26 * sunP + 4, 0, 7); ctx.fill();
  }
  // hill, 34–37 s: a green band rising from the bottom
  const hillP = ss(seg(t, 34, 37));
  if (hillP > 0) {
    ctx.fillStyle = `rgba(106,138,74,${(0.95 * hillP).toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(X0, Y1);
    ctx.quadraticCurveTo(700 - cx, Y1 - 150 * hillP, X1, Y1 - 60 * hillP);
    ctx.lineTo(X1, Y1); ctx.closePath(); ctx.fill();
  }
  // house, 37–40 s: walls + roof + door
  const hsP = ss(seg(t, 37, 40));
  if (hsP > 0) {
    ctx.save(); ctx.globalAlpha = hsP;
    ctx.fillStyle = rgba('#e8ddc2', .95);
    ctx.fillRect(650 - cx, 1010 + cy, 90, 80);
    ctx.fillStyle = rgba(PAL.paintBrown, .95);
    ctx.beginPath();
    ctx.moveTo(640 - cx, 1012 + cy); ctx.lineTo(695 - cx, 950 + cy); ctx.lineTo(750 - cx, 1012 + cy);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(PAL.paintRed, .9);
    ctx.fillRect(685 - cx, 1040 + cy, 22, 50);
    ctx.restore();
  }
  // tree, 40–43 s: trunk + canopy
  const trP = ss(seg(t, 40, 43));
  if (trP > 0) {
    ctx.save(); ctx.globalAlpha = trP;
    ctx.fillStyle = rgba(PAL.paintBrown, .95);
    ctx.fillRect(845 - cx, 1000 + cy, 12, 90);
    ctx.fillStyle = rgba(PAL.paintGreen, .95);
    ctx.beginPath(); ctx.arc(851 - cx, 970 + cy, 34, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(825 - cx, 990 + cy, 22, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(878 - cx, 990 + cy, 22, 0, 7); ctx.fill();
    ctx.restore();
  }
  // one cloud, 42–44 s
  const clP = ss(seg(t, 42, 44));
  if (clP > 0) {
    ctx.fillStyle = `rgba(246,242,232,${(0.85 * clP).toFixed(3)})`;
    ctx.beginPath(); ctx.ellipse(680 - cx, 810 + cy, 40, 10, 0, 0, 7); ctx.fill();
  }
  ctx.restore();
}

// ---------- the paintbrush: rests on the palette, paints 28–44 s ----------
function drawBrush(t, cx, cy) {
  const p = ss(seg(t, 1.6, 3.4)); if (p <= 0) return;
  const [tx, ty] = brushTip(t);
  const col = brushCol(t);
  ctx.save(); ctx.globalAlpha = p;
  // the brush leans: handle up-right, tip at the painting point
  const ang = t >= 24 && t < 45 ? -0.9 : -0.5;
  ctx.translate(tx - cx, ty + cy); ctx.rotate(ang);
  // bristles, in the current paint colour
  ctx.fillStyle = rgba(col, .97);
  ctx.beginPath();
  ctx.moveTo(-7, 0); ctx.lineTo(7, 0); ctx.lineTo(0, -26); ctx.closePath(); ctx.fill();
  // ferrule
  ctx.fillStyle = 'rgba(180,180,175,0.97)';
  ctx.fillRect(-7, 0, 14, 16);
  // handle
  ctx.fillStyle = rgba(PAL.easelLite, .97);
  roundRect(-6, 16, 12, 90, 6); ctx.fill();
  ctx.fillStyle = rgba(PAL.easelDark, .9);
  ctx.fillRect(-6, 16, 12, 6);
  ctx.restore();
}

// ---------- side table + palette + tubes + brush jar; stool + rag ----------
function drawProps(t, cx, cy) {
  const p = ss(seg(t, 1.6, 3.4)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  // side table, right
  ctx.fillStyle = rgba(PAL.easelDark, .97);
  ctx.fillRect(880 - cx, 1300 + cy, 180, 16);
  ctx.fillRect(896 - cx, 1316 + cy, 12, 170);
  ctx.fillRect(1032 - cx, 1316 + cy, 12, 170);
  // palette: an oval with three dabs of colour
  ctx.fillStyle = 'rgba(240,234,220,0.97)';
  ctx.beginPath(); ctx.ellipse(955 - cx, 1360 + cy, 62, 40, -0.15, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(180,168,140,0.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(955 - cx, 1360 + cy, 62, 40, -0.15, 0, 7); ctx.stroke();
  ctx.fillStyle = rgba(PAL.paintRed, .97);
  ctx.beginPath(); ctx.arc(930 - cx, 1345 + cy, 13, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.paintBlue, .97);
  ctx.beginPath(); ctx.arc(962 - cx, 1340 + cy, 13, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.paintYellow, .97);
  ctx.beginPath(); ctx.arc(985 - cx, 1368 + cy, 13, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.paintGreen, .9);
  ctx.beginPath(); ctx.arc(938 - cx, 1378 + cy, 10, 0, 7); ctx.fill();
  // paint tubes on the table
  const tubes = [[895, 1330, PAL.paintRed], [915, 1332, PAL.paintBlue], [935, 1330, PAL.paintYellow]];
  for (const [tx, ty, tc] of tubes) {
    ctx.fillStyle = rgba(tc, .95);
    roundRect(tx - 9 - cx, ty - 14 + cy, 18, 28, 4); ctx.fill();
    ctx.fillStyle = 'rgba(240,234,220,0.9)';
    ctx.fillRect(tx - 9 - cx, ty - 2 + cy, 18, 8);
  }
  // jar of brushes, right end of the table
  ctx.fillStyle = 'rgba(200,214,222,0.85)';
  ctx.fillRect(1010 - cx, 1330 + cy, 34, 44);
  ctx.strokeStyle = 'rgba(120,130,140,0.7)'; ctx.lineWidth = 2;
  ctx.strokeRect(1010 - cx, 1330 + cy, 34, 44);
  ctx.strokeStyle = rgba(PAL.easel, .95); ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(1018 - cx, 1330 + cy); ctx.lineTo(1012 - cx, 1280 + cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1028 - cx, 1330 + cy); ctx.lineTo(1030 - cx, 1276 + cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1038 - cx, 1330 + cy); ctx.lineTo(1046 - cx, 1284 + cy); ctx.stroke();
  // stool, left, with a rag draped over it
  ctx.fillStyle = rgba(PAL.easel, .97);
  ctx.beginPath(); ctx.ellipse(160 - cx, 1460 + cy, 100, 18, 0, 0, 7); ctx.fill();
  ctx.fillRect(160 - cx, 1460 + cy, 200, 10);
  ctx.strokeStyle = rgba(PAL.easelDark, .95); ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(90 - cx, 1470 + cy); ctx.lineTo(80 - cx, 1690 + cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(230 - cx, 1470 + cy); ctx.lineTo(240 - cx, 1690 + cy); ctx.stroke();
  // rag: a soft folded cloth on the stool seat
  ctx.fillStyle = 'rgba(240,234,220,0.95)';
  ctx.beginPath();
  ctx.moveTo(120 - cx, 1452 + cy); ctx.lineTo(200 - cx, 1444 + cy);
  ctx.lineTo(210 - cx, 1462 + cy); ctx.lineTo(130 - cx, 1470 + cy);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(180,168,140,0.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(128 - cx, 1452 + cy); ctx.lineTo(196 - cx, 1446 + cy); ctx.stroke();
  ctx.restore();
}

// ---------- dust motes drifting in the window light (foreground) ----------
function drawFg(t, cx, cy) {
  ctx.save();
  for (const m of MOTES) {
    const mx = m.x + Math.sin(t * 0.2 + m.ph) * 14 - cx * 1.4;
    const my = m.y + ((t * m.sp) % 60) - 30 + cy * 1.4;
    const a = 0.25 + 0.25 * Math.sin(t * 1.1 + m.ph);
    ctx.globalAlpha = Math.max(0, a);
    ctx.fillStyle = '#f4ead6';
    ctx.beginPath(); ctx.arc(mx, my, m.r, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- mono label: BEGIN AGAIN, 31–40.5 s ----------
// Clear wall band at y 500, above the canvases, clear of the window (top-right)
// and the easel (canvases start y 760).
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 31.0, 32.0)) * (1 - ss(seg(t, 39.5, 40.5))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba('#f6ead6', .9); ctx.shadowBlur = 8;
  ctx.fillText('BEGIN AGAIN', 540 - cx, 500 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in DARK ink (light ground), max 4 ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba('#f6ead6', .9); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || PAL.note, (o.a ?? .95)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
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
  // notes live in the quiet bands, one at a time, never overlapping
  note(t, 8.5, 16.0, 300 - cx, 1120 + cy, 60, 1250, 'a shaky first sketch', { align: 'left', bend: 20, size: 28 });
  note(t, 16.5, 24.2, 800 - cx, 1120 + cy, 1020, 1250, 'once a sketch like yours', { align: 'right', bend: 40, size: 28 });
  note(t, 24.7, 31.1, 320 - cx, 790 + cy, 60, 700, 'your first page, not their thousandth', { align: 'left', bend: 30, size: 28 });
  note(t, 41.7, 46.9, 950 - cx, 1360 + cy, 1020, 1250, 'begin again, proudly', { align: 'right', bend: 30 });
}

// ---------- per-word subtitles: DARK ink on a light halo ----------
// The subtitle zone sits over the warm wood floor, so a translucent
// light band sits behind the text (light ground, dark ink — film 20 lesson).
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
  // light halo behind the whole subtitle block
  const bandH = lines.length * lh + 36;
  ctx.fillStyle = 'rgba(246,242,232,0.72)';
  roundRect(60, y0 - 52, 960, bandH, 18); ctx.fill();
  ctx.shadowColor = rgba('#f6ead6', .9); ctx.shadowBlur = 10;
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
function roundRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r); ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h); ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r); ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}
window.TEXTS = t => {
  for (const [id, s, d, en] of VO) if (t >= s - .15 && t <= s + d + .45) return [{ id: 'sub-' + id, text: en, x0: 60, y0: 1640, x1: 1020, y1: 1820 }];
  return [];
};

// ---------- the frame ----------
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawSkyGround(t, cx, cy);
  drawProps(t, cx, cy);
  drawEasel(t, cx, cy);
  drawSketch(t, cx, cy);
  drawMasterpiece(t, cx, cy);
  drawBrush(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
