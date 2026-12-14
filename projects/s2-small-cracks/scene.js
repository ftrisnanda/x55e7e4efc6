// Small Cracks Let the Light In — film 73 (SERIES 2, batch 7, 15 Dec 2026)
// Chapel, jewel stained glass: a beam already crosses the room from a
// cracked pane to a pool of coloured light. HOOK complete at t=0.
// Dark scene: pale ink notes/end card, dark halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 3.908, "You keep hiding the cracks, as if they were the end of your whole story."],
  ['v02', 6.5, 4.432, "But look at the chapel window. The light does not avoid the broken places."],
  ['v03', 12.0, 4.218, "It pours through them, and the whole quiet room turns to color and gold."],
  ['v04', 18.5, 5.547, "Your hardest seasons left openings where compassion can finally enter and soften you."],
  ['v05', 25.5, 5.25, "So stop sealing every wound with shame, friend. Let the morning light in, slowly."],
  ['v06', 32.5, 3.638, "The people who love you most will find you by that gentle light."],
  ['v07', 38.5, 5.818, "A flawless wall keeps everything out, including the sunrise itself, every single day."],
  ['v08', 52.0, 4.992, "Small cracks let the light in. That is not damage, friend. That is design."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 39.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  stone: '#2c2a33', stoneDark: '#1d1b24', stoneLite: '#3d3a47',
  ruby: '#c22a4a', sapphire: '#2a4ac2', emerald: '#1f9a6a', amber: '#e8a02a',
  violet: '#7a3ac2', gold: '#f2c84b', beam: '#ffe9b0', pew: '#241a12',
  ink: '#f2ead8', note: '#f2ead8', mono: '#f2c84b', halo: '#14121c',
  subInk: '#fdf6e8', subBand: 'rgba(16,14,24,0.86)',
};
const MONO_TXT = 'SMALL CRACKS, OPEN DOORS', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 330;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
function build() {
  window.PL_COUNTS = { chapel: 1, stainedWindow: 1, crackedPane: 1, beam: 1, lightPool: 1, pews: 4, candles: 7, altar: 1, columns: 2, dust: 30, notes: 4, mono: 1, totalObjects: 50 };
}
const JEWELS = ['#c22a4a', '#2a4ac2', '#1f9a6a', '#e8a02a', '#7a3ac2', '#2a8ac2', '#e85a7a', '#f2c84b'];
function archPath(x, y, w, h) {
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y + h / 2);
  ctx.lineTo(x - w / 2, y - h / 2 + w / 2);
  ctx.quadraticCurveTo(x - w / 2, y - h / 2, x, y - h / 2);
  ctx.quadraticCurveTo(x + w / 2, y - h / 2, x + w / 2, y - h / 2 + w / 2);
  ctx.lineTo(x + w / 2, y + h / 2);
  ctx.closePath();
}
function drawChapel(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, '#23202c'); g.addColorStop(.6, PAL.stone); g.addColorStop(1, '#191722');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // stone block lines
  ctx.strokeStyle = 'rgba(10,8,16,0.5)'; ctx.lineWidth = 3;
  for (let r = 0; r < 14; r++) {
    ctx.beginPath(); ctx.moveTo(0, 130 + r * 128 + cy * .5); ctx.lineTo(W, 130 + r * 128 + cy * .5); ctx.stroke();
    for (let c = 0; c < 4; c++) {
      const bx = ((c + (r % 2) * .5) * 270) - cx * .5;
      ctx.beginPath(); ctx.moveTo(bx, 130 + r * 128 + cy * .5); ctx.lineTo(bx, 258 + r * 128 + cy * .5); ctx.stroke();
    }
  }
  // side columns
  for (const colx of [86, 994]) {
    ctx.fillStyle = PAL.stoneLite; ctx.fillRect(colx - 44 - cx, 240 + cy, 88, 1320);
    ctx.fillStyle = PAL.stoneDark; ctx.fillRect(colx - 58 - cx, 240 + cy, 116, 54);
    ctx.fillRect(colx - 58 - cx, 1506 + cy, 116, 54);
    ctx.fillStyle = 'rgba(255,233,176,0.10)'; ctx.fillRect(colx + 18 - cx, 294 + cy, 16, 1212);
  }
  // floor
  const fg = ctx.createLinearGradient(0, 1560, 0, 1920);
  fg.addColorStop(0, '#2e2a38'); fg.addColorStop(1, '#1a1822');
  ctx.fillStyle = fg; ctx.fillRect(0, 1560 + cy, W, 380);
  ctx.strokeStyle = 'rgba(10,8,16,0.6)'; ctx.lineWidth = 4;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.moveTo(120 + i * 210 - cx, 1560 + cy); ctx.lineTo(40 + i * 250 - cx, 1920); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(0, 1680 + cy); ctx.lineTo(W, 1680 + cy); ctx.stroke();
}
function drawWindow(t, cx, cy) {
  const wx = 430 - cx, wy = 760 + cy, ww = 470, wh = 1080;
  // glow halo around window (radial gradient, no shadowBlur)
  const hg = ctx.createRadialGradient(wx, wy, 80, wx, wy, 640);
  hg.addColorStop(0, 'rgba(255,220,150,0.34)'); hg.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = hg; ctx.fillRect(wx - 640, wy - 640, 1280, 1280);
  // stone arch frame
  archPath(wx, wy, ww + 76, wh + 76);
  ctx.fillStyle = PAL.stoneLite; ctx.fill();
  archPath(wx, wy, ww + 30, wh + 30);
  ctx.fillStyle = '#14121c'; ctx.fill();
  // stained panes clipped to arch
  ctx.save(); archPath(wx, wy, ww, wh); ctx.clip();
  const cols = 4, rows = 9, pw = ww / cols, ph = wh / rows;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const px = wx - ww / 2 + c * pw, py = wy - wh / 2 + r * ph;
    const col = JEWELS[Math.floor(hash(r * 13.7 + c * 7.1) * JEWELS.length)];
    const pg = ctx.createLinearGradient(px, py, px + pw, py + ph);
    pg.addColorStop(0, col); pg.addColorStop(1, mixc(col, '#ffffff', .28));
    ctx.fillStyle = pg;
    ctx.globalAlpha = .82 + .16 * Math.sin(t * .8 + r * 1.7 + c * 2.3);
    ctx.fillRect(px, py, pw, ph);
  }
  ctx.globalAlpha = 1;
  // central medallion: gold sun disc
  ctx.fillStyle = rgba(PAL.gold, .95);
  ctx.beginPath(); ctx.arc(wx, wy - 250, 86, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(20,16,28,0.85)'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.arc(wx, wy - 250, 86, 0, 7); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2 + t * .02;
    ctx.beginPath();
    ctx.moveTo(wx + Math.cos(a) * 96, wy - 250 + Math.sin(a) * 96);
    ctx.lineTo(wx + Math.cos(a) * 126, wy - 250 + Math.sin(a) * 126);
    ctx.stroke();
  }
  // lead came grid
  ctx.strokeStyle = 'rgba(16,13,22,0.9)'; ctx.lineWidth = 7;
  for (let c = 0; c <= cols; c++) { ctx.beginPath(); ctx.moveTo(wx - ww / 2 + c * pw, wy - wh / 2); ctx.lineTo(wx - ww / 2 + c * pw, wy + wh / 2); ctx.stroke(); }
  for (let r = 0; r <= rows; r++) { ctx.beginPath(); ctx.moveTo(wx - ww / 2, wy - wh / 2 + r * ph); ctx.lineTo(wx + ww / 2, wy - wh / 2 + r * ph); ctx.stroke(); }
  ctx.restore();
  // THE cracked pane: lower-right pane, bright fracture lines + missing shard
  const kx = wx + pw * 1.5, ky = wy + ph * 2.5;
  ctx.fillStyle = 'rgba(255,246,214,0.96)';
  ctx.beginPath();
  ctx.moveTo(kx - 30, ky - 44); ctx.lineTo(kx + 38, ky - 18); ctx.lineTo(kx + 20, ky + 40);
  ctx.lineTo(kx - 34, ky + 26); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,252,238,0.98)'; ctx.lineWidth = 4.4; ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2 + .4;
    ctx.beginPath(); ctx.moveTo(kx, ky);
    ctx.lineTo(kx + Math.cos(a) * (52 + hash(i * 3) * 46), ky + Math.sin(a) * (52 + hash(i * 5) * 40));
    ctx.stroke();
  }
  // light beam from cracked pane across the room to the floor pool
  const flick = .9 + .1 * Math.sin(t * 1.7);
  const bg = ctx.createLinearGradient(kx, ky, 880 - cx, 1620 + cy);
  bg.addColorStop(0, `rgba(255,233,176,${.5 * flick})`);
  bg.addColorStop(1, 'rgba(255,233,176,0.05)');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(kx - 16, ky - 40); ctx.lineTo(kx + 34, ky + 30);
  ctx.lineTo(1010 - cx, 1660 + cy); ctx.lineTo(700 - cx, 1700 + cy);
  ctx.closePath(); ctx.fill();
  // coloured light pool on the floor
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = rgba(JEWELS[i % JEWELS.length], .30 * flick);
    ctx.beginPath();
    ctx.ellipse(760 + (i % 3) * 105 - cx, 1648 + Math.floor(i / 3) * 58 + cy, 92, 30, -.16, 0, 7);
    ctx.fill();
  }
  ctx.fillStyle = `rgba(255,240,200,${.34 * flick})`;
  ctx.beginPath(); ctx.ellipse(850 - cx, 1666 + cy, 190, 46, -.16, 0, 7); ctx.fill();
  // dust motes drifting in the beam
  ctx.fillStyle = 'rgba(255,244,214,0.95)';
  for (let i = 0; i < 30; i++) {
    const ph2 = (hash(i * 6.3) + t * .016 * (1 + hash(i))) % 1;
    const x = kx + ph2 * 430 + Math.sin(t * .8 + i * 2.2) * 26 - cx;
    const y = ky + ph2 * 560 + Math.cos(t * .6 + i * 1.7) * 20 + cy;
    ctx.globalAlpha = .18 + .6 * Math.abs(Math.sin(t * 1.5 + i * 2.3));
    ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function drawPews(t, cx, cy) {
  // altar block right with candles
  ctx.fillStyle = PAL.stoneLite; ctx.fillRect(796 - cx, 1330 + cy, 220, 230);
  ctx.fillStyle = '#e8e0cc'; ctx.fillRect(780 - cx, 1304 + cy, 252, 30);
  for (let i = 0; i < 7; i++) {
    const cxx = 812 + i * 32 - cx, chh = 54 + hash(i * 4.7) * 66;
    ctx.fillStyle = '#f2ead8'; ctx.fillRect(cxx - 8, 1304 - chh + cy, 16, chh);
    const fl = Math.sin(t * 9 + i * 2.6) * 3;
    const fg2 = ctx.createRadialGradient(cxx + fl, 1284 - chh + cy, 2, cxx + fl, 1284 - chh + cy, 34);
    fg2.addColorStop(0, 'rgba(255,214,130,0.95)'); fg2.addColorStop(1, 'rgba(255,180,80,0)');
    ctx.fillStyle = fg2; ctx.beginPath(); ctx.arc(cxx + fl, 1284 - chh + cy, 34, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath(); ctx.ellipse(cxx + fl, 1288 - chh + cy, 6, 11, fl * .04, 0, 7); ctx.fill();
  }
  // pew silhouettes bottom-left, backs to viewer
  for (let i = 0; i < 4; i++) {
    const py = 1470 + i * 104 + cy, pw2 = 560 - i * 26;
    ctx.fillStyle = i % 2 ? '#2e2118' : PAL.pew;
    ctx.fillRect(60 - cx, py, pw2, 74);
    ctx.fillRect(60 - cx, py - 66, 34, 140);
    ctx.fillRect(60 + pw2 - 34 - cx, py - 66, 34, 140);
    ctx.fillStyle = 'rgba(255,220,160,0.14)';
    ctx.fillRect(60 - cx, py, pw2, 9);
  }
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawChapel(t, cx, cy);
  drawWindow(t, cx, cy);
  drawPews(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 606 - cx, 1060 + cy, 120, 560 + cy, 'the light finds the cracks', { size: 35 });
  note(t, 20.0, 26.0, 850 - cx, 1666 + cy, 640, 640 + cy, 'color and gold', { size: 37 });
  note(t, 32.0, 38.0, 430 - cx, 510 + cy, 84, 1080 + cy, 'not damage', { size: 37 });
  note(t, 39.0, 46.0, 906 - cx, 1240 + cy, 560, 1040 + cy, 'that is design', { size: 37 });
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
