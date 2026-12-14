// Roots Grow in the Dark — film 43 (SERIES 2, batch 1, 14 Dec 2026)
// A soil cross-section: layered umber earth, one seed, roots branching
// deeper through the film, a green sprout already half out of the cracked
// surface under a soft dawn sky.
// HOOK RULE (series 2): scene COMPLETE at t=0 — sprout already half out,
// soil already cracked around it, roots already reaching. No fade-in.
// Palette: umber soil layers + sprout green + dawn cream sky.
// Notes/mono/subtitles: PALE ink over dark halo (they sit over soil).
// End card: DARK ink over light halo (it sits in the dawn sky band).
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 5.949, 'Nobody claps for roots. They grow in the dark, deep underground, where no one can see them.'],
  ['v02', 7.5, 7.484, 'But everything strong in your life started exactly like that: hidden, quiet, and completely unseen by everyone.'],
  ['v03', 16.5, 4.733, 'You feel invisible right now, and you wonder if any of this effort even matters.'],
  ['v04', 23.0, 5.217, 'The seed does not panic underground. It simply trusts the season it cannot see yet.'],
  ['v05', 30.0, 4.907, 'Your habits, your healing, your quiet discipline — that is root work, and it counts.'],
  ['v06', 36.5, 5.525, 'Then one morning the ground cracks open, and everyone calls it an overnight success.'],
  ['v07', 43.5, 5.114, 'It was never overnight. It was every dark, lonely day you refused to quit growing.'],
  ['v08', 52.0, 1.311, 'Roots grow in the dark.'],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 },
  { t: 6.0, type: 'drip' },
  { t: 10.0, type: 'pencil' },
  { t: 15.0, type: 'crack' },
  { t: 20.0, type: 'drip' },
  { t: 24.0, type: 'pencil' },
  { t: 29.0, type: 'crack' },
  { t: 34.0, type: 'drip' },
  { t: 37.0, type: 'pencil' },
  { t: 40.0, type: 'crack' },
  { t: 44.0, type: 'pencil' },
  { t: 47.0, type: 'birds' },
  { t: 58.5, type: 'page' },
];

const PAL = {
  skyTop: '#f2dcae', skyLow: '#f7ecd2', sun: '#f2b64a',
  hill: '#c9b083', hillFar: '#dcc49a',
  topsoil: '#4a3220', soil2: '#5e4028', soil3: '#75522f', soil4: '#8a6a3e', deep: '#33220f',
  stone: '#8a7a68', stoneHi: '#a8977f',
  seed: '#a8763e', seedDark: '#7a5226',
  root: '#e8dcc0', rootTip: '#f7efdb',
  stem: '#4a8a3a', leaf: '#5da34a', leafHi: '#7cc464', leafDark: '#3a7030',
  crack: '#241708',
  ink: '#f2ead8', note: '#f2ead8', mono: '#e8dcc2', subInk: '#f2ead8', halo: '#140c04',
};

const LAY = {
  far: { par: .25, gy: 400, alpha: .95 },
  mid: { par: .55, gy: 900, alpha: .97 },
  main: { par: 1, gy: 1500, alpha: 1 },
  fg: { par: 1.4, gy: 1920, alpha: 1 },
};
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));

const SURFACE = 560;                 // ground line
const SEED = { x: 540, y: 1010 };    // the seed
const ROOTS = [], STONES = [], DOTS = [], GRASS = [];
function rootBranch(x, y, ang, len, w, depth, seed) {
  // recursive root: polyline with wiggle + child branches; each segment
  // carries a birth fraction so roots grow through the film
  return withSeed(seed, () => {
    const pts = []; let px = x, py = y, a = ang;
    const steps = 7;
    for (let i = 0; i <= steps; i++) {
      pts.push([px, py]);
      a += rnd(-.22, .22);
      px += Math.cos(a) * len / steps;
      py += Math.sin(a) * len / steps;
    }
    const kids = [];
    if (depth < 3) {
      const nk = depth === 0 ? 3 : 2;
      for (let k = 0; k < nk; k++) {
        const at = pts[2 + Math.floor(rnd(0, 4))];
        kids.push(rootBranch(at[0], at[1], ang + rnd(-.85, .85), len * rnd(.5, .68), w * .62, depth + 1, seed * 7 + k + 1));
      }
    }
    return { pts, w, depth, kids, birth: depth * .22 + rnd(0, .18) };
  });
}
function build() {
  // 5 main roots fanning down from the seed
  const angs = [Math.PI * .5, Math.PI * .38, Math.PI * .62, Math.PI * .26, Math.PI * .74];
  angs.forEach((a, i) => ROOTS.push(rootBranch(SEED.x, SEED.y + 16, a, 430 - Math.abs(i - 2) * 46, 13, 0, 4300 + i * 13)));
  withSeed(43, () => {
    for (let i = 0; i < 16; i++) STONES.push({ x: rnd(50, 1030), y: rnd(640, 1820), r: rnd(14, 44), a: rnd(0, 3) });
    for (let i = 0; i < 60; i++) DOTS.push({ x: rnd(30, 1050), y: rnd(600, 1880), r: rnd(2, 5) });
    for (let i = 0; i < 26; i++) {
      const x = rnd(30, 1050);
      if (Math.abs(x - 540) > 130) GRASS.push({ x, h: rnd(34, 78), lean: rnd(-.35, .35) });
    }
  });
  window.PL_COUNTS = { far: 6, mid: 0, main: 38, fg: 1, roots: 5, notes: 4, mono: 1, totalObjects: 55 };
}
// sprout growth: tip height + leaf unfurl through the film (already half
// out at t=0: tip y 430, leaves small but open)
function sprout(t) {
  const g = eio(seg(t, 0, 50));
  return {
    tipY: lerp(438, 296, g),
    leaf: lerp(.55, 1.25, g),          // leaf scale
    stemW: lerp(13, 19, g),
    glow: ss(seg(t, 40, 50)),
  };
}

// ---------- dawn sky + sun + hills ----------
function drawSky(t, cx, cy) {
  const sg = ctx.createLinearGradient(0, 0, 0, SURFACE + 40);
  sg.addColorStop(0, rgba(PAL.skyTop, .97));
  sg.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, SURFACE + 40);
  // low sun, right side, glow strengthening toward the end
  const SX = 856 - cx * .25, SY = 300 + cy * .25;
  const warm = .5 + .5 * ss(seg(t, 36, 52));
  const gg = ctx.createRadialGradient(SX, SY, 8, SX, SY, 300);
  gg.addColorStop(0, `rgba(242,182,74,${0.55 * warm})`);
  gg.addColorStop(1, 'rgba(242,182,74,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(SX, SY, 300, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.sun, .95);
  ctx.beginPath(); ctx.arc(SX, SY, 52, 0, 7); ctx.fill();
  // distant hills along the horizon
  ctx.fillStyle = rgba(PAL.hillFar, .8);
  ctx.beginPath();
  ctx.moveTo(0, SURFACE + 6);
  ctx.quadraticCurveTo(220 - cx * .25, SURFACE - 96, 470 - cx * .25, SURFACE - 30);
  ctx.quadraticCurveTo(760 - cx * .25, SURFACE - 110, 1080, SURFACE - 44);
  ctx.lineTo(1080, SURFACE + 6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.hill, .85);
  ctx.beginPath();
  ctx.moveTo(0, SURFACE + 8);
  ctx.quadraticCurveTo(300 - cx * .25, SURFACE - 52, 620 - cx * .25, SURFACE - 12);
  ctx.quadraticCurveTo(880 - cx * .25, SURFACE - 60, 1080, SURFACE - 16);
  ctx.lineTo(1080, SURFACE + 8); ctx.closePath(); ctx.fill();
}
// ---------- layered soil ----------
function drawSoil(t, cx, cy) {
  const layers = [
    [SURFACE, 820, PAL.topsoil], [820, 1100, PAL.soil2], [1100, 1400, PAL.soil3],
    [1400, 1680, PAL.soil4], [1680, 1920, PAL.deep],
  ];
  layers.forEach(([y0, y1, c], i) => {
    ctx.fillStyle = rgba(c, .97);
    ctx.beginPath();
    ctx.moveTo(0, y0 - 22 + cy);
    for (let x = 0; x <= W; x += 90) {
      ctx.lineTo(x, y0 - 22 + Math.sin(x * .008 + i * 2.2) * 16 + cy);
    }
    ctx.lineTo(W, y1 + cy); ctx.lineTo(0, y1 + cy); ctx.closePath(); ctx.fill();
  });
  // soil texture dots
  ctx.fillStyle = 'rgba(20,12,4,0.35)';
  for (const d of DOTS) { ctx.beginPath(); ctx.arc(d.x - cx, d.y + cy, d.r, 0, 7); ctx.fill(); }
  // stones
  for (const s of STONES) {
    ctx.save(); ctx.translate(s.x - cx, s.y + cy); ctx.rotate(s.a);
    ctx.fillStyle = rgba(PAL.stone, .95);
    ctx.beginPath(); ctx.ellipse(0, 0, s.r, s.r * .68, 0, 0, 7); ctx.fill();
    ctx.fillStyle = rgba(PAL.stoneHi, .8);
    ctx.beginPath(); ctx.ellipse(-s.r * .25, -s.r * .25, s.r * .5, s.r * .3, 0, 0, 7); ctx.fill();
    ctx.restore();
  }
  // a buried old leaf, left, and a small earthworm, right
  ctx.save(); ctx.translate(210 - cx, 1230 + cy); ctx.rotate(.7);
  ctx.fillStyle = 'rgba(138,106,62,0.9)';
  ctx.beginPath(); ctx.ellipse(0, 0, 62, 26, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(90,64,32,0.9)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-58, 0); ctx.lineTo(58, 0); ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = 'rgba(201,138,122,0.95)'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath();
  const wx = 830 - cx + Math.sin(t * .8) * 8, wy = 1140 + cy;
  ctx.moveTo(wx - 70, wy);
  ctx.quadraticCurveTo(wx - 24, wy - 34, wx + 22, wy - 6);
  ctx.quadraticCurveTo(wx + 58, wy + 16, wx + 92, wy - 12);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(160,100,88,0.8)'; ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.moveTo(wx - 44 + i * 26, wy - 16 + (i % 2) * 10); ctx.lineTo(wx - 40 + i * 26, wy + 2 + (i % 2) * 8); ctx.stroke();
  }
  // faint mycelium glow dots deep down, brightening late
  const mg = .25 + .55 * ss(seg(t, 30, 50));
  ctx.fillStyle = `rgba(247,217,138,${mg})`;
  withSeed(99, () => {
    for (let i = 0; i < 22; i++) {
      const x = rnd(80, 1000), y = rnd(1300, 1840);
      ctx.globalAlpha = mg * (.4 + .6 * Math.abs(Math.sin(t * .9 + i)));
      ctx.beginPath(); ctx.arc(x - cx, y + cy, 3, 0, 7); ctx.fill();
    }
  });
  ctx.globalAlpha = 1;
}
// ---------- surface: grass blades + cracks around the sprout ----------
function drawSurface(t, cx, cy) {
  ctx.strokeStyle = rgba(PAL.leafDark, .9); ctx.lineCap = 'round';
  for (const g of GRASS) {
    const sway = Math.sin(t * 1.3 + g.x) * 5;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(g.x - cx, SURFACE + 8 + cy);
    ctx.quadraticCurveTo(g.x + g.lean * 30 - cx, SURFACE - g.h * .6 + cy, g.x + g.lean * 52 + sway - cx, SURFACE - g.h + cy);
    ctx.stroke();
  }
  // cracked earth mound around the stem (already cracked at t=0, widens late)
  const widen = 1 + .5 * ss(seg(t, 36, 46));
  ctx.fillStyle = rgba(PAL.topsoil, .97);
  ctx.beginPath(); ctx.ellipse(540 - cx, SURFACE + 10 + cy, 150 * widen, 34, 0, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = rgba(PAL.crack, .95); ctx.lineWidth = 4; ctx.lineCap = 'round';
  const cracks = [[-130, 6, -196, 26], [-86, -8, -140, -30], [92, -10, 152, -34], [136, 8, 206, 30], [-40, -16, -66, -48], [46, -16, 74, -50]];
  for (const [x0, y0, x1, y1] of cracks) {
    ctx.beginPath();
    ctx.moveTo(540 + x0 * widen - cx, SURFACE + y0 + cy);
    ctx.lineTo(540 + (x0 + x1) / 2 * widen - cx, SURFACE + (y0 + y1) / 2 + 7 + cy);
    ctx.lineTo(540 + x1 * widen - cx, SURFACE + y1 + cy);
    ctx.stroke();
  }
  // small soil clumps kicked up beside the crack
  ctx.fillStyle = rgba(PAL.soil2, .97);
  for (const [x, y, r] of [[402, 548, 17], [452, 536, 12], [636, 540, 14], [684, 552, 18]]) {
    ctx.beginPath(); ctx.ellipse(x - cx, y + cy, r, r * .7, 0, 0, 7); ctx.fill();
  }
}
// ---------- roots growing deeper + the seed ----------
function drawRoot(r, grow, cx, cy) {
  const p = clamp((grow - r.birth) / .45);
  if (p <= 0) return;
  const pts = r.pts, n = pts.length;
  const upto = Math.max(2, Math.round((n - 1) * p) + 1);
  ctx.strokeStyle = rgba(PAL.root, .92 - r.depth * .12);
  ctx.lineWidth = Math.max(2, r.w * (0.7 + 0.3 * grow));
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let i = 0; i < upto; i++) {
    const pt = pts[Math.min(i, n - 1)];
    i ? ctx.lineTo(pt[0] - cx, pt[1] + cy) : ctx.moveTo(pt[0] - cx, pt[1] + cy);
  }
  ctx.stroke();
  // bright growing tip
  if (p < 1) {
    const tip = pts[upto - 1];
    ctx.fillStyle = rgba(PAL.rootTip, .95);
    ctx.beginPath(); ctx.arc(tip[0] - cx, tip[1] + cy, Math.max(3, r.w * .45), 0, 7); ctx.fill();
  }
  for (const k of r.kids) drawRoot(k, grow, cx, cy);
}
function drawRoots(t, cx, cy) {
  const grow = lerp(.42, 1, eio(seg(t, 0, 50)));   // already reaching at t=0
  for (const r of ROOTS) drawRoot(r, grow, cx, cy);
  // the seed itself, split open
  ctx.save(); ctx.translate(SEED.x - cx, SEED.y + cy);
  ctx.fillStyle = rgba(PAL.seed, .97);
  ctx.beginPath(); ctx.ellipse(-26, 4, 40, 30, -.5, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(28, 6, 38, 28, .55, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.seedDark, .85);
  ctx.beginPath(); ctx.ellipse(-26, 10, 40, 14, -.5, 0, Math.PI); ctx.fill();
  ctx.beginPath(); ctx.ellipse(28, 12, 38, 13, .55, 0, Math.PI); ctx.fill();
  ctx.restore();
  // water droplets travelling down two roots
  ctx.fillStyle = 'rgba(168,216,234,0.9)';
  for (const [rx, ph] of [[470, 0], [622, .5]]) {
    const cyc = (t * .14 + ph) % 1;
    const x = rx + Math.sin(cyc * 9) * 22 - cx;
    const y = lerp(700, 1330, cyc) + cy;
    ctx.globalAlpha = Math.sin(cyc * Math.PI) * .9;
    ctx.beginPath(); ctx.ellipse(x, y, 6, 9, 0, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
// ---------- the sprout: stem from seed to sky, two leaves unfurling ----------
function drawSprout(t, cx, cy) {
  const sp = sprout(t);
  const sway = Math.sin(t * 1.1) * 7;
  const tipX = 540 + sway - cx, tipY = sp.tipY + cy;
  // stem: seed -> surface -> tip, gentle S-curve
  ctx.strokeStyle = rgba(PAL.stem, .97); ctx.lineCap = 'round';
  ctx.lineWidth = sp.stemW;
  ctx.beginPath();
  ctx.moveTo(SEED.x - cx, SEED.y - 8 + cy);
  ctx.bezierCurveTo(516 - cx, 800 + cy, 562 - cx, 640 + cy, 540 - cx, SURFACE + cy);
  ctx.stroke();
  ctx.lineWidth = sp.stemW * .8;
  ctx.beginPath();
  ctx.moveTo(540 - cx, SURFACE + cy);
  ctx.quadraticCurveTo(532 + sway * .4 - cx, (SURFACE + sp.tipY) / 2 + cy, tipX, tipY);
  ctx.stroke();
  // two leaves unfurling from the tip + a small third bud late
  const leaf = (side, scale, lift) => {
    ctx.save(); ctx.translate(tipX, tipY + 6); ctx.rotate(side * (0.72 - lift * .18));
    const L = 150 * scale, Wd = 62 * scale;
    ctx.fillStyle = rgba(side < 0 ? PAL.leaf : PAL.leafHi, .97);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(side * L * .55, -Wd, side * L, -Wd * .18);
    ctx.quadraticCurveTo(side * L * .5, Wd * .42, 0, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(PAL.leafDark, .8); ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(side * L * .55, -Wd * .3, side * L * .96, -Wd * .2); ctx.stroke();
    ctx.restore();
  };
  leaf(-1, sp.leaf, sp.glow);
  leaf(1, sp.leaf * .92, sp.glow);
  if (sp.glow > 0) {
    ctx.save(); ctx.translate(tipX, tipY - 4); ctx.globalAlpha = sp.glow;
    ctx.fillStyle = rgba(PAL.leafHi, .97);
    ctx.beginPath(); ctx.ellipse(0, -34 * sp.leaf, 17 * sp.leaf, 36 * sp.leaf, sway * .01, 0, 7); ctx.fill();
    ctx.restore();
    // soft golden halo around the sprout as it breaks through for good
    const gg = ctx.createRadialGradient(tipX, tipY, 6, tipX, tipY, 240);
    gg.addColorStop(0, `rgba(242,201,138,${0.4 * sp.glow})`);
    gg.addColorStop(1, 'rgba(242,201,138,0)');
    ctx.fillStyle = gg;
    ctx.beginPath(); ctx.arc(tipX, tipY, 240, 0, 7); ctx.fill();
  }
  // dew drop on the left leaf
  ctx.fillStyle = 'rgba(220,240,248,0.92)';
  ctx.beginPath(); ctx.ellipse(tipX - 92 * sp.leaf, tipY - 34 * sp.leaf, 7, 10, -.4, 0, 7); ctx.fill();
}
// ---------- mono label over the soil ----------
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 30.5, 31.5)) * (1 - ss(seg(t, 35.5, 36.5))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba(PAL.halo, .9); ctx.shadowBlur = 8;
  ctx.fillText('ROOT WORK COUNTS.', 540 - cx, 1520 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in PALE ink (over soil), max 4 ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba(PAL.halo, .9); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || PAL.note, (o.a ?? .95)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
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
  note(t, 10.0, 16.0, 430 - cx, 1180 + cy, 80, 900, 'nobody claps for this part', { align: 'left', bend: 26, size: 30 });
  note(t, 24.0, 30.0, 540 - cx, 1010 + cy, 660, 860, 'the seed does not panic', { align: 'left', bend: 26, size: 30 });
  note(t, 37.0, 43.0, 540 - cx, 556 + cy, 90, 760, 'then the ground cracks', { align: 'left', bend: 26, size: 30 });
  note(t, 44.0, 50.0, 380 - cx, 1420 + cy, 80, 1620, 'never overnight', { align: 'left', bend: 26, size: 30 });
}

// ---------- per-word subtitles: PALE ink on a dark halo ----------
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
  const bandH = lines.length * lh + 36;
  ctx.fillStyle = 'rgba(16,10,4,0.74)';
  roundRect(60, y0 - 52, 960, bandH, 18); ctx.fill();
  ctx.shadowColor = rgba(PAL.halo, .9); ctx.shadowBlur = 10;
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
  drawSoil(t, cx, cy);
  drawRoots(t, cx, cy);
  drawSurface(t, cx, cy);
  drawSprout(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
