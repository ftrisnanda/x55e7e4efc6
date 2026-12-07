// You Already Have What It Takes — film 38 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE red backpack unpacked on a wooden table, tracked the whole film.
// A hand unzips the backpack and lays out its contents one by one —
// compass, notebook, water bottle, rope, map — in a neat row until the
// table is full. The proof that you already have what it takes is visible
// in one glance: everything you need, laid out in a row.
// Palette: warm trail morning — cream walls, pale morning light, light wood
// floor; the ONLY strong colour is the red backpack + the amber compass.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: cream wall + window + floor
// + table + backpack + clock + boots.
// LESSON from film 8: mid-layer parallax (0.55) shifts objects toward centre
// — objects beside the focus live on the MAIN layer (or much wider world-x).
// Camera nearly fixed. LIGHT film: notes, mono label, end card and subtitles
// are DARK ink over a light halo (film 20/23/30's approach) — the wall is
// cream and the floor is light wood.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 6.59, 'Look at this backpack. You keep waiting for the right tools — open it. Everything you need is already inside.'],
  ['v02', 8.0, 4.767, 'You think you are missing something — a better map, a braver heart, a readier you.'],
  ['v03', 14.5, 5.341, 'But unzip it and look. The compass, the notebook, the rope, the water, the map — all there.'],
  ['v04', 21.5, 4.044, 'You did not pack them by accident. Some part of you already knew the way.'],
  ['v05', 27.5, 5.493, 'The courage you are waiting for is not on a shelf. It is folded at the bottom of your own bag.'],
  ['v06', 35.0, 6.112, 'So stop waiting for permission, for perfect gear, for the right moment. The moment is this one.'],
  ['v07', 43.0, 4.941, 'Lay it all out. Pick up the compass. Take the first step with what you already have.'],
  ['v08', 52.0, 1.404, 'You already have what it takes.'],
];
window.VO = VO;
// Hand unzips the backpack ~8–10.5 s, then lays out the tools one by one:
// compass 15 s, notebook 21 s, water bottle 27 s, rope 33 s, map 39 s;
// bottom fold opens ~41 s; boots appear ~45 s; compass picked up ~47 s;
// end card ~50.5 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 8.0, type: 'pencil' },
  { t: 21.5, type: 'pencil' },
  { t: 28.5, type: 'pencil' },
  { t: 43.0, type: 'pencil' },
  { t: 8.0, type: 'zip' },
  { t: 15.0, type: 'clink' },
  { t: 21.0, type: 'thud' },
  { t: 27.0, type: 'clunk' },
  { t: 33.0, type: 'rustle' },
  { t: 39.0, type: 'unfold' },
  { t: 41.0, type: 'fabric' },
  { t: 45.0, type: 'step' },
  { t: 47.0, type: 'pickup' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: warm trail morning ----------
const PAL = {
  wallTop: '#f7ead3', wallLow: '#f0e0c2',
  floorTop: '#c9a876', floorLow: '#b08a5c', plank: '#9a7648',
  skyTop: '#dcebf2', skyLow: '#f2e8d0',
  sunGlow: '#f2c98a', sunCore: '#f7d9a0',
  frameWood: '#6b4f30', frameWoodHi: '#8a6a44',
  glass: '#dcebf2', glassEdge: '#7a9ab0',
  paper: '#fbf6e8', grid: '#c9b896',
  red: '#b3342a', redDark: '#8c281f', redHi: '#c94a3e',
  sleeve: '#6a5f52', skin: '#e8b98a', skinDark: '#d9a06f',
  boot: '#6b4f30', bootDark: '#543d24', bootSole: '#3d2c1a',
  compass: '#d9a441', compassDark: '#b0822f', compassFace: '#fbf6e8',
  bottle: '#4a6a8a', bottleDark: '#35506a',
  rope: '#c9a876', ropeDark: '#a8895a',
  mapLine: '#b3342a',
  tableWood: '#8a6a44', tableDark: '#6b4f30',
  clockFace: '#f7ead3', clockRim: '#6b4f30',
  pageLine: '#c9b896',
  ink: '#2b2520',            // DARK ink for notes/title/mono/subs over light ground
  note: '#2b2520',
  mono: '#3d3129',
  subInk: '#2b2520',
  halo: '#f7ead3',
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

// ---------- world: the backpack room, built once ----------
const MOTES = [];
const CLOUDS = [{ x: 700, y: 180, rx: 70, ry: 16, sp: 3 }, { x: 920, y: 300, rx: 55, ry: 13, sp: 2 }];
function build() {
  withSeed(38, () => {
    for (let i = 0; i < 8; i++) MOTES.push({ x: rnd(620, 1000), y: rnd(600, 1100), r: rnd(1.5, 3.5), ph: rnd(0, 6.28), sp: rnd(6, 14) });
  });
  window.PL_COUNTS = { far: 12, mid: 0, main: 30, fg: 1, motes: 8, notes: 4, mono: 1, totalObjects: 56 };
}

// Tool placement times (pop-in) on the tabletop front row (y 1130–1280)
const TOOL_T = { compass: 15.0, notebook: 21.0, bottle: 27.0, rope: 33.0, map: 39.0 };
const ZIP_T0 = 8.0, ZIP_T1 = 10.5;   // zipper pull travels down the backpack
const FOLD_T0 = 41.0, FOLD_T1 = 43.0; // bottom fold opens, warm glow inside
const BOOT_T = 45.0;                  // walking boots appear
const PICK_T0 = 47.0, PICK_T1 = 48.0; // compass lifted off the table
// hand waypoints: [t, tipX, tipY] — the hand follows the unpacking
const HAND_WP = [
  [0, -120, 900], [7.5, 460, 880], [8.5, 540, 810], [10.5, 540, 1040],
  [12.0, 540, 1000], [13.5, 240, 1180], [15.0, 200, 1210], [16.5, 200, 1210],
  [18.0, 540, 1000], [19.5, 380, 1180], [21.0, 360, 1210], [22.5, 360, 1210],
  [24.0, 540, 1000], [25.5, 540, 1180], [27.0, 520, 1200], [28.5, 520, 1200],
  [30.0, 540, 1000], [31.5, 710, 1180], [33.0, 690, 1215], [34.5, 690, 1215],
  [36.0, 540, 1000], [37.5, 870, 1180], [39.0, 860, 1215], [40.5, 860, 1215],
  [42.0, 540, 1000], [46.0, 240, 1180], [47.5, 200, 1180], [49.0, -120, 900],
];
function wayPos(t, pts) {
  if (t <= pts[0][0]) return [pts[0][1], pts[0][2]];
  for (let i = 0; i < pts.length - 1; i++) {
    if (t <= pts[i + 1][0]) {
      const u = ss((t - pts[i][0]) / (pts[i + 1][0] - pts[i][0]));
      return [lerp(pts[i][1], pts[i + 1][1], u), lerp(pts[i][2], pts[i + 1][2], u)];
    }
  }
  return [pts[pts.length - 1][1], pts[pts.length - 1][2]];
}

// ---------- cream wall + window + morning sky + clock light patch ----------
function drawWall(t, cx, cy) {
  const sg = ctx.createLinearGradient(0, 0, 0, 1180);
  sg.addColorStop(0, rgba(PAL.wallTop, .97));
  sg.addColorStop(1, rgba(PAL.wallLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, 1180);
  // soft morning light patch on the wall, left of the window
  const gl = ctx.createRadialGradient(430 - cx * .25, 300 + cy * .25, 10, 430 - cx * .25, 300 + cy * .25, 260);
  gl.addColorStop(0, 'rgba(242,201,138,0.20)');
  gl.addColorStop(1, 'rgba(242,201,138,0)');
  ctx.fillStyle = gl; ctx.fillRect(170 - cx * .25, 40 + cy * .25, 520, 520);
  // ---- window, top-right: frame, sky, sun glow, drifting clouds ----
  const WX0 = 640 - cx * .25, WY0 = 110 + cy * .25, WX1 = 1010 - cx * .25, WY1 = 540 + cy * .25;
  const sky = ctx.createLinearGradient(0, WY0, 0, WY1);
  sky.addColorStop(0, rgba(PAL.skyTop, .97));
  sky.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = sky; ctx.fillRect(WX0, WY0, WX1 - WX0, WY1 - WY0);
  // sun glow + disc in the top-right pane
  const SX = 930 - cx * .25, SY = 190 + cy * .25;
  const sgl = ctx.createRadialGradient(SX, SY, 8, SX, SY, 130);
  sgl.addColorStop(0, 'rgba(242,201,138,0.55)');
  sgl.addColorStop(1, 'rgba(242,201,138,0)');
  ctx.fillStyle = sgl; ctx.fillRect(SX - 140, SY - 140, 280, 280);
  ctx.fillStyle = rgba(PAL.sunCore, .95);
  ctx.beginPath(); ctx.arc(SX, SY, 34, 0, 7); ctx.fill();
  // two slow clouds
  ctx.fillStyle = 'rgba(247,242,230,0.9)';
  for (const c of CLOUDS) {
    const ccx = c.x + Math.sin(t * 0.02 * c.sp) * 30 - cx * .25;
    ctx.beginPath(); ctx.ellipse(ccx, c.y + cy * .25, c.rx, c.ry, 0, 0, 7); ctx.fill();
  }
  // frame + mullions + sill
  ctx.strokeStyle = rgba(PAL.frameWood, .97); ctx.lineWidth = 14;
  ctx.strokeRect(WX0, WY0, WX1 - WX0, WY1 - WY0);
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo((WX0 + WX1) / 2, WY0); ctx.lineTo((WX0 + WX1) / 2, WY1); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(WX0, (WY0 + WY1) / 2); ctx.lineTo(WX1, (WY0 + WY1) / 2); ctx.stroke();
  ctx.fillStyle = rgba(PAL.frameWoodHi, .97);
  ctx.fillRect(WX0 - 20, WY1, WX1 - WX0 + 40, 32);
}
// ---------- light wood floor + plank lines ----------
function drawFloor(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const sg = ctx.createLinearGradient(0, 1180, 0, H);
  sg.addColorStop(0, rgba(PAL.floorTop, .97));
  sg.addColorStop(1, rgba(PAL.floorLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 1180 + cy, W, H - 1180);
  ctx.strokeStyle = rgba(PAL.plank, .5); ctx.lineWidth = 3;
  for (const py of [1330, 1520, 1710, 1880]) {
    ctx.beginPath(); ctx.moveTo(0, py + cy); ctx.lineTo(W, py + cy); ctx.stroke();
  }
  ctx.restore();
}
// ---------- wall clock, top-left, minute hand creeping, second hand ticking ----------
function drawClock(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  const X = 160 - cx, Y = 170 + cy, R = 65;
  ctx.save(); ctx.globalAlpha = p;
  ctx.fillStyle = rgba(PAL.clockRim, .97);
  ctx.beginPath(); ctx.arc(X, Y, R + 8, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.clockFace, .97);
  ctx.beginPath(); ctx.arc(X, Y, R, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.ink, .8); ctx.lineWidth = 2;
  for (let k = 0; k < 12; k++) {
    const a = k * Math.PI / 6;
    ctx.beginPath();
    ctx.moveTo(X + Math.sin(a) * (R - 10), Y - Math.cos(a) * (R - 10));
    ctx.lineTo(X + Math.sin(a) * (R - 4), Y - Math.cos(a) * (R - 4));
    ctx.stroke();
  }
  // hour hand ~7 o'clock (fixed), minute hand creeps 7:00 -> 7:02 over 60 s
  const ha = -Math.PI * 5 / 6, ma = (2 * seg(t, 0, 60)) * Math.PI / 30;
  ctx.strokeStyle = rgba(PAL.ink, .95); ctx.lineCap = 'round';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + Math.sin(ha) * 34, Y - Math.cos(ha) * 34); ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + Math.sin(ma) * 48, Y - Math.cos(ma) * 48); ctx.stroke();
  // thin second hand, one tick per second
  const sa = Math.floor(t) * Math.PI / 30;
  ctx.strokeStyle = rgba(PAL.red, .9); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + Math.sin(sa) * 52, Y - Math.cos(sa) * 52); ctx.stroke();
  ctx.fillStyle = rgba(PAL.ink, .95);
  ctx.beginPath(); ctx.arc(X, Y, 4, 0, 7); ctx.fill();
  ctx.restore();
}
// ---------- the wooden table: tabletop surface + legs ----------
function drawTable(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  // tabletop: warm wood slab, x 80–1000, y 1080–1300 (front face)
  const tg = ctx.createLinearGradient(0, 1080, 0, 1300);
  tg.addColorStop(0, rgba(PAL.tableWood, .97));
  tg.addColorStop(1, rgba(PAL.tableDark, .97));
  ctx.fillStyle = tg;
  ctx.fillRect(80 - cx, 1080 + cy, 920, 220);
  // top edge highlight + wood grain lines
  ctx.fillStyle = 'rgba(247,234,211,0.35)';
  ctx.fillRect(80 - cx, 1080 + cy, 920, 10);
  ctx.strokeStyle = 'rgba(107,79,48,0.45)'; ctx.lineWidth = 2;
  for (const gy of [1150, 1220, 1270]) {
    ctx.beginPath(); ctx.moveTo(90 - cx, gy + cy); ctx.lineTo(990 - cx, gy + cy); ctx.stroke();
  }
  // legs down to the floor
  ctx.fillStyle = rgba(PAL.tableDark, .95);
  ctx.fillRect(120 - cx, 1300 + cy, 26, 520);
  ctx.fillRect(934 - cx, 1300 + cy, 26, 520);
  ctx.restore();
}
// ---------- the red backpack: body, flap, pocket, zipper, straps ----------
// Stands on the tabletop at the back: x 400–680, y 760–1080.
function drawBackpack(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  const X0 = 400 - cx, Y0 = 760 + cy;
  ctx.save(); ctx.globalAlpha = p;
  // soft shadow on the tabletop
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  ctx.beginPath(); ctx.ellipse(540 - cx, 1084 + cy, 160, 14, 0, 0, 7); ctx.fill();
  // shoulder straps on the sides (darker red)
  ctx.fillStyle = rgba(PAL.redDark, .95);
  ctx.fillRect(X0 + 8, Y0 + 60, 22, 260);
  ctx.fillRect(X0 + 250, Y0 + 60, 22, 260);
  // main body: rounded, slightly tapered at the top
  ctx.fillStyle = rgba(PAL.red, .97);
  ctx.beginPath();
  ctx.moveTo(X0 + 30, Y0 + 20);
  ctx.lineTo(X0 + 250, Y0 + 20);
  ctx.quadraticCurveTo(X0 + 280, Y0 + 20, X0 + 280, Y0 + 60);
  ctx.lineTo(X0 + 280, Y0 + 280);
  ctx.quadraticCurveTo(X0 + 280, Y0 + 320, X0 + 240, Y0 + 320);
  ctx.lineTo(X0 + 40, Y0 + 320);
  ctx.quadraticCurveTo(X0, Y0 + 320, X0, Y0 + 280);
  ctx.lineTo(X0, Y0 + 60);
  ctx.quadraticCurveTo(X0, Y0 + 20, X0 + 30, Y0 + 20);
  ctx.closePath(); ctx.fill();
  // top flap (darker red), lifts a little once unzipped
  const flapLift = 12 * eio(seg(t, ZIP_T1, ZIP_T1 + 1.5));
  ctx.fillStyle = rgba(PAL.redDark, .95);
  ctx.beginPath();
  ctx.moveTo(X0 + 20, Y0 + 20 - flapLift);
  ctx.lineTo(X0 + 260, Y0 + 20 - flapLift);
  ctx.quadraticCurveTo(X0 + 272, Y0 + 20 - flapLift, X0 + 272, Y0 + 62 - flapLift);
  ctx.lineTo(X0 + 8, Y0 + 62 - flapLift);
  ctx.quadraticCurveTo(X0 + 8, Y0 + 20 - flapLift, X0 + 20, Y0 + 20 - flapLift);
  ctx.closePath(); ctx.fill();
  // handle loop on top
  ctx.strokeStyle = rgba(PAL.redDark, .95); ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(540 - cx, Y0 + 8 - flapLift, 26, Math.PI, 0); ctx.stroke();
  // zipper: vertical line down the front; the pull travels 8–10.5 s and a
  // narrow dark slit opens below it as the bag opens (kept narrow + soft
  // so it reads as a slit, not a black wedge — gate fix)
  const zp = eio(seg(t, ZIP_T0, ZIP_T1));
  const pullY = Y0 + 70 + zp * 250;
  if (zp > 0) {
    ctx.fillStyle = 'rgba(58,42,34,0.75)';
    ctx.beginPath();
    ctx.moveTo(540 - cx - 14, Y0 + 70);
    ctx.lineTo(540 - cx + 14, Y0 + 70);
    ctx.lineTo(540 - cx + 6, pullY);
    ctx.lineTo(540 - cx - 6, pullY);
    ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(43,37,32,0.55)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(540 - cx, Y0 + 70); ctx.lineTo(540 - cx, Y0 + 320); ctx.stroke();
  // zipper pull (small brass tab) riding down the line
  ctx.fillStyle = rgba(PAL.compass, .97);
  ctx.beginPath(); ctx.roundRect(540 - cx - 9, pullY - 8, 18, 22, 5); ctx.fill();
  // front pocket (lower front), with its own zipper line
  ctx.fillStyle = rgba(PAL.redHi, .95);
  ctx.beginPath(); ctx.roundRect(X0 + 60, Y0 + 190, 160, 120, 14); ctx.fill();
  ctx.strokeStyle = 'rgba(43,37,32,0.5)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(X0 + 60, Y0 + 205); ctx.lineTo(X0 + 220, Y0 + 205); ctx.stroke();
  // bottom fold: a small flap at the base that opens at ~41 s, warm glow
  // behind it — the courage folded at the bottom of the bag
  const fp = eio(seg(t, FOLD_T0, FOLD_T1));
  if (fp > 0) {
    const gg = ctx.createRadialGradient(540 - cx, Y0 + 300, 4, 540 - cx, Y0 + 300, 60);
    gg.addColorStop(0, 'rgba(242,201,138,0.9)');
    gg.addColorStop(1, 'rgba(242,201,138,0)');
    ctx.fillStyle = gg;
    ctx.beginPath(); ctx.arc(540 - cx, Y0 + 300, 60, 0, 7); ctx.fill();
  }
  ctx.fillStyle = rgba(PAL.redDark, .95);
  ctx.save();
  ctx.translate(540 - cx, Y0 + 310);
  ctx.rotate(-fp * 0.45);
  ctx.beginPath(); ctx.roundRect(-38, -7, 76, 22, 8); ctx.fill();
  ctx.restore();
  ctx.restore();
}
// ---------- the five tools, laid out one by one on the tabletop ----------
// Row y 1130–1280: compass (200), notebook (360), bottle (520), rope (690), map (860).
function toolPop(t, t0) { return ss(seg(t, t0, t0 + 0.8)); }
function drawCompass(t, cx, cy) {
  const p = toolPop(t, TOOL_T.compass); if (p <= 0) return;
  // lifted off the table at ~47 s (picked up), held up until the end
  const lift = 34 * eio(seg(t, PICK_T0, PICK_T1));
  const X = 200 - cx, Y = 1210 + cy - lift;
  ctx.save(); ctx.globalAlpha = p;
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  ctx.beginPath(); ctx.ellipse(X, 1262 + cy, 46, 8, 0, 0, 7); ctx.fill();
  // brass ring + face
  ctx.fillStyle = rgba(PAL.compass, .97);
  ctx.beginPath(); ctx.arc(X, Y, 42, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.compassFace, .97);
  ctx.beginPath(); ctx.arc(X, Y, 33, 0, 7); ctx.fill();
  // tick marks + N
  ctx.strokeStyle = rgba(PAL.ink, .7); ctx.lineWidth = 2;
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4;
    ctx.beginPath();
    ctx.moveTo(X + Math.sin(a) * 28, Y - Math.cos(a) * 28);
    ctx.lineTo(X + Math.sin(a) * 33, Y - Math.cos(a) * 33);
    ctx.stroke();
  }
  ctx.font = '700 16px "IBM Plex Mono"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = rgba(PAL.red, .95);
  ctx.fillText('N', X, Y - 20);
  // needle: red half north-east, dark half south-west
  ctx.fillStyle = rgba(PAL.red, .95);
  ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + 14, Y - 24); ctx.lineTo(X + 4, Y - 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.ink, .85);
  ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X - 14, Y + 24); ctx.lineTo(X - 4, Y + 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.ink, .9);
  ctx.beginPath(); ctx.arc(X, Y, 4, 0, 7); ctx.fill();
  ctx.restore();
}
function drawNotebook(t, cx, cy) {
  const p = toolPop(t, TOOL_T.notebook); if (p <= 0) return;
  const X = 360 - cx, Y = 1210 + cy;
  ctx.save(); ctx.globalAlpha = p;
  ctx.translate(X, Y); ctx.rotate(-0.05);
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  ctx.fillRect(-58, 32, 120, 10);
  // kraft cover + cream pages
  ctx.fillStyle = rgba(PAL.ropeDark, .97);
  ctx.beginPath(); ctx.roundRect(-62, -38, 124, 78, 6); ctx.fill();
  ctx.fillStyle = rgba(PAL.paper, .97);
  ctx.beginPath(); ctx.roundRect(-56, -32, 112, 66, 4); ctx.fill();
  ctx.strokeStyle = rgba(PAL.pageLine, .9); ctx.lineWidth = 2;
  for (const ly of [-14, 2, 18]) {
    ctx.beginPath(); ctx.moveTo(-46, ly); ctx.lineTo(46, ly); ctx.stroke();
  }
  ctx.restore();
}
function drawBottle(t, cx, cy) {
  const p = toolPop(t, TOOL_T.bottle); if (p <= 0) return;
  const X = 520 - cx, Y = 1200 + cy;
  ctx.save(); ctx.globalAlpha = p;
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  ctx.beginPath(); ctx.ellipse(X, 1262 + cy, 30, 7, 0, 0, 7); ctx.fill();
  // steel-blue bottle body + cap + water line
  ctx.fillStyle = rgba(PAL.bottle, .97);
  ctx.beginPath(); ctx.roundRect(X - 23, Y - 55, 46, 112, 12); ctx.fill();
  ctx.fillStyle = rgba(PAL.bottleDark, .95);
  ctx.fillRect(X - 23, Y - 55, 46, 18);
  ctx.fillStyle = rgba(PAL.ink, .9);
  ctx.beginPath(); ctx.roundRect(X - 11, Y - 72, 22, 18, 5); ctx.fill();
  ctx.fillStyle = 'rgba(251,246,232,0.35)';
  ctx.fillRect(X - 17, Y - 40, 8, 80);
  ctx.restore();
}
function drawRope(t, cx, cy) {
  const p = toolPop(t, TOOL_T.rope); if (p <= 0) return;
  const X = 690 - cx, Y = 1215 + cy;
  ctx.save(); ctx.globalAlpha = p;
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  ctx.beginPath(); ctx.ellipse(X, 1262 + cy, 48, 8, 0, 0, 7); ctx.fill();
  // coiled rope: three concentric arcs + a loose end
  ctx.strokeStyle = rgba(PAL.rope, .97); ctx.lineCap = 'round';
  for (const [r, w] of [[40, 11], [27, 11], [14, 11]]) {
    ctx.lineWidth = w;
    ctx.beginPath(); ctx.arc(X, Y, r, 0, 7); ctx.stroke();
  }
  ctx.strokeStyle = rgba(PAL.ropeDark, .8); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(X, Y, 40, 0.4, 2.2); ctx.stroke();
  ctx.beginPath(); ctx.arc(X, Y, 27, 2.6, 4.4); ctx.stroke();
  // loose end curling off to the right
  ctx.strokeStyle = rgba(PAL.rope, .97); ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(X + 40, Y + 6); ctx.quadraticCurveTo(X + 62, Y + 22, X + 56, Y + 44); ctx.stroke();
  ctx.restore();
}
function drawMap(t, cx, cy) {
  const p = toolPop(t, TOOL_T.map); if (p <= 0) return;
  const X = 860 - cx, Y = 1215 + cy;
  ctx.save(); ctx.globalAlpha = p;
  ctx.translate(X, Y); ctx.rotate(0.04);
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  ctx.fillRect(-62, 34, 130, 10);
  // folded map: cream sheet, fold lines, dashed red route, X mark
  ctx.fillStyle = rgba(PAL.paper, .97);
  ctx.beginPath(); ctx.roundRect(-65, -40, 130, 80, 4); ctx.fill();
  ctx.strokeStyle = rgba(PAL.grid, .9); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(0, 40); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-65, 0); ctx.lineTo(65, 0); ctx.stroke();
  ctx.strokeStyle = rgba(PAL.mapLine, .9); ctx.lineWidth = 3; ctx.setLineDash([8, 6]);
  ctx.beginPath(); ctx.moveTo(-50, 28); ctx.quadraticCurveTo(-10, -20, 30, 5); ctx.quadraticCurveTo(45, 18, 52, -22); ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = rgba(PAL.mapLine, .95); ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(44, -30); ctx.lineTo(60, -14); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(60, -30); ctx.lineTo(44, -14); ctx.stroke();
  ctx.restore();
}
// ---------- the hand (enters from the left edge, unzips, lays out tools) ----------
function drawHand(t, cx, cy) {
  if (t < 7 || t > 49) return;
  const [tx, ty] = wayPos(t, HAND_WP);
  const X = tx - cx, Y = ty + cy;
  if (X < -60) return;
  ctx.save();
  // bent arm: the sleeve enters from the left edge with a DEEP elbow, so it
  // reads as an arm, not a straight plank (gate fix — film 37's shallow
  // bend read as a blue beam across the table). Warm taupe + narrower
  // sleeve so it blends with the wood instead of contrasting with it.
  const EX = (X - 30) * 0.5, EY = Y + 150;
  ctx.strokeStyle = rgba(PAL.sleeve, .97); ctx.lineCap = 'round';
  ctx.lineWidth = 24;
  ctx.beginPath(); ctx.moveTo(-30, Y + 165); ctx.lineTo(EX, EY); ctx.stroke();
  ctx.lineWidth = 19;
  ctx.beginPath(); ctx.moveTo(EX, EY); ctx.lineTo(X - 32, Y - 20); ctx.stroke();
  // cuff
  ctx.strokeStyle = rgba(PAL.paper, .95); ctx.lineWidth = 34;
  ctx.beginPath(); ctx.moveTo(X - 46, Y - 12); ctx.lineTo(X - 28, Y - 24); ctx.stroke();
  // palm: skin ellipse, thumb bump, three finger bumps curled around the tool
  ctx.fillStyle = rgba(PAL.skin, .97);
  ctx.beginPath(); ctx.ellipse(X - 26, Y - 26, 28, 21, -0.4, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(X - 8, Y - 12, 10, 8, 0.5, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.skinDark, .9);
  for (let k = 0; k < 3; k++) {
    ctx.beginPath(); ctx.arc(X - 36 + k * 10, Y - 42, 5.5, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- walking boots on the floor, bottom-right, appearing ~45 s ----------
function drawBoots(t, cx, cy) {
  const p = ss(seg(t, BOOT_T, BOOT_T + 2.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const boot = (sx, sy, s) => {
    ctx.save(); ctx.translate(sx - cx, sy + cy); ctx.scale(s, s);
    // boot body: tall shaft + foot, toes pointing right
    ctx.fillStyle = rgba(PAL.boot, .95);
    ctx.beginPath();
    ctx.moveTo(-30, -90); ctx.lineTo(10, -90); ctx.lineTo(10, -30);
    ctx.quadraticCurveTo(46, -26, 52, -8); ctx.lineTo(52, 0); ctx.lineTo(-34, 0);
    ctx.closePath(); ctx.fill();
    // sole + laces + cuff
    ctx.fillStyle = rgba(PAL.bootSole, .95);
    ctx.fillRect(-36, 0, 90, 10);
    ctx.fillStyle = rgba(PAL.bootDark, .95);
    ctx.fillRect(-30, -90, 40, 12);
    ctx.strokeStyle = rgba(PAL.paper, .85); ctx.lineWidth = 3;
    for (let k = 0; k < 4; k++) {
      ctx.beginPath(); ctx.moveTo(-16 + k * 2, -78 + k * 14); ctx.lineTo(2 + k * 2, -78 + k * 14); ctx.stroke();
    }
    ctx.restore();
  };
  boot(800, 1560, 1.0);
  boot(885, 1590, 0.92);
  ctx.restore();
}
// ---------- dust motes drifting in the window light (foreground) ----------
function drawFg(t, cx, cy) {
  ctx.save();
  for (const m of MOTES) {
    const mx = m.x + Math.sin(t * 0.2 + m.ph) * 14 - cx * 1.4;
    const my = m.y + Math.sin(t * 0.15 + m.ph * 2) * 10 + cy * 1.4;
    const a = 0.25 + 0.25 * Math.sin(t * 1.1 + m.ph);
    ctx.globalAlpha = Math.max(0, a);
    ctx.fillStyle = '#f2c98a';
    ctx.beginPath(); ctx.arc(mx, my, m.r, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- mono label: PACKED, NOT MISSING, 33–39 s ----------
// Clear cream band at y 600, between the window sill (572) and the tabletop (1080).
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 33.0, 34.0)) * (1 - ss(seg(t, 38.0, 39.0))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba(PAL.halo, .9); ctx.shadowBlur = 8;
  ctx.fillText('PACKED, NOT MISSING', 540 - cx, 600 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in DARK ink (light room), max 4 ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba(PAL.halo, .9); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || PAL.note, (o.a ?? .95)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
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
  // notes sit near their anchors with SHORT leaders (film 33 lesson) —
  // note 1 in the clear cream band y 640 by the backpack; notes 2–4 on the
  // floor beside the table, each just below its tool, never a long diagonal
  note(t, 8.0, 14.0, 460 - cx, 820 + cy, 60, 640, 'everything you need is already inside', { align: 'left', bend: 30, size: 28 });
  note(t, 21.5, 27.5, 360 - cx, 1280 + cy, 180, 1420, 'you packed them for a reason', { align: 'left', bend: 30, size: 28 });
  note(t, 28.5, 34.5, 690 - cx, 1280 + cy, 700, 1420, 'the courage is at the bottom', { align: 'left', bend: 30, size: 28 });
  note(t, 43.0, 49.0, 890 - cx, 1560 + cy, 700, 1420, 'take the first step', { align: 'left', bend: 30, size: 28 });
}

// ---------- per-word subtitles: DARK ink on a light halo ----------
// The subtitle zone sits over the light wood floor (light film — film 20/23/30).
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
  ctx.fillStyle = 'rgba(247,234,211,0.72)';
  roundRect(60, y0 - 52, 960, bandH, 18); ctx.fill();
  ctx.shadowColor = rgba(PAL.halo, .9); ctx.shadowBlur = 10;
  lines.forEach((line, li) => {
    const total = line.reduce((a, wd) => a + ctx.measureText(wd[0] + ' ').width, 0);
    let x = 540 - total / 2;
    for (const wd of line) {
      const spoken = t >= wd[2], current = t >= wd[1] && t < wd[2];
      ctx.fillStyle = current ? PAL.subInk : spoken ? rgba(PAL.subInk, .9) : rgba(PAL.subInk, .45);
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
  drawWall(t, cx, cy);
  drawFloor(t, cx, cy);
  drawClock(t, cx, cy);
  drawTable(t, cx, cy);
  drawBackpack(t, cx, cy);
  drawCompass(t, cx, cy);
  drawNotebook(t, cx, cy);
  drawBottle(t, cx, cy);
  drawRope(t, cx, cy);
  drawMap(t, cx, cy);
  drawBoots(t, cx, cy);
  drawHand(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
