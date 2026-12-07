// Progress, Not Perfection — film 23 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE uneven stone staircase, tracked the whole film. Stone steps of
// different heights and widths climb from the bottom-left to a sunlit landing
// at the top-right; footprints appear on each step one at a time, a worn rug
// lies on one step, a small plant sits on a landing, a red ribbon is tied to
// the top rail — the staircase is crooked, but every step up is progress.
// Palette: warm stone and morning light — soft cream walls, warm terracotta
// steps, pale blue morning sky through a tall window; the ONLY strong colour
// is one small red ribbon tied to the handrail at the top step. No gold wash,
// no garden, no leaves.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: cream wall + tall window + morning
// sun + ten uneven steps + wooden handrail + footprints + worn rug + one
// potted plant + one red ribbon.
// LESSON from film 8: mid-layer parallax (0.55) shifts objects toward centre
// — objects beside the focus live on the MAIN layer (or much wider world-x).
// Camera nearly fixed. LIGHT FILM: the wall is cream and the steps are warm
// terracotta, so subtitles, hand notes and end-card text are DARK ink over a
// light halo (film 20's approach) — the inverse of film 18's dark film.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 5.696, 'Look at this staircase. The steps are uneven — some high, some crooked, none of them perfect.'],
  ['v02', 7.0, 6.761, 'You keep waiting for a perfect staircase to appear. But a perfect staircase is just an excuse not to climb.'],
  ['v03', 14.5, 3.88, 'Every step up is progress. A crooked step still takes you higher.'],
  ['v04', 21.5, 3.52, "You don't need the climb to look perfect. You need to keep climbing."],
  ['v05', 27.5, 4.375, 'That step you tripped on? It still counts. It still took you one step up.'],
  ['v06', 34.5, 3.648, "Measure how far you've come — not how perfect the climb looks."],
  ['v07', 42.5, 4.752, "The top of the stairs doesn't care how you got there. It only cares that you arrived."],
  ['v08', 49.0, 2.665, 'Progress, not perfection. Take the next step.'],
];
window.VO = VO;
// Staircase reveal ~1 s. First footprints ~8 s. Rug step ~20 s. Plant ~18 s.
// Ribbon at the top ~44 s. End card ~49 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 7.0, type: 'pencil' },
  { t: 10.0, type: 'step' },
  { t: 14.0, type: 'pencil' },
  { t: 16.0, type: 'step' },
  { t: 21.0, type: 'pencil' },
  { t: 22.0, type: 'step' },
  { t: 27.0, type: 'pencil' },
  { t: 28.0, type: 'step' },
  { t: 34.0, type: 'pencil' },
  { t: 36.0, type: 'step' },
  { t: 41.0, type: 'pencil' },
  { t: 44.0, type: 'flutter' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: warm stone + morning light, one red ribbon ----------
const PAL = {
  wallTop: '#f2e8d8', wallMid: '#ecdfc8', wallLow: '#e0d0b4',
  stepA: '#c08a68', stepB: '#b0785a', stepC: '#a86a4e', stepD: '#96604a',
  treadHi: '#e8c49a', treadEdge: '#8a5a40',
  wood: '#6b4a2e', woodDark: '#5a3a22',
  ribbon: '#c33a2a',
  skyTop: '#bcd4e6', skyLow: '#eef3f2',
  sun: '#f6c86a',
  plant: '#5a7a4a', plantLite: '#6b8a52',
  pot: '#b06a42',
  rug: '#a85a4a', rugStripe: '#d9b48a',
  ink: '#2b2520',            // DARK ink for subtitles/title on light ground
  note: '#3d3129',           // dark brown for hand notes
  mono: '#5a4a38',           // warm dark mono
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

// ---------- world: the staircase, built once ----------
// Ten uneven steps: each step {x, y (tread top), w, h (riser)}. Steps climb
// from bottom-left (150, 1740) to the landing at top-right (938, 624).
const RISES = [118, 132, 110, 140, 124, 108, 136, 120, 128, 116];
const WIDTHS = [92, 84, 96, 78, 88, 94, 80, 86, 90, 82];
const STEPS = [];
const PRINTS = [];
const MOTES = [];
const CLOUDS = [];
function build() {
  let x = 150, y = 1740;
  for (let i = 0; i < 10; i++) {
    STEPS.push({ x, y, w: WIDTHS[i], h: RISES[i] });
    x += WIDTHS[i]; y -= RISES[i];
  }
  // one footprint pair per step, appearing 8–44 s
  for (let i = 0; i < 10; i++) {
    const s = STEPS[i];
    PRINTS.push({ x: s.x + s.w / 2, y: s.y + 6, t: 8 + i * 3.6 });
  }
  withSeed(23, () => {
    for (let i = 0; i < 8; i++) MOTES.push({ x: rnd(250, 650), y: rnd(950, 1500), r: rnd(1.5, 3.5), ph: rnd(0, 6.28), sp: rnd(6, 14) });
    CLOUDS.push({ x: 170, y: 800, rx: 55, ry: 12 });
    CLOUDS.push({ x: 290, y: 1060, rx: 45, ry: 10 });
  });
  window.PL_COUNTS = { far: 6, mid: 0, main: 30, fg: 1, motes: 8, notes: 4, mono: 1, totalObjects: 51 };
}

// ---------- morning light brightening through the window, 34–49 s ----------
const lightF = t => 0.5 + 0.5 * ss(seg(t, 34, 49));
// ---------- ribbon tied to the top rail ~44 s ----------
const ribbonF = t => ss(seg(t, 44, 45));

// ---------- wall + tall window with morning sky ----------
function drawWallWindow(t, cx, cy) {
  const wg = ctx.createLinearGradient(0, 0, 0, H);
  wg.addColorStop(0, rgba(PAL.wallTop, .97));
  wg.addColorStop(.55, rgba(PAL.wallMid, .97));
  wg.addColorStop(1, rgba(PAL.wallLow, .97));
  ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);
  // the tall window on the left, x 70–370, y 720–1160 — clear of the
  // staircase (whose left edge at those heights is x ~480+) and of the title
  const WX0 = 70 - cx * .25, WY0 = 720 + cy * .25, WX1 = 370 - cx * .25, WY1 = 1160 + cy * .25;
  const sg = ctx.createLinearGradient(0, WY0, 0, WY1);
  sg.addColorStop(0, rgba(PAL.skyTop, .97)); sg.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(WX0, WY0, WX1 - WX0, WY1 - WY0);
  // sun low in the window, with a soft glow
  const SX = 300 - cx * .25, SY = 830 + cy * .25;
  const sunG = ctx.createRadialGradient(SX, SY, 4, SX, SY, 110);
  sunG.addColorStop(0, `rgba(246,200,106,${(0.5 * lightF(t)).toFixed(3)})`);
  sunG.addColorStop(1, 'rgba(246,200,106,0)');
  ctx.fillStyle = sunG; ctx.fillRect(SX - 110, SY - 110, 220, 220);
  ctx.fillStyle = rgba(PAL.sun, .95);
  ctx.beginPath(); ctx.arc(SX, SY, 30, 0, 7); ctx.fill();
  // two small clouds drifting slowly in the window sky
  ctx.fillStyle = 'rgba(246,242,232,0.75)';
  for (const c of CLOUDS) {
    const mx = c.x + t * 1.5 - cx * .25;
    ctx.beginPath(); ctx.ellipse(mx, c.y + cy * .25, c.rx, c.ry, 0, 0, 7); ctx.fill();
  }
  // window frame: outer + cross bars, dark wood
  ctx.strokeStyle = rgba(PAL.woodDark, .97); ctx.lineWidth = 12; ctx.lineCap = 'square';
  ctx.strokeRect(WX0, WY0, WX1 - WX0, WY1 - WY0);
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(220 - cx * .25, WY0); ctx.lineTo(220 - cx * .25, WY1); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(WX0, 940 + cy * .25); ctx.lineTo(WX1, 940 + cy * .25); ctx.stroke();
  // light shaft falling from the window toward the steps, brightening with the morning
  ctx.fillStyle = `rgba(246,220,170,${(0.10 * lightF(t)).toFixed(3)})`;
  ctx.beginPath();
  ctx.moveTo(360 - cx, 980 + cy); ctx.lineTo(370 - cx, 1150 + cy);
  ctx.lineTo(660 - cx, 1480 + cy); ctx.lineTo(560 - cx, 1420 + cy);
  ctx.closePath(); ctx.fill();
}
// ---------- the staircase: one solid mass + tread highlights ----------
// Painted in bottom-to-top with a wipe, 0.8–3.0 s.
function drawStairs(t, cx, cy) {
  const p = ss(seg(t, 0.8, 3.0)); if (p <= 0) return;
  ctx.save();
  const topY = 1920 - (1920 - 480) * p;
  ctx.beginPath(); ctx.rect(0, topY, W, H - topY); ctx.clip();
  // the solid stair mass, gradient terracotta
  const mg = ctx.createLinearGradient(0, 624, 0, 1920);
  mg.addColorStop(0, rgba(PAL.stepA, .97)); mg.addColorStop(.5, rgba(PAL.stepB, .97)); mg.addColorStop(1, rgba(PAL.stepD, .97));
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.moveTo(150 - cx, 1920 + cy);
  ctx.lineTo(150 - cx, 1740 + cy);
  for (let i = 0; i < STEPS.length; i++) {
    const s = STEPS[i];
    ctx.lineTo(s.x + s.w - cx, s.y + cy);
    if (i < STEPS.length - 1) ctx.lineTo(s.x + s.w - cx, s.y - s.h + cy); // riser up to the next tread (no riser above the top step)
  }
  ctx.lineTo(1020 - cx, 624 + cy);
  ctx.lineTo(1020 - cx, 1920 + cy);
  ctx.closePath(); ctx.fill();
  // tread highlights: a light strip on each tread top + a shadow under each nose
  for (let i = 0; i < STEPS.length; i++) {
    const s = STEPS[i];
    ctx.fillStyle = rgba(i % 2 ? PAL.stepA : PAL.treadHi, .55);
    ctx.fillRect(s.x - cx, s.y + cy, s.w, 9);
    ctx.fillStyle = rgba(PAL.treadEdge, .5);
    ctx.fillRect(s.x - cx, s.y + 9 + cy, s.w, 3);
  }
  ctx.restore();
  // footprints appearing one pair at a time on the steps, 8–44 s
  for (const fp of PRINTS) {
    const f = ss(seg(t, fp.t, fp.t + 0.6)); if (f <= 0) continue;
    ctx.save(); ctx.globalAlpha = f * 0.9; ctx.translate(fp.x - cx, fp.y + cy); ctx.rotate(-0.35);
    ctx.fillStyle = rgba('#3a2f22', .85);
    ctx.beginPath(); ctx.ellipse(-7, -4, 7, 4.5, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(7, 5, 7, 4.5, 0, 0, 7); ctx.fill();
    ctx.restore();
  }
}
// ---------- worn rug on step 2 + potted plant on step 5 ----------
function drawRugPlant(t, cx, cy) {
  const rp = ss(seg(t, 20, 24));
  if (rp > 0) {
    ctx.save(); ctx.globalAlpha = rp;
    // the rug: a worn red-brown cloth lying on step 2's tread, hanging over its nose
    ctx.fillStyle = rgba(PAL.rug, .95);
    roundRect(330 - cx, 1470 + cy, 100, 22, 8); ctx.fill();
    ctx.fillStyle = rgba(PAL.rugStripe, .8);
    ctx.fillRect(342 - cx, 1478 + cy, 76, 3);
    ctx.fillRect(342 - cx, 1485 + cy, 76, 3);
    ctx.fillStyle = rgba(PAL.rug, .9);
    roundRect(396 - cx, 1490 + cy, 34, 30, 6); ctx.fill();
    ctx.restore();
  }
  const pp = ss(seg(t, 18, 22));
  if (pp > 0) {
    ctx.save(); ctx.globalAlpha = pp;
    // the plant: one small potted plant on step 5's tread — a landing prop, not filler
    ctx.fillStyle = rgba(PAL.pot, .97);
    ctx.beginPath();
    ctx.moveTo(605 - cx, 1116 + cy); ctx.lineTo(640 - cx, 1116 + cy);
    ctx.lineTo(634 - cx, 1082 + cy); ctx.lineTo(611 - cx, 1082 + cy);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba('#96604a', .9);
    ctx.fillRect(603 - cx, 1080 + cy, 39, 5);
    // six leaves rising from the pot, painted as leaf-profile strokes
    const leafCols = [PAL.plant, PAL.plantLite, PAL.plant];
    for (let k = 0; k < 6; k++) {
      const a = -Math.PI / 2 + (k - 2.5) * 0.28;
      const len = 52 + (k % 2) * 14;
      drawS(ctx, mk(polar(622 - cx, 1080 + cy, a, len, (k - 2.5) * 6, 6), 9, leafCols[k % 3], { prof: 'leaf', nb: 0, a: .92, rough: .25 }), 1);
    }
    ctx.restore();
  }
}
// ---------- wooden handrail + posts, following the stair slope ----------
function drawRail(t, cx, cy) {
  const p = ss(seg(t, 2.5, 4.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const posts = [[196, 1740], [461, 1380], [722, 1008], [979, 624], [1005, 624]];
  ctx.strokeStyle = rgba(PAL.wood, .97); ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (const [px, py] of posts) {
    ctx.beginPath(); ctx.moveTo(px - cx, py + cy); ctx.lineTo(px - cx, py - 105 + cy); ctx.stroke();
    ctx.fillStyle = rgba(PAL.woodDark, .95);
    ctx.beginPath(); ctx.arc(px - cx, py - 105 + cy, 7, 0, 7); ctx.fill();
  }
  // the rail: one thick stroke through the post tops
  ctx.strokeStyle = rgba(PAL.wood, .97); ctx.lineWidth = 10; ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(196 - cx, 1635 + cy);
  ctx.lineTo(461 - cx, 1275 + cy);
  ctx.lineTo(722 - cx, 903 + cy);
  ctx.lineTo(979 - cx, 519 + cy);
  ctx.lineTo(1005 - cx, 519 + cy);
  ctx.stroke();
  ctx.restore();
}
// ---------- the red ribbon tied to the top rail post ~44 s ----------
function drawRibbon(t, cx, cy) {
  const f = ribbonF(t); if (f <= 0) return;
  ctx.save(); ctx.globalAlpha = f;
  const rx = 1005 - cx, ry = 519 + cy;
  const flutter = Math.sin(t * 2.2) * 0.08;
  ctx.translate(rx, ry); ctx.rotate(flutter);
  ctx.fillStyle = rgba(PAL.ribbon, .97);
  // two bow loops + knot + two tails
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-30, -16); ctx.lineTo(-30, 12); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(30, -16); ctx.lineTo(30, 12); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, 7, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-4, 4); ctx.lineTo(-12, 26); ctx.lineTo(-2, 26); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(4, 4); ctx.lineTo(12, 26); ctx.lineTo(2, 26); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// ---------- dust motes drifting in the light shaft (foreground) ----------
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
}
// ---------- mono label: ONE STEP AT A TIME, 31–40.5 s ----------
// Clear wall band at y 640, left of the staircase (whose left edge at y 640
// is x ~938) — centred at x 380 so it never touches the steps or the window.
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 31.0, 32.0)) * (1 - ss(seg(t, 39.5, 40.5))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba('#f6ead6', .9); ctx.shadowBlur = 8;
  ctx.fillText('ONE STEP AT A TIME', 380 - cx, 640 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in DARK ink (light ground), max 4 ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba('#f6ead6', .9); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || PAL.note, (o.a ?? .95)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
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
  // notes live in the quiet wall bands, one at a time, never overlapping
  note(t, 7.0, 14.0, 380 - cx, 1485 + cy, 60, 1300, 'a crooked step still takes you higher', { align: 'left', bend: 60, size: 28 });
  note(t, 14.0, 21.0, 722 - cx, 1014 + cy, 1020, 860, "you don't need it to look perfect", { align: 'right', bend: 40 });
  note(t, 27.0, 34.0, 893 - cx, 758 + cy, 920, 690, "measure how far you've come", { align: 'right', bend: 20 });
  note(t, 34.0, 41.0, 1000 - cx, 510 + cy, 60, 560, "the top doesn't care how you got there", { align: 'left', bend: 30 });
}

// ---------- per-word subtitles: DARK ink on a light halo ----------
// The subtitle zone sits over the warm terracotta steps, so a translucent
// light band sits behind the text (light ground, dark ink — film 20 lesson).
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
  ctx.fillStyle = 'rgba(246,242,232,0.72)';
  roundRect(60, y0 - 52, 960, bandH, 18); ctx.fill();
  ctx.shadowColor = rgba('#f6ead6', .9); ctx.shadowBlur = 10;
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
  drawWallWindow(t, cx, cy);
  drawStairs(t, cx, cy);
  drawRugPlant(t, cx, cy);
  drawRail(t, cx, cy);
  drawRibbon(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
