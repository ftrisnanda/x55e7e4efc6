// Believe Before You See It — film 15 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE glowing seed in a soil cross-section, tracked the whole film. The seed
// glows softly in the dark, roots reach down, the seed cracks open and one
// small sprout breaks the surface toward the light. Palette: pale dawn blue
// above, deep brown soil below — the ONLY glow is the golden seed and the
// first green sprout. No gold wash, no garden, no forest, no leaves except
// the sprout's own two tiny leaves.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: dawn sky + watering can + soil
// surface + glowing seed + roots + one sprout + stones. LESSON from film 8:
// mid-layer parallax (0.55) shifts objects toward centre — objects beside
// the focus live on the MAIN layer (or much wider world-x). Camera nearly fixed.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 5.199, 'Look at this seed. It sits in the dark, buried under the soil — and it believes anyway.'],
  ['v02', 7.0, 5.675, 'It has never seen the sun. It has never felt the rain on its leaves. And still, it grows.'],
  ['v03', 14.5, 4.295, 'You water what you cannot see yet. That is not foolish. That is faith.'],
  ['v04', 20.5, 5.162, 'Every morning you pour a little water on dark soil, and nothing answers back — yet.'],
  ['v05', 27.5, 5.474, 'But under the surface, roots are reaching down. The seed is cracking open in the dark.'],
  ['v06', 34.5, 4.002, 'Belief is planting in the dark and watering what no one else can see.'],
  ['v07', 42.5, 6.116, 'Then one morning, a small green sprout breaks the surface — and the light was waiting all along.'],
  ['v08', 49.0, 4.321, 'Believe before you see it. The sprout comes to those who keep watering.'],
];
window.VO = VO;
// Pour ~15 s. Roots ~22 s. Seed cracks open ~30 s. Sprout breaks the surface
// ~36 s, leaves unfurl ~40 s. Morning light grows ~44 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 7.0, type: 'pencil' },
  { t: 10.0, type: 'brush', d: 2.0 },
  { t: 14.0, type: 'pencil' },
  { t: 15.0, type: 'pour' },
  { t: 17.0, type: 'drip' },
  { t: 20.0, type: 'brush', d: 2.0 },
  { t: 22.0, type: 'soil' },
  { t: 24.0, type: 'pencil' },
  { t: 30.0, type: 'brush', d: 2.4 },
  { t: 30.0, type: 'pop' },
  { t: 32.0, type: 'rustle' },
  { t: 36.0, type: 'rustle' },
  { t: 41.0, type: 'pencil' },
  { t: 44.0, type: 'birds' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: dawn blue above, dark soil below, one golden glow ----------
const PAL = {
  skyTop: '#aebfd0', skyLow: '#f2e8d5',
  sun: '#f5edd8',
  soilTop: '#4a3520', soilLow: '#241708', soilEdge: '#6b4a2a',
  soilLight: '#5d4527',
  seed: '#d9a441', seedCore: '#f5c86b', seedDark: '#a87c2a',
  ink: '#2b2520',
  sprout: '#5a8a4a', sproutLight: '#7fb069', sproutDark: '#3e6334',
  root: '#8a6a45', rootDark: '#6b4f30',
  water: '#bcd6e8', waterDeep: '#8fb4cc',
  can: '#7a8a99', canDark: '#5a6878', canLight: '#9aabb8',
  hand: '#e8c4a0', handShade: '#c99e78',
  stone: '#5d4a33', stoneLight: '#6b563e',
  note: '#7d6a4d', mono: '#8a7a5e',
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
let ROOTS = [], SHOOT = [], SPROUT = [];
const STONES = [];
function build() {
  withSeed(15, () => {
    for (let i = 0; i < 10; i++) MOTES.push({ x: rnd(200, 900), y: rnd(150, 650), r: rnd(1.5, 3), ph: rnd(0, 6.28), sp: rnd(4, 10), a: rnd(.3, .6) });
    STONES.push({ x: 300, y: 950, r: 18 }, { x: 770, y: 900, r: 14 }, { x: 200, y: 1300, r: 16 },
      { x: 860, y: 1360, r: 15 }, { x: 380, y: 1560, r: 13 }, { x: 720, y: 1600, r: 12 }, { x: 150, y: 1420, r: 14 });
  });
  // roots reaching down from the seed — appear 20–34 s, painted in order
  const root = (pts, w) => ROOTS.push(mk(pts, w, PAL.root, { prof: 'tip', nb: 0, a: .9, rough: .3 }));
  root(qcurve(520, 1225, 460, 1450, 18, 10), 7);
  root(qcurve(540, 1230, 540, 1500, -8, 10), 8);
  root(qcurve(560, 1225, 625, 1440, -14, 10), 7);
  root(qcurve(530, 1220, 490, 1380, 10, 8), 5);
  // the shoot: from the seed's top up through the soil to the surface — 30–40 s
  SHOOT.push(mk(qcurve(540, 1130, 540, 770, 6, 12), 7, PAL.sproutLight, { prof: 'tip', nb: 0, a: .95, rough: .25 }));
  // the sprout above the surface: stem leaning toward the morning sun (top-left),
  // two tiny leaves at the tip — 36–46 s. The tip stays left of x 430 so the
  // end-card subline at y 645 (x 455–625) is never struck through (film 12 lesson).
  SPROUT.push(mk(qcurve(540, 765, 380, 680, -28, 12), 8, PAL.sprout, { prof: 'tip', nb: 0, a: .95, rough: .25 }));
  SPROUT.push(mk(qcurve(380, 680, 338, 648, -14, 8), 14, PAL.sproutLight, { prof: 'leaf', nb: 0, a: .95, rough: .2 }));
  SPROUT.push(mk(qcurve(380, 680, 422, 646, 14, 8), 14, PAL.sprout, { prof: 'leaf', nb: 0, a: .95, rough: .2 }));
  window.PL_COUNTS = { far: 4, mid: 0, main: 30, fg: 1, motes: 10, notes: 4, mono: 1, totalObjects: 50 };
}

// ---------- sky: pale dawn blue to warm cream at the horizon ----------
function drawSky(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 760);
  g.addColorStop(0, rgba(PAL.skyTop, .97)); g.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 760);
  // morning sun glow, top-left
  const gx = 280 - cx * .25, gy = 220 + cy * .25;
  const halo = ctx.createRadialGradient(gx, gy, 10, gx, gy, 260);
  halo.addColorStop(0, rgba(PAL.sun, .55)); halo.addColorStop(1, rgba(PAL.sun, 0));
  ctx.fillStyle = halo; ctx.fillRect(gx - 260, gy - 260, 520, 520);
  // two soft clouds
  ctx.globalAlpha = .5;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.ellipse(650 - cx * .25, 240 + cy * .25, 90, 22, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(880 - cx * .25, 180 + cy * .25, 70, 18, 0, 0, 7); ctx.fill();
  ctx.globalAlpha = 1;
  // morning light rays growing in 40–50 s
  const ra = ss(seg(t, 40, 50)) * .10;
  if (ra > 0) {
    ctx.save(); ctx.globalAlpha = ra; ctx.fillStyle = '#fff8e0';
    ctx.beginPath(); ctx.moveTo(280, 220); ctx.lineTo(420, 220); ctx.lineTo(700, 760); ctx.lineTo(560, 760); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(280, 220); ctx.lineTo(360, 220); ctx.lineTo(480, 760); ctx.lineTo(400, 760); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
}
// ---------- soil cross-section: wavy surface, dark brown gradient ----------
function soilTopY(x) { return 760 + Math.sin(x * 0.01) * 6 + Math.sin(x * 0.023) * 4; }
function drawSoil(t, cx, cy) {
  const p = ss(seg(t, 0.5, 2.5)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const g = ctx.createLinearGradient(0, 760, 0, H);
  g.addColorStop(0, rgba(PAL.soilTop, .97)); g.addColorStop(1, rgba(PAL.soilLow, .97));
  ctx.beginPath();
  ctx.moveTo(0, soilTopY(0) + cy);
  for (let x = 0; x <= W; x += 30) ctx.lineTo(x, soilTopY(x) + cy);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
  ctx.fillStyle = g; ctx.fill();
  // lighter top band just under the surface
  ctx.beginPath();
  ctx.moveTo(0, soilTopY(0) + cy);
  for (let x = 0; x <= W; x += 30) ctx.lineTo(x, soilTopY(x) + cy);
  for (let x = W; x >= 0; x -= 30) ctx.lineTo(x, soilTopY(x) + 26 + cy);
  ctx.closePath();
  ctx.fillStyle = rgba(PAL.soilLight, .5); ctx.fill();
  // surface edge line
  ctx.beginPath();
  ctx.moveTo(0, soilTopY(0) + cy);
  for (let x = 0; x <= W; x += 30) ctx.lineTo(x, soilTopY(x) + cy);
  ctx.strokeStyle = rgba(PAL.soilEdge, .8); ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
  // stones, painted in with the soil
  ctx.save(); ctx.globalAlpha = p;
  for (const s of STONES) {
    ctx.fillStyle = rgba(PAL.stone, .9);
    ctx.beginPath(); ctx.ellipse(s.x - cx, s.y + cy, s.r, s.r * .7, 0.3, 0, 7); ctx.fill();
    ctx.fillStyle = rgba(PAL.stoneLight, .7);
    ctx.beginPath(); ctx.ellipse(s.x - cx - s.r * .2, s.y + cy - s.r * .25, s.r * .55, s.r * .35, 0.3, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- the watering can, top-right, pouring 14.5–28 s ----------
function drawCan(t, cx, cy) {
  const p = ss(seg(t, 1.0, 3.0)); if (p <= 0) return;
  const X = 860 - cx, Y = 420 + cy;
  ctx.save(); ctx.globalAlpha = p;
  // body: rounded can
  ctx.fillStyle = rgba(PAL.can, .95);
  ctx.beginPath();
  ctx.moveTo(X - 70, Y - 60);
  ctx.lineTo(X + 50, Y - 60);
  ctx.quadraticCurveTo(X + 80, Y - 60, X + 80, Y - 20);
  ctx.lineTo(X + 80, Y + 40);
  ctx.quadraticCurveTo(X + 80, Y + 70, X + 50, Y + 70);
  ctx.lineTo(X - 50, Y + 70);
  ctx.quadraticCurveTo(X - 80, Y + 70, X - 80, Y + 40);
  ctx.lineTo(X - 80, Y - 20);
  ctx.quadraticCurveTo(X - 80, Y - 60, X - 70, Y - 60);
  ctx.closePath(); ctx.fill();
  // highlight
  ctx.fillStyle = rgba(PAL.canLight, .7);
  ctx.fillRect(X - 60, Y - 50, 22, 110);
  // spout: from the body's lower-left, pointing down-left to (730, 520)
  ctx.strokeStyle = rgba(PAL.canDark, .95); ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(X - 70, Y + 30); ctx.quadraticCurveTo(X - 118, Y + 62, X - 130, Y + 100); ctx.stroke();
  ctx.fillStyle = rgba(PAL.canDark, .95);
  ctx.beginPath(); ctx.arc(X - 130, Y + 100, 12, 0, 7); ctx.fill();
  // handle on the right
  ctx.strokeStyle = rgba(PAL.canDark, .95); ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(X + 80, Y - 30); ctx.quadraticCurveTo(X + 130, Y, X + 80, Y + 40); ctx.stroke();
  // simple stylised hand gripping the handle — one palm, no finger bumps
  ctx.fillStyle = rgba(PAL.hand, .95);
  ctx.beginPath(); ctx.ellipse(X + 108, Y + 5, 22, 30, 0.15, 0, 7); ctx.fill();
  ctx.restore();
  // pour stream + drops, 14.5–28 s — the stream starts at the spout tip (730, 520)
  const pour = ss(seg(t, 14.5, 15.5)) * (1 - ss(seg(t, 27, 28)));
  if (pour > 0) {
    ctx.save(); ctx.globalAlpha = pour * .8;
    ctx.strokeStyle = rgba(PAL.water, .9); ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath();
    const pts = qcurve(730 - cx, 520 + cy, 610 - cx, 755 + cy, 26, 12);
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (const pt of pts) ctx.lineTo(pt[0], pt[1]);
    ctx.stroke();
    ctx.restore();
    // falling drops along the stream
    for (let i = 0; i < 5; i++) {
      const dt = seg(t, 14.5 + i * 2.2, 15.7 + i * 2.2);
      if (dt <= 0 || dt >= 1) continue;
      const pts = qcurve(730 - cx, 520 + cy, 610 - cx, 755 + cy, 26, 12);
      const idx = Math.min(11, Math.floor(dt * 12));
      const [dx, dy] = pts[idx];
      ctx.save(); ctx.globalAlpha = .85;
      ctx.fillStyle = rgba(PAL.waterDeep, .95);
      ctx.beginPath(); ctx.ellipse(dx, dy, 5, 8, 0, 0, 7); ctx.fill();
      ctx.restore();
    }
  }
  // wet patch where the water lands — grows 15–30 s
  const wet = ss(seg(t, 15, 30));
  if (wet > 0) {
    ctx.save(); ctx.globalAlpha = wet * .5;
    ctx.fillStyle = '#1a0f06';
    ctx.beginPath(); ctx.ellipse(600 - cx, 764 + cy, 95, 12, 0, 0, 7); ctx.fill();
    ctx.restore();
  }
}
// ---------- the glowing seed in the dark ----------
function drawSeed(t, cx, cy) {
  const p = ss(seg(t, 0.8, 2.8)); if (p <= 0) return;
  const X = 540 - cx, Y = 1180 + cy;
  // golden glow, pulsing gently
  const pulse = .8 + .2 * Math.sin(t * 1.1);
  const glowR = 210 * pulse;
  const halo = ctx.createRadialGradient(X, Y, 8, X, Y, glowR);
  halo.addColorStop(0, 'rgba(232,182,76,0.55)'); halo.addColorStop(.5, 'rgba(232,182,76,0.18)'); halo.addColorStop(1, 'rgba(232,182,76,0)');
  ctx.save(); ctx.globalAlpha = p;
  ctx.fillStyle = halo; ctx.fillRect(X - glowR, Y - glowR, glowR * 2, glowR * 2);
  ctx.restore();
  // the seed cracks open at ~30 s: whole until then, two halves drifting apart after
  const crack = ss(seg(t, 30, 32));
  ctx.save(); ctx.globalAlpha = p;
  ctx.fillStyle = rgba(PAL.seed, .97);
  if (crack <= 0) {
    // one whole seed
    ctx.beginPath(); ctx.ellipse(X, Y, 26, 36, 0, 0, 7); ctx.fill();
  } else {
    // left half
    ctx.beginPath(); ctx.ellipse(X - 6 - crack * 8, Y, 26, 36, -0.25, Math.PI / 2, Math.PI * 1.5); ctx.fill();
    // right half
    ctx.beginPath(); ctx.ellipse(X + 6 + crack * 8, Y, 26, 36, 0.25, -Math.PI / 2, Math.PI / 2); ctx.fill();
    // bright core, visible through the crack
    ctx.globalAlpha = p * crack;
    ctx.fillStyle = rgba(PAL.seedCore, .95);
    ctx.beginPath(); ctx.ellipse(X, Y, 7, 26, 0, 0, 7); ctx.fill();
    ctx.globalAlpha = p;
  }
  // seed coat shading
  ctx.globalAlpha = p * .5;
  ctx.fillStyle = rgba(PAL.seedDark, .8);
  ctx.beginPath(); ctx.ellipse(X - 14, Y + 12, 10, 16, -0.3, 0, 7); ctx.fill();
  ctx.restore();
  // roots reaching down — 20–34 s
  ctx.save(); ctx.translate(-cx, cy);
  drawList(ctx, ROOTS, ss(seg(t, 20, 34)));
  ctx.restore();
  // shoot pushing up through the soil — 30–40 s
  ctx.save(); ctx.translate(-cx, cy);
  drawList(ctx, SHOOT, ss(seg(t, 30, 40)));
  ctx.restore();
  // sprout above the surface — 36–46 s, with a soft glow at its tip once out
  ctx.save(); ctx.translate(-cx, cy);
  drawList(ctx, SPROUT, ss(seg(t, 36, 46)));
  ctx.restore();
  const sg = ss(seg(t, 40, 46));
  if (sg > 0) {
    const sx = 380 - cx, sy = 680 + cy;
    const hg = ctx.createRadialGradient(sx, sy, 4, sx, sy, 90);
    hg.addColorStop(0, `rgba(245,200,107,${(.35 * sg).toFixed(3)})`); hg.addColorStop(1, 'rgba(245,200,107,0)');
    ctx.save(); ctx.fillStyle = hg; ctx.fillRect(sx - 90, sy - 90, 180, 180); ctx.restore();
  }
}
// ---------- dust motes drifting in the morning light ----------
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
// ---------- mono label: SEED → SPROUT, 31–40.5 s ----------
// It sits in the soil at y 1000, right side — no note shows in that window,
// so nothing strikes through it (film 12 lesson: keep labels out of other objects' way).
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 31.0, 32.0)) * (1 - ss(seg(t, 39.5, 40.5))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.fillText('SEED → SPROUT', 1010 - cx, 1000 + cy);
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
  // notes live in the quiet sky and the quiet left soil, one at a time, never overlapping
  note(t, 7.0, 14.0, 700 - cx, 640 + cy, 1020, 590, 'water what you cannot see', { align: 'right', bend: 40 });
  note(t, 14.0, 20.0, 600 - cx, 1150 + cy, 60, 400, 'faith is planting in the dark', { align: 'left', bend: 60 });
  note(t, 24.0, 30.0, 480 - cx, 1380 + cy, 60, 980, 'roots grow in the dark', { align: 'left', bend: 40 });
  note(t, 41.0, 47.0, 350 - cx, 260 + cy, 1020, 300, 'the light was waiting', { align: 'right', bend: 60 });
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
  drawSky(t, cx, cy);
  drawSoil(t, cx, cy);
  drawCan(t, cx, cy);
  drawSeed(t, cx, cy);
  drawMotes(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
