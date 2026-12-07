// Success Is a Habit — film 29 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE wall calendar with a chain of red X marks, tracked the whole film.
// Two X marks at the start, fourteen by the end, as the sun climbs a little
// higher in the window each morning. The chain is the idea in one image:
// success is not one big day, it is the same small morning done again and
// again, and the longer the chain gets, the harder it is to break.
// Palette: sunrise morning — soft peach and pale blue dawn, warm cream wall;
// the ONLY strong colours are the warm amber sunrise and the red X marks.
// No gold wash, no garden.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: cream wall + window + sunrise +
// calendar + red X chain + alarm clock + pencil + glass + shoes.
// LESSON from film 8: mid-layer parallax (0.55) shifts objects toward centre
// — objects beside the focus live on the MAIN layer (or much wider world-x).
// Camera nearly fixed. LIGHT FILM: the wall is warm cream and the floor is
// warm wood, so subtitles, hand notes and end-card text are DARK ink over a
// light halo (film 20/23's approach) — the inverse of film 27's dark film.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 5.163, 'Success is not one big day. It is the same small morning, done again and again.'],
  ['v02', 8.5, 5.148, "You don't rise to your goals. You fall to your habits — so make the habit small enough to keep."],
  ['v03', 17.0, 5.056, 'Look at this calendar. Every red X is a morning you showed up, one day at a time.'],
  ['v04', 24.0, 6.13, 'The chain grows slowly. One X, then another — and the longer it gets, the harder it is to break.'],
  ['v05', 31.5, 3.598, "You don't need a perfect morning. You need a morning you can repeat."],
  ['v06', 37.0, 5.522, 'Alarm. Water. Shoes. Out the door. The same small steps, every single day.'],
  ['v07', 43.5, 5.093, 'One day the chain is long enough to hold your whole life — and you will see it was never luck.'],
  ['v08', 49.5, 1.214, 'Success is a habit.'],
];
window.VO = VO;
// Calendar reveal ~1 s. Alarm rings 0–8 s. X marks: 1–2 painted in with the
// reveal, 3–14 appear one per day 8.0–39.9 s. Sun climbs 0–50 s. End card ~49.5 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 0.5, type: 'bell' },
  { t: 8.5, type: 'pencil' },
  { t: 8.0, type: 'tick' },
  { t: 17.0, type: 'pencil' },
  { t: 24.0, type: 'pencil' },
  { t: 30.0, type: 'clink' },
  { t: 36.0, type: 'step' },
  { t: 37.0, type: 'pencil' },
  { t: 47.0, type: 'bird' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: sunrise morning — cream wall, amber sun, red X chain ----------
const PAL = {
  wallTop: '#f7ead3', wallLow: '#efe0c0',
  skyTop: '#f6c89a', skyLow: '#cfe0ea',
  sun: '#f2a65a', sunCore: '#f7dc9a',
  cloud: '#fbf6ea', cloudShade: '#e8dcc2',
  floorTop: '#b07a42', floorLow: '#8a5a2e',
  frame: '#7a5230', frameDark: '#5a3a20', frameLite: '#96703f',
  paper: '#fdf8ec', paperShade: '#f2e8d0',
  xRed: '#c33a2a', xDark: '#96281c',
  clockFace: '#fdf8ec', clockRim: '#5a3a20',
  pencilY: '#e8b84a', pencilDark: '#b8860b',
  shoe: '#5a6a7a', shoeDark: '#3e4a58', shoeLite: '#8a9ab0',
  water: '#7a9ab0',
  plant: '#6a9a4a', plantDark: '#4a7a34', pot: '#a8623a',
  ink: '#2b2520',            // DARK ink for subtitles/title on light ground
  note: '#3d3129',           // dark warm for hand notes
  mono: '#6b5a44',           // dark warm mono
  wood: '#8a6a44',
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

// ---------- world: the calendar, built once ----------
// Warm cream wall full frame. Window top-right (780–1020, 90–420) with a
// climbing sun. Calendar centre (200–880, 700–1300): header "DECEMBER" +
// 7x5 day grid, red X marks chaining across days 1–14. Alarm clock on the
// left wall (170, 850). Pencil leaning at the calendar's bottom-right.
// Glass of water on a small side table, bottom-left. Running shoes,
// bottom-right. Warm wood floor from y 1560.
const MOTES = [];
const XDAYS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
// X 1–2 painted in with the reveal; X 3–14 appear one per day from 8.0 s.
const XTIME = { 1: 1.2, 2: 1.6, 3: 8.0, 4: 10.9, 5: 13.8, 6: 16.7, 7: 19.6, 8: 22.5, 9: 25.4, 10: 28.3, 11: 31.2, 12: 34.1, 13: 37.0, 14: 39.9 };
function dayCell(d) {
  const col = (d - 1) % 7, row = Math.floor((d - 1) / 7);
  return { x: 220 + col * 91.4 + 45.7, y: 790 + row * 98 + 49 };
}
function build() {
  withSeed(29, () => {
    for (let i = 0; i < 8; i++) MOTES.push({ x: rnd(660, 1000), y: rnd(450, 900), r: rnd(1.5, 3.5), ph: rnd(0, 6.28), sp: rnd(6, 14) });
  });
  window.PL_COUNTS = { far: 9, mid: 0, main: 27, fg: 1, motes: 8, notes: 4, mono: 1, totalObjects: 50 };
}

// ---------- wall, floor, window, sun, plant ----------
// ---------- wall, floor, window, sun, plant ----------
function drawWall(t, cx, cy) {
  // warm cream wall, full frame
  const wg = ctx.createLinearGradient(0, 0, 0, 1560);
  wg.addColorStop(0, rgba(PAL.wallTop, .97));
  wg.addColorStop(1, rgba(PAL.wallLow, .97));
  ctx.fillStyle = wg; ctx.fillRect(0, 0, W, 1560);
  // soft warm wash near the window light
  const wash = ctx.createRadialGradient(900 - cx * .25, 250 + cy * .25, 10, 900 - cx * .25, 250 + cy * .25, 340);
  wash.addColorStop(0, 'rgba(242,166,90,0.16)');
  wash.addColorStop(1, 'rgba(242,166,90,0)');
  ctx.fillStyle = wash; ctx.fillRect(540 - cx * .25, -100, 700, 700);
  // warm wood floor from y 1560
  const fg = ctx.createLinearGradient(0, 1560, 0, H);
  fg.addColorStop(0, rgba(PAL.floorTop, .97));
  fg.addColorStop(1, rgba(PAL.floorLow, .97));
  ctx.fillStyle = fg; ctx.fillRect(0, 1560, W, H - 1560);
  // baseboard line
  ctx.fillStyle = 'rgba(122,82,48,0.55)';
  ctx.fillRect(0, 1556, W, 8);
  // floor plank seams
  ctx.strokeStyle = 'rgba(90,58,32,0.35)'; ctx.lineWidth = 3;
  for (const py of [1680, 1800]) {
    ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(W, py); ctx.stroke();
  }
  drawWindow(t, cx, cy);
}
function drawWindow(t, cx, cy) {
  const WX = 780 - cx * .25, WY = 90 + cy * .25, WW = 240, WH = 330;
  // sky inside the window: dawn peach -> pale blue, brightening as the sun climbs
  const bright = 1 + 0.3 * ss(seg(t, 43, 49));
  ctx.save();
  ctx.beginPath(); ctx.rect(WX + 10, WY + 10, WW - 20, WH - 20); ctx.clip();
  const sg = ctx.createLinearGradient(0, WY, 0, WY + WH);
  sg.addColorStop(0, rgba(PAL.skyTop, .97));
  sg.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(WX, WY, WW, WH);
  // the sun climbs from y ~380 to y ~180 over 0–50 s
  const SY = lerp(380, 180, eio(seg(t, 0, 50))) + cy * .25;
  const SX = 900 - cx * .25;
  const glow = ctx.createRadialGradient(SX, SY, 8, SX, SY, 120 * bright);
  glow.addColorStop(0, `rgba(242,166,90,${(0.6 * bright).toFixed(3)})`);
  glow.addColorStop(1, 'rgba(242,166,90,0)');
  ctx.fillStyle = glow; ctx.fillRect(SX - 130, SY - 130, 260, 260);
  ctx.fillStyle = rgba(PAL.sunCore, .95);
  ctx.beginPath(); ctx.arc(SX, SY, 34, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.sun, .9);
  ctx.beginPath(); ctx.arc(SX, SY, 28, 0, 7); ctx.fill();
  // one small cloud drifting across the window sky
  const cxx = 790 + ((t * 4) % 200) - cx * .25;
  drawCloud(cxx, 150 + cy * .25, 0.45, PAL.cloud, PAL.cloudShade);
  ctx.restore();
  // window frame: outer + mullions
  ctx.fillStyle = rgba(PAL.frame, .97);
  ctx.fillRect(WX, WY, WW, 12); ctx.fillRect(WX, WY + WH - 12, WW, 12);
  ctx.fillRect(WX, WY, 12, WH); ctx.fillRect(WX + WW - 12, WY, 12, WH);
  ctx.fillRect(WX + WW / 2 - 6, WY, 12, WH);
  ctx.fillRect(WX, WY + WH / 2 - 6, WW, 12);
  // sill
  ctx.fillStyle = rgba(PAL.frameDark, .95);
  ctx.fillRect(WX - 12, WY + WH, WW + 24, 16);
  // one small plant on the sill (a prop, not filler)
  const PX = 880 - cx, PY = WY + WH + 16 + cy;
  ctx.fillStyle = rgba(PAL.pot, .97);
  ctx.beginPath();
  ctx.moveTo(PX - 22, PY); ctx.lineTo(PX + 22, PY);
  ctx.lineTo(PX + 16, PY + 34); ctx.lineTo(PX - 16, PY + 34);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAL.plant, .95); ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath(); ctx.moveTo(PX, PY - 2);
    ctx.quadraticCurveTo(PX + i * 14, PY - 30, PX + i * 22, PY - 52); ctx.stroke();
  }
  ctx.fillStyle = rgba(PAL.plantDark, .9);
  ctx.beginPath(); ctx.ellipse(PX - 22, PY - 52, 10, 5, -0.5, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(PX + 22, PY - 52, 10, 5, 0.5, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(PX, PY - 58, 10, 5, 0, 0, 7); ctx.fill();
}
function drawCloud(x, y, s, col, shade) {
  ctx.fillStyle = rgba(col, .95);
  ctx.beginPath(); ctx.ellipse(x, y, 90 * s, 30 * s, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x - 55 * s, y + 8 * s, 55 * s, 22 * s, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 60 * s, y + 10 * s, 60 * s, 24 * s, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(shade, .8);
  ctx.beginPath(); ctx.ellipse(x, y + 18 * s, 85 * s, 16 * s, 0, 0, 7); ctx.fill();
}

// ---------- the calendar: frame, header, grid, red X chain ----------
// ---------- the calendar: frame, header, grid, red X chain ----------
function drawCalendar(t, cx, cy) {
  const p = ss(seg(t, 0.8, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  // paper
  ctx.fillStyle = rgba(PAL.paper, .97);
  ctx.fillRect(200 - cx, 700 + cy, 680, 600);
  // soft paper shade at the bottom
  const pg = ctx.createLinearGradient(0, 700, 0, 1300);
  pg.addColorStop(0, 'rgba(253,248,236,0)');
  pg.addColorStop(1, 'rgba(242,232,208,0.5)');
  ctx.fillStyle = pg; ctx.fillRect(200 - cx, 700 + cy, 680, 600);
  // wooden frame
  ctx.fillStyle = rgba(PAL.frame, .97);
  ctx.fillRect(200 - cx, 700 + cy, 680, 14);
  ctx.fillRect(200 - cx, 1286 + cy, 680, 14);
  ctx.fillRect(200 - cx, 700 + cy, 14, 600);
  ctx.fillRect(866 - cx, 700 + cy, 14, 600);
  // header bar + month name
  ctx.fillStyle = rgba(PAL.frameDark, .95);
  ctx.fillRect(214 - cx, 714 + cy, 652, 52);
  ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 30px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.paper, .95);
  ctx.fillText('D E C E M B E R', 540 - cx, 741 + cy);
  ctx.restore();
  // day grid: 7 cols x 5 rows, day numbers in the corner of each cell
  ctx.strokeStyle = 'rgba(122,82,48,0.35)'; ctx.lineWidth = 2;
  for (let c = 0; c <= 7; c++) {
    ctx.beginPath(); ctx.moveTo(220 + c * 91.4 - cx, 780 + cy); ctx.lineTo(220 + c * 91.4 - cx, 1280 + cy); ctx.stroke();
  }
  for (let r = 0; r <= 5; r++) {
    ctx.beginPath(); ctx.moveTo(220 - cx, 780 + r * 98 + cy); ctx.lineTo(860 - cx, 780 + r * 98 + cy); ctx.stroke();
  }
  ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  ctx.font = '400 16px "IBM Plex Mono"'; ctx.fillStyle = 'rgba(107,90,68,0.8)';
  for (let d = 1; d <= 31; d++) {
    const cell = dayCell(d);
    ctx.fillText(String(d), cell.x - 42 - cx, cell.y - 44 + cy);
  }
  ctx.restore();
  // the red X chain: days 1–14, each drawn in over 0.5 s at its XTIME
  for (const d of XDAYS) {
    const cell = dayCell(d);
    const xp = ss(seg(t, XTIME[d], XTIME[d] + 0.5));
    if (xp <= 0) continue;
    const X = cell.x - cx, Y = cell.y + cy, s = 26;
    ctx.strokeStyle = rgba(PAL.xRed, .95); ctx.lineWidth = 6; ctx.lineCap = 'round';
    const p1 = Math.min(xp * 2, 1), p2 = Math.max(0, xp * 2 - 1);
    ctx.beginPath();
    ctx.moveTo(X - s, Y - s);
    ctx.lineTo(X - s + 2 * s * p1, Y - s + 2 * s * p1);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(X + s, Y - s);
    ctx.lineTo(X + s - 2 * s * p2, Y - s + 2 * s * p2);
    ctx.stroke();
  }
  // today (day 15) circled in pencil, appearing with the last X
  const today = ss(seg(t, 39.9, 40.9));
  if (today > 0) {
    const cell = dayCell(15);
    ctx.save(); ctx.globalAlpha = today;
    ctx.strokeStyle = 'rgba(43,37,32,0.7)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cell.x - cx, cell.y + cy, 34, 30, 0, 0, 7); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

// ---------- the pencil, leaning at the calendar's bottom-right corner ----------
// ---------- the pencil, leaning at the calendar's bottom-right corner ----------
function drawPencil(t, cx, cy) {
  const p = ss(seg(t, 1.4, 3.2)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const PX = 892 - cx, PY = 1300 + cy;
  ctx.save(); ctx.translate(PX, PY); ctx.rotate(0.5);
  // yellow body
  ctx.fillStyle = rgba(PAL.pencilY, .97);
  ctx.fillRect(-7, -78, 14, 78);
  ctx.fillStyle = rgba(PAL.pencilDark, .8);
  ctx.fillRect(-7, -78, 14, 6);
  // wood tip + graphite point
  ctx.fillStyle = rgba('#e8c89a', .95);
  ctx.beginPath(); ctx.moveTo(-7, 0); ctx.lineTo(7, 0); ctx.lineTo(0, 16); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.ink, .95);
  ctx.beginPath(); ctx.moveTo(-3, 8); ctx.lineTo(3, 8); ctx.lineTo(0, 16); ctx.closePath(); ctx.fill();
  // eraser end
  ctx.fillStyle = rgba('#c33a2a', .9);
  ctx.fillRect(-7, -88, 14, 10);
  ctx.restore();
  ctx.restore();
}

// ---------- the alarm clock on the left wall, hands at 6:00, ringing 0–8 s ----------
// ---------- the alarm clock on the left wall, hands at 6:00, ringing 0–8 s ----------
function drawClock(t, cx, cy) {
  const p = ss(seg(t, 1.0, 3.0)); if (p <= 0) return;
  const ring = t < 8 ? Math.sin(t * 22) * 0.05 * (1 - ss(seg(t, 6, 8))) : 0;
  ctx.save(); ctx.globalAlpha = p;
  const CX = 170 - cx, CY = 850 + cy;
  ctx.translate(CX, CY); ctx.rotate(ring);
  // bells
  ctx.fillStyle = rgba(PAL.clockRim, .95);
  ctx.beginPath(); ctx.arc(-38, -62, 20, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.arc(38, -62, 20, Math.PI, 0); ctx.fill();
  // hammer between the bells
  ctx.strokeStyle = rgba(PAL.clockRim, .95); ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -66); ctx.lineTo(0, -80); ctx.stroke();
  // face
  ctx.fillStyle = rgba(PAL.clockFace, .97);
  ctx.beginPath(); ctx.arc(0, 0, 56, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.clockRim, .95); ctx.lineWidth = 8;
  ctx.beginPath(); ctx.arc(0, 0, 56, 0, 7); ctx.stroke();
  // tick marks
  ctx.strokeStyle = rgba(PAL.ink, .8); ctx.lineWidth = 3;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 44, Math.sin(a) * 44);
    ctx.lineTo(Math.cos(a) * 50, Math.sin(a) * 50);
    ctx.stroke();
  }
  // hands at 6:00 — minute hand up, hour hand down
  ctx.strokeStyle = rgba(PAL.ink, .95); ctx.lineCap = 'round';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -42); ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 32); ctx.stroke();
  ctx.fillStyle = rgba(PAL.ink, .95);
  ctx.beginPath(); ctx.arc(0, 0, 5, 0, 7); ctx.fill();
  // legs
  ctx.strokeStyle = rgba(PAL.clockRim, .95); ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(-30, 50); ctx.lineTo(-40, 72); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(30, 50); ctx.lineTo(40, 72); ctx.stroke();
  ctx.restore();
}

// ---------- the glass of water on a small side table, bottom-left ----------
// ---------- the glass of water on a small side table, bottom-left ----------
function drawTable(t, cx, cy) {
  const p = ss(seg(t, 1.6, 3.4)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  // table top + legs
  ctx.fillStyle = rgba(PAL.wood, .97);
  ctx.fillRect(90 - cx, 1500 + cy, 190, 14);
  ctx.fillRect(100 - cx, 1514 + cy, 12, 46);
  ctx.fillRect(258 - cx, 1514 + cy, 12, 46);
  // glass, filled with water
  const GX = 185 - cx, GY = 1420 + cy;
  ctx.fillStyle = 'rgba(253,248,236,0.85)';
  roundRect(GX - 26, GY, 52, 78, 6); ctx.fill();
  ctx.fillStyle = rgba(PAL.water, .85);
  roundRect(GX - 22, GY + 16, 44, 58, 5); ctx.fill();
  ctx.strokeStyle = 'rgba(43,37,32,0.4)'; ctx.lineWidth = 2;
  roundRect(GX - 26, GY, 52, 78, 6); ctx.stroke();
  // highlight
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.fillRect(GX - 18, GY + 8, 5, 60);
  ctx.restore();
}

// ---------- running shoes by the door, bottom-right ----------
// ---------- running shoes by the door, bottom-right ----------
function drawShoes(t, cx, cy) {
  const p = ss(seg(t, 2.0, 3.8)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  for (const [sx, sy, rot] of [[850, 1560, -0.08], [950, 1580, 0.1]]) {
    const X = sx - cx, Y = sy + cy;
    ctx.save(); ctx.translate(X, Y); ctx.rotate(rot);
    // sole
    ctx.fillStyle = rgba(PAL.shoeLite, .95);
    ctx.beginPath(); ctx.ellipse(0, 18, 58, 12, 0, 0, 7); ctx.fill();
    // upper
    ctx.fillStyle = rgba(PAL.shoe, .97);
    ctx.beginPath();
    ctx.moveTo(-56, 16); ctx.quadraticCurveTo(-58, -18, -20, -24);
    ctx.lineTo(30, -20); ctx.quadraticCurveTo(56, -8, 56, 16);
    ctx.closePath(); ctx.fill();
    // laces
    ctx.strokeStyle = rgba(PAL.shoeLite, .9); ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(-14 + i * 14, -20); ctx.lineTo(-6 + i * 14, -8); ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

// ---------- dust motes drifting in the window light (foreground) ----------
// ---------- dust motes drifting in the window light (foreground) ----------
function drawFg(t, cx, cy) {
  ctx.save();
  for (const m of MOTES) {
    const mx = m.x + Math.sin(t * 0.2 + m.ph) * 14 - cx * 1.4;
    const my = m.y - ((t * m.sp) % 90) + cy * 1.4;
    const a = 0.3 + 0.3 * Math.sin(t * 1.1 + m.ph);
    ctx.globalAlpha = Math.max(0, a);
    ctx.fillStyle = '#f7dc9a';
    ctx.beginPath(); ctx.arc(mx, my, m.r, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- mono label: DON'T BREAK THE CHAIN, 31–40.5 s ----------
// Clear cream wall band at y 620, above the calendar (starts y 700).
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 31.0, 32.0)) * (1 - ss(seg(t, 39.5, 40.5))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba('#f7ead3', .9); ctx.shadowBlur = 8;
  ctx.fillText("DON'T BREAK THE CHAIN", 540 - cx, 620 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in DARK ink (light ground), max 4 ----------
// ---------- annotations: hand notes in DARK ink (light ground), max 4 ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba('#f7ead3', .9); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || PAL.note, (o.a ?? .95)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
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
  note(t, 8.5, 13.6, 170 - cx, 850 + cy, 60, 660, 'small enough to keep', { align: 'left', bend: 40, size: 28 });
  note(t, 17.0, 22.1, 850 - cx, 780 + cy, 1020, 660, 'one day at a time', { align: 'right', bend: 30, size: 28 });
  note(t, 24.0, 30.1, 600 - cx, 1050 + cy, 700, 1360, "don't break the chain", { align: 'left', bend: 30, size: 28 });
  note(t, 37.0, 42.5, 880 - cx, 1540 + cy, 620, 1400, 'the same small steps', { align: 'left', bend: 30, size: 28 });
}

// ---------- per-word subtitles: DARK ink on a light halo ----------
// The subtitle zone sits over the warm wood floor, so a translucent light
// band sits behind the text (light ground, dark ink — film 20/23 approach).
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
  ctx.fillStyle = 'rgba(247,234,211,0.78)';
  roundRect(60, y0 - 52, 960, bandH, 18); ctx.fill();
  ctx.shadowColor = rgba('#f7ead3', .9); ctx.shadowBlur = 10;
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
  drawCalendar(t, cx, cy);
  drawPencil(t, cx, cy);
  drawClock(t, cx, cy);
  drawTable(t, cx, cy);
  drawShoes(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
