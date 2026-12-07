// The Mountain You Climb Is You — film 32 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE tall mountain with a winding trail, tracked the whole film.
// A small climber walks the switchback trail from the lake at the base to
// the summit, footprints appearing behind them, a red flag planted at the
// top. The still lake mirrors the mountain — and in the water, the climber's
// own face. The mountain IS the self: every step up is a doubt left behind,
// and the summit is the person you become.
// Palette: dawn mountain — cold slate-blue slopes, pale peach sunrise sky;
// the ONLY strong colours are the warm amber sunrise at the summit and one
// small red flag. No gold wash, no garden.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: dawn sky + sun + clouds +
// mountain + snow cap + trail + climber + flag + lake + reflection + face.
// LESSON from film 8: mid-layer parallax (0.55) shifts objects toward centre
// — objects beside the focus live on the MAIN layer (or much wider world-x).
// Camera nearly fixed. MIXED light/dark film: notes, mono label and end
// card sit over the PALE sky (dark ink, film 30's approach); subtitles sit
// over the DARK shore (pale ink over a dark halo, film 18/31's approach).
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 3.774, 'Look at this mountain. It is not made of rock — it is made of you.'],
  ['v02', 5.5, 5.247, 'Every step up is a doubt left behind. Every rest is a promise you keep to yourself.'],
  ['v03', 12.5, 6.112, 'You think the summit is far away. But the climb is the point — it is the person you are becoming.'],
  ['v04', 20.5, 4.395, 'The trail winds. The wind bites. Your legs burn. And still, you climb.'],
  ['v05', 27.0, 4.138, 'Halfway up, stop and look down. See how far you have already come.'],
  ['v06', 33.0, 5.388, 'The lake below holds your reflection — the same face, stronger than it was at the start.'],
  ['v07', 40.5, 6.101, 'So keep going. The summit is not a place. It is the person you become when you refuse to quit.'],
  ['v08', 50.0, 1.527, 'The mountain you climb is you.'],
];
window.VO = VO;
// The climber walks the trail 2–48 s; the red flag is planted at ~48 s.
// End card ~49.5 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 5.5, type: 'pencil' },
  { t: 12.5, type: 'pencil' },
  { t: 20.5, type: 'pencil' },
  { t: 27.0, type: 'pencil' },
  { t: 33.0, type: 'pencil' },
  { t: 40.5, type: 'pencil' },
  { t: 48.0, type: 'flag' },
  { t: 58.5, type: 'page' },
];
// the switchback trail, base -> summit (world coords)
const TRAIL = [[540, 1150], [360, 1020], [700, 900], [400, 780], [660, 670], [540, 600]];
const TRAIL_LEN = [];
(function () {
  let acc = 0;
  for (let i = 0; i < TRAIL.length - 1; i++) {
    acc += Math.hypot(TRAIL[i + 1][0] - TRAIL[i][0], TRAIL[i + 1][1] - TRAIL[i][1]);
    TRAIL_LEN.push(acc);
  }
})();
const TRAIL_TOTAL = TRAIL_LEN[TRAIL_LEN.length - 1];
function trailPos(u) {
  const d = Math.max(0, Math.min(1, u)) * TRAIL_TOTAL;
  let i = 0;
  while (i < TRAIL_LEN.length - 1 && d > TRAIL_LEN[i]) i++;
  const d0 = i === 0 ? 0 : TRAIL_LEN[i - 1], d1 = TRAIL_LEN[i];
  const f = d1 === d0 ? 0 : (d - d0) / (d1 - d0);
  const a = TRAIL[i], b = TRAIL[i + 1];
  return { x: a[0] + (b[0] - a[0]) * f, y: a[1] + (b[1] - a[1]) * f, ang: Math.atan2(b[1] - a[1], b[0] - a[0]) };
}
// footprints appear one by one behind the climber
const PRINTS = [];
for (let k = 0; k < 14; k++) PRINTS.push(0.06 + k * 0.065);

// ---------- palette: dawn mountain — slate slopes, peach sky ----------
const PAL = {
  skyTop: '#f6d9b8', skyLow: '#efe3cc',
  sun: '#f2a63a', sunCore: '#ffd98a',
  cloud: '#f7ead3',
  mtnTop: '#6b7f96', mtnLow: '#3d4e63',
  mtnDark: '#33445a', mtnLite: '#8ba0b5',
  snow: '#f2ede0', snowShade: '#d8d2c2',
  trail: '#c9b896', trailDark: '#a89878',
  lakeTop: '#7a93ad', lakeLow: '#5a7186',
  refl: '#a8bdd0',
  face: '#e8c9a8', faceShade: '#d8b896',
  shoreTop: '#3a4656', shoreLow: '#2c3542',
  rock: '#4a5566', rockDark: '#333e4e',
  flag: '#c33a2a', pack: '#b3342a',
  jacket: '#3a5a7a', pants: '#2e3a48',
  skin: '#e8b89a', skinDark: '#d19a76',
  beanie: '#8a3a2a',
  ink: '#2b2520',            // DARK ink for notes/title/mono on the pale sky
  note: '#2b2520',
  mono: '#3d3129',
  subInk: '#f2e9d8',         // PALE ink for subtitles over the dark shore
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

// ---------- world: the mountain, built once ----------
const MOTES = [];
const CLOUDS = [
  { x: 180, y: 150, s: 1.0, sp: 3.0 },
  { x: 620, y: 210, s: 0.8, sp: 2.2 },
  { x: 120, y: 420, s: 0.7, sp: 2.6 },
];
function build() {
  withSeed(32, () => {
    for (let i = 0; i < 8; i++) MOTES.push({ x: rnd(150, 930), y: rnd(200, 550), r: rnd(1.5, 3.5), ph: rnd(0, 6.28), sp: rnd(6, 14) });
  });
  window.PL_COUNTS = { far: 8, mid: 0, main: 36, fg: 1, motes: 8, notes: 4, mono: 1, totalObjects: 58 };
}

// ---------- sky, sun, clouds, mountain, lake, shore ----------
function drawSky(t, cx, cy) {
  const sg = ctx.createLinearGradient(0, 0, 0, 1180);
  sg.addColorStop(0, rgba(PAL.skyTop, .97));
  sg.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, 1180);
  // the amber sun, slowly rising over the summit, with a soft halo
  const SX = 880 - cx * .25, SY = 320 - 30 * seg(t, 0, 60) + cy * .25;
  const halo = ctx.createRadialGradient(SX, SY, 8, SX, SY, 190);
  halo.addColorStop(0, 'rgba(242,166,58,0.45)');
  halo.addColorStop(1, 'rgba(242,166,58,0)');
  ctx.fillStyle = halo; ctx.fillRect(SX - 200, SY - 200, 400, 400);
  ctx.fillStyle = rgba(PAL.sun, .95);
  ctx.beginPath(); ctx.arc(SX, SY, 45, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.sunCore, .95);
  ctx.beginPath(); ctx.arc(SX, SY, 28, 0, 7); ctx.fill();
  // three soft clouds drifting slowly
  ctx.fillStyle = rgba(PAL.cloud, .9);
  for (const c of CLOUDS) {
    const cxp = ((c.x + t * c.sp - 200) % 1280 + 1280) % 1280 - 100 - cx * .25;
    const cyp = c.y + cy * .25, s = c.s;
    ctx.beginPath();
    ctx.ellipse(cxp, cyp, 70 * s, 20 * s, 0, 0, 7); ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cxp - 40 * s, cyp + 8 * s, 44 * s, 15 * s, 0, 0, 7); ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cxp + 42 * s, cyp + 8 * s, 48 * s, 16 * s, 0, 0, 7); ctx.fill();
  }
  // two tiny birds crossing the dawn sky
  ctx.strokeStyle = 'rgba(43,37,32,0.7)'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
  for (let k = 0; k < 2; k++) {
    const bx = ((220 + k * 260 + t * 12 - 100) % 1280 + 1280) % 1280 - 100 - cx * .25;
    const by = 180 + k * 70 + Math.sin(t * 0.8 + k * 2) * 8 + cy * .25;
    const flap = Math.sin(t * 6 + k * 3) * 4;
    ctx.beginPath();
    ctx.moveTo(bx - 10, by); ctx.quadraticCurveTo(bx - 4, by - 6 - flap, bx, by);
    ctx.quadraticCurveTo(bx + 4, by - 6 - flap, bx + 10, by);
    ctx.stroke();
  }
}
function drawMountain(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  // the mountain: one big slate-blue triangle, summit (540,560), base y 1180
  const mg = ctx.createLinearGradient(0, 560, 0, 1180);
  mg.addColorStop(0, rgba(PAL.mtnTop, .97));
  mg.addColorStop(1, rgba(PAL.mtnLow, .97));
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.moveTo(60 - cx, 1180 + cy);
  ctx.lineTo(540 - cx, 560 + cy);
  ctx.lineTo(1020 - cx, 1180 + cy);
  ctx.closePath(); ctx.fill();
  // rock facets: darker and lighter slabs on the slopes
  ctx.fillStyle = rgba(PAL.mtnDark, .55);
  ctx.beginPath();
  ctx.moveTo(540 - cx, 560 + cy); ctx.lineTo(700 - cx, 900 + cy); ctx.lineTo(620 - cx, 1180 + cy); ctx.lineTo(420 - cx, 1180 + cy);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.mtnLite, .4);
  ctx.beginPath();
  ctx.moveTo(540 - cx, 560 + cy); ctx.lineTo(360 - cx, 980 + cy); ctx.lineTo(300 - cx, 1180 + cy); ctx.lineTo(180 - cx, 1180 + cy);
  ctx.closePath(); ctx.fill();
  // a light ridge line running down from the summit
  ctx.strokeStyle = rgba(PAL.mtnLite, .6); ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(540 - cx, 560 + cy); ctx.lineTo(430 - cx, 820 + cy); ctx.lineTo(380 - cx, 1000 + cy); ctx.stroke();
  // snow cap: jagged white around the summit
  ctx.fillStyle = rgba(PAL.snow, .95);
  ctx.beginPath();
  ctx.moveTo(540 - cx, 560 + cy);
  ctx.lineTo(472 - cx, 690 + cy); ctx.lineTo(505 - cx, 678 + cy); ctx.lineTo(540 - cx, 722 + cy);
  ctx.lineTo(578 - cx, 676 + cy); ctx.lineTo(610 - cx, 692 + cy);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.snowShade, .7);
  ctx.beginPath();
  ctx.moveTo(540 - cx, 640 + cy); ctx.lineTo(578 - cx, 676 + cy); ctx.lineTo(610 - cx, 692 + cy); ctx.lineTo(560 - cx, 700 + cy);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}
function drawTrail(t, cx, cy) {
  const p = ss(seg(t, 1.0, 3.5)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  // the winding switchback trail, light tan, painted as a dashed brush line
  ctx.strokeStyle = rgba(PAL.trail, .95); ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.setLineDash([26, 18]);
  ctx.beginPath();
  TRAIL.forEach((pt, i) => { i ? ctx.lineTo(pt[0] - cx, pt[1] + cy) : ctx.moveTo(pt[0] - cx, pt[1] + cy); });
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}
function drawPrints(t, cx, cy) {
  const prog = seg(t, 2, 48);
  ctx.save();
  for (const f of PRINTS) {
    const fp = ss(seg(prog, f, f + 0.03)); if (fp <= 0) continue;
    const pos = trailPos(f);
    const side = (PRINTS.indexOf(f) % 2 === 0 ? -1 : 1) * 9;
    const px = pos.x + Math.cos(pos.ang + Math.PI / 2) * side - cx;
    const py = pos.y + Math.sin(pos.ang + Math.PI / 2) * side + cy;
    ctx.save(); ctx.globalAlpha = 0.7 * fp; ctx.translate(px, py); ctx.rotate(pos.ang);
    ctx.fillStyle = rgba(PAL.trailDark, .9);
    ctx.beginPath(); ctx.ellipse(0, 0, 7, 4, 0, 0, 7); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
// ---------- the climber: a small figure with a red backpack ----------
// Walks the trail 2–48 s, legs swinging, slight bob; stands at the summit.
function drawClimber(t, cx, cy) {
  const p = ss(seg(t, 1.5, 3.0)); if (p <= 0) return;
  const prog = seg(t, 2, 48);
  const pos = trailPos(prog);
  const X = pos.x - cx, Y = pos.y + cy;
  const swing = Math.sin(t * 7) * 9;
  const bob = Math.abs(Math.sin(t * 7)) * 2;
  ctx.save(); ctx.globalAlpha = p;
  // legs, walking
  ctx.strokeStyle = rgba(PAL.pants, .97); ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(X, Y - 28 + bob); ctx.lineTo(X - 8 + swing, Y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(X, Y - 28 + bob); ctx.lineTo(X + 8 - swing, Y); ctx.stroke();
  // red backpack, on the uphill side
  ctx.fillStyle = rgba(PAL.pack, .97);
  roundRect(X - 16, Y - 52 + bob, 12, 22, 5); ctx.fill();
  // torso, jacket slate blue
  ctx.fillStyle = rgba(PAL.jacket, .97);
  roundRect(X - 8, Y - 54 + bob, 16, 28, 7); ctx.fill();
  // arms, swinging opposite the legs
  ctx.strokeStyle = rgba(PAL.jacket, .97); ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(X - 6, Y - 48 + bob); ctx.lineTo(X - 12 - swing * 0.6, Y - 32 + bob); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(X + 6, Y - 48 + bob); ctx.lineTo(X + 12 + swing * 0.6, Y - 32 + bob); ctx.stroke();
  // head + beanie
  ctx.fillStyle = rgba(PAL.skin, .97);
  ctx.beginPath(); ctx.arc(X, Y - 62 + bob, 9, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.beanie, .97);
  ctx.beginPath(); ctx.arc(X, Y - 64 + bob, 9, Math.PI, 0); ctx.fill();
  ctx.fillRect(X - 9, Y - 66 + bob, 18, 4);
  ctx.restore();
}
// ---------- the red summit flag, planted at ~48 s ----------
function drawFlag(t, cx, cy) {
  const fp = ss(seg(t, 48.0, 48.8)); if (fp <= 0) return;
  ctx.save(); ctx.globalAlpha = fp;
  const X = 540 - cx, Y = 560 + cy;
  // pole
  ctx.strokeStyle = 'rgba(43,37,32,0.95)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X, Y - 62); ctx.stroke();
  // red flag, waving gently
  const wave = Math.sin(t * 3) * 4;
  ctx.fillStyle = rgba(PAL.flag, .97);
  ctx.beginPath();
  ctx.moveTo(X, Y - 62);
  ctx.lineTo(X + 46, Y - 52 + wave);
  ctx.lineTo(X, Y - 40);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}
// ---------- the still lake + reflection + face ----------
// Lake y 1180–1560, with the inverted mountain reflection and, fading in
// ~30–44 s, the climber's own face in the water.
function drawLake(t, cx, cy) {
  const p = ss(seg(t, 1.0, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const lg = ctx.createLinearGradient(0, 1180, 0, 1560);
  lg.addColorStop(0, rgba(PAL.lakeTop, .97));
  lg.addColorStop(1, rgba(PAL.lakeLow, .97));
  ctx.fillStyle = lg; ctx.fillRect(0, 1180 + cy, W, 380);
  // inverted mountain reflection, lighter and softer
  ctx.fillStyle = rgba(PAL.refl, .45);
  ctx.beginPath();
  ctx.moveTo(140 - cx, 1180 + cy);
  ctx.lineTo(540 - cx, 1500 + cy);
  ctx.lineTo(940 - cx, 1180 + cy);
  ctx.closePath(); ctx.fill();
  // ripple lines across the water, drifting slowly
  ctx.strokeStyle = 'rgba(242,237,224,0.35)'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
  for (let k = 0; k < 5; k++) {
    const ry = 1230 + k * 62 + cy;
    const rx = 300 + ((k * 137 + t * 14) % 480) - cx;
    const rw = 90 + k * 30;
    ctx.globalAlpha = p * (0.25 + 0.15 * Math.sin(t * 1.2 + k * 2));
    ctx.beginPath(); ctx.moveTo(rx - rw / 2, ry); ctx.lineTo(rx + rw / 2, ry); ctx.stroke();
  }
  ctx.globalAlpha = p;
  // the face reflection: a small pale oval with eyes and a smile, fading in
  const ff = ss(seg(t, 30, 44));
  if (ff > 0) {
    ctx.save(); ctx.globalAlpha = p * ff * 0.8;
    const FX = 540 - cx, FY = 1360 + cy;
    ctx.fillStyle = rgba(PAL.face, .9);
    ctx.beginPath(); ctx.ellipse(FX, FY, 34, 26, 0, 0, 7); ctx.fill();
    ctx.fillStyle = rgba(PAL.faceShade, .8);
    ctx.beginPath(); ctx.ellipse(FX, FY + 12, 26, 10, 0, 0, 7); ctx.fill();
    // eyes
    ctx.fillStyle = 'rgba(43,37,32,0.9)';
    ctx.beginPath(); ctx.arc(FX - 12, FY - 4, 3, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(FX + 12, FY - 4, 3, 0, 7); ctx.fill();
    // a small smile
    ctx.strokeStyle = 'rgba(43,37,32,0.85)'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(FX, FY + 4, 10, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    // two ripple lines crossing the face, so it reads as water, not a sticker
    ctx.strokeStyle = 'rgba(122,147,173,0.6)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(FX - 44, FY - 12); ctx.lineTo(FX + 44, FY - 12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(FX - 40, FY + 16); ctx.lineTo(FX + 40, FY + 16); ctx.stroke();
    ctx.restore();
  }
  // shore line at the top of the lake
  ctx.fillStyle = 'rgba(58,70,86,0.6)';
  ctx.fillRect(0, 1176 + cy, W, 6);
  ctx.restore();
}
// ---------- the dark shore at the bottom, with a few rocks ----------
function drawShore(t, cx, cy) {
  const sg = ctx.createLinearGradient(0, 1560, 0, H);
  sg.addColorStop(0, rgba(PAL.shoreTop, .97));
  sg.addColorStop(1, rgba(PAL.shoreLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 1560 + cy, W, H - 1560);
  // a few smooth rocks on the shore
  ctx.fillStyle = rgba(PAL.rock, .95);
  ctx.beginPath(); ctx.ellipse(180 - cx, 1660 + cy, 46, 22, 0.1, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(880 - cx, 1700 + cy, 58, 26, -0.08, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(700 - cx, 1640 + cy, 30, 14, 0.15, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.rockDark, .9);
  ctx.beginPath(); ctx.ellipse(330 - cx, 1760 + cy, 26, 12, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(940 - cx, 1800 + cy, 34, 15, 0, 0, 7); ctx.fill();
}
// ---------- dust motes drifting in the dawn light (foreground) ----------
function drawFg(t, cx, cy) {
  ctx.save();
  for (const m of MOTES) {
    const mx = m.x + Math.sin(t * 0.2 + m.ph) * 14 - cx * 1.4;
    const my = m.y + Math.sin(t * 0.15 + m.ph * 2) * 10 + cy * 1.4;
    const a = 0.25 + 0.25 * Math.sin(t * 1.1 + m.ph);
    ctx.globalAlpha = Math.max(0, a);
    ctx.fillStyle = '#f7ead3';
    ctx.beginPath(); ctx.arc(mx, my, m.r, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- mono label: LOOK HOW FAR, 20.5–26 s ----------
// Clear pale sky band at y 470, above the summit (560).
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 20.5, 21.5)) * (1 - ss(seg(t, 25.0, 26.0))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba('#f7ead3', .9); ctx.shadowBlur = 8;
  ctx.fillText('LOOK HOW FAR', 540 - cx, 470 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in DARK ink (pale sky), max 4 ----------
// ---------- annotations: hand notes in DARK ink (pale sky), max 4 ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba('#f7ead3', .9); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || PAL.note, (o.a ?? .95)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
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
  // notes live in the quiet sky bands, one at a time, never overlapping
  note(t, 5.5, 10.7, 420 - cx, 820 + cy, 60, 500, 'not rock — it is you', { align: 'left', bend: 40, size: 28 });
  note(t, 12.5, 18.6, 700 - cx, 900 + cy, 1020, 500, 'a doubt left behind', { align: 'right', bend: 40, size: 28 });
  note(t, 27.0, 31.1, 400 - cx, 780 + cy, 60, 380, 'look how far you have come', { align: 'left', bend: 40, size: 28 });
  note(t, 40.5, 46.6, 540 - cx, 560 + cy, 1020, 240, 'the summit is a person', { align: 'right', bend: 40, size: 28 });
}

// ---------- per-word subtitles: PALE ink on a dark halo ----------
// The subtitle zone sits over the dark slate shore, so a translucent dark
// band sits behind the text (dark ground, pale ink — film 18/31 lesson).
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
  ctx.fillStyle = 'rgba(16,18,30,0.72)';
  roundRect(60, y0 - 52, 960, bandH, 18); ctx.fill();
  ctx.shadowColor = rgba('#0a0c18', .9); ctx.shadowBlur = 10;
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
  drawSky(t, cx, cy);
  drawMountain(t, cx, cy);
  drawTrail(t, cx, cy);
  drawPrints(t, cx, cy);
  drawClimber(t, cx, cy);
  drawFlag(t, cx, cy);
  drawLake(t, cx, cy);
  drawShore(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
