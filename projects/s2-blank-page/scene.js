// The Blank Page Is Not Your Enemy — film 62 (SERIES 2, batch 5, 15 Dec 2026)
// Artist studio: big white canvas on an easel, one bold cobalt stroke
// already across it, brush hovering in the air. More strokes arrive.
// HOOK: first stroke already on the canvas, brush already raised at t=0.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 5.077, "The blank page is staring at you again, and your hand refuses to move at all today."],
  ['v02', 6.5, 5.067, "You keep waiting for the perfect first line, the perfect idea, the perfect mood."],
  ['v03', 13.0, 6.073, "But every masterpiece you admire began as one brave, imperfect mark exactly like this one."],
  ['v04', 19.5, 4.595, "The page is not your enemy, friend. It is only waiting for your permission."],
  ['v05', 25.0, 4.885, "Make the ugly first stroke. You can fix anything except a page left empty."],
  ['v06', 31.0, 4.668, "Courage is not having the whole picture. It is painting the first corner anyway."],
  ['v07', 37.8, 5.58, "One honest mark today becomes a finished work you will thank yourself for tomorrow morning."],
  ['v08', 52.0, 2.695, "The blank page is not your enemy. Begin."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 39.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  wall: '#efe7d8', wallDark: '#e2d5bd', floor: '#a97e56', floorDark: '#8a6543',
  canvas: '#faf7ef', canvasEdge: '#d9cfb8', easel: '#7a5a3c', easelDark: '#5e4429',
  cobalt: '#2456c8', cobaltDark: '#1a3f96', ochre: '#d99a35', terra: '#c25e3a',
  sage: '#7d9b76', plum: '#7a4a72', skin: '#d9a06b', sleeve: '#b8492f',
  ink: '#33302a', note: '#3c382e', mono: '#5a5344', subInk: '#33302a', halo: '#f6f1e4',
  subBand: 'rgba(246,241,228,0.9)',
};
const MONO_TXT = 'MAKE THE FIRST MARK', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 356;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
// painting strokes: each is a path revealed over its window.
// stroke 1 (cobalt, the focus) is ALREADY complete at t=0.
const STROKES = [
  { col: '#2456c8', w: 64, t0: -9, t1: -1, pts: [[348, 900], [440, 720], [560, 790], [660, 640], [724, 560]] },
  { col: '#d99a35', w: 44, t0: 12, t1: 17, pts: [[360, 1040], [480, 950], [620, 990], [710, 920]] },
  { col: '#c25e3a', w: 38, t0: 20, t1: 25, pts: [[390, 570], [520, 660], [650, 570], [705, 500]] },
  { col: '#7d9b76', w: 34, t0: 28, t1: 33, pts: [[370, 1130], [520, 1050], [660, 1100], [725, 1040]] },
  { col: '#7a4a72', w: 30, t0: 36, t1: 41, pts: [[420, 840], [540, 905], [660, 845], [705, 790]] },
  { col: '#2456c8', w: 26, t0: 44, t1: 49, pts: [[385, 675], [520, 600], [650, 655], [715, 600]] },
];
function strokePoint(pts, f) {
  // point at fraction f along polyline (approx by segment count weighting)
  const segs = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    segs.push(d); total += d;
  }
  let want = f * total;
  for (let i = 0; i < segs.length; i++) {
    if (want <= segs[i]) {
      const g = segs[i] ? want / segs[i] : 0;
      return [lerp(pts[i][0], pts[i + 1][0], g), lerp(pts[i][1], pts[i + 1][1], g)];
    }
    want -= segs[i];
  }
  return pts[pts.length - 1];
}
function build() {
  window.PL_COUNTS = { studio: 8, easel: 4, canvas: 1, strokes: 6, table: 6, sketches: 4, window: 3, rug: 2, notes: 4, mono: 1, totalObjects: 54 };
}
function drawStudio(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, rgba(PAL.wall, .99)); g.addColorStop(.72, rgba(PAL.wallDark, .99));
  g.addColorStop(.73, rgba(PAL.floor, .99)); g.addColorStop(1, rgba(PAL.floorDark, .99));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // window light from the left
  const wg = ctx.createLinearGradient(0, 300, 760, 1300);
  wg.addColorStop(0, 'rgba(255,244,214,0.5)'); wg.addColorStop(1, 'rgba(255,244,214,0)');
  ctx.fillStyle = wg;
  ctx.beginPath(); ctx.moveTo(0, 240 + cy); ctx.lineTo(210 - cx, 240 + cy);
  ctx.lineTo(820 - cx, 1420 + cy); ctx.lineTo(180 - cx, 1420 + cy); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f7efdb'; ctx.fillRect(36 - cx, 250 + cy, 168, 430);
  ctx.strokeStyle = rgba(PAL.easel, .9); ctx.lineWidth = 12;
  ctx.strokeRect(36 - cx, 250 + cy, 168, 430);
  ctx.beginPath(); ctx.moveTo(120 - cx, 250 + cy); ctx.lineTo(120 - cx, 680 + cy);
  ctx.moveTo(36 - cx, 465 + cy); ctx.lineTo(204 - cx, 465 + cy); ctx.stroke();
  // pinned sketches on the right wall (main layer, beside focus)
  const sketches = [[862, 330, '#2456c8'], [918, 520, '#c25e3a'], [848, 700, '#7d9b76'], [930, 880, '#d99a35']];
  sketches.forEach(([x, y, col], i) => {
    ctx.save(); ctx.translate(x - cx, y + cy); ctx.rotate((i % 2 ? -1 : 1) * .05);
    ctx.fillStyle = '#fbf8f0'; ctx.fillRect(-62, -80, 124, 160);
    ctx.strokeStyle = rgba(col, .85); ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-38, 40); ctx.quadraticCurveTo(0, -46, 40, 26); ctx.stroke();
    ctx.fillStyle = '#c25e3a'; ctx.beginPath(); ctx.arc(0, -80, 9, 0, 7); ctx.fill();
    ctx.restore();
  });
  // floor boards
  ctx.strokeStyle = 'rgba(90,62,38,0.45)'; ctx.lineWidth = 5;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.moveTo(0, 1460 + i * 104 + cy); ctx.lineTo(1080, 1420 + i * 104 + cy); ctx.stroke();
  }
  // rug under easel
  ctx.fillStyle = 'rgba(178,92,64,0.75)';
  ctx.beginPath(); ctx.ellipse(540 - cx, 1560 + cy, 400, 84, 0, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(217,154,53,0.6)';
  ctx.beginPath(); ctx.ellipse(540 - cx, 1560 + cy, 300, 58, 0, 0, 7); ctx.fill();
}
function drawEasel(t, cx, cy) {
  // easel legs behind canvas
  ctx.strokeStyle = rgba(PAL.easelDark, .99); ctx.lineCap = 'round';
  ctx.lineWidth = 30;
  ctx.beginPath(); ctx.moveTo(540 - cx, 330 + cy); ctx.lineTo(330 - cx, 1520 + cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(540 - cx, 330 + cy); ctx.lineTo(750 - cx, 1520 + cy); ctx.stroke();
  ctx.lineWidth = 24;
  ctx.beginPath(); ctx.moveTo(540 - cx, 380 + cy); ctx.lineTo(540 - cx, 1490 + cy); ctx.stroke();
  ctx.fillStyle = rgba(PAL.easel, .99);
  ctx.fillRect(292 - cx, 1206 + cy, 496, 34);
  ctx.fillRect(470 - cx, 356 + cy, 140, 30);
  // canvas
  ctx.fillStyle = 'rgba(90,70,45,0.28)';
  ctx.fillRect(306 - cx, 446 + cy, 500, 780);
  const cg = ctx.createLinearGradient(290, 430, 790, 1210);
  cg.addColorStop(0, rgba(PAL.canvas, .99)); cg.addColorStop(1, '#f1ead9');
  ctx.fillStyle = cg; ctx.fillRect(290 - cx, 430 + cy, 500, 780);
  ctx.strokeStyle = rgba(PAL.canvasEdge, .99); ctx.lineWidth = 6;
  ctx.strokeRect(290 - cx, 430 + cy, 500, 780);
  // paint strokes, revealed over their windows; clip to canvas
  ctx.save(); ctx.beginPath(); ctx.rect(296 - cx, 436 + cy, 488, 768); ctx.clip();
  for (const s of STROKES) {
    const f = clamp(seg(t, s.t0, s.t1));
    if (f <= 0) continue;
    ctx.strokeStyle = rgba(s.col, .96); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const steps = 42;
    for (let i = 1; i <= steps; i++) {
      const f0 = (i - 1) / steps, f1 = i / steps;
      if (f0 >= f) break;
      const [x0, y0] = strokePoint(s.pts, f0);
      const [x1, y1] = strokePoint(s.pts, Math.min(f1, f));
      ctx.lineWidth = s.w * (0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, f0 * 1.15)));
      ctx.beginPath(); ctx.moveTo(x0 - cx, y0 + cy); ctx.lineTo(x1 - cx, y1 + cy); ctx.stroke();
    }
    // wet sheen on the newest part
    if (f < 1) {
      const [hx, hy] = strokePoint(s.pts, f);
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.beginPath(); ctx.ellipse(hx - cx, hy + cy, s.w * .3, s.w * .16, -.5, 0, 7); ctx.fill();
    }
  }
  ctx.restore();
}
function drawTable(t, cx, cy) {
  // side table with paint pots, left
  ctx.fillStyle = rgba(PAL.easel, .99);
  ctx.fillRect(64 - cx, 1180 + cy, 230, 26);
  ctx.fillRect(84 - cx, 1206 + cy, 22, 250); ctx.fillRect(252 - cx, 1206 + cy, 22, 250);
  const pots = [[104, PAL.cobalt], [162, PAL.ochre], [220, PAL.terra], [262, PAL.sage]];
  for (const [x, col] of pots) {
    ctx.fillStyle = '#e8e0cc'; ctx.strokeStyle = 'rgba(122,90,60,0.55)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(x - 26 - cx, 1106 + cy, 52, 74, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = rgba(col, .98);
    ctx.beginPath(); ctx.ellipse(x - cx, 1110 + cy, 23, 9, 0, 0, 7); ctx.fill();
    ctx.fillRect(x - 26 - cx, 1140 + cy, 52, 16);
  }
  // jar of brushes
  ctx.fillStyle = 'rgba(190,205,200,0.85)';
  ctx.beginPath(); ctx.roundRect(806 - cx, 1252 + cy, 74, 108, 10); ctx.fill();
  ctx.strokeStyle = rgba(PAL.easelDark, .95); ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(822 + i * 15 - cx, 1262 + cy);
    ctx.lineTo(806 + i * 24 - cx, 1140 + (i % 2) * 26 + cy); ctx.stroke();
  }
  // stool right
  ctx.fillStyle = rgba(PAL.easel, .99);
  ctx.beginPath(); ctx.ellipse(908 - cx, 1330 + cy, 92, 26, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.easelDark, .99); ctx.lineWidth = 16;
  for (const dx of [-62, 0, 62]) {
    ctx.beginPath(); ctx.moveTo(908 + dx * .6 - cx, 1346 + cy); ctx.lineTo(908 + dx - cx, 1510 + cy); ctx.stroke();
  }
  // palette resting on the easel tray
  ctx.fillStyle = '#c9a06b';
  ctx.beginPath(); ctx.ellipse(668 - cx, 1196 + cy, 84, 30, -.12, 0, 7); ctx.fill();
  for (const [dx, col] of [[-52, PAL.cobalt], [-18, PAL.ochre], [16, PAL.terra], [48, PAL.sage]]) {
    ctx.fillStyle = rgba(col, .98);
    ctx.beginPath(); ctx.ellipse(668 + dx - cx, 1190 + cy, 15, 9, 0, 0, 7); ctx.fill();
  }
}
function drawHand(t, cx, cy) {
  // brush tip: follows the active stroke head; otherwise hovers near
  // the end of the last stroke, gently bobbing (already raised at t=0)
  let tip = null, painting = false;
  for (const s of STROKES) {
    if (t >= s.t0 && t <= s.t1 && s.t0 > 0) {
      tip = strokePoint(s.pts, clamp(seg(t, s.t0, s.t1))); painting = true;
    }
  }
  if (!tip) {
    let last = STROKES[0];
    for (const s of STROKES) if (t > s.t1) last = s;
    const end = last.pts[last.pts.length - 1];
    tip = [end[0] + 66, end[1] - 58 + Math.sin(t * 1.8) * 12];
  }
  const tx = tip[0] - cx, ty = tip[1] + cy;
  const ang = painting ? -.72 : -.95 + Math.sin(t * 1.8) * .05;
  const hx = tx + Math.cos(ang) * 205, hy = ty + Math.sin(ang) * 205;
  // sleeve + forearm from lower right
  ctx.strokeStyle = rgba(PAL.sleeve, .99); ctx.lineCap = 'round'; ctx.lineWidth = 82;
  ctx.beginPath(); ctx.moveTo(1150 - cx, hy + 560 + cy); ctx.quadraticCurveTo(1010 - cx, hy + 300 + cy, hx + 86, hy + 88); ctx.stroke();
  ctx.strokeStyle = rgba(PAL.skin, .99); ctx.lineWidth = 56;
  ctx.beginPath(); ctx.moveTo(hx + 92, hy + 94); ctx.lineTo(hx, hy); ctx.stroke();
  // brush handle + ferrule + bristles
  ctx.strokeStyle = '#8a5a30'; ctx.lineWidth = 17;
  ctx.beginPath(); ctx.moveTo(hx + 40, hy + 40); ctx.lineTo(tx + Math.cos(ang) * -54, ty + Math.sin(ang) * -54); ctx.stroke();
  ctx.strokeStyle = '#b9bcc2'; ctx.lineWidth = 21;
  ctx.beginPath(); ctx.moveTo(tx + Math.cos(ang) * -56, ty + Math.sin(ang) * -56);
  ctx.lineTo(tx + Math.cos(ang) * -26, ty + Math.sin(ang) * -26); ctx.stroke();
  ctx.fillStyle = rgba(PAL.cobalt, .98);
  ctx.beginPath();
  ctx.moveTo(tx + Math.cos(ang) * -28, ty + Math.sin(ang) * -28);
  ctx.lineTo(tx, ty);
  ctx.lineTo(tx + Math.cos(ang + 2.6) * 20, ty + Math.sin(ang + 2.6) * 20);
  ctx.closePath(); ctx.fill();
  // hand gripping
  ctx.fillStyle = rgba(PAL.skin, .99);
  ctx.beginPath(); ctx.ellipse(hx + 6, hy + 8, 52, 44, ang, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.skin, .99); ctx.lineWidth = 21;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(hx - 6 + i * 20, hy + 34);
    ctx.quadraticCurveTo(hx - 26 + i * 20, hy + 2, hx - 12 + i * 20, hy - 26); ctx.stroke();
  }
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawStudio(t, cx, cy);
  drawEasel(t, cx, cy);
  drawTable(t, cx, cy);
  drawHand(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 540 - cx, 740 + cy, 84, 1010 + cy, 'one brave mark', { size: 37 });
  note(t, 20.0, 26.0, 660 - cx, 560 + cy, 700, 300 + cy, 'not your enemy', { size: 37 });
  note(t, 32.0, 38.0, 430 - cx, 1080 + cy, 78, 900 + cy, 'fix anything but empty', { size: 35 });
  note(t, 39.0, 46.0, 380 - cx, 620 + cy, 96, 420 + cy, 'paint the first corner', { size: 35 });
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
