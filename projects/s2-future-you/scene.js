// Future You Is Watching — film 72 (SERIES 2, batch 7, 15 Dec 2026)
// Morning kitchen, cream + coffee steam: a handwritten letter already
// open on the table, pen resting, steam rising. HOOK complete at t=0.
// Warm light scene: dark ink notes/end card, pale halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 5.492, "Somewhere ahead of you, an older you is watching this exact quiet morning, and smiling."],
  ['v02', 6.5, 5.415, "They remember the tired eyes, the small kitchen, the coffee going cold beside you."],
  ['v03', 12.5, 4.307, "And they are not disappointed in you. They are grateful you kept going anyway."],
  ['v04', 18.5, 4.918, "Every ordinary choice you make today becomes a story they get to tell with pride."],
  ['v05', 25.5, 4.522, "So write the letter only you can write, friend. One honest line at a time."],
  ['v06', 32.5, 5.085, "You do not need to impress the future. You only need to feed it, one day at a time."],
  ['v07', 39.5, 4.296, "Years from now, they will smile at how bravely you began again today."],
  ['v08', 52.0, 3.695, "Future you is watching. Give them something kind to remember."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 39.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  wall: '#f0e2c4', wallDark: '#e2cda2', wood: '#a9743f', woodDark: '#7d5527',
  paper: '#fdf8ec', inkBlue: '#34548c', mug: '#7a9a8c', coffee: '#4a2c18',
  terra: '#c46a4a', sage: '#8aa87a', cream: '#f7ecd2', red: '#b04a3a',
  ink: '#3a2c1a', note: '#3c2c1c', mono: '#7d5527', halo: '#f8ecd2',
  subInk: '#fdf6e8', subBand: 'rgba(56,40,22,0.86)',
};
const MONO_TXT = 'FUTURE YOU IS WATCHING', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 330;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
function build() {
  window.PL_COUNTS = { kitchen: 1, window: 1, letter: 1, pen: 1, mug: 1, clock: 1, shelfJars: 5, calendar: 1, fruitBowl: 1, chair: 1, lamp: 1, dust: 24, notes: 4, mono: 1, totalObjects: 44 };
}
function drawKitchen(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1500);
  g.addColorStop(0, '#f6ead0'); g.addColorStop(.6, PAL.wall); g.addColorStop(1, PAL.wallDark);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // window left with morning light + shaft
  const wx = 246 - cx, wy = 560 + cy;
  const wg = ctx.createRadialGradient(wx, wy, 30, wx, wy, 520);
  wg.addColorStop(0, 'rgba(255,240,200,0.95)'); wg.addColorStop(1, 'rgba(255,240,200,0)');
  ctx.fillStyle = wg; ctx.fillRect(wx - 520, wy - 520, 1040, 1040);
  ctx.fillStyle = '#fdf3d4'; ctx.fillRect(wx - 150, wy - 230, 300, 460);
  ctx.strokeStyle = rgba(PAL.woodDark, .95); ctx.lineWidth = 16;
  ctx.strokeRect(wx - 150, wy - 230, 300, 460);
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(wx, wy - 230); ctx.lineTo(wx, wy + 230);
  ctx.moveTo(wx - 150, wy); ctx.lineTo(wx + 150, wy); ctx.stroke();
  // soft hills + sun outside
  ctx.fillStyle = '#f2c86a';
  ctx.beginPath(); ctx.arc(wx + 70, wy - 130, 44, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(138,168,122,0.8)';
  ctx.beginPath(); ctx.moveTo(wx - 150, wy + 230);
  ctx.quadraticCurveTo(wx - 40, wy + 90, wx + 60, wy + 170);
  ctx.quadraticCurveTo(wx + 110, wy + 205, wx + 150, wy + 190);
  ctx.lineTo(wx + 150, wy + 230); ctx.closePath(); ctx.fill();
  const sg = ctx.createLinearGradient(wx, wy, 700 - cx, 1400 + cy);
  sg.addColorStop(0, 'rgba(255,236,190,0.42)'); sg.addColorStop(1, 'rgba(255,236,190,0.03)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.moveTo(wx + 60, wy - 200); ctx.lineTo(wx + 150, wy + 160);
  ctx.lineTo(880 - cx, 1480 + cy); ctx.lineTo(430 - cx, 1520 + cy); ctx.closePath(); ctx.fill();
  // dust motes in the light
  ctx.fillStyle = 'rgba(255,246,220,0.95)';
  for (let i = 0; i < 24; i++) {
    const ph = (hash(i * 6.3) + t * .012 * (1 + hash(i))) % 1;
    const x = 300 + ph * 480 + Math.sin(t * .7 + i * 2.2) * 34 + (hash(i * 4.1) - .5) * 220 - cx;
    const y = 420 + ph * 980 + Math.cos(t * .55 + i * 1.7) * 22 + cy;
    ctx.globalAlpha = .2 + .55 * Math.abs(Math.sin(t * 1.4 + i * 2.3));
    ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // wall clock right (mono numerals, hands creeping)
  const kx = 838 - cx, ky = 470 + cy;
  ctx.fillStyle = PAL.cream; ctx.beginPath(); ctx.arc(kx, ky, 104, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.woodDark, .95); ctx.lineWidth = 13;
  ctx.beginPath(); ctx.arc(kx, ky, 104, 0, 7); ctx.stroke();
  ctx.fillStyle = PAL.ink; ctx.font = '400 30px "IBM Plex Mono"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('12', kx, ky - 72); ctx.fillText('6', kx, ky + 74);
  ctx.fillText('3', kx + 74, ky); ctx.fillText('9', kx - 74, ky);
  const ha = -Math.PI / 2 + (7.1 + t / 3600) / 12 * Math.PI * 2;
  const ma = -Math.PI / 2 + (6 + t / 60) / 60 * Math.PI * 2;
  ctx.strokeStyle = PAL.ink; ctx.lineCap = 'round'; ctx.lineWidth = 11;
  ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(kx + Math.cos(ha) * 52, ky + Math.sin(ha) * 52); ctx.stroke();
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(kx + Math.cos(ma) * 78, ky + Math.sin(ma) * 78); ctx.stroke();
  ctx.fillStyle = PAL.red; ctx.beginPath(); ctx.arc(kx, ky, 9, 0, 7); ctx.fill();
  // shelf with jars under the clock
  ctx.fillStyle = rgba(PAL.wood, .99); ctx.fillRect(640 - cx, 700 + cy, 400, 26);
  const jarCols = ['#d9a45a', '#b04a3a', '#7a9a8c', '#e8dcc0', '#c46a4a'];
  for (let i = 0; i < 5; i++) {
    const jx = 680 + i * 76 - cx, jh = 84 + hash(i * 3) * 44;
    ctx.fillStyle = rgba(jarCols[i], .92);
    ctx.beginPath(); ctx.moveTo(jx - 27, 700 + cy); ctx.lineTo(jx - 27, 700 - jh + cy);
    ctx.quadraticCurveTo(jx, 682 - jh + cy, jx + 27, 700 - jh + cy);
    ctx.lineTo(jx + 27, 700 + cy); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(PAL.woodDark, .95); ctx.fillRect(jx - 20, 690 - jh + cy, 40, 15);
  }
  // calendar page left of shelf (mono month)
  const calx = 520 - cx, caly = 640 + cy;
  ctx.fillStyle = PAL.paper; ctx.fillRect(calx - 74, caly - 96, 148, 192);
  ctx.strokeStyle = 'rgba(125,85,39,0.7)'; ctx.lineWidth = 4; ctx.strokeRect(calx - 74, caly - 96, 148, 192);
  ctx.fillStyle = PAL.red; ctx.fillRect(calx - 74, caly - 96, 148, 40);
  ctx.fillStyle = '#fdf6e8'; ctx.font = '400 24px "IBM Plex Mono"';
  ctx.fillText('DEC', calx, caly - 75);
  ctx.fillStyle = PAL.ink; ctx.font = '400 22px "IBM Plex Mono"';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++)
    ctx.fillText(String(r * 5 + c + 1), calx - 52 + c * 26, caly - 24 + r * 34);
  ctx.strokeStyle = PAL.red; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(calx - 52 + 3 * 26, caly - 24 + 2 * 34, 17, 14, 0, 0, 7); ctx.stroke();
  // pendant lamp top centre
  ctx.strokeStyle = '#5a4630'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(560 - cx, 0); ctx.lineTo(560 - cx, 210 + cy); ctx.stroke();
  ctx.fillStyle = '#7a9a8c';
  ctx.beginPath(); ctx.moveTo(468 - cx, 292 + cy); ctx.lineTo(560 - cx, 200 + cy);
  ctx.lineTo(652 - cx, 292 + cy); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffe9b0'; ctx.beginPath(); ctx.arc(560 - cx, 300 + cy, 24, 0, 7); ctx.fill();
  // floor
  const fg = ctx.createLinearGradient(0, 1580, 0, 1920);
  fg.addColorStop(0, '#c49a62'); fg.addColorStop(1, '#a87e4c');
  ctx.fillStyle = fg; ctx.fillRect(0, 1580 + cy, W, 360);
  ctx.strokeStyle = 'rgba(125,85,39,0.45)'; ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(0, 1650 + i * 72 + cy); ctx.lineTo(1080, 1650 + i * 72 + cy); ctx.stroke(); }
}
function drawTable(t, cx, cy) {
  const ty = 1420 + cy;
  // chair back behind table, right
  ctx.fillStyle = rgba(PAL.woodDark, .99);
  ctx.fillRect(806 - cx, 1010 + cy, 26, 430); ctx.fillRect(952 - cx, 1010 + cy, 26, 430);
  ctx.fillRect(806 - cx, 1010 + cy, 172, 32); ctx.fillRect(806 - cx, 1120 + cy, 172, 26);
  // tabletop
  ctx.fillStyle = rgba(PAL.wood, .99); ctx.fillRect(90 - cx, ty, 900, 58);
  ctx.strokeStyle = 'rgba(90,60,30,0.55)'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(110 - cx, ty + 14 + i * 17);
    ctx.quadraticCurveTo(540 - cx, ty + 8 + i * 17, 970 - cx, ty + 14 + i * 17); ctx.stroke();
  }
  ctx.fillStyle = rgba(PAL.woodDark, .99);
  ctx.fillRect(140 - cx, ty + 58, 50, 300); ctx.fillRect(890 - cx, ty + 58, 50, 300);
  // fruit bowl left on table
  const bx = 216 - cx, by = ty;
  ctx.fillStyle = rgba(PAL.terra, .99);
  ctx.beginPath(); ctx.moveTo(bx - 96, by - 58); ctx.quadraticCurveTo(bx, by + 26, bx + 96, by - 58);
  ctx.closePath(); ctx.fill();
  for (const [fx, fy, col] of [[-52, -74, '#e08a3a'], [0, -92, '#c84a3a'], [52, -74, '#e8b34b'], [-24, -104, '#e8b34b'], [28, -106, '#e08a3a']]) {
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(bx + fx, by + fy, 34, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath(); ctx.ellipse(bx + fx - 11, by + fy - 12, 10, 7, -.6, 0, 7); ctx.fill();
  }
  // THE letter: paper sheet centre, handwriting appearing line by line
  const lx = 540 - cx, ly = 1090 + cy;
  ctx.save(); ctx.translate(lx, ly); ctx.rotate(-.035);
  ctx.fillStyle = 'rgba(90,60,30,0.30)'; ctx.fillRect(-252, -322, 520, 680);
  ctx.fillStyle = PAL.paper; ctx.fillRect(-260, -332, 520, 680);
  ctx.strokeStyle = 'rgba(160,130,90,0.6)'; ctx.lineWidth = 3; ctx.strokeRect(-260, -332, 520, 680);
  // red margin line + faint ruled lines
  ctx.strokeStyle = 'rgba(176,74,58,0.55)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-204, -332); ctx.lineTo(-204, 348); ctx.stroke();
  ctx.strokeStyle = 'rgba(120,150,190,0.35)'; ctx.lineWidth = 2;
  for (let i = 0; i < 11; i++) { ctx.beginPath(); ctx.moveTo(-260, -252 + i * 56); ctx.lineTo(260, -252 + i * 56); ctx.stroke(); }
  // salutation in Caveat
  ctx.fillStyle = PAL.inkBlue; ctx.font = '600 54px Caveat'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('Dear future me,', -184, -288);
  // handwriting wave lines reveal over time (already 5 lines at t=0)
  const linesShown = 5 + Math.floor(seg(t, 6, 48) * 5.99);
  ctx.strokeStyle = rgba(PAL.inkBlue, .88); ctx.lineWidth = 4.4; ctx.lineCap = 'round';
  for (let li = 0; li < Math.min(10, linesShown); li++) {
    const yy = -196 + li * 56, len = 356 - hash(li * 7.7) * 130;
    const reveal = li < 5 ? 1 : clamp(seg(t, 6 + (li - 5) * 8.4, 8.4 + (li - 5) * 8.4));
    if (reveal <= 0) continue;
    ctx.beginPath();
    const steps = 44;
    for (let s = 0; s <= steps * reveal; s++) {
      const xx = -184 + len * s / steps;
      const yv = yy + Math.sin(s * 1.35 + li * 3) * 6.5 * (0.5 + hash(li + s) * .7);
      s ? ctx.lineTo(xx, yv) : ctx.moveTo(xx, yv);
    }
    ctx.stroke();
    // word gaps: paper-coloured breaks
    ctx.strokeStyle = PAL.paper; ctx.lineWidth = 7;
    for (let gp = 0; gp < 4; gp++) {
      const gx = -184 + len * (0.22 + gp * 0.21) * reveal;
      ctx.beginPath(); ctx.moveTo(gx, yy - 9); ctx.lineTo(gx + 9, yy + 9); ctx.stroke();
    }
    ctx.strokeStyle = rgba(PAL.inkBlue, .88); ctx.lineWidth = 4.4;
  }
  // signature flourish near the end
  const sig = ss(seg(t, 44, 48));
  if (sig > 0) {
    ctx.globalAlpha = sig; ctx.fillStyle = PAL.inkBlue; ctx.font = '700 46px Caveat';
    ctx.fillText('— me, today', 52, 322);
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  // pen resting diagonally on the letter's right edge
  ctx.save(); ctx.translate(806 - cx, 1230 + cy); ctx.rotate(.72);
  ctx.fillStyle = '#34548c'; ctx.fillRect(-13, -150, 26, 252);
  ctx.fillStyle = '#e8b34b'; ctx.fillRect(-13, -150, 26, 22);
  ctx.beginPath(); ctx.moveTo(-13, 102); ctx.lineTo(13, 102); ctx.lineTo(0, 152); ctx.closePath();
  ctx.fillStyle = '#d8d8dc'; ctx.fill();
  ctx.restore();
  // coffee mug right of letter, steam rising
  const mx = 884 - cx, my = ty;
  ctx.fillStyle = rgba(PAL.mug, .99);
  ctx.beginPath(); ctx.moveTo(mx - 58, my - 112); ctx.lineTo(mx + 58, my - 112);
  ctx.lineTo(mx + 48, my); ctx.lineTo(mx - 48, my); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PAL.coffee;
  ctx.beginPath(); ctx.ellipse(mx, my - 112, 58, 13, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.mug, .99); ctx.lineWidth = 15;
  ctx.beginPath(); ctx.arc(mx + 76, my - 58, 33, -1.2, 1.2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,252,244,0.85)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const sx = mx - 30 + i * 30, ph = (t * .2 + i * .33) % 1;
    ctx.globalAlpha = .8 * (1 - ph);
    ctx.beginPath(); ctx.moveTo(sx, my - 128 - ph * 66);
    ctx.quadraticCurveTo(sx + 17, my - 162 - ph * 76, sx - 9, my - 200 - ph * 88); ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawKitchen(t, cx, cy);
  drawTable(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 540 - cx, 880 + cy, 120, 640 + cy, 'they remember this morning', { size: 35 });
  note(t, 20.0, 26.0, 884 - cx, 1300 + cy, 640, 640 + cy, 'not disappointed', { size: 37 });
  note(t, 32.0, 38.0, 540 - cx, 1240 + cy, 84, 1080 + cy, 'one honest line', { size: 37 });
  note(t, 39.0, 46.0, 838 - cx, 470 + cy, 560, 1040 + cy, 'give them a kind story', { size: 35 });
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
