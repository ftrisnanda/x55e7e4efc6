// Embrace the Unknown — film 35 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE foggy wooden bridge with a lantern, tracked the whole film.
// A small cloaked figure carries one amber lantern across a plank bridge
// that disappears into the fog; the fog thins step by step until the far
// side appears. The fog is a curtain, not a wall — and the bridge is
// still there behind it.
// Palette: foggy dawn — soft grey-blue fog, pale silver sky, faint warm
// light; the ONLY strong colour is the warm amber lantern glow.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: fog sky + river + bridge
// + figure + lantern + fog banks.
// LESSON from film 8: mid-layer parallax (0.55) shifts objects toward centre
// — objects beside the focus live on the MAIN layer (or much wider world-x).
// Camera nearly fixed. MIXED film: notes, mono label and end card sit over
// the PALE fog (dark ink over a light halo, film 20/23/30's approach);
// subtitles sit over the mid-dark RIVER (pale ink over a dark halo,
// film 18/27/31's approach).
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 4.798, 'Look at this bridge. It disappears into the fog — and that is exactly the point.'],
  ['v02', 6.5, 5.259, 'The fog ahead is not a wall. It is a curtain, and the bridge is still there behind it.'],
  ['v03', 13.5, 5.708, 'You cannot see the other side. But you do not need to see it — you only need to take the next step.'],
  ['v04', 21.0, 4.512, 'Carry your lantern close. One small light is enough to find the next plank.'],
  ['v05', 27.5, 4.495, 'Every step forward thins the fog a little. What was hidden starts to appear.'],
  ['v06', 34.0, 4.563, 'The unknown is not empty. It is where everything you want has been waiting.'],
  ['v07', 40.5, 5.269, 'So walk into the fog. The bridge holds — and the far side is closer than it looks.'],
  ['v08', 50.0, 1.228, 'Embrace the unknown.'],
];
window.VO = VO;
// Footsteps on wood every 2 s from 4 s to 46 s; lantern lit ~1 s;
// fog thins 35–50 s; far side fades in 42–50 s. End card ~49.5 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 8.0, type: 'pencil' },
  { t: 17.0, type: 'pencil' },
  { t: 30.0, type: 'pencil' },
  { t: 42.0, type: 'pencil' },
  { t: 58.5, type: 'page' },
];
const STEPS = [4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46];
// Bridge geometry: recedes from a wide near edge (y 1560) to a vanishing
// point at (540, 880). deckY(f) / halfW(f) map depth f∈[0,1] to the deck.
const VP = { x: 540, y: 880 };
const NEAR_Y = 1560, NEAR_HW = 400, FAR_HW = 55;
const deckY = f => NEAR_Y - (NEAR_Y - VP.y) * Math.pow(f, 1.35);
const halfW = f => NEAR_HW - (NEAR_HW - FAR_HW) * f;
const PLANKS = 14;
const POST_F = [0.08, 0.32, 0.56, 0.80];

// ---------- palette: foggy dawn — silver-grey fog, grey-blue river ----------
const PAL = {
  skyTop: '#dfe6ea', skyLow: '#b9c6cf',
  glow: '#f2c9a0',
  star: '#f7f2e6',
  fog: '#dfe6ea', fogSoft: '#e8edf0',
  riverTop: '#8fa8b8', riverLow: '#5f7a8c',
  streak: '#dfe6ea',
  rock: '#4a5566', rockDark: '#38414f',
  wood: '#8a6a44', woodDark: '#6b4f30', woodEdge: '#5f452a', woodHi: '#a5855c',
  rope: '#a08a68',
  cloak: '#3d4a63', cloakDark: '#2e3850', cloakHi: '#55648a',
  skin: '#e9c39a',
  lantern: '#f2a63a', lanternCore: '#ffd98a', lanternFrame: '#3d3129',
  landing: '#7a5f3c', landingLight: '#f2a63a',
  ink: '#2b2520',            // DARK ink for notes/title/mono over the pale fog
  note: '#2b2520',
  mono: '#3d3129',
  subInk: '#f7ead3',         // PALE ink for subtitles over the dark river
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

// ---------- world: the bridge, built once ----------
const MOTES = [];
const STARS = [[180, 180], [320, 120], [760, 200], [900, 140], [450, 240], [650, 110], [100, 320]];
const WISPS = [];
function build() {
  withSeed(35, () => {
    for (let i = 0; i < 8; i++) MOTES.push({ x: rnd(380, 700), y: rnd(900, 1500), r: rnd(1.5, 3.5), ph: rnd(0, 6.28), sp: rnd(6, 14) });
    for (let i = 0; i < 3; i++) WISPS.push({ x: rnd(100, 980), y: [500, 950, 1350][i], rx: rnd(220, 320), ry: rnd(40, 70), sp: rnd(4, 9), ph: rnd(0, 6.28) });
  });
  window.PL_COUNTS = { far: 12, mid: 0, main: 36, fg: 1, motes: 8, notes: 4, mono: 1, totalObjects: 62 };
}

// fog thinning factor: 1.0 thick early, 0.38 by 50 s
const thinF = t => 1 - 0.62 * seg(t, 35, 50);

// ---------- fog sky + dawn glow + fading stars + far fog banks ----------
function drawSky(t, cx, cy) {
  const sg = ctx.createLinearGradient(0, 0, 0, 1150);
  sg.addColorStop(0, rgba(PAL.skyTop, .97));
  sg.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, 1150);
  // faint warm dawn glow behind the fog at the vanishing point
  const GX = VP.x - cx * .25, GY = VP.y + cy * .25;
  const glowA = 0.30 + 0.18 * seg(t, 35, 50);
  const gl = ctx.createRadialGradient(GX, GY, 10, GX, GY, 340);
  gl.addColorStop(0, `rgba(242,201,160,${glowA})`);
  gl.addColorStop(1, 'rgba(242,201,160,0)');
  ctx.fillStyle = gl; ctx.fillRect(GX - 350, GY - 350, 700, 700);
  // seven dawn stars fading out over the first 15 s
  const sa = (1 - ss(seg(t, 0, 15))) * 0.85;
  if (sa > 0.01) {
    ctx.save(); ctx.globalAlpha = sa; ctx.fillStyle = rgba(PAL.star, .95);
    for (const [sx, sy] of STARS) {
      ctx.beginPath(); ctx.arc(sx - cx * .25, sy + cy * .25, 3, 0, 7); ctx.fill();
    }
    ctx.restore();
  }
  // far fog banks around the vanishing point, thinning 35–50 s
  const fa = 0.75 * thinF(t);
  ctx.save();
  ctx.fillStyle = rgba(PAL.fog, fa);
  ctx.beginPath(); ctx.ellipse(380 - cx * .25, 860 + cy * .25, 220, 90, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(540 - cx * .25, 820 + cy * .25, 260, 100, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(720 - cx * .25, 870 + cy * .25, 200, 85, 0, 0, 7); ctx.fill();
  ctx.restore();
}
// ---------- grey-blue river below + faint reflections ----------
function drawRiver(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const sg = ctx.createLinearGradient(0, 1150, 0, H);
  sg.addColorStop(0, rgba(PAL.riverTop, .97));
  sg.addColorStop(1, rgba(PAL.riverLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 1150 + cy, W, H - 1150);
  // soft shadow where the fog meets the water
  const sh = ctx.createLinearGradient(0, 1150, 0, 1210);
  sh.addColorStop(0, 'rgba(74,85,102,0.35)');
  sh.addColorStop(1, 'rgba(74,85,102,0)');
  ctx.fillStyle = sh; ctx.fillRect(0, 1150 + cy, W, 60);
  // faint reflection streaks, shimmering slowly
  ctx.fillStyle = rgba(PAL.streak, .9);
  const streaks = [[1250, 120, 300], [1400, 700, 260], [1650, 180, 340], [1800, 620, 300]];
  streaks.forEach(([sy, sx, len], k) => {
    ctx.globalAlpha = p * (0.14 + 0.08 * Math.sin(t * 0.7 + k * 1.7));
    ctx.beginPath(); ctx.ellipse(sx - cx, sy + cy, len / 2, 5, 0, 0, 7); ctx.fill();
  });
  ctx.globalAlpha = p;
  // two dark rocks at the banks
  ctx.fillStyle = rgba(PAL.rock, .95);
  ctx.beginPath(); ctx.ellipse(110 - cx, 1600 + cy, 70, 34, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(970 - cx, 1640 + cy, 80, 40, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.rockDark, .9);
  ctx.beginPath(); ctx.ellipse(110 - cx, 1612 + cy, 46, 18, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(970 - cx, 1654 + cy, 54, 20, 0, 0, 7); ctx.fill();
  ctx.restore();
}
// ---------- the wooden plank bridge, receding into the fog ----------
function drawBridge(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  // deck shadow on the water
  ctx.fillStyle = 'rgba(56,65,79,0.30)';
  ctx.beginPath();
  ctx.moveTo(540 - NEAR_HW - 10 - cx, NEAR_Y + 26 + cy);
  ctx.lineTo(540 + NEAR_HW + 10 - cx, NEAR_Y + 26 + cy);
  ctx.lineTo(540 + FAR_HW - cx, VP.y + 18 + cy);
  ctx.lineTo(540 - FAR_HW - cx, VP.y + 18 + cy);
  ctx.closePath(); ctx.fill();
  // 14 planks, closer together toward the vanishing point
  for (let k = 0; k < PLANKS; k++) {
    const f0 = k / PLANKS, f1 = Math.min(1, (k + 1) / PLANKS - 0.008);
    const y0 = deckY(f0) + cy, y1 = deckY(f1) + cy;
    const hw0 = halfW(f0), hw1 = halfW(f1);
    ctx.fillStyle = rgba(k % 2 ? PAL.wood : PAL.woodDark, .96);
    ctx.beginPath();
    ctx.moveTo(540 - hw0 - cx, y0); ctx.lineTo(540 + hw0 - cx, y0);
    ctx.lineTo(540 + hw1 - cx, y1); ctx.lineTo(540 - hw1 - cx, y1);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(PAL.woodEdge, .7); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(540 - hw0 - cx, y0); ctx.lineTo(540 + hw0 - cx, y0); ctx.stroke();
  }
  // deck edge rails (thin lighter lines along both edges)
  ctx.strokeStyle = rgba(PAL.woodHi, .8); ctx.lineWidth = 3;
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(540 + s * NEAR_HW - cx, NEAR_Y + cy);
    ctx.lineTo(540 + s * FAR_HW - cx, VP.y + cy);
    ctx.stroke();
  }
  // posts: 4 per side, shrinking toward the vanishing point
  const postTops = { L: [], R: [] };
  for (const f of POST_F) {
    const y = deckY(f) + cy, hw = halfW(f);
    const h = lerp(120, 42, f), w = lerp(24, 11, f);
    for (const s of [-1, 1]) {
      const px = 540 + s * hw - cx;
      ctx.fillStyle = rgba(PAL.woodDark, .96);
      ctx.fillRect(px - w / 2, y - h, w, h);
      ctx.fillStyle = rgba(PAL.woodHi, .9);
      ctx.beginPath(); ctx.arc(px, y - h, w / 2, 0, 7); ctx.fill();
      (s < 0 ? postTops.L : postTops.R).push([px, y - h]);
    }
  }
  // ropes sagging between consecutive post tops, both sides
  ctx.strokeStyle = rgba(PAL.rope, .9); ctx.lineCap = 'round';
  for (const side of [postTops.L, postTops.R]) {
    for (let i = 0; i < side.length - 1; i++) {
      const [x0, y0] = side[i], [x1, y1] = side[i + 1];
      ctx.lineWidth = lerp(7, 3, POST_F[i]);
      const pts = qcurve(x0, y0, x1, y1, 22, 12);
      ctx.beginPath(); pts.forEach(([px, py], j) => j ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.stroke();
    }
  }
  ctx.restore();
}
// ---------- the far landing, fading in as the fog thins (42–50 s) ----------
function drawFarLanding(t, cx, cy) {
  const p = ss(seg(t, 42, 50)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  // small wooden platform at the vanishing point
  ctx.fillStyle = rgba(PAL.landing, .95);
  ctx.beginPath();
  ctx.moveTo(470 - cx, 900 + cy); ctx.lineTo(610 - cx, 900 + cy);
  ctx.lineTo(600 - cx, 872 + cy); ctx.lineTo(480 - cx, 872 + cy);
  ctx.closePath(); ctx.fill();
  // one post + a faint warm light on the far side
  ctx.fillStyle = rgba(PAL.woodDark, .95);
  ctx.fillRect(588 - cx, 830 + cy, 10, 44);
  const gl = ctx.createRadialGradient(540 - cx, 852 + cy, 4, 540 - cx, 852 + cy, 70);
  gl.addColorStop(0, 'rgba(242,166,58,0.55)');
  gl.addColorStop(1, 'rgba(242,166,58,0)');
  ctx.fillStyle = gl; ctx.fillRect(470 - cx, 782 + cy, 140, 140);
  ctx.fillStyle = rgba(PAL.landingLight, .95);
  ctx.beginPath(); ctx.arc(540 - cx, 852 + cy, 8, 0, 7); ctx.fill();
  ctx.restore();
}
// ---------- the cloaked figure walking up the bridge, lantern in hand ----------
function drawFigure(t, cx, cy) {
  const p = ss(seg(t, 1.0, 2.5)); if (p <= 0) return;
  const prog = seg(t, 2, 48); if (prog <= 0) return;
  const f = prog;
  const fx = 540 + Math.sin(t * 0.9) * 6 * (1 - f) - cx;
  const fy = deckY(f) + cy;
  const sc = lerp(1.0, 0.38, f);
  const walking = prog < 1;
  const bob = walking ? Math.abs(Math.sin(t * 3.0)) * 5 * sc : 0;
  const step = Math.sin(t * 3.0);
  ctx.save(); ctx.globalAlpha = p;
  // lantern glow first (behind the figure), flickering gently
  const lx0 = fx + 52 * sc, ly0 = fy - 68 * sc - bob;
  const flick = 0.9 + 0.1 * Math.sin(t * 7);
  const gr = lerp(130, 55, f) * flick;
  const gl = ctx.createRadialGradient(lx0, ly0, 4, lx0, ly0, gr);
  gl.addColorStop(0, 'rgba(242,166,58,0.5)');
  gl.addColorStop(1, 'rgba(242,166,58,0)');
  ctx.fillStyle = gl; ctx.fillRect(lx0 - gr, ly0 - gr, gr * 2, gr * 2);
  // soft amber reflection of the lantern on the river below
  ctx.fillStyle = 'rgba(242,166,58,0.14)';
  ctx.beginPath(); ctx.ellipse(fx, 1700 + cy, 26, 90, 0, 0, 7); ctx.fill();
  // cloak: trapezoid from shoulders to hem
  ctx.fillStyle = rgba(PAL.cloak, .96);
  ctx.beginPath();
  ctx.moveTo(fx - 24 * sc, fy - 118 * sc - bob);
  ctx.lineTo(fx + 24 * sc, fy - 118 * sc - bob);
  ctx.lineTo(fx + 40 * sc, fy - bob);
  ctx.lineTo(fx - 40 * sc, fy - bob);
  ctx.closePath(); ctx.fill();
  // cloak highlight edge (left side catches the lantern light)
  ctx.strokeStyle = rgba(PAL.cloakHi, .8); ctx.lineWidth = 3 * sc;
  ctx.beginPath(); ctx.moveTo(fx - 24 * sc, fy - 118 * sc - bob); ctx.lineTo(fx - 40 * sc, fy - bob); ctx.stroke();
  // hood + face
  ctx.fillStyle = rgba(PAL.cloakDark, .96);
  ctx.beginPath(); ctx.arc(fx, fy - 130 * sc - bob, 20 * sc, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.skin, .95);
  ctx.beginPath(); ctx.ellipse(fx + 3 * sc, fy - 128 * sc - bob, 9 * sc, 11 * sc, 0, 0, 7); ctx.fill();
  // feet, stepping alternately
  ctx.fillStyle = rgba(PAL.cloakDark, .95);
  ctx.beginPath(); ctx.ellipse(fx - 14 * sc, fy - 2 - bob + step * 4 * sc, 8 * sc, 5 * sc, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(fx + 14 * sc, fy - 2 - bob - step * 4 * sc, 8 * sc, 5 * sc, 0, 0, 7); ctx.fill();
  // arm reaching out to the lantern
  ctx.strokeStyle = rgba(PAL.cloak, .96); ctx.lineWidth = 10 * sc; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(fx + 18 * sc, fy - 95 * sc - bob); ctx.lineTo(lx0, ly0 + 6 * sc); ctx.stroke();
  // the lantern: dark frame, amber glass, swinging slightly
  const swing = Math.sin(t * 1.2) * 0.12;
  ctx.save(); ctx.translate(lx0, ly0); ctx.rotate(swing);
  ctx.fillStyle = rgba(PAL.lanternFrame, .95);
  ctx.fillRect(-9 * sc, -14 * sc, 18 * sc, 26 * sc);
  ctx.fillStyle = rgba(PAL.lantern, .95);
  ctx.fillRect(-6 * sc, -10 * sc, 12 * sc, 18 * sc);
  ctx.fillStyle = rgba(PAL.lanternCore, .95);
  ctx.beginPath(); ctx.arc(0, -1 * sc, 5 * sc, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.lanternFrame, .95);
  ctx.fillRect(-4 * sc, -18 * sc, 8 * sc, 4 * sc);
  ctx.restore();
  ctx.restore();
}
// ---------- drifting fog wisps + lantern-light motes (foreground) ----------
function drawFg(t, cx, cy) {
  ctx.save();
  for (const w of WISPS) {
    const wx = w.x + Math.sin(t * 0.05 * w.sp + w.ph) * 40 - cx * 1.4;
    ctx.globalAlpha = 0.12 + 0.05 * Math.sin(t * 0.4 + w.ph);
    ctx.fillStyle = PAL.fogSoft;
    ctx.beginPath(); ctx.ellipse(wx, w.y + cy * 1.4, w.rx, w.ry, 0, 0, 7); ctx.fill();
  }
  for (const m of MOTES) {
    const mx = m.x + Math.sin(t * 0.2 + m.ph) * 14 - cx * 1.4;
    const my = m.y + Math.sin(t * 0.15 + m.ph * 2) * 10 + cy * 1.4;
    const a = 0.25 + 0.25 * Math.sin(t * 1.1 + m.ph);
    ctx.globalAlpha = Math.max(0, a);
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath(); ctx.arc(mx, my, m.r, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- mono label: WALK INTO THE FOG, 33–39 s ----------
// Clear pale fog band at y 520, above the bridge (880).
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 33.0, 34.0)) * (1 - ss(seg(t, 38.0, 39.0))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba('#f7ead3', .9); ctx.shadowBlur = 8;
  ctx.fillText('WALK INTO THE FOG', 540 - cx, 520 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in DARK ink (pale fog), max 4 ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba('#f7ead3', .9); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || PAL.note, (o.a ?? .95)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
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
  // notes live in the quiet fog band, one at a time, never overlapping;
  // leaders are kept SHORT (film 33 lesson: a 1000 px leader reads as a
  // scratch across the frame) — each text sits near its anchor
  note(t, 8.0, 14.5, 380 - cx, 860 + cy, 120, 800, 'the fog is a curtain, not a wall', { align: 'left', bend: 40, size: 28 });
  note(t, 17.0, 23.5, 590 - cx, 1330 + cy, 700, 1230, 'one light is enough', { align: 'left', bend: 40, size: 28 });
  note(t, 30.0, 36.5, 620 - cx, 820 + cy, 540, 660, 'every step thins the fog', { align: 'center', bend: 40, size: 28 });
  note(t, 42.0, 48.5, 540 - cx, 880 + cy, 540, 700, 'the far side is closer than it looks', { align: 'center', bend: 40, size: 28 });
}

// ---------- per-word subtitles: PALE ink on a dark halo ----------
// The subtitle zone sits over the mid-dark river, so a translucent dark
// band sits behind the text (dark ground, pale ink — film 18/27/31 lesson).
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
  // dark halo behind the whole subtitle block
  const bandH = lines.length * lh + 36;
  ctx.fillStyle = 'rgba(43,37,32,0.62)';
  roundRect(60, y0 - 52, 960, bandH, 18); ctx.fill();
  ctx.shadowColor = rgba('#2b2520', .9); ctx.shadowBlur = 10;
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
  drawSky(t, cx, cy);
  drawRiver(t, cx, cy);
  drawBridge(t, cx, cy);
  drawFarLanding(t, cx, cy);
  drawFigure(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
