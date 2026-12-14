// Your Scars Are Proof You Healed — film 63 (SERIES 2, batch 5, 15 Dec 2026)
// Pottery table, celadon + kintsugi gold: a mended bowl whole again,
// gold seams already shining. HOOK: bowl already whole, gold already
// glinting at t=0.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 4.629, "You keep hiding the places where life once broke you, as if they shame you still."],
  ['v02', 6.5, 4.522, "Look at this bowl. It shattered once, and someone refused to throw it away."],
  ['v03', 13.0, 5.419, "They joined every crack with gold, until the damage became the most beautiful part of it."],
  ['v04', 19.5, 4.579, "Your scars work the same way, friend. They are not proof that you are broken."],
  ['v05', 25.0, 3.894, "They are proof that you healed, that you stayed, that you are still here."],
  ['v06', 31.0, 4.757, "Stop apologizing for the story your skin and your heart now carry with them."],
  ['v07', 37.8, 5.856, "What tried to end you became the golden line that makes you unmistakably, beautifully you."],
  ['v08', 52.0, 2.444, "Your scars are proof you healed. Shine."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 39.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  bgTop: '#232b2c', bgBot: '#39423f', shelf: '#4a3a2c', shelfDark: '#382b20',
  table: '#6e5138', tableDark: '#543d29', cloth: '#8a4a3c',
  celadon: '#a9c6b4', celadonDark: '#7fa38d', celadonDeep: '#5d8271',
  gold: '#e0aa3e', goldBright: '#ffd97a', shard: '#93b3a0',
  ink: '#f3ead6', note: '#efe0c0', mono: '#e8c98a', subInk: '#fdf3e0', halo: '#1c2222',
  subBand: 'rgba(24,30,30,0.86)',
};
const MONO_TXT = 'GOLD IN EVERY CRACK', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 392;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
// kintsugi seams across the bowl body (relative to bowl centre 540, 930)
const SEAMS = [
  [[-330, -120], [-210, -40], [-150, 90], [-190, 230], [-90, 320]],
  [[-60, -150], [30, -30], [-10, 110], [70, 240], [40, 335]],
  [[190, -140], [130, -10], [210, 120], [160, 260]],
  [[330, -110], [260, 10], [300, 150]],
  [[-210, -40], [-60, 30], [30, -30]],
  [[-150, 90], [-10, 110], [130, 60], [210, 120]],
];
const MOTES = [];
function build() {
  withSeed(63, () => {
    for (let i = 0; i < 34; i++) MOTES.push({ x: rnd(40, 1040), y: rnd(200, 1400), r: rnd(1.6, 3.6), ph: rnd(0, 6.28), sp: rnd(6, 18) });
  });
  window.PL_COUNTS = { backdrop: 6, shelves: 10, table: 4, bowl: 1, seams: 6, shards: 4, tools: 5, motes: 8, notes: 4, mono: 1, totalObjects: 53 };
}
function vessel(x, y, s, col, colDark, cx, cy) {
  const g = ctx.createLinearGradient(x - 60 * s, y, x + 60 * s, y);
  g.addColorStop(0, rgba(colDark, .95)); g.addColorStop(.45, rgba(col, .95)); g.addColorStop(1, rgba(colDark, .95));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x - 34 * s - cx, y + cy);
  ctx.quadraticCurveTo(x - 62 * s - cx, y + 90 * s + cy, x - 30 * s - cx, y + 150 * s + cy);
  ctx.lineTo(x + 30 * s - cx, y + 150 * s + cy);
  ctx.quadraticCurveTo(x + 62 * s - cx, y + 90 * s + cy, x + 34 * s - cx, y + cy);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(colDark, .95);
  ctx.beginPath(); ctx.ellipse(x - cx, y + cy, 34 * s, 9 * s, 0, 0, 7); ctx.fill();
}
function drawRoom(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, rgba(PAL.bgTop, .99)); g.addColorStop(.68, rgba(PAL.bgBot, .99));
  g.addColorStop(.69, rgba(PAL.table, .99)); g.addColorStop(1, rgba(PAL.tableDark, .99));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // warm light pool behind the bowl
  const lg = ctx.createRadialGradient(540 - cx, 900 + cy, 60, 540 - cx, 900 + cy, 640);
  lg.addColorStop(0, 'rgba(255,226,170,0.34)'); lg.addColorStop(1, 'rgba(255,226,170,0)');
  ctx.fillStyle = lg; ctx.fillRect(0, 200 + cy, W, 1400);
  // shelves with pottery, left and right of focus (main layer)
  for (const [sx, sy] of [[36, 560], [36, 880], [812, 560], [812, 880]]) {
    ctx.fillStyle = rgba(PAL.shelf, .97); ctx.fillRect(sx - cx, sy + cy, 232, 20);
    ctx.fillStyle = rgba(PAL.shelfDark, .97); ctx.fillRect(sx - cx, sy + 20 + cy, 232, 10);
  }
  vessel(110, 408, 1.0, '#8fae9c', '#6b8a78', cx, cy);
  vessel(205, 438, 0.8, '#b08a6a', '#8a6a4e', cx, cy);
  vessel(120, 740, 0.92, '#7d94a8', '#5d7488', cx, cy);
  vessel(218, 772, 0.72, '#a9c6b4', '#7fa38d', cx, cy);
  vessel(888, 408, 1.0, '#b08a6a', '#8a6a4e', cx, cy);
  vessel(982, 438, 0.8, '#8fae9c', '#6b8a78', cx, cy);
  vessel(895, 740, 0.92, '#a9c6b4', '#7fa38d', cx, cy);
  vessel(990, 772, 0.72, '#9a7d8c', '#78606e', cx, cy);
  // table surface + cloth runner
  ctx.fillStyle = rgba(PAL.cloth, .9);
  ctx.beginPath(); ctx.ellipse(540 - cx, 1330 + cy, 430, 74, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(60,40,24,0.5)'; ctx.lineWidth = 5;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(0, 1420 + i * 118 + cy); ctx.lineTo(1080, 1396 + i * 118 + cy); ctx.stroke();
  }
  // dust motes in the light
  for (const m of MOTES) {
    const y = ((m.y - t * m.sp) % 1300 + 1300) % 1300 + 180;
    ctx.globalAlpha = .25 + .5 * Math.abs(Math.sin(t * .9 + m.ph));
    ctx.fillStyle = '#ffe9b8';
    ctx.beginPath(); ctx.arc(m.x + Math.sin(t * .6 + m.ph) * 18 - cx, y + cy, m.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function drawBowl(t, cx, cy) {
  const bx = 540 - cx, by = 930 + cy + Math.sin(t * .8) * 4;
  // shadow
  ctx.fillStyle = 'rgba(20,14,10,0.45)';
  ctx.beginPath(); ctx.ellipse(bx, 1336 + cy, 360, 52, 0, 0, 7); ctx.fill();
  // wooden stand ring
  ctx.fillStyle = rgba(PAL.shelfDark, .99);
  ctx.beginPath(); ctx.ellipse(bx, 1312 + cy, 196, 40, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.shelf, .99);
  ctx.beginPath(); ctx.ellipse(bx, 1298 + cy, 196, 38, 0, 0, 7); ctx.fill();
  // bowl body
  const bg = ctx.createLinearGradient(bx - 380, by - 160, bx + 380, by + 360);
  bg.addColorStop(0, rgba(PAL.celadon, .99)); bg.addColorStop(.55, '#93b7a2'); bg.addColorStop(1, rgba(PAL.celadonDark, .99));
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(bx - 372, by - 128);
  ctx.quadraticCurveTo(bx - 360, by + 190, bx - 168, by + 330);
  ctx.quadraticCurveTo(bx, by + 372, bx + 168, by + 330);
  ctx.quadraticCurveTo(bx + 360, by + 190, bx + 372, by - 128);
  ctx.closePath(); ctx.fill();
  // foot ring
  ctx.fillStyle = rgba(PAL.celadonDeep, .99);
  ctx.beginPath(); ctx.ellipse(bx, by + 352, 150, 30, 0, 0, 7); ctx.fill();
  // rim + interior
  ctx.fillStyle = rgba(PAL.celadonDeep, .99);
  ctx.beginPath(); ctx.ellipse(bx, by - 128, 372, 82, 0, 0, 7); ctx.fill();
  const ig = ctx.createRadialGradient(bx, by - 140, 40, bx, by - 128, 360);
  ig.addColorStop(0, '#c4dccb'); ig.addColorStop(1, rgba(PAL.celadonDark, .99));
  ctx.fillStyle = ig;
  ctx.beginPath(); ctx.ellipse(bx, by - 128, 338, 68, 0, 0, 7); ctx.fill();
  // gold seam inside, catching light
  ctx.strokeStyle = rgba(PAL.gold, .95); ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(bx - 300, by - 150);
  ctx.quadraticCurveTo(bx - 120, by - 96, bx + 40, by - 142);
  ctx.quadraticCurveTo(bx + 180, by - 178, bx + 306, by - 138); ctx.stroke();
  // kintsugi seams on the body, clipped to the bowl silhouette
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(bx - 372, by - 128);
  ctx.quadraticCurveTo(bx - 360, by + 190, bx - 168, by + 330);
  ctx.quadraticCurveTo(bx, by + 372, bx + 168, by + 330);
  ctx.quadraticCurveTo(bx + 360, by + 190, bx + 372, by - 128);
  ctx.closePath(); ctx.clip();
  const glint = (t % 9) / 9; // travelling shine every 9 s
  for (const seam of SEAMS) {
    ctx.strokeStyle = rgba(PAL.gold, .98); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(255,200,90,0.35)'; ctx.lineWidth = 22;
    ctx.beginPath();
    seam.forEach(([dx, dy], i) => i ? ctx.lineTo(bx + dx, by + dy) : ctx.moveTo(bx + dx, by + dy));
    ctx.stroke();
    ctx.strokeStyle = rgba(PAL.gold, .98); ctx.lineWidth = 10;
    ctx.beginPath();
    seam.forEach(([dx, dy], i) => i ? ctx.lineTo(bx + dx, by + dy) : ctx.moveTo(bx + dx, by + dy));
    ctx.stroke();
    ctx.strokeStyle = rgba(PAL.goldBright, .9); ctx.lineWidth = 3.6;
    ctx.beginPath();
    seam.forEach(([dx, dy], i) => i ? ctx.lineTo(bx + dx, by + dy) : ctx.moveTo(bx + dx, by + dy));
    ctx.stroke();
  }
  // travelling glint band
  const gx = bx - 420 + glint * 840;
  const gg = ctx.createLinearGradient(gx - 90, 0, gx + 90, 0);
  gg.addColorStop(0, 'rgba(255,240,200,0)'); gg.addColorStop(.5, 'rgba(255,240,200,0.20)'); gg.addColorStop(1, 'rgba(255,240,200,0)');
  ctx.fillStyle = gg; ctx.fillRect(gx - 90, by - 220, 180, 620);
  // soft sheen left
  ctx.fillStyle = 'rgba(255,255,255,0.13)';
  ctx.beginPath(); ctx.ellipse(bx - 215, by + 60, 74, 190, .32, 0, 7); ctx.fill();
  ctx.restore();
  // rim highlight
  ctx.strokeStyle = 'rgba(230,245,235,0.8)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(bx, by - 128, 372, 82, 0, Math.PI * 1.08, Math.PI * 1.72); ctx.stroke();
  // sparkles on seams
  ctx.fillStyle = 'rgba(255,224,150,0.95)';
  const sparks = [[-150, 90], [30, -30], [210, 120], [-60, 30], [160, 260]];
  sparks.forEach(([dx, dy], i) => {
    const a = Math.max(0, Math.sin(t * 2.1 + i * 1.7));
    if (a < .55) return;
    const x = bx + dx, y = by + dy, r = 13 * a;
    ctx.globalAlpha = a;
    ctx.beginPath();
    ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.quadraticCurveTo(x, y, x, y + r); ctx.quadraticCurveTo(x, y, x - r, y);
    ctx.quadraticCurveTo(x, y, x, y - r); ctx.fill();
  });
  ctx.globalAlpha = 1;
}
function drawTools(t, cx, cy) {
  // loose shards left of the bowl
  const shards = [[168, 1306, .5], [238, 1352, -.4], [118, 1370, .9]];
  for (const [x, y, rot] of shards) {
    ctx.save(); ctx.translate(x - cx, y + cy); ctx.rotate(rot);
    ctx.fillStyle = rgba(PAL.shard, .97);
    ctx.beginPath(); ctx.moveTo(-52, 20); ctx.quadraticCurveTo(-10, -34, 54, -8);
    ctx.quadraticCurveTo(20, 30, -52, 20); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(PAL.gold, .95); ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-40, 12); ctx.quadraticCurveTo(0, -16, 44, -6); ctx.stroke();
    ctx.restore();
  }
  // gold powder dish + brush + lacquer pot, right
  ctx.fillStyle = '#3a3230';
  ctx.beginPath(); ctx.ellipse(884 - cx, 1318 + cy, 84, 30, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.gold, .98);
  ctx.beginPath(); ctx.ellipse(884 - cx, 1310 + cy, 66, 21, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.goldBright, .9);
  ctx.beginPath(); ctx.ellipse(866 - cx, 1304 + cy, 30, 10, -.3, 0, 7); ctx.fill();
  ctx.strokeStyle = '#8a5a30'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(790 - cx, 1396 + cy); ctx.lineTo(952 - cx, 1272 + cy); ctx.stroke();
  ctx.fillStyle = rgba(PAL.gold, .98);
  ctx.beginPath(); ctx.moveTo(952 - cx, 1272 + cy); ctx.lineTo(986 - cx, 1246 + cy); ctx.lineTo(964 - cx, 1292 + cy); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2c2422';
  ctx.beginPath(); ctx.roundRect(952 - cx, 1330 + cy, 76, 66, 10); ctx.fill();
  ctx.fillStyle = '#57443a';
  ctx.beginPath(); ctx.ellipse(990 - cx, 1332 + cy, 38, 11, 0, 0, 7); ctx.fill();
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawRoom(t, cx, cy);
  drawBowl(t, cx, cy);
  drawTools(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 380 - cx, 860 + cy, 84, 660 + cy, 'refused to throw it away', { size: 35 });
  note(t, 20.0, 26.0, 700 - cx, 980 + cy, 640, 700 + cy, 'damage became beautiful', { size: 34 });
  note(t, 32.0, 38.0, 540 - cx, 1080 + cy, 88, 1240 + cy, 'proof you healed', { size: 37 });
  note(t, 39.0, 46.0, 760 - cx, 820 + cy, 716, 1080 + cy, 'still here', { size: 37 });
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
