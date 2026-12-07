// Turn Your Pain Into Power — film 27 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE broken sword on an anvil, tracked the whole film. Two cold pieces at
// the start — heated in the forge until they glow, hammered back together,
// quenched in water, whole and sharp again. What broke you is what makes
// you unbreakable.
// Palette: dark forge — deep charcoal wall, dark stone floor, glowing
// orange-red forge fire; the ONLY strong light is the forge fire and the
// glowing hot steel. No gold wash, no garden.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: dark wall + forge + anvil +
// sword + quench barrel + workbench + tongs + hammer.
// LESSON from film 8: mid-layer parallax (0.55) shifts objects toward centre
// — objects beside the focus live on the MAIN layer (or much wider world-x).
// Camera nearly fixed. DARK FILM: the wall is deep charcoal and the floor
// is dark stone, so subtitles, hand notes and end-card text are PALE ink
// over a dark halo (film 18's approach) — the inverse of film 26's light film.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 3.924, 'Look at this sword. It broke — and breaking was not the end of it.'],
  ['v02', 7.5, 7.552, 'Pain is the fire that forges the blade. The forge is hot, the hammer is heavy — and the steel comes out stronger.'],
  ['v03', 15.8, 5.845, 'You think the break ruined you. But a sword is not ruined when it breaks. It is ready to be remade.'],
  ['v04', 23.0, 4.007, 'Into the fire it goes. The heat hurts — and the heat is the point.'],
  ['v05', 28.5, 6.16, 'Strike by strike, the hammer folds the pain into the steel. Every blow makes it harder to break.'],
  ['v06', 36.5, 4.843, 'Then the quench — cold water, a hiss of steam — and the blade holds its edge.'],
  ['v07', 43.0, 4.703, 'Your scars are the tempering. What broke you is what will make you unbreakable.'],
  ['v08', 49.0, 1.352, 'Turn your pain into power.'],
];
window.VO = VO;
// Anvil reveal ~1 s. Steel glows 12–22 s. Forge flares ~18 s. Hammer strikes
// ~25/28/31/34 s, pieces join ~24 s. Blade whole ~32 s. Quench ~38.5 s, steam
// 39–45 s. Whole blade back on the anvil ~46 s. End card ~49 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 7.5, type: 'pencil' },
  { t: 18.0, type: 'whoosh' },
  { t: 23.0, type: 'pencil' },
  { t: 25.0, type: 'clang' },
  { t: 28.0, type: 'clang' },
  { t: 28.5, type: 'pencil' },
  { t: 31.0, type: 'clang' },
  { t: 34.0, type: 'clang' },
  { t: 38.5, type: 'quench' },
  { t: 40.0, type: 'pencil' },
  { t: 46.0, type: 'ring' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: charcoal wall, orange forge fire, glowing steel ----------
const PAL = {
  wallTop: '#1c1e24', wallLow: '#121317',
  floorTop: '#26242a', floorLow: '#17161a', floorDark: '#0f0e12',
  anvil: '#3a3d44', anvilDark: '#232529', anvilLite: '#565a63',
  stump: '#4a3220', stumpDark: '#33220f',
  steelCold: '#8a919c', steelBright: '#c8ccd4', steelGlow: '#ffb347', steelHot: '#e8641e',
  forgeBrick: '#5a3a28', forgeBrickDark: '#3a2418', forgeInner: '#1a0e08',
  fire: '#e8641e', fireHot: '#ffb347', fireCore: '#ffd27a', ember: '#c33a1e',
  barrel: '#6b4a2e', barrelDark: '#4a3018', water: '#2e4a5a',
  bench: '#4a3220', tongs: '#7a7d84',
  ink: '#f2e9d8',            // PALE ink for subtitles/title on dark ground
  note: '#e8dcc8',           // pale warm for hand notes
  mono: '#c9b896',           // pale warm mono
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

// ---------- world: the forge, built once ----------
// Wall charcoal to y 1500, dark stone floor below. Forge right x 660–1040,
// y 480–920. Anvil centre (540, 1180) on a wooden stump y 1250–1420.
// Quench barrel left x 90–300, y 1280–1520. Workbench bottom-right
// x 780–1060, y 1420–1580.
const MOTES = [];
const EMBERS = [];
function build() {
  withSeed(27, () => {
    for (let i = 0; i < 10; i++) MOTES.push({ x: rnd(680, 1020), y: rnd(500, 1150), r: rnd(1.5, 3.5), ph: rnd(0, 6.28), sp: rnd(8, 18) });
    for (let i = 0; i < 6; i++) EMBERS.push({ x: rnd(700, 1000), y: rnd(800, 900), r: rnd(3, 7), ph: rnd(0, 6.28) });
  });
  window.PL_COUNTS = { far: 13, mid: 0, main: 16, fg: 1, motes: 10, notes: 4, mono: 1, totalObjects: 45 };
}

// ---------- forge fire flicker + flare ----------
const flareF = t => 1 + 0.35 * ss(seg(t, 16, 19)) * (1 - ss(seg(t, 19, 24)));
const fireF = t => 0.62 + 0.18 * Math.sin(t * 3.1) + 0.12 * Math.sin(t * 7.3 + 1.7);
// ---------- steel heat: glows 12–22 s, cools 46–52 s ----------
const heatF = t => ss(seg(t, 12, 22)) * (1 - ss(seg(t, 46, 52)));
// ---------- sword: two pieces join ~24 s, quench trip 39–46.5 s ----------
const joinF = t => ss(seg(t, 23, 25.5));
const quenchF = t => ss(seg(t, 37.5, 39.5)) * (1 - ss(seg(t, 44, 46)));
// ---------- hammer: strikes at 25/28/31/34 s ----------
const STRIKES = [25, 28, 31, 34];
const hammerLift = t => {
  if (t < 24 || t > 36.5) return null;
  let lift = 1;
  for (const s of STRIKES) {
    if (t >= s - 0.5 && t < s) lift = Math.min(lift, 1 - ss(seg(t, s - 0.5, s)));
    if (t >= s && t < s + 0.4) lift = 0;
  }
  return lift;
};
const sparkF = t => {
  for (const s of STRIKES) if (t >= s && t < s + 0.5) return 1 - (t - s) / 0.5;
  return 0;
};

// ---------- wall, floor, forge ----------
function drawSkyGround(t, cx, cy) {
  // charcoal wall
  const wg = ctx.createLinearGradient(0, 0, 0, 1500);
  wg.addColorStop(0, rgba(PAL.wallTop, .97));
  wg.addColorStop(1, rgba(PAL.wallLow, .97));
  ctx.fillStyle = wg; ctx.fillRect(0, 0, W, 1500);
  // warm wash bleeding from the forge across the wall
  const vg = ctx.createRadialGradient(850 - cx * .25, 700 + cy * .25, 40, 850 - cx * .25, 700 + cy * .25, 620);
  vg.addColorStop(0, `rgba(232,100,30,${(0.16 * fireF(t) * flareF(t)).toFixed(3)})`);
  vg.addColorStop(1, 'rgba(232,100,30,0)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, 1500);
  // hanging chain on the left wall
  ctx.strokeStyle = 'rgba(90,94,102,0.8)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const y0 = 300 + i * 34 + cy * .25;
    ctx.beginPath(); ctx.ellipse(120 - cx * .25, y0, 9, 15, 0, 0, 7); ctx.stroke();
  }
  // the floor: dark stone band from y 1500
  const gg = ctx.createLinearGradient(0, 1500, 0, H);
  gg.addColorStop(0, rgba(PAL.floorTop, .97));
  gg.addColorStop(1, rgba(PAL.floorLow, .97));
  ctx.fillStyle = gg; ctx.fillRect(0, 1500, W, H - 1500);
  // stone seams: a few soft horizontal strokes
  ctx.strokeStyle = 'rgba(15,14,18,0.5)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  const seamYs = [1580, 1720, 1860];
  for (const gy of seamYs) {
    ctx.beginPath(); ctx.moveTo(40, gy + cy); ctx.quadraticCurveTo(540, gy + 12 + cy, 1040, gy + cy); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(15,14,18,0.4)';
  ctx.fillRect(0, 1496, W, 6);
}

// ---------- the forge: brick arch + fire + flames + embers ----------
function drawForge(t, cx, cy) {
  const p = ss(seg(t, 0.8, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const FX0 = 660 - cx, FX1 = 1040 - cx, FY0 = 480 + cy, FY1 = 920 + cy;
  // brick body
  const bg = ctx.createLinearGradient(0, FY0, 0, FY1);
  bg.addColorStop(0, rgba(PAL.forgeBrick, .97));
  bg.addColorStop(1, rgba(PAL.forgeBrickDark, .97));
  ctx.fillStyle = bg; ctx.fillRect(FX0, FY0, FX1 - FX0, FY1 - FY0);
  // brick courses
  ctx.strokeStyle = 'rgba(26,14,8,0.55)'; ctx.lineWidth = 3;
  for (const by of [560, 640, 720, 800, 880]) {
    ctx.beginPath(); ctx.moveTo(FX0, by + cy); ctx.lineTo(FX1, by + cy); ctx.stroke();
  }
  // arched opening, dark inside
  ctx.fillStyle = rgba(PAL.forgeInner, .97);
  ctx.beginPath();
  ctx.moveTo(FX0 + 40, FY1 - 40);
  ctx.lineTo(FX0 + 40, FY0 + 160);
  ctx.quadraticCurveTo((FX0 + FX1) / 2, FY0 - 60, FX1 - 40, FY0 + 160);
  ctx.lineTo(FX1 - 40, FY1 - 40);
  ctx.closePath(); ctx.fill();
  // fire glow inside the opening
  const GX = (FX0 + FX1) / 2, GY = FY1 - 180;
  const fg2 = ctx.createRadialGradient(GX, GY, 10, GX, GY, 190 * flareF(t));
  fg2.addColorStop(0, `rgba(255,210,122,${(0.9 * fireF(t)).toFixed(3)})`);
  fg2.addColorStop(0.45, `rgba(232,100,30,${(0.75 * fireF(t)).toFixed(3)})`);
  fg2.addColorStop(1, 'rgba(232,100,30,0)');
  ctx.fillStyle = fg2; ctx.fillRect(GX - 200, GY - 200, 400, 400);
  // flame tongues, flickering
  const flames = [
    { x: GX - 70, w: 34, h: 150, ph: 0 },
    { x: GX, w: 44, h: 190, ph: 2.1 },
    { x: GX + 75, w: 30, h: 130, ph: 4.2 },
  ];
  for (const f of flames) {
    const fh = f.h * (0.8 + 0.25 * Math.sin(t * 3.4 + f.ph)) * flareF(t);
    const pts = qcurve(f.x, GY + 40, f.x, GY + 40 - fh, 14, 8);
    ctx.fillStyle = rgba(PAL.fire, .9);
    const s = mk(pts, f.w, PAL.fire, { prof: 'tip', nb: 0, a: .9, rough: .3 });
    drawS(ctx, s, 1);
    const inner = qcurve(f.x, GY + 40, f.x, GY + 40 - fh * 0.55, 8, 6);
    const s2 = mk(inner, f.w * 0.5, PAL.fireCore, { prof: 'tip', nb: 0, a: .95, rough: .3 });
    drawS(ctx, s2, 1);
  }
  // glowing embers at the base of the fire
  for (const e of EMBERS) {
    const a = 0.5 + 0.4 * Math.sin(t * 2.5 + e.ph);
    ctx.globalAlpha = p * a;
    ctx.fillStyle = PAL.ember;
    ctx.beginPath(); ctx.arc(e.x - cx, e.y + cy, e.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = p;
  // arch rim highlight
  ctx.strokeStyle = rgba(PAL.fireHot, .5); ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(FX0 + 40, FY1 - 40);
  ctx.lineTo(FX0 + 40, FY0 + 160);
  ctx.quadraticCurveTo((FX0 + FX1) / 2, FY0 - 60, FX1 - 40, FY0 + 160);
  ctx.lineTo(FX1 - 40, FY1 - 40);
  ctx.stroke();
  ctx.restore();
}

// ---------- the anvil on its stump ----------
function drawAnvil(t, cx, cy) {
  const p = ss(seg(t, 0.8, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  // wooden stump
  ctx.fillStyle = rgba(PAL.stump, .97);
  ctx.fillRect(440 - cx, 1250 + cy, 200, 170);
  ctx.fillStyle = rgba(PAL.stumpDark, .9);
  ctx.fillRect(440 - cx, 1250 + cy, 200, 10);
  ctx.strokeStyle = 'rgba(51,34,15,0.7)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(470 - cx, 1260 + cy); ctx.lineTo(470 - cx, 1410 + cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(610 - cx, 1260 + cy); ctx.lineTo(610 - cx, 1410 + cy); ctx.stroke();
  // anvil: flat top, waist, base
  const AX = 540 - cx, AY = 1180 + cy;
  ctx.fillStyle = rgba(PAL.anvil, .97);
  ctx.beginPath();
  ctx.moveTo(AX - 190, AY - 55); ctx.lineTo(AX + 190, AY - 55);
  ctx.lineTo(AX + 150, AY - 20); ctx.lineTo(AX + 60, AY - 8);
  ctx.lineTo(AX + 55, AY + 55); ctx.lineTo(AX - 55, AY + 55);
  ctx.lineTo(AX - 60, AY - 8); ctx.lineTo(AX - 150, AY - 20);
  ctx.closePath(); ctx.fill();
  // horn, pointing left
  ctx.fillStyle = rgba(PAL.anvilLite, .97);
  ctx.beginPath();
  ctx.moveTo(AX - 190, AY - 55); ctx.lineTo(AX - 265, AY - 30);
  ctx.lineTo(AX - 190, AY - 18); ctx.closePath(); ctx.fill();
  // top face highlight + base shadow
  ctx.fillStyle = rgba(PAL.anvilLite, .85);
  ctx.fillRect(AX - 190, AY - 55, 380, 8);
  ctx.fillStyle = rgba(PAL.anvilDark, .9);
  ctx.fillRect(AX - 55, AY + 55, 110, 8);
  ctx.restore();
}

// ---------- the sword: two pieces, joining, quenching ----------
// Blade lies across the anvil top, slight angle. Piece A: hilt + half blade
// (x 360–535). Piece B: tip half (x 550–720), slides left to join ~24 s.
// Quench: the whole sword travels to the barrel 39–41 s, back 44.5–46.5 s.
function drawSword(t, cx, cy) {
  const p = ss(seg(t, 1.2, 3.2)); if (p <= 0) return;
  const heat = heatF(t);
  const col = mixc(mixc(PAL.steelCold, PAL.steelBright, 0.35), PAL.steelGlow, heat);
  const edgeCol = heat > 0.5 ? PAL.fireCore : PAL.steelBright;
  // quench travel: anvil -> barrel -> anvil
  const q = quenchF(t);
  const qx = -350 * q, qy = 210 * q, qr = -0.35 * q;
  const jx = -15 * joinF(t); // piece B slides left to close the gap
  ctx.save(); ctx.globalAlpha = p;
  ctx.translate(540 - cx + qx, 1150 + cy + qy); ctx.rotate(-0.06 + qr);
  ctx.translate(-540, -1150);
  // --- piece A: hilt (left) + half blade ---
  // grip
  ctx.fillStyle = rgba(PAL.stumpDark, .97);
  roundRect(352, 1142, 52, 20, 8); ctx.fill();
  // guard
  ctx.fillStyle = rgba(PAL.anvilLite, .97);
  ctx.fillRect(404, 1128, 12, 48);
  // half blade A: 416–535, tapered, jagged break at the right end
  ctx.fillStyle = rgba(col, .97);
  ctx.beginPath();
  ctx.moveTo(416, 1140); ctx.lineTo(528, 1138);
  ctx.lineTo(538, 1146); ctx.lineTo(530, 1156); ctx.lineTo(538, 1164);
  ctx.lineTo(416, 1162); ctx.closePath(); ctx.fill();
  // --- piece B: tip half, 550–720 + join offset ---
  ctx.save(); ctx.translate(jx, 0);
  ctx.fillStyle = rgba(col, .97);
  ctx.beginPath();
  ctx.moveTo(552, 1140); ctx.lineTo(700, 1144);
  ctx.lineTo(724, 1151); ctx.lineTo(700, 1158); ctx.lineTo(552, 1162);
  ctx.lineTo(544, 1156); ctx.lineTo(552, 1150); ctx.lineTo(544, 1144);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  // weld glow at the join while it is fresh (24–34 s)
  const weld = ss(seg(t, 23.5, 25)) * (1 - ss(seg(t, 30, 36)));
  if (weld > 0) {
    const wg = ctx.createRadialGradient(540, 1151, 2, 540, 1151, 60);
    wg.addColorStop(0, `rgba(255,210,122,${(0.85 * weld).toFixed(3)})`);
    wg.addColorStop(1, 'rgba(255,210,122,0)');
    ctx.fillStyle = wg; ctx.fillRect(480, 1091, 120, 120);
  }
  // bright edge along the whole blade once it is one piece (32 s on)
  const edge = ss(seg(t, 32, 36));
  if (edge > 0) {
    ctx.strokeStyle = rgba(edgeCol, 0.9 * edge); ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(420, 1162); ctx.lineTo(700, 1158); ctx.stroke();
  }
  ctx.restore();
}

// ---------- the hammer: strikes at 24/27/30/34 s ----------
function drawHammer(t, cx, cy) {
  const lift = hammerLift(t); if (lift === null) return;
  const fade = ss(seg(t, 23, 23.6)) * (1 - ss(seg(t, 35.5, 36.2)));
  if (fade <= 0) return;
  ctx.save(); ctx.globalAlpha = fade;
  // head at the anvil when lift=0, raised ~150 px when lift=1
  const hy = 1150 + cy - 150 * lift - 40;
  const hx = 540 - cx;
  ctx.translate(hx, hy); ctx.rotate(0.12 * lift);
  // handle up
  ctx.fillStyle = rgba(PAL.stump, .97);
  roundRect(-8, -140, 16, 130, 7); ctx.fill();
  // head: a heavy iron block
  ctx.fillStyle = rgba(PAL.anvil, .97);
  roundRect(-52, -14, 104, 34, 6); ctx.fill();
  ctx.fillStyle = rgba(PAL.anvilLite, .9);
  ctx.fillRect(-52, -14, 104, 8);
  ctx.restore();
  // spark burst at the strike point
  const sp = sparkF(t);
  if (sp > 0) {
    ctx.save(); ctx.globalAlpha = sp;
    ctx.strokeStyle = PAL.fireCore; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.4;
      const L = 26 + (i % 3) * 14;
      ctx.beginPath();
      ctx.moveTo(540 - cx + Math.cos(a) * 8, 1140 + cy + Math.sin(a) * 8);
      ctx.lineTo(540 - cx + Math.cos(a) * L, 1140 + cy + Math.sin(a) * L);
      ctx.stroke();
    }
    ctx.fillStyle = `rgba(255,210,122,${(0.8 * sp).toFixed(3)})`;
    ctx.beginPath(); ctx.arc(540 - cx, 1140 + cy, 10 * sp + 4, 0, 7); ctx.fill();
    ctx.restore();
  }
}

// ---------- quench barrel + steam; workbench + tongs ----------
function drawProps(t, cx, cy) {
  const p = ss(seg(t, 1.6, 3.4)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  // quench barrel, left: wooden staves + iron bands + water
  ctx.fillStyle = rgba(PAL.barrel, .97);
  ctx.beginPath();
  ctx.moveTo(100 - cx, 1280 + cy); ctx.lineTo(290 - cx, 1280 + cy);
  ctx.lineTo(280 - cx, 1520 + cy); ctx.lineTo(110 - cx, 1520 + cy);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(74,48,24,0.7)'; ctx.lineWidth = 3;
  for (const sx of [140, 195, 250]) {
    ctx.beginPath(); ctx.moveTo(sx - cx, 1284 + cy); ctx.lineTo(sx - cx, 1516 + cy); ctx.stroke();
  }
  ctx.strokeStyle = rgba(PAL.anvilDark, .95); ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(96 - cx, 1330 + cy); ctx.lineTo(294 - cx, 1330 + cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(104 - cx, 1470 + cy); ctx.lineTo(286 - cx, 1470 + cy); ctx.stroke();
  // water surface
  ctx.fillStyle = rgba(PAL.water, .95);
  ctx.beginPath(); ctx.ellipse(195 - cx, 1286 + cy, 92, 14, 0, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(120,160,180,0.5)';
  ctx.beginPath(); ctx.ellipse(195 - cx, 1286 + cy, 60, 8, 0, 0, 7); ctx.fill();
  // steam bursting after the quench (39–45 s)
  const steam = ss(seg(t, 39, 40.5)) * (1 - ss(seg(t, 44, 47)));
  if (steam > 0) {
    ctx.globalAlpha = p * steam;
    for (let i = 0; i < 3; i++) {
      const sy = 1280 - (t - 39) * 26 - i * 34 + cy;
      const sx = 195 - cx + Math.sin(t * 2 + i * 2.4) * 22;
      const a = Math.max(0, 0.5 - i * 0.12);
      ctx.fillStyle = `rgba(240,238,232,${a.toFixed(3)})`;
      ctx.beginPath(); ctx.ellipse(sx, sy, 34 - i * 6, 16 - i * 3, 0, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = p;
  }
  // workbench, bottom-right, with tongs
  ctx.fillStyle = rgba(PAL.bench, .97);
  ctx.fillRect(780 - cx, 1420 + cy, 280, 16);
  ctx.fillRect(796 - cx, 1436 + cy, 12, 140);
  ctx.fillRect(1032 - cx, 1436 + cy, 12, 140);
  // tongs: two long iron arms crossed on the bench
  ctx.strokeStyle = rgba(PAL.tongs, .95); ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(820 - cx, 1400 + cy); ctx.lineTo(980 - cx, 1412 + cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(820 - cx, 1412 + cy); ctx.lineTo(980 - cx, 1400 + cy); ctx.stroke();
  ctx.restore();
}

// ---------- glowing embers drifting up (foreground) ----------
function drawFg(t, cx, cy) {
  ctx.save();
  for (const m of MOTES) {
    const mx = m.x + Math.sin(t * 0.2 + m.ph) * 14 - cx * 1.4;
    const my = m.y - ((t * m.sp) % 90) + cy * 1.4;
    const a = 0.3 + 0.3 * Math.sin(t * 1.1 + m.ph);
    ctx.globalAlpha = Math.max(0, a);
    ctx.fillStyle = '#ffb347';
    ctx.beginPath(); ctx.arc(mx, my, m.r, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- mono label: HARDER TO BREAK, 31–40.5 s ----------
// Clear dark wall band at y 260, above the forge (starts y 480) and the anvil.
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 31.0, 32.0)) * (1 - ss(seg(t, 39.5, 40.5))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba('#0f0e12', .9); ctx.shadowBlur = 8;
  ctx.fillText('HARDER TO BREAK', 540 - cx, 260 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in PALE ink (dark ground), max 4 ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba('#0f0e12', .9); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || PAL.note, (o.a ?? .95)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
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
  // notes live in the quiet bands, one at a time, never overlapping
  note(t, 7.5, 15.0, 450 - cx, 1150 + cy, 60, 620, 'broken — not ruined', { align: 'left', bend: 20, size: 28 });
  note(t, 23.0, 30.0, 850 - cx, 650 + cy, 60, 850, 'the heat is the point', { align: 'left', bend: 40, size: 28 });
  note(t, 28.5, 35.0, 700 - cx, 1180 + cy, 1020, 1010, 'every blow makes it harder', { align: 'right', bend: 30, size: 28 });
  note(t, 40.0, 46.5, 200 - cx, 1400 + cy, 60, 1080, 'tempered, not broken', { align: 'left', bend: 30 });
}

// ---------- per-word subtitles: PALE ink on a dark halo ----------
// The subtitle zone sits over the dark stone floor, so a translucent
// dark band sits behind the text (dark ground, pale ink — film 18 lesson).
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
  // dark halo behind the whole subtitle block
  const bandH = lines.length * lh + 36;
  ctx.fillStyle = 'rgba(16,14,18,0.72)';
  roundRect(60, y0 - 52, 960, bandH, 18); ctx.fill();
  ctx.shadowColor = rgba('#0f0e12', .9); ctx.shadowBlur = 10;
  lines.forEach((line, li) => {
    const total = line.reduce((a, wd) => a + ctx.measureText(wd[0] + ' ').width, 0);
    let x = 540 - total / 2;
    for (const wd of line) {
      const spoken = t >= wd[2], current = t >= wd[1] && t < wd[2];
      ctx.fillStyle = current ? PAL.ink : spoken ? rgba(PAL.ink, .9) : rgba(PAL.ink, .45);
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
  drawSkyGround(t, cx, cy);
  drawForge(t, cx, cy);
  drawProps(t, cx, cy);
  drawAnvil(t, cx, cy);
  drawSword(t, cx, cy);
  drawHammer(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
