// The Garden You Tend in Winter — film 56 (SERIES 2, batch 4, 15 Dec 2026)
// Winter garden, snow white + green bud: pruning shears at a bare branch,
// one green bud glowing. HOOK: shears already cutting at t=0, bud visible.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 5.607, "You are out in the cold again, pruning branches that look completely lifeless to everyone else."],
  ['v02', 6.5, 4.974, "But you know something they do not. A quiet garden is not a dead garden, friend."],
  ['v03', 13.0, 4.995, "Roots are drinking deep below the frost, and every careful cut is a promise you keep."],
  ['v04', 19.5, 6.518, "Nobody applauds the gardener in winter. The applause comes later, wearing a thousand green leaves."],
  ['v05', 26.5, 5.397, "So tend what looks forgotten. Water it. Guard it. Believe in it before it blooms."],
  ['v06', 32.4, 5.723, "Your unseen season is not wasted time. It is where spring is quietly being prepared."],
  ['v07', 38.6, 4.428, "Keep your hands faithful in the cold, and trust what is growing under the snow."],
  ['v08', 52.0, 2.115, "Tend it in winter. Watch it bloom."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 38.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  skyTop: '#b9cddd', skyMid: '#dfe7ee', skyBot: '#f2e8d8', sun: '#f6c86e',
  snow: '#f7f4ec', snowShade: '#dde4ea', fence: '#8a6a4c', fenceDark: '#6e5238',
  bark: '#5a4230', barkDark: '#42301f', bud: '#5da653', budLight: '#8fce7e',
  steel: '#c7ccd2', steelDark: '#8d949c', handle: '#c23b2a', handleDark: '#9c2c1e',
  glove: '#3e6b8a', gloveDark: '#2e526b', skin: '#c98d5f',
  pot: '#a85f3d', potDark: '#86482c', robin: '#c25a3a', robinBody: '#7a6a58',
  ink: '#3c4652', note: '#3c4652', mono: '#7a5a34', subInk: '#fdf6e8', halo: '#f7f4ec',
  subBand: 'rgba(52,64,78,0.80)',
};
const MONO_TXT = 'TEND IT IN WINTER', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 430;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const SNOW = [], SPARK = [];
function build() {
  withSeed(56, () => {
    for (let i = 0; i < 90; i++) SNOW.push({ x: rnd(-40, 1120), y: rnd(0, 1920), r: rnd(2, 5.5), sp: rnd(26, 62), ph: rnd(0, 6.28) });
    for (let i = 0; i < 40; i++) SPARK.push({ x: rnd(40, 1040), y: rnd(1180, 1620), ph: rnd(0, 6.28) });
  });
  window.PL_COUNTS = { fence: 9, shrubs: 5, branch: 6, shears: 4, bud: 3, pots: 3, robin: 2, snow: 90, notes: 4, mono: 1, totalObjects: 56 };
}
function branch(x0, y0, x1, y1, w, col) {
  ctx.strokeStyle = rgba(col, .99); ctx.lineCap = 'round'; ctx.lineWidth = w;
  ctx.beginPath(); ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 - 14, x1, y1); ctx.stroke();
  ctx.strokeStyle = 'rgba(247,244,236,0.55)'; ctx.lineWidth = Math.max(2, w * .22);
  ctx.beginPath(); ctx.moveTo(x0, y0 - w * .34);
  ctx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 - 14 - w * .34, x1, y1 - w * .3); ctx.stroke();
}
function drawGarden(t, cx, cy) {
  const warm = ss(seg(t, 34, 58)); // late light warms: spring hint
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, rgba(mixc(PAL.skyTop, '#a8c4dc', warm), .99));
  g.addColorStop(.48, rgba(mixc(PAL.skyMid, '#f0e2c8', warm), .99));
  g.addColorStop(.66, rgba(PAL.snow, .99)); g.addColorStop(1, rgba(PAL.snowShade, .99));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // low winter sun, rising/warming late
  const sunX = 806 - cx, sunY = lerp(520, 430, warm) + cy;
  const sg = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 340);
  sg.addColorStop(0, `rgba(246,200,110,${.55 + warm * .3})`); sg.addColorStop(1, 'rgba(246,200,110,0)');
  ctx.fillStyle = sg; ctx.fillRect(sunX - 340, sunY - 340, 680, 680);
  ctx.fillStyle = rgba(PAL.sun, .95); ctx.beginPath(); ctx.arc(sunX, sunY, 52, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(253,246,220,0.95)'; ctx.beginPath(); ctx.arc(sunX, sunY, 38, 0, 7); ctx.fill();
  // distant bare trees
  for (const [tx, ts] of [[120, 1], [300, .7], [950, .85]]) {
    branch(tx - cx, 1080 + cy, tx - 10 - cx, 1080 - 300 * ts + cy, 20 * ts, PAL.barkDark);
    branch(tx - 8 - cx, 1080 - 210 * ts + cy, tx - 130 * ts - cx, 1080 - 360 * ts + cy, 10 * ts, PAL.barkDark);
    branch(tx - 8 - cx, 1080 - 250 * ts + cy, tx + 120 * ts - cx, 1080 - 390 * ts + cy, 9 * ts, PAL.barkDark);
    branch(tx - 10 - cx, 1080 - 300 * ts + cy, tx - 60 * ts - cx, 1080 - 460 * ts + cy, 7 * ts, PAL.barkDark);
  }
  // picket fence across, snow-capped
  for (let i = 0; i < 9; i++) {
    const fx = 30 + i * 124 - cx, fy = 1010 + cy;
    ctx.fillStyle = rgba(i % 2 ? PAL.fence : PAL.fenceDark, .98);
    ctx.beginPath(); ctx.moveTo(fx, fy + 210); ctx.lineTo(fx, fy + 26); ctx.lineTo(fx + 34, fy); ctx.lineTo(fx + 68, fy + 26); ctx.lineTo(fx + 68, fy + 210); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(PAL.snow, .97);
    ctx.beginPath(); ctx.moveTo(fx - 3, fy + 30); ctx.lineTo(fx + 34, fy - 4); ctx.lineTo(fx + 71, fy + 30); ctx.lineTo(fx + 60, fy + 42); ctx.lineTo(fx + 8, fy + 42); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = rgba(PAL.fenceDark, .95); ctx.fillRect(0, 1086 + cy, W, 20); ctx.fillRect(0, 1160 + cy, W, 20);
  // snow ground with drifts
  const gg = ctx.createLinearGradient(0, 1200, 0, 1920);
  gg.addColorStop(0, rgba(PAL.snow, .99)); gg.addColorStop(1, rgba(PAL.snowShade, .99));
  ctx.fillStyle = gg; ctx.fillRect(0, 1216 + cy, W, 704);
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  for (const [dx, dy, dr] of [[170, 1280, 230], [880, 1310, 260], [540, 1560, 420]]) {
    ctx.beginPath(); ctx.ellipse(dx - cx, dy + cy, dr, dr * .22, 0, 0, 7); ctx.fill();
  }
  // footprints trailing in
  ctx.fillStyle = 'rgba(160,175,190,0.55)';
  for (let i = 0; i < 6; i++) {
    const fx = 150 + i * 58 - cx, fy = 1610 - i * 44 + cy, side = i % 2 ? 26 : -26;
    ctx.beginPath(); ctx.ellipse(fx + side * .6, fy + side * .8, 24, 12, -.65, 0, 7); ctx.fill();
  }
  // snow sparkles
  for (const s of SPARK) {
    ctx.globalAlpha = .25 + .55 * Math.abs(Math.sin(t * 1.6 + s.ph));
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(s.x - cx, s.y + cy, 2.6, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // terracotta pots with snow caps, left and right
  for (const [px, py, ps] of [[168, 1406, 1], [916, 1430, .85], [806, 1506, .62]]) {
    ctx.fillStyle = rgba(PAL.pot, .99);
    ctx.beginPath(); ctx.moveTo(px - 74 * ps - cx, py + cy); ctx.lineTo(px + 74 * ps - cx, py + cy);
    ctx.lineTo(px + 52 * ps - cx, py + 118 * ps + cy); ctx.lineTo(px - 52 * ps - cx, py + 118 * ps + cy); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(PAL.potDark, .99); ctx.fillRect(px - 82 * ps - cx, py - 22 * ps + cy, 164 * ps, 26 * ps);
    ctx.fillStyle = rgba(PAL.snow, .98);
    ctx.beginPath(); ctx.ellipse(px - cx, py - 24 * ps + cy, 84 * ps, 20 * ps, 0, 0, 7); ctx.fill();
    branch(px - cx, py - 26 * ps + cy, px - 30 * ps - cx, py - 120 * ps + cy, 9 * ps, PAL.bark);
    branch(px - cx, py - 26 * ps + cy, px + 38 * ps - cx, py - 104 * ps + cy, 8 * ps, PAL.bark);
  }
  // robin on the fence, hopping
  const hop = Math.abs(Math.sin(t * 1.4)) * 8, rx = 268 - cx, ry = 958 - hop + cy;
  ctx.fillStyle = rgba(PAL.robinBody, .99);
  ctx.beginPath(); ctx.ellipse(rx, ry, 40, 32, -.3, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(rx + 30, ry - 26, 24, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.robin, .99);
  ctx.beginPath(); ctx.ellipse(rx + 22, ry - 12, 24, 26, -.2, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.barkDark, .99); ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(rx - 34, ry + 12); ctx.lineTo(rx - 78, ry + 44); ctx.stroke();
  ctx.fillStyle = '#2c2118'; ctx.beginPath(); ctx.arc(rx + 38, ry - 30, 4.5, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.sun, .99);
  ctx.beginPath(); ctx.moveTo(rx + 52, ry - 26); ctx.lineTo(rx + 72, ry - 20); ctx.lineTo(rx + 52, ry - 15); ctx.closePath(); ctx.fill();
  // late green shoots pushing through snow
  const shoot = ss(seg(t, 40, 56));
  if (shoot > 0) for (const [sx, sy] of [[330, 1490], [700, 1520], [470, 1570], [620, 1460]]) {
    ctx.strokeStyle = rgba(PAL.bud, .95); ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(sx - cx, sy + cy); ctx.quadraticCurveTo(sx - 6 - cx, sy - 34 * shoot + cy, sx - 16 - cx, sy - 52 * shoot + cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(sx - cx, sy + cy); ctx.quadraticCurveTo(sx + 8 - cx, sy - 30 * shoot + cy, sx + 20 - cx, sy - 46 * shoot + cy); ctx.stroke();
  }
}
function drawFocus(t, cx, cy) {
  // main shrub branch sweeping in from lower-left to centre
  const bx = 540 - cx, by = 1010 + cy;
  branch(248 - cx, 1540 + cy, 302 - cx, 1330 + cy, 36, PAL.bark);
  branch(302 - cx, 1330 + cy, 330 - cx, 1160 + cy, 28, PAL.bark);
  branch(330 - cx, 1160 + cy, bx - 40, by + 60, 30, PAL.bark);
  branch(bx - 40, by + 60, 760 - cx, 900 + cy, 20, PAL.bark);
  branch(430 - cx, 1080 + cy, 380 - cx, 900 + cy, 15, PAL.bark);
  branch(640 - cx, 960 + cy, 700 - cx, 800 + cy, 12, PAL.bark);
  branch(760 - cx, 900 + cy, 880 - cx, 830 + cy, 11, PAL.bark);
  // dead twig being cut, above the bud
  const snip = Math.pow(Math.max(0, Math.sin(t * 1.15)), 6); // periodic snip
  const cut = ss(seg(t, 44, 46));
  const twigA = lerp(0, .9, cut);
  ctx.save(); ctx.translate(bx + 26, by - 6); ctx.rotate(twigA);
  branch(0, 0, 120, -150, 13, PAL.barkDark);
  branch(66, -84, 150, -130, 8, PAL.barkDark);
  ctx.restore();
  if (cut > 0 && cut < 1) { // falling twig piece
    ctx.save(); ctx.translate(bx + 150, by - 120 + cut * 330); ctx.rotate(cut * 2.2);
    branch(-60, 0, 60, -26, 11, PAL.barkDark); ctx.restore();
  }
  // THE GREEN BUD (focus) on the branch, glowing stronger over time
  const glow = .35 + .65 * ss(seg(t, 6, 52));
  const bg = ctx.createRadialGradient(bx, by, 4, bx, by, 190);
  bg.addColorStop(0, `rgba(143,206,126,${.5 * glow})`); bg.addColorStop(1, 'rgba(143,206,126,0)');
  ctx.fillStyle = bg; ctx.fillRect(bx - 190, by - 190, 380, 380);
  const bs = 1 + .35 * ss(seg(t, 30, 56)) + Math.sin(t * 2) * .02;
  ctx.save(); ctx.translate(bx, by); ctx.scale(bs, bs);
  ctx.fillStyle = rgba(PAL.bud, .99);
  ctx.beginPath(); ctx.moveTo(0, 26);
  ctx.quadraticCurveTo(-34, -6, -16, -58); ctx.quadraticCurveTo(-6, -84, 0, -96);
  ctx.quadraticCurveTo(8, -80, 18, -54); ctx.quadraticCurveTo(34, -4, 0, 26); ctx.fill();
  ctx.fillStyle = rgba(PAL.budLight, .95);
  ctx.beginPath(); ctx.moveTo(0, 18);
  ctx.quadraticCurveTo(-18, -10, -8, -52); ctx.quadraticCurveTo(-2, -72, 2, -84);
  ctx.quadraticCurveTo(10, -58, 14, -30); ctx.quadraticCurveTo(16, 2, 0, 18); ctx.fill();
  ctx.strokeStyle = 'rgba(46,92,40,0.8)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 22); ctx.quadraticCurveTo(2, -30, 1, -80); ctx.stroke();
  // two small unfurling leaves late
  const unf = ss(seg(t, 42, 56));
  if (unf > 0) {
    ctx.fillStyle = rgba(PAL.budLight, .96);
    ctx.beginPath(); ctx.ellipse(-38 * unf, -34, 34 * unf, 15, -.7, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(40 * unf, -26, 32 * unf, 14, .6, 0, 7); ctx.fill();
  }
  ctx.restore();
  // pruning shears at the twig, red handles, gloved hand (hook: already cutting)
  const shX = bx + 128, shY = by + 66 + Math.sin(t * 1.15) * 4;
  const open = lerp(.34, .05, snip) * (1 - cut * .6);
  ctx.save(); ctx.translate(shX, shY); ctx.rotate(.55);
  for (const sgn of [-1, 1]) {
    ctx.save(); ctx.rotate(sgn * open);
    // blade
    ctx.fillStyle = rgba(sgn < 0 ? PAL.steel : PAL.steelDark, .99);
    ctx.beginPath(); ctx.moveTo(0, sgn * 7); ctx.lineTo(-168, sgn * 26); ctx.quadraticCurveTo(-196, sgn * 10, -188, sgn * -2);
    ctx.lineTo(0, sgn * -9); ctx.closePath(); ctx.fill();
    // handle
    ctx.strokeStyle = rgba(sgn < 0 ? PAL.handle : PAL.handleDark, .99); ctx.lineWidth = 30; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(6, sgn * 8); ctx.quadraticCurveTo(96, sgn * 34, 168, sgn * 62); ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle = rgba(PAL.steelDark, .99); ctx.beginPath(); ctx.arc(0, 0, 17, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.steel, .99); ctx.beginPath(); ctx.arc(0, 0, 8, 0, 7); ctx.fill();
  ctx.restore();
  // gloved hand gripping handles from lower right
  const hx = shX + 158, hy = shY + 108;
  ctx.strokeStyle = rgba(PAL.gloveDark, .99); ctx.lineWidth = 74; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(hx + 190, hy + 210); ctx.quadraticCurveTo(hx + 90, hy + 110, hx + 26, hy + 34); ctx.stroke();
  ctx.fillStyle = rgba(PAL.glove, .99);
  ctx.beginPath(); ctx.ellipse(hx, hy, 66, 54, .6, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.glove, .99); ctx.lineWidth = 30;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(hx - 40 + i * 8, hy - 34 + i * 22);
    ctx.quadraticCurveTo(hx - 84, hy - 20 + i * 22, hx - 70, hy + 16 + i * 20); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(247,244,236,0.9)';
  ctx.beginPath(); ctx.ellipse(hx + 6, hy - 40, 52, 17, .5, 0, 7); ctx.fill(); // snow on glove
  // falling snow
  for (const s of SNOW) {
    const yy = ((s.y + t * s.sp) % 1960) - 20;
    const xx = s.x + Math.sin(t * .9 + s.ph) * 26 - cx;
    ctx.globalAlpha = .55 + .4 * Math.sin(s.ph);
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(xx, yy, s.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawGarden(t, cx, cy);
  drawFocus(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 500 - cx, 980 + cy, 96, 700, 'a quiet garden is not dead', { size: 34 });
  note(t, 20.0, 26.0, 620 - cx, 1040 + cy, 640, 1240, 'every cut is a promise', { size: 34 });
  note(t, 32.0, 38.0, 540 - cx, 940 + cy, 120, 780, 'believe before it blooms', { size: 34 });
  note(t, 38.0, 45.0, 470 - cx, 1300 + cy, 110, 1480, 'spring is being prepared', { size: 34 });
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
