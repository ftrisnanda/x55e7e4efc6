// Slow Down to Speed Up — film 13 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE steaming kettle on a stove, tracked the whole film. The film is a
// slow morning: the kettle does not hurry, the steam rises in slow curls,
// the cup fills one degree at a time. Palette: warm cream walls + pale
// sage; the ONLY strong colours are the amber tea and the kettle's soft
// copper glow. No gold wash, no garden, no forest, no leaves.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: window + stove + kettle + cup +
// book + spoon + honey jar + clock + chair. LESSON from film 8: mid-layer
// parallax (0.55) shifts objects toward centre — objects beside the focus
// live on the MAIN layer (or much wider world-x). Camera nearly fixed.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 4.442, 'Slow down. You are already rushing, and the day has only just begun.'],
  ['v02', 7.0, 7.009, 'You think speed will save you — but rushing makes you slower. You spill the tea, you miss the turn, you start again.'],
  ['v03', 14.5, 5.084, 'Look at the kettle. It does not hurry. It takes its time, and the tea is better for it.'],
  ['v04', 20.5, 6.119, 'The water heats one degree at a time. That is not wasted time — that is how warmth is made.'],
  ['v05', 27.5, 5.488, 'So pause. Breathe in the steam. Let one quiet minute set the pace for the whole morning.'],
  ['v06', 34.5, 7.311, 'Slow is smooth, and smooth is fast. A calm hand pours a full cup; a shaking hand spills half of it.'],
  ['v07', 42.5, 3.508, 'A calm morning beats a frantic one — every single time.'],
  ['v08', 49.0, 2.944, 'Slow down to speed up. The day will wait for you.'],
];
window.VO = VO;
// First steam wisps ~8 s. Cup begins to fill with amber tea ~30 s, full ~45 s.
// Window brightens to full morning 41–49 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 7.0, type: 'pencil' },
  { t: 8.0, type: 'wisp' },
  { t: 10.0, type: 'brush', d: 2.0 },
  { t: 14.0, type: 'pencil' }, { t: 14.0, type: 'tick' },
  { t: 17.0, type: 'brush', d: 2.0 },
  { t: 20.0, type: 'clink' },
  { t: 24.0, type: 'pencil' }, { t: 24.0, type: 'brush', d: 2.0 },
  { t: 30.0, type: 'birds' }, { t: 30.0, type: 'fill' }, { t: 30.0, type: 'brush', d: 2.0 },
  { t: 38.0, type: 'brush', d: 2.4 },
  { t: 41.0, type: 'pencil' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: warm cream morning + pale sage; amber tea + copper only ----------
const PAL = {
  wallTop: '#f2ead8', wallLow: '#e6dcc4',
  counterTop: '#8a6a48', counterLow: '#6b4e33', counterEdge: '#a08058',
  skyTop: '#b8c8d2', skyLow: '#f2e6c8',
  skyBrightTop: '#9db8d2', skyBrightLow: '#f7ecd2',
  sun: '#f5edd8',
  frameWood: '#5d4630', frameEdge: '#7d6244',
  copper: '#b06a3a', copperDark: '#8a4f26', copperLight: '#d99a5f',
  tea: '#c07a2e', teaDark: '#9a5e1e',
  cup: '#f7f2e6', cupBand: '#9aa78f',
  bookPage: '#fbf7ec', bookLine: '#d8cfb8', bookCover: '#7d8a6d',
  spoon: '#b9b3a4',
  honey: '#d99a2e', honeyDark: '#b57a1e', jarGlass: '#e8ddc2',
  sage: '#9aa78f', sageDark: '#7d8a6d',
  clockFace: '#f7f2e6', clockRim: '#4a3a28',
  ink: '#22303c', note: '#7d6a4d', mono: '#8a7a5e',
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
const OBJ = {};
const MOTES = [];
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

// morning factor: 0 in the pale early morning, 1 in full morning (41–49 s)
const morning = t => ss(seg(t, 41, 49));

function build() {
  withSeed(13, () => {
    for (let i = 0; i < 10; i++) MOTES.push({ x: rnd(300, 780), y: rnd(200, 560), r: rnd(1.5, 3), ph: rnd(0, 6.28), sp: rnd(4, 10), a: rnd(.3, .6) });
  });
  // ---- main: spoon lying on the counter (origin at the spoon centre) ----
  addObj('spoon', 'main', 500, 1470, 1.2, 3.2, L => {
    S(L, qcurve(-40, 60, 40, -60, 6, 8), 8, PAL.spoon, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(40, -60, 62, -88, 4, 6), 22, PAL.spoon, { prof: 'leaf', nb: 2, a: .9 });
  });
  // ---- main: chair by the window (origin at the chair top-left) ----
  // Simple wooden chair silhouette, muted sage, left wall.
  addObj('chair', 'main', 60, 700, 1.2, 3.2, L => {
    S(L, qcurve(20, 0, 20, 200, 0, 8), 14, PAL.sageDark, { prof: 'even', nb: 2, a: .85 });
    S(L, qcurve(200, 0, 200, 200, 0, 8), 14, PAL.sageDark, { prof: 'even', nb: 2, a: .85 });
    S(L, qcurve(20, 0, 200, 0, 0, 8), 14, PAL.sageDark, { prof: 'even', nb: 2, a: .85 });
    S(L, qcurve(20, 100, 200, 100, 0, 8), 12, PAL.sageDark, { prof: 'even', nb: 2, a: .8 });
    S(L, qcurve(0, 210, 220, 210, 0, 8), 26, PAL.sage, { prof: 'leaf', nb: 3, a: .85 });
    S(L, qcurve(30, 230, 30, 450, 0, 8), 12, PAL.sageDark, { prof: 'even', nb: 2, a: .85 });
    S(L, qcurve(190, 230, 190, 450, 0, 8), 12, PAL.sageDark, { prof: 'even', nb: 2, a: .85 });
    S(L, qcurve(30, 330, 190, 330, 0, 8), 8, PAL.sageDark, { prof: 'even', nb: 0, a: .7 });
  });
  window.PL_COUNTS = { far: 4, mid: 0, main: 30, fg: 1, motes: 10, notes: 4, mono: 1, totalObjects: 52 };
}

// ---------- room: wall + counter as flat gradient rects (film 3 lesson) ----------
function drawRoom(t) {
  const g = ctx.createLinearGradient(0, 0, 0, 1250);
  g.addColorStop(0, rgba(PAL.wallTop, .96)); g.addColorStop(1, rgba(PAL.wallLow, .96));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1250);
  const f = ctx.createLinearGradient(0, 1250, 0, H);
  f.addColorStop(0, rgba(PAL.counterTop, .96)); f.addColorStop(1, rgba(PAL.counterLow, .96));
  ctx.fillStyle = f; ctx.fillRect(0, 1250, W, H - 1250);
  ctx.fillStyle = rgba(PAL.counterEdge, .9); ctx.fillRect(0, 1244, W, 8);
}
// ---------- window: pale morning sky, brightening to full morning ----------
function drawWindow(t, cx, cy) {
  const d = morning(t);
  const X0 = 240 - cx, Y0 = 120 + cy, X1 = 840 - cx, Y1 = 600 + cy;
  ctx.save();
  ctx.beginPath(); ctx.rect(X0, Y0, X1 - X0, Y1 - Y0); ctx.clip();
  const g = ctx.createLinearGradient(0, Y0, 0, Y1);
  g.addColorStop(0, rgba(mixc(PAL.skyTop, PAL.skyBrightTop, d), .97));
  g.addColorStop(1, rgba(mixc(PAL.skyLow, PAL.skyBrightLow, d), .97));
  ctx.fillStyle = g; ctx.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  // morning sun glow, low in the window, growing with the morning
  const gx = 700 - cx * .25, gy = 540 + cy * .25;
  const halo = ctx.createRadialGradient(gx, gy, 10, gx, gy, 240);
  halo.addColorStop(0, rgba(PAL.sun, .25 + .4 * d)); halo.addColorStop(1, rgba(PAL.sun, 0));
  ctx.fillStyle = halo; ctx.fillRect(gx - 240, gy - 240, 480, 480);
  // two soft clouds, faint at first, clearer in the morning
  ctx.globalAlpha = .25 + .45 * d;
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
// ---------- wall clock: small round clock, hands moving gently 7:00 -> 7:03 ----------
function drawClock(t, cx, cy) {
  const p = ss(seg(t, 0.8, 2.6)); if (p <= 0) return;
  const X = 930 - cx, Y = 270 + cy, R = 68;
  ctx.save(); ctx.globalAlpha = p;
  ctx.beginPath(); ctx.arc(X, Y, R, 0, 7); ctx.fillStyle = rgba(PAL.clockFace, .97); ctx.fill();
  ctx.lineWidth = 7; ctx.strokeStyle = rgba(PAL.clockRim, .95); ctx.stroke();
  // ticks
  ctx.lineWidth = 3; ctx.strokeStyle = rgba(PAL.clockRim, .7);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    ctx.beginPath();
    ctx.moveTo(X + Math.sin(a) * (R - 12), Y - Math.cos(a) * (R - 12));
    ctx.lineTo(X + Math.sin(a) * (R - 4), Y - Math.cos(a) * (R - 4));
    ctx.stroke();
  }
  // minute hand: 7:00 -> 7:03 across the film (18 degrees, slow and gentle)
  const minA = (-Math.PI / 2) + (t / 60) * (3 * Math.PI / 30);
  const hourA = (7 * Math.PI / 6) + (t / 60) * (3 * Math.PI / 360);
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(X, Y);
  ctx.lineTo(X + Math.sin(hourA) * 34, Y - Math.cos(hourA) * 34);
  ctx.lineWidth = 7; ctx.strokeStyle = rgba(PAL.clockRim, .95); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(X, Y);
  ctx.lineTo(X + Math.sin(minA) * 50, Y - Math.cos(minA) * 50);
  ctx.lineWidth = 5; ctx.strokeStyle = rgba(PAL.clockRim, .95); ctx.stroke();
  ctx.beginPath(); ctx.arc(X, Y, 6, 0, 7); ctx.fillStyle = rgba(PAL.clockRim, .95); ctx.fill();
  ctx.restore();
}
// ---------- the kettle: copper body, spout to the right, handle left, lid + knob ----------
// Base sits on the counter edge (y 1250); body rises into the wall band.
function drawKettle(t, cx, cy) {
  const p = ss(seg(t, 0.6, 2.8)); if (p <= 0) return;
  const X = -cx, Y = cy;
  ctx.save(); ctx.globalAlpha = p;
  // body: bulb shape, copper gradient
  const g = ctx.createLinearGradient(430 + X, 970 + Y, 690 + X, 1250 + Y);
  g.addColorStop(0, rgba(PAL.copperLight, .97));
  g.addColorStop(.5, rgba(PAL.copper, .97));
  g.addColorStop(1, rgba(PAL.copperDark, .97));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(470 + X, 1250 + Y);
  ctx.bezierCurveTo(440 + X, 1180 + Y, 428 + X, 1100 + Y, 448 + X, 1030 + Y);
  ctx.bezierCurveTo(460 + X, 985 + Y, 500 + X, 968 + Y, 560 + X, 968 + Y);
  ctx.bezierCurveTo(620 + X, 968 + Y, 660 + X, 985 + Y, 672 + X, 1030 + Y);
  ctx.bezierCurveTo(692 + X, 1100 + Y, 680 + X, 1180 + Y, 650 + X, 1250 + Y);
  ctx.closePath(); ctx.fill();
  // spout: from the right shoulder, curving up to the tip
  ctx.fillStyle = rgba(PAL.copperDark, .97);
  ctx.beginPath();
  ctx.moveTo(660 + X, 1040 + Y);
  ctx.bezierCurveTo(700 + X, 1020 + Y, 725 + X, 1000 + Y, 738 + X, 972 + Y);
  ctx.bezierCurveTo(742 + X, 962 + Y, 728 + X, 956 + Y, 720 + X, 966 + Y);
  ctx.bezierCurveTo(700 + X, 990 + Y, 675 + X, 1005 + Y, 648 + X, 1010 + Y);
  ctx.closePath(); ctx.fill();
  // handle: thick arc on the left side
  ctx.beginPath();
  ctx.arc(430 + X, 1110 + Y, 62, Math.PI * .55, Math.PI * 1.45);
  ctx.lineWidth = 16; ctx.strokeStyle = rgba(PAL.copperDark, .97); ctx.stroke();
  // lid: dome + knob
  ctx.fillStyle = rgba(PAL.copperDark, .97);
  ctx.beginPath(); ctx.arc(560 + X, 972 + Y, 78, Math.PI, 0); ctx.fill();
  ctx.fillRect(482 + X, 966 + Y, 156, 10);
  ctx.beginPath(); ctx.arc(560 + X, 948 + Y, 14, 0, 7); ctx.fillStyle = rgba(PAL.copperDark, .97); ctx.fill();
  // highlight: light brush stroke down the left of the body
  ctx.beginPath();
  ctx.moveTo(480 + X, 1010 + Y);
  ctx.quadraticCurveTo(462 + X, 1120 + Y, 486 + X, 1220 + Y);
  ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.strokeStyle = rgba(PAL.copperLight, .55); ctx.stroke();
  // base shadow on the counter
  ctx.fillStyle = rgba(PAL.clockRim, .35);
  ctx.beginPath(); ctx.ellipse(560 + X, 1252 + Y, 110, 10, 0, 0, 7); ctx.fill();
  ctx.restore();
}
// ---------- steam: slow curls rising from the kettle lid + spout ----------
// Wisps are drawn per-frame (phase drifts with t), so the steam truly moves.
function drawSteam(t, cx, cy) {
  const a = ss(seg(t, 8, 14)) * (.3 + .2 * ss(seg(t, 20, 40)));
  if (a <= 0) return;
  ctx.save(); ctx.lineCap = 'round';
  const wisps = [
    { x0: 560, y0: 940, h: 240, amp: 26, ph: 0.0, w: 11 },
    { x0: 620, y0: 950, h: 200, amp: 20, ph: 2.1, w: 9 },
    { x0: 730, y0: 960, h: 180, amp: 18, ph: 4.2, w: 8 },
  ];
  for (const w of wisps) {
    ctx.beginPath();
    for (let i = 0; i <= 24; i++) {
      const s = i / 24, y = w.y0 + cy - s * w.h;
      const x = w.x0 - cx + Math.sin(s * 5.2 + t * .55 + w.ph) * w.amp * s + Math.sin(t * .3 + w.ph) * 6;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.strokeStyle = `rgba(255,255,255,${(a * .8).toFixed(3)})`;
    ctx.lineWidth = w.w; ctx.stroke();
    ctx.strokeStyle = `rgba(230,225,210,${(a * .5).toFixed(3)})`;
    ctx.lineWidth = w.w * .45; ctx.stroke();
  }
  ctx.restore();
}
// ---------- teacup: cream cup on a saucer, amber tea filling 30–45 s ----------
function drawCup(t, cx, cy) {
  const p = ss(seg(t, 1.0, 3.0)); if (p <= 0) return;
  const X = 760 - cx, Y = 1340 + cy;
  ctx.save(); ctx.globalAlpha = p;
  // saucer
  ctx.fillStyle = rgba(PAL.cup, .97);
  ctx.beginPath(); ctx.ellipse(X + 90, Y + 172, 105, 16, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.cupBand, .8); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(X + 90, Y + 172, 105, 16, 0, 0, 7); ctx.stroke();
  // cup body
  ctx.fillStyle = rgba(PAL.cup, .97);
  ctx.beginPath();
  ctx.moveTo(X + 10, Y); ctx.lineTo(X + 170, Y);
  ctx.quadraticCurveTo(X + 165, Y + 120, X + 145, Y + 160);
  ctx.lineTo(X + 35, Y + 160);
  ctx.quadraticCurveTo(X + 15, Y + 120, X + 10, Y);
  ctx.closePath(); ctx.fill();
  // sage band
  ctx.fillStyle = rgba(PAL.cupBand, .85);
  ctx.fillRect(X + 12, Y + 118, 156, 14);
  // handle
  ctx.beginPath(); ctx.arc(X + 178, Y + 70, 34, -Math.PI / 2, Math.PI / 2);
  ctx.lineWidth = 10; ctx.strokeStyle = rgba(PAL.cup, .97); ctx.stroke();
  // amber tea: level rises 30–45 s
  const fill = ss(seg(t, 30, 45));
  if (fill > 0) {
    const top = Y + 14, bot = Y + 112, h = (bot - top) * fill;
    ctx.save();
    ctx.beginPath(); ctx.rect(X + 14, top, 152, bot - top); ctx.clip();
    const g = ctx.createLinearGradient(0, top, 0, bot);
    g.addColorStop(0, rgba(PAL.tea, .95)); g.addColorStop(1, rgba(PAL.teaDark, .95));
    ctx.fillStyle = g; ctx.fillRect(X + 14, bot - h, 152, h);
    ctx.restore();
  }
  // small steam wisp from the cup once the tea is in
  const ca = ss(seg(t, 36, 42)) * .45;
  if (ca > 0) {
    ctx.beginPath();
    for (let i = 0; i <= 16; i++) {
      const s = i / 16, y = Y - s * 90;
      const x = X + 90 + Math.sin(s * 4.5 + t * .7) * 12 * s;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.strokeStyle = `rgba(255,255,255,${ca.toFixed(3)})`;
    ctx.lineWidth = 7; ctx.stroke();
  }
  ctx.restore();
}
// ---------- open book: flat page quads (film 3 lesson — big surfaces are
// gradient rects/polygons, never wide leaf-profile strokes, which blob) ----------
function drawBook(t, cx, cy) {
  const p = ss(seg(t, 1.0, 3.0)); if (p <= 0) return;
  const X = 90 - cx, Y = 1340 + cy;
  ctx.save(); ctx.globalAlpha = p;
  // cover: sage, slightly larger than the pages
  ctx.fillStyle = rgba(PAL.bookCover, .95);
  ctx.beginPath();
  ctx.moveTo(X - 8, Y + 8); ctx.lineTo(X + 348, Y + 8);
  ctx.lineTo(X + 356, Y + 172); ctx.lineTo(X - 8, Y + 172);
  ctx.closePath(); ctx.fill();
  // left page
  const g1 = ctx.createLinearGradient(X, Y, X, Y + 160);
  g1.addColorStop(0, rgba(PAL.bookPage, .97)); g1.addColorStop(1, rgba('#efe6d0', .97));
  ctx.fillStyle = g1;
  ctx.beginPath();
  ctx.moveTo(X, Y + 16); ctx.lineTo(X + 168, Y + 6);
  ctx.lineTo(X + 168, Y + 158); ctx.lineTo(X, Y + 164);
  ctx.closePath(); ctx.fill();
  // right page
  ctx.fillStyle = g1;
  ctx.beginPath();
  ctx.moveTo(X + 172, Y + 6); ctx.lineTo(X + 340, Y + 16);
  ctx.lineTo(X + 340, Y + 164); ctx.lineTo(X + 172, Y + 158);
  ctx.closePath(); ctx.fill();
  // spine + text lines
  ctx.strokeStyle = rgba(PAL.bookLine, .9); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(X + 170, Y + 6); ctx.lineTo(X + 170, Y + 160); ctx.stroke();
  ctx.lineWidth = 2; ctx.strokeStyle = rgba(PAL.bookLine, .55);
  for (const yy of [52, 84, 116]) {
    ctx.beginPath(); ctx.moveTo(X + 24, Y + yy); ctx.lineTo(X + 148, Y + yy - 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(X + 192, Y + yy - 4); ctx.lineTo(X + 316, Y + yy); ctx.stroke();
  }
  ctx.restore();
}
// ---------- honey jar: rounded amber jar with lid, clear of the cup handle ----------
function drawHoneyJar(t, cx, cy) {
  const p = ss(seg(t, 1.4, 3.4)); if (p <= 0) return;
  const X = 978 - cx, Y = 1390 + cy;
  ctx.save(); ctx.globalAlpha = p;
  // lid
  ctx.fillStyle = rgba(PAL.honeyDark, .97);
  ctx.fillRect(X + 6, Y, 52, 16);
  // jar body: amber gradient, rounded corners
  const g = ctx.createLinearGradient(X, Y, X + 64, Y);
  g.addColorStop(0, rgba(PAL.honey, .97)); g.addColorStop(.5, rgba('#e8b34a', .97)); g.addColorStop(1, rgba(PAL.honeyDark, .97));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(X + 12, Y + 16);
  ctx.lineTo(X + 52, Y + 16);
  ctx.quadraticCurveTo(X + 64, Y + 16, X + 64, Y + 34);
  ctx.lineTo(X + 64, Y + 96);
  ctx.quadraticCurveTo(X + 64, Y + 118, X + 42, Y + 118);
  ctx.lineTo(X + 22, Y + 118);
  ctx.quadraticCurveTo(X, Y + 118, X, Y + 96);
  ctx.lineTo(X, Y + 34);
  ctx.quadraticCurveTo(X, Y + 16, X + 12, Y + 16);
  ctx.closePath(); ctx.fill();
  // glass highlight
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.fillRect(X + 10, Y + 30, 8, 72);
  ctx.restore();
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
// ---------- mono label: SLOW · SMOOTH · FAST, 31–40.5 s (between notes) ----------
// It sits in the wall band at y 645 — no note shows in that window, so nothing
// strikes through it (film 12 lesson: keep labels out of other objects' way).
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 31.0, 32.0)) * (1 - ss(seg(t, 39.5, 40.5))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.fillText('SLOW · SMOOTH · FAST', 540 - cx, 645 + cy);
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
  // times, never overlapping. Anchors point at the kettle, the steam, the
  // cup, and the window in turn.
  note(t, 7.0, 14.0, 560 - cx, 950 + cy, 540, 645, 'rushing makes you slower', { align: 'center' });
  note(t, 14.0, 20.0, 620 - cx, 820 + cy, 540, 645, 'it takes its time', { align: 'center' });
  note(t, 24.0, 30.0, 850 - cx, 1400 + cy, 540, 645, 'one degree at a time', { align: 'center' });
  note(t, 41.0, 47.0, 700 - cx, 320 + cy, 540, 645, 'a calm morning wins', { align: 'center' });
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
  drawClock(t, cx, cy);
  drawObj('chair', t, cx, cy);
  drawKettle(t, cx, cy);
  drawSteam(t, cx, cy);
  drawBook(t, cx, cy);
  drawObj('spoon', t, cx, cy);
  drawHoneyJar(t, cx, cy);
  drawCup(t, cx, cy);
  drawMotes(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
