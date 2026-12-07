// The First Step Is the Hardest — film 10 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE trail of footprints crossing fresh snow, tracked the whole film. The
// snowfield starts untouched — not one footprint — and the trail appears one
// print at a time, from the bottom of the frame toward ONE distant pine.
// Palette: cold white paper + pale blue shadows; the ONLY warm element is one
// small RED SCARF left at the trailhead, on a wooden signpost.
// No gold wash, no garden, no forest, no leaves. Technique is still Watercolor
// Brush (translucent strokes, dry-brush, hand notes, parallax layers,
// painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: ~15 footprints + pine + signpost +
// scarf + sun + falling snow. LESSON from film 8: mid-layer parallax (0.55)
// shifts objects toward centre — objects beside the focus live on the MAIN
// layer (or much wider world-x). Camera nearly fixed, tiny drift only.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 5.688, 'The snow is untouched. Not one footprint — and that is why the first step feels so heavy.'],
  ['v02', 7.0, 5.642, 'You stand at the edge of it, waiting for the snow to part, for someone to walk ahead and make a path.'],
  ['v03', 14.0, 4.821, 'But no one is coming to break the trail. The first step has always been yours.'],
  ['v04', 20.0, 5.614, 'So take it. One boot into the cold white quiet — and suddenly, the spell is broken.'],
  ['v05', 27.0, 6.024, 'The second step is lighter. The third, lighter still. Your feet remember what your fear forgot.'],
  ['v06', 34.5, 5.483, 'Look back. That line of footprints behind you is proof — you have come farther than you thought.'],
  ['v07', 41.5, 5.811, 'Every long journey you admire began like this: one person, one step, in fresh snow.'],
  ['v08', 49.0, 4.053, 'The first step is the hardest. Take it, and the trail will follow.'],
];
window.VO = VO;
// Footprint times: fp1 lands on "One boot" (~21.3 s); fp2/fp3 with line 5
// ("second step", "third"); then a steady ~1.5 s cadence to the pine.
const FP_TIMES = [21.3, 28.2, 29.8, 31.3, 32.8, 34.3, 35.8, 37.3, 38.8, 40.3, 41.8, 43.3, 44.8, 46.3, 47.8];
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 5.5, type: 'pencil' }, { t: 10.0, type: 'brush', d: 2.0 },
  { t: 14.0, type: 'pencil' }, { t: 17.0, type: 'brush', d: 2.0 },
  { t: 21.3, type: 'crunch' }, { t: 23.0, type: 'brush', d: 2.0 },
  { t: 27.0, type: 'pencil' },
  { t: 28.2, type: 'crunch' }, { t: 29.8, type: 'crunch' }, { t: 30.0, type: 'brush', d: 2.0 },
  { t: 31.3, type: 'crunch' }, { t: 32.8, type: 'crunch' }, { t: 34.3, type: 'crunch' },
  { t: 35.8, type: 'crunch' }, { t: 37.3, type: 'crunch' }, { t: 38.0, type: 'brush', d: 2.4 },
  { t: 38.8, type: 'crunch' }, { t: 40.3, type: 'crunch' }, { t: 41.0, type: 'pencil' },
  { t: 41.8, type: 'crunch' }, { t: 43.3, type: 'crunch' }, { t: 44.8, type: 'crunch' },
  { t: 46.3, type: 'crunch' }, { t: 47.8, type: 'crunch' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: fresh snow white + pale blue shadows + ONE red scarf ----------
const PAL = {
  sky: '#dbe3ea', skyLow: '#c8d6e2', snow: '#f4f6f8', snowLow: '#e6edf2',
  drift: '#d3dde6', ridge: '#b7c8d6', sastrugi: '#c3d2de',
  pine: '#46604f', pineDark: '#35493c', pineSnow: '#f4f6f8',
  wood: '#7a6a58', woodDark: '#5d4f42', woodEdge: '#94806a',
  scarf: '#c33a2a', scarfDark: '#a02c20', scarfEdge: '#d95a44',
  sun: '#f5edd8', sunHalo: '#efe6c8',
  fp: '#9db1c2', fpDark: '#7e96a8', fpRim: '#eef3f6',
  flake: '#ffffff',
  ink: '#22303c', note: '#31444f', mono: '#5a6e7c',
};

// ---------- the trail: bottom-left (300,1860) -> distant pine (700,740) ----------
// Footprints shrink and bunch as they recede (perspective); they alternate
// left/right of the trail centreline, pointing up the trail.
const TRAIL = { x0: 320, y0: 1600, x1: 700, y1: 740, n: FP_TIMES.length };
const TRAIL_ANG = Math.atan2(TRAIL.y1 - TRAIL.y0, TRAIL.x1 - TRAIL.x0); // ~-70 deg
const FPS = [];
function trailPoint(i) {
  const p = Math.pow(i / (TRAIL.n - 1), 1.12);
  const x = lerp(TRAIL.x0, TRAIL.x1, p), y = lerp(TRAIL.y0, TRAIL.y1, p);
  const side = i % 2 ? 1 : -1, off = lerp(30, 10, p) * side;
  const px = Math.cos(TRAIL_ANG + Math.PI / 2), py = Math.sin(TRAIL_ANG + Math.PI / 2);
  return { x: x + px * off, y: y + py * off, s: lerp(46, 15, p), p };
}

// ---------- camera: nearly fixed, tiny drift only ----------
const LAY = {
  far: { par: .25, gy: 700, alpha: .95 },
  mid: { par: .55, gy: 900, alpha: .97 },
  main: { par: 1, gy: 1500, alpha: 1 },
  fg: { par: 1.4, gy: 1920, alpha: 1 },
};
const camXf = monotone([[0, 0], [20, 6], [40, -5], [60, 3]]);
const camYf = t => 4 * eio(seg(t, 0, 60));
const lx = (l, wx, cx) => 540 + (wx - 540) * LAY[l].par - cx * LAY[l].par;

// ---------- world: stroke lists built once, painted in over time ----------
const OBJ = {};
const FLAKES = [];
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

function build() {
  withSeed(23, () => {
    for (let i = 0; i < TRAIL.n; i++) FPS.push(trailPoint(i));
    for (let i = 0; i < 26; i++) FLAKES.push({
      x0: rnd(0, 1080), y0: rnd(0, 1920), r: i >= 20 ? rnd(4, 6.5) : rnd(1.8, 3.4),
      sp: rnd(14, 34), ph: rnd(0, 6.28), amp: rnd(8, 26), a: i >= 20 ? rnd(.6, .85) : rnd(.4, .65),
    });
  });
  // ---- far: two soft cloud washes in the grey sky ----
  for (const [nm, wx, gy, sc] of [['cloud1', 300, 280, .8], ['cloud2', 820, 200, .65]]) {
    addObj(nm, 'far', wx, gy, 0.5, 2.5, L => {
      for (const s of cloud(sc, '#b9c6d2').S) L.push(s);
    });
  }
  // ---- main: ONE distant pine at the trail's end (700, 740) ----
  // Local coords: origin at the base, y negative upward. Four drooping tiers
  // with snow resting on each branch — a single tree, not a forest.
  addObj('pine', 'main', 700, 740, 0.8, 3.2, L => {
    S(L, qcurve(0, 0, 2, -190, 0, 6), 11, PAL.pineDark, { prof: 'even', nb: 0, a: .95 });
    for (const [ty, hw] of [[-28, 78], [-78, 62], [-122, 46], [-160, 30]]) {
      S(L, qcurve(0, ty, -hw, ty + 34, -14, 6), 13, PAL.pine, { prof: 'leaf', nb: 3, a: .92 });
      S(L, qcurve(0, ty, hw, ty + 34, 14, 6), 13, PAL.pine, { prof: 'leaf', nb: 3, a: .92 });
      // snow rests on the branches in two segments so the white never slices
      // across the dark trunk (round-0 bug: it read as cuts through the tree)
      S(L, qcurve(-hw * .8, ty + 26, -10, ty + 26, 0, 4), 7, PAL.pineSnow, { prof: 'even', nb: 0, a: .85 });
      S(L, qcurve(10, ty + 26, hw * .8, ty + 26, 0, 4), 7, PAL.pineSnow, { prof: 'even', nb: 0, a: .85 });
    }
    S(L, qcurve(0, -160, 0, -196, 0, 4), 7, PAL.pine, { prof: 'tip', nb: 0, a: .95 });
    S(L, qcurve(-8, -186, 8, -186, 0, 3), 5, PAL.pineSnow, { prof: 'even', nb: 0, a: .85 });
  });
  // ---- main: wooden signpost at the trailhead (190, 1560) ----
  // The post is painted-in strokes; the board is a flat rect (film 3 lesson:
  // a wide leaf-profile stroke read as a fish) drawn live in drawSignBoard.
  addObj('signpost', 'main', 190, 1560, 0.6, 2.6, L => {
    S(L, qcurve(0, 0, 0, -180, 0, 6), 13, PAL.wood, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(0, 0, 0, -180, 0, 6), 4, PAL.woodDark, { prof: 'even', nb: 0, a: .6 });
  });
  // ---- main: ONE red scarf draped over the signpost arm (the only warm thing) ----
  addObj('scarf', 'main', 250, 1428, 1.0, 3.0, L => {
    S(L, qcurve(-14, -8, 14, -8, 0, 3), 16, PAL.scarfDark, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(-12, -6, -24, 82, -10, 6), 26, PAL.scarf, { prof: 'even', nb: 3, a: .95 });
    S(L, qcurve(12, -6, 28, 68, 12, 6), 24, PAL.scarf, { prof: 'even', nb: 3, a: .95 });
    S(L, qcurve(-12, -6, -24, 82, -10, 6), 6, PAL.scarfEdge, { prof: 'even', nb: 0, a: .7 });
    S(L, qcurve(12, -6, 28, 68, 12, 6), 6, PAL.scarfEdge, { prof: 'even', nb: 0, a: .7 });
    for (const fx of [-28, -18, 24, 32]) {
      S(L, qcurve(fx, 74, fx + 2, 88, 0, 3), 3, PAL.scarfDark, { prof: 'even', nb: 0, a: .8 });
    }
  });
  // ---- main: soft drift ridges across the snowfield (thin even strokes, not
  // wide leaf shapes — film 3 lesson) ----
  for (const [nm, wx, gy, bend, al] of [['ridge0', 540, 900, -14, .32], ['ridge1', 540, 1150, -26, .5], ['ridge2', 540, 1450, 20, .5]]) {
    addObj(nm, 'main', wx, gy, 0.7, 2.8, L => {
      S(L, qcurve(-560, 0, 560, 0, bend, 16), 11, PAL.ridge, { prof: 'even', nb: 4, a: al });
      S(L, qcurve(-560, 14, 560, 14, bend, 16), 5, PAL.ridge, { prof: 'even', nb: 0, a: al * .7 });
    });
  }
  // ---- main: wind-sculpted sastrugi arcs in the lower snowfield ----
  addObj('sastrugi', 'main', 540, 1750, 0.9, 3.0, L => {
    for (const [sx, sy, len, bend] of [[-320, -60, 150, -12], [-120, 30, 190, 10], [120, -30, 170, -8], [300, 60, 140, 12], [40, 110, 210, -10]]) {
      S(L, qcurve(sx, sy, sx + len, sy, bend, 8), 5, PAL.sastrugi, { prof: 'even', nb: 0, a: .45 });
    }
  });
  // ---- main: near snow mound, bottom-right (soft flat shape, not a stroke) ----
  addObj('mound', 'main', 900, 1920, 0.8, 2.8, L => {
    S(L, qcurve(-190, 0, 190, 0, -64, 10), 40, PAL.drift, { prof: 'leaf', nb: 5, a: .55 });
  });
  window.PL_COUNTS = { far: 4, mid: 0, main: 32, fg: 1, flakes: 26, notes: 4, counter: 1, totalObjects: 62 };
}

// ---------- snowfield + sky: flat gradient rects (film 3 lesson) ----------
// Big surfaces are gradient rects/polygons, never wide leaf-profile strokes.
function drawSnow(t) {
  const g = ctx.createLinearGradient(0, 0, 0, 700);
  g.addColorStop(0, rgba(PAL.sky, .5)); g.addColorStop(1, rgba(PAL.skyLow, .55));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 700);
  const s = ctx.createLinearGradient(0, 640, 0, H);
  s.addColorStop(0, rgba(PAL.snow, .55)); s.addColorStop(.5, rgba(PAL.snowLow, .6)); s.addColorStop(1, rgba(PAL.drift, .65));
  ctx.fillStyle = s; ctx.fillRect(0, 640, W, H - 640);
  // pale horizon band where sky meets snow
  ctx.save(); ctx.globalAlpha = .5;
  ctx.fillStyle = PAL.snowLow; ctx.fillRect(0, 636, W, 10);
  ctx.restore();
}
// ---------- pale low sun, small and quiet — never a gold wash ----------
function drawSun(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  const X = 770 - cx * .25, Y = 420 + cy * .25;
  ctx.save(); ctx.globalAlpha = p;
  const halo = ctx.createRadialGradient(X, Y, 10, X, Y, 190);
  halo.addColorStop(0, rgba(PAL.sunHalo, .34)); halo.addColorStop(1, rgba(PAL.sunHalo, 0));
  ctx.fillStyle = halo; ctx.fillRect(X - 190, Y - 190, 380, 380);
  ctx.beginPath(); ctx.arc(X, Y, 52, 0, 7); ctx.fillStyle = rgba(PAL.sun, .55); ctx.fill();
  ctx.beginPath(); ctx.arc(X, Y, 52, 0, 7); ctx.strokeStyle = rgba(PAL.sun, .8); ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
}
// ---------- signpost board: flat rect + arrowhead, pointing toward the pine ----------
function drawSignBoard(t, cx, cy) {
  const a = ss(seg(t, 0.6, 2.6)); if (a <= 0) return;
  const X = 190 - cx, Y = 1411 + cy;
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = rgba(PAL.wood, .96);
  ctx.fillRect(X, Y, 148, 34);
  ctx.beginPath(); ctx.moveTo(X + 148, Y); ctx.lineTo(X + 174, Y + 17); ctx.lineTo(X + 148, Y + 34); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAL.woodEdge, .85); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(X, Y + 2); ctx.lineTo(X + 148, Y + 2); ctx.stroke();
  ctx.strokeStyle = rgba(PAL.woodDark, .8);
  ctx.beginPath(); ctx.moveTo(X, Y + 32); ctx.lineTo(X + 148, Y + 32); ctx.stroke();
  ctx.restore();
}
// ---------- footprints: appear one at a time, blue-grey depressions ----------
function drawFootprints(t, cx, cy) {
  ctx.save();
  for (let i = 0; i < FPS.length; i++) {
    const a = ss(seg(t, FP_TIMES[i], FP_TIMES[i] + .6)); if (a <= 0) continue;
    const f = FPS[i], X = f.x - cx, Y = f.y + cy, s = f.s;
    // depression shading: soft blue shadow under the print
    ctx.globalAlpha = a * .4;
    ctx.beginPath(); ctx.ellipse(X, Y + s * .12, s * .52, s * .86, TRAIL_ANG, 0, 7); ctx.fillStyle = PAL.fpDark; ctx.fill();
    // the print itself: heel ellipse + four toe dots, pointing up the trail
    ctx.globalAlpha = a * .9;
    ctx.beginPath(); ctx.ellipse(X, Y, s * .44, s * .72, TRAIL_ANG, 0, 7); ctx.fillStyle = PAL.fp; ctx.fill();
    const dx = Math.cos(TRAIL_ANG), dy = Math.sin(TRAIL_ANG);
    const px = Math.cos(TRAIL_ANG + Math.PI / 2), py = Math.sin(TRAIL_ANG + Math.PI / 2);
    for (let k = 0; k < 4; k++) {
      const tx = X + dx * s * .78 + px * (k - 1.5) * s * .2;
      const ty = Y + dy * s * .78 + py * (k - 1.5) * s * .2;
      ctx.beginPath(); ctx.arc(tx, ty, s * .09, 0, 7); ctx.fillStyle = PAL.fp; ctx.fill();
    }
    // bright rim on the print's lower edge (snow pushed up by the boot)
    ctx.globalAlpha = a * .55;
    ctx.beginPath(); ctx.ellipse(X - dx * s * .1, Y - dy * s * .1 + s * .5, s * .4, s * .16, TRAIL_ANG, 0, 7);
    ctx.fillStyle = PAL.fpRim; ctx.fill();
  }
  ctx.restore();
}
// ---------- falling snowflakes: soft, drifting, two depths ----------
function drawFlakes(t, cx, cy) {
  ctx.save(); ctx.lineCap = 'round';
  for (const f of FLAKES) {
    const y = ((f.y0 + t * f.sp) % 2000) - 40 + cy;
    const x = f.x0 + Math.sin(t * .5 + f.ph) * f.amp - cx * .3;
    ctx.globalAlpha = f.a * (.7 + .3 * Math.sin(t * .9 + f.ph));
    ctx.strokeStyle = PAL.flake; ctx.lineWidth = Math.max(1.2, f.r * .32);
    ctx.beginPath();
    ctx.moveTo(x - f.r, y); ctx.lineTo(x + f.r, y);
    ctx.moveTo(x, y - f.r); ctx.lineTo(x, y + f.r);
    ctx.stroke();
  }
  ctx.restore();
}
// ---------- step counter: STEP nn / 15, with a thin progress bar ----------
function drawCounter(t, cx, cy) {
  let k = 0; for (const ft of FP_TIMES) if (t >= ft) k++;
  const a = ss(seg(t, 20.5, 21.5)) * (1 - ss(seg(t, 48, 49))); if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.font = '400 20px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.fillText('STEP ' + String(k).padStart(2, '0') + ' / ' + String(FP_TIMES.length).padStart(2, '0'), 60, 300);
  ctx.strokeStyle = rgba(PAL.mono, .7); ctx.lineWidth = 2;
  ctx.strokeRect(60, 318, 150, 8);
  ctx.fillStyle = rgba(PAL.fpDark, .9);
  ctx.fillRect(62, 320, 146 * (k / FP_TIMES.length), 4);
  ctx.restore();
}

// ---------- annotations: hand notes in deep slate, max 4 ----------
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
  note(t, 5.5, 12.0, 470, 1230, 70, 1060, 'not one footprint');
  note(t, 14.0, 20.0, 250, 1470, 330, 1400, 'the trail is yours');
  note(t, 27.0, 34.0, 560, 1330, 660, 1150, 'lighter, lighter still');
  note(t, 41.0, 47.0, 340, 1560, 660, 980, 'look back — proof');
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
  drawSnow(t);
  drawSun(t, cx, cy);
  drawObj('cloud1', t, cx, cy);
  drawObj('cloud2', t, cx, cy);
  drawObj('ridge0', t, cx, cy);
  drawObj('ridge1', t, cx, cy);
  drawObj('ridge2', t, cx, cy);
  drawObj('pine', t, cx, cy);
  drawObj('signpost', t, cx, cy);
  drawSignBoard(t, cx, cy);
  drawObj('scarf', t, cx, cy);
  drawFootprints(t, cx, cy);
  drawObj('sastrugi', t, cx, cy);
  drawObj('mound', t, cx, cy);
  drawFlakes(t, cx, cy);
  drawCounter(t, cx, cy);
  drawNotes(t, cx, cy);
}
