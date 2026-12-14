// Bloom Where They Said You Couldn't — film 47 (SERIES 2, batch 2, 14 Dec 2026)
// Grey concrete wall + pavement, one purple flower in full bloom in the
// crack. HOOK: flower already open at t=0. Palette: concrete greys +
// violet + fresh green + warm sun shaft. Dark ink notes over pale halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 5.182, "They said nothing beautiful could ever grow in a place like this. They were wrong about you."],
  ['v02', 6.5, 5.376, "You have heard their verdicts so often that you almost started believing every word of them yourself."],
  ['v03', 13.0, 5.077, "But concrete was never a prophecy. It was only the hard ground you were given first."],
  ['v04', 19.0, 5.135, "Roots do not ask permission from the pavement. They find the crack, and then they push."],
  ['v05', 25.0, 5.179, "Every hard season you survived taught your roots how deep they needed to go down."],
  ['v06', 31.0, 5.835, "What blooms in impossible places carries a strength that soft gardens never have to learn."],
  ['v07', 37.0, 5.877, "So open anyway, petal by petal, and let them watch you become completely undeniable."],
  ['v08', 52.0, 1.754, "Bloom where they said you couldn't."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 38.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  wallTop: '#b8bcc0', wallBot: '#8f959b', seam: '#767c83', stain: '#7d838a',
  paveTop: '#9aa0a6', paveBot: '#6e747b', crack: '#4c5157',
  petal: '#8e5bb5', petalDark: '#6d3f96', petalHi: '#c39be0', centre: '#f2b64c',
  stem: '#4a7a45', leaf: '#5c8f52', leafDark: '#3f6b3a', root: '#c9b896',
  puddle: '#aebfc6', sunShaft: '#ffe9b8', bee: '#e8b64c', beeDark: '#3a3428',
  ink: '#33373d', note: '#33373d', mono: '#5a3a78', subInk: '#fdf6ec', halo: '#e8eaec',
  subBand: 'rgba(44,40,54,0.78)',
};
const MONO_TXT = 'CONCRETE IS NOT A PROPHECY.', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 400;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const PETALS_FALL = [], SPECKS = [];
function build() {
  withSeed(47, () => {
    for (let i = 0; i < 14; i++) PETALS_FALL.push({ x: rnd(140, 940), y0: rnd(500, 1500), sp: rnd(14, 34), ph: rnd(0, 6.28), r: rnd(7, 13) });
    for (let i = 0; i < 40; i++) SPECKS.push({ x: rnd(30, 1050), y: rnd(80, 1150), r: rnd(1.5, 4) });
  });
  window.PL_COUNTS = { wall: 10, pavement: 8, flower: 16, roots: 8, petals: 14, specks: 40, notes: 4, mono: 1, totalObjects: 58 };
}
function drawConcrete(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1180);
  g.addColorStop(0, rgba(PAL.wallTop, .98)); g.addColorStop(1, rgba(PAL.wallBot, .98));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1180);
  // panel seams
  ctx.strokeStyle = rgba(PAL.seam, .8); ctx.lineWidth = 4;
  for (const y of [300, 620, 940]) { ctx.beginPath(); ctx.moveTo(0, y + cy); ctx.lineTo(W, y + cy); ctx.stroke(); }
  for (const x of [270, 540, 810]) { ctx.beginPath(); ctx.moveTo(x - cx, 0); ctx.lineTo(x - cx, 1180); ctx.stroke(); }
  // weather stains + speckles
  withSeed(471, () => {
    for (let i = 0; i < 9; i++) {
      const x = rnd(60, 1020) - cx, y = rnd(120, 900) + cy;
      const s = mk(qcurve(x, y, x + rnd(-20, 20), y + rnd(120, 260), rnd(-14, 14), 8), rnd(24, 52), PAL.stain, { prof: 'leaf', nb: 6, a: rnd(.16, .3) });
      drawS(ctx, s, 1);
    }
  });
  ctx.fillStyle = rgba(PAL.seam, .5);
  for (const s of SPECKS) { ctx.beginPath(); ctx.arc(s.x - cx, s.y + cy, s.r, 0, 7); ctx.fill(); }
  // hairline cracks wandering the wall
  ctx.strokeStyle = rgba(PAL.crack, .65); ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  const crackLine = (pts) => { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x - cx, y + cy) : ctx.moveTo(x - cx, y + cy)); ctx.stroke(); };
  crackLine([[150, 620], [230, 700], [215, 790], [300, 880], [360, 940]]);
  crackLine([[930, 300], [860, 420], [900, 540], [820, 660]]);
  crackLine([[540, 1180], [520, 1040], [560, 940], [535, 840]]);
  // pavement slabs in perspective
  const pg = ctx.createLinearGradient(0, 1180, 0, 1920);
  pg.addColorStop(0, rgba(PAL.paveTop, .98)); pg.addColorStop(1, rgba(PAL.paveBot, .98));
  ctx.fillStyle = pg; ctx.fillRect(0, 1180 + cy, W, 740);
  ctx.strokeStyle = rgba(PAL.seam, .85); ctx.lineWidth = 5;
  for (const x of [-160, 200, 540, 880, 1240]) { ctx.beginPath(); ctx.moveTo(540 + (x - 540) * .42 - cx, 1180 + cy); ctx.lineTo(x - cx, 1920); ctx.stroke(); }
  for (const [y, w] of [[1300, 1], [1460, 1], [1660, 1]]) { ctx.beginPath(); ctx.moveTo(0, y + cy); ctx.lineTo(W, y + cy); ctx.stroke(); }
  ctx.fillStyle = rgba(PAL.seam, .9); ctx.fillRect(0, 1172 + cy, W, 12);
  // sun shaft falling on the flower
  const sg = ctx.createLinearGradient(180, 0, 760, 1180);
  sg.addColorStop(0, 'rgba(255,233,184,0.34)'); sg.addColorStop(1, 'rgba(255,233,184,0)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.moveTo(120 - cx, 0); ctx.lineTo(430 - cx, 0); ctx.lineTo(820 - cx, 1250 + cy); ctx.lineTo(420 - cx, 1250 + cy); ctx.closePath(); ctx.fill();
}
function petal(x, y, ang, len, wid, col, a) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.fillStyle = rgba(col, a);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(wid, -len * .35, wid * .8, -len * .85, 0, -len);
  ctx.bezierCurveTo(-wid * .8, -len * .85, -wid, -len * .35, 0, 0);
  ctx.fill();
  ctx.strokeStyle = rgba(PAL.petalDark, a * .55); ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(0, -8); ctx.quadraticCurveTo(3, -len * .55, 0, -len * .92); ctx.stroke();
  ctx.restore();
}
function drawFlower(t, cx, cy) {
  const FX = 540 - cx, baseY = 1330 + cy, headY = 905 + cy + Math.sin(t * 1.1) * 7;
  const sway = Math.sin(t * 1.1) * 16;
  // the crack it grows from, splitting the pavement
  ctx.strokeStyle = rgba(PAL.crack, .95); ctx.lineCap = 'round';
  ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(FX - 300, baseY + 130); ctx.lineTo(FX - 140, baseY + 52); ctx.lineTo(FX, baseY); ctx.lineTo(FX + 170, baseY + 66); ctx.lineTo(FX + 330, baseY + 150); ctx.stroke();
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(FX - 140, baseY + 52); ctx.lineTo(FX - 210, baseY + 170); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(FX + 170, baseY + 66); ctx.lineTo(FX + 250, baseY + 190); ctx.stroke();
  // pale roots gripping inside the crack
  ctx.strokeStyle = rgba(PAL.root, .95); ctx.lineWidth = 5;
  for (const [dx, dy, bend] of [[-120, 90, -40], [-50, 130, -16], [40, 140, 20], [130, 100, 44], [0, 170, 4]]) {
    const pts = qcurve(FX, baseY + 4, FX + dx, baseY + dy, bend, 10);
    ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
  }
  // stem with two deliberate leaves
  ctx.strokeStyle = rgba(PAL.stem, .97); ctx.lineWidth = 15;
  ctx.beginPath(); ctx.moveTo(FX, baseY);
  ctx.quadraticCurveTo(FX - 34, (baseY + headY) / 2, FX + sway, headY + 60); ctx.stroke();
  const leaf = (x, y, ang, len, col) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    ctx.fillStyle = rgba(col, .95);
    ctx.beginPath(); ctx.moveTo(0, 0);
    ctx.bezierCurveTo(len * .5, -len * .34, len * .92, -len * .18, len, 0);
    ctx.bezierCurveTo(len * .7, len * .3, len * .3, len * .3, 0, 0); ctx.fill();
    ctx.strokeStyle = rgba(PAL.leafDark, .7); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(4, 0); ctx.quadraticCurveTo(len * .5, -len * .06, len * .94, 0); ctx.stroke();
    ctx.restore();
  };
  leaf(FX - 18, 1160 + cy, -.5 + Math.sin(t * 1.3) * .05, 215, PAL.leaf);
  leaf(FX + 6, 1245 + cy, Math.PI + .42 + Math.cos(t * 1.2) * .05, 185, PAL.leafDark);
  // small side bud, opening late
  const budOpen = .35 + .65 * ss(seg(t, 37, 50));
  ctx.strokeStyle = rgba(PAL.stem, .95); ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(FX - 12, 1210 + cy); ctx.quadraticCurveTo(FX - 130, 1150 + cy, FX - 168, 1065 + cy); ctx.stroke();
  for (let k = 0; k < 5; k++) petal(FX - 168, 1065 + cy, (k - 2) * .5 * budOpen, 74 * budOpen + 26, 30, k % 2 ? PAL.petal : PAL.petalDark, .95);
  ctx.fillStyle = rgba(PAL.centre, .97); ctx.beginPath(); ctx.arc(FX - 168, 1062 + cy, 13, 0, 7); ctx.fill();
  // THE FLOWER — already in full bloom at t=0, opening wider, glowing
  const open = 1 + .16 * ss(seg(t, 0, 52));
  const glow = .25 + .5 * ss(seg(t, 31, 46));
  const gg = ctx.createRadialGradient(FX + sway, headY, 20, FX + sway, headY, 360);
  gg.addColorStop(0, `rgba(195,155,224,${.34 * glow + .12})`); gg.addColorStop(1, 'rgba(195,155,224,0)');
  ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(FX + sway, headY, 360, 0, 7); ctx.fill();
  for (let k = 0; k < 8; k++) {
    const ang = k * Math.PI / 4 + Math.sin(t * .7 + k) * .03;
    petal(FX + sway, headY, ang, 215 * open, 86, k % 2 ? PAL.petalDark : PAL.petal, .96);
  }
  for (let k = 0; k < 8; k++) {
    const ang = k * Math.PI / 4 + Math.PI / 8;
    petal(FX + sway, headY, ang, 148 * open, 62, k % 2 ? PAL.petal : PAL.petalHi, .96);
  }
  ctx.fillStyle = rgba(PAL.centre, .98); ctx.beginPath(); ctx.arc(FX + sway, headY, 52, 0, 7); ctx.fill();
  withSeed(472, () => {
    ctx.fillStyle = rgba('#c98a2e', .9);
    for (let i = 0; i < 26; i++) { const a = rnd(0, 6.28), r = rnd(6, 44); ctx.beginPath(); ctx.arc(FX + sway + Math.cos(a) * r, headY + Math.sin(a) * r, rnd(2.4, 4.4), 0, 7); ctx.fill(); }
  });
  // grass tufts in other cracks — sparse, deliberate
  ctx.strokeStyle = rgba(PAL.leaf, .9); ctx.lineWidth = 4;
  for (const [gx, gy] of [[190, 1420], [880, 1380], [300, 1620], [800, 1600]]) {
    for (let b = -2; b <= 2; b++) {
      ctx.beginPath(); ctx.moveTo(gx - cx, gy + cy);
      ctx.quadraticCurveTo(gx + b * 12 - cx, gy - 44 + cy, gx + b * 22 - cx, gy - 72 - Math.abs(b) * -8 + cy); ctx.stroke();
    }
  }
  // puddle with a violet reflection
  ctx.fillStyle = rgba(PAL.puddle, .75);
  ctx.beginPath(); ctx.ellipse(540 - cx, 1690 + cy, 300, 44, 0, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(142,91,181,0.4)';
  ctx.beginPath(); ctx.ellipse(540 - cx + Math.sin(t * 1.6) * 8, 1690 + cy, 120, 20, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 3;
  for (const [rx, rw] of [[380, 90], [620, 130], [500, 60]]) {
    ctx.beginPath(); ctx.ellipse(rx - cx, 1682 + cy, rw * (0.8 + .2 * Math.sin(t * 2 + rx)), 9, 0, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  }
  // falling petals + a bee circling the bloom
  for (const p of PETALS_FALL) {
    const y = 420 + ((p.y0 + t * p.sp) % 1180) + cy;
    const x = p.x + Math.sin(t * .9 + p.ph) * 42 - cx;
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * .8 + p.ph);
    ctx.globalAlpha = .75; ctx.fillStyle = rgba(PAL.petalHi, .9);
    ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * .55, 0, 0, 7); ctx.fill(); ctx.restore();
  }
  ctx.globalAlpha = 1;
  const bx = FX + sway + Math.cos(t * 1.7) * 300, by = headY - 60 + Math.sin(t * 3.4) * 56;
  ctx.save(); ctx.translate(bx, by); ctx.rotate(Math.sin(t * 1.7) * .4);
  ctx.fillStyle = rgba(PAL.bee, .97); ctx.beginPath(); ctx.ellipse(0, 0, 26, 18, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.beeDark, .95);
  ctx.fillRect(-14, -17, 9, 34); ctx.fillRect(4, -18, 9, 36);
  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ctx.beginPath(); ctx.ellipse(-4, -26, 20, 9, -.6 + Math.sin(t * 40) * .3, 0, 7); ctx.fill();
  ctx.restore();
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawConcrete(t, cx, cy);
  drawFlower(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 470 - cx, 820 + cy, 92, 700, 'they said impossible', { size: 32 });
  note(t, 20.0, 26.0, 560 - cx, 1420 + cy, 720, 1300, 'roots find the crack', { size: 32 });
  note(t, 32.0, 38.0, 500 - cx, 1470 + cy, 110, 1520, 'deep roots, hard seasons', { size: 32 });
  note(t, 38.0, 45.0, 660 - cx, 860 + cy, 760, 720, 'open anyway', { size: 32 });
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
