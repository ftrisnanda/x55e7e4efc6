// Make Today Count — film 17 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE hourglass on a windowsill, tracked the whole film. The sand falls
// grain by grain while the light outside moves from morning to dusk — the
// whole day passes in one frame. Palette: warm sand gold at the top fading
// into deep indigo dusk at the bottom; the ONLY bright colour is the warm
// amber sand glowing as it falls. No gold wash, no garden, no forest, no leaves.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: wall + window + hourglass +
// sill + notebook + pencil + coffee cup + glasses. LESSON from film 8:
// mid-layer parallax (0.55) shifts objects toward centre — objects beside
// the focus live on the MAIN layer (or much wider world-x). Camera nearly fixed.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 5.31, 'Today is not a rehearsal. The sand is already falling — whether you watch it or not.'],
  ['v02', 7.0, 6.338, 'You get one day. Just one. Not a spare, not a practice run — one day, and it is already half gone.'],
  ['v03', 14.5, 6.265, 'The hourglass does not wait for you to feel ready. It falls, grain by grain, while you decide.'],
  ['v04', 21.0, 4.544, 'So decide now. Do the one thing that matters before the sun goes down.'],
  ['v05', 27.5, 3.627, 'Not ten things. One. The one you will be proud of tonight.'],
  ['v06', 34.5, 4.258, 'Write it down. Circle it. Then do it — while the light is still yours.'],
  ['v07', 42.5, 5.364, 'Tonight you will either be proud, or you will wish you had started. That choice is made now.'],
  ['v08', 49.0, 2.581, 'Make today count. The sand will not wait.'],
];
window.VO = VO;
// Sand trickle ~8 s. Sun climbing ~16 s. Cup clink ~21 s. Circle drawn ~36 s.
// Dusk deepens ~44 s. End card ~49 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 7.0, type: 'pencil' },
  { t: 8.0, type: 'trickle' },
  { t: 10.0, type: 'brush', d: 2.0 },
  { t: 14.0, type: 'pencil' },
  { t: 20.0, type: 'brush', d: 2.0 },
  { t: 21.0, type: 'clink' },
  { t: 27.0, type: 'pencil' },
  { t: 30.0, type: 'brush', d: 2.4 },
  { t: 36.0, type: 'pencil' },
  { t: 41.0, type: 'pencil' },
  { t: 44.0, type: 'birds' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: sand gold at the top fading into indigo dusk ----------
const PAL = {
  wallTop: '#d9b978', wallMid: '#a08a68', wallLow: '#2a3350', wallDeep: '#232c4a',
  skyMornTop: '#bcd3e0', skyMornLow: '#e8dcc0',
  skyNoonTop: '#a8c8de', skyNoonLow: '#f2d9a0',
  skyDuskTop: '#5a5a80', skyDuskLow: '#e8a878',
  sun: '#f5d9a0', sunDusk: '#e8a878',
  sand: '#f0a832', sandGlow: '#ffb347', sandDeep: '#d98a1e',
  glass: '#dfe8ee',
  wood: '#3a2c20', woodLight: '#54402c',
  tableTop: '#4a3826', tableLow: '#2e2118',
  paper: '#f2ead8', paperLine: '#c9bfa8',
  cup: '#f5efe0', coffee: '#8a5a2e',
  ink: '#22303c',
  note: '#8a6a3a', mono: '#6a5a42',
  red: '#c33a2a',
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
const MOTES = [];
const STARS = [];
function build() {
  withSeed(17, () => {
    for (let i = 0; i < 10; i++) MOTES.push({ x: rnd(200, 900), y: rnd(200, 650), r: rnd(1.5, 3), ph: rnd(0, 6.28), sp: rnd(4, 10), a: rnd(.3, .6) });
    for (let i = 0; i < 12; i++) STARS.push({ x: rnd(180, 900), y: rnd(180, 380), r: rnd(1, 2.2), a: rnd(.4, .9) });
  });
  window.PL_COUNTS = { far: 4, mid: 0, main: 30, fg: 1, motes: 10, notes: 4, mono: 1, totalObjects: 50 };
}

// day factor: 0 at morning, 1 at dusk
const dayF = t => clamp(t / 60);
// sky colours: morning -> noon (0-30 s) -> dusk (30-60 s)
function skyCol(t, morn, noon, dusk) {
  if (t < 30) return mixc(morn, noon, ss(t / 30));
  return mixc(noon, dusk, ss((t - 30) / 30));
}
// sun position: low-left morning, high noon, low-right dusk
const sunX = t => 260 + 560 * (t / 60);
const sunY = t => 480 - 240 * Math.sin(Math.PI * t / 60);
// sand fraction fallen: 0 at t=0 (top bulb full), 1 at t=60 (nearly empty)
const sandF = t => clamp(t / 60);

// ---------- wall: sand gold at the top fading into indigo dusk ----------
function drawWall(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, rgba(PAL.wallTop, .97)); g.addColorStop(.5, rgba(PAL.wallMid, .97)); g.addColorStop(1, rgba(PAL.wallDeep, .97));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // warm light wash spreading from the window across the wall
  const wash = ctx.createRadialGradient(540 - cx * .25, 380 + cy * .25, 20, 540 - cx * .25, 380 + cy * .25, 640);
  wash.addColorStop(0, 'rgba(242,217,160,0.16)'); wash.addColorStop(1, 'rgba(242,217,160,0)');
  ctx.fillStyle = wash; ctx.fillRect(0, 0, W, H);
}
// ---------- window, top: sky changing from morning to dusk, sun crossing ----------
function drawWindow(t, cx, cy) {
  const p = ss(seg(t, 0.8, 2.8)); if (p <= 0) return;
  const X0 = 140 - cx, Y0 = 150 + cy, X1 = 940 - cx, Y1 = 660 + cy;
  ctx.save(); ctx.globalAlpha = p;
  // sky inside the window: morning -> noon -> dusk
  const sky = ctx.createLinearGradient(0, Y0, 0, Y1);
  sky.addColorStop(0, rgba(skyCol(t, PAL.skyMornTop, PAL.skyNoonTop, PAL.skyDuskTop), .97));
  sky.addColorStop(1, rgba(skyCol(t, PAL.skyMornLow, PAL.skyNoonLow, PAL.skyDuskLow), .97));
  ctx.fillStyle = sky; ctx.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  // sun, crossing left to right on a low arc, with a soft halo
  const SX = sunX(t) - cx, SY = sunY(t) + cy;
  const halo = ctx.createRadialGradient(SX, SY, 8, SX, SY, 150);
  halo.addColorStop(0, `rgba(245,217,160,${(0.55 * (1 - dayF(t) * .3)).toFixed(3)})`); halo.addColorStop(1, 'rgba(245,217,160,0)');
  ctx.fillStyle = halo; ctx.fillRect(SX - 150, SY - 150, 300, 300);
  ctx.fillStyle = rgba(dayF(t) > .8 ? PAL.sunDusk : PAL.sun, .95);
  ctx.beginPath(); ctx.arc(SX, SY, 34, 0, 7); ctx.fill();
  // a few soft clouds drifting slowly — kept to the sky's top and bottom
  // edges so they never sit behind the end-card title (y 250–550)
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  const c1x = 300 + t * 2 - cx, c2x = 700 - t * 1.5 - cx;
  ctx.beginPath(); ctx.ellipse(c1x, 205 + cy, 70, 14, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(c2x, 615 + cy, 56, 12, 0, 0, 7); ctx.fill();
  // stars, appearing as dusk falls (after ~48 s)
  const st = ss(seg(t, 48, 58));
  if (st > 0) {
    ctx.save(); ctx.globalAlpha = p * st * .85;
    ctx.fillStyle = '#e8eef4';
    for (const s of STARS) { ctx.beginPath(); ctx.arc(s.x - cx, s.y + cy, s.r, 0, 7); ctx.fill(); }
    ctx.restore();
  }
  // frame: outer + one off-centre vertical bar (x 250) + one low horizontal
  // bar (y 580) — the middle band of the sky (y 250–550, x 330–750) stays
  // clear for the end-card title, so no frame edge strikes through the
  // title or the subline (film 12 lesson)
  ctx.fillStyle = rgba(PAL.wood, .97);
  ctx.fillRect(X0 - 12, Y0 - 12, X1 - X0 + 24, 14);
  ctx.fillRect(X0 - 12, Y1 - 2, X1 - X0 + 24, 14);
  ctx.fillRect(X0 - 12, Y0 - 12, 14, Y1 - Y0 + 24);
  ctx.fillRect(X1 - 2, Y0 - 12, 14, Y1 - Y0 + 24);
  ctx.fillRect(244 - cx, Y0, 10, Y1 - Y0);
  ctx.fillRect(X0, 580 + cy, X1 - X0, 10);
  ctx.restore();
  // windowsill: a wooden band the hourglass stands on
  const sp = ss(seg(t, 1.0, 3.0));
  if (sp > 0) {
    ctx.save(); ctx.globalAlpha = sp;
    const sg = ctx.createLinearGradient(0, 660 + cy, 0, 700 + cy);
    sg.addColorStop(0, rgba(PAL.woodLight, .97)); sg.addColorStop(1, rgba(PAL.wood, .97));
    ctx.fillStyle = sg; ctx.fillRect(100 - cx, 660 + cy, 880, 40);
    ctx.fillStyle = rgba(PAL.wood, .97); ctx.fillRect(100 - cx, 700 + cy, 880, 6);
    ctx.restore();
  }
}
// ---------- the hourglass, centre: sand falling grain by grain ----------
// Top cap y 720-760, bulbs 760-1250 (pinch ~1005), bottom cap y 1250-1290.
function drawHourglass(t, cx, cy) {
  const p = ss(seg(t, 0.5, 2.5)); if (p <= 0) return;
  const CX = 540 - cx;
  const f = sandF(t);
  ctx.save(); ctx.globalAlpha = p;
  // amber glow around the falling stream, pulsing gently
  const glow = ctx.createRadialGradient(CX, 1005 + cy, 8, CX, 1005 + cy, 130);
  glow.addColorStop(0, `rgba(255,179,71,${(0.30 * (0.75 + 0.25 * Math.sin(t * 2))).toFixed(3)})`);
  glow.addColorStop(1, 'rgba(255,179,71,0)');
  ctx.fillStyle = glow; ctx.fillRect(CX - 130, 875 + cy, 260, 260);
  // sand in the top bulb: level falls from y 760 (full) to the pinch (empty)
  const L = 760 + (1005 - 760) * f; // sand top edge
  if (L < 1000) {
    const wL = 140 - (140 - 15) * ((L - 760) / 245); // half-width at level L
    const sg = ctx.createLinearGradient(0, L + cy, 0, 1005 + cy);
    sg.addColorStop(0, rgba(PAL.sand, .95)); sg.addColorStop(1, rgba(PAL.sandDeep, .95));
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(CX - wL, L + cy);
    ctx.lineTo(CX + wL, L + cy);
    ctx.lineTo(CX + 15, 1005 + cy);
    ctx.lineTo(CX - 15, 1005 + cy);
    ctx.closePath(); ctx.fill();
  }
  // falling stream: a thin amber thread from the pinch to the pile
  const pileH = 245 * f; // bottom pile height
  const pileTop = 1250 - pileH;
  ctx.fillStyle = rgba(PAL.sand, .85);
  ctx.fillRect(CX - 3, 1005 + cy, 6, Math.max(10, pileTop - 1005));
  // falling grains: small dots dropping from the pinch to the pile
  const fall = Math.max(40, pileTop - 1010);
  ctx.fillStyle = rgba(PAL.sandDeep, .9);
  for (let i = 0; i < 8; i++) {
    const gy = 1010 + ((t * 300 + i * 47) % fall) + cy;
    ctx.beginPath(); ctx.arc(CX + (i % 2 ? 4 : -4), gy, 2.5, 0, 7); ctx.fill();
  }
  // sand pile in the bottom bulb: a growing triangle
  if (pileH > 4) {
    const bw = pileH * 0.55;
    const pg = ctx.createLinearGradient(0, pileTop + cy, 0, 1250 + cy);
    pg.addColorStop(0, rgba(PAL.sand, .95)); pg.addColorStop(1, rgba(PAL.sandDeep, .95));
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.moveTo(CX, pileTop + cy);
    ctx.lineTo(CX + bw, 1250 + cy);
    ctx.lineTo(CX - bw, 1250 + cy);
    ctx.closePath(); ctx.fill();
  }
  // glass bulbs: pale outlines + a highlight arc on each bulb's left side
  ctx.strokeStyle = rgba(PAL.glass, .6); ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(CX - 140, 760 + cy);
  ctx.quadraticCurveTo(CX - 150, 880 + cy, CX - 15, 1005 + cy);
  ctx.quadraticCurveTo(CX - 150, 1130 + cy, CX - 140, 1250 + cy);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(CX + 140, 760 + cy);
  ctx.quadraticCurveTo(CX + 150, 880 + cy, CX + 15, 1005 + cy);
  ctx.quadraticCurveTo(CX + 150, 1130 + cy, CX + 140, 1250 + cy);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(CX - 118, 800 + cy); ctx.quadraticCurveTo(CX - 128, 880 + cy, CX - 90, 950 + cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(CX - 118, 1080 + cy); ctx.quadraticCurveTo(CX - 128, 1150 + cy, CX - 90, 1210 + cy); ctx.stroke();
  // wooden frame: top cap, bottom cap, side pillars, top knob
  ctx.fillStyle = rgba(PAL.wood, .97);
  ctx.beginPath();
  ctx.moveTo(CX - 160, 720 + cy); ctx.lineTo(CX + 160, 720 + cy);
  ctx.lineTo(CX + 148, 760 + cy); ctx.lineTo(CX - 148, 760 + cy);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(CX - 148, 1250 + cy); ctx.lineTo(CX + 148, 1250 + cy);
  ctx.lineTo(CX + 160, 1290 + cy); ctx.lineTo(CX - 160, 1290 + cy);
  ctx.closePath(); ctx.fill();
  ctx.fillRect(CX - 172, 720 + cy, 16, 570);
  ctx.fillRect(CX + 156, 720 + cy, 16, 570);
  ctx.beginPath(); ctx.arc(CX, 708 + cy, 10, 0, 7); ctx.fill();
  ctx.restore();
}
// ---------- table band + notebook, pencil, coffee cup, glasses ----------
function drawTable(t, cx, cy) {
  const p = ss(seg(t, 1.2, 3.2)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  // table surface, y 1420-1920
  const tg = ctx.createLinearGradient(0, 1420 + cy, 0, H);
  tg.addColorStop(0, rgba(PAL.tableTop, .97)); tg.addColorStop(1, rgba(PAL.tableLow, .97));
  ctx.fillStyle = tg; ctx.fillRect(0, 1420 + cy, W, H - 1420);
  ctx.fillStyle = rgba(PAL.woodLight, .9); ctx.fillRect(0, 1420 + cy, W, 4);
  // notebook, bottom-left: cream page with ruled lines + "the one thing"
  ctx.fillStyle = rgba(PAL.paper, .97);
  ctx.fillRect(90 - cx, 1460 + cy, 350, 180);
  ctx.fillStyle = rgba(PAL.paperLine, .8);
  for (let i = 0; i < 4; i++) ctx.fillRect(110 - cx, 1500 + i * 34 + cy, 310, 2);
  // spiral binding on the left edge
  ctx.fillStyle = rgba(PAL.ink, .6);
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(96 - cx, 1480 + i * 36 + cy, 5, 0, 7); ctx.fill(); }
  // the one thing, hand-written
  ctx.save(); ctx.font = '500 34px Caveat'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillStyle = rgba(PAL.ink, .95);
  ctx.fillText('the one thing', 130 - cx, 1520 + cy);
  ctx.restore();
  // the red circle drawn around the task ~36-39.5 s
  const cp = ss(seg(t, 36, 39.5));
  if (cp > 0) {
    ctx.save(); ctx.globalAlpha = p * cp;
    ctx.strokeStyle = rgba(PAL.red, .95); ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.ellipse(215 - cx, 1520 + cy, 100, 34, -0.06, 0, 7 * cp); ctx.stroke();
    ctx.restore();
  }
  // pencil, diagonal beside the notebook
  ctx.save(); ctx.translate(500 - cx, 1560 + cy); ctx.rotate(0.6);
  ctx.fillStyle = rgba('#e8a83c', .95); ctx.fillRect(-8, -70, 16, 120);
  ctx.fillStyle = rgba(PAL.red, .95); ctx.fillRect(-8, -70, 16, 14);
  ctx.fillStyle = rgba(PAL.woodLight, .95);
  ctx.beginPath(); ctx.moveTo(-8, 50); ctx.lineTo(8, 50); ctx.lineTo(0, 72); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.ink, .95);
  ctx.beginPath(); ctx.moveTo(-4, 60); ctx.lineTo(4, 60); ctx.lineTo(0, 72); ctx.closePath(); ctx.fill();
  ctx.restore();
  // coffee cup, bottom-right, on a saucer; steam thinning as the day goes on
  const steam = 1 - ss(seg(t, 20, 45));
  if (steam > 0) {
    ctx.save(); ctx.globalAlpha = p * steam * .55; ctx.strokeStyle = '#f5efe0'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(820 - cx, 1460 + cy); ctx.quadraticCurveTo(800 - cx, 1420 + cy, 820 - cx, 1380 + cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(870 - cx, 1460 + cy); ctx.quadraticCurveTo(890 - cx, 1420 + cy, 870 - cx, 1380 + cy); ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle = rgba(PAL.cup, .97);
  ctx.beginPath(); ctx.ellipse(860 - cx, 1630 + cy, 100, 14, 0, 0, 7); ctx.fill(); // saucer
  ctx.beginPath();
  ctx.moveTo(790 - cx, 1480 + cy); ctx.lineTo(930 - cx, 1480 + cy);
  ctx.lineTo(915 - cx, 1615 + cy); ctx.lineTo(805 - cx, 1615 + cy);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.coffee, .95);
  ctx.beginPath(); ctx.ellipse(860 - cx, 1482 + cy, 66, 10, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.cup, .97); ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(938 - cx, 1545 + cy, 26, -1.2, 1.2); ctx.stroke();
  // reading glasses, resting on the table between notebook and cup
  ctx.strokeStyle = rgba(PAL.ink, .8); ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(620 - cx, 1590 + cy, 26, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.arc(692 - cx, 1590 + cy, 26, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(646 - cx, 1590 + cy); ctx.lineTo(666 - cx, 1590 + cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(594 - cx, 1580 + cy); ctx.lineTo(570 - cx, 1560 + cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(718 - cx, 1580 + cy); ctx.lineTo(742 - cx, 1560 + cy); ctx.stroke();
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
// ---------- mono label: MORNING → DUSK, 31–40.5 s ----------
// It sits in the wall band just below the hourglass (y 1360), centred under
// the glass — the shelf is at y 1290, the table starts at y 1420, so nothing
// strikes through it (film 12 lesson: keep labels out of other objects' way).
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 31.0, 32.0)) * (1 - ss(seg(t, 39.5, 40.5))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.fillText('MORNING → DUSK', 540 - cx, 1360 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in warm brown, max 4 ----------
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
  // notes live in the quiet wall, one at a time, never overlapping
  note(t, 7.0, 14.0, 690 - cx, 780 + cy, 1020, 700, 'the sand is already falling', { align: 'right', bend: 40 });
  note(t, 14.0, 20.0, 700 - cx, 1000 + cy, 1020, 1000, 'grain by grain', { align: 'right', bend: 40 });
  note(t, 27.0, 34.0, 300 - cx, 1440 + cy, 60, 1400, 'one thing, not ten', { align: 'left', bend: 40 });
  note(t, 41.0, 47.0, 860 - cx, 1470 + cy, 1020, 1400, 'tonight: proud, or wishing', { align: 'right', bend: 60 });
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
  drawWall(t, cx, cy);
  drawWindow(t, cx, cy);
  drawHourglass(t, cx, cy);
  drawTable(t, cx, cy);
  drawMotes(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
