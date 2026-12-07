// The Quiet Ones Build the Loudest Futures — film 40 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE small workbench in a dark room, lit by one desk lamp, tracked the
// whole film. A quiet figure works at the bench through the night while the
// town sleeps; a small wooden structure grows piece by piece on the bench
// as the clock ticks; the window behind slowly lightens toward dawn.
// Palette: deep indigo night, dark wood, the ONLY strong colours are the
// warm amber lamp glow + golden sparks.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: dark wall + window + floor
// + bench + figure + lamp + tools.
// LESSON from film 8: mid-layer parallax (0.55) shifts objects toward centre
// — objects beside the focus live on the MAIN layer (or much wider world-x).
// Camera nearly fixed. DARK film: notes, mono label, end card and subtitles
// are PALE ink over a dark halo (film 18's approach) — the wall is deep
// indigo and the floor is dark wood.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 4.39, 'Look at this workshop. While the whole town sleeps, one lamp is still burning.'],
  ['v02', 6.0, 5.53, 'The quiet ones are not doing nothing. They are building — while the loud ones are still talking.'],
  ['v03', 13.5, 5.611, 'Night after night, piece by piece, they add one more board, one more nail, one more line.'],
  ['v04', 21.0, 5.708, 'Nobody applauds at midnight. Nobody sees the hands that keep going when the room is dark.'],
  ['v05', 28.5, 4.899, 'But every quiet hour stacks on the last one, and the work grows taller than the noise.'],
  ['v06', 35.5, 5.939, 'You do not need to announce it. The hammer, the saw, the steady hands — they are saying it for you.'],
  ['v07', 43.5, 6.335, 'Then one morning the window turns to dawn, and the work speaks so loudly it needs no announcement.'],
  ['v08', 52.0, 2.433, 'The quiet ones build the loudest futures.'],
];
window.VO = VO;
// Structure pieces appear: base ~16 s, wall 1 ~24 s, wall 2 ~32 s,
// beam ~38 s, roof + spark burst ~44 s; window turns to dawn 49–55 s;
// end card ~50.5 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 2.0, type: 'click' },
  { t: 8.0, type: 'pencil' },
  { t: 14.0, type: 'tick' },
  { t: 16.0, type: 'tick' },
  { t: 18.0, type: 'tick' },
  { t: 20.0, type: 'tick' },
  { t: 21.5, type: 'pencil' },
  { t: 22.0, type: 'saw' },
  { t: 24.0, type: 'tick' },
  { t: 26.0, type: 'saw' },
  { t: 28.0, type: 'tick' },
  { t: 28.5, type: 'pencil' },
  { t: 30.0, type: 'tick' },
  { t: 32.0, type: 'tap' },
  { t: 34.0, type: 'tick' },
  { t: 36.0, type: 'tap' },
  { t: 38.0, type: 'tick' },
  { t: 40.0, type: 'tick' },
  { t: 42.0, type: 'tick' },
  { t: 43.0, type: 'pencil' },
  { t: 44.0, type: 'spark' },
  { t: 44.0, type: 'tap' },
  { t: 46.0, type: 'tick' },
  { t: 48.0, type: 'tick' },
  { t: 55.0, type: 'birds' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: night workshop ----------
const PAL = {
  wallTop: '#1c2438', wallLow: '#141a2c',
  floorTop: '#4a3524', floorLow: '#2e2115', plank: '#241a10',
  skyTop: '#10182e', skyLow: '#1e2a4a',
  dawnTop: '#2a3454', dawnLow: '#f2c98a',
  moon: '#e8e0c8', moonGlow: '#e8e0c8',
  star: '#f2ead8',
  frameWood: '#3d2c1c', frameWoodHi: '#5a4226',
  benchWood: '#6b4f30', benchDark: '#4a3524', benchHi: '#8a6a44',
  structWood: '#a8763e', structDark: '#8a5e2e', structHi: '#c99a5a',
  toolSteel: '#8a97a3', toolDark: '#5d6e7e',
  paper: '#fbf6e8', grid: '#c9b896',
  lampBrass: '#b0822f', lampShade: '#f2a63a', lampGlow: '#f2a63a',
  spark: '#e8b64a', sparkHi: '#f7d98a',
  apron: '#2e3442', apronDark: '#232836', apronLight: '#3d4456',
  skin: '#c99a6a', skinDark: '#b0824f',
  hair: '#1c1712',
  ink: '#f2ead8',            // PALE ink for notes/title/mono/subs over dark ground
  note: '#f2ead8',
  mono: '#e8dcc2',
  subInk: '#f2ead8',
  halo: '#0a0c14',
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

// ---------- world: the night workshop, built once ----------
const MOTES = [];
const STARS = [
  { x: 700, y: 170, r: 3.2 }, { x: 820, y: 240, r: 2.4 }, { x: 950, y: 160, r: 2.8 },
  { x: 760, y: 330, r: 2.2 }, { x: 900, y: 400, r: 3.0 }, { x: 670, y: 450, r: 2.0 },
];
function build() {
  withSeed(40, () => {
    for (let i = 0; i < 8; i++) MOTES.push({ x: rnd(260, 700), y: rnd(900, 1150), r: rnd(1.5, 3.5), ph: rnd(0, 6.28), sp: rnd(6, 14) });
  });
  window.PL_COUNTS = { far: 12, mid: 0, main: 30, fg: 1, motes: 8, notes: 4, mono: 1, totalObjects: 56 };
}

// Bench geometry: top slab x 240–840, y 1140–1185; legs to y 1560.
// Lamp on the bench's left end; structure grows centre x 440–640.
const BENCH = { x0: 240, y0: 1140, x1: 840, y1: 1185 };
const LAMP = { x: 300, y: 1140 };
const STRUCT_T = [16.0, 24.0, 32.0, 38.0, 44.0]; // base, wall1, wall2, beam, roof
const SPARK_T0 = 44.0, SPARK_T1 = 48.0;           // golden spark burst at the roof
const DAWN_T0 = 49.0, DAWN_T1 = 55.0;             // window turns to dawn

// ---------- deep indigo wall + night window + stars + moon + dawn ----------
function drawWall(t, cx, cy) {
  const sg = ctx.createLinearGradient(0, 0, 0, 1180);
  sg.addColorStop(0, rgba(PAL.wallTop, .97));
  sg.addColorStop(1, rgba(PAL.wallLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, 1180);
  // faint warm wash on the wall around the lamp, left of the window
  const gl = ctx.createRadialGradient(300 - cx * .25, 1000 + cy * .25, 10, 300 - cx * .25, 1000 + cy * .25, 320);
  gl.addColorStop(0, 'rgba(242,166,58,0.10)');
  gl.addColorStop(1, 'rgba(242,166,58,0)');
  ctx.fillStyle = gl; ctx.fillRect(0 - cx * .25, 680 + cy * .25, 620, 500);
  // ---- window, top-right: frame, night sky, stars, moon, rising dawn ----
  const WX0 = 640 - cx * .25, WY0 = 110 + cy * .25, WX1 = 1010 - cx * .25, WY1 = 540 + cy * .25;
  const dawn = eio(seg(t, DAWN_T0, DAWN_T1));
  const sky = ctx.createLinearGradient(0, WY0, 0, WY1);
  sky.addColorStop(0, rgba(mixc(PAL.skyTop, PAL.dawnTop, dawn), .97));
  sky.addColorStop(1, rgba(mixc(PAL.skyLow, PAL.dawnLow, dawn), .97));
  ctx.fillStyle = sky; ctx.fillRect(WX0, WY0, WX1 - WX0, WY1 - WY0);
  // stars, fading as dawn rises
  ctx.save(); ctx.globalAlpha = 1 - dawn;
  for (const s of STARS) {
    const tw = 0.55 + 0.35 * Math.sin(t * 1.3 + s.x);
    ctx.globalAlpha = Math.max(0, (1 - dawn) * tw);
    ctx.fillStyle = rgba(PAL.star, .95);
    ctx.beginPath(); ctx.arc(s.x - cx * .25, s.y + cy * .25, s.r, 0, 7); ctx.fill();
  }
  ctx.restore();
  // low moon in the top-left pane, fading with the dawn
  const MX = 720 - cx * .25, MY = 190 + cy * .25;
  ctx.save(); ctx.globalAlpha = (1 - dawn) * 0.9;
  const mgl = ctx.createRadialGradient(MX, MY, 4, MX, MY, 70);
  mgl.addColorStop(0, 'rgba(232,224,200,0.35)');
  mgl.addColorStop(1, 'rgba(232,224,200,0)');
  ctx.fillStyle = mgl; ctx.fillRect(MX - 70, MY - 70, 140, 140);
  ctx.fillStyle = rgba(PAL.moon, .95);
  ctx.beginPath(); ctx.arc(MX, MY, 26, 0, 7); ctx.fill();
  ctx.restore();
  // dawn glow rising from the bottom of the window
  if (dawn > 0) {
    const dg = ctx.createLinearGradient(0, WY1 - 180 * dawn, 0, WY1);
    dg.addColorStop(0, 'rgba(242,201,138,0)');
    dg.addColorStop(1, `rgba(242,201,138,${0.55 * dawn})`);
    ctx.fillStyle = dg; ctx.fillRect(WX0, WY1 - 180 * dawn, WX1 - WX0, 180 * dawn);
    ctx.fillStyle = `rgba(247,217,160,${0.9 * dawn})`;
    ctx.beginPath(); ctx.arc(825 - cx * .25, WY1 - 10, 30 * dawn + 6, 0, 7); ctx.fill();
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
// ---------- round wall clock, top-left: 11:00 -> 5:00 through the night ----------
function drawClock(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  const X = 190 - cx, Y = 290 + cy, R = 95;
  ctx.save(); ctx.globalAlpha = p;
  // pale face with dark rim
  ctx.fillStyle = 'rgba(232,224,204,0.95)';
  ctx.beginPath(); ctx.arc(X, Y, R, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(61,44,28,0.97)'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(X, Y, R - 5, 0, 7); ctx.stroke();
  // tick marks
  ctx.strokeStyle = 'rgba(43,37,32,0.8)'; ctx.lineWidth = 3;
  for (let k = 0; k < 12; k++) {
    const a = k * Math.PI / 6;
    ctx.beginPath();
    ctx.moveTo(X + Math.sin(a) * (R - 18), Y - Math.cos(a) * (R - 18));
    ctx.lineTo(X + Math.sin(a) * (R - 8), Y - Math.cos(a) * (R - 8));
    ctx.stroke();
  }
  // hour hand: 11:00 (-30 deg) -> 5:00 (150 deg); minute hand: one full turn
  const ha = (-30 + 180 * (t / 60)) * Math.PI / 180;
  const ma = (360 * (t / 60)) * Math.PI / 180;
  ctx.strokeStyle = 'rgba(43,37,32,0.95)'; ctx.lineCap = 'round';
  ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + Math.sin(ha) * 52, Y - Math.cos(ha) * 52); ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + Math.sin(ma) * 78, Y - Math.cos(ma) * 78); ctx.stroke();
  ctx.fillStyle = 'rgba(179,52,42,0.95)';
  ctx.beginPath(); ctx.arc(X, Y, 7, 0, 7); ctx.fill();
  ctx.restore();
}
// ---------- dark wood floor + plank lines ----------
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
// ---------- the workbench: top slab, apron, legs, lamp, tools, growing structure ----------
function drawBench(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  // soft shadow on the floor
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(540 - cx, 1566 + cy, 320, 16, 0, 0, 7); ctx.fill();
  // legs + apron (darker wood, behind the top slab)
  ctx.fillStyle = rgba(PAL.benchDark, .97);
  ctx.fillRect(270 - cx, 1260 + cy, 34, 300);
  ctx.fillRect(776 - cx, 1260 + cy, 34, 300);
  ctx.fillRect(260 - cx, 1185 + cy, 560, 75);
  // top slab
  ctx.fillStyle = rgba(PAL.benchWood, .97);
  ctx.fillRect(BENCH.x0 - cx, BENCH.y0 + cy, BENCH.x1 - BENCH.x0, BENCH.y1 - BENCH.y0);
  ctx.fillStyle = rgba(PAL.benchHi, .55);
  ctx.fillRect(BENCH.x0 - cx, BENCH.y0 + cy, BENCH.x1 - BENCH.x0, 8);
  // pool of lamplight on the bench top
  const breathe = 0.5 + 0.08 * Math.sin(t * 0.8);
  const lg = ctx.createRadialGradient(LAMP.x - cx, 1120 + cy, 8, LAMP.x - cx, 1120 + cy, 300);
  lg.addColorStop(0, `rgba(242,166,58,${0.34 * breathe})`);
  lg.addColorStop(1, 'rgba(242,166,58,0)');
  ctx.fillStyle = lg;
  ctx.beginPath(); ctx.ellipse(LAMP.x - cx, 1140 + cy, 300, 60, 0, 0, 7); ctx.fill();
  // ---- the growing wooden structure, centre of the bench ----
  // base ~16 s, wall 1 ~24 s, wall 2 ~32 s, beam ~38 s, roof ~44 s
  const piece = (t0, draw) => {
    const a = ss(seg(t, t0, t0 + 1.5));
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    draw();
    ctx.restore();
  };
  // base plank
  piece(STRUCT_T[0], () => {
    ctx.fillStyle = rgba(PAL.structWood, .97);
    ctx.fillRect(460 - cx, 1100 + cy, 160, 40);
    ctx.fillStyle = rgba(PAL.structHi, .6);
    ctx.fillRect(460 - cx, 1100 + cy, 160, 6);
  });
  // left wall
  piece(STRUCT_T[1], () => {
    ctx.fillStyle = rgba(PAL.structWood, .97);
    ctx.fillRect(470 - cx, 1020 + cy, 70, 80);
    ctx.strokeStyle = rgba(PAL.structDark, .7); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(505 - cx, 1020 + cy); ctx.lineTo(505 - cx, 1100 + cy); ctx.stroke();
  });
  // right wall
  piece(STRUCT_T[2], () => {
    ctx.fillStyle = rgba(PAL.structWood, .97);
    ctx.fillRect(550 - cx, 1020 + cy, 70, 80);
    ctx.strokeStyle = rgba(PAL.structDark, .7); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(585 - cx, 1020 + cy); ctx.lineTo(585 - cx, 1100 + cy); ctx.stroke();
  });
  // beam across the top
  piece(STRUCT_T[3], () => {
    ctx.fillStyle = rgba(PAL.structDark, .97);
    ctx.fillRect(460 - cx, 1000 + cy, 160, 20);
  });
  // roof: small triangle, with the golden spark burst
  piece(STRUCT_T[4], () => {
    ctx.fillStyle = rgba(PAL.structHi, .97);
    ctx.beginPath();
    ctx.moveTo(450 - cx, 1000 + cy); ctx.lineTo(540 - cx, 928 + cy); ctx.lineTo(630 - cx, 1000 + cy);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(PAL.structDark, .8); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(450 - cx, 1000 + cy); ctx.lineTo(540 - cx, 928 + cy); ctx.lineTo(630 - cx, 1000 + cy); ctx.stroke();
  });
  // ---- hand tools laid out on the bench ----
  // saw, left of the lamp's light (flat, blade + handle)
  ctx.fillStyle = rgba(PAL.toolSteel, .95);
  ctx.beginPath(); ctx.roundRect(370 - cx, 1112 + cy, 70, 14, 4); ctx.fill();
  ctx.fillStyle = rgba(PAL.benchDark, .95);
  ctx.beginPath(); ctx.roundRect(348 - cx, 1108 + cy, 26, 22, 6); ctx.fill();
  // plane, right of the structure
  ctx.fillStyle = rgba(PAL.structDark, .95);
  ctx.beginPath(); ctx.roundRect(660 - cx, 1110 + cy, 44, 26, 5); ctx.fill();
  ctx.fillStyle = rgba(PAL.toolSteel, .9);
  ctx.fillRect(676 - cx, 1100 + cy, 12, 12);
  // hammer, far right of the bench
  ctx.fillStyle = rgba(PAL.benchDark, .95);
  ctx.fillRect(742 - cx, 1104 + cy, 60, 10);
  ctx.fillStyle = rgba(PAL.toolSteel, .95);
  ctx.beginPath(); ctx.roundRect(796 - cx, 1096 + cy, 22, 26, 4); ctx.fill();
  // wood shavings curling near the structure
  ctx.strokeStyle = 'rgba(201,154,90,0.9)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (const [sx, sy, r] of [[636, 1122, 9], [652, 1130, 7], [628, 1132, 6]]) {
    ctx.beginPath(); ctx.arc(sx - cx, sy + cy, r, 0.4, 5.2); ctx.stroke();
  }
  ctx.restore();
}
// ---------- the desk lamp on the bench's left end ----------
// Clicks on at ~2 s; its glow breathes gently as the night goes on.
function drawLamp(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  const on = ss(seg(t, 2.0, 3.0));
  const X = LAMP.x - cx, Y = LAMP.y + cy;
  ctx.save(); ctx.globalAlpha = p;
  // glow behind the shade
  if (on > 0) {
    const breathe = 0.5 + 0.08 * Math.sin(t * 0.8);
    const gg = ctx.createRadialGradient(X, Y - 140, 6, X, Y - 140, 260);
    gg.addColorStop(0, `rgba(242,166,58,${0.5 * breathe * on})`);
    gg.addColorStop(1, 'rgba(242,166,58,0)');
    ctx.fillStyle = gg;
    ctx.beginPath(); ctx.arc(X, Y - 140, 260, 0, 7); ctx.fill();
  }
  // brass base + stem
  ctx.fillStyle = rgba(PAL.lampBrass, .95);
  ctx.beginPath(); ctx.ellipse(X, Y - 4, 34, 8, 0, 0, 7); ctx.fill();
  ctx.fillRect(X - 5, Y - 120, 10, 116);
  // amber shade (trapezoid), glowing when on
  ctx.fillStyle = on > 0 ? rgba(PAL.lampShade, .97) : rgba('#8a6a44', .97);
  ctx.beginPath();
  ctx.moveTo(X - 52, Y - 120); ctx.lineTo(X + 52, Y - 120);
  ctx.lineTo(X + 68, Y - 50); ctx.lineTo(X - 68, Y - 50);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(61,44,28,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(X - 52, Y - 120); ctx.lineTo(X + 52, Y - 120); ctx.stroke();
  ctx.restore();
}
// ---------- golden spark burst as the roof goes on, 44–48 s ----------
function drawSparks(t, cx, cy) {
  const g = eio(seg(t, SPARK_T0, SPARK_T1)) * (1 - ss(seg(t, SPARK_T1, SPARK_T1 + 4)));
  if (g <= 0) return;
  const X = 540 - cx, Y = 950 + cy;
  ctx.save();
  const gg = ctx.createRadialGradient(X, Y, 4, X, Y, 130);
  gg.addColorStop(0, `rgba(247,217,138,${0.7 * g})`);
  gg.addColorStop(0.5, `rgba(232,182,74,${0.3 * g})`);
  gg.addColorStop(1, 'rgba(232,182,74,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(X, Y, 130, 0, 7); ctx.fill();
  // a few bright spark dots flying out from the roof
  ctx.fillStyle = `rgba(247,217,138,${0.9 * g})`;
  for (let k = 0; k < 7; k++) {
    const a = k * 0.9 + 0.4, r = 30 + 55 * g + k * 6;
    ctx.beginPath(); ctx.arc(X + Math.cos(a) * r, Y + Math.sin(a) * r * 0.8, 3.5, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- the quiet figure, right of the bench, seen from behind ----------
// Dark apron, head, one arm reaching left to the bench, hammering with a
// small up-down motion while the work is on (14–48 s).
function drawFigure(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  const working = t > 14 && t < 48;
  const bob = working ? Math.sin(t * 2 * Math.PI * 1.1) * 10 : 0;
  const hx = 828 - cx, hy = 1072 + cy + bob;
  ctx.save(); ctx.globalAlpha = p;
  // soft shadow on the floor
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(935 - cx, 1566 + cy, 80, 12, 0, 0, 7); ctx.fill();
  // apron: long A-line, x 880–990, y 800–1560
  ctx.fillStyle = rgba(PAL.apron, .97);
  ctx.beginPath();
  ctx.moveTo(890 - cx, 810 + cy);
  ctx.lineTo(980 - cx, 810 + cy);
  ctx.lineTo(990 - cx, 1560 + cy);
  ctx.lineTo(880 - cx, 1560 + cy);
  ctx.closePath(); ctx.fill();
  // apron straps + centre line
  ctx.strokeStyle = rgba(PAL.apronDark, .8); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(935 - cx, 830 + cy); ctx.lineTo(935 - cx, 1500 + cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(905 - cx, 810 + cy); ctx.lineTo(915 - cx, 860 + cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(965 - cx, 810 + cy); ctx.lineTo(955 - cx, 860 + cy); ctx.stroke();
  // shoes below the hem
  ctx.fillStyle = rgba(PAL.hair, .95);
  ctx.beginPath(); ctx.roundRect(888 - cx, 1548 + cy, 46, 18, 6); ctx.fill();
  ctx.beginPath(); ctx.roundRect(938 - cx, 1548 + cy, 46, 18, 6); ctx.fill();
  // head + hair (seen from behind)
  ctx.fillStyle = rgba(PAL.skin, .97);
  ctx.beginPath(); ctx.arc(935 - cx, 755 + cy, 40, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.hair, .97);
  ctx.beginPath(); ctx.arc(935 - cx, 747 + cy, 40, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.ellipse(935 - cx, 725 + cy, 40, 18, 0, Math.PI, 0); ctx.fill();
  // reaching arm: shoulder -> elbow (below the straight line) -> hand
  const sx = 884 - cx, sy = 860 + cy;
  const ex = (sx + hx) / 2 - 8, ey = (sy + hy) / 2 + 46;
  ctx.strokeStyle = rgba(PAL.apronDark, .97); ctx.lineCap = 'round'; ctx.lineWidth = 22;
  ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
  // hand + small hammer in it
  ctx.fillStyle = rgba(PAL.skin, .97);
  ctx.beginPath(); ctx.ellipse(hx, hy, 24, 17, -0.4, 0, 7); ctx.fill();
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(-0.5 + bob * 0.012);
  ctx.fillStyle = rgba(PAL.benchDark, .95); ctx.fillRect(-6, -52, 12, 52);
  ctx.fillStyle = rgba(PAL.toolSteel, .95);
  ctx.beginPath(); ctx.roundRect(-20, -64, 40, 16, 4); ctx.fill();
  ctx.restore();
  ctx.restore();
}
// ---------- golden motes drifting in the lamp light (foreground) ----------
function drawFg(t, cx, cy) {
  ctx.save();
  for (const m of MOTES) {
    const mx = m.x + Math.sin(t * 0.2 + m.ph) * 14 - cx * 1.4;
    const my = m.y + Math.sin(t * 0.15 + m.ph * 2) * 10 + cy * 1.4;
    const a = 0.3 + 0.3 * Math.sin(t * 1.1 + m.ph);
    ctx.globalAlpha = Math.max(0, a);
    ctx.fillStyle = '#f7d98a';
    ctx.beginPath(); ctx.arc(mx, my, m.r, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- mono label: NOISE FADES. WORK REMAINS., 40–46 s ----------
// Clear dark band at y 450, below the clock (ends y 390), left of the window.
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 40.0, 41.0)) * (1 - ss(seg(t, 45.0, 46.0))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba(PAL.halo, .9); ctx.shadowBlur = 8;
  ctx.fillText('NOISE FADES. WORK REMAINS.', 330 - cx, 450 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in PALE ink (dark room), max 4 ----------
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
  // note 1: two lines in the clear left band, leader down to the lamp
  const f1 = 1 - ss(seg(t, 13.5, 14.0));
  if (t >= 8.0 && f1 > 0) {
    ctx.globalAlpha = f1;
    leader(120, 640 + 18, 300 - cx, 1000 + cy, seg(t, 8.0, 8.6), 30);
    hand('the quiet ones are', 60, 620, seg(t, 8.3, 9.3), { size: 28 });
    hand('not doing nothing', 60, 660, seg(t, 8.6, 9.6), { size: 28 });
    ctx.globalAlpha = 1;
  }
  // note 2: right of the structure, leader to the structure's beam
  note(t, 21.5, 27.5, 620 - cx, 1010 + cy, 660, 700, 'one more board, one more nail', { align: 'left', bend: 30, size: 28 });
  // note 3: left band below the clock, leader up to the clock
  note(t, 28.5, 34.5, 190 - cx, 390 + cy, 60, 480, 'nobody applauds at midnight', { align: 'left', bend: 30, size: 28 });
  // note 4: left band, leader to the roof
  note(t, 43.0, 49.0, 540 - cx, 950 + cy, 60, 820, 'the work speaks for itself', { align: 'left', bend: 30, size: 28 });
}

// ---------- per-word subtitles: PALE ink on a dark halo ----------
// The subtitle zone sits over the dark wood floor (dark film — film 18).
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
  // dark halo behind the whole subtitle block
  const bandH = lines.length * lh + 36;
  ctx.fillStyle = 'rgba(10,12,20,0.72)';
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
  drawClock(t, cx, cy);
  drawFloor(t, cx, cy);
  drawBench(t, cx, cy);
  drawLamp(t, cx, cy);
  drawSparks(t, cx, cy);
  drawFigure(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
