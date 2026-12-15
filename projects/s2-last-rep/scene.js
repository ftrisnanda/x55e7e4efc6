// The Last Rep Is Where Growth Lives — film 76 (SERIES 2, batch 8, 15 Dec 2026)
// Gym, iron grey + chalk white: barbell already at chest height, chalked
// hands already gripping, arms trembling. HOOK complete at t=0.
// Dark scene: pale ink notes/end card, dark halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 5.276, "The first reps are easy, friend. Anyone can lift a weight that does not fight back."],
  ['v02', 6.5, 5.312, "But somewhere near the end, your arms begin to shake and your mind starts negotiating."],
  ['v03', 13.0, 4.864, "That shaking is not weakness. That is the exact border where growth begins."],
  ['v04', 19.0, 5.525, "The last rep tears tiny fibers that rebuild themselves stronger while you sleep tonight."],
  ['v05', 26.0, 4.179, "Quit one rep early and you keep the comfort, but you lose the change."],
  ['v06', 31.5, 4.82, "So when everything in you begs to stop, breathe, brace, and pull once more."],
  ['v07', 37.5, 4.459, "You do not need a new program. You need one honest rep beyond yesterday."],
  ['v08', 52.0, 4.704, "The last rep is where growth lives. Earn it, friend. Finish the set today."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 39.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  wall: '#43464c', wallDark: '#2e3036', iron: '#26282d', ironLite: '#555a63',
  plate: '#1d1f24', plateEdge: '#6a7078', chalk: '#f4f1e8', skin: '#c98f6a',
  sleeve: '#7a3b34', accent: '#c8574a', wood: '#6e5138', steel: '#8a9098',
  ink: '#f2ede0', note: '#f2ede0', mono: '#d8d2c2', halo: '#1c1e22',
  subInk: '#fdf6e8', subBand: 'rgba(24,26,30,0.88)',
};
const MONO_TXT = 'ONE MORE REP', MONO_T0 = 26.5, MONO_T1 = 32.5, MONO_Y = 330;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
function build() {
  window.PL_COUNTS = { gym: 1, barbell: 1, hands: 2, plates: 6, rack: 1, dumbbells: 8, kettlebells: 3, bench: 1, chalkBowl: 1, posters: 3, window: 1, chalkDust: 26, motes: 16, notes: 4, mono: 1, totalObjects: 56 };
}
function plate(x, y, r, col) {
  ctx.fillStyle = rgba(col, .99);
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.plateEdge, .85); ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(x, y, r - 5, 0, 7); ctx.stroke();
  ctx.strokeStyle = 'rgba(244,241,232,0.4)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x, y, r * .62, 0, 7); ctx.stroke();
  ctx.fillStyle = rgba(PAL.steel, .99);
  ctx.beginPath(); ctx.arc(x, y, 20, 0, 7); ctx.fill();
  // chalk smears on the iron
  ctx.fillStyle = 'rgba(244,241,232,0.35)';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.ellipse(x + (hash(x + i * 7) - .5) * r * 1.2, y + (hash(y + i * 3) - .5) * r * 1.2, 16 + hash(i + x) * 22, 7, hash(i) * 3, 0, 7);
    ctx.fill();
  }
}
function drawGym(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1500);
  g.addColorStop(0, '#565a62'); g.addColorStop(.55, PAL.wall); g.addColorStop(1, PAL.wallDark);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // high window right, cool light shaft
  const wx = 880 - cx, wy = 470 + cy;
  const wg = ctx.createRadialGradient(wx, wy, 30, wx, wy, 520);
  wg.addColorStop(0, 'rgba(226,236,244,0.75)'); wg.addColorStop(1, 'rgba(226,236,244,0)');
  ctx.fillStyle = wg; ctx.fillRect(wx - 520, wy - 520, 1040, 1040);
  ctx.fillStyle = '#e8eef2'; ctx.fillRect(wx - 110, wy - 170, 220, 340);
  ctx.strokeStyle = rgba(PAL.iron, .95); ctx.lineWidth = 14;
  ctx.strokeRect(wx - 110, wy - 170, 220, 340);
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(wx, wy - 170); ctx.lineTo(wx, wy + 170);
  ctx.moveTo(wx - 110, wy); ctx.lineTo(wx + 110, wy); ctx.stroke();
  // posters left (main layer)
  const posterCols = ['#7a3b34', '#3d5a66', '#8a6a34'];
  for (let i = 0; i < 3; i++) {
    const px = 96 + i * 8 - cx, py = 420 + i * 250 + cy;
    ctx.fillStyle = rgba(posterCols[i], .92); ctx.fillRect(px, py, 196, 222);
    ctx.strokeStyle = 'rgba(244,241,232,0.5)'; ctx.lineWidth = 4;
    ctx.strokeRect(px + 14, py + 14, 168, 194);
    ctx.fillStyle = 'rgba(244,241,232,0.85)';
    ctx.beginPath(); ctx.arc(px + 98, py + 86, 40, 0, 7); ctx.fill();
    ctx.fillRect(px + 40, py + 150, 116, 10); ctx.fillRect(px + 58, py + 172, 80, 10);
  }
  // squat rack uprights behind the bar
  for (const s of [-1, 1]) {
    const rx = 540 + s * 392 - cx;
    ctx.fillStyle = rgba(PAL.iron, .99); ctx.fillRect(rx - 26, 560 + cy, 52, 1010);
    ctx.fillStyle = rgba(PAL.ironLite, .9);
    for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(rx, 640 + i * 104 + cy, 9, 0, 7); ctx.fill(); }
    ctx.fillRect(rx - 74, 1546 + cy, 148, 26);
  }
  ctx.fillStyle = rgba(PAL.iron, .99); ctx.fillRect(148 - cx, 540 + cy, 784, 34);
  // floor: dark rubber mats with seams + chalk footprints
  const fg = ctx.createLinearGradient(0, 1560, 0, 1920);
  fg.addColorStop(0, '#33363d'); fg.addColorStop(1, '#22242a');
  ctx.fillStyle = fg; ctx.fillRect(0, 1560 + cy, W, 380);
  ctx.strokeStyle = 'rgba(140,148,158,0.35)'; ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(i * 290 - cx, 1560 + cy); ctx.lineTo(i * 290 - 60 - cx, 1920); ctx.stroke(); }
  ctx.fillStyle = 'rgba(244,241,232,0.28)';
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.ellipse(180 + hash(i * 8.7) * 720 - cx, 1620 + hash(i * 4.3) * 220 + cy, 30, 13, hash(i) * 3, 0, 7);
    ctx.fill();
  }
  // dumbbell rack bottom-left, kettlebells bottom-right, bench centre-low
  ctx.fillStyle = rgba(PAL.iron, .99); ctx.fillRect(56 - cx, 1458 + cy, 330, 20);
  for (let i = 0; i < 4; i++) {
    const dx = 104 + i * 82 - cx, dy = 1436 + cy, r = 30 + i * 5;
    ctx.strokeStyle = rgba(PAL.steel, .95); ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(dx - 24, dy); ctx.lineTo(dx + 24, dy); ctx.stroke();
    ctx.fillStyle = rgba(PAL.plate, .99);
    ctx.beginPath(); ctx.arc(dx - 30, dy, r * .62, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(dx + 30, dy, r * .62, 0, 7); ctx.fill();
    ctx.strokeStyle = rgba(PAL.plateEdge, .8); ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(dx - 30, dy, r * .62 - 3, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.arc(dx + 30, dy, r * .62 - 3, 0, 7); ctx.stroke();
  }
  for (let i = 0; i < 3; i++) {
    const kx = 796 + i * 96 - cx, ky = 1506 + cy, r = 40 - i * 6;
    ctx.strokeStyle = rgba(PAL.iron, .99); ctx.lineWidth = 13;
    ctx.beginPath(); ctx.arc(kx, ky - r - 16, r * .62, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = rgba(['#3d5a66', '#7a3b34', '#8a6a34'][i], .98);
    ctx.beginPath(); ctx.arc(kx, ky, r, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(244,241,232,0.5)';
    ctx.beginPath(); ctx.ellipse(kx - r * .35, ky - r * .4, r * .22, r * .34, .5, 0, 7); ctx.fill();
  }
  ctx.fillStyle = rgba(PAL.wood, .98); ctx.fillRect(356 - cx, 1518 + cy, 368, 30);
  ctx.fillStyle = rgba(PAL.iron, .99);
  ctx.fillRect(396 - cx, 1548 + cy, 26, 62); ctx.fillRect(658 - cx, 1548 + cy, 26, 62);
  // chalk bowl on a stand, left of bench
  ctx.strokeStyle = rgba(PAL.steel, .9); ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(300 - cx, 1568 + cy); ctx.lineTo(300 - cx, 1420 + cy); ctx.stroke();
  ctx.fillStyle = rgba(PAL.ironLite, .99);
  ctx.beginPath(); ctx.ellipse(300 - cx, 1414 + cy, 62, 24, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.chalk, .98);
  ctx.beginPath(); ctx.ellipse(300 - cx, 1406 + cy, 50, 17, 0, 0, 7); ctx.fill();
  // dust motes in the window light
  ctx.fillStyle = 'rgba(240,244,248,0.95)';
  for (let i = 0; i < 16; i++) {
    const ph = (hash(i * 6.3) + t * .011 * (1 + hash(i))) % 1;
    const x = 880 - ph * 380 + Math.sin(t * .6 + i * 2.2) * 30 + (hash(i * 4.1) - .5) * 220 - cx;
    const y = 360 + ph * 820 + Math.cos(t * .5 + i * 1.7) * 20 + cy;
    ctx.globalAlpha = .14 + .4 * Math.abs(Math.sin(t * 1.3 + i * 2.3));
    ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function drawBarbell(t, cx, cy) {
  // the last rep: slow press cycle, trembling harder near the top
  const cyc = (t % 10) / 10;
  const press = cyc < .62 ? ss(cyc / .62) : 1 - ss((cyc - .62) / .38);
  const tremble = Math.sin(t * 23) * (1.6 + 3.4 * press) + Math.sin(t * 37) * 1.2 * press;
  const by = 1120 - press * 190 + tremble + cy;
  const bx = 540 - cx + Math.sin(t * 17) * 1.4 * press;
  // shadow on floor
  ctx.fillStyle = 'rgba(10,11,14,0.4)';
  ctx.beginPath(); ctx.ellipse(bx, 1586 + cy, 430, 34, 0, 0, 7); ctx.fill();
  // plates: three per side, biggest inside
  const radii = [196, 168, 138];
  for (const s of [-1, 1]) {
    for (let i = 2; i >= 0; i--) {
      const px = bx + s * (352 + i * 44);
      plate(px, by + Math.sin(t * 19 + i) * 1.1 * press, radii[i], i === 1 ? '#33363d' : PAL.plate);
    }
    // collar
    ctx.fillStyle = rgba(PAL.accent, .99);
    ctx.fillRect(bx + s * 486 - 13, by - 34, 26, 68);
  }
  // the bar
  const bg = ctx.createLinearGradient(0, by - 13, 0, by + 13);
  bg.addColorStop(0, '#c8ccd2'); bg.addColorStop(.5, PAL.steel); bg.addColorStop(1, '#565b63');
  ctx.fillStyle = bg; ctx.fillRect(bx - 520, by - 13, 1040, 26);
  // knurl marks
  ctx.strokeStyle = 'rgba(40,42,48,0.55)'; ctx.lineWidth = 3;
  for (let i = 0; i < 22; i++) {
    const kx = bx - 300 + i * 28;
    ctx.beginPath(); ctx.moveTo(kx, by - 12); ctx.lineTo(kx + 8, by + 12); ctx.stroke();
  }
  // arms rising from below, chalked hands gripping
  for (const s of [-1, 1]) {
    const hx = bx + s * 238, hy = by;
    ctx.strokeStyle = rgba(PAL.sleeve, .99); ctx.lineCap = 'round'; ctx.lineWidth = 86;
    ctx.beginPath(); ctx.moveTo(bx + s * 430, 1740 + cy);
    ctx.quadraticCurveTo(bx + s * 420, hy + 330, hx + s * 30, hy + 96); ctx.stroke();
    ctx.strokeStyle = rgba(PAL.skin, .99); ctx.lineWidth = 62;
    ctx.beginPath(); ctx.moveTo(hx + s * 30, hy + 110);
    ctx.quadraticCurveTo(hx + s * 16, hy + 52, hx, hy + 14); ctx.stroke();
    // chalk-white gripping hand: palm under bar, fingers over the top
    ctx.fillStyle = rgba(PAL.chalk, .99);
    ctx.beginPath(); ctx.ellipse(hx, hy + 16, 46, 34, 0, 0, 7); ctx.fill();
    for (let f = 0; f < 4; f++) {
      ctx.beginPath();
      ctx.ellipse(hx - 33 + f * 22, hy - 20, 13, 24, (f - 1.5) * .16, 0, 7); ctx.fill();
    }
    ctx.beginPath(); ctx.ellipse(hx + s * 44, hy - 2, 14, 26, s * .5, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(160,150,132,0.6)';
    ctx.beginPath(); ctx.ellipse(hx, hy + 30, 38, 12, 0, 0, 7); ctx.fill();
  }
  // chalk dust bursting off the hands, drifting down
  for (let i = 0; i < 26; i++) {
    const ph = (hash(i * 7.1) + t * .16) % 1;
    const s = i % 2 ? 1 : -1;
    const x = bx + s * 238 + (hash(i * 3.9) - .5) * 130 + Math.sin(t * .9 + i) * 16;
    const y = by + 10 + ph * 330;
    ctx.fillStyle = `rgba(244,241,232,${.75 * (1 - ph)})`;
    ctx.beginPath(); ctx.arc(x, y, 3 + hash(i) * 6 * (1 - ph * .5), 0, 7); ctx.fill();
  }
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawGym(t, cx, cy);
  drawBarbell(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 300 - cx, 980 + cy, 90, 760 + cy, 'arms shaking', { size: 37 });
  note(t, 20.0, 26.0, 760 - cx, 900 + cy, 700, 700 + cy, 'growth begins here', { size: 36 });
  note(t, 32.0, 38.0, 540 - cx, 1240 + cy, 96, 1330 + cy, 'breathe, brace, pull', { size: 36 });
  note(t, 39.0, 46.0, 830 - cx, 1120 + cy, 640, 1360 + cy, 'finish the set', { size: 36 });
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
