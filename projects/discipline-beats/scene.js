// Discipline Beats Motivation — film 11 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE alarm clock on a bedside table at 5 AM, tracked the whole film. The
// room starts dark navy pre-dawn; the clock rings, a hand answers it, the
// routine ticks off one box at a time, and the window lightens to pale dawn
// as the day is won. Palette: cold navy pre-dawn + pale blue-grey dawn; the
// ONLY warm element is the amber lamp glow (and the clock face it lights).
// No gold wash, no garden, no forest, no leaves. Technique is still Watercolor
// Brush (translucent strokes, dry-brush, hand notes, parallax layers,
// painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: window + bed + table + lamp +
// clock + checklist + shoes. LESSON from film 8: mid-layer parallax (0.55)
// shifts objects toward centre — objects beside the focus live on the MAIN
// layer (or much wider world-x). Camera nearly fixed, tiny drift only.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 5.213, "It's five in the morning. The alarm is ringing, and every part of you wants to stay in bed."],
  ['v02', 7.0, 4.71, "Motivation would wait for a better mood. Discipline doesn't ask how you feel."],
  ['v03', 14.0, 4.871, "You don't need to feel like it. You only need to answer the alarm — one small yes."],
  ['v04', 20.0, 4.409, 'Stand up. Feet on the cold floor. Glass of water. Shoes by the door.'],
  ['v05', 27.0, 4.367, "The routine carries you on the days your feelings won't. That's what it's for."],
  ['v06', 34.5, 6.229, 'Yesterday you kept the promise. Today you keep it again — and that is how trust in yourself is built.'],
  ['v07', 41.5, 5.264, 'Nobody claps for a quiet morning. But the person you become is built in these hours.'],
  ['v08', 49.0, 4.407, 'Discipline beats motivation. Get up — the day is already yours.'],
];
window.VO = VO;
// Alarm rings from ~1.2 s until the hand silences it at ~15.5 s. Checklist
// boxes tick: UP ~16 s, WATER ~24 s, SHOES ~26 s, OUT ~37 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 1.2, type: 'bell' }, { t: 2.2, type: 'bell' }, { t: 3.2, type: 'bell' },
  { t: 4.2, type: 'bell' }, { t: 5.2, type: 'bell' }, { t: 6.2, type: 'bell' },
  { t: 7.2, type: 'bell' }, { t: 8.2, type: 'bell' }, { t: 9.2, type: 'bell' },
  { t: 10.2, type: 'bell' }, { t: 11.2, type: 'bell' }, { t: 12.2, type: 'bell' },
  { t: 13.2, type: 'bell' }, { t: 14.2, type: 'bell' },
  { t: 5.5, type: 'pencil' }, { t: 10.0, type: 'brush', d: 2.0 },
  { t: 14.0, type: 'pencil' }, { t: 15.5, type: 'tap' },
  { t: 16.0, type: 'tick' }, { t: 17.0, type: 'brush', d: 2.0 },
  { t: 20.5, type: 'step' }, { t: 21.5, type: 'step' },
  { t: 23.0, type: 'pour' }, { t: 23.0, type: 'brush', d: 2.0 },
  { t: 24.0, type: 'clink' }, { t: 24.0, type: 'tick' },
  { t: 26.0, type: 'tick' }, { t: 27.0, type: 'pencil' },
  { t: 30.0, type: 'birds' }, { t: 30.0, type: 'brush', d: 2.0 },
  { t: 37.0, type: 'tick' }, { t: 38.0, type: 'brush', d: 2.4 },
  { t: 41.0, type: 'pencil' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: cold navy pre-dawn + pale dawn + ONE amber lamp glow ----------
const PAL = {
  wallTop: '#1c2b3e', wallLow: '#2c4258', floorTop: '#2e2a28', floorLow: '#241f1e',
  skyNightTop: '#141f2c', skyNightLow: '#1e2c3c',
  skyDawnTop: '#aebfce', skyDawnLow: '#c9d6df',
  moon: '#e8eef2', star: '#dfe9f0',
  frame: '#3a2f28', frameEdge: '#54463a',
  bedBase: '#41586e', bedDark: '#2c3f55', blanket: '#4a6379', blanketFold: '#5f7a92',
  pillow: '#c3ced6', pillowShade: '#9fb0bd',
  table: '#4a3a2e', tableDark: '#382b21', tableEdge: '#5d4b3a',
  lampBase: '#2e2a26', shade: '#ffb347', shadeDark: '#e8963a', glow: '#ffb347',
  clockFace: '#f2ead8', clockRim: '#2e2a26', clockBell: '#3a3f45', clockHand: '#1e2c3a',
  glass: '#b9c9d6', water: '#7fa3b8',
  card: '#e6e2d6', cardEdge: '#b9b2a2', tick: '#2e6b4f',
  slipper: '#5a4a3e', shoe: '#3d4a58', shoeSole: '#c9c2b4',
  rug: '#4a423c', rugEdge: '#5d534a',
  skin: '#c99b7a', sleeve: '#2a3a4d',
  ink: '#1e2c3a', note: '#8fa8bc', mono: '#7d93a6',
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
const STARS = [];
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

// dawn factor: 0 at night, 1 at full pale dawn (8–45 s)
const dawn = t => ss(seg(t, 8, 45));
// alarm is ringing between 1.2 s and the hand press at 15.5 s
const ringing = t => (t >= 1.2 && t < 15.5) ? 1 : 0;

function build() {
  withSeed(41, () => {
    for (let i = 0; i < 10; i++) STARS.push({ x: rnd(270, 810), y: rnd(180, 560), r: rnd(1.5, 3), a: rnd(.5, .9) });
    for (let i = 0; i < 8; i++) MOTES.push({ x: rnd(600, 780), y: rnd(1000, 1230), r: rnd(1.5, 3), ph: rnd(0, 6.28), sp: rnd(4, 10), a: rnd(.3, .6) });
  });
  // ---- main: bed, bottom-left (origin at the bed's top-left corner) ----
  // The bed must read against the navy wall: base + blanket are lighter than
  // the wall, with a headboard so the bed is a bed, not a floating pillow.
  addObj('bed', 'main', 40, 1420, 0.6, 2.8, L => {
    S(L, qcurve(45, -95, 45, 0, 0, 6), 16, PAL.bedBase, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(45, -95, 45, 0, 0, 6), 5, PAL.bedDark, { prof: 'even', nb: 0, a: .5 });
    S(L, qcurve(0, 40, 560, 40, -8, 14), 34, PAL.bedBase, { prof: 'even', nb: 4, a: .95 });
    S(L, qcurve(0, 40, 560, 40, -8, 14), 8, PAL.bedDark, { prof: 'even', nb: 0, a: .5 });
    // pillow, left end
    S(L, qcurve(30, 10, 210, 10, -14, 10), 34, PAL.pillow, { prof: 'leaf', nb: 3, a: .9 });
    S(L, qcurve(40, 26, 200, 26, -8, 10), 6, PAL.pillowShade, { prof: 'even', nb: 0, a: .5 });
    // folded blanket, right two-thirds
    S(L, qcurve(230, 30, 560, 30, -6, 12), 34, PAL.blanket, { prof: 'even', nb: 4, a: .95 });
    S(L, qcurve(230, 8, 560, 8, -6, 12), 8, PAL.blanketFold, { prof: 'even', nb: 0, a: .7 });
    S(L, qcurve(240, 60, 550, 60, 4, 12), 5, PAL.blanketFold, { prof: 'even', nb: 0, a: .4 });
  });
  // ---- main: bedside table (origin at the table top-left) ----
  addObj('table', 'main', 620, 1230, 0.7, 2.9, L => {
    S(L, qcurve(0, 0, 390, 0, 0, 10), 22, PAL.table, { prof: 'even', nb: 3, a: .96 });
    S(L, qcurve(0, 12, 390, 12, 0, 10), 5, PAL.tableEdge, { prof: 'even', nb: 0, a: .7 });
    S(L, qcurve(20, 30, 370, 30, 0, 10), 4, PAL.tableDark, { prof: 'even', nb: 0, a: .6 });
    S(L, qcurve(20, 26, 20, 330, 0, 8), 16, PAL.table, { prof: 'even', nb: 2, a: .95 });
    S(L, qcurve(370, 26, 370, 330, 0, 8), 16, PAL.table, { prof: 'even', nb: 2, a: .95 });
    S(L, qcurve(30, 120, 360, 120, 0, 10), 3, PAL.tableDark, { prof: 'even', nb: 0, a: .5 });
  });
  // ---- main: bedside lamp (origin at the lamp base on the table) ----
  addObj('lamp', 'main', 680, 1215, 0.8, 3.0, L => {
    S(L, qcurve(0, 0, 0, -70, 0, 6), 9, PAL.lampBase, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(-34, -70, 34, -70, 0, 6), 8, PAL.lampBase, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-52, -150, 52, -150, 0, 8), 10, PAL.shadeDark, { prof: 'even', nb: 2, a: .9 });
    S(L, qcurve(-38, -88, 38, -88, 0, 8), 10, PAL.shade, { prof: 'even', nb: 2, a: .95 });
    S(L, qcurve(-52, -150, -38, -88, 0, 6), 6, PAL.shade, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(52, -150, 38, -88, 0, 6), 6, PAL.shade, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-52, -150, 52, -150, 0, 8), 4, PAL.shadeDark, { prof: 'even', nb: 0, a: .6 });
  });
  // ---- main: checklist card on the left wall — drawn live in drawChecklist
  // (fill + border + rows + ticks), so the fill never covers the strokes.
  // ---- main: slippers on the floor by the bed ----
  addObj('slippers', 'main', 330, 1660, 1.0, 3.0, L => {
    S(L, qcurve(-70, 0, 40, 0, -16, 8), 26, PAL.slipper, { prof: 'leaf', nb: 3, a: .92 });
    S(L, qcurve(-40, 44, 70, 44, -16, 8), 26, PAL.slipper, { prof: 'leaf', nb: 3, a: .92 });
    S(L, qcurve(-70, -6, 40, -6, -14, 8), 5, PAL.shoeSole, { prof: 'even', nb: 0, a: .5 });
  });
  // ---- main: running shoes on the rug, bottom-right ----
  addObj('shoes', 'main', 860, 1720, 24.0, 26.0, L => {
    S(L, qcurve(-90, 0, 30, 0, -10, 8), 30, PAL.shoe, { prof: 'leaf', nb: 3, a: .95 });
    S(L, qcurve(-60, 40, 60, 40, -10, 8), 30, PAL.shoe, { prof: 'leaf', nb: 3, a: .95 });
    S(L, qcurve(-90, 8, 30, 8, -8, 8), 6, PAL.shoeSole, { prof: 'even', nb: 0, a: .7 });
    S(L, qcurve(-60, 48, 60, 48, -8, 8), 6, PAL.shoeSole, { prof: 'even', nb: 0, a: .7 });
  });
  // ---- main: rug under the shoes (flat shape, not a stroke) ----
  addObj('rug', 'main', 830, 1780, 0.8, 2.8, L => {
    S(L, qcurve(-260, 0, 260, 0, -26, 12), 46, PAL.rug, { prof: 'leaf', nb: 5, a: .85 });
    S(L, qcurve(-240, -8, 240, -8, -22, 12), 5, PAL.rugEdge, { prof: 'even', nb: 0, a: .7 });
  });
  window.PL_COUNTS = { far: 12, mid: 0, main: 30, fg: 1, motes: 8, notes: 4, streak: 1, totalObjects: 56 };
}

// ---------- room: wall + floor as flat gradient rects (film 3 lesson) ----------
function drawRoom(t) {
  const g = ctx.createLinearGradient(0, 0, 0, 1560);
  g.addColorStop(0, rgba(PAL.wallTop, .96)); g.addColorStop(1, rgba(PAL.wallLow, .96));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1560);
  const f = ctx.createLinearGradient(0, 1560, 0, H);
  f.addColorStop(0, rgba(PAL.floorTop, .96)); f.addColorStop(1, rgba(PAL.floorLow, .96));
  ctx.fillStyle = f; ctx.fillRect(0, 1560, W, H - 1560);
  ctx.fillStyle = rgba(PAL.floorTop, .9); ctx.fillRect(0, 1554, W, 8);
  // dawn light washes the wall a touch paler as the morning comes
  const d = dawn(t);
  if (d > 0) { ctx.fillStyle = rgba(PAL.skyDawnLow, d * .16); ctx.fillRect(0, 0, W, 1560); }
}
// ---------- window: night sky fading to pale dawn (live, clipped to the frame) ----------
function drawWindow(t, cx, cy) {
  const d = dawn(t);
  const X0 = 240 - cx, Y0 = 150 + cy, X1 = 840 - cx, Y1 = 640 + cy;
  ctx.save();
  ctx.beginPath(); ctx.rect(X0, Y0, X1 - X0, Y1 - Y0); ctx.clip();
  const g = ctx.createLinearGradient(0, Y0, 0, Y1);
  g.addColorStop(0, rgba(mixc(PAL.skyNightTop, PAL.skyDawnTop, d), .97));
  g.addColorStop(1, rgba(mixc(PAL.skyNightLow, PAL.skyDawnLow, d), .97));
  ctx.fillStyle = g; ctx.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  // stars, fading out as dawn comes
  const sa = 1 - ss(seg(t, 8, 22));
  if (sa > 0) {
    ctx.fillStyle = rgba(PAL.star, sa);
    for (const s of STARS) { ctx.globalAlpha = s.a * sa; ctx.beginPath(); ctx.arc(s.x - cx * .25, s.y + cy * .25, s.r, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  // moon, upper-left of the window, fading by ~25 s
  const ma = 1 - ss(seg(t, 10, 25));
  if (ma > 0) {
    ctx.globalAlpha = ma * .95;
    ctx.beginPath(); ctx.arc(350 - cx * .25, 280 + cy * .25, 34, 0, 7); ctx.fillStyle = PAL.moon; ctx.fill();
    ctx.beginPath(); ctx.arc(338 - cx * .25, 272 + cy * .25, 28, 0, 7); ctx.fillStyle = rgba(mixc(PAL.skyNightTop, PAL.skyDawnTop, d), .5); ctx.fill();
    ctx.globalAlpha = 1;
  }
  // pale dawn sun glow, low in the window, growing with the dawn
  if (d > 0) {
    const gx = 700 - cx * .25, gy = 600 + cy * .25;
    const halo = ctx.createRadialGradient(gx, gy, 10, gx, gy, 260);
    halo.addColorStop(0, rgba('#f5edd8', .5 * d)); halo.addColorStop(1, rgba('#f5edd8', 0));
    ctx.fillStyle = halo; ctx.fillRect(gx - 260, gy - 260, 520, 520);
  }
  ctx.restore();
  // frame: four bars + cross, painted strokes (flat rects would read as a poster)
  const p = ss(seg(t, 0.5, 2.5)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  ctx.fillStyle = rgba(PAL.frame, .97);
  ctx.fillRect(X0 - 14, Y0 - 14, X1 - X0 + 28, 16);
  ctx.fillRect(X0 - 14, Y1 - 2, X1 - X0 + 28, 16);
  ctx.fillRect(X0 - 14, Y0 - 14, 16, Y1 - Y0 + 28);
  ctx.fillRect(X1 - 2, Y0 - 14, 16, Y1 - Y0 + 28);
  ctx.fillStyle = rgba(PAL.frame, .9);
  ctx.fillRect((X0 + X1) / 2 - 6, Y0, 12, Y1 - Y0);
  ctx.fillRect(X0, (Y0 + Y1) / 2 - 6, X1 - X0, 12);
  ctx.strokeStyle = rgba(PAL.frameEdge, .7); ctx.lineWidth = 2;
  ctx.strokeRect(X0 - 14, Y0 - 14, X1 - X0 + 28, Y1 - Y0 + 28);
  ctx.restore();
}
// ---------- lamp glow: the ONLY warm light in the room ----------
function drawLampGlow(t, cx, cy) {
  const p = ss(seg(t, 0.8, 3.0)); if (p <= 0) return;
  const X = 680 - cx, Y = 1080 + cy;
  const flick = .45 + .06 * Math.sin(t * 1.3) + .04 * Math.sin(t * 3.7);
  const halo = ctx.createRadialGradient(X, Y, 10, X, Y, 300);
  halo.addColorStop(0, rgba(PAL.glow, flick * p)); halo.addColorStop(.55, rgba(PAL.glow, flick * .28 * p)); halo.addColorStop(1, rgba(PAL.glow, 0));
  ctx.save(); ctx.fillStyle = halo; ctx.fillRect(X - 300, Y - 300, 600, 600); ctx.restore();
  // the shade itself: a filled amber trapezoid, so it reads as a glowing
  // lamp shade, not an outline bucket (the outline strokes paint over it)
  ctx.save(); ctx.globalAlpha = p;
  ctx.beginPath();
  ctx.moveTo(X - 52, Y - 42); ctx.lineTo(X + 52, Y - 42); ctx.lineTo(X + 38, Y + 20); ctx.lineTo(X - 38, Y + 20); ctx.closePath();
  ctx.fillStyle = rgba(PAL.shade, .8); ctx.fill();
  ctx.restore();
}
// ---------- the alarm clock: live-drawn (hands move, bells shake while ringing) ----------
function drawClock(t, cx, cy) {
  const p = ss(seg(t, 0.6, 2.6)); if (p <= 0) return;
  const X = 830 - cx, Y = 1115 + cy, R = 95;
  ctx.save(); ctx.globalAlpha = p;
  // warm face glow behind the clock (the lamp lights it)
  const halo = ctx.createRadialGradient(X, Y, 10, X, Y, 190);
  halo.addColorStop(0, rgba(PAL.glow, .3)); halo.addColorStop(1, rgba(PAL.glow, 0));
  ctx.fillStyle = halo; ctx.fillRect(X - 190, Y - 190, 380, 380);
  const shake = ringing(t) ? Math.sin(t * 26) * .06 : 0;
  // legs
  ctx.strokeStyle = PAL.clockRim; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(X - 55, Y + 82); ctx.lineTo(X - 78, Y + 118); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(X + 55, Y + 82); ctx.lineTo(X + 78, Y + 118); ctx.stroke();
  // bells (shake while ringing)
  ctx.save(); ctx.translate(X, Y - R - 8); ctx.rotate(shake);
  ctx.beginPath(); ctx.arc(-52, -8, 34, Math.PI, 0); ctx.fillStyle = PAL.clockBell; ctx.fill();
  ctx.beginPath(); ctx.arc(52, -8, 34, Math.PI, 0); ctx.fill();
  ctx.restore();
  // hammer between the bells
  ctx.save(); ctx.translate(X, Y - R - 14); ctx.rotate(ringing(t) ? Math.sin(t * 26) * .35 : 0);
  ctx.strokeStyle = PAL.clockRim; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -26); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -30, 7, 0, 7); ctx.fillStyle = PAL.clockRim; ctx.fill();
  ctx.restore();
  // alarm button on top
  ctx.fillStyle = PAL.clockRim; ctx.fillRect(X - 12, Y - R - 34, 24, 12);
  // face
  ctx.beginPath(); ctx.arc(X, Y, R, 0, 7); ctx.fillStyle = PAL.clockFace; ctx.fill();
  ctx.lineWidth = 8; ctx.strokeStyle = PAL.clockRim; ctx.stroke();
  // tick marks
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    ctx.beginPath();
    ctx.moveTo(X + Math.sin(a) * (R - 12), Y - Math.cos(a) * (R - 12));
    ctx.lineTo(X + Math.sin(a) * (R - 22), Y - Math.cos(a) * (R - 22));
    ctx.lineWidth = i % 3 === 0 ? 5 : 3; ctx.strokeStyle = PAL.clockHand; ctx.stroke();
  }
  // hands: 4:59 at t=0 → 5:02 at t=60 (minute hand creeps, hour hand barely moves)
  const minA = lerp(-6, 12, t / 60) * Math.PI / 180;
  const hrA = lerp(150, 151, t / 60) * Math.PI / 180;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + Math.sin(hrA) * 52, Y - Math.cos(hrA) * 52);
  ctx.lineWidth = 8; ctx.strokeStyle = PAL.clockHand; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + Math.sin(minA) * 74, Y - Math.cos(minA) * 74);
  ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.arc(X, Y, 7, 0, 7); ctx.fillStyle = PAL.clockHand; ctx.fill();
  // second hand, thin and quiet
  const secA = (t % 60) / 60 * Math.PI * 2;
  ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + Math.sin(secA) * 80, Y - Math.cos(secA) * 80);
  ctx.lineWidth = 2; ctx.strokeStyle = rgba(PAL.clockHand, .6); ctx.stroke();
  ctx.restore();
}
// ---------- the hand that answers the alarm (stylised: sleeve + palm + finger) ----------
function drawHand(t, cx, cy) {
  // reaches in 14–15.5 s, presses the button, retracts by 17.5 s
  const inn = ss(seg(t, 14.0, 15.5)), out = ss(seg(t, 16.5, 17.5));
  const p = inn * (1 - out); if (p <= 0) return;
  const X = lerp(1150, 830, p) - cx, Y = 1010 + cy;
  ctx.save(); ctx.globalAlpha = p;
  // sleeve from the right edge
  ctx.fillStyle = PAL.sleeve;
  ctx.beginPath(); ctx.roundRect(X + 30, Y - 34, 260, 68, 30); ctx.fill();
  // palm
  ctx.beginPath(); ctx.ellipse(X, Y, 42, 46, 0, 0, 7); ctx.fillStyle = PAL.skin; ctx.fill();
  // index finger pressing down onto the button
  ctx.beginPath(); ctx.roundRect(X - 12, Y + 18, 24, 52, 12); ctx.fill();
  // thumb hint
  ctx.beginPath(); ctx.ellipse(X - 38, Y + 8, 16, 26, .5, 0, 7); ctx.fill();
  ctx.restore();
}
// ---------- glass of water on the table: fills at ~23 s ----------
function drawGlass(t, cx, cy) {
  const p = ss(seg(t, 0.9, 2.9)); if (p <= 0) return;
  const X = 960 - cx, Y = 1170 + cy;
  ctx.save(); ctx.globalAlpha = p;
  const fill = ss(seg(t, 23.0, 24.5));
  if (fill > 0) {
    ctx.fillStyle = rgba(PAL.water, .85 * fill);
    ctx.fillRect(X - 24, Y + 26 - 44 * fill, 48, 44 * fill);
  }
  ctx.strokeStyle = rgba(PAL.glass, .95); ctx.lineWidth = 4; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(X - 26, Y - 26); ctx.lineTo(X - 20, Y + 28); ctx.lineTo(X + 20, Y + 28); ctx.lineTo(X + 26, Y - 26); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(X - 26, Y - 26); ctx.lineTo(X + 26, Y - 26); ctx.stroke();
  ctx.restore();
}
// ---------- checklist card: rows + ticks appearing one by one ----------
const CHECKS = [
  ['UP', 16.0], ['WATER', 24.0], ['SHOES', 26.0], ['OUT', 37.0],
];
function drawChecklist(t, cx, cy) {
  const p = ss(seg(t, 0.9, 3.1)); if (p <= 0) return;
  const X = 60 - cx, Y = 800 + cy;
  ctx.save(); ctx.globalAlpha = p;
  ctx.fillStyle = rgba(PAL.card, .94); ctx.fillRect(X, Y, 360, 280);
  ctx.strokeStyle = rgba(PAL.cardEdge, .8); ctx.lineWidth = 3; ctx.strokeRect(X, Y, 360, 280);
  // divider lines between the rows (rows at Y+78/144/210/276)
  ctx.strokeStyle = rgba(PAL.cardEdge, .45); ctx.lineWidth = 2;
  for (const ry of [44, 111, 177, 243]) {
    ctx.beginPath(); ctx.moveTo(X + 20, Y + ry); ctx.lineTo(X + 340, Y + ry); ctx.stroke();
  }
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.fillText('TODAY', X + 24, Y + 34);
  ctx.font = '500 30px Caveat'; ctx.fillStyle = rgba(PAL.note, .95);
  CHECKS.forEach(([label, tt], i) => {
    const ry = Y + 78 + i * 66;
    ctx.strokeStyle = rgba(PAL.mono, .85); ctx.lineWidth = 3;
    ctx.strokeRect(X + 24, ry - 16, 32, 32);
    ctx.fillText(label, X + 76, ry);
    const tk = ss(seg(t, tt, tt + .5));
    if (tk > 0) {
      ctx.save(); ctx.globalAlpha = tk; ctx.strokeStyle = PAL.tick; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(X + 28, ry); ctx.lineTo(X + 38, ry + 10); ctx.lineTo(X + 52, ry - 12); ctx.stroke();
      ctx.restore();
    }
  });
  ctx.restore();
  // streak label under the card
  const sp = ss(seg(t, 35.0, 36.0)); if (sp > 0) {
    ctx.save(); ctx.globalAlpha = sp; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
    ctx.fillText('STREAK · 214 DAYS', X, Y + 322);
    ctx.restore();
  }
}
// ---------- dust motes drifting in the lamp glow ----------
function drawMotes(t, cx, cy) {
  ctx.save();
  for (const m of MOTES) {
    const y = m.y + Math.sin(t * .4 + m.ph) * 12 + cy;
    const x = m.x + Math.sin(t * .25 + m.ph) * 10 - cx;
    ctx.globalAlpha = m.a * (.6 + .4 * Math.sin(t * .8 + m.ph));
    ctx.beginPath(); ctx.arc(x, y, m.r, 0, 7); ctx.fillStyle = PAL.glow; ctx.fill();
  }
  ctx.restore();
}

// ---------- annotations: hand notes in pale slate-blue, max 4 ----------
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
// ---- live: table front panel (a flat rect, so the side table has a body) ----
function drawTableFront(t, cx, cy) {
  const p = ss(seg(t, 1.6, 3.5)); if (p <= 0) return;
  const X = 620 - cx, Y = 1230 + cy;
  ctx.save(); ctx.globalAlpha = p;
  ctx.fillStyle = rgba('#4a3a2e', .92); ctx.fillRect(X + 22, Y + 28, 348, 164);
  ctx.strokeStyle = rgba(PAL.tableDark, .8); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(X + 22, Y + 100); ctx.lineTo(X + 370, Y + 100); ctx.stroke();
  ctx.beginPath(); ctx.arc(X + 196, Y + 64, 7, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

function drawNotes(t, cx, cy) {
  note(t, 5.5, 12.0, 830, 1010, 560, 700, 'motivation fades');
  note(t, 14.0, 20.0, 830, 1010, 620, 920, 'one small yes');
  note(t, 27.0, 34.0, 240, 940, 120, 700, 'the routine carries you');
  note(t, 41.0, 47.0, 240, 1122, 560, 700, 'trust, kept daily');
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
  drawLampGlow(t, cx, cy);
  drawObj('bed', t, cx, cy);
  drawObj('rug', t, cx, cy);
  drawObj('slippers', t, cx, cy);
  drawObj('shoes', t, cx, cy);
  drawObj('table', t, cx, cy);
  drawTableFront(t, cx, cy);
  drawObj('lamp', t, cx, cy);
  drawClock(t, cx, cy);
  drawHand(t, cx, cy);
  drawGlass(t, cx, cy);
  drawChecklist(t, cx, cy);
  drawMotes(t, cx, cy);
  drawNotes(t, cx, cy);
}
