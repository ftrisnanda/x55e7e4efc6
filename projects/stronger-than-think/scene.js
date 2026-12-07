// You Are Stronger Than You Think — film 19 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE heavy anchor on the seabed, tracked the whole film. The anchor holds
// firm while waves crash over it, its chain taut, unmoved as the storm passes
// and the sky clears — strength is not the absence of storms, it is holding
// fast through them.
// Palette: deep slate blue-grey storm sky, dark teal sea; the ONLY warm
// colour is the pale gold sun break on the horizon (and the small warm lamp
// in the distant lighthouse). No gold wash, no garden, no leaves.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: sky + rain + sea + waves +
// anchor + chain + rocks + lighthouse. LESSON from film 8: mid-layer
// parallax (0.55) shifts objects toward centre — objects beside the focus
// live on the MAIN layer (or much wider world-x). Camera nearly fixed.
// DARK FILM: subtitles and hand notes are PALE ink over a dark halo.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 5.205, 'Look at this anchor. The storm is tearing at the sea — and the anchor has not moved an inch.'],
  ['v02', 7.0, 4.75, 'The storm is not proof that you are weak. It is proof that you are still standing.'],
  ['v03', 14.5, 4.907, 'An anchor holds because it is heavy. It holds because it refuses to let go.'],
  ['v04', 21.5, 5.034, 'You have survived every hard day so far. Every single one — and you are still here.'],
  ['v05', 27.5, 4.447, 'The waves will crash over you. Let them. They are water. You are iron.'],
  ['v06', 34.5, 5.239, 'Hold fast. One more wave, one more hour — the storm always runs out of rain.'],
  ['v07', 42.5, 4.789, 'And when the sky clears, you will still be here — exactly where you chose to stand.'],
  ['v08', 49.0, 1.416, 'You are stronger than you think.'],
];
window.VO = VO;
// Anchor reveal ~1 s. Thunder ~8 s. Chain clink ~20 s. Wave crash ~24 s.
// Thunder ~30 s. Wave crash ~32 s. Gull cry ~36 s. Sun break ~44 s.
// End card ~49 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 7.0, type: 'pencil' },
  { t: 8.0, type: 'thunder' },
  { t: 10.0, type: 'brush', d: 2.0 },
  { t: 14.0, type: 'pencil' },
  { t: 20.0, type: 'brush', d: 2.0 },
  { t: 20.0, type: 'clink' },
  { t: 24.0, type: 'crash' },
  { t: 27.0, type: 'pencil' },
  { t: 30.0, type: 'thunder' },
  { t: 32.0, type: 'crash' },
  { t: 36.0, type: 'pencil' },
  { t: 36.0, type: 'gull' },
  { t: 41.0, type: 'pencil' },
  { t: 44.0, type: 'crash' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: storm sea, one pale gold light break ----------
const PAL = {
  skyTop: '#232e3f', skyMid: '#35424f', skyLow: '#4d5a66',
  seaTop: '#1d3a40', seaMid: '#14302f', seaLow: '#0d2126',
  foam: '#dfe9e6',
  rock: '#1e1b17', rockAlt: '#26211b', rockEdge: '#3a332a',
  iron: '#2b2b2e', ironEdge: '#4a4a52', rust: '#6b4a35',
  chain: '#3a3a3e',
  sunBreak: '#f2d492', lampGlow: '#ffb347',
  ink: '#eef2f6',            // pale ink for subtitles/title on dark sea
  note: '#d8c9a8',           // pale warm brown for hand notes
  mono: '#a8b8cc',           // pale slate mono
  cloud: '#1d2634',
  gull: '#c8d2dc',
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

// ---------- world: stroke lists built once, painted in over time ----------
const RAIN = [];
const RAIN_SEA = [];
const CLOUDS = [];
const GULLS = [];
const ROCKS = [];
const SPRAY = [];
function build() {
  withSeed(19, () => {
    for (let i = 0; i < 44; i++) RAIN.push({ x: rnd(0, 1080), y: rnd(0, 760), sp: rnd(480, 700), len: rnd(28, 48) });
    for (let i = 0; i < 16; i++) RAIN_SEA.push({ x: rnd(0, 1080), y: rnd(0, 740), sp: rnd(520, 760), len: rnd(30, 50) });
    for (let i = 0; i < 4; i++) CLOUDS.push({ x: rnd(60, 1000), y: rnd(100, 420), rx: rnd(180, 300), ry: rnd(38, 66) });
    for (let i = 0; i < 3; i++) GULLS.push({ x: rnd(120, 900), y: rnd(300, 480), ph: rnd(0, 6.28) });
    for (let i = 0; i < 6; i++) ROCKS.push({ x: i * 180 + rnd(-30, 30), w: rnd(140, 220), top: 1500 + rnd(0, 40), alt: i % 2 === 0 });
    for (let i = 0; i < 10; i++) SPRAY.push({ x: rnd(380, 700), y: rnd(1380, 1560), r: rnd(2, 4.5), ph: rnd(0, 6.28) });
  });
  window.PL_COUNTS = { far: 10, mid: 0, main: 19, fg: 2, motes: 10, notes: 4, mono: 1, totalObjects: 46 };
}

// ---------- storm progress: 1 = full storm, 0 = cleared ----------
// rain stops 44–52 s, sky clears 44–54 s
const stormF = t => 1 - ss(seg(t, 44, 52));
const clearF = t => ss(seg(t, 44, 54));

// ---------- storm sky + sea: deep slate gradients ----------
function drawWall(t, cx, cy) {
  const sg = ctx.createLinearGradient(0, 0, 0, 760);
  sg.addColorStop(0, rgba(PAL.skyTop, .97)); sg.addColorStop(.6, rgba(PAL.skyMid, .97)); sg.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, 760);
  // faint warm band on the horizon under the storm — the light that is coming
  const hb = ctx.createLinearGradient(0, 660, 0, 780);
  hb.addColorStop(0, 'rgba(242,212,146,0)'); hb.addColorStop(1, 'rgba(242,212,146,0.10)');
  ctx.fillStyle = hb; ctx.fillRect(0, 660, W, 120);
  const gg = ctx.createLinearGradient(0, 760, 0, 1500);
  gg.addColorStop(0, rgba(PAL.seaTop, .97)); gg.addColorStop(.55, rgba(PAL.seaMid, .97)); gg.addColorStop(1, rgba(PAL.seaLow, .97));
  ctx.fillStyle = gg; ctx.fillRect(0, 760, W, 740);
}
// ---------- clouds, rain, gulls, lighthouse, sun break (far) ----------
function drawFar(t, cx, cy) {
  const cf = clearF(t), sf = stormF(t);
  ctx.save();
  // storm clouds drifting slowly, thinning as the storm passes
  const p = ss(seg(t, 0.8, 2.8)); if (p > 0) {
    ctx.globalAlpha = p * 0.55 * (1 - 0.55 * cf);
    ctx.fillStyle = PAL.cloud;
    for (const c of CLOUDS) {
      const mx = ((c.x + t * 9) % 1300) - 120 - cx * .25;
      ctx.beginPath(); ctx.ellipse(mx, c.y + cy * .25, c.rx, c.ry, 0, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(mx + c.rx * .5, c.y + c.ry * .6, c.rx * .6, c.ry * .7, 0, 0, 7); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  // distant lighthouse on the horizon, far right — tower + sweeping beam
  const LX = 930 - cx * .25, LY = 607 + cy * .25;
  ctx.fillStyle = rgba('#232c3a', .95);
  ctx.beginPath();
  ctx.moveTo(LX - 25, 760 + cy * .25); ctx.lineTo(LX + 25, 760 + cy * .25);
  ctx.lineTo(LX + 18, 620 + cy * .25); ctx.lineTo(LX - 18, 620 + cy * .25);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba('#2b3648', .95);
  ctx.fillRect(LX - 15, 595 + cy * .25, 30, 26);
  const lg = ctx.createRadialGradient(LX, LY, 4, LX, LY, 70);
  lg.addColorStop(0, 'rgba(242,212,146,0.55)'); lg.addColorStop(1, 'rgba(242,212,146,0)');
  ctx.fillStyle = lg; ctx.fillRect(LX - 70, LY - 70, 140, 140);
  // beam sweeping slowly left across the sky
  const a = 3.1 + 0.45 * Math.sin(t * 0.3);
  ctx.fillStyle = 'rgba(242,212,146,0.09)';
  ctx.beginPath();
  ctx.moveTo(LX, LY);
  ctx.lineTo(LX + 540 * Math.cos(a - 0.09), LY + 540 * Math.sin(a - 0.09));
  ctx.lineTo(LX + 540 * Math.cos(a + 0.09), LY + 540 * Math.sin(a + 0.09));
  ctx.closePath(); ctx.fill();
  // gulls flying through the storm
  ctx.strokeStyle = rgba(PAL.gull, .8); ctx.lineWidth = 2.5; ctx.lineCap = 'round';
  for (let i = 0; i < GULLS.length; i++) {
    const g = GULLS[i];
    const gx = ((g.x + t * 45) % 1200) - 60 - cx * .25;
    const gy = g.y + 30 * Math.sin(t * 0.6 + g.ph) + cy * .25;
    const flap = -8 - 4 * Math.sin(t * 3 + i * 2);
    ctx.beginPath();
    ctx.moveTo(gx - 14, gy); ctx.quadraticCurveTo(gx - 7, gy + flap, gx, gy);
    ctx.quadraticCurveTo(gx + 7, gy + flap, gx + 14, gy);
    ctx.stroke();
  }
  // the sky clearing: pale light washing in from the horizon
  if (cf > 0) {
    const cg = ctx.createLinearGradient(0, 0, 0, 760);
    cg.addColorStop(0, `rgba(125,148,171,${(0.8 * cf).toFixed(3)})`);
    cg.addColorStop(1, `rgba(232,201,138,${(0.85 * cf).toFixed(3)})`);
    ctx.fillStyle = cg; ctx.fillRect(0, 0, W, 760);
    // sun break on the horizon
    const sg2 = ctx.createRadialGradient(540 - cx * .25, 760 + cy * .25, 10, 540 - cx * .25, 760 + cy * .25, 420);
    sg2.addColorStop(0, `rgba(242,212,146,${(0.5 * cf).toFixed(3)})`); sg2.addColorStop(1, 'rgba(242,212,146,0)');
    ctx.fillStyle = sg2; ctx.fillRect(120, 340, 840, 420);
    const sd = ss(seg(t, 48, 54));
    if (sd > 0) {
      ctx.globalAlpha = sd * 0.95;
      ctx.fillStyle = PAL.sunBreak;
      ctx.beginPath(); ctx.arc(540 - cx * .25, 712 + cy * .25, 26, 0, 7); ctx.fill();
      ctx.globalAlpha = 1;
    }
  }
  // rain: slanting streaks, falling fast, gone once the storm passes
  if (sf > 0) {
    ctx.strokeStyle = `rgba(200,215,230,${(0.20 * sf).toFixed(3)})`; ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath();
    for (const r of RAIN) {
      const y = (r.y + t * r.sp) % 780;
      ctx.moveTo(r.x - cx * .25, y + cy * .25); ctx.lineTo(r.x - 12 - cx * .25, y + r.len + cy * .25);
    }
    for (const r of RAIN_SEA) {
      const y = 760 + ((r.y + t * r.sp) % 740);
      ctx.moveTo(r.x - cx * .25, y + cy * .25); ctx.lineTo(r.x - 12 - cx * .25, y + r.len + cy * .25);
    }
    ctx.stroke();
  }
  ctx.restore();
}
// ---------- one rolling wave: wavy crest + foam edge ----------
function waveCrest(t, yBase, amp, ph, sp) {
  const pts = [];
  for (let x = -20; x <= 1100; x += 40) {
    pts.push([x, yBase + amp * Math.sin(x * 0.006 + ph + t * sp) + amp * 0.45 * Math.sin(x * 0.014 + ph * 2.3 + t * sp * 1.7)]);
  }
  return pts;
}
function drawWave(t, cx, cy, yBase, amp, ph, sp, fillCol, foamA) {
  const pts = waveCrest(t, yBase, amp, ph, sp);
  ctx.save();
  ctx.fillStyle = fillCol;
  ctx.beginPath(); ctx.moveTo(-20, yBase + 220);
  for (const [x, y] of pts) ctx.lineTo(x - cx, y + cy);
  ctx.lineTo(1100, yBase + 220); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = `rgba(223,233,230,${foamA})`; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath();
  pts.forEach(([x, y], i) => i ? ctx.lineTo(x - cx, y + cy) : ctx.moveTo(x - cx, y + cy));
  ctx.stroke();
  ctx.restore();
}
function drawWaves(t, cx, cy) {
  const p = ss(seg(t, 0.5, 2.5)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  drawWave(t, cx, cy, 920, 26, 0, 0.35, 'rgba(29,58,64,0.9)', 0.25);
  drawWave(t, cx, cy, 1140, 34, 2.1, 0.5, 'rgba(20,48,47,0.92)', 0.35);
  // front wave: crest breathes up and down so it washes over the anchor's base
  drawWave(t, cx, cy, 1400 + 22 * Math.sin(t * 0.5), 30, 4.0, 0.65, 'rgba(13,33,38,0.95)', 0.45);
  ctx.restore();
}
// ---------- rocky seabed (main layer, in front of the waves) ----------
function drawRocks(t, cx, cy) {
  const p = ss(seg(t, 0.6, 2.6)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const gg = ctx.createLinearGradient(0, 1500, 0, H);
  gg.addColorStop(0, rgba(PAL.rock, .97)); gg.addColorStop(1, '#12100d');
  ctx.fillStyle = gg; ctx.fillRect(0, 1500, W, H - 1500);
  // rounded boulders, overlapping, half-buried — a rocky ledge, not pickets
  for (const r of ROCKS) {
    ctx.fillStyle = rgba(r.alt ? PAL.rockAlt : PAL.rock, .97);
    ctx.beginPath(); ctx.ellipse(r.x + r.w / 2 - cx, r.top + 60 + cy, r.w * 0.62, 64, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = rgba(PAL.rockEdge, .55); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(r.x + r.w / 2 - cx, r.top + 60 + cy, r.w * 0.62, 64, 0, Math.PI, 2 * Math.PI); ctx.stroke();
  }
  // a few small stones on the seabed
  ctx.fillStyle = rgba(PAL.rockEdge, .9);
  const stones = [[180, 1680, 16, 9], [860, 1720, 13, 8], [300, 1800, 18, 10], [760, 1840, 12, 7], [960, 1620, 10, 6]];
  for (const [sx, sy, rx, ry] of stones) { ctx.beginPath(); ctx.ellipse(sx - cx, sy + cy, rx, ry, 0, 0, 7); ctx.fill(); }
  ctx.restore();
}
// ---------- THE anchor: iron, unmoved, on the seabed ----------
// Ring centre (540, 1300); shank down to ~1555; fluke tips at ~1428.
// Bottom edge ~1555 — clear of the subtitle zone (starts ~1640).
function drawAnchor(t, cx, cy) {
  const p = ss(seg(t, 0.8, 2.8)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const X = 540 - cx, Y0 = 1300 + cy;
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // shank
  ctx.fillStyle = rgba(PAL.iron, .97);
  ctx.fillRect(X - 9, Y0 + 16, 18, 235);
  // stock (crossbar) near the top, with knobs
  ctx.fillRect(X - 115, Y0 + 42, 230, 16);
  ctx.beginPath(); ctx.arc(X - 115, Y0 + 50, 9, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(X + 115, Y0 + 50, 9, 0, 7); ctx.fill();
  // ring
  ctx.strokeStyle = rgba(PAL.iron, .97); ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(X, Y0, 17, 0, 7); ctx.stroke();
  // arms: thick curves from the shank bottom out to the flukes
  ctx.strokeStyle = rgba(PAL.iron, .97); ctx.lineWidth = 20;
  ctx.beginPath(); ctx.moveTo(X, Y0 + 235);
  ctx.quadraticCurveTo(X - 60, Y0 + 245, X - 120, Y0 + 195); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(X, Y0 + 235);
  ctx.quadraticCurveTo(X + 60, Y0 + 245, X + 120, Y0 + 195); ctx.stroke();
  // crown
  ctx.fillStyle = rgba(PAL.iron, .97);
  ctx.beginPath(); ctx.arc(X, Y0 + 238, 16, 0, 7); ctx.fill();
  // flukes: triangular palms at the arm ends, pointing up-out
  ctx.beginPath();
  ctx.moveTo(X - 120, Y0 + 195); ctx.lineTo(X - 168, Y0 + 128); ctx.lineTo(X - 96, Y0 + 158); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(X + 120, Y0 + 195); ctx.lineTo(X + 168, Y0 + 128); ctx.lineTo(X + 96, Y0 + 158); ctx.closePath(); ctx.fill();
  // edge highlight on the shank + a little rust, so the iron is not flat black
  ctx.strokeStyle = rgba(PAL.ironEdge, .5); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(X + 9, Y0 + 20); ctx.lineTo(X + 9, Y0 + 235); ctx.stroke();
  ctx.fillStyle = 'rgba(107,74,53,0.45)';
  ctx.beginPath(); ctx.ellipse(X - 4, Y0 + 120, 7, 26, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(X + 100, Y0 + 205, 12, 7, 0.5, 0, 7); ctx.fill();
  ctx.restore();
}
// ---------- the chain: taut links from the ring up out of frame ----------
function drawChain(t, cx, cy) {
  const p = ss(seg(t, 1.2, 3.0)); if (p <= 0) return;
  const sway = Math.sin(t * 0.4) * 0.01;
  const x0 = 540 - cx, y0 = 1283 + cy;
  const dx = 880 - 540, dy = 690 - 1283;
  const len = Math.hypot(dx, dy);
  const ang = Math.atan2(dy, dx) + sway;
  ctx.save(); ctx.globalAlpha = p;
  const n = Math.floor(len / 24);
  for (let i = 0; i <= n; i++) {
    const d = i * 24;
    const x = x0 + Math.cos(ang) * d, y = y0 + Math.sin(ang) * d;
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang + (i % 2 ? 0.5 : -0.5));
    ctx.strokeStyle = rgba(PAL.chain, .95); ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(0, 0, 10, 5.5, 0, 0, 7); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}
// ---------- foam wash over the anchor when a wave breaks (~24/32/44 s) ----------
function drawWash(t, cx, cy) {
  let a = 0;
  for (const tc of [24, 32, 44]) a = Math.max(a, Math.exp(-Math.pow((t - tc - 1.2) / 1.6, 2)));
  a *= 0.30; if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = PAL.foam;
  ctx.beginPath(); ctx.ellipse(540 - cx, 1470 + cy, 190, 60, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(540 - cx, 1400 + cy, 130, 34, 0, 0, 7); ctx.fill();
  ctx.restore();
}
// ---------- spray droplets + mist in the foreground ----------
function drawFg(t, cx, cy) {
  ctx.save();
  // mist bands drifting low over the sea
  ctx.fillStyle = 'rgba(143,163,189,0.08)';
  for (let i = 0; i < 2; i++) {
    const mx = 300 + i * 480 + Math.sin(t * .15 + i * 1.7) * 60 - cx * 1.4;
    const my = 1050 + i * 320 + cy * 1.4;
    ctx.beginPath(); ctx.ellipse(mx, my, 320, 26, 0, 0, 7); ctx.fill();
  }
  // spray droplets around the anchor's base, pulsing
  for (const s of SPRAY) {
    const a = 0.3 + 0.3 * Math.sin(t * 2.2 + s.ph);
    ctx.globalAlpha = Math.max(0, a);
    ctx.fillStyle = PAL.foam;
    ctx.beginPath(); ctx.arc(s.x - cx * 1.4, s.y + cy * 1.4, s.r, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- mono label: STILL HERE, 31–40.5 s ----------
// It sits in the clear sky band at y 180, centred — the gulls fly at
// y 300+, the title band (y 250–550) is untouched, nothing strikes
// through it (film 12 lesson: keep labels out of other objects' way).
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 31.0, 32.0)) * (1 - ss(seg(t, 39.5, 40.5))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.fillText('STILL HERE', 540 - cx, 180 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in pale warm brown, max 4 ----------
// DARK FILM: the halo behind notes is dark, not paper-coloured.
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba('#0b1220', .9); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || PAL.note, (o.a ?? .95)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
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
  // notes live in the quiet sea/sky, one at a time, never overlapping
  note(t, 7.0, 14.0, 490 - cx, 1420 + cy, 60, 980, 'the storm is not proof you are weak', { align: 'left', bend: 60 });
  note(t, 14.0, 20.0, 600 - cx, 1520 + cy, 1010, 1250, 'an anchor holds because it is heavy', { align: 'right', bend: 60 });
  note(t, 27.0, 34.0, 480 - cx, 1500 + cy, 60, 1180, 'they are water. you are iron.', { align: 'left', bend: 80 });
  note(t, 41.0, 47.0, 580 - cx, 760 + cy, 1010, 520, 'the waves will pass', { align: 'right', bend: 60 });
}

// ---------- per-word subtitles: PALE ink on the dark storm sea, dark halo ----------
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
  ctx.shadowColor = rgba('#0b1220', .95); ctx.shadowBlur = 18;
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
  drawFar(t, cx, cy);
  drawWaves(t, cx, cy);
  drawRocks(t, cx, cy);
  drawAnchor(t, cx, cy);
  drawChain(t, cx, cy);
  drawWash(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
