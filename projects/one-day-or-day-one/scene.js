// One Day or Day One — film 37 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE wall calendar with today circled in red, tracked the whole film.
// A hand with a red marker crosses out the past dates one by one, then
// circles today (7) and writes "TODAY" under the calendar. The difference
// between "one day" and "day one" is one red circle and one decision.
// Palette: bright desk morning — warm cream walls, pale morning light,
// light wood floor; the ONLY strong colour is the red circle / red marks.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: cream wall + window + floor
// + calendar + clock + door + table.
// LESSON from film 8: mid-layer parallax (0.55) shifts objects toward centre
// — objects beside the focus live on the MAIN layer (or much wider world-x).
// Camera nearly fixed. LIGHT film: notes, mono label, end card and subtitles
// are DARK ink over a light halo (film 20/23/30's approach) — the wall is
// cream and the floor is light wood.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 6.336, 'Look at this calendar. Every day says "one day" — except one. Today has a red circle around it.'],
  ['v02', 7.5, 5.952, '"One day" is a dream you keep postponing. It sounds like a plan, but it has no date on it.'],
  ['v03', 14.8, 5.962, 'Day one is different. Day one is today, with a circle around it and a decision behind it.'],
  ['v04', 22.0, 4.928, 'The difference between them is one red circle — and one person willing to draw it.'],
  ['v05', 28.5, 6.03, 'Stop saying "one day". One day never comes. It just moves to the next page of the calendar.'],
  ['v06', 36.0, 6.171, 'Today is already here. The shoes are by the door. The notebook is open. The first step is small.'],
  ['v07', 43.5, 6.201, 'Circle today. Write "DAY ONE" under it. Then take the first step before the ink dries.'],
  ['v08', 51.0, 1.209, 'One day or day one.'],
];
window.VO = VO;
// Hand crosses out dates 1–6 at ~7/10/12.8/15.3/17.8/20.3 s; red circle drawn
// around today (7) 23–27.5 s; "TODAY" written 29–32.5 s; notebook "DAY ONE"
// appears ~36 s; shoes appear ~38 s; end card ~49.5 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 7.5, type: 'pencil' },
  { t: 14.8, type: 'pencil' },
  { t: 22.0, type: 'pencil' },
  { t: 38.0, type: 'pencil' },
  { t: 7.0, type: 'marker' },
  { t: 10.0, type: 'marker' },
  { t: 12.8, type: 'marker' },
  { t: 15.3, type: 'marker' },
  { t: 17.8, type: 'marker' },
  { t: 20.3, type: 'marker' },
  { t: 23.0, type: 'circle' },
  { t: 29.0, type: 'marker' },
  { t: 38.0, type: 'tap' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: bright desk morning ----------
const PAL = {
  wallTop: '#f7ead3', wallLow: '#f0e0c2',
  floorTop: '#c9a876', floorLow: '#b08a5c', plank: '#9a7648',
  skyTop: '#dcebf2', skyLow: '#f2e8d0',
  sunGlow: '#f2c98a', sunCore: '#f7d9a0',
  frameWood: '#6b4f30', frameWoodHi: '#8a6a44',
  glass: '#dcebf2', glassEdge: '#7a9ab0',
  paper: '#fbf6e8', grid: '#c9b896',
  red: '#c33a2a', redDark: '#a02c20',
  sleeve: '#5a6a7a', skin: '#e8b98a', skinDark: '#d9a06f',
  shoe: '#4a6a8a', shoeSole: '#f2ede0', shoeLace: '#fbf6e8',
  doorWood: '#8a6a44', doorDark: '#6b4f30',
  clockFace: '#f7ead3', clockRim: '#6b4f30',
  tableWood: '#8a6a44', tableDark: '#6b4f30',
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

// ---------- world: the calendar room, built once ----------
const MOTES = [];
const CLOUDS = [{ x: 700, y: 180, rx: 70, ry: 16, sp: 3 }, { x: 920, y: 300, rx: 55, ry: 13, sp: 2 }];
function build() {
  withSeed(37, () => {
    for (let i = 0; i < 8; i++) MOTES.push({ x: rnd(620, 1000), y: rnd(600, 1100), r: rnd(1.5, 3.5), ph: rnd(0, 6.28), sp: rnd(6, 14) });
  });
  window.PL_COUNTS = { far: 12, mid: 0, main: 34, fg: 1, motes: 8, notes: 4, mono: 1, totalObjects: 60 };
}

// Calendar geometry (centred x 540):
// header y 700–760; grid x 200–880, y 760–1300 (7 cols x 5 rows);
// col width 97.14, row height 108; today = 7 (col 6, row 0).
const CAL = { x0: 200, y0: 760, cw: 680 / 7, rh: 108 };
function cellCenter(d) {
  const col = (d - 1) % 7, row = Math.floor((d - 1) / 7);
  return [CAL.x0 + col * CAL.cw + CAL.cw / 2, CAL.y0 + row * CAL.rh + CAL.rh / 2];
}
const CROSS_T = [7.0, 10.0, 12.8, 15.3, 17.8, 20.3]; // dates 1–6, one cross each
const CIRCLE_T0 = 23.0, CIRCLE_T1 = 27.5;             // red circle around today (7)
const TODAY_T0 = 29.0, TODAY_T1 = 32.5;               // "TODAY" written under the calendar
// hand waypoints: [t, tipX, tipY] — the marker tip follows the action
const HAND_WP = [
  [0, -120, 850], [6.5, 248, 814], [8.5, 248, 814], [9.5, 345, 814],
  [11.5, 345, 814], [12.5, 442, 814], [14, 442, 814], [15, 540, 814],
  [16.5, 540, 814], [17.5, 637, 814], [19, 637, 814], [20, 734, 814],
  [21.5, 734, 814], [22.5, 831, 814], [28.5, 831, 814], [29.5, 380, 1345],
  [32.5, 700, 1345], [33.5, -120, 850],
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
// marker tip: during the circle phase it rides the arc itself
function handTip(t) {
  if (t >= CIRCLE_T0 && t <= CIRCLE_T1) {
    const p = eio(seg(t, CIRCLE_T0, CIRCLE_T1));
    const a = -Math.PI / 2 + p * Math.PI * 2;
    return [831 + Math.cos(a) * 54, 814 + Math.sin(a) * 46];
  }
  return wayPos(t, HAND_WP);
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
// ---------- the calendar: paper, header, grid, dates, crosses, circle, TODAY ----------
function drawCalendar(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  const X0 = 200 - cx, YH = 700 + cy, XG = 200 - cx, YG = 760 + cy;
  ctx.save(); ctx.globalAlpha = p;
  // paper + soft shadow
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  ctx.fillRect(X0 + 8, YH + 10, 680, 600);
  ctx.fillStyle = rgba(PAL.paper, .98);
  ctx.fillRect(X0, YH, 680, 600);
  // header band + DECEMBER
  ctx.fillStyle = rgba(PAL.frameWood, .97);
  ctx.fillRect(X0, YH, 680, 60);
  ctx.fillStyle = rgba(PAL.paper, .98);
  ctx.font = '500 34px "Cormorant Garamond"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('D E C E M B E R', 540 - cx, YH + 32);
  // grid lines
  ctx.strokeStyle = rgba(PAL.grid, .9); ctx.lineWidth = 2;
  for (let c = 0; c <= 7; c++) {
    const gx = XG + c * CAL.cw;
    ctx.beginPath(); ctx.moveTo(gx, YG); ctx.lineTo(gx, YG + 540); ctx.stroke();
  }
  for (let r = 0; r <= 5; r++) {
    const gy = YG + r * CAL.rh;
    ctx.beginPath(); ctx.moveTo(XG, gy); ctx.lineTo(XG + 680, gy); ctx.stroke();
  }
  // red crosses over past dates 1–6, drawn one by one (two brush strokes each)
  for (let k = 0; k < 6; k++) {
    const cp = ss(seg(t, CROSS_T[k], CROSS_T[k] + 0.7));
    if (cp <= 0) continue;
    const [ccx, ccy] = cellCenter(k + 1);
    const X = ccx - cx, Y = ccy + cy;
    const s1 = mk(qcurve(X - 22, Y - 22, X + 22, Y + 22, 0, 6), 9, PAL.red, { prof: 'even', nb: 0, a: .95 });
    const s2 = mk(qcurve(X + 22, Y - 22, X - 22, Y + 22, 0, 6), 9, PAL.red, { prof: 'even', nb: 0, a: .95 });
    drawS(ctx, s1, clamp(cp * 2));
    drawS(ctx, s2, clamp(cp * 2 - 1));
  }
  // red circle around today (7): hand-drawn double arc, swept 23–27.5 s
  const rp = eio(seg(t, CIRCLE_T0, CIRCLE_T1));
  if (rp > 0) {
    const [ccx, ccy] = cellCenter(7);
    const X = ccx - cx, Y = ccy + cy;
    ctx.strokeStyle = rgba(PAL.red, .95); ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.ellipse(X, Y, 54, 46, -0.06, -Math.PI / 2, -Math.PI / 2 + rp * Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = rgba(PAL.red, .45); ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(X, Y, 47, 39, -0.06, -Math.PI / 2, -Math.PI / 2 + rp * Math.PI * 2); ctx.stroke();
  }
  // date numbers, top-left of each cell — drawn AFTER the crosses and the
  // circle so the "7" stays readable through the red ring (gate fix)
  ctx.font = '400 20px "IBM Plex Mono"'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = rgba(PAL.ink, .75);
  for (let d = 1; d <= 31; d++) {
    const col = (d - 1) % 7, row = Math.floor((d - 1) / 7);
    ctx.fillText(String(d), XG + col * CAL.cw + 10, YG + row * CAL.rh + 28);
  }
  // "TODAY" written under the calendar, wiped left-to-right 29–32.5 s
  const tp = eio(seg(t, TODAY_T0, TODAY_T1));
  if (tp > 0) {
    ctx.save();
    ctx.font = '700 46px Caveat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const w = ctx.measureText('TODAY').width;
    ctx.beginPath(); ctx.rect(540 - cx - w / 2 - 10, 1320 + cy, (w + 20) * tp, 60); ctx.clip();
    ctx.shadowColor = rgba(PAL.halo, .9); ctx.shadowBlur = 10;
    ctx.fillStyle = rgba(PAL.red, .95);
    ctx.fillText('TODAY', 540 - cx, 1345 + cy);
    ctx.restore();
  }
  ctx.restore();
}
// ---------- the hand with the red marker (enters from the left edge) ----------
function drawHand(t, cx, cy) {
  if (t < 6 || t > 34) return;
  const [tx, ty] = handTip(t);
  const X = tx - cx, Y = ty + cy;
  if (X < -60) return;
  ctx.save();
  // bent arm: the sleeve enters from the left edge with a DEEP elbow, so it
  // reads as an arm, not a straight plank (gate fix — the shallow bend was
  // nearly collinear and the 30–42 px band read as a blue beam across the
  // whole calendar, covering the X on date 6 during the circle phase)
  const EX = (X - 30) * 0.35, EY = Y + 170;
  ctx.strokeStyle = rgba(PAL.sleeve, .97); ctx.lineCap = 'round';
  ctx.lineWidth = 30;
  ctx.beginPath(); ctx.moveTo(-30, Y + 180); ctx.lineTo(EX, EY); ctx.stroke();
  ctx.lineWidth = 24;
  ctx.beginPath(); ctx.moveTo(EX, EY); ctx.lineTo(X - 32, Y - 20); ctx.stroke();
  // cuff
  ctx.strokeStyle = rgba(PAL.paper, .95); ctx.lineWidth = 34;
  ctx.beginPath(); ctx.moveTo(X - 46, Y - 12); ctx.lineTo(X - 28, Y - 24); ctx.stroke();
  // palm: skin ellipse, thumb bump, three finger bumps gripping the marker
  ctx.fillStyle = rgba(PAL.skin, .97);
  ctx.beginPath(); ctx.ellipse(X - 26, Y - 26, 28, 21, -0.4, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(X - 8, Y - 12, 10, 8, 0.5, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.skinDark, .9);
  for (let k = 0; k < 3; k++) {
    ctx.beginPath(); ctx.arc(X - 36 + k * 10, Y - 42, 5.5, 0, 7); ctx.fill();
  }
  // red marker: cylinder from the palm down to the tip, with a dark nib
  ctx.strokeStyle = rgba(PAL.red, .97); ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(X - 24, Y - 24); ctx.lineTo(X - 2, Y - 2); ctx.stroke();
  ctx.fillStyle = rgba(PAL.redDark, .97);
  ctx.beginPath(); ctx.moveTo(X - 6, Y - 6); ctx.lineTo(X + 4, Y + 2); ctx.lineTo(X - 2, Y + 6); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// ---------- slim door on the right wall edge + running shoes by its base ----------
function drawDoor(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const X0 = 920 - cx, Y0 = 700 + cy;
  ctx.fillStyle = rgba(PAL.doorWood, .95);
  ctx.fillRect(X0, Y0, 150, 480);
  ctx.strokeStyle = rgba(PAL.doorDark, .9); ctx.lineWidth = 4;
  ctx.strokeRect(X0 + 14, Y0 + 20, 122, 200);
  ctx.strokeRect(X0 + 14, Y0 + 250, 122, 200);
  ctx.fillStyle = rgba(PAL.doorDark, .95);
  ctx.beginPath(); ctx.arc(X0 + 22, Y0 + 240, 8, 0, 7); ctx.fill();
  ctx.restore();
}
function drawShoes(t, cx, cy) {
  const p = ss(seg(t, 38.0, 40.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  // two running shoes, toes pointing right, by the door base
  const shoe = (sx, sy, s) => {
    ctx.save(); ctx.translate(sx - cx, sy + cy); ctx.scale(s, s);
    ctx.fillStyle = rgba(PAL.shoe, .95);
    ctx.beginPath();
    ctx.moveTo(-52, 0); ctx.lineTo(30, 0); ctx.quadraticCurveTo(58, -2, 56, -18);
    ctx.quadraticCurveTo(30, -34, -10, -30); ctx.quadraticCurveTo(-46, -26, -52, 0);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(PAL.shoeSole, .95);
    ctx.beginPath(); ctx.roundRect(-54, 0, 112, 12, 6); ctx.fill();
    ctx.strokeStyle = rgba(PAL.shoeLace, .9); ctx.lineWidth = 3;
    for (let k = 0; k < 3; k++) {
      ctx.beginPath(); ctx.moveTo(-18 + k * 12, -26); ctx.lineTo(-10 + k * 12, -14); ctx.stroke();
    }
    ctx.restore();
  };
  shoe(830, 1600, 1.0);
  shoe(905, 1636, 0.92);
  ctx.restore();
}
// ---------- side table bottom-left + open notebook saying "DAY ONE" ----------
function drawTable(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  ctx.fillStyle = rgba(PAL.tableWood, .97);
  ctx.fillRect(70 - cx, 1620 + cy, 280, 30);
  ctx.fillStyle = rgba(PAL.tableDark, .9);
  ctx.fillRect(88 - cx, 1650 + cy, 12, 170);
  ctx.fillRect(320 - cx, 1650 + cy, 12, 170);
  // open notebook: two cream pages; the right page says "DAY ONE"
  ctx.fillStyle = rgba(PAL.paper, .97);
  ctx.beginPath(); ctx.roundRect(110 - cx, 1560 + cy, 110, 60, 4); ctx.fill();
  ctx.beginPath(); ctx.roundRect(220 - cx, 1560 + cy, 110, 60, 4); ctx.fill();
  ctx.strokeStyle = rgba(PAL.pageLine, .8); ctx.lineWidth = 2;
  for (const yy of [1578, 1594, 1610]) {
    ctx.beginPath(); ctx.moveTo(120 - cx, yy + cy); ctx.lineTo(210 - cx, yy + cy); ctx.stroke();
  }
  const dp = ss(seg(t, 36.0, 38.0));
  if (dp > 0) {
    ctx.save(); ctx.globalAlpha = dp;
    ctx.font = '700 26px Caveat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = rgba(PAL.red, .95);
    ctx.fillText('DAY ONE', 275 - cx, 1590 + cy);
    ctx.restore();
  }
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
// ---------- mono label: TODAY, NOT ONE DAY, 33–39 s ----------
// Clear cream band at y 600, between the window sill (572) and the calendar top (700).
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 33.0, 34.0)) * (1 - ss(seg(t, 38.0, 39.0))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba(PAL.halo, .9); ctx.shadowBlur = 8;
  ctx.fillText('TODAY, NOT ONE DAY', 540 - cx, 600 + cy);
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
  // notes live in the clear cream band y 640, one at a time, each with a
  // SHORT leader to the mark it names (film 33 lesson) — the text sits
  // near its anchor, never a long diagonal across the whole calendar
  // (gate fix: note 3's leader used to cross the entire calendar)
  note(t, 7.5, 13.5, 248 - cx, 800 + cy, 60, 640, 'one day has no date', { align: 'left', bend: 30, size: 28 });
  note(t, 14.8, 20.8, 540 - cx, 800 + cy, 300, 640, 'the past is crossed out', { align: 'left', bend: 30, size: 28 });
  note(t, 22.0, 28.5, 800 - cx, 800 + cy, 820, 640, 'one red circle', { align: 'left', bend: 30, size: 28 });
  note(t, 38.0, 44.0, 850 - cx, 1610 + cy, 700, 1520, 'take the first step', { align: 'left', bend: 30, size: 28 });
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
  drawCalendar(t, cx, cy);
  drawDoor(t, cx, cy);
  drawShoes(t, cx, cy);
  drawTable(t, cx, cy);
  drawHand(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
