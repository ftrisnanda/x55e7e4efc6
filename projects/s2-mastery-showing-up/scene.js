// Mastery Is Just Showing Up Again — film 75 (SERIES 2, batch 7, 15 Dec 2026)
// Pottery studio, terracotta + grey: clay already rising on the spinning
// wheel, hands already shaping it. HOOK complete at t=0.
// Warm light scene: dark ink notes/end card, pale halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 5.712, "Nobody is born with steady hands, my friend. Not the potter, not you, not anyone."],
  ['v02', 6.5, 5.171, "The wet clay wobbles, collapses, and teaches you exactly where your pressure lies."],
  ['v03', 13.0, 6.123, "So you center it again. And again. And again, for a thousand quiet, ordinary mornings."],
  ['v04', 20.0, 5.54, "Mastery is not a secret talent hiding somewhere deep inside other, luckier people."],
  ['v05', 26.5, 4.312, "It is the quiet, stubborn decision to return to the wheel again tomorrow."],
  ['v06', 32.5, 4.796, "Each imperfect bowl on the shelf carries proof you refused to quit too early."],
  ['v07', 38.5, 4.34, "One day your hands will simply know what your mind once begged for daily."],
  ['v08', 52.0, 5.227, "Mastery is just showing up again. Sit down, friend. Begin once more today."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 39.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  wall: '#d8c8b4', wallDark: '#bfa888', clay: '#b06a48', clayLite: '#c9855e',
  clayDark: '#8a4f32', grey: '#6e6a66', greyDark: '#4c4844', wood: '#8a6844',
  skin: '#c98f6a', sleeve: '#5c6e66', cream: '#f2e8d8', sage: '#8aa87a',
  ink: '#38281a', note: '#3c2c1c', mono: '#8a4f32', halo: '#f4e8d4',
  subInk: '#fdf6e8', subBand: 'rgba(52,36,24,0.86)',
};
const MONO_TXT = 'SHOW UP AGAIN', MONO_T0 = 26.5, MONO_T1 = 32.5, MONO_Y = 330;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
function build() {
  window.PL_COUNTS = { studio: 1, wheel: 1, clayVessel: 1, hands: 2, shelfBowls: 12, window: 1, tools: 5, bucket: 1, splashes: 18, dust: 20, notes: 4, mono: 1, totalObjects: 54 };
}
function bowl(x, y, w, col, tilt) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
  ctx.fillStyle = rgba(col, .97);
  ctx.beginPath(); ctx.moveTo(-w / 2, -w * .3);
  ctx.quadraticCurveTo(-w * .42, w * .3, -w * .18, w * .34);
  ctx.lineTo(w * .18, w * .34);
  ctx.quadraticCurveTo(w * .42, w * .3, w / 2, -w * .3);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(60,40,26,0.55)';
  ctx.beginPath(); ctx.ellipse(0, -w * .3, w / 2, w * .11, 0, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,244,224,0.35)';
  ctx.beginPath(); ctx.ellipse(-w * .22, -w * .05, w * .13, w * .2, .4, 0, 7); ctx.fill();
  ctx.restore();
}
function drawStudio(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1500);
  g.addColorStop(0, '#e4d4bc'); g.addColorStop(.6, PAL.wall); g.addColorStop(1, PAL.wallDark);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // window right with soft light
  const wx = 856 - cx, wy = 520 + cy;
  const wg = ctx.createRadialGradient(wx, wy, 30, wx, wy, 480);
  wg.addColorStop(0, 'rgba(255,242,214,0.9)'); wg.addColorStop(1, 'rgba(255,242,214,0)');
  ctx.fillStyle = wg; ctx.fillRect(wx - 480, wy - 480, 960, 960);
  ctx.fillStyle = '#fdf6e0'; ctx.fillRect(wx - 128, wy - 196, 256, 392);
  ctx.strokeStyle = rgba(PAL.greyDark, .9); ctx.lineWidth = 15;
  ctx.strokeRect(wx - 128, wy - 196, 256, 392);
  ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(wx, wy - 196); ctx.lineTo(wx, wy + 196);
  ctx.moveTo(wx - 128, wy); ctx.lineTo(wx + 128, wy); ctx.stroke();
  // shelves of imperfect bowls, left + centre (main layer)
  const bowlCols = ['#b06a48', '#8aa87a', '#c9855e', '#6e8a9a', '#d8b48a', '#9a5a6a'];
  for (let s = 0; s < 3; s++) {
    const sy = 470 + s * 196 + cy;
    ctx.fillStyle = rgba(PAL.wood, .99); ctx.fillRect(64 - cx, sy, 560, 24);
    for (let i = 0; i < 4; i++) {
      const bx = 140 + i * 138 - cx, bw = 104 + hash(s * 7 + i * 3) * 30;
      bowl(bx, sy - 26, bw, bowlCols[(s * 4 + i) % 6], (hash(s + i * 5) - .5) * .09);
    }
  }
  // hanging tools right of shelves
  for (let i = 0; i < 5; i++) {
    const tx = 676 + i * 4 - cx, ty = 760 + i * 8 + cy;
    ctx.strokeStyle = rgba(PAL.greyDark, .9); ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(tx + i * 26, ty); ctx.lineTo(tx + i * 26, ty + 96 + hash(i * 3) * 40); ctx.stroke();
    ctx.fillStyle = rgba(PAL.wood, .97);
    ctx.beginPath(); ctx.ellipse(tx + i * 26, ty + 118 + hash(i * 3) * 40, 15, 26, 0, 0, 7); ctx.fill();
  }
  // dust motes
  ctx.fillStyle = 'rgba(255,248,230,0.95)';
  for (let i = 0; i < 20; i++) {
    const ph = (hash(i * 6.3) + t * .013 * (1 + hash(i))) % 1;
    const x = 760 - ph * 420 + Math.sin(t * .7 + i * 2.2) * 32 + (hash(i * 4.1) - .5) * 240 - cx;
    const y = 380 + ph * 900 + Math.cos(t * .55 + i * 1.7) * 22 + cy;
    ctx.globalAlpha = .18 + .5 * Math.abs(Math.sin(t * 1.4 + i * 2.3));
    ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // floor with clay splatters
  const fg = ctx.createLinearGradient(0, 1560, 0, 1920);
  fg.addColorStop(0, '#a89070'); fg.addColorStop(1, '#86704e');
  ctx.fillStyle = fg; ctx.fillRect(0, 1560 + cy, W, 380);
  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = `rgba(150,100,66,${.25 + hash(i) * .3})`;
    ctx.beginPath();
    ctx.ellipse(80 + hash(i * 8.7) * 920 - cx, 1600 + hash(i * 4.3) * 260 + cy, 16 + hash(i * 2) * 34, 7 + hash(i) * 10, hash(i) * 3, 0, 7);
    ctx.fill();
  }
}
function drawWheel(t, cx, cy) {
  const wx = 540 - cx, wy = 1330 + cy;
  // wheel body + splash pan
  ctx.fillStyle = rgba(PAL.greyDark, .99);
  ctx.beginPath(); ctx.moveTo(wx - 190, wy + 60); ctx.lineTo(wx + 190, wy + 60);
  ctx.lineTo(wx + 150, wy + 330); ctx.lineTo(wx - 150, wy + 330); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.grey, .99);
  ctx.beginPath(); ctx.ellipse(wx, wy + 56, 300, 52, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#57534e';
  ctx.beginPath(); ctx.ellipse(wx, wy + 44, 262, 42, 0, 0, 7); ctx.fill();
  // spinning wheel head with motion arcs
  ctx.fillStyle = '#7d7872';
  ctx.beginPath(); ctx.ellipse(wx, wy + 30, 216, 38, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(240,230,214,0.65)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const a0 = t * 5.2 + i * Math.PI / 2;
    ctx.beginPath(); ctx.ellipse(wx, wy + 30, 196, 33, 0, a0, a0 + .85); ctx.stroke();
  }
  // THE clay vessel: rises taller across the film, gentle wobble
  const grow = .72 + .28 * ss(seg(t, 4, 50));
  const vh = 430 * grow, wob = Math.sin(t * 5.2) * 5;
  const baseY = wy + 26, topY = baseY - vh;
  const vg = ctx.createLinearGradient(wx - 170, 0, wx + 170, 0);
  vg.addColorStop(0, PAL.clayDark); vg.addColorStop(.38, PAL.clayLite);
  vg.addColorStop(.62, PAL.clay); vg.addColorStop(1, PAL.clayDark);
  ctx.fillStyle = vg;
  ctx.beginPath();
  ctx.moveTo(wx - 158, baseY);
  ctx.quadraticCurveTo(wx - 196, baseY - vh * .42, wx - 128 + wob, baseY - vh * .72);
  ctx.quadraticCurveTo(wx - 92 + wob, baseY - vh * .9, wx - 84 + wob, topY);
  ctx.lineTo(wx + 84 + wob, topY);
  ctx.quadraticCurveTo(wx + 92 + wob, baseY - vh * .9, wx + 128 + wob, baseY - vh * .72);
  ctx.quadraticCurveTo(wx + 196, baseY - vh * .42, wx + 158, baseY);
  ctx.closePath(); ctx.fill();
  // throwing rings
  ctx.strokeStyle = 'rgba(110,62,38,0.5)'; ctx.lineWidth = 4;
  for (let i = 1; i < 8; i++) {
    const ry = baseY - vh * i / 8;
    const rw = 158 - Math.abs(i - 3.4) * 13;
    ctx.beginPath(); ctx.ellipse(wx + wob * i / 8, ry, rw, 15, 0, Math.PI * .08, Math.PI * .92); ctx.stroke();
  }
  // wet sheen + rim
  ctx.fillStyle = 'rgba(255,240,220,0.4)';
  ctx.beginPath(); ctx.ellipse(wx - 66 + wob, baseY - vh * .55, 26, vh * .3, .12, 0, 7); ctx.fill();
  ctx.fillStyle = PAL.clayDark;
  ctx.beginPath(); ctx.ellipse(wx + wob, topY, 84, 17, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#5e3822';
  ctx.beginPath(); ctx.ellipse(wx + wob, topY, 62, 11, 0, 0, 7); ctx.fill();
  // hands shaping both sides, riding the clay height
  const hy = baseY - vh * .52 + Math.sin(t * 1.6) * 9;
  for (const s of [-1, 1]) {
    ctx.strokeStyle = rgba(PAL.sleeve, .99); ctx.lineCap = 'round'; ctx.lineWidth = 64;
    ctx.beginPath(); ctx.moveTo(wx + s * 470, hy + 300);
    ctx.quadraticCurveTo(wx + s * 330, hy + 130, wx + s * 196, hy + 26); ctx.stroke();
    ctx.fillStyle = rgba(PAL.skin, .99);
    ctx.beginPath(); ctx.ellipse(wx + s * 178, hy, 40, 74, s * .28, 0, 7); ctx.fill();
    for (let f = 0; f < 4; f++) {
      ctx.beginPath();
      ctx.ellipse(wx + s * 146, hy - 52 + f * 34, 17, 25, s * .4, 0, 7); ctx.fill();
    }
    // wet clay smear on fingers
    ctx.fillStyle = 'rgba(176,106,72,0.75)';
    ctx.beginPath(); ctx.ellipse(wx + s * 152, hy - 6, 15, 46, s * .3, 0, 7); ctx.fill();
  }
  // clay splash droplets flying off the wheel
  ctx.fillStyle = 'rgba(176,106,72,0.9)';
  for (let i = 0; i < 18; i++) {
    const ph = (hash(i * 7.1) + t * .55) % 1;
    const a = hash(i * 3.9) * Math.PI * 2;
    const r = 210 + ph * 150;
    const sx = wx + Math.cos(a) * r, sy = wy + 30 + Math.sin(a) * r * .24 - ph * 66;
    ctx.globalAlpha = .85 * (1 - ph);
    ctx.beginPath(); ctx.arc(sx, sy, 4 + hash(i) * 5, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // water bucket left, sponge + wire tool right
  const bx = 196 - cx, by = 1560 + cy;
  ctx.fillStyle = rgba(PAL.grey, .99);
  ctx.beginPath(); ctx.moveTo(bx - 86, by - 150); ctx.lineTo(bx + 86, by - 150);
  ctx.lineTo(bx + 68, by); ctx.lineTo(bx - 68, by); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#7a9a9e';
  ctx.beginPath(); ctx.ellipse(bx, by - 150, 86, 17, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(240,248,248,0.7)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(bx, by - 150, 52 + Math.sin(t * 2.4) * 7, 10, 0, 0, 7); ctx.stroke();
  ctx.fillStyle = '#e8c86a';
  ctx.beginPath(); ctx.ellipse(872 - cx, 1518 + cy, 56, 30, .2, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.greyDark, .95); ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(806 - cx, 1576 + cy); ctx.lineTo(936 - cx, 1576 + cy); ctx.stroke();
  ctx.fillStyle = rgba(PAL.wood, .99);
  ctx.beginPath(); ctx.ellipse(798 - cx, 1576 + cy, 15, 22, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(944 - cx, 1576 + cy, 15, 22, 0, 0, 7); ctx.fill();
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawStudio(t, cx, cy);
  drawWheel(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 540 - cx, 1060 + cy, 120, 640 + cy, 'center it again', { size: 37 });
  note(t, 20.0, 26.0, 344 - cx, 700 + cy, 640, 640 + cy, 'a thousand mornings', { size: 36 });
  note(t, 32.0, 38.0, 540 - cx, 920 + cy, 84, 1080 + cy, 'return to the wheel', { size: 36 });
  note(t, 39.0, 46.0, 344 - cx, 470 + cy, 560, 1040 + cy, 'proof you did not quit', { size: 35 });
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
