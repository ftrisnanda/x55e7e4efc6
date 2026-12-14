// Strong Winds Make Strong Trees — film 61 (SERIES 2, batch 5, 15 Dec 2026)
// Windy hillside, grey-green: one old tree already bending in the wind,
// canopy streaming, roots deepening in the soil cutaway below.
// HOOK: tree already bent, leaves already streaming at t=0.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 4.989, "The wind is bending you again today, and you are wondering how much more you can take."],
  ['v02', 6.5, 4.346, "Look at the oldest tree on the hill. It did not grow strong in calm weather."],
  ['v03', 13.0, 4.987, "Every storm it survived pushed its roots deeper into the dark, patient earth below."],
  ['v04', 19.5, 4.388, "Your hard seasons are doing the same quiet work inside you right now."],
  ['v05', 25.0, 4.983, "You are not breaking, friend. You are anchoring. There is a difference worth remembering."],
  ['v06', 31.0, 4.857, "Bend when you must. Sway when you must. Just do not uproot yourself in panic."],
  ['v07', 37.8, 4.899, "One day this wind will pass, and you will still be standing, taller than before."],
  ['v08', 52.0, 2.938, "Strong winds make strong trees. Grow roots."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 39.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  skyTop: '#b9c6bb', skyBot: '#e6ead9', sun: '#f4ecd2',
  hillFar: '#8fa58f', hillMid: '#71896f', grass: '#5d7a52', grassDark: '#49633f',
  soil: '#5a4632', soilDark: '#42311f', strata: '#6e573d',
  trunk: '#5c4630', trunkDark: '#42311f', root: '#7a5c3a',
  leafA: '#4e7048', leafB: '#64875a', leafC: '#7fa06c', leafD: '#3d5c3a',
  stone: '#8b9186', fence: '#6e5a44',
  ink: '#2e3a2c', note: '#33452f', mono: '#43563e', subInk: '#2e3a2c', halo: '#eef1e2',
  subBand: 'rgba(240,243,230,0.88)',
};
const MONO_TXT = 'ROOTS GROW IN STORMS', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 478;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
// wind gust: strong early, easing as the film resolves
const gust = t => (0.72 + 0.28 * Math.sin(t * 1.7) * Math.sin(t * .43 + 1)) * (1 - .55 * ss(seg(t, 44, 58)));
const GRASS = [], BLOBS = [], LEAVES = [], CLOUDS = [];
function build() {
  withSeed(61, () => {
    for (let i = 0; i < 46; i++) GRASS.push({ x: rnd(-20, 1100), y: rnd(0, 1), h: rnd(38, 78), ph: rnd(0, 6.28) });
    const cols = [PAL.leafD, PAL.leafA, PAL.leafB, PAL.leafC];
    for (let i = 0; i < 15; i++) {
      const a = rnd(0, 6.28), r = rnd(0, 1);
      BLOBS.push({ dx: Math.cos(a) * r * 232 + r * 70, dy: Math.sin(a) * r * 185, rx: rnd(88, 165), ry: rnd(56, 100), c: cols[i % 4], ph: rnd(0, 6.28) });
    }
    BLOBS.sort((a, b) => a.dy - b.dy);
    for (let i = 0; i < 26; i++) LEAVES.push({ s: rnd(0, 1400), y: rnd(300, 1250), sp: rnd(300, 560), r: rnd(7, 13), c: cols[i % 4], ph: rnd(0, 6.28) });
    for (let i = 0; i < 6; i++) CLOUDS.push({ x: rnd(0, 1200), y: rnd(90, 430), w: rnd(220, 420), sp: rnd(26, 52) });
  });
  window.PL_COUNTS = { sky: 7, hills: 3, tree: 1, canopy: 15, grass: 18, fence: 5, stones: 6, birds: 2, roots: 7, notes: 4, mono: 1, totalObjects: 60 };
}
const crestY = x => 1230 - (x / 1080) * 150 + 34 * Math.sin(x / 310);
function drawLand(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, rgba(PAL.skyTop, .99)); g.addColorStop(.5, rgba(PAL.skyBot, .99));
  g.addColorStop(.78, rgba(PAL.grass, .99)); g.addColorStop(1, rgba(PAL.soilDark, .99));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // pale sun, brightening late
  const sb = .55 + .45 * ss(seg(t, 44, 58));
  const sg = ctx.createRadialGradient(848 - cx, 300 + cy, 10, 848 - cx, 300 + cy, 330);
  sg.addColorStop(0, `rgba(244,236,210,${.85 * sb})`); sg.addColorStop(1, 'rgba(244,236,210,0)');
  ctx.fillStyle = sg; ctx.fillRect(848 - 330 - cx, 300 - 330 + cy, 660, 660);
  ctx.fillStyle = rgba(PAL.sun, .9 * sb);
  ctx.beginPath(); ctx.arc(848 - cx, 300 + cy, 74, 0, 7); ctx.fill();
  // fast cloud streaks
  for (const c of CLOUDS) {
    const x = ((c.x + t * c.sp * (0.6 + gust(t))) % 1500) - 220 - cx;
    ctx.fillStyle = 'rgba(238,242,232,0.55)';
    ctx.beginPath(); ctx.ellipse(x, c.y + cy, c.w / 2, 26, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + c.w * .22, c.y + 20 + cy, c.w / 3, 19, 0, 0, 7); ctx.fill();
  }
  // distant hill bands
  for (const [col, base, amp] of [[PAL.hillFar, 1010, 60], [PAL.hillMid, 1130, 46]]) {
    ctx.fillStyle = rgba(col, .95);
    ctx.beginPath(); ctx.moveTo(0, base + cy);
    for (let x = 0; x <= 1080; x += 60) ctx.lineTo(x - cx * .4, base - amp * Math.sin(x / 420 + base) + cy);
    ctx.lineTo(1080, 1500); ctx.lineTo(0, 1500); ctx.closePath(); ctx.fill();
  }
  // crest grass band
  const gg = ctx.createLinearGradient(0, 1080, 0, 1500);
  gg.addColorStop(0, rgba(PAL.grass, .99)); gg.addColorStop(1, rgba(PAL.grassDark, .99));
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.moveTo(0, crestY(0) + cy);
  for (let x = 0; x <= 1080; x += 40) ctx.lineTo(x - cx, crestY(x) + cy);
  ctx.lineTo(1080, 1406 + cy); ctx.lineTo(0, 1406 + cy); ctx.closePath(); ctx.fill();
  // soil cutaway with strata
  const sog = ctx.createLinearGradient(0, 1400, 0, 1920);
  sog.addColorStop(0, rgba(PAL.soil, .99)); sog.addColorStop(1, rgba(PAL.soilDark, .99));
  ctx.fillStyle = sog; ctx.fillRect(0, 1402 + cy, W, 530);
  ctx.strokeStyle = rgba(PAL.strata, .8); ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    ctx.lineWidth = 7 - i;
    ctx.beginPath();
    for (let x = 0; x <= 1080; x += 60) {
      const y = 1500 + i * 100 + 16 * Math.sin(x / 260 + i * 2) + cy;
      x ? ctx.lineTo(x - cx, y) : ctx.moveTo(x - cx, y);
    }
    ctx.stroke();
  }
  // underground stones
  ctx.fillStyle = rgba(PAL.stone, .85);
  for (const [x, y, r] of [[150, 1560, 30], [880, 1660, 38], [760, 1490, 22], [240, 1800, 26], [960, 1850, 30]]) {
    ctx.beginPath(); ctx.ellipse(x - cx, y + cy, r, r * .68, .4, 0, 7); ctx.fill();
  }
  // leaning fence posts on the crest, right side
  ctx.strokeStyle = rgba(PAL.fence, .95); ctx.lineCap = 'round';
  let prev = null;
  for (let i = 0; i < 5; i++) {
    const x = 742 + i * 82 - cx, y = crestY(742 + i * 82) + 26 + cy;
    ctx.lineWidth = 13;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 26, y - 118); ctx.stroke();
    if (prev) { ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(prev[0] + 20, prev[1] - 92); ctx.lineTo(x + 24, y - 96); ctx.stroke(); }
    prev = [x, y];
  }
  // surface stones
  ctx.fillStyle = rgba(PAL.stone, .95);
  for (const [x, r] of [[150, 34], [250, 22], [660, 26]]) {
    ctx.beginPath(); ctx.ellipse(x - cx, crestY(x) + 14 + cy, r, r * .6, .2, 0, 7); ctx.fill();
  }
  // streaming grass
  const gu = gust(t);
  ctx.strokeStyle = rgba(PAL.grassDark, .9); ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (const gr of GRASS) {
    const x = gr.x - cx, y = crestY(gr.x) + 18 + gr.y * 190 + cy;
    const lean = 30 + gu * 62 + Math.sin(t * 3.1 + gr.ph) * 9;
    for (let b = -1; b <= 1; b++) {
      ctx.beginPath(); ctx.moveTo(x + b * 9, y);
      ctx.quadraticCurveTo(x + b * 9 + lean * .4, y - gr.h * .65, x + b * 9 + lean, y - gr.h * (0.72 - gu * .18));
      ctx.stroke();
    }
  }
}
function drawTree(t, cx, cy) {
  const gu = gust(t);
  const baseX = 408 - cx, baseY = crestY(408) + 34 + cy;
  // roots deepening in the soil
  const grow = .45 + .55 * ss(seg(t, 8, 50));
  ctx.save(); ctx.beginPath(); ctx.rect(0, 1396 + cy, W, 540); ctx.clip();
  ctx.strokeStyle = rgba(PAL.root, .97); ctx.lineCap = 'round';
  const roots = [[-210, 430], [-120, 500], [-30, 540], [70, 520], [160, 460], [240, 380], [10, 470]];
  roots.forEach(([dx, len], i) => {
    ctx.lineWidth = 17 - i * 1.4;
    const ex = baseX + dx * grow, ey = baseY + len * grow;
    ctx.beginPath(); ctx.moveTo(baseX, baseY + 6);
    ctx.quadraticCurveTo(baseX + dx * .35, baseY + len * .55 * grow, ex, ey); ctx.stroke();
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(ex, ey);
    ctx.quadraticCurveTo(ex + dx * .18, ey + 42, ex + dx * .3, ey + 78 * grow); ctx.stroke();
  });
  ctx.restore();
  // root crown flare where trunk meets earth
  ctx.fillStyle = rgba(PAL.trunk, .99);
  ctx.beginPath(); ctx.ellipse(baseX + 6, baseY + 12, 62, 17, .06, 0, 7); ctx.fill();
  // trunk: tapered polygon along a bending curve
  const pts = [];
  for (let i = 0; i <= 10; i++) {
    const f = i / 10;
    pts.push([baseX + Math.pow(f, 1.55) * 285 * gu, baseY + 26 - f * 666, 78 - f * 56]);
  }
  const tg = ctx.createLinearGradient(baseX - 60, baseY, baseX + 320, baseY - 640);
  tg.addColorStop(0, rgba(PAL.trunkDark, .99)); tg.addColorStop(1, rgba(PAL.trunk, .99));
  ctx.fillStyle = tg;
  ctx.beginPath();
  pts.forEach(([x, y, w], i) => i ? ctx.lineTo(x - w / 2, y) : ctx.moveTo(x - w / 2, y));
  [...pts].reverse().forEach(([x, y, w]) => ctx.lineTo(x + w / 2, y));
  ctx.closePath(); ctx.fill();
  // bark streaks
  ctx.strokeStyle = 'rgba(40,28,16,0.5)'; ctx.lineWidth = 5;
  for (const off of [-16, 4, 20]) {
    ctx.beginPath();
    pts.forEach(([x, y], i) => i ? ctx.lineTo(x + off * (1 - i / 14), y) : ctx.moveTo(x + off, y));
    ctx.stroke();
  }
  const top = pts[10];
  // branches reaching into the canopy
  ctx.strokeStyle = rgba(PAL.trunk, .97); ctx.lineCap = 'round';
  const branches = [[-190, -170, 20], [-70, -250, 17], [70, -228, 16], [230, -190, 15], [320, -90, 13], [-260, -60, 14]];
  for (const [dx, dy, w] of branches) {
    const sway = Math.sin(t * 2.2 + dx) * 8 * gu;
    ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(top[0] - 30, top[1] + 90);
    ctx.quadraticCurveTo(top[0] + dx * .5, top[1] + dy * .4, top[0] + dx + gu * 70 + sway, top[1] + dy);
    ctx.stroke();
  }
  // canopy blobs streaming right
  const ccx = top[0] + 52 * gu, ccy = top[1] - 96;
  for (const b of BLOBS) {
    const sway = Math.sin(t * 2.4 + b.ph) * 11 * gu;
    ctx.fillStyle = rgba(b.c, .93);
    ctx.beginPath();
    ctx.ellipse(ccx + b.dx + gu * 56 + sway, ccy + b.dy, b.rx * (1 + gu * .14), b.ry, gu * .16, 0, 7);
    ctx.fill();
  }
  // wind streaks
  ctx.strokeStyle = 'rgba(244,247,238,0.5)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const yy = 240 + i * 128 + cy, xx = ((t * (520 + i * 60) * (0.5 + gu) + i * 260) % 1500) - 240;
    ctx.beginPath(); ctx.moveTo(xx, yy); ctx.quadraticCurveTo(xx + 90, yy - 16, xx + 190, yy - 4); ctx.stroke();
  }
  // leaves streaming past
  for (const lf of LEAVES) {
    const x = ((lf.s + t * lf.sp * (0.45 + gu)) % 1400) - 160;
    const y = lf.y + Math.sin(t * 2.6 + lf.ph) * 34 + cy;
    ctx.fillStyle = rgba(lf.c, .92);
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * 3 + lf.ph);
    ctx.beginPath(); ctx.ellipse(0, 0, lf.r, lf.r * .5, 0, 0, 7); ctx.fill();
    ctx.restore();
  }
  // two birds riding the wind
  ctx.strokeStyle = 'rgba(46,58,44,0.85)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (const [bx, by, ph] of [[210, 330, 0], [300, 420, 2.2]]) {
    const x = bx + Math.sin(t * .7 + ph) * 46 - cx, y = by + Math.sin(t * 1.9 + ph) * 20 + cy;
    const flap = Math.sin(t * 9 + ph) * 17;
    ctx.beginPath(); ctx.moveTo(x - 34, y + flap); ctx.quadraticCurveTo(x - 10, y - 12, x, y);
    ctx.quadraticCurveTo(x + 12, y - 12, x + 36, y + flap); ctx.stroke();
  }
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawLand(t, cx, cy);
  drawTree(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 520 - cx, 980 + cy, 84, 730 + cy, 'it grew strong in storms', { size: 36 });
  note(t, 20.0, 26.0, 430 - cx, 1620 + cy, 648, 1520 + cy, 'roots go deeper', { size: 36 });
  note(t, 32.0, 38.0, 620 - cx, 580 + cy, 84, 430 + cy, 'bend, do not uproot', { size: 36 });
  note(t, 39.0, 46.0, 480 - cx, 1120 + cy, 78, 950 + cy, 'anchoring, not breaking', { size: 35 });
}
// ---------- mono label ----------
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, MONO_T0, MONO_T0 + 1)) * (1 - ss(seg(t, MONO_T1 - 1, MONO_T1))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba(PAL.halo, .9); ctx.shadowBlur = 8;
  ctx.fillText(MONO_TXT, 540 - cx, MONO_Y + cy);
  ctx.restore();
}
// ---------- annotations: hand notes, max 4 ----------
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
// ---------- per-word subtitles ----------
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
  ctx.fillStyle = PAL.subBand;
  roundRect(60, y0 - 52, 960, bandH, 18); ctx.fill();
  ctx.shadowColor = rgba('#2a1c0e', .9); ctx.shadowBlur = 10;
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
