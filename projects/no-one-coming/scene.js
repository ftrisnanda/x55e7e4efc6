// No One Is Coming to Save You — film 16 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE tall mirror on a wall, tracked the whole film. The mirror first shows
// a dark empty room, then slowly reveals a figure standing tall as dawn light
// fills it. Palette: deep slate blue night fading into warm peach dawn — the
// ONLY strong light is the dawn glow in the mirror and one warm lamp. No gold
// wash, no garden, no forest, no leaves.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: wall + window + tall mirror +
// door + boots + coat + stool + lamp. LESSON from film 8: mid-layer parallax
// (0.55) shifts objects toward centre — objects beside the focus live on the
// MAIN layer (or much wider world-x). Camera nearly fixed.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 4.96, 'Nobody is coming. No rescue, no knock on the door, no hero on the way.'],
  ['v02', 7.0, 7.253, 'You keep waiting for someone to save you — a friend, a sign, a miracle — but the waiting itself is the trap.'],
  ['v03', 14.5, 3.669, 'Look in the mirror. That person looking back at you is the rescue.'],
  ['v04', 20.5, 2.36, 'You are the one you have been waiting for all along.'],
  ['v05', 27.5, 3.618, 'So stand up. Put on the boots. Open the door yourself.'],
  ['v06', 34.5, 6.346, 'Dawn does not wait for the brave — it belongs to the ones who move, even when their hands are shaking.'],
  ['v07', 42.5, 4.096, 'Save yourself, one small step at a time, and watch who you become.'],
  ['v08', 49.0, 2.389, 'No one is coming to save you. You are.'],
];
window.VO = VO;
// Dawn begins in the window ~16 s. Figure appears in the mirror ~22 s.
// Door opens a crack ~28 s. Figure stands tall ~36 s. Light grows ~44 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 7.0, type: 'pencil' },
  { t: 10.0, type: 'brush', d: 2.0 },
  { t: 14.0, type: 'pencil' },
  { t: 20.0, type: 'brush', d: 2.0 },
  { t: 22.0, type: 'shimmer' },
  { t: 27.0, type: 'pencil' },
  { t: 28.0, type: 'creak' },
  { t: 30.0, type: 'step' },
  { t: 31.0, type: 'step' },
  { t: 30.0, type: 'brush', d: 2.4 },
  { t: 36.0, type: 'brush', d: 2.0 },
  { t: 41.0, type: 'pencil' },
  { t: 44.0, type: 'birds' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: slate-blue night fading into warm peach dawn ----------
const PAL = {
  wallTop: '#1c2b3e', wallLow: '#2c4258',
  dawn: '#f5d9b8', dawnDeep: '#f2c9a0',
  glassDarkTop: '#1a2530', glassDarkLow: '#2c3a48',
  figure: '#46586a', figureRim: '#f5d9b8',
  lamp: '#ffb347', lampGlow: '#ffcf8a',
  wood: '#3a2c20', woodLight: '#54402c',
  doorDark: '#141c26', doorPanel: '#2e3d4c',
  boot: '#4a3220', bootLight: '#6b4a2e',
  coat: '#3d4a58', coatShade: '#2e3947',
  stool: '#54402c',
  ink: '#22303c',
  note: '#c9a86a', mono: '#c9b18a',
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
  withSeed(16, () => {
    for (let i = 0; i < 10; i++) MOTES.push({ x: rnd(200, 900), y: rnd(200, 700), r: rnd(1.5, 3), ph: rnd(0, 6.28), sp: rnd(4, 10), a: rnd(.3, .6) });
    for (let i = 0; i < 12; i++) STARS.push({ x: rnd(760, 1000), y: rnd(190, 420), r: rnd(1, 2.2), a: rnd(.4, .9) });
  });
  window.PL_COUNTS = { far: 4, mid: 0, main: 30, fg: 1, motes: 10, notes: 4, mono: 1, totalObjects: 50 };
}

// dawn factor: 0 at night, 1 at full dawn (16–46 s)
const dawnF = t => ss(seg(t, 16, 46));

// ---------- wall: slate blue gradient + peach dawn wash growing on the right ----------
function drawWall(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, rgba(PAL.wallTop, .97)); g.addColorStop(1, rgba(PAL.wallLow, .97));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // warm dawn wash spreading from the window across the wall
  const d = dawnF(t);
  if (d > 0) {
    const wash = ctx.createRadialGradient(880 - cx * .25, 380 + cy * .25, 20, 880 - cx * .25, 380 + cy * .25, 620);
    wash.addColorStop(0, `rgba(245,217,184,${(.28 * d).toFixed(3)})`); wash.addColorStop(1, 'rgba(245,217,184,0)');
    ctx.fillStyle = wash; ctx.fillRect(0, 0, W, H);
  }
}
// ---------- window, top-right: night sky turning to peach dawn ----------
function drawWindow(t, cx, cy) {
  const p = ss(seg(t, 0.8, 2.8)); if (p <= 0) return;
  const X0 = 740 - cx, Y0 = 170 + cy, X1 = 1020 - cx, Y1 = 620 + cy;
  const d = dawnF(t);
  ctx.save(); ctx.globalAlpha = p;
  // sky inside the window: night at first, peach dawn over it
  const sky = ctx.createLinearGradient(0, Y0, 0, Y1);
  sky.addColorStop(0, rgba(PAL.glassDarkTop, .97)); sky.addColorStop(1, rgba(PAL.glassDarkLow, .97));
  ctx.fillStyle = sky; ctx.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  if (d > 0) {
    const dn = ctx.createLinearGradient(0, Y0, 0, Y1);
    dn.addColorStop(0, `rgba(174,191,208,${(.9 * d).toFixed(3)})`); dn.addColorStop(1, `rgba(245,217,184,${(.95 * d).toFixed(3)})`);
    ctx.fillStyle = dn; ctx.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  }
  // stars, fading as dawn comes
  ctx.save(); ctx.globalAlpha = p * (1 - d) * .9;
  ctx.fillStyle = '#e8eef4';
  for (const s of STARS) { ctx.beginPath(); ctx.arc(s.x - cx, s.y + cy, s.r, 0, 7); ctx.fill(); }
  ctx.restore();
  // small moon, fading out 20–40 s
  const moon = 1 - ss(seg(t, 20, 40));
  if (moon > 0) {
    ctx.save(); ctx.globalAlpha = p * moon * .9;
    ctx.fillStyle = '#eef1e8';
    ctx.beginPath(); ctx.arc(950 - cx, 260 + cy, 26, 0, 7); ctx.fill();
    ctx.restore();
  }
  // sun glow growing at the bottom of the window 34–50 s
  const sg = ss(seg(t, 34, 50));
  if (sg > 0) {
    const gx = 880 - cx, gy = 560 + cy;
    const halo = ctx.createRadialGradient(gx, gy, 8, gx, gy, 200);
    halo.addColorStop(0, `rgba(245,217,184,${(.7 * sg).toFixed(3)})`); halo.addColorStop(1, 'rgba(245,217,184,0)');
    ctx.fillStyle = halo; ctx.fillRect(gx - 200, gy - 200, 400, 400);
  }
  // frame: outer + vertical bar + horizontal bar (low, clear of the end-card title)
  ctx.fillStyle = rgba(PAL.wood, .97);
  ctx.fillRect(X0 - 12, Y0 - 12, X1 - X0 + 24, 14);
  ctx.fillRect(X0 - 12, Y1 - 2, X1 - X0 + 24, 14);
  ctx.fillRect(X0 - 12, Y0 - 12, 14, Y1 - Y0 + 24);
  ctx.fillRect(X1 - 2, Y0 - 12, 14, Y1 - Y0 + 24);
  ctx.fillRect(874 - cx, Y0, 10, Y1 - Y0);
  ctx.fillRect(X0, 514 + cy, X1 - X0, 10);
  ctx.restore();
}
// ---------- the tall mirror, centre: dark glass, then a figure in the dawn ----------
function drawMirror(t, cx, cy) {
  const p = ss(seg(t, 0.5, 2.5)); if (p <= 0) return;
  const X0 = 390 - cx, Y0 = 580 + cy, X1 = 690 - cx, Y1 = 1440 + cy;
  const d = dawnF(t);
  ctx.save(); ctx.globalAlpha = p;
  // glass: dark empty room at first, dawn glow filling it from the top
  const glass = ctx.createLinearGradient(0, Y0, 0, Y1);
  glass.addColorStop(0, rgba(PAL.glassDarkTop, .97)); glass.addColorStop(1, rgba(PAL.glassDarkLow, .97));
  ctx.fillStyle = glass; ctx.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  if (d > 0) {
    const dn = ctx.createLinearGradient(0, Y0, 0, Y1);
    dn.addColorStop(0, `rgba(245,217,184,${(.85 * d).toFixed(3)})`); dn.addColorStop(.55, `rgba(242,201,160,${(.55 * d).toFixed(3)})`); dn.addColorStop(1, 'rgba(242,201,160,0)');
    ctx.fillStyle = dn; ctx.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  }
  // the figure: faint at first, standing tall in the glass by ~44 s,
  // rising slightly as it appears (from +24 px to 0)
  const fa = ss(seg(t, 22, 44));
  if (fa > 0) {
    const rise = (1 - fa) * 24;
    const FX = 540 - cx, HY = 860 + cy + rise;
    ctx.save(); ctx.globalAlpha = p * fa;
    ctx.fillStyle = rgba(PAL.figure, .95);
    // head
    ctx.beginPath(); ctx.arc(FX, HY, 42, 0, 7); ctx.fill();
    // shoulders + torso, tapering down to the bottom of the glass
    ctx.beginPath();
    ctx.moveTo(FX - 78, HY + 78);
    ctx.quadraticCurveTo(FX - 108, HY + 110, FX - 96, HY + 190);
    ctx.lineTo(FX - 70, Y1);
    ctx.lineTo(FX + 70, Y1);
    ctx.lineTo(FX + 96, HY + 190);
    ctx.quadraticCurveTo(FX + 108, HY + 110, FX + 78, HY + 78);
    ctx.quadraticCurveTo(FX, HY + 46, FX - 78, HY + 78);
    ctx.closePath(); ctx.fill();
    // peach rim light on the figure's dawn side, growing with the dawn
    if (d > 0) {
      ctx.save(); ctx.globalAlpha = p * fa * d * .9;
      ctx.strokeStyle = rgba(PAL.figureRim, .95); ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(FX, HY, 42, -0.9, 0.9); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(FX + 84, HY + 92); ctx.quadraticCurveTo(FX + 106, HY + 130, FX + 94, HY + 200); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }
  // frame
  ctx.fillStyle = rgba(PAL.wood, .97);
  ctx.fillRect(X0 - 14, Y0 - 14, X1 - X0 + 28, 16);
  ctx.fillRect(X0 - 14, Y1 - 2, X1 - X0 + 28, 16);
  ctx.fillRect(X0 - 14, Y0 - 14, 16, Y1 - Y0 + 28);
  ctx.fillRect(X1 - 2, Y0 - 14, 16, Y1 - Y0 + 28);
  ctx.restore();
}
// ---------- door, left: slightly ajar from ~28 s, warm light through the gap ----------
function drawDoor(t, cx, cy) {
  const p = ss(seg(t, 1.0, 3.0)); if (p <= 0) return;
  const X0 = 30 - cx, Y0 = 1020 + cy, X1 = 270 - cx, Y1 = 1720 + cy;
  const open = ss(seg(t, 28, 40));
  ctx.save(); ctx.globalAlpha = p;
  // dark interior behind the door
  ctx.fillStyle = rgba(PAL.doorDark, .97); ctx.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
  // warm light spilling through the gap onto the floor, growing as it opens
  if (open > 0) {
    ctx.save(); ctx.globalAlpha = p * open * .55;
    ctx.fillStyle = PAL.dawn;
    ctx.beginPath();
    ctx.moveTo(X0, Y1); ctx.lineTo(X0 + 300 * open, Y1);
    ctx.lineTo(X0 + 190 * open, Y1 - 150); ctx.lineTo(X0, Y1 - 150);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    // the gap itself: a warm sliver at the hinge side
    ctx.save(); ctx.globalAlpha = p * open * .9;
    ctx.fillStyle = PAL.dawnDeep;
    ctx.fillRect(X0, Y0, 10 + 26 * open, Y1 - Y0);
    ctx.restore();
  }
  // the door panel, swung open from the left hinge: left edge pulls right as it opens
  const panel = ctx.createLinearGradient(X0, 0, X1, 0);
  panel.addColorStop(0, rgba(PAL.doorPanel, .97)); panel.addColorStop(1, rgba(PAL.woodLight, .97));
  ctx.fillStyle = panel;
  ctx.beginPath();
  ctx.moveTo(X0 + 120 * open, Y0 + 14 * open);
  ctx.lineTo(X1, Y0);
  ctx.lineTo(X1, Y1);
  ctx.lineTo(X0 + 120 * open, Y1 - 14 * open);
  ctx.closePath(); ctx.fill();
  // door knob
  ctx.fillStyle = rgba(PAL.lamp, .9);
  ctx.beginPath(); ctx.arc(X1 - 34, Y0 + 340, 9, 0, 7); ctx.fill();
  // frame
  ctx.fillStyle = rgba(PAL.wood, .97);
  ctx.fillRect(X0 - 10, Y0 - 10, X1 - X0 + 20, 12);
  ctx.fillRect(X0 - 10, Y0 - 10, 12, Y1 - Y0 + 20);
  ctx.fillRect(X1 - 2, Y0 - 10, 12, Y1 - Y0 + 20);
  ctx.restore();
}
// ---------- boots by the door, coat on a hook, stool, lamp ----------
function drawFurniture(t, cx, cy) {
  const p = ss(seg(t, 1.2, 3.2)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  // coat on a hook above the door — one dark coat, shoulders + body + sleeves
  ctx.fillStyle = rgba(PAL.coatShade, .95);
  ctx.beginPath(); ctx.arc(150 - cx, 700 + cy, 7, 0, 7); ctx.fill(); // hook
  ctx.fillStyle = rgba(PAL.coat, .95);
  ctx.beginPath();
  ctx.moveTo(96 - cx, 730 + cy);
  ctx.quadraticCurveTo(150 - cx, 706 + cy, 204 - cx, 730 + cy);
  ctx.lineTo(216 - cx, 780 + cy);
  ctx.lineTo(200 - cx, 1010 + cy);
  ctx.lineTo(100 - cx, 1010 + cy);
  ctx.lineTo(84 - cx, 780 + cy);
  ctx.closePath(); ctx.fill();
  // sleeves
  ctx.beginPath(); ctx.moveTo(96 - cx, 740 + cy); ctx.lineTo(70 - cx, 880 + cy); ctx.lineTo(88 - cx, 890 + cy); ctx.lineTo(108 - cx, 760 + cy); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(204 - cx, 740 + cy); ctx.lineTo(230 - cx, 880 + cy); ctx.lineTo(212 - cx, 890 + cy); ctx.lineTo(192 - cx, 760 + cy); ctx.closePath(); ctx.fill();
  // boots by the door — a pair, dark leather, one slightly ahead
  const boot = (bx, by, s) => {
    ctx.fillStyle = rgba(PAL.boot, .95);
    ctx.beginPath();
    ctx.moveTo(bx, by); ctx.lineTo(bx + 34 * s, by); ctx.lineTo(bx + 34 * s, by - 62 * s);
    ctx.lineTo(bx + 52 * s, by - 62 * s); ctx.lineTo(bx + 52 * s, by - 34 * s);
    ctx.lineTo(bx + 78 * s, by - 14 * s); ctx.lineTo(bx + 78 * s, by);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(PAL.bootLight, .8);
    ctx.fillRect(bx + 6, by - 56 * s, 8, 40 * s);
  };
  boot(300 - cx, 1635 + cy, 1);
  boot(392 - cx, 1635 + cy, 0.92);
  // small side table under the window + warm lamp on it
  ctx.fillStyle = rgba(PAL.stool, .95);
  ctx.fillRect(800 - cx, 1300 + cy, 180, 14);
  ctx.fillRect(816 - cx, 1314 + cy, 10, 106);
  ctx.fillRect(954 - cx, 1314 + cy, 10, 106);
  // lamp glow (the one warm light in the dark room, on from the start)
  const LGX = 890 - cx, LGY = 1180 + cy;
  const halo = ctx.createRadialGradient(LGX, LGY, 8, LGX, LGY, 230);
  halo.addColorStop(0, 'rgba(255,179,71,0.4)'); halo.addColorStop(1, 'rgba(255,179,71,0)');
  ctx.fillStyle = halo; ctx.fillRect(LGX - 230, LGY - 230, 460, 460);
  // lamp: stem + amber shade
  ctx.fillStyle = rgba(PAL.wood, .95);
  ctx.fillRect(LGX - 4, 1240 + cy, 8, 60);
  ctx.beginPath(); ctx.ellipse(LGX, 1300 + cy, 26, 6, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.lamp, .95);
  ctx.beginPath();
  ctx.moveTo(LGX - 52, 1240 + cy); ctx.lineTo(LGX + 52, 1240 + cy);
  ctx.lineTo(LGX + 38, 1150 + cy); ctx.lineTo(LGX - 38, 1150 + cy);
  ctx.closePath(); ctx.fill();
  // stool, bottom-right under the mirror's right side
  ctx.fillStyle = rgba(PAL.stool, .95);
  ctx.beginPath(); ctx.ellipse(790 - cx, 1500 + cy, 90, 16, 0, 0, 7); ctx.fill();
  ctx.fillRect(716 - cx, 1510 + cy, 10, 170);
  ctx.fillRect(786 - cx, 1510 + cy, 10, 170);
  ctx.fillRect(856 - cx, 1510 + cy, 10, 170);
  ctx.restore();
}
// ---------- dust motes drifting in the dawn light ----------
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
// ---------- mono label: WAITING → MOVING, 31–40.5 s ----------
// It sits in the wall band just below the mirror (y 1470), right-aligned to
// x 700 — boots start at y 1520, the stool at y 1500, so nothing strikes
// through it (film 12 lesson: keep labels out of other objects' way).
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 31.0, 32.0)) * (1 - ss(seg(t, 39.5, 40.5))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.fillText('WAITING → MOVING', 700 - cx, 1470 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in warm tan, max 4 ----------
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
  note(t, 7.0, 14.0, 700 - cx, 760 + cy, 1020, 700, 'the waiting is the trap', { align: 'right', bend: 40 });
  note(t, 14.0, 20.0, 400 - cx, 620 + cy, 60, 380, 'the person in the mirror', { align: 'left', bend: 60 });
  note(t, 27.0, 34.0, 390 - cx, 650 + cy, 60, 560, 'you are the rescue', { align: 'left', bend: 40 });
  note(t, 41.0, 47.0, 700 - cx, 800 + cy, 1020, 700, 'dawn belongs to the ones who move', { align: 'right', bend: 60 });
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
  drawMirror(t, cx, cy);
  drawDoor(t, cx, cy);
  drawFurniture(t, cx, cy);
  drawMotes(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
