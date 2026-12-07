// Keep Your Promises to Yourself — film 39 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE tall mirror with a figure shaking hands with their own reflection,
// tracked the whole film. The figure stands left of the mirror; the
// reflection fades in inside the glass; the two hands reach toward each
// other and meet in a handshake at the glass plane (~42 s), with a warm
// glow blooming at the join. A notebook beside them fills with checkmarks.
// Palette: quiet dawn room — cream walls, pale blue morning light, warm
// wood floor; the ONLY strong colours are the warm amber lamp glow + one
// red ribbon bookmark.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: cream wall + window + floor
// + mirror + figure + reflection + lamp + notebook.
// LESSON from film 8: mid-layer parallax (0.55) shifts objects toward centre
// — objects beside the focus live on the MAIN layer (or much wider world-x).
// Camera nearly fixed. LIGHT film: notes, mono label, end card and subtitles
// are DARK ink over a light halo (film 20/23/30's approach) — the wall is
// cream and the floor is light wood.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 3.776, 'Look in this mirror. The easiest person to lie to is yourself.'],
  ['v02', 6.0, 5.435, 'You promised yourself you would start — and then you did not. Nobody saw it. But you did.'],
  ['v03', 13.5, 5.096, 'Every promise you break teaches you not to trust your own word. That is the real cost.'],
  ['v04', 20.5, 4.88, 'But every promise you keep rebuilds that trust, one small kept word at a time.'],
  ['v05', 27.5, 5.517, 'Show up for yourself the way you show up for everyone else. You are worth keeping a promise to.'],
  ['v06', 35.0, 5.898, 'Start small. One promise, kept today. A short walk. One page. One honest hour.'],
  ['v07', 43.0, 6.049, 'Your word to yourself is the foundation everything else stands on. Build it, and it will hold.'],
  ['v08', 51.5, 1.709, 'Keep your promises to yourself.'],
];
window.VO = VO;
// The reflection fades in ~14–24 s; the hands reach 14–42 s and meet ~42 s;
// notebook checkmarks appear ~25/30/35 s; the lamp warms through the film;
// end card ~50.5 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 2.0, type: 'click' },
  { t: 8.0, type: 'pencil' },
  { t: 14.0, type: 'shimmer' },
  { t: 21.5, type: 'pencil' },
  { t: 25.0, type: 'tick' },
  { t: 28.5, type: 'pencil' },
  { t: 30.0, type: 'tick' },
  { t: 35.0, type: 'tick' },
  { t: 42.0, type: 'tap' },
  { t: 43.0, type: 'pencil' },
  { t: 50.0, type: 'birds' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: quiet dawn room ----------
const PAL = {
  wallTop: '#f7ead3', wallLow: '#f0e0c2',
  floorTop: '#c9a876', floorLow: '#b08a5c', plank: '#9a7648',
  skyTop: '#dcebf2', skyLow: '#f7e3c8',
  sunGlow: '#f2c98a', sunCore: '#f7d9a0',
  frameWood: '#6b4f30', frameWoodHi: '#8a6a44',
  glass: '#dcebf2', glassEdge: '#7a9ab0',
  paper: '#fbf6e8', grid: '#c9b896',
  red: '#b3342a', redDark: '#8c281f', redHi: '#c94a3e',
  coat: '#4a5a6a', coatDark: '#3d4a58', coatLight: '#5d6e7e',
  skin: '#e8b98a', skinDark: '#d9a06f',
  hair: '#3d3129',
  reflCoat: '#8a97a3', reflSkin: '#d9c9b8', reflHair: '#8a8078',
  lampBrass: '#b0822f', lampShade: '#f7ead3', lampGlow: '#f2c98a',
  mirrorGlassTop: '#dce8ec', mirrorGlassLow: '#f2e8d0',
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

// ---------- world: the mirror room, built once ----------
const MOTES = [];
const CLOUDS = [{ x: 700, y: 180, rx: 70, ry: 16, sp: 3 }, { x: 920, y: 300, rx: 55, ry: 13, sp: 2 }];
function build() {
  withSeed(39, () => {
    for (let i = 0; i < 8; i++) MOTES.push({ x: rnd(620, 1000), y: rnd(600, 1100), r: rnd(1.5, 3.5), ph: rnd(0, 6.28), sp: rnd(6, 14) });
  });
  window.PL_COUNTS = { far: 12, mid: 0, main: 30, fg: 1, motes: 8, notes: 4, mono: 1, totalObjects: 56 };
}

// Mirror geometry: frame x 340–740, y 480–1560; glass inset x 360–720, y 500–1540.
const MIR = { x0: 340, y0: 480, x1: 740, y1: 1560, gx0: 360, gy0: 500, gx1: 720, gy1: 1540 };
// Handshake point on the glass, where the two hands meet (~42 s).
const SHAKE = { x: 400, y: 1010 };
const REFL_T0 = 14.0, REFL_T1 = 24.0;   // reflection fades in
const MEET_T0 = 14.0, MEET_T1 = 42.0;    // hands travel to the glass
const GLOW_T0 = 42.0, GLOW_T1 = 48.0;   // warm glow blooms at the join
const CHECK_T = [25.0, 30.0, 35.0];     // notebook checkmarks appear
const LAMP_T = 2.0;                      // lamp clicks on
// hand waypoints: [t, tipX, tipY] — the figure's hand, from its side to the glass
const HAND_WP = [
  [0, 318, 1180], [13.5, 318, 1180], [24, 348, 1100], [32, 372, 1060], [42, 400, 1010], [60, 400, 1010],
];
// the reflection's hand, mirrored: from its side to the same point on the glass
const REFL_HAND_WP = [
  [0, 505, 1180], [13.5, 505, 1180], [24, 468, 1100], [32, 438, 1060], [42, 408, 1010], [60, 408, 1010],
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

// ---------- cream wall + window + dawn sky ----------
// Same wall/window grammar as film 38, but the sun sits LOW in the window
// (dawn) and the sky runs pale blue -> peach at the bottom.
function drawWall(t, cx, cy) {
  const sg = ctx.createLinearGradient(0, 0, 0, 1180);
  sg.addColorStop(0, rgba(PAL.wallTop, .97));
  sg.addColorStop(1, rgba(PAL.wallLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, 1180);
  // soft dawn light patch on the wall, left of the window
  const gl = ctx.createRadialGradient(430 - cx * .25, 300 + cy * .25, 10, 430 - cx * .25, 300 + cy * .25, 260);
  gl.addColorStop(0, 'rgba(242,201,138,0.20)');
  gl.addColorStop(1, 'rgba(242,201,138,0)');
  ctx.fillStyle = gl; ctx.fillRect(170 - cx * .25, 40 + cy * .25, 520, 520);
  // ---- window, top-right: frame, sky, low sun, drifting clouds ----
  const WX0 = 640 - cx * .25, WY0 = 110 + cy * .25, WX1 = 1010 - cx * .25, WY1 = 540 + cy * .25;
  const sky = ctx.createLinearGradient(0, WY0, 0, WY1);
  sky.addColorStop(0, rgba(PAL.skyTop, .97));
  sky.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = sky; ctx.fillRect(WX0, WY0, WX1 - WX0, WY1 - WY0);
  // low sun + glow in the bottom-right pane (dawn, still rising)
  const SX = 930 - cx * .25, SY = 430 + cy * .25 - 40 * eio(seg(t, 0, 60));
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
// ---------- the tall mirror: wooden frame, pale glass, feet ----------
function drawMirror(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  const X0 = MIR.x0 - cx, Y0 = MIR.y0 + cy, X1 = MIR.x1 - cx, Y1 = MIR.y1 + cy;
  ctx.save(); ctx.globalAlpha = p;
  // soft shadow on the floor
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  ctx.beginPath(); ctx.ellipse(540 - cx, Y1 + 6, 220, 14, 0, 0, 7); ctx.fill();
  // glass: pale blue-cream gradient
  const gg = ctx.createLinearGradient(0, Y0, 0, Y1);
  gg.addColorStop(0, rgba(PAL.mirrorGlassTop, .97));
  gg.addColorStop(1, rgba(PAL.mirrorGlassLow, .97));
  ctx.fillStyle = gg;
  ctx.fillRect(MIR.gx0 - cx, MIR.gy0 + cy, MIR.gx1 - MIR.gx0, MIR.gy1 - MIR.gy0);
  // faint diagonal shine streak across the glass
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.beginPath();
  ctx.moveTo(MIR.gx0 + 40 - cx, MIR.gy0 + cy);
  ctx.lineTo(MIR.gx0 + 110 - cx, MIR.gy0 + cy);
  ctx.lineTo(MIR.gx0 + 30 - cx, MIR.gy1 + cy);
  ctx.lineTo(MIR.gx0 - 40 - cx, MIR.gy1 + cy);
  ctx.closePath(); ctx.fill();
  // wooden frame: thick stroke around the glass
  ctx.strokeStyle = rgba(PAL.frameWood, .97); ctx.lineWidth = 20;
  ctx.strokeRect(X0 + 10, Y0 + 10, X1 - X0 - 20, Y1 - Y0 - 20);
  ctx.strokeStyle = rgba(PAL.frameWoodHi, .6); ctx.lineWidth = 3;
  ctx.strokeRect(X0 + 24, Y0 + 24, X1 - X0 - 48, Y1 - Y0 - 48);
  // small feet at the bottom corners
  ctx.fillStyle = rgba(PAL.frameWood, .95);
  ctx.fillRect(X0 + 6, Y1 - 4, 26, 22);
  ctx.fillRect(X1 - 32, Y1 - 4, 26, 22);
  ctx.restore();
}
// ---------- the reflection inside the glass ----------
// A paler, softer twin facing out (toward the figure). Fades in 14–24 s.
// Its arm reaches left toward the same handshake point on the glass.
function drawReflection(t, cx, cy) {
  const a = ss(seg(t, REFL_T0, REFL_T1));
  if (a <= 0) return;
  const [hx, hy] = wayPos(t, REFL_HAND_WP);
  const X = 540 - cx, Y = 755 + cy;
  ctx.save(); ctx.globalAlpha = a * 0.62;
  // body: long pale coat, x 480–600, y 800–1540
  ctx.fillStyle = rgba(PAL.reflCoat, .97);
  ctx.beginPath();
  ctx.moveTo(492 - cx, 810 + cy);
  ctx.lineTo(588 - cx, 810 + cy);
  ctx.lineTo(600 - cx, 1540 + cy);
  ctx.lineTo(480 - cx, 1540 + cy);
  ctx.closePath(); ctx.fill();
  // coat collar + centre line
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(540 - cx, 830 + cy); ctx.lineTo(540 - cx, 1500 + cy); ctx.stroke();
  // head + pale hair
  ctx.fillStyle = rgba(PAL.reflSkin, .97);
  ctx.beginPath(); ctx.arc(X, Y, 40, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.reflHair, .97);
  ctx.beginPath(); ctx.arc(X, Y - 8, 40, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.ellipse(X, Y - 30, 40, 18, 0, Math.PI, 0); ctx.fill();
  // reaching arm: shoulder -> elbow (slightly below the straight line) -> hand
  const sx = 492 - cx, sy = 860 + cy;
  const ex = (sx + (hx - cx)) / 2 - 8, ey = (sy + (hy + cy)) / 2 + 46;
  ctx.strokeStyle = rgba(PAL.reflCoat, .97); ctx.lineCap = 'round'; ctx.lineWidth = 20;
  ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(hx - cx, hy + cy); ctx.stroke();
  // cuff + hand
  ctx.strokeStyle = 'rgba(251,246,232,0.8)'; ctx.lineWidth = 30;
  ctx.beginPath(); ctx.moveTo(hx - cx + 22, hy + cy - 8); ctx.lineTo(hx - cx + 6, hy + cy - 2); ctx.stroke();
  ctx.fillStyle = rgba(PAL.reflSkin, .97);
  ctx.beginPath(); ctx.ellipse(hx - cx, hy + cy, 26, 19, 0.4, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(217,201,184,0.9)';
  for (let k = 0; k < 3; k++) {
    ctx.beginPath(); ctx.arc(hx - cx - 30 + k * 10, hy + cy - 14, 5, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- the figure, standing left of the mirror, seen from behind ----------
// Slate-blue coat, head, one arm reaching right toward the glass. The arm
// travels from the figure's side (rest) to the handshake point 14–42 s.
function drawFigure(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  const [hx, hy] = wayPos(t, HAND_WP);
  ctx.save(); ctx.globalAlpha = p;
  // soft shadow on the floor
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  ctx.beginPath(); ctx.ellipse(285 - cx, 1566 + cy, 80, 12, 0, 0, 7); ctx.fill();
  // coat: long A-line coat, x 230–340, y 800–1560
  ctx.fillStyle = rgba(PAL.coat, .97);
  ctx.beginPath();
  ctx.moveTo(240 - cx, 810 + cy);
  ctx.lineTo(330 - cx, 810 + cy);
  ctx.lineTo(340 - cx, 1560 + cy);
  ctx.lineTo(230 - cx, 1560 + cy);
  ctx.closePath(); ctx.fill();
  // coat collar + centre button line
  ctx.fillStyle = rgba(PAL.coatDark, .9);
  ctx.beginPath();
  ctx.moveTo(262 - cx, 800 + cy); ctx.lineTo(308 - cx, 800 + cy);
  ctx.lineTo(296 - cx, 840 + cy); ctx.lineTo(274 - cx, 840 + cy);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAL.coatDark, .7); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(285 - cx, 850 + cy); ctx.lineTo(285 - cx, 1500 + cy); ctx.stroke();
  // shoes below the coat hem
  ctx.fillStyle = rgba(PAL.hair, .95);
  ctx.beginPath(); ctx.roundRect(238 - cx, 1548 + cy, 46, 18, 6); ctx.fill();
  ctx.beginPath(); ctx.roundRect(288 - cx, 1548 + cy, 46, 18, 6); ctx.fill();
  // head + hair (seen from behind: hair covers the back of the head)
  ctx.fillStyle = rgba(PAL.skin, .97);
  ctx.beginPath(); ctx.arc(285 - cx, 755 + cy, 40, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.hair, .97);
  ctx.beginPath(); ctx.arc(285 - cx, 747 + cy, 40, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.ellipse(285 - cx, 725 + cy, 40, 18, 0, Math.PI, 0); ctx.fill();
  // reaching arm: shoulder -> elbow (below the straight line) -> hand
  const sx = 330 - cx, sy = 860 + cy;
  const ex = (sx + (hx - cx)) / 2 + 8, ey = (sy + (hy + cy)) / 2 + 46;
  ctx.strokeStyle = rgba(PAL.coatDark, .97); ctx.lineCap = 'round'; ctx.lineWidth = 22;
  ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(hx - cx, hy + cy); ctx.stroke();
  // cuff + hand: palm ellipse, thumb bump, three finger bumps
  ctx.strokeStyle = rgba(PAL.paper, .95); ctx.lineWidth = 32;
  ctx.beginPath(); ctx.moveTo(hx - cx - 26, hy + cy + 6); ctx.lineTo(hx - cx - 8, hy + cy + 2); ctx.stroke();
  ctx.fillStyle = rgba(PAL.skin, .97);
  ctx.beginPath(); ctx.ellipse(hx - cx, hy + cy, 26, 19, -0.4, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(hx - cx + 14, hy + cy + 10, 9, 7, 0.5, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.skinDark, .9);
  for (let k = 0; k < 3; k++) {
    ctx.beginPath(); ctx.arc(hx - cx + 28 - k * 10, hy + cy - 12, 5, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- warm glow blooming at the handshake, 42–48 s ----------
function drawHandshakeGlow(t, cx, cy) {
  const g = eio(seg(t, GLOW_T0, GLOW_T1));
  if (g <= 0) return;
  const X = SHAKE.x - cx, Y = SHAKE.y + cy;
  ctx.save();
  const gg = ctx.createRadialGradient(X, Y, 4, X, Y, 150);
  gg.addColorStop(0, `rgba(242,201,138,${0.75 * g})`);
  gg.addColorStop(0.5, `rgba(242,201,138,${0.35 * g})`);
  gg.addColorStop(1, 'rgba(242,201,138,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(X, Y, 150, 0, 7); ctx.fill();
  // the clasped hands read as one joined shape once the glow blooms:
  // a soft golden ring around the join
  ctx.strokeStyle = `rgba(217,164,65,${0.8 * g})`; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(X, Y, 34, 0, 7); ctx.stroke();
  ctx.restore();
}
// ---------- the warm lamp on a stool, bottom-left ----------
// Clicks on at ~2 s; its glow warms steadily as the trust rebuilds
// (alpha 0.30 -> 0.65 by the handshake).
function drawLamp(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  const on = ss(seg(t, LAMP_T, LAMP_T + 1.0));
  const warm = 0.30 + 0.35 * eio(seg(t, REFL_T0, GLOW_T1));
  const X = 150 - cx, Y = 1560 + cy;
  ctx.save(); ctx.globalAlpha = p;
  // glow behind the shade
  if (on > 0) {
    const gg = ctx.createRadialGradient(X, Y - 130, 6, X, Y - 130, 190);
    gg.addColorStop(0, `rgba(242,201,138,${0.55 * warm * on})`);
    gg.addColorStop(1, 'rgba(242,201,138,0)');
    ctx.fillStyle = gg;
    ctx.beginPath(); ctx.arc(X, Y - 130, 190, 0, 7); ctx.fill();
  }
  // stool: small round top + two legs
  ctx.fillStyle = rgba(PAL.tableWood, .95);
  ctx.fillRect(80 - cx, Y - 30, 140, 16);
  ctx.fillRect(96 - cx, Y - 14, 12, 140);
  ctx.fillRect(192 - cx, Y - 14, 12, 140);
  // brass base + stem
  ctx.fillStyle = rgba(PAL.lampBrass, .95);
  ctx.beginPath(); ctx.ellipse(X, Y - 32, 34, 8, 0, 0, 7); ctx.fill();
  ctx.fillRect(X - 5, Y - 130, 10, 100);
  // cream shade (trapezoid), glowing when on
  ctx.fillStyle = on > 0 ? rgba(PAL.lampShade, .97) : rgba('#e8dcc2', .97);
  ctx.beginPath();
  ctx.moveTo(X - 52, Y - 130); ctx.lineTo(X + 52, Y - 130);
  ctx.lineTo(X + 68, Y - 60); ctx.lineTo(X - 68, Y - 60);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(107,79,48,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(X - 52, Y - 130); ctx.lineTo(X + 52, Y - 130); ctx.stroke();
  ctx.restore();
}
// ---------- the notebook on a small table, bottom-right ----------
// Open notebook with three lines; checkmarks appear one by one at 25/30/35 s.
// A red ribbon bookmark hangs from its lower edge.
function drawNotebook(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  const X = 890 - cx, Y = 1560 + cy;
  ctx.save(); ctx.globalAlpha = p;
  // table: top slab + two legs
  ctx.fillStyle = rgba(PAL.tableWood, .95);
  ctx.fillRect(760 - cx, Y - 40, 260, 18);
  ctx.fillRect(776 - cx, Y - 22, 14, 150);
  ctx.fillRect(990 - cx, Y - 22, 14, 150);
  // open notebook: two cream pages
  ctx.fillStyle = rgba(PAL.paper, .97);
  ctx.beginPath(); ctx.roundRect(X - 105, Y - 130, 210, 92, 6); ctx.fill();
  ctx.strokeStyle = rgba(PAL.grid, .8); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(X, Y - 130); ctx.lineTo(X, Y - 38); ctx.stroke();
  // ruled lines on each page
  ctx.strokeStyle = rgba(PAL.pageLine, .9);
  for (const ly of [-108, -84, -60]) {
    ctx.beginPath(); ctx.moveTo(X - 92, Y + ly); ctx.lineTo(X - 14, Y + ly); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(X + 14, Y + ly); ctx.lineTo(X + 92, Y + ly); ctx.stroke();
  }
  // three checkmarks, appearing one by one (red ink, the ribbon's red)
  ctx.strokeStyle = rgba(PAL.red, .95); ctx.lineWidth = 5; ctx.lineCap = 'round';
  const checks = [[X - 92, Y - 108], [X - 92, Y - 84], [X - 92, Y - 60]];
  CHECK_T.forEach((ct, k) => {
    const cp = ss(seg(t, ct, ct + 0.8));
    if (cp <= 0) return;
    const [cx0, cy0] = checks[k];
    ctx.save(); ctx.globalAlpha = cp;
    ctx.beginPath(); ctx.moveTo(cx0, cy0); ctx.lineTo(cx0 + 12, cy0 + 12); ctx.lineTo(cx0 + 28, cy0 - 12); ctx.stroke();
    ctx.restore();
  });
  // red ribbon bookmark hanging from the lower edge
  ctx.fillStyle = rgba(PAL.red, .95);
  ctx.beginPath();
  ctx.moveTo(X + 60, Y - 38); ctx.lineTo(X + 76, Y - 38);
  ctx.lineTo(X + 68, Y + 6); ctx.lineTo(X + 60, Y - 38);
  ctx.closePath(); ctx.fill();
  // pencil lying beside the notebook
  ctx.save(); ctx.translate(X - 130, Y - 8); ctx.rotate(0.12);
  ctx.fillStyle = '#f2c98a'; ctx.fillRect(-34, -4, 56, 8);
  ctx.fillStyle = '#2b2520'; ctx.beginPath(); ctx.moveTo(22, -4); ctx.lineTo(34, 0); ctx.lineTo(22, 4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#b3342a'; ctx.fillRect(-40, -4, 6, 8);
  ctx.restore();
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
// ---------- mono label: KEPT, NOT BROKEN, 40–46 s ----------
// Clear cream band at y 360, left of the window (window starts x 640).
// The end card (from 50.5 s) uses the same band later — no time overlap.
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 40.0, 41.0)) * (1 - ss(seg(t, 45.0, 46.0))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba(PAL.halo, .9); ctx.shadowBlur = 8;
  ctx.fillText('KEPT, NOT BROKEN', 330 - cx, 360 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in DARK ink (light room), max 4 ----------
// Note 1 is two lines: the left wall band beside the figure is only ~170 px
// wide, so the long first note wraps onto a second line.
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
  // note 1: two lines in the clear left band, leader to the mirror frame
  const f1 = 1 - ss(seg(t, 13.5, 14.0));
  if (t >= 8.0 && f1 > 0) {
    ctx.globalAlpha = f1;
    leader(120, 640 + 18, 350 - cx, 560 + cy, seg(t, 8.0, 8.6), 30);
    hand('the easiest person', 60, 620, seg(t, 8.3, 9.3), { size: 28 });
    hand('to lie to is yourself', 60, 660, seg(t, 8.6, 9.6), { size: 28 });
    ctx.globalAlpha = 1;
  }
  // note 2: right of the mirror, leader to the mirror's right edge
  note(t, 21.5, 27.5, 730 - cx, 720 + cy, 780, 660, 'your reflection is waiting', { align: 'left', bend: 30, size: 28 });
  // note 3: above the notebook table, short leader down to the notebook
  note(t, 28.5, 34.5, 890 - cx, 1440 + cy, 780, 1400, 'one kept promise at a time', { align: 'left', bend: 30, size: 28 });
  // note 4: above the lamp, short leader down to the lamp shade
  note(t, 43.0, 49.0, 150 - cx, 1420 + cy, 60, 1380, 'the light returns', { align: 'left', bend: 30, size: 28 });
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
  drawMirror(t, cx, cy);
  drawReflection(t, cx, cy);
  drawFigure(t, cx, cy);
  drawHandshakeGlow(t, cx, cy);
  drawLamp(t, cx, cy);
  drawNotebook(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
