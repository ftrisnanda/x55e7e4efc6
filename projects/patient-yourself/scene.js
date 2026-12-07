// Be Patient With Yourself — film 36 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE hourglass with a flower growing inside it, tracked the whole film.
// Sand falls grain by grain while a small green stem rises inside the
// glass and a coral flower slowly opens as the sand runs out. Patience
// you can watch: the flower is the proof that waiting is not doing nothing.
// Palette: soft morning room — warm cream walls, pale morning light,
// light wood floor; the ONLY strong colour is the coral flower.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: cream wall + window + floor
// + hourglass + clock + table.
// LESSON from film 8: mid-layer parallax (0.55) shifts objects toward centre
// — objects beside the focus live on the MAIN layer (or much wider world-x).
// Camera nearly fixed. LIGHT film: notes, mono label, end card and subtitles
// are DARK ink over a light halo (film 20/23/30's approach) — the wall is
// cream and the floor is light wood.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 5.076, 'Look at this hourglass. The sand is falling — and the flower inside is still growing.'],
  ['v02', 6.5, 5.004, 'You would never rush a flower to bloom. You water it, you wait, and you trust the quiet.'],
  ['v03', 13.5, 5.269, 'Growth happens underground, where you cannot see it. The roots are working in the dark.'],
  ['v04', 20.5, 5.45, 'Be as patient with yourself as you are with a seed. You are not behind — you are becoming.'],
  ['v05', 27.5, 5.768, 'The sand falls one grain at a time, and so do the days. Small, slow, and still enough.'],
  ['v06', 35.0, 4.51, 'You do not have to bloom today. Today you only have to keep growing, quietly.'],
  ['v07', 41.0, 5.238, 'One morning you will wake up and find the flower open — and you will see it was worth the wait.'],
  ['v08', 50.0, 1.364, 'Be patient with yourself.'],
];
window.VO = VO;
// Sand falls 0–45 s; stem grows 2–45 s; bud forms ~26 s; petals open 30–42 s;
// full bloom ~45 s; end card ~49.5 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 6.5, type: 'pencil' },
  { t: 13.5, type: 'pencil' },
  { t: 27.5, type: 'pencil' },
  { t: 40.5, type: 'pencil' },
  { t: 24.0, type: 'pour' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: soft morning room ----------
const PAL = {
  wallTop: '#f7ead3', wallLow: '#f0e0c2',
  floorTop: '#c9a876', floorLow: '#b08a5c', plank: '#9a7648',
  skyTop: '#dcebf2', skyLow: '#f2e8d0',
  sunGlow: '#f2c98a', sunCore: '#f7d9a0',
  frameWood: '#6b4f30', frameWoodHi: '#8a6a44',
  glass: '#dcebf2', glassEdge: '#7a9ab0',
  sand: '#d9b878', sandDark: '#c4a05e',
  stem: '#6a8a5a', stemDark: '#55703f', leaf: '#7ba05b',
  flower: '#e2604a', flowerCore: '#f28a6a', flowerDark: '#c74a34',
  can: '#5a8a7a', canDark: '#466b5e',
  clockFace: '#f7ead3', clockRim: '#6b4f30',
  tableWood: '#8a6a44', tableDark: '#6b4f30',
  page: '#fbf6e8', pageLine: '#c9b896',
  ink: '#2b2520',            // DARK ink for notes/title/mono/subs over light ground
  note: '#2b2520',
  mono: '#3d3129',
  subInk: '#2b2520',
  halo: '#f7ead3',
};

// ---------- camera: nearly fixed, tiny drift only ----------
const LAY = {
  far: { par: .25, gy: 400, alpha: .95 },
  mid: { par: .55, gy: 900, alpha: .97 },
  main: { par: 1, gy: 1500, alpha: 1 },
  fg: { par: 1.4, gy: 1920, alpha: 1 },
};
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const lx = (l, wx, cx) => 540 + (wx - 540) * LAY[l].par - cx * LAY[l].par;

// ---------- world: the hourglass room, built once ----------
const MOTES = [];
const CLOUDS = [{ x: 700, y: 180, rx: 70, ry: 16, sp: 3 }, { x: 920, y: 300, rx: 55, ry: 13, sp: 2 }];
function build() {
  withSeed(36, () => {
    for (let i = 0; i < 8; i++) MOTES.push({ x: rnd(620, 1000), y: rnd(600, 1100), r: rnd(1.5, 3.5), ph: rnd(0, 6.28), sp: rnd(6, 14) });
  });
  window.PL_COUNTS = { far: 11, mid: 0, main: 30, fg: 1, motes: 8, notes: 4, mono: 1, totalObjects: 55 };
}

// Hourglass geometry (centred x 540):
// top cap y 640–700 (w 360); upper bulb y 700–1080 (widest half-width 150 at y 890);
// neck y 1080–1120 (half-width 20); lower bulb y 1120–1520 (widest half-width 150 at y 1330);
// base y 1520–1580 (w 360).
const CX = 540;
function upperBulbPath() {
  ctx.beginPath();
  ctx.moveTo(CX - 60, 700);
  ctx.bezierCurveTo(CX - 130, 760, CX - 150, 830, CX - 150, 890);
  ctx.bezierCurveTo(CX - 150, 960, CX - 90, 1040, CX - 20, 1080);
  ctx.lineTo(CX + 20, 1080);
  ctx.bezierCurveTo(CX + 90, 1040, CX + 150, 960, CX + 150, 890);
  ctx.bezierCurveTo(CX + 150, 830, CX + 130, 760, CX + 60, 700);
  ctx.closePath();
}
function lowerBulbPath() {
  ctx.beginPath();
  ctx.moveTo(CX - 20, 1120);
  ctx.bezierCurveTo(CX - 90, 1160, CX - 150, 1240, CX - 150, 1330);
  ctx.bezierCurveTo(CX - 150, 1420, CX - 130, 1470, CX - 60, 1520);
  ctx.lineTo(CX + 60, 1520);
  ctx.bezierCurveTo(CX + 130, 1470, CX + 150, 1420, CX + 150, 1330);
  ctx.bezierCurveTo(CX + 150, 1240, CX + 90, 1160, CX + 20, 1120);
  ctx.closePath();
}
// sand falls 0–45 s; stem grows 2–45 s; bud ~26 s; petals open 30–42 s
const sandF = t => seg(t, 0, 45);
const stemF = t => seg(t, 2, 45);
const budF = t => seg(t, 26, 30);
const openF = t => seg(t, 30, 42);

// ---------- cream wall + window + morning sky + clock light patch ----------
function drawWall(t, cx, cy) {
  const sg = ctx.createLinearGradient(0, 0, 0, 1180);
  sg.addColorStop(0, rgba(PAL.wallTop, .97));
  sg.addColorStop(1, rgba(PAL.wallLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, 1180);
  // soft morning light patch on the wall, left of the window
  const gl = ctx.createRadialGradient(430 - cx * .25, 300 + cy * .25, 10, 430 - cx * .25, 300 + cy * .25, 260);
  gl.addColorStop(0, 'rgba(242,201,138,0.20)');
  gl.addColorStop(1, 'rgba(242,201,138,0)');
  ctx.fillStyle = gl; ctx.fillRect(170 - cx * .25, 40 + cy * .25, 520, 520);
  // ---- window, top-right: frame, sky, sun glow, drifting clouds ----
  const WX0 = 640 - cx * .25, WY0 = 110 + cy * .25, WX1 = 1010 - cx * .25, WY1 = 540 + cy * .25;
  const sky = ctx.createLinearGradient(0, WY0, 0, WY1);
  sky.addColorStop(0, rgba(PAL.skyTop, .97));
  sky.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = sky; ctx.fillRect(WX0, WY0, WX1 - WX0, WY1 - WY0);
  // sun glow + disc in the top-right pane
  const SX = 930 - cx * .25, SY = 190 + cy * .25;
  const sgl = ctx.createRadialGradient(SX, SY, 8, SX, SY, 130);
  sgl.addColorStop(0, 'rgba(242,201,138,0.55)');
  sgl.addColorStop(1, 'rgba(242,201,138,0)');
  ctx.fillStyle = sgl; ctx.fillRect(SX - 140, SY - 140, 280, 280);
  ctx.fillStyle = rgba(PAL.sunCore, .95);
  ctx.beginPath(); ctx.arc(SX, SY, 34, 0, 7); ctx.fill();
  // two slow clouds
  ctx.fillStyle = 'rgba(247,242,230,0.9)';
  for (const c of CLOUDS) {
    const ccx = c.x + Math.sin(t * 0.02 * c.sp) * 30 - cx * .25;
    ctx.beginPath(); ctx.ellipse(ccx, c.y + cy * .25, c.rx, c.ry, 0, 0, 7); ctx.fill();
  }
  // frame + mullions + sill
  ctx.strokeStyle = rgba(PAL.frameWood, .97); ctx.lineWidth = 14;
  ctx.strokeRect(WX0, WY0, WX1 - WX0, WY1 - WY0);
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo((WX0 + WX1) / 2, WY0); ctx.lineTo((WX0 + WX1) / 2, WY1); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(WX0, (WY0 + WY1) / 2); ctx.lineTo(WX1, (WY0 + WY1) / 2); ctx.stroke();
  ctx.fillStyle = rgba(PAL.frameWoodHi, .97);
  ctx.fillRect(WX0 - 20, WY1, WX1 - WX0 + 40, 32);
  // small teal watering can on the sill
  const canX = 860 - cx * .25, canY = 470 + cy * .25;
  const p = ss(seg(t, 0.5, 3.0)); if (p > 0) {
    ctx.save(); ctx.globalAlpha = p;
    ctx.fillStyle = rgba(PAL.can, .95);
    ctx.beginPath(); ctx.roundRect(canX - 35, canY, 70, 62, 10); ctx.fill();
    // long spout angled down-left, with a small rose head at the tip
    ctx.fillStyle = rgba(PAL.canDark, .9);
    ctx.beginPath(); ctx.moveTo(canX - 32, canY + 22); ctx.lineTo(canX - 78, canY + 44); ctx.lineTo(canX - 74, canY + 56); ctx.lineTo(canX - 32, canY + 36); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.ellipse(canX - 80, canY + 52, 10, 7, -0.5, 0, 7); ctx.fill();
    ctx.strokeStyle = rgba(PAL.canDark, .9); ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(canX + 35, canY + 30, 16, -1.2, 1.2); ctx.stroke();
    ctx.fillStyle = rgba(PAL.canDark, .9);
    ctx.beginPath(); ctx.ellipse(canX, canY + 62, 30, 6, 0, 0, 7); ctx.fill();
    ctx.restore();
  }
}
// ---------- light wood floor + plank lines ----------
function drawFloor(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const sg = ctx.createLinearGradient(0, 1180, 0, H);
  sg.addColorStop(0, rgba(PAL.floorTop, .97));
  sg.addColorStop(1, rgba(PAL.floorLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 1180 + cy, W, H - 1180);
  ctx.strokeStyle = rgba(PAL.plank, .5); ctx.lineWidth = 3;
  for (const py of [1330, 1520, 1710, 1880]) {
    ctx.beginPath(); ctx.moveTo(0, py + cy); ctx.lineTo(W, py + cy); ctx.stroke();
  }
  ctx.restore();
}
// ---------- wall clock, top-left, minute hand creeping, second hand ticking ----------
function drawClock(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  const X = 160 - cx, Y = 170 + cy, R = 65;
  ctx.save(); ctx.globalAlpha = p;
  ctx.fillStyle = rgba(PAL.clockRim, .97);
  ctx.beginPath(); ctx.arc(X, Y, R + 8, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.clockFace, .97);
  ctx.beginPath(); ctx.arc(X, Y, R, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.ink, .8); ctx.lineWidth = 2;
  for (let k = 0; k < 12; k++) {
    const a = k * Math.PI / 6;
    ctx.beginPath();
    ctx.moveTo(X + Math.sin(a) * (R - 10), Y - Math.cos(a) * (R - 10));
    ctx.lineTo(X + Math.sin(a) * (R - 4), Y - Math.cos(a) * (R - 4));
    ctx.stroke();
  }
  // hour hand ~10 o'clock (fixed), minute hand creeps 10:08 -> 10:10 over 60 s
  const ha = -Math.PI / 3, ma = (8 + 2 * seg(t, 0, 60)) * Math.PI / 30;
  ctx.strokeStyle = rgba(PAL.ink, .95); ctx.lineCap = 'round';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + Math.sin(ha) * 34, Y - Math.cos(ha) * 34); ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + Math.sin(ma) * 48, Y - Math.cos(ma) * 48); ctx.stroke();
  // thin second hand, one tick per second
  const sa = Math.floor(t) * Math.PI / 30;
  ctx.strokeStyle = rgba(PAL.flower, .9); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + Math.sin(sa) * 52, Y - Math.cos(sa) * 52); ctx.stroke();
  ctx.fillStyle = rgba(PAL.ink, .95);
  ctx.beginPath(); ctx.arc(X, Y, 4, 0, 7); ctx.fill();
  ctx.restore();
}
// ---------- the hourglass: wood caps, glass bulbs, falling sand, growing flower ----------
function drawHourglass(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  const X = CX - cx, Y = cy;
  ctx.save(); ctx.globalAlpha = p;
  // glass bulbs (translucent, drawn first so sand/flower sit inside)
  ctx.save();
  upperBulbPath(); ctx.translate(-cx, cy); ctx.fillStyle = 'rgba(220,235,242,0.30)'; ctx.fill();
  ctx.restore();
  ctx.save();
  lowerBulbPath(); ctx.translate(-cx, cy); ctx.fillStyle = 'rgba(220,235,242,0.30)'; ctx.fill();
  ctx.restore();
  // sand in the top bulb: level falls 0–45 s (clipped to the bulb)
  const sf = sandF(t);
  ctx.save();
  upperBulbPath(); ctx.translate(-cx, cy); ctx.clip();
  const topH = lerp(360, 40, sf);
  ctx.fillStyle = rgba(PAL.sand, .95);
  ctx.fillRect(X - 160, 1080 - topH, 320, topH);
  ctx.fillStyle = rgba(PAL.sandDark, .9);
  ctx.beginPath(); ctx.ellipse(X, 1080 - topH, 150, 18, 0, 0, 7); ctx.fill();
  ctx.restore();
  // sand pile in the lower bulb: grows 0–45 s (clipped to the bulb)
  ctx.save();
  lowerBulbPath(); ctx.translate(-cx, cy); ctx.clip();
  const pileH = lerp(18, 120, sf);
  const pileW = lerp(110, 260, sf);
  ctx.fillStyle = rgba(PAL.sand, .95);
  ctx.beginPath(); ctx.ellipse(X, 1520, pileW / 2, pileH, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = rgba(PAL.sandDark, .85);
  ctx.beginPath(); ctx.ellipse(X, 1520 - pileH * 0.4, pileW / 2 * 0.7, pileH * 0.35, 0, Math.PI, 0); ctx.fill();
  ctx.restore();
  // sand stream through the neck, 0–45 s, with falling grains
  if (sf < 1) {
    const sa = 0.9 * (1 - sf);
    ctx.save(); ctx.globalAlpha = sa;
    ctx.fillStyle = rgba(PAL.sandDark, .95);
    ctx.fillRect(X - 4, 1080 + Y, 8, 42);
    for (let k = 0; k < 5; k++) {
      const gy = 1080 + ((t * 260 + k * 26) % 420);
      ctx.beginPath(); ctx.arc(X + Math.sin(k * 2.4) * 8, gy + Y, 3, 0, 7); ctx.fill();
    }
    ctx.restore();
  }
  // the flower: stem rises from the pile, leaves appear, bud opens into bloom
  const stF = stemF(t);
  const stemTopY = 1470 - 240 * stF;
  const stemPts = qcurve(X, 1470 + Y, X + 14, stemTopY + Y, -18, 10);
  ctx.strokeStyle = rgba(PAL.stem, .95); ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); stemPts.forEach(([px, py], j) => j ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.stroke();
  // two leaves, appearing at 15 s and 22 s
  if (t > 15) {
    const lp1 = ss(seg(t, 15, 18));
    drawS(ctx, mk(qcurve(X - 2, 1415 + Y, X - 58, 1385 + Y, -10, 5), 22, PAL.leaf, { prof: 'leaf', nb: 0, a: .95 }), lp1);
  }
  if (t > 22) {
    const lp2 = ss(seg(t, 22, 25));
    drawS(ctx, mk(qcurve(X + 8, 1365 + Y, X + 62, 1335 + Y, 10, 5), 22, PAL.leaf, { prof: 'leaf', nb: 0, a: .95 }), lp2);
  }
  // bud then bloom at the stem top
  const HX = X + 14, HY = stemTopY + Y;
  const bf = budF(t), of = openF(t);
  if (bf > 0 && of <= 0) {
    ctx.save(); ctx.globalAlpha = bf;
    ctx.fillStyle = rgba(PAL.flower, .95);
    ctx.beginPath(); ctx.ellipse(HX, HY - 12, 14, 20, 0, 0, 7); ctx.fill();
    ctx.fillStyle = rgba(PAL.flowerDark, .9);
    ctx.beginPath(); ctx.ellipse(HX, HY - 12, 7, 16, 0, 0, 7); ctx.fill();
    ctx.restore();
  }
  if (of > 0) {
    // 5 coral petals unfurling around the centre, plus a lighter core
    ctx.save(); ctx.globalAlpha = of;
    const plen = 14 + 46 * of;
    for (let k = 0; k < 5; k++) {
      const a = -Math.PI / 2 + k * (Math.PI * 2 / 5);
      const ex = HX + Math.cos(a) * plen, ey = HY - 14 + Math.sin(a) * plen;
      drawS(ctx, mk(qcurve(HX, HY - 14, ex, ey, 12, 5), 26, PAL.flower, { prof: 'leaf', nb: 0, a: .95 }));
    }
    ctx.fillStyle = rgba(PAL.flowerCore, .95);
    ctx.beginPath(); ctx.arc(HX, HY - 14, 11, 0, 7); ctx.fill();
    ctx.fillStyle = rgba(PAL.flowerDark, .9);
    ctx.beginPath(); ctx.arc(HX, HY - 14, 5, 0, 7); ctx.fill();
    ctx.restore();
  }
  // glass outlines + wood caps + base (drawn last so the frame reads over the sand)
  ctx.save();
  upperBulbPath(); ctx.translate(-cx, cy);
  ctx.strokeStyle = rgba(PAL.glassEdge, .55); ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
  ctx.save();
  lowerBulbPath(); ctx.translate(-cx, cy);
  ctx.strokeStyle = rgba(PAL.glassEdge, .55); ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
  ctx.fillStyle = rgba(PAL.frameWoodHi, .97);
  ctx.fillRect(X - 180, 640 + Y, 360, 60);
  ctx.fillRect(X - 180, 1520 + Y, 360, 60);
  ctx.fillStyle = rgba(PAL.frameWood, .9);
  ctx.fillRect(X - 180, 690 + Y, 360, 10);
  ctx.fillRect(X - 180, 1520 + Y, 360, 10);
  ctx.strokeStyle = rgba(PAL.frameWood, .8); ctx.lineWidth = 2;
  ctx.strokeRect(X - 180, 640 + Y, 360, 60);
  ctx.strokeRect(X - 180, 1520 + Y, 360, 60);
  ctx.restore();
}
// ---------- side table bottom-left + open notebook with a pressed flower ----------
function drawTable(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  ctx.fillStyle = rgba(PAL.tableWood, .97);
  ctx.fillRect(70 - cx, 1620 + cy, 280, 30);
  ctx.fillStyle = rgba(PAL.tableDark, .9);
  ctx.fillRect(88 - cx, 1650 + cy, 12, 170);
  ctx.fillRect(320 - cx, 1650 + cy, 12, 170);
  // open notebook: two cream pages, pressed coral flower on the right page
  ctx.fillStyle = rgba(PAL.page, .97);
  ctx.beginPath(); ctx.roundRect(110 - cx, 1560 + cy, 110, 60, 4); ctx.fill();
  ctx.beginPath(); ctx.roundRect(220 - cx, 1560 + cy, 110, 60, 4); ctx.fill();
  ctx.strokeStyle = rgba(PAL.pageLine, .8); ctx.lineWidth = 2;
  for (const yy of [1578, 1594, 1610]) {
    ctx.beginPath(); ctx.moveTo(120 - cx, yy + cy); ctx.lineTo(210 - cx, yy + cy); ctx.stroke();
  }
  ctx.fillStyle = rgba(PAL.flower, .9);
  for (let k = 0; k < 5; k++) {
    const a = k * (Math.PI * 2 / 5);
    ctx.beginPath(); ctx.ellipse(275 - cx + Math.cos(a) * 9, 1590 + cy + Math.sin(a) * 9, 7, 4, a, 0, 7); ctx.fill();
  }
  ctx.fillStyle = rgba(PAL.flowerCore, .95);
  ctx.beginPath(); ctx.arc(275 - cx, 1590 + cy, 4, 0, 7); ctx.fill();
  ctx.restore();
}
// ---------- dust motes drifting in the window light (foreground) ----------
function drawFg(t, cx, cy) {
  ctx.save();
  for (const m of MOTES) {
    const mx = m.x + Math.sin(t * 0.2 + m.ph) * 14 - cx * 1.4;
    const my = m.y + Math.sin(t * 0.15 + m.ph * 2) * 10 + cy * 1.4;
    const a = 0.25 + 0.25 * Math.sin(t * 1.1 + m.ph);
    ctx.globalAlpha = Math.max(0, a);
    ctx.fillStyle = '#f2c98a';
    ctx.beginPath(); ctx.arc(mx, my, m.r, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- mono label: GROWTH IS QUIET, 33–39 s ----------
// Clear cream band at y 600, between the window sill (572) and the hourglass top (640).
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 33.0, 34.0)) * (1 - ss(seg(t, 38.0, 39.0))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba(PAL.halo, .9); ctx.shadowBlur = 8;
  ctx.fillText('GROWTH IS QUIET', 540 - cx, 600 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in DARK ink (light room), max 4 ----------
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
  // notes live on the right, beside the hourglass, one at a time, never
  // overlapping; leaders are kept SHORT (film 33 lesson) — each text sits
  // near its anchor on the hourglass's right edge
  note(t, 6.5, 13.0, 660 - cx, 800 + cy, 730, 780, 'you would never rush a flower', { align: 'left', bend: 40, size: 28 });
  note(t, 13.5, 20.0, 640 - cx, 1430 + cy, 730, 1420, 'growth happens underground', { align: 'left', bend: 40, size: 28 });
  note(t, 27.5, 34.0, 590 - cx, 1100 + cy, 720, 1080, 'one grain at a time', { align: 'left', bend: 40, size: 28 });
  note(t, 40.5, 47.0, 610 - cx, 1270 + cy, 730, 1330, 'the flower is coming', { align: 'left', bend: 40, size: 28 });
}

// ---------- per-word subtitles: DARK ink on a light halo ----------
// The subtitle zone sits over the light wood floor (light film — film 20/23/30).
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
  // light halo behind the whole subtitle block
  const bandH = lines.length * lh + 36;
  ctx.fillStyle = 'rgba(247,234,211,0.72)';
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
  drawWall(t, cx, cy);
  drawFloor(t, cx, cy);
  drawClock(t, cx, cy);
  drawHourglass(t, cx, cy);
  drawTable(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
