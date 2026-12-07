// The Best Time to Start Was Yesterday — film 24 of 40 (NEW DIRECTION, 7 Dec 2026)
// TWO trees side by side, tracked the whole film. One tall mature tree on the
// right (planted long ago, full crown, gold sun on it) and one small young
// sapling on the left (planted today, two leaves, a watering can pouring on
// it, a wooden sign that says TODAY) — the tall tree started exactly where the
// sapling is now, and the sapling grows a little taller as the film goes on.
// Palette: two times of day in one frame — soft morning blue on the left
// fading into warm golden late afternoon on the right; the ONLY strong colour
// is the warm gold sun on the tall tree. No gold wash, no garden.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: split sky + gold sun + tall tree +
// small sapling + watering can + TODAY sign + bench + fallen leaves + birds.
// LESSON from film 8: mid-layer parallax (0.55) shifts objects toward centre
// — objects beside the focus live on the MAIN layer (or much wider world-x).
// Camera nearly fixed. LIGHT FILM: the sky is pale blue/gold and the ground
// is warm earth, so subtitles, hand notes and end-card text are DARK ink over
// a light halo (film 20's approach) — the inverse of film 18's dark film.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 4.982, 'The best time to plant a tree was twenty years ago. The second best time is today.'],
  ['v02', 7.0, 5.789, 'You keep waiting for the perfect day — but yesterday is gone, and tomorrow is not promised.'],
  ['v03', 14.5, 5.291, 'Look at this tall tree. Twenty years ago it was a sapling no bigger than the one beside it.'],
  ['v04', 21.5, 4.309, 'Someone planted it, watered it, and waited — and the years did the rest.'],
  ['v05', 27.5, 5.669, 'Your sapling is small today. That is not a reason to wait. That is the reason to start.'],
  ['v06', 34.5, 5.397, 'Plant it now. Water it tomorrow, and the day after — small care, every day, adds up.'],
  ['v07', 42.5, 4.706, 'In twenty years you will stand in its shade and be glad you planted it today.'],
  ['v08', 49.0, 4.193, 'The best time to start was yesterday. The second best time is today.'],
];
window.VO = VO;
// Trees reveal ~1 s. Watering can ~12 s. Pour ~15 s. Sapling growth 20–50 s.
// Fallen leaves 22–40 s. Birds ~36 s. Sun full ~44 s. End card ~49 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 7.0, type: 'pencil' },
  { t: 12.0, type: 'brush', d: 1.0 },
  { t: 14.0, type: 'pencil' },
  { t: 15.0, type: 'pour' },
  { t: 17.0, type: 'drip' },
  { t: 22.0, type: 'soil' },
  { t: 27.0, type: 'pencil' },
  { t: 30.0, type: 'bird' },
  { t: 34.0, type: 'pencil' },
  { t: 36.0, type: 'bird' },
  { t: 44.0, type: 'breeze' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: morning blue left, golden afternoon right, one gold sun ----------
const PAL = {
  skyBlue: '#b8d0de', skyBlueLow: '#e6eef0',
  skyGold: '#f0cd8e', skyGoldLow: '#f8e7bd',
  sun: '#f2b84a', sunCore: '#f8d47a',
  trunk: '#6b4a2e', trunkDark: '#5a3a22', trunkLite: '#8a6a44',
  crownA: '#7a8a4a', crownB: '#8a9a52', crownC: '#a8a05a', crownD: '#6b7a42',
  sapling: '#5a8a4a', saplingLite: '#6b9a52',
  groundTop: '#b99a6a', groundLow: '#8a6a42',
  bench: '#7a5a38', benchDark: '#5f452a',
  sign: '#8a6a42', signDark: '#6b4f30',
  can: '#7a8a94', canDark: '#5f6e78',
  leafFallA: '#c9a15e', leafFallB: '#a8763e',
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

// ---------- world: the two trees, built once ----------
// Ground line y 1480. Tall tree trunk x 760–840, crown centred (800, 720).
// Sapling at x 280, growing 60 → 120 px tall over 20–50 s.
const MOTES = [];
const CLOUDS = [];
const LEAVES_FALL = [];
const BIRDS = [];
const CROWN_BLOBS = [
  { x: 800, y: 720, rx: 150, ry: 120, c: 'crownA' },
  { x: 700, y: 660, rx: 110, ry: 90, c: 'crownB' },
  { x: 900, y: 660, rx: 110, ry: 90, c: 'crownC' },
  { x: 740, y: 790, rx: 100, ry: 80, c: 'crownD' },
  { x: 870, y: 790, rx: 100, ry: 80, c: 'crownB' },
  { x: 800, y: 590, rx: 95, ry: 70, c: 'crownC' },
  { x: 660, y: 760, rx: 70, ry: 55, c: 'crownA' },
];
function build() {
  withSeed(24, () => {
    for (let i = 0; i < 8; i++) MOTES.push({ x: rnd(250, 900), y: rnd(900, 1500), r: rnd(1.5, 3.5), ph: rnd(0, 6.28), sp: rnd(6, 14) });
    CLOUDS.push({ x: 200, y: 950, rx: 55, ry: 12 });
    CLOUDS.push({ x: 850, y: 1050, rx: 45, ry: 10 });
    const leafSpots = [[700, 1510], [760, 1530], [830, 1505], [900, 1520], [950, 1545], [720, 1550]];
    leafSpots.forEach(([x, y], i) => LEAVES_FALL.push({ x, y, t: 22 + i * 3, rot: rnd(-0.5, 0.5), c: i % 2 ? 'leafFallA' : 'leafFallB' }));
    BIRDS.push({ x: 700, y: 620, ph: 0 }, { x: 780, y: 580, ph: 2.1 }, { x: 860, y: 640, ph: 4.2 });
  });
  window.PL_COUNTS = { far: 8, mid: 0, main: 28, fg: 1, motes: 8, notes: 4, mono: 1, totalObjects: 51 };
}

// ---------- sun strengthening, 34–49 s ----------
const sunF = t => 0.55 + 0.45 * ss(seg(t, 34, 49));
// ---------- sapling height: 60 → 120 px over 20–50 s ----------
const sapH = t => 60 + 60 * ss(seg(t, 20, 50));
// ---------- sun rays: fade in 34–40, out 47–50 ----------
const rayF = t => ss(seg(t, 34, 40)) * (1 - ss(seg(t, 47, 50)));

// ---------- sky: morning blue left → golden afternoon right + ground ----------
function drawSkyGround(t, cx, cy) {
  const sg = ctx.createLinearGradient(0, 0, W, 0);
  sg.addColorStop(0, rgba(PAL.skyBlue, .97));
  sg.addColorStop(.35, rgba('#cfdde6', .97));
  sg.addColorStop(.5, rgba('#e8dcc0', .97));
  sg.addColorStop(.65, rgba('#f2d49a', .97));
  sg.addColorStop(1, rgba(PAL.skyGold, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, 1480);
  // a soft vertical lightening toward the horizon
  const vg = ctx.createLinearGradient(0, 0, 0, 1480);
  vg.addColorStop(0, 'rgba(255,250,235,0.10)');
  vg.addColorStop(.6, 'rgba(255,250,235,0)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, 1480);
  // the gold sun, top-right (1000, 200), clear of the centred end-card title
  const SX = 1000 - cx * .25, SY = 200 + cy * .25;
  const sunG = ctx.createRadialGradient(SX, SY, 4, SX, SY, 130);
  sunG.addColorStop(0, `rgba(242,184,74,${(0.55 * sunF(t)).toFixed(3)})`);
  sunG.addColorStop(1, 'rgba(242,184,74,0)');
  ctx.fillStyle = sunG; ctx.fillRect(SX - 130, SY - 130, 260, 260);
  ctx.fillStyle = rgba(PAL.sunCore, .97);
  ctx.beginPath(); ctx.arc(SX, SY, 38, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.sun, .9);
  ctx.beginPath(); ctx.arc(SX, SY, 30, 0, 7); ctx.fill();
  // sun rays: three soft wedges toward the crown and ground, fading out before the end card
  if (rayF(t) > 0) {
    ctx.fillStyle = `rgba(248,212,122,${(0.10 * rayF(t)).toFixed(3)})`;
    const rays = [[[1000, 200], [820, 560], [900, 540]], [[1000, 200], [940, 700], [1010, 660]], [[1000, 200], [700, 900], [800, 880]]];
    for (const [a, b, c] of rays) {
      ctx.beginPath();
      ctx.moveTo(a[0] - cx * .25, a[1] + cy * .25);
      ctx.lineTo(b[0] - cx * .25, b[1] + cy * .25);
      ctx.lineTo(c[0] - cx * .25, c[1] + cy * .25);
      ctx.closePath(); ctx.fill();
    }
  }
  // two small clouds drifting slowly in the clear sky band
  ctx.fillStyle = 'rgba(246,242,232,0.7)';
  for (const c of CLOUDS) {
    const mx = c.x + t * 1.5 - cx * .25;
    ctx.beginPath(); ctx.ellipse(mx, c.y + cy * .25, c.rx, c.ry, 0, 0, 7); ctx.fill();
  }
  // morning mist near the ground on the left, fading out by 20 s
  const mistA = 0.22 * (1 - ss(seg(t, 10, 20)));
  if (mistA > 0) {
    ctx.fillStyle = `rgba(246,244,238,${mistA.toFixed(3)})`;
    ctx.beginPath(); ctx.ellipse(200 - cx * .25, 1520 + cy * .25, 120, 18, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(480 - cx * .25, 1560 + cy * .25, 150, 20, 0, 0, 7); ctx.fill();
  }
  // the ground: warm earth band from y 1480
  const gg = ctx.createLinearGradient(0, 1480, 0, H);
  gg.addColorStop(0, rgba(PAL.groundTop, .97));
  gg.addColorStop(1, rgba(PAL.groundLow, .97));
  ctx.fillStyle = gg; ctx.fillRect(0, 1480, W, H - 1480);
  // a soft horizon shadow where the ground meets the sky
  ctx.fillStyle = 'rgba(90,58,34,0.25)';
  ctx.fillRect(0, 1476, W, 6);
}

// ---------- the tall tree: trunk + crown blobs, painted in 0.8–3.0 s ----------
function drawTallTree(t, cx, cy) {
  const p = ss(seg(t, 0.8, 3.0)); if (p <= 0) return;
  ctx.save();
  const topY = 1920 - (1920 - 480) * p;
  ctx.beginPath(); ctx.rect(0, topY, W, H - topY); ctx.clip();
  // trunk: tapered polygon, gradient brown
  const tg = ctx.createLinearGradient(760 - cx, 0, 840 - cx, 0);
  tg.addColorStop(0, rgba(PAL.trunkDark, .97));
  tg.addColorStop(.5, rgba(PAL.trunk, .97));
  tg.addColorStop(1, rgba(PAL.trunkLite, .97));
  ctx.fillStyle = tg;
  ctx.beginPath();
  ctx.moveTo(758 - cx, 1480 + cy);
  ctx.lineTo(842 - cx, 1480 + cy);
  ctx.lineTo(830 - cx, 720 + cy);
  ctx.lineTo(772 - cx, 720 + cy);
  ctx.closePath(); ctx.fill();
  // two branches reaching into the crown
  ctx.strokeStyle = rgba(PAL.trunkDark, .9); ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(800 - cx, 760 + cy); ctx.lineTo(720 - cx, 660 + cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(800 - cx, 740 + cy); ctx.lineTo(880 - cx, 650 + cy); ctx.stroke();
  // crown: overlapping translucent blobs — the tree's crown is the subject
  for (const b of CROWN_BLOBS) {
    ctx.fillStyle = rgba(PAL[b.c], .88);
    ctx.beginPath(); ctx.ellipse(b.x - cx, b.y + cy, b.rx, b.ry, 0, 0, 7); ctx.fill();
  }
  // gold light washing the crown's right side as the sun strengthens
  ctx.fillStyle = `rgba(242,184,74,${(0.18 * sunF(t)).toFixed(3)})`;
  ctx.beginPath(); ctx.ellipse(880 - cx, 680 + cy, 90, 70, 0, 0, 7); ctx.fill();
  ctx.restore();
  // birds in the crown, appearing ~36 s, drifting gently
  const bf = ss(seg(t, 36, 38)); if (bf > 0) {
    ctx.save(); ctx.globalAlpha = bf * 0.85; ctx.strokeStyle = rgba(PAL.ink, .9); ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    for (const b of BIRDS) {
      const bx = b.x + Math.sin(t * 0.5 + b.ph) * 10 - cx;
      const by = b.y + Math.sin(t * 0.8 + b.ph) * 6 + cy;
      ctx.beginPath(); ctx.moveTo(bx - 9, by); ctx.quadraticCurveTo(bx, by - 7, bx, by); ctx.quadraticCurveTo(bx, by - 7, bx + 9, by); ctx.stroke();
    }
    ctx.restore();
  }
  // fallen leaves under the tall tree, appearing one by one 22–40 s
  for (const lf of LEAVES_FALL) {
    const f = ss(seg(t, lf.t, lf.t + 1)); if (f <= 0) continue;
    ctx.save(); ctx.globalAlpha = f * 0.9; ctx.translate(lf.x - cx, lf.y + cy); ctx.rotate(lf.rot);
    ctx.fillStyle = rgba(PAL[lf.c], .95);
    ctx.beginPath(); ctx.ellipse(0, 0, 11, 4.5, 0, 0, 7); ctx.fill();
    ctx.restore();
  }
}

// ---------- the sapling: thin stem + two leaves, growing 20–50 s ----------
function drawSapling(t, cx, cy) {
  const p = ss(seg(t, 1.2, 3.2)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const h = sapH(t), topY = 1480 - h;
  // stem: a slightly curved stroke from the soil to the top
  drawS(ctx, mk(qcurve(280 - cx, 1480 + cy, 280 - cx, topY + cy, -8, 8), 5, PAL.trunkLite, { prof: 'tip', nb: 0, a: .95, rough: .2 }), 1);
  // two leaves at the top — they are the sapling itself, not filler
  const leafCols = [PAL.sapling, PAL.saplingLite];
  for (let k = 0; k < 2; k++) {
    const a = -Math.PI / 2 + (k ? 0.55 : -0.55);
    drawS(ctx, mk(polar(280 - cx, topY + cy, a, 34, (k ? 4 : -4), 6), 10, leafCols[k], { prof: 'leaf', nb: 0, a: .92, rough: .25 }), 1);
  }
  ctx.restore();
  // wet patch under the sapling, spreading 15–25 s
  const wf = ss(seg(t, 15, 25));
  if (wf > 0) {
    ctx.save(); ctx.globalAlpha = wf * 0.4;
    ctx.fillStyle = '#5a3a22';
    ctx.beginPath(); ctx.ellipse(280 - cx, 1478 + cy, 10 + 45 * wf, 5 + 9 * wf, 0, 0, 7); ctx.fill();
    ctx.restore();
  }
}

// ---------- watering can by the sapling, appearing ~12 s, pouring 15–20 s ----------
function drawCan(t, cx, cy) {
  const f = ss(seg(t, 12, 13.5)); if (f <= 0) return;
  ctx.save(); ctx.globalAlpha = f;
  const pouring = seg(t, 15, 15.6) * (1 - seg(t, 19.4, 20));
  ctx.translate(160 - cx, 1300 + cy); ctx.rotate(-0.10 * pouring);
  // body: a small rounded can
  ctx.fillStyle = rgba(PAL.can, .97);
  ctx.beginPath();
  ctx.moveTo(-42, -22); ctx.lineTo(38, -22); ctx.lineTo(46, 28); ctx.lineTo(-38, 28);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.canDark, .9);
  ctx.fillRect(-42, -22, 80, 6);
  // spout: tapered, pointing down-right toward the sapling
  ctx.fillStyle = rgba(PAL.can, .97);
  ctx.beginPath();
  ctx.moveTo(38, -8); ctx.lineTo(88, 26); ctx.lineTo(80, 36); ctx.lineTo(34, 8);
  ctx.closePath(); ctx.fill();
  // handle: an arc on the left
  ctx.strokeStyle = rgba(PAL.canDark, .95); ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(-42, 3, 16, Math.PI / 2, Math.PI * 1.5); ctx.stroke();
  ctx.restore();
  // pour stream + falling drops, 15–20 s
  const pf = seg(t, 15, 15.4) * (1 - seg(t, 19.6, 20));
  if (pf > 0) {
    ctx.save(); ctx.globalAlpha = pf * 0.75;
    ctx.strokeStyle = 'rgba(190,215,230,0.9)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(252 - cx, 1338 + cy); ctx.lineTo(272 - cx, 1468 + cy); ctx.stroke();
    for (let k = 0; k < 3; k++) {
      const dy = ((t * 260 + k * 45) % 130);
      ctx.fillStyle = 'rgba(190,215,230,0.85)';
      ctx.beginPath(); ctx.arc(258 + k * 5 - cx, 1340 + dy + cy, 3, 0, 7); ctx.fill();
    }
    ctx.restore();
  }
}

// ---------- wooden sign "TODAY" near the sapling + bench between the trees ----------
function drawSignBench(t, cx, cy) {
  const p = ss(seg(t, 2.0, 3.5)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  // sign post + board
  ctx.fillStyle = rgba(PAL.signDark, .97);
  ctx.fillRect(376 - cx, 1380 + cy, 8, 100);
  ctx.fillStyle = rgba(PAL.sign, .97);
  roundRect(320 - cx, 1330 + cy, 120, 52, 6); ctx.fill();
  ctx.strokeStyle = rgba(PAL.signDark, .9); ctx.lineWidth = 3;
  roundRect(320 - cx, 1330 + cy, 120, 52, 6); ctx.stroke();
  ctx.font = '500 30px Caveat'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = rgba(PAL.ink, .95);
  ctx.fillText('TODAY', 380 - cx, 1358 + cy);
  // bench between the trees: seat + legs + backrest
  ctx.fillStyle = rgba(PAL.bench, .97);
  ctx.fillRect(430 - cx, 1430 + cy, 220, 14);
  ctx.fillRect(445 - cx, 1444 + cy, 10, 40);
  ctx.fillRect(620 - cx, 1444 + cy, 10, 40);
  ctx.fillRect(445 - cx, 1360 + cy, 10, 70);
  ctx.fillRect(620 - cx, 1360 + cy, 10, 70);
  ctx.fillRect(440 - cx, 1360 + cy, 190, 10);
  ctx.fillStyle = rgba(PAL.benchDark, .9);
  ctx.fillRect(430 - cx, 1430 + cy, 220, 4);
  ctx.restore();
}

// ---------- dust motes / pollen drifting in the light (foreground) ----------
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
// ---------- mono label: PLANT IT TODAY, 31–40.5 s ----------
// Clear sky band at y 1150, between the trees (sapling top ~y 1360, crown
// bottom ~y 890) — centred at x 540 so it never touches either tree.
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 31.0, 32.0)) * (1 - ss(seg(t, 39.5, 40.5))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba('#f6ead6', .9); ctx.shadowBlur = 8;
  ctx.fillText('PLANT IT TODAY', 540 - cx, 1150 + cy);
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
  // notes live in the quiet bands, one at a time, never overlapping
  note(t, 7.0, 14.0, 800 - cx, 1150 + cy, 430, 1000, 'the best time was twenty years ago', { align: 'left', bend: 40, size: 28 });
  note(t, 14.0, 21.0, 280 - cx, 1420 + cy, 60, 1560, 'the second best time is today', { align: 'left', bend: 60, size: 28 });
  note(t, 27.0, 34.0, 180 - cx, 1300 + cy, 60, 1080, 'small care, every day, adds up', { align: 'left', bend: 40 });
  note(t, 34.0, 41.0, 820 - cx, 880 + cy, 1020, 980, 'in twenty years you will stand in its shade', { align: 'right', bend: 30 });
}

// ---------- per-word subtitles: DARK ink on a light halo ----------
// The subtitle zone sits over the warm earth ground, so a translucent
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
  drawSkyGround(t, cx, cy);
  drawTallTree(t, cx, cy);
  drawSapling(t, cx, cy);
  drawCan(t, cx, cy);
  drawSignBench(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
