// Your Past Doesn't Define You — film 12 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE old photograph in a frame on a desk, tracked the whole film. The film
// starts in faded sepia — the old photograph, the letters, the whole room
// brown with age — and colour blooms in as a new photograph slides in beside
// it and the morning light grows. Palette: faded sepia blooming into warm
// cream + morning blue; the ONLY vivid colour is the new photograph (sky
// blue + red jacket). No gold wash, no garden, no forest, no leaves.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: window + desk + two photographs +
// letters + blank page + pencil. LESSON from film 8: mid-layer parallax
// (0.55) shifts objects toward centre — objects beside the focus live on the
// MAIN layer (or much wider world-x). Camera nearly fixed, tiny drift only.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 3.754, 'Look at this old photograph. The person in it is not you anymore.'],
  ['v02', 7.0, 5.525, 'That version of you made mistakes, missed chances, believed things that are no longer true.'],
  ['v03', 14.0, 5.28, 'But a photograph is a frozen second. It cannot tell you who you are allowed to become.'],
  ['v04', 20.0, 5.483, 'Your past is a chapter, not the whole book — and the page you are on now is still blank.'],
  ['v05', 27.0, 4.215, 'You do not have to carry every old version of yourself into today with you.'],
  ['v06', 34.5, 4.984, 'Put the old frame down. Pick up the pen. The next chapter is yours to write.'],
  ['v07', 41.5, 2.616, "The lessons stay. The labels don't have to."],
  ['v08', 49.0, 2.384, "Your past doesn't define you. You do."],
];
window.VO = VO;
// New photograph slides in ~24 s and settles ~25.5 s. Sepia overlay fades
// 27–45 s. Handwriting appears on the blank page ~38 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 7.0, type: 'pencil' }, { t: 8.0, type: 'paper' },
  { t: 10.0, type: 'brush', d: 2.0 },
  { t: 14.0, type: 'pencil' },
  { t: 17.0, type: 'brush', d: 2.0 },
  { t: 24.0, type: 'swish' }, { t: 24.0, type: 'brush', d: 2.0 },
  { t: 25.5, type: 'thud' },
  { t: 27.0, type: 'pencil' },
  { t: 30.0, type: 'birds' }, { t: 30.0, type: 'brush', d: 2.0 },
  { t: 38.0, type: 'pencil' }, { t: 38.0, type: 'brush', d: 2.4 },
  { t: 41.0, type: 'pencil' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: sepia past blooming into warm cream + morning blue ----------
const PAL = {
  wallTop: '#e9e2d2', wallLow: '#ddd2bd',
  deskTop: '#7a5a3c', deskLow: '#5d4128', deskEdge: '#8a6a48',
  skySepiaTop: '#c9b896', skySepiaLow: '#d8c9a4',
  skyTop: '#9db8d2', skyLow: '#f2e6c8',
  sun: '#f5edd8',
  frameWood: '#4a3524', frameEdge: '#6b4e33',
  sepiaBg: '#c9b489', sepiaDark: '#a98f68', sepiaInk: '#6b543a',
  photoSkyTop: '#7fb0d8', photoSkyLow: '#cfe3ef', photoGround: '#8a9a6a',
  jacket: '#c8502e', jacketDark: '#a03c20', skin: '#d9a986', hair: '#4a3524',
  letter: '#ece4d0', letterLine: '#c9bfa8', string: '#8a6f4d',
  page: '#f7f2e6', pageLine: '#d8cfb8',
  pencilWood: '#d9a05b', pencilLead: '#3a3a3a', pencilPink: '#c98a7a',
  ink: '#22303c', note: '#7d6a4d', mono: '#8a7a5e',
  sepiaWash: '#8a6f4d',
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

// colour factor: 0 in full sepia, 1 in full colour (27–45 s)
const colour = t => ss(seg(t, 27, 45));

function build() {
  withSeed(12, () => {
    for (let i = 0; i < 10; i++) MOTES.push({ x: rnd(300, 780), y: rnd(200, 560), r: rnd(1.5, 3), ph: rnd(0, 6.28), sp: rnd(4, 10), a: rnd(.3, .6) });
  });
  // ---- main: old photograph frame (origin at the frame top-left) ----
  // Outer frame 390 x 460; inner sepia photo 340 x 410.
  addObj('oldPhoto', 'main', 150, 680, 0.6, 2.8, L => {
    S(L, qcurve(0, 0, 390, 0, 0, 8), 18, PAL.frameWood, { prof: 'even', nb: 2, a: .96 });
    S(L, qcurve(0, 460, 390, 460, 0, 8), 18, PAL.frameWood, { prof: 'even', nb: 2, a: .96 });
    S(L, qcurve(0, 0, 0, 460, 0, 8), 18, PAL.frameWood, { prof: 'even', nb: 2, a: .96 });
    S(L, qcurve(390, 0, 390, 460, 0, 8), 18, PAL.frameWood, { prof: 'even', nb: 2, a: .96 });
    S(L, qcurve(0, 0, 390, 0, 0, 8), 4, PAL.frameEdge, { prof: 'even', nb: 0, a: .7 });
  });
  // ---- main: letters stack, tied with string (origin at the stack top-left) ----
  addObj('letters', 'main', 90, 1300, 1.0, 3.0, L => {
    S(L, qcurve(10, 20, 320, 10, -6, 10), 26, PAL.letter, { prof: 'leaf', nb: 3, a: .95 });
    S(L, qcurve(0, 60, 330, 50, -6, 10), 26, PAL.letter, { prof: 'leaf', nb: 3, a: .95 });
    S(L, qcurve(20, 100, 310, 90, -6, 10), 26, PAL.letter, { prof: 'leaf', nb: 3, a: .95 });
    S(L, qcurve(40, 30, 300, 22, 0, 8), 3, PAL.letterLine, { prof: 'even', nb: 0, a: .5 });
    S(L, qcurve(30, 70, 300, 62, 0, 8), 3, PAL.letterLine, { prof: 'even', nb: 0, a: .5 });
    S(L, qcurve(165, 0, 165, 120, 0, 6), 4, PAL.string, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(0, 60, 335, 60, 0, 6), 4, PAL.string, { prof: 'even', nb: 0, a: .9 });
  });
  // ---- main: blank page (origin at the page top-left) ----
  addObj('blankPage', 'main', 640, 1300, 1.2, 3.2, L => {
    S(L, qcurve(0, 0, 350, 0, 0, 8), 8, PAL.page, { prof: 'even', nb: 2, a: .96 });
    S(L, qcurve(0, 0, 0, 300, 0, 8), 8, PAL.page, { prof: 'even', nb: 2, a: .96 });
    S(L, qcurve(350, 0, 350, 300, 0, 8), 8, PAL.page, { prof: 'even', nb: 2, a: .96 });
    S(L, qcurve(0, 300, 350, 300, 0, 8), 8, PAL.page, { prof: 'even', nb: 2, a: .96 });
    S(L, qcurve(30, 60, 320, 60, 0, 8), 2, PAL.pageLine, { prof: 'even', nb: 0, a: .5 });
    S(L, qcurve(30, 110, 320, 110, 0, 8), 2, PAL.pageLine, { prof: 'even', nb: 0, a: .5 });
    S(L, qcurve(30, 160, 320, 160, 0, 8), 2, PAL.pageLine, { prof: 'even', nb: 0, a: .5 });
    S(L, qcurve(30, 210, 320, 210, 0, 8), 2, PAL.pageLine, { prof: 'even', nb: 0, a: .5 });
  });
  // ---- main: pencil lying on the desk (origin at the pencil centre) ----
  addObj('pencil', 'main', 560, 1560, 1.4, 3.4, L => {
    S(L, qcurve(-90, 30, 90, -30, 0, 8), 14, PAL.pencilWood, { prof: 'even', nb: 2, a: .95 });
    S(L, qcurve(90, -30, 118, -42, 0, 6), 12, PAL.pencilWood, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(118, -42, 132, -48, 0, 4), 6, PAL.pencilLead, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(-90, 30, -106, 36, 0, 6), 12, PAL.pencilPink, { prof: 'even', nb: 0, a: .9 });
  });
  window.PL_COUNTS = { far: 4, mid: 0, main: 30, fg: 1, motes: 10, notes: 4, mono: 1, totalObjects: 50 };
}

// ---------- room: wall + desk as flat gradient rects (film 3 lesson) ----------
function drawRoom(t) {
  const g = ctx.createLinearGradient(0, 0, 0, 1220);
  g.addColorStop(0, rgba(PAL.wallTop, .96)); g.addColorStop(1, rgba(PAL.wallLow, .96));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1220);
  const f = ctx.createLinearGradient(0, 1220, 0, H);
  f.addColorStop(0, rgba(PAL.deskTop, .96)); f.addColorStop(1, rgba(PAL.deskLow, .96));
  ctx.fillStyle = f; ctx.fillRect(0, 1220, W, H - 1220);
  ctx.fillStyle = rgba(PAL.deskEdge, .9); ctx.fillRect(0, 1214, W, 8);
}
// ---------- window: morning sky, pale sepia-grey brightening to blue ----------
function drawWindow(t, cx, cy) {
  const d = colour(t);
  const X0 = 240 - cx, Y0 = 120 + cy, X1 = 840 - cx, Y1 = 600 + cy;
  ctx.save();
  ctx.beginPath(); ctx.rect(X0, Y0, X1 - X0, Y1 - Y0); ctx.clip();
  const g = ctx.createLinearGradient(0, Y0, 0, Y1);
  g.addColorStop(0, rgba(mixc(PAL.skySepiaTop, PAL.skyTop, d), .97));
  g.addColorStop(1, rgba(mixc(PAL.skySepiaLow, PAL.skyLow, d), .97));
  ctx.fillStyle = g; ctx.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  // morning sun glow, low in the window, growing with the colour
  if (d > 0) {
    const gx = 700 - cx * .25, gy = 540 + cy * .25;
    const halo = ctx.createRadialGradient(gx, gy, 10, gx, gy, 240);
    halo.addColorStop(0, rgba(PAL.sun, .55 * d)); halo.addColorStop(1, rgba(PAL.sun, 0));
    ctx.fillStyle = halo; ctx.fillRect(gx - 240, gy - 240, 480, 480);
  }
  // two soft clouds, faint at first, clearer in colour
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
// ---------- old photograph content: sepia portrait, head bowed ----------
function drawOldPhotoContent(t, cx, cy) {
  const p = ss(seg(t, 0.6, 2.8)); if (p <= 0) return;
  const X0 = 175 - cx, Y0 = 705 + cy, X1 = 515 - cx, Y1 = 1115 + cy;
  ctx.save(); ctx.globalAlpha = p;
  ctx.beginPath(); ctx.rect(X0, Y0, X1 - X0, Y1 - Y0); ctx.clip();
  const g = ctx.createLinearGradient(0, Y0, 0, Y1);
  g.addColorStop(0, rgba(PAL.sepiaBg, .97)); g.addColorStop(1, rgba(PAL.sepiaDark, .97));
  ctx.fillStyle = g; ctx.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  // horizon + ground
  ctx.fillStyle = rgba(PAL.sepiaDark, .8); ctx.fillRect(X0, Y0 + 300, X1 - X0, 110);
  // the person: head bowed, shoulders slumped
  ctx.fillStyle = rgba(PAL.sepiaInk, .9);
  ctx.beginPath(); ctx.arc(345 - cx, 830 + cy, 42, 0, 7); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(285 - cx, Y1); ctx.lineTo(305 - cx, 880 + cy);
  ctx.quadraticCurveTo(345 - cx, 860 + cy, 385 - cx, 880 + cy);
  ctx.lineTo(405 - cx, Y1); ctx.closePath(); ctx.fill();
  // soft vignette: darker corners
  const v = ctx.createRadialGradient(345 - cx, 910 + cy, 80, 345 - cx, 910 + cy, 340);
  v.addColorStop(0, rgba(PAL.sepiaInk, 0)); v.addColorStop(1, rgba(PAL.sepiaInk, .35));
  ctx.fillStyle = v; ctx.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  ctx.restore();
}
// ---------- new photograph: full colour, slides in from the right ~24 s ----------
function drawNewPhoto(t, cx, cy) {
  const slide = ss(seg(t, 24.0, 27.0)); if (slide <= 0) return;
  const X = lerp(1250, 560, slide) - cx, Y = 740 + cy;
  const Wd = 390, Ht = 440;
  ctx.save();
  // frame
  ctx.fillStyle = rgba(PAL.frameWood, .97);
  ctx.fillRect(X - 14, Y - 14, Wd + 28, 16);
  ctx.fillRect(X - 14, Y + Ht - 2, Wd + 28, 16);
  ctx.fillRect(X - 14, Y - 14, 16, Ht + 28);
  ctx.fillRect(X + Wd - 2, Y - 14, 16, Ht + 28);
  // photo content, clipped to the frame
  ctx.beginPath(); ctx.rect(X, Y, Wd, Ht); ctx.clip();
  const g = ctx.createLinearGradient(0, Y, 0, Y + Ht);
  g.addColorStop(0, rgba(PAL.photoSkyTop, .97)); g.addColorStop(1, rgba(PAL.photoSkyLow, .97));
  ctx.fillStyle = g; ctx.fillRect(X, Y, Wd, Ht);
  // sun
  ctx.beginPath(); ctx.arc(X + 300, Y + 70, 30, 0, 7); ctx.fillStyle = rgba(PAL.sun, .95); ctx.fill();
  // ground
  ctx.fillStyle = rgba(PAL.photoGround, .9); ctx.fillRect(X, Y + 320, Wd, Ht - 320);
  // the person, standing tall: red jacket, head up
  ctx.fillStyle = rgba(PAL.skin, .95);
  ctx.beginPath(); ctx.arc(X + 195, Y + 180, 40, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.hair, .95);
  ctx.beginPath(); ctx.arc(X + 195, Y + 168, 42, Math.PI, 0); ctx.fill();
  ctx.fillStyle = rgba(PAL.jacket, .95);
  ctx.beginPath();
  ctx.moveTo(X + 135, Y + Ht); ctx.lineTo(X + 150, Y + 225);
  ctx.quadraticCurveTo(X + 195, Y + 205, X + 240, Y + 225);
  ctx.lineTo(X + 255, Y + Ht); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.jacketDark, .7);
  ctx.fillRect(X + 190, Y + 225, 10, 95);
  ctx.restore();
}
// ---------- sepia wash over the whole room, fading 27–45 s ----------
// The new photograph is drawn AFTER this wash, so today arrives in colour
// while the room is still brown.
function drawSepia(t) {
  const a = .5 * (1 - colour(t));
  if (a <= 0) return;
  ctx.fillStyle = rgba(PAL.sepiaWash, a);
  ctx.fillRect(0, 0, W, H);
}
// ---------- handwriting on the blank page: "today, I begin again" ----------
function drawHandwriting(t, cx, cy) {
  const p = ss(seg(t, 38.0, 44.0)); if (p <= 0) return;
  const X = 640 - cx, Y = 1300 + cy;
  ctx.save();
  ctx.font = '500 44px Caveat'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  const l1 = 'today,', l2 = 'I begin again';
  const w = Math.max(ctx.measureText(l1).width, ctx.measureText(l2).width);
  ctx.beginPath(); ctx.rect(X + 24, Y + 40, (w + 20) * eo(p), 180); ctx.clip();
  ctx.fillStyle = rgba(PAL.ink, .92);
  ctx.fillText(l1, X + 30, Y + 100); ctx.fillText(l1, X + 30, Y + 100);
  ctx.fillText(l2, X + 30, Y + 160); ctx.fillText(l2, X + 30, Y + 160);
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
// ---------- mono label under the photographs ----------
// Split: THEN under the old photo, NOW under the new one — a single centred
// label was struck through by the new photo's left frame edge.
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 27.0, 28.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.fillText('THEN', 345 - cx, 1195 + cy);
  ctx.fillText('→', 550 - cx, 1195 + cy);
  ctx.fillText('NOW', 755 - cx, 1195 + cy);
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
  // all notes live in the wall band between window (bottom 600) and photos
  // (top 680) — one line each, at different times, never overlapping.
  note(t, 7.0, 14.0, 400, 720, 540, 645, 'a frozen second', { align: 'center' });
  note(t, 14.0, 20.0, 780, 1330, 540, 645, 'a chapter, not the book', { align: 'center' });
  note(t, 24.0, 30.0, 755, 780, 540, 645, 'today, in colour', { align: 'center' });
  note(t, 41.0, 47.0, 790, 1400, 540, 645, 'you write the next one', { align: 'center' });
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
  drawObj('oldPhoto', t, cx, cy);
  drawOldPhotoContent(t, cx, cy);
  drawObj('letters', t, cx, cy);
  drawObj('blankPage', t, cx, cy);
  drawObj('pencil', t, cx, cy);
  drawMotes(t, cx, cy);
  drawSepia(t);
  drawNewPhoto(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawHandwriting(t, cx, cy);
  drawNotes(t, cx, cy);
}
