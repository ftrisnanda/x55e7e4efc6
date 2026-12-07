// Breathe. Begin Again. — film 33 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE stretch of wet sand with footprints, tracked the whole film.
// A line of footprints walks along the shore, a wave rolls in and washes
// them away, the sand is smooth and clean again, and a fresh line of
// footprints begins. Yesterday is written in sand, not stone — the tide
// erases it every night, and every wave is a fresh start.
// Palette: dawn beach — soft sand cream, pale sea-blue water, peach morning
// sky; the ONLY strong colours are the warm amber sun low on the horizon
// and one small red shell. No gold wash, no garden.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: dawn sky + sun + clouds + gulls
// + sea + foam + wet sand + footprints + wave wash + shell + driftwood + crab.
// LESSON from film 8: mid-layer parallax (0.55) shifts objects toward centre
// — objects beside the focus live on the MAIN layer (or much wider world-x).
// Camera nearly fixed. LIGHT film: notes, mono label, end card and subtitles
// sit over PALE sky / sand (dark ink over a light halo, film 20/23/30's
// approach) — the dark-film pale-ink rule does NOT apply here.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 5.476, "Look at this beach. Yesterday's footprints are already gone — the tide washed them away."],
  ['v02', 7.5, 6.668, 'Yesterday is not written in stone. It is written in sand — and the sea erases it every single night.'],
  ['v03', 16.5, 6.494, 'Breathe in slowly. Breathe out slowly. What hurt you yesterday does not have to walk with you today.'],
  ['v04', 25.0, 5.177, 'Every wave is a fresh start. The sand is smooth again, waiting for your next step.'],
  ['v05', 32.0, 3.853, 'You do not have to carry the old footprints. Leave them to the tide.'],
  ['v06', 37.5, 5.013, 'One slow breath. One small step. That is how every new beginning starts.'],
  ['v07', 44.0, 4.203, 'The sun is rising over a clean shore, and today is yours to walk.'],
  ['v08', 50.0, 1.431, 'Breathe. Begin again.'],
];
window.VO = VO;
// The old footprints appear 4–24 s; the wave sweeps up the sand 28–34 s and
// washes them away (fading 30–36 s); fresh footprints begin 38–48 s.
// End card ~49.5 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 7.5, type: 'pencil' },
  { t: 16.5, type: 'pencil' },
  { t: 28.0, type: 'wash' },
  { t: 32.0, type: 'pencil' },
  { t: 44.0, type: 'pencil' },
  { t: 58.5, type: 'page' },
];
// the old footprint line, walking toward the sea (world coords) —
// kept above the subtitle band (top ~1648) so every print stays visible
const OLD_LINE = [[300, 1600], [660, 1160]];
const NEW_LINE = [[360, 1580], [600, 1200]];
function linePos(a, b, u) {
  return { x: a[0] + (b[0] - a[0]) * u, y: a[1] + (b[1] - a[1]) * u, ang: Math.atan2(b[1] - a[1], b[0] - a[0]) };
}
const OLD_PRINTS = [];
for (let k = 0; k < 10; k++) OLD_PRINTS.push(0.05 + k * 0.09);
const NEW_PRINTS = [];
for (let k = 0; k < 8; k++) NEW_PRINTS.push(0.06 + k * 0.12);

// ---------- palette: dawn beach — sand cream, pale sea, peach sky ----------
const PAL = {
  skyTop: '#f8dcc0', skyLow: '#f2e3cc',
  sun: '#f2a63a', sunCore: '#ffd98a',
  cloud: '#f7ead3',
  seaTop: '#8fb8c9', seaLow: '#6a9db0',
  foam: '#f7f2e6',
  sandTop: '#e8d9b8', sandLow: '#d5bd8f',
  sheen: '#cbb184',
  print: '#b89a6a', printDark: '#a3845a',
  shell: '#c33a2a', shellShade: '#9e2a1e',
  wood: '#8a6a48', woodDark: '#6d5236',
  crab: '#c96a4a', crabDark: '#a84e34',
  ink: '#2b2520',            // DARK ink for notes/title/mono/subtitles on pale ground
  note: '#2b2520',
  mono: '#3d3129',
  subInk: '#2b2520',         // DARK ink for subtitles over the pale sand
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

// ---------- world: the beach, built once ----------
const MOTES = [];
const CLOUDS = [
  { x: 180, y: 150, s: 1.0, sp: 3.0 },
  { x: 620, y: 210, s: 0.8, sp: 2.2 },
  { x: 120, y: 420, s: 0.7, sp: 2.6 },
];
function build() {
  withSeed(33, () => {
    for (let i = 0; i < 8; i++) MOTES.push({ x: rnd(150, 930), y: rnd(200, 550), r: rnd(1.5, 3.5), ph: rnd(0, 6.28), sp: rnd(6, 14) });
  });
  window.PL_COUNTS = { far: 10, mid: 0, main: 29, fg: 1, motes: 8, notes: 4, mono: 1, totalObjects: 53 };
}

// ---------- sky, sun, clouds, gulls ----------
function drawSky(t, cx, cy) {
  const sg = ctx.createLinearGradient(0, 0, 0, 640);
  sg.addColorStop(0, rgba(PAL.skyTop, .97));
  sg.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, 640);
  // the amber sun, low on the horizon, slowly rising, with a soft halo
  const SX = 820 - cx * .25, SY = 400 - 30 * seg(t, 0, 60) + cy * .25;
  const halo = ctx.createRadialGradient(SX, SY, 8, SX, SY, 190);
  halo.addColorStop(0, 'rgba(242,166,58,0.45)');
  halo.addColorStop(1, 'rgba(242,166,58,0)');
  ctx.fillStyle = halo; ctx.fillRect(SX - 200, SY - 200, 400, 400);
  ctx.fillStyle = rgba(PAL.sun, .95);
  ctx.beginPath(); ctx.arc(SX, SY, 45, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.sunCore, .95);
  ctx.beginPath(); ctx.arc(SX, SY, 28, 0, 7); ctx.fill();
  // three soft clouds drifting slowly
  ctx.fillStyle = rgba(PAL.cloud, .9);
  for (const c of CLOUDS) {
    const cxp = ((c.x + t * c.sp - 200) % 1280 + 1280) % 1280 - 100 - cx * .25;
    const cyp = c.y + cy * .25, s = c.s;
    ctx.beginPath();
    ctx.ellipse(cxp, cyp, 70 * s, 20 * s, 0, 0, 7); ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cxp - 40 * s, cyp + 8 * s, 44 * s, 15 * s, 0, 0, 7); ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cxp + 42 * s, cyp + 8 * s, 48 * s, 16 * s, 0, 0, 7); ctx.fill();
  }
  // two gulls crossing the dawn sky
  ctx.strokeStyle = 'rgba(43,37,32,0.7)'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
  for (let k = 0; k < 2; k++) {
    const bx = ((220 + k * 260 + t * 12 - 100) % 1280 + 1280) % 1280 - 100 - cx * .25;
    const by = 180 + k * 70 + Math.sin(t * 0.8 + k * 2) * 8 + cy * .25;
    const flap = Math.sin(t * 6 + k * 3) * 4;
    ctx.beginPath();
    ctx.moveTo(bx - 10, by); ctx.quadraticCurveTo(bx - 4, by - 6 - flap, bx, by);
    ctx.quadraticCurveTo(bx + 4, by - 6 - flap, bx + 10, by);
    ctx.stroke();
  }
}
// ---------- the pale sea + rolling foam ----------
function drawSea(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const sg = ctx.createLinearGradient(0, 640, 0, 1080);
  sg.addColorStop(0, rgba(PAL.seaTop, .97));
  sg.addColorStop(1, rgba(PAL.seaLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 640 + cy, W, 440);
  // three foam lines rolling toward the shore, drifting down slowly
  for (let k = 0; k < 3; k++) {
    const baseY = 700 + k * 120;
    const fy = baseY + 30 * Math.sin(t * 0.25 + k * 1.7) + cy;
    ctx.strokeStyle = rgba(PAL.foam, 0.55 + 0.15 * k);
    ctx.lineWidth = 7 - k; ctx.lineCap = 'round';
    ctx.beginPath();
    for (let x = 0; x <= 1080; x += 40) {
      const y = fy + Math.sin(x * 0.012 + t * 0.9 + k * 2.2) * 10;
      x === 0 ? ctx.moveTo(x - cx, y) : ctx.lineTo(x - cx, y);
    }
    ctx.stroke();
  }
  // horizon line where sea meets sky
  ctx.fillStyle = 'rgba(247,234,211,0.7)';
  ctx.fillRect(0, 636 + cy, W, 5);
  ctx.restore();
}
// ---------- wet sand with a glossy sheen band near the waterline ----------
function drawSand(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const sg = ctx.createLinearGradient(0, 1080, 0, H);
  sg.addColorStop(0, rgba(PAL.sandTop, .97));
  sg.addColorStop(1, rgba(PAL.sandLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 1080 + cy, W, H - 1080);
  // wet sheen: a slightly darker, glossier band just below the waterline
  const wg = ctx.createLinearGradient(0, 1080, 0, 1240);
  wg.addColorStop(0, rgba(PAL.sheen, .55));
  wg.addColorStop(1, rgba(PAL.sheen, 0));
  ctx.fillStyle = wg; ctx.fillRect(0, 1080 + cy, W, 160);
  // a few smooth pebbles on the dry sand
  ctx.fillStyle = rgba('#c4a87e', .9);
  ctx.beginPath(); ctx.ellipse(120 - cx, 1860 + cy, 26, 12, 0.1, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(950 - cx, 1830 + cy, 32, 15, -0.08, 0, 7); ctx.fill();
  ctx.restore();
}
// ---------- footprints: one ellipse per step, alternating sides ----------
function drawPrints(t, cx, cy, line, prints, t0, t1, fadeT0, fadeT1) {
  const prog = seg(t, t0, t1);
  let fade = 1;
  if (fadeT0 !== null) fade = 1 - ss(seg(t, fadeT0, fadeT1));
  ctx.save();
  for (let k = 0; k < prints.length; k++) {
    const f = prints[k];
    const fp = ss(seg(prog, f, f + 0.05)) * fade; if (fp <= 0) continue;
    const pos = linePos(line[0], line[1], f);
    const side = (k % 2 === 0 ? -1 : 1) * 10;
    const px = pos.x + Math.cos(pos.ang + Math.PI / 2) * side - cx;
    const py = pos.y + Math.sin(pos.ang + Math.PI / 2) * side + cy;
    ctx.save(); ctx.globalAlpha = 0.75 * fp; ctx.translate(px, py); ctx.rotate(pos.ang);
    ctx.fillStyle = rgba(PAL.print, .95);
    ctx.beginPath(); ctx.ellipse(0, 0, 11, 6, 0, 0, 7); ctx.fill();
    ctx.fillStyle = rgba(PAL.printDark, .8);
    ctx.beginPath(); ctx.ellipse(0, 2, 7, 3.5, 0, 0, 7); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
// ---------- the wave wash: a foam edge sweeping up the sand 28–34 s,
// then receding 34–38 s, over the old footprints ----------
function drawWash(t, cx, cy) {
  const up = seg(t, 28, 34), down = seg(t, 34, 38);
  const wy = 1060 + (1560 - 1060) * up * (1 - down);
  if (up <= 0) return;
  const a = 0.9 * (1 - down * 0.5);
  ctx.save(); ctx.globalAlpha = a;
  // a thin sheet of water over the sand up to the wash line
  const wg = ctx.createLinearGradient(0, 1080, 0, wy);
  wg.addColorStop(0, 'rgba(143,184,201,0.35)');
  wg.addColorStop(1, 'rgba(143,184,201,0.55)');
  ctx.fillStyle = wg; ctx.fillRect(0, 1080 + cy, W, Math.max(0, wy - 1080));
  // the foam edge itself: a wavy white band
  ctx.strokeStyle = rgba(PAL.foam, .95);
  ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath();
  for (let x = 0; x <= 1080; x += 40) {
    const y = wy + Math.sin(x * 0.012 + t * 1.4) * 12 + cy;
    x === 0 ? ctx.moveTo(x - cx, y) : ctx.lineTo(x - cx, y);
  }
  ctx.stroke();
  ctx.restore();
}
// ---------- one small red shell ----------
function drawShell(t, cx, cy) {
  const p = ss(seg(t, 1.0, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const X = 870 - cx, Y = 1520 + cy;
  // fan-shaped shell, red with darker ridges
  ctx.fillStyle = rgba(PAL.shell, .95);
  ctx.beginPath();
  ctx.moveTo(X, Y);
  ctx.arc(X, Y, 34, Math.PI, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAL.shellShade, .85); ctx.lineWidth = 2.5; ctx.lineCap = 'round';
  for (let k = -2; k <= 2; k++) {
    const a = -Math.PI / 2 + k * 0.35;
    ctx.beginPath();
    ctx.moveTo(X, Y);
    ctx.lineTo(X + Math.cos(a) * 32, Y + Math.sin(a) * 32);
    ctx.stroke();
  }
  ctx.fillStyle = rgba(PAL.shellShade, .7);
  ctx.beginPath(); ctx.ellipse(X, Y + 2, 8, 4, 0, 0, 7); ctx.fill();
  ctx.restore();
}
// ---------- a piece of driftwood on the sand ----------
function drawWood(t, cx, cy) {
  const p = ss(seg(t, 1.0, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const X = 170 - cx, Y = 1280 + cy;
  ctx.strokeStyle = rgba(PAL.wood, .95); ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(X - 70, Y + 8); ctx.quadraticCurveTo(X, Y - 10, X + 80, Y + 4); ctx.stroke();
  ctx.strokeStyle = rgba(PAL.woodDark, .9); ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(X - 20, Y - 4); ctx.lineTo(X - 34, Y - 34); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(X + 40, Y - 2); ctx.lineTo(X + 58, Y - 26); ctx.stroke();
  ctx.restore();
}
// ---------- one small crab, sidestepping slowly 40–50 s ----------
function drawCrab(t, cx, cy) {
  const p = ss(seg(t, 2.0, 4.0)); if (p <= 0) return;
  const step = 30 * seg(t, 40, 50);
  const X = 280 + step - cx, Y = 1420 + cy;
  ctx.save(); ctx.globalAlpha = p;
  // legs
  ctx.strokeStyle = rgba(PAL.crabDark, .9); ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let k = -1; k <= 1; k++) {
    ctx.beginPath(); ctx.moveTo(X - 12 + k * 12, Y + 4); ctx.lineTo(X - 20 + k * 12, Y + 14); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(X - 12 + k * 12, Y + 4); ctx.lineTo(X - 4 + k * 12, Y + 14); ctx.stroke();
  }
  // claws
  ctx.fillStyle = rgba(PAL.crab, .95);
  ctx.beginPath(); ctx.arc(X - 18, Y - 6, 6, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(X + 18, Y - 6, 6, 0, 7); ctx.fill();
  // body
  ctx.beginPath(); ctx.ellipse(X, Y, 16, 11, 0, 0, 7); ctx.fill();
  // eyes on stalks
  ctx.strokeStyle = rgba(PAL.crabDark, .9); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(X - 6, Y - 8); ctx.lineTo(X - 7, Y - 16); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(X + 6, Y - 8); ctx.lineTo(X + 7, Y - 16); ctx.stroke();
  ctx.fillStyle = 'rgba(43,37,32,0.9)';
  ctx.beginPath(); ctx.arc(X - 7, Y - 17, 2.5, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(X + 7, Y - 17, 2.5, 0, 7); ctx.fill();
  ctx.restore();
}
// ---------- dust motes drifting in the dawn light (foreground) ----------
function drawFg(t, cx, cy) {
  ctx.save();
  for (const m of MOTES) {
    const mx = m.x + Math.sin(t * 0.2 + m.ph) * 14 - cx * 1.4;
    const my = m.y + Math.sin(t * 0.15 + m.ph * 2) * 10 + cy * 1.4;
    const a = 0.25 + 0.25 * Math.sin(t * 1.1 + m.ph);
    ctx.globalAlpha = Math.max(0, a);
    ctx.fillStyle = '#f7ead3';
    ctx.beginPath(); ctx.arc(mx, my, m.r, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- mono label: WRITTEN IN SAND, 25–31 s ----------
// Clear pale sky band at y 520, above the sea (640).
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 25.0, 26.0)) * (1 - ss(seg(t, 30.0, 31.0))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba('#f7ead3', .9); ctx.shadowBlur = 8;
  ctx.fillText('WRITTEN IN SAND', 540 - cx, 520 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in DARK ink (pale sky/sand), max 4 ----------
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
  // notes live in the quiet sky / sand bands, one at a time, never overlapping;
  // leaders are kept SHORT (film 32 lesson: a 1000 px leader reads as a
  // scratch across the frame) — each text sits near its anchor
  note(t, 7.5, 14.2, 330 - cx, 1590 + cy, 60, 1560, 'written in sand, not stone', { align: 'left', bend: 40, size: 28 });
  note(t, 16.5, 23.0, 700 - cx, 900 + cy, 1020, 560, 'the sea erases it', { align: 'right', bend: 40, size: 28 });
  note(t, 32.0, 35.9, 650 - cx, 1330 + cy, 1020, 1560, 'leave them to the tide', { align: 'right', bend: 40, size: 28 });
  note(t, 44.0, 48.2, 450 - cx, 1450 + cy, 60, 1560, 'a fresh start', { align: 'left', bend: 40, size: 28 });
}

// ---------- per-word subtitles: DARK ink on a light halo ----------
// The subtitle zone sits over the pale wet sand, so a translucent light band
// sits behind the text (light ground, dark ink — film 20/23/30 lesson).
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
  ctx.fillStyle = 'rgba(247,234,211,0.72)';
  roundRect(60, y0 - 52, 960, bandH, 18); ctx.fill();
  ctx.shadowColor = rgba('#f7ead3', .9); ctx.shadowBlur = 10;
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
  drawSea(t, cx, cy);
  drawSand(t, cx, cy);
  drawPrints(t, cx, cy, OLD_LINE, OLD_PRINTS, 4, 24, 30, 36);
  drawPrints(t, cx, cy, NEW_LINE, NEW_PRINTS, 38, 48, null, null);
  drawWash(t, cx, cy);
  drawShell(t, cx, cy);
  drawWood(t, cx, cy);
  drawCrab(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
