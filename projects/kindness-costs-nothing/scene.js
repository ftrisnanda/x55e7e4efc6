// Kindness Costs Nothing — film 20 of 40 (NEW DIRECTION, 7 Dec 2026)
// TWO cups of tea on a wooden kitchen table, tracked the whole film. One cup
// is poured, then a second cup is poured and slid across the table toward an
// empty chair, with a small handwritten "for you" note — kindness is a second
// cup: it costs almost nothing, and it can change someone's whole day.
// Palette: warm kitchen — soft cream walls, warm wood table, gentle amber
// lamp light; the ONLY strong colours are the two cups of amber tea steaming
// on the table. No gold wash, no garden, no leaves.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: wall + window + clock + shelf +
// table + teapot + two cups + biscuits + honey + chair + note. LESSON from
// film 8: mid-layer parallax (0.55) shifts objects toward centre — objects
// beside the focus live on the MAIN layer (or much wider world-x). Camera
// nearly fixed. LIGHT FILM: subtitles and hand notes are DARK ink, but the
// subtitle zone sits over the dark wood table, so subtitles get a light
// paper halo behind them.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 4.031, 'Look at this table. Two cups of tea — and one of them is not for you.'],
  ['v02', 7.0, 5.912, 'A cup of tea costs almost nothing. But to the person who needed it, it can change the whole day.'],
  ['v03', 14.5, 6.72, 'A kind word is free. A smile is free. And you never know what battle the person next to you is fighting.'],
  ['v04', 21.5, 4.857, 'So pour the second cup. Slide it across the table. Sit down beside them.'],
  ['v05', 27.5, 3.794, 'You do not need money to be generous. You only need to notice.'],
  ['v06', 34.5, 3.359, 'Be the reason someone believes good people still exist.'],
  ['v07', 42.5, 3.925, 'Kindness always finds its way back — in ways money never does.'],
  ['v08', 49.0, 2.439, 'Kindness costs nothing. Give it anyway.'],
];
window.VO = VO;
// Cup 1 pour ~8 s. Cup 2 painted in ~16 s. Cup 2 pour ~22 s. Cup 2 slide ~30 s.
// Spoon clink ~36 s. "for you" note ~44 s. End card ~49 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 7.0, type: 'pencil' },
  { t: 8.0, type: 'pour' },
  { t: 10.0, type: 'brush', d: 2.0 },
  { t: 14.0, type: 'pencil' },
  { t: 20.0, type: 'brush', d: 2.0 },
  { t: 22.0, type: 'pour' },
  { t: 27.0, type: 'pencil' },
  { t: 30.0, type: 'clink' },
  { t: 34.0, type: 'pencil' },
  { t: 36.0, type: 'clink' },
  { t: 41.0, type: 'pencil' },
  { t: 44.0, type: 'rustle' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: warm kitchen, amber tea ----------
const PAL = {
  wallTop: '#f2e8d5', wallMid: '#ecdcbf', wallLow: '#e6d5b8',
  tableTop: '#8a5a34', tableMid: '#744a2b', tableLow: '#5f3d22',
  woodEdge: '#4a2f1a',
  tea: '#c97b2e', teaDeep: '#a8621f', teaHi: '#d98e3a',
  potCream: '#e8dcc8', potCopper: '#b0703a', potEdge: '#8a5a30',
  cupCream: '#f4ead6', cupBand: '#c97b2e',
  skyTop: '#8fa8c8', skyMid: '#e8b98a', skyLow: '#f2c48d',
  sun: '#f6d488',
  ink: '#2b2520',            // dark ink for subtitles/title on light film
  note: '#5a4632',           // warm brown for hand notes
  mono: '#6b5a44',           // warm grey-brown mono
  chairWood: '#6b4a2e',
  honey: '#d9a03a',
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

// ---------- world: stroke lists built once, painted in over time ----------
const MOTES = [];
const CLOUDS = [];
function build() {
  withSeed(20, () => {
    for (let i = 0; i < 10; i++) MOTES.push({ x: rnd(80, 1000), y: rnd(700, 1500), r: rnd(1.5, 3.5), ph: rnd(0, 6.28), sp: rnd(6, 14) });
    for (let i = 0; i < 2; i++) CLOUDS.push({ x: rnd(650, 950), y: rnd(200, 420), rx: rnd(50, 90), ry: rnd(14, 22) });
  });
  window.PL_COUNTS = { far: 9, mid: 0, main: 19, fg: 2, motes: 10, notes: 4, mono: 1, totalObjects: 45 };
}

// ---------- teapot position: slides to cup 2 to pour, 18–21 s ----------
// teapot x: 300 until 18 s, glides to 520 by 21 s, stays there.
const potX = t => 300 + 220 * ss(seg(t, 18, 21));
// teapot tilt while pouring: -0.14 rad during each pour window
const potTilt = t => {
  const p1 = ss(seg(t, 8, 8.8)) * (1 - ss(seg(t, 13.2, 14)));
  const p2 = ss(seg(t, 22, 22.8)) * (1 - ss(seg(t, 26.2, 27)));
  return -0.14 * Math.max(p1, p2);
};
// tea level in each cup: 0 = empty, 1 = full
const tea1 = t => ss(seg(t, 8, 14));
const tea2 = t => ss(seg(t, 22, 27));
// cup 2 painted in empty ~16 s, then slides toward the chair 30–36 s
const cup2In = t => ss(seg(t, 16, 18.5));
const cup2X = t => 640 + 160 * ss(seg(t, 30, 36));
const cup2Y = t => 1470 - 50 * ss(seg(t, 30, 36));
// evening light warming in the window, 34–44 s
const warmF = t => ss(seg(t, 34, 44));
// "for you" note card appearing, 44–46 s
const noteCardF = t => ss(seg(t, 44, 46));

// ---------- wall + table: cream wall, warm wood table ----------
function drawWall(t, cx, cy) {
  const wg = ctx.createLinearGradient(0, 0, 0, 1180);
  wg.addColorStop(0, rgba(PAL.wallTop, .97)); wg.addColorStop(.6, rgba(PAL.wallMid, .97)); wg.addColorStop(1, rgba(PAL.wallLow, .97));
  ctx.fillStyle = wg; ctx.fillRect(0, 0, W, 1180);
  const tg = ctx.createLinearGradient(0, 1180, 0, H);
  tg.addColorStop(0, rgba(PAL.tableTop, .97)); tg.addColorStop(.5, rgba(PAL.tableMid, .97)); tg.addColorStop(1, rgba(PAL.tableLow, .97));
  ctx.fillStyle = tg; ctx.fillRect(0, 1180, W, H - 1180);
  // the table's far edge: a darker line + a soft shadow under it
  ctx.fillStyle = 'rgba(74,47,26,0.55)'; ctx.fillRect(0, 1176, W, 5);
  // warm light patch from the window falling on the table
  const lg = ctx.createRadialGradient(760 - cx, 1400 + cy, 20, 760 - cx, 1400 + cy, 420);
  lg.addColorStop(0, `rgba(246,212,136,${(0.16 + 0.10 * warmF(t)).toFixed(3)})`); lg.addColorStop(1, 'rgba(246,212,136,0)');
  ctx.fillStyle = lg; ctx.fillRect(340, 1180, 840, 420);
}
// ---------- window, wall clock, shelf (far) ----------
function drawFar(t, cx, cy) {
  const wf = warmF(t);
  ctx.save();
  // --- window, upper right: evening sky, sun low, two clouds ---
  const WX0 = 600 - cx * .25, WY0 = 140 + cy * .25, WX1 = 1020 - cx * .25, WY1 = 600 + cy * .25;
  const sg = ctx.createLinearGradient(0, WY0, 0, WY1);
  sg.addColorStop(0, rgba(PAL.skyTop, .97));
  sg.addColorStop(.55, mixc(PAL.skyMid, '#e8a06a', wf * 0.5));
  sg.addColorStop(1, mixc(PAL.skyLow, '#f0b070', wf * 0.6));
  ctx.fillStyle = sg; ctx.fillRect(WX0, WY0, WX1 - WX0, WY1 - WY0);
  // sun, low in the window
  const sunG = ctx.createRadialGradient(920 - cx * .25, 500 + cy * .25, 6, 920 - cx * .25, 500 + cy * .25, 110);
  sunG.addColorStop(0, 'rgba(246,212,136,0.9)'); sunG.addColorStop(1, 'rgba(246,212,136,0)');
  ctx.fillStyle = sunG; ctx.fillRect(810, 390, 220, 220);
  ctx.fillStyle = rgba(PAL.sun, .95);
  ctx.beginPath(); ctx.arc(920 - cx * .25, 500 + cy * .25, 34, 0, 7); ctx.fill();
  // two soft clouds drifting slowly, clipped to the window
  ctx.save();
  ctx.beginPath(); ctx.rect(WX0, WY0, WX1 - WX0, WY1 - WY0); ctx.clip();
  ctx.fillStyle = 'rgba(244,236,220,0.85)';
  for (const c of CLOUDS) {
    const mx = 620 + ((c.x + t * 4) % 360);
    ctx.beginPath(); ctx.ellipse(mx, c.y + cy * .25, c.rx, c.ry, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(mx + c.rx * .5, c.y + c.ry * .5, c.rx * .6, c.ry * .7, 0, 0, 7); ctx.fill();
  }
  ctx.restore();
  // window frame: outer frame + centre vertical + one horizontal bar
  ctx.fillStyle = rgba('#5a4028', .97);
  ctx.fillRect(WX0 - 10, WY0 - 10, WX1 - WX0 + 20, 12);
  ctx.fillRect(WX0 - 10, WY1 - 2, WX1 - WX0 + 20, 12);
  ctx.fillRect(WX0 - 10, WY0 - 10, 12, WY1 - WY0 + 20);
  ctx.fillRect(WX1 - 2, WY0 - 10, 12, WY1 - WY0 + 20);
  ctx.fillRect(806 - cx * .25, WY0, 12, WY1 - WY0);
  ctx.fillRect(WX0, 368 + cy * .25, WX1 - WX0, 12);
  // windowsill
  ctx.fillStyle = rgba('#6b4a2e', .97);
  ctx.fillRect(WX0 - 16, WY1 + 10, WX1 - WX0 + 32, 14);
  // --- wall clock, upper left: cream face, hands at ~5:40 ---
  const CX = 180 - cx * .25, CY = 265 + cy * .25;
  ctx.fillStyle = rgba('#f4ead6', .97);
  ctx.beginPath(); ctx.arc(CX, CY, 85, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba('#5a4028', .95); ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(CX, CY, 85, 0, 7); ctx.stroke();
  ctx.fillStyle = rgba(PAL.ink, .9);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    ctx.beginPath(); ctx.arc(CX + Math.cos(a) * 70, CY + Math.sin(a) * 70, i % 3 === 0 ? 4 : 2.5, 0, 7); ctx.fill();
  }
  // hour hand toward 5, minute hand toward 8 (5:40, evening tea time)
  ctx.strokeStyle = rgba(PAL.ink, .95); ctx.lineCap = 'round';
  ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(CX, CY);
  ctx.lineTo(CX + Math.cos(2.6) * 42, CY + Math.sin(2.6) * 42); ctx.stroke();
  ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(CX, CY);
  ctx.lineTo(CX + Math.cos(0.9) * 60, CY + Math.sin(0.9) * 60); ctx.stroke();
  ctx.fillStyle = rgba(PAL.ink, .95); ctx.beginPath(); ctx.arc(CX, CY, 6, 0, 7); ctx.fill();
  // --- shelf with honey jar + small ceramic jug ---
  ctx.fillStyle = rgba('#6b4a2e', .97);
  ctx.fillRect(80 - cx * .25, 640 + cy * .25, 340, 16);
  // honey jar on the shelf
  ctx.fillStyle = rgba(PAL.honey, .95);
  ctx.beginPath(); ctx.ellipse(150 - cx * .25, 596 + cy * .25, 34, 44, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba('#8a5a30', .95);
  ctx.fillRect(128 - cx * .25, 546 + cy * .25, 44, 12);
  ctx.fillStyle = 'rgba(244,236,220,0.5)';
  ctx.beginPath(); ctx.ellipse(138 - cx * .25, 590 + cy * .25, 8, 22, 0, 0, 7); ctx.fill();
  // small ceramic jug
  ctx.fillStyle = rgba('#7d8a96', .95);
  ctx.beginPath(); ctx.ellipse(300 - cx * .25, 606 + cy * .25, 26, 36, 0, 0, 7); ctx.fill();
  ctx.fillRect(288 - cx * .25, 566 + cy * .25, 24, 10);
  ctx.restore();
}
// ---------- the empty chair: back rising above the table's far edge ----------
function drawChair(t, cx, cy) {
  const p = ss(seg(t, 0.6, 2.6)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const X0 = 780 - cx, X1 = 1010 - cx, Y0 = 1000 + cy, Y1 = 1180 + cy;
  ctx.fillStyle = rgba(PAL.chairWood, .97);
  // top rail + two slats + side posts
  ctx.fillRect(X0, Y0, X1 - X0, 26);
  ctx.fillRect(X0 + 30, Y0 + 26, 18, Y1 - Y0 - 26);
  ctx.fillRect(X0 + 106, Y0 + 26, 18, Y1 - Y0 - 26);
  ctx.fillRect(X0 + 182, Y0 + 26, 18, Y1 - Y0 - 26);
  ctx.fillRect(X0, Y0, 16, Y1 - Y0);
  ctx.fillRect(X1 - 16, Y0, 16, Y1 - Y0);
  // a soft highlight on the top rail
  ctx.fillStyle = 'rgba(244,236,220,0.25)';
  ctx.fillRect(X0, Y0, X1 - X0, 5);
  ctx.restore();
}
// ---------- teapot: cream body, copper trim, tilts to pour ----------
// Base centre (potX(t), 1500); body ellipse rx 95 ry 80; spout points right.
function drawTeapot(t, cx, cy) {
  const p = ss(seg(t, 0.8, 2.8)); if (p <= 0) return;
  const PX = potX(t) - cx, PY = 1400 + cy, tilt = potTilt(t);
  ctx.save(); ctx.globalAlpha = p;
  ctx.translate(PX, PY + 60); ctx.rotate(tilt); ctx.translate(-PX, -(PY + 60));
  // handle (left)
  ctx.strokeStyle = rgba(PAL.potCopper, .95); ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(PX - 88, PY - 20);
  ctx.quadraticCurveTo(PX - 140, PY, PX - 88, PY + 40); ctx.stroke();
  // body
  ctx.fillStyle = rgba(PAL.potCream, .97);
  ctx.beginPath(); ctx.ellipse(PX, PY, 95, 80, 0, 0, 7); ctx.fill();
  // copper band around the belly
  ctx.strokeStyle = rgba(PAL.potCopper, .8); ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(PX, PY + 18, 92, 62, 0, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // lid + knob
  ctx.fillStyle = rgba(PAL.potCream, .97);
  ctx.beginPath(); ctx.ellipse(PX, PY - 76, 52, 16, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.potCopper, .95);
  ctx.beginPath(); ctx.arc(PX, PY - 92, 10, 0, 7); ctx.fill();
  // spout (right, rising toward the cup) — narrow and tapered, not a leaf
  ctx.fillStyle = rgba(PAL.potCream, .97);
  ctx.beginPath();
  ctx.moveTo(PX + 80, PY - 18); ctx.quadraticCurveTo(PX + 118, PY - 40, PX + 128, PY - 72);
  ctx.quadraticCurveTo(PX + 112, PY - 78, PX + 102, PY - 52);
  ctx.quadraticCurveTo(PX + 88, PY - 28, PX + 76, PY + 2);
  ctx.closePath(); ctx.fill();
  // spout opening
  ctx.fillStyle = rgba(PAL.potCopper, .8);
  ctx.beginPath(); ctx.ellipse(PX + 122, PY - 72, 8, 5, -0.6, 0, 7); ctx.fill();
  ctx.restore();
  // pour stream from the spout tip while pouring (cup 1: 8–14 s, cup 2: 22–27 s)
  const pouring = (t >= 8 && t <= 14) || (t >= 22 && t <= 27);
  if (pouring) {
    const tipX = (potX(t) + 126) - cx, tipY = PY - 74;
    const targetX = t < 18 ? 420 - cx : cup2X(t) - cx;
    const targetY = 1420 + cy;
    const wob = Math.sin(t * 9) * 3;
    ctx.save();
    ctx.strokeStyle = 'rgba(201,123,46,0.85)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(tipX, tipY);
    ctx.quadraticCurveTo(tipX + 8 + wob, (tipY + targetY) / 2, targetX + wob, targetY);
    ctx.stroke();
    // falling droplets along the stream
    ctx.fillStyle = 'rgba(201,123,46,0.8)';
    for (let i = 0; i < 3; i++) {
      const f = ((t * 2.2 + i / 3) % 1);
      ctx.beginPath(); ctx.arc(tipX + (targetX - tipX) * f, tipY + (targetY - tipY) * f, 3.5, 0, 7); ctx.fill();
    }
    ctx.restore();
  }
}
// ---------- one teacup: cream cup + amber tea + saucer ----------
// (x, y) = cup centre; teaF = 0..1 tea level; alpha = paint-in progress.
function drawCup(t, cx, cy, x, y, teaF, alpha, label) {
  ctx.save(); ctx.globalAlpha = alpha;
  // saucer
  ctx.fillStyle = rgba(PAL.cupCream, .97);
  ctx.beginPath(); ctx.ellipse(x - cx, y + 52 + cy, 78, 16, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(138,90,48,0.35)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(x - cx, y + 52 + cy, 78, 16, 0, 0, 7); ctx.stroke();
  // cup body: rounded trapezoid
  ctx.fillStyle = rgba(PAL.cupCream, .97);
  ctx.beginPath();
  ctx.moveTo(x - 62 - cx, y - 34 + cy);
  ctx.lineTo(x + 62 - cx, y - 34 + cy);
  ctx.lineTo(x + 48 - cx, y + 44 + cy);
  ctx.lineTo(x - 48 - cx, y + 44 + cy);
  ctx.closePath(); ctx.fill();
  // amber band around the cup
  ctx.fillStyle = rgba(PAL.cupBand, .85);
  ctx.fillRect(x - 60 - cx, y - 8 + cy, 120, 12);
  // handle (right)
  ctx.strokeStyle = rgba(PAL.cupCream, .97); ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x + 60 - cx, y - 12 + cy);
  ctx.quadraticCurveTo(x + 92 - cx, y + 6 + cy, x + 58 - cx, y + 26 + cy); ctx.stroke();
  // tea surface, rising as it is poured
  if (teaF > 0.02) {
    const ty = y - 34 + cy + (1 - teaF) * 44;
    ctx.fillStyle = rgba(PAL.tea, .97);
    ctx.beginPath(); ctx.ellipse(x - cx, ty, 56 * (0.4 + 0.6 * teaF), 9, 0, 0, 7); ctx.fill();
    ctx.fillStyle = rgba(PAL.teaHi, .8);
    ctx.beginPath(); ctx.ellipse(x - cx - 12, ty, 22, 4, 0, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- steam wisps above a cup ----------
function drawSteam(t, cx, cy, x, y, alpha) {
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.strokeStyle = 'rgba(244,236,220,0.75)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let k = 0; k < 2; k++) {
    const bx = x + (k - 0.5) * 34 - cx;
    ctx.beginPath();
    for (let i = 0; i <= 12; i++) {
      const f = i / 12;
      const sx = bx + Math.sin(f * 5 + t * 1.4 + k * 2.1) * 12 * f;
      const sy = y - 40 - f * 90 + cy;
      i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy);
    }
    ctx.stroke();
  }
  ctx.restore();
}
// ---------- biscuit plate + honey jar + spoon + sugar bowl + napkin ----------
function drawTableware(t, cx, cy) {
  const p = ss(seg(t, 1.0, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  // biscuit plate, centre-bottom between the cups
  ctx.fillStyle = rgba(PAL.cupCream, .97);
  ctx.beginPath(); ctx.ellipse(560 - cx, 1620 + cy, 92, 20, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba('#c8a06a', .97);
  const biscuits = [[520, 1604, -0.15], [560, 1598, 0.1], [600, 1604, 0.3]];
  for (const [bx, by, rot] of biscuits) {
    ctx.save(); ctx.translate(bx - cx, by + cy); ctx.rotate(rot);
    ctx.beginPath(); ctx.ellipse(0, 0, 26, 14, 0, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(138,90,48,0.5)';
    ctx.beginPath(); ctx.arc(-8, -2, 2, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(6, 3, 2, 0, 7); ctx.fill();
    ctx.fillStyle = rgba('#c8a06a', .97);
    ctx.restore();
  }
  // honey jar on the table, right
  ctx.fillStyle = rgba(PAL.honey, .95);
  ctx.beginPath(); ctx.ellipse(930 - cx, 1560 + cy, 30, 38, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba('#8a5a30', .95);
  ctx.fillRect(912 - cx, 1516 + cy, 36, 10);
  ctx.fillStyle = 'rgba(244,236,220,0.5)';
  ctx.beginPath(); ctx.ellipse(920 - cx, 1554 + cy, 7, 18, 0, 0, 7); ctx.fill();
  // spoon, lying by the biscuits
  ctx.strokeStyle = rgba('#b8bcc0', .95); ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(690 - cx, 1640 + cy); ctx.lineTo(730 - cx, 1590 + cy); ctx.stroke();
  ctx.fillStyle = rgba('#b8bcc0', .95);
  ctx.beginPath(); ctx.ellipse(732 - cx, 1586 + cy, 9, 13, 0.5, 0, 7); ctx.fill();
  // sugar bowl, left of the teapot
  ctx.fillStyle = rgba(PAL.cupCream, .97);
  ctx.beginPath(); ctx.ellipse(150 - cx, 1560 + cy, 42, 30, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba('#f4ead6', .9);
  ctx.beginPath(); ctx.ellipse(150 - cx, 1536 + cy, 34, 10, 0, 0, 7); ctx.fill();
  // folded napkin, far left
  ctx.fillStyle = rgba('#e8e0d0', .95);
  ctx.beginPath();
  ctx.moveTo(90 - cx, 1640 + cy); ctx.lineTo(190 - cx, 1640 + cy);
  ctx.lineTo(180 - cx, 1690 + cy); ctx.lineTo(100 - cx, 1690 + cy);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}
// ---------- "for you" note card beside cup 2 ----------
function drawNoteCard(t, cx, cy) {
  const p = noteCardF(t); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  ctx.translate(880 - cx, 1330 + cy); ctx.rotate(-0.08);
  ctx.fillStyle = rgba('#f4ead6', .97);
  ctx.beginPath(); ctx.rect(-52, -34, 104, 68); ctx.fill();
  ctx.strokeStyle = 'rgba(138,90,48,0.4)'; ctx.lineWidth = 2;
  ctx.strokeRect(-52, -34, 104, 68);
  ctx.font = '500 34px Caveat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = rgba(PAL.note, .95);
  ctx.fillText('for you', 0, 2);
  ctx.restore();
}
// ---------- dust motes drifting in the window light ----------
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
  // steam over both cups (foreground layer)
  drawSteam(t, cx, cy, 420, 1436, ss(seg(t, 1.2, 3.0)));
  drawSteam(t, cx, cy, cup2X(t), 1420, cup2In(t));
}
// ---------- mono label: IT COSTS NOTHING, 31–40.5 s ----------
// It sits in the clear wall band at y 780, centred — the shelf is at y 640,
// the chair top at y 1000, the title band (y 250–550) is untouched.
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 31.0, 32.0)) * (1 - ss(seg(t, 39.5, 40.5))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.fillText('IT COSTS NOTHING', 540 - cx, 780 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in warm brown, max 4 ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba('#f4ead6', .9); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || PAL.note, (o.a ?? .95)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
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
  // notes live in the quiet wall band, one at a time, never overlapping
  note(t, 7.0, 14.0, 420 - cx, 1400 + cy, 60, 1020, 'a cup of tea costs almost nothing', { align: 'left', bend: 60, lead: 270 });
  note(t, 14.0, 21.0, 640 - cx, 1420 + cy, 60, 900, 'a kind word is free', { align: 'left', bend: 60 });
  note(t, 27.0, 34.0, 850 - cx, 1030 + cy, 60, 880, 'you only need to notice', { align: 'left', bend: 80 });
  note(t, 41.0, 47.0, 880 - cx, 1330 + cy, 1020, 700, 'kindness always finds its way back', { align: 'right', bend: 40 });
}

// ---------- per-word subtitles: DARK ink on a light paper halo ----------
// The subtitle zone sits over the dark wood table, so a translucent cream
// band sits behind the text (light film, dark ink — halo, not a dark film).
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
  // light paper halo behind the whole subtitle block
  const bandH = lines.length * lh + 36;
  ctx.fillStyle = 'rgba(244,234,214,0.88)';
  roundRect(60, y0 - 52, 960, bandH, 18); ctx.fill();
  ctx.shadowColor = rgba('#f4ead6', .9); ctx.shadowBlur = 10;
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
  drawWall(t, cx, cy);
  drawFar(t, cx, cy);
  drawChair(t, cx, cy);
  drawTeapot(t, cx, cy);
  drawCup(t, cx, cy, 420, 1470, tea1(t), ss(seg(t, 0.8, 2.8)));
  drawCup(t, cx, cy, cup2X(t), cup2Y(t), tea2(t), cup2In(t));
  drawTableware(t, cx, cy);
  drawNoteCard(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
