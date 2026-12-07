// Focus on What You Can Control — film 28 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE small fenced garden plot, tracked the whole film. Bare earth inside a
// wooden fence — a hand plants seeds in rows, a red watering can pours,
// small green shoots push up. Outside the fence a storm cloud passes and
// rain falls far away; inside, the sun stays. Your fence line is your hands,
// your effort, your choices — everything inside it is yours to grow.
// Palette: garden morning — soft sage earth, warm cream sky, pale morning
// sun; the ONLY strong colours are the red watering can and the warm brown
// fence. No gold wash, no garden as filler (the plot IS the subject).
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: cream sky + sun + clouds +
// fence + earth rows + red can + sign + trowel + hand + shoots.
// LESSON from film 8: mid-layer parallax (0.55) shifts objects toward centre
// — objects beside the focus live on the MAIN layer (or much wider world-x).
// Camera nearly fixed. LIGHT FILM: the sky is warm cream and the earth is
// soft sage, so subtitles, hand notes and end-card text are DARK ink over a
// light halo (film 20/23's approach) — the inverse of film 27's dark film.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 7.445, 'Look at this garden. You cannot control the weather, the wind, or what other people do — but this small plot is yours.'],
  ['v02', 8.5, 7.943, 'The rain will come when it comes. The wind will blow where it wants. Worrying about them only steals time you could spend planting.'],
  ['v03', 17.5, 5.49, 'Tend your own garden. Your hands, your effort, your choices — that is your fence line.'],
  ['v04', 24.0, 4.117, 'Plant one seed at a time. Water it. Pull the weeds you can reach.'],
  ['v05', 29.5, 6.096, 'Everything inside the fence is yours to grow. Everything outside it was never yours to carry.'],
  ['v06', 37.0, 4.564, 'Let the rest go. The storm never asks your permission — and never needs it.'],
  ['v07', 43.0, 5.617, 'A small plot, tended every day, feeds you better than a whole field you only worry about.'],
  ['v08', 49.5, 2.056, 'Focus on what you can control.'],
];
window.VO = VO;
// Plot reveal ~1 s. Seeds planted ~18/20/22 s. Water pour ~25 s. Shoots
// rise ~31–46 s. Storm cloud crosses ~38–44 s, far rain ~40 s. End card ~49.5 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 8.5, type: 'pencil' },
  { t: 12.0, type: 'gust' },
  { t: 17.5, type: 'pencil' },
  { t: 18.0, type: 'plop' },
  { t: 20.0, type: 'plop' },
  { t: 22.0, type: 'plop' },
  { t: 23.0, type: 'scrape' },
  { t: 24.0, type: 'pencil' },
  { t: 25.0, type: 'pour' },
  { t: 31.0, type: 'shift' },
  { t: 37.0, type: 'pencil' },
  { t: 40.0, type: 'rain' },
  { t: 47.0, type: 'bird' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: garden morning — cream sky, sage earth, red can ----------
// ---------- palette: garden morning — cream sky, sage earth, red can ----------
const PAL = {
  skyTop: '#f6ead2', skyLow: '#efe0c0',
  sun: '#f2c96b', sunCore: '#f7dc9a',
  cloud: '#fbf6ea', cloudShade: '#e8dcc2',
  storm: '#6a6a72', stormDark: '#4a4a52',
  earthTop: '#9aa578', earthLow: '#7d8f66',
  soil: '#5a4632', soilDark: '#3e2f1e', soilLite: '#7a6248',
  fence: '#7a5230', fenceDark: '#5a3a20', fenceLite: '#96703f',
  canRed: '#c33a2a', canDark: '#96281c', canLite: '#d95a44',
  shoot: '#6a9a4a', shootDark: '#4a7a34', shootLite: '#8ab866',
  grass: '#7d9463',
  water: '#7a9ab0',
  ink: '#2b2520',            // DARK ink for subtitles/title on light ground
  note: '#3d3129',           // dark warm for hand notes
  mono: '#6b5a44',           // dark warm mono
  skin: '#e8b98a', skinDark: '#c98f5f',
  wood: '#8a6a44',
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

// ---------- world: the fenced plot, built once ----------
// Sky cream 0–700, sage earth below. Sun top-right (860, 210). The fenced
// plot centre: fence x 200–880, y 980–1520; dark earth inside in neat rows.
// Sign "MINE" on the front rail, left. Red can leaning on the right fence
// post. Trowel stuck in the soil, front-left corner of the plot.
const MOTES = [];
const CLOUDS = [
  { x: 250, y: 180, s: 1.0, sp: 6 },
  { x: 560, y: 120, s: 0.7, sp: 9 },
  { x: 950, y: 330, s: 0.85, sp: 4 },
];
const SEEDS = [
  { x: 300, y: 1080 }, { x: 480, y: 1080 },
  { x: 350, y: 1200 }, { x: 560, y: 1200 },
  { x: 420, y: 1320 }, { x: 620, y: 1320 },
  { x: 380, y: 1440 }, { x: 600, y: 1440 },
];
const HAND_SPOTS = [
  { t: 18.0, x: 350, y: 1150 },
  { t: 20.0, x: 540, y: 1270 },
  { t: 22.0, x: 700, y: 1390 },
];
function build() {
  withSeed(28, () => {
    for (let i = 0; i < 8; i++) MOTES.push({ x: rnd(380, 920), y: rnd(780, 1400), r: rnd(1.5, 3.5), ph: rnd(0, 6.28), sp: rnd(6, 14) });
  });
  window.PL_COUNTS = { far: 10, mid: 0, main: 26, fg: 1, motes: 8, notes: 4, mono: 1, totalObjects: 50 };
}

// ---------- sky, sun, clouds, storm cloud ----------
// ---------- sky, sun, clouds, storm cloud ----------
function drawSkyGround(t, cx, cy) {
  // warm cream sky
  const sg = ctx.createLinearGradient(0, 0, 0, 700);
  sg.addColorStop(0, rgba(PAL.skyTop, .97));
  sg.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, 700);
  // pale morning sun, top-right, brightening 43–49 s
  const bright = 1 + 0.25 * ss(seg(t, 43, 49));
  const SX = 860 - cx * .25, SY = 210 + cy * .25;
  const glow = ctx.createRadialGradient(SX, SY, 10, SX, SY, 190 * bright);
  glow.addColorStop(0, `rgba(242,201,107,${(0.55 * bright).toFixed(3)})`);
  glow.addColorStop(1, 'rgba(242,201,107,0)');
  ctx.fillStyle = glow; ctx.fillRect(SX - 200, SY - 200, 400, 400);
  ctx.fillStyle = rgba(PAL.sunCore, .95);
  ctx.beginPath(); ctx.arc(SX, SY, 52, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.sun, .9);
  ctx.beginPath(); ctx.arc(SX, SY, 44, 0, 7); ctx.fill();
  // soft sun rays
  ctx.strokeStyle = `rgba(242,201,107,${(0.35 * bright).toFixed(3)})`; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.3;
    ctx.beginPath();
    ctx.moveTo(SX + Math.cos(a) * 66, SY + Math.sin(a) * 66);
    ctx.lineTo(SX + Math.cos(a) * 92, SY + Math.sin(a) * 92);
    ctx.stroke();
  }
  // drifting clouds
  for (const c of CLOUDS) {
    const cxx = ((c.x + t * c.sp - cx * .25) % 1300 + 1300) % 1300 - 110;
    drawCloud(cxx, c.y + cy * .25, c.s, PAL.cloud, PAL.cloudShade);
  }
  // the storm cloud: crosses the far sky 38–44 s, rain far left 39.5–41.5 s
  const storm = seg(t, 38, 44);
  if (storm > 0) {
    const stx = -320 + storm * 1500 - cx * .25;
    const sty = 170 + cy * .25;
    ctx.save(); ctx.globalAlpha = ss(seg(t, 38, 39)) * (1 - ss(seg(t, 43.5, 44.5)));
    drawCloud(stx, sty, 1.5, PAL.storm, PAL.stormDark);
    // rain streaks, only while the cloud is over the far left (never over the plot)
    const rain = ss(seg(t, 39.5, 40.5)) * (1 - ss(seg(t, 41, 42)));
    if (rain > 0 && stx < 320) {
      ctx.strokeStyle = `rgba(120,140,160,${(0.7 * rain).toFixed(3)})`; ctx.lineWidth = 3; ctx.lineCap = 'round';
      for (let i = 0; i < 7; i++) {
        const rx = stx - 120 + i * 42 + ((t * 60 + i * 37) % 40) * 0.4;
        const ry = sty + 60 + ((t * 220 + i * 53) % 130);
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 8, ry + 34); ctx.stroke();
      }
    }
    ctx.restore();
  }
  // sage earth from y 700
  const gg = ctx.createLinearGradient(0, 700, 0, H);
  gg.addColorStop(0, rgba(PAL.earthTop, .97));
  gg.addColorStop(1, rgba(PAL.earthLow, .97));
  ctx.fillStyle = gg; ctx.fillRect(0, 700, W, H - 700);
  // soft horizon line
  ctx.fillStyle = 'rgba(125,143,102,0.6)';
  ctx.fillRect(0, 696, W, 8);
  // grass tufts outside the fence, bending in the wind gusts 8–16 s
  const gust = 0.5 + 0.5 * Math.sin(t * 1.4) * ss(seg(t, 8, 10)) * (1 - ss(seg(t, 15, 17)));
  for (const [gx, gy, gs] of [[120, 880, 1], [960, 880, 1.1], [70, 1120, 0.8], [1010, 1150, 0.9]]) {
    ctx.strokeStyle = rgba(PAL.grass, .85); ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (let i = -1; i <= 1; i++) {
      const bend = gust * 14 * (i + 2) * 0.4;
      ctx.beginPath(); ctx.moveTo(gx - cx + i * 12, gy + cy);
      ctx.quadraticCurveTo(gx - cx + i * 12 + bend * 0.5, gy - 34 * gs + cy, gx - cx + i * 12 + bend, gy - 58 * gs + cy);
      ctx.stroke();
    }
  }
}
function drawCloud(x, y, s, col, shade) {
  ctx.fillStyle = rgba(col, .95);
  ctx.beginPath(); ctx.ellipse(x, y, 90 * s, 30 * s, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x - 55 * s, y + 8 * s, 55 * s, 22 * s, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 60 * s, y + 10 * s, 60 * s, 24 * s, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(shade, .8);
  ctx.beginPath(); ctx.ellipse(x, y + 18 * s, 85 * s, 16 * s, 0, 0, 7); ctx.fill();
}

// ---------- the fenced plot: fence, earth, rows, sign ----------
// ---------- the fenced plot: fence, earth, rows, sign ----------
function drawPlot(t, cx, cy) {
  const p = ss(seg(t, 0.8, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  // dark earth bed inside the fence
  const eg = ctx.createLinearGradient(0, 1000, 0, 1500);
  eg.addColorStop(0, rgba(PAL.soil, .97));
  eg.addColorStop(1, rgba(PAL.soilDark, .97));
  ctx.fillStyle = eg; ctx.fillRect(220 - cx, 1000 + cy, 640, 500);
  // neat soil rows: 4 wavy ridges
  ctx.strokeStyle = rgba(PAL.soilLite, .8); ctx.lineWidth = 10; ctx.lineCap = 'round';
  for (const ry of [1080, 1200, 1320, 1440]) {
    ctx.beginPath(); ctx.moveTo(240 - cx, ry + cy);
    ctx.quadraticCurveTo(540 - cx, ry + 10 + cy, 840 - cx, ry + cy);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(62,47,30,0.6)'; ctx.lineWidth = 4;
  for (const ry of [1080, 1200, 1320, 1440]) {
    ctx.beginPath(); ctx.moveTo(240 - cx, ry + 12 + cy);
    ctx.quadraticCurveTo(540 - cx, ry + 22 + cy, 840 - cx, ry + 12 + cy);
    ctx.stroke();
  }
  // wet patch under the can's spout, growing 25–30 s
  const wet = ss(seg(t, 25, 30));
  if (wet > 0) {
    ctx.fillStyle = `rgba(46,34,20,${(0.75 * wet).toFixed(3)})`;
    ctx.beginPath(); ctx.ellipse(810 - cx, 1410 + cy, 70 * wet + 10, 22 * wet + 4, 0, 0, 7); ctx.fill();
  }
  // the wooden fence: back rail, front rail, side rails, posts
  ctx.fillStyle = rgba(PAL.fence, .97);
  ctx.fillRect(200 - cx, 968 + cy, 680, 16);   // back rail
  ctx.fillRect(200 - cx, 1492 + cy, 680, 16);  // front rail
  ctx.fillRect(200 - cx, 968 + cy, 14, 540);   // left side rail
  ctx.fillRect(866 - cx, 968 + cy, 14, 540);   // right side rail
  ctx.fillStyle = rgba(PAL.fenceDark, .9);
  ctx.fillRect(200 - cx, 984 + cy, 680, 4);
  ctx.fillRect(200 - cx, 1508 + cy, 680, 4);
  // posts: corners + mids, standing above the rails
  ctx.fillStyle = rgba(PAL.fence, .97);
  for (const px of [200, 400, 680, 866]) {
    ctx.fillRect(px - cx, 920 + cy, 16, 64);
    ctx.fillStyle = rgba(PAL.fenceLite, .9);
    ctx.fillRect(px - cx, 920 + cy, 16, 8);
    ctx.fillStyle = rgba(PAL.fence, .97);
  }
  for (const px of [200, 400, 680, 866]) {
    ctx.fillRect(px - cx, 1440 + cy, 16, 72);
  }
  // wooden sign "MINE" on the front rail, left
  ctx.fillStyle = rgba(PAL.wood, .97);
  ctx.fillRect(300 - cx, 1470 + cy, 130, 64);
  ctx.strokeStyle = rgba(PAL.fenceDark, .8); ctx.lineWidth = 3;
  ctx.strokeRect(300 - cx, 1470 + cy, 130, 64);
  ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '600 34px Caveat'; ctx.fillStyle = rgba(PAL.fenceDark, .95);
  ctx.fillText('MINE', 365 - cx, 1504 + cy);
  ctx.restore();
  ctx.restore();
}

// ---------- the red watering can, leaning on the right fence post ----------
// ---------- the red watering can, leaning on the right fence post ----------
function drawCan(t, cx, cy) {
  const p = ss(seg(t, 1.2, 3.2)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const CX = 940 - cx, CY = 1230 + cy;
  // body: rounded trapezoid
  ctx.fillStyle = rgba(PAL.canRed, .97);
  ctx.beginPath();
  ctx.moveTo(CX - 55, CY - 60); ctx.lineTo(CX + 55, CY - 60);
  ctx.lineTo(CX + 45, CY + 60); ctx.lineTo(CX - 45, CY + 60);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.canLite, .9);
  ctx.beginPath(); ctx.ellipse(CX, CY - 60, 55, 12, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.canDark, .9);
  ctx.fillRect(CX - 45, CY + 52, 90, 8);
  // spout, reaching left over the fence into the plot
  ctx.strokeStyle = rgba(PAL.canRed, .97); ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(CX - 50, CY - 20); ctx.quadraticCurveTo(CX - 95, CY + 10, CX - 105, CY + 55); ctx.stroke();
  ctx.fillStyle = rgba(PAL.canDark, .95);
  ctx.beginPath(); ctx.arc(CX - 105, CY + 58, 10, 0, 7); ctx.fill();
  // handle on the right
  ctx.strokeStyle = rgba(PAL.canDark, .95); ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(CX + 52, CY - 40); ctx.quadraticCurveTo(CX + 95, CY - 10, CX + 52, CY + 30); ctx.stroke();
  // water drops falling from the spout tip, 25–28 s
  const pour = ss(seg(t, 25, 25.6)) * (1 - ss(seg(t, 27.6, 28.4)));
  if (pour > 0) {
    ctx.globalAlpha = p * pour;
    for (let i = 0; i < 5; i++) {
      const dy = ((t * 260 + i * 47) % 120);
      ctx.fillStyle = 'rgba(122,154,176,0.9)';
      ctx.beginPath(); ctx.ellipse(CX - 105, CY + 62 + dy, 5, 8, 0, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = p;
  }
  ctx.restore();
}

// ---------- the trowel, stuck in the soil at the front-left corner ----------
// ---------- the trowel, stuck in the soil at the front-left corner ----------
function drawTrowel(t, cx, cy) {
  const p = ss(seg(t, 1.6, 3.4)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const TX = 270 - cx, TY = 1440 + cy;
  // blade in the soil
  ctx.fillStyle = rgba('#8a919c', .95);
  ctx.beginPath(); ctx.moveTo(TX - 14, TY); ctx.lineTo(TX + 14, TY);
  ctx.lineTo(TX + 6, TY + 52); ctx.lineTo(TX - 6, TY + 52); ctx.closePath(); ctx.fill();
  // handle up
  ctx.strokeStyle = rgba(PAL.wood, .97); ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(TX, TY - 6); ctx.lineTo(TX + 8, TY - 78); ctx.stroke();
  ctx.fillStyle = rgba(PAL.fenceDark, .9);
  ctx.beginPath(); ctx.arc(TX + 8, TY - 82, 7, 0, 7); ctx.fill();
  ctx.restore();
}

// ---------- the hand: plants seeds at three spots, 17.5–23.5 s ----------
// ---------- the hand: plants seeds at three spots, 17.5–23.5 s ----------
function handPos(t) {
  const enter = ss(seg(t, 17.5, 18.0));
  const exit = 1 - ss(seg(t, 23.0, 23.8));
  if (enter <= 0 || exit <= 0) return null;
  let x, y;
  if (t < 19.4) { const f = eio(seg(t, 18.0, 19.0)); x = lerp(540, HAND_SPOTS[0].x, f); y = lerp(1960, HAND_SPOTS[0].y, f); }
  else if (t < 20.6) { const f = eio(seg(t, 19.4, 20.0)); x = lerp(HAND_SPOTS[0].x, HAND_SPOTS[1].x, f); y = lerp(HAND_SPOTS[0].y, HAND_SPOTS[1].y, f); }
  else if (t < 22.6) { const f = eio(seg(t, 21.4, 22.0)); x = lerp(HAND_SPOTS[1].x, HAND_SPOTS[2].x, f); y = lerp(HAND_SPOTS[1].y, HAND_SPOTS[2].y, f); }
  else { x = HAND_SPOTS[2].x; y = HAND_SPOTS[2].y; }
  return { x, y, a: Math.min(enter, exit) };
}
function drawHand(t, cx, cy) {
  const hp = handPos(t); if (!hp) return;
  ctx.save(); ctx.globalAlpha = hp.a;
  const HX = hp.x - cx, HY = hp.y + cy;
  // forearm reaching in from the left edge, low — the elbow stays at the
  // front-left corner of the plot and the forearm pivots to the planting
  // spot. A bottom-edge entry crosses the subtitle band; a left-edge entry
  // at y ~1500 stays clear of it.
  const EX = 180 - cx, EY = 1480 + cy;
  ctx.strokeStyle = rgba('#5a6a8a', .97); ctx.lineWidth = 44; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-30 - cx, EY + 80); ctx.lineTo(EX, EY); ctx.stroke();
  ctx.strokeStyle = rgba(PAL.skin, .97); ctx.lineWidth = 36; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(EX, EY); ctx.lineTo(HX + 6, HY + 40); ctx.stroke();
  // palm, cupped and bigger than the forearm
  ctx.fillStyle = rgba(PAL.skin, .97);
  ctx.beginPath(); ctx.ellipse(HX, HY + 18, 42, 30, 0.15, 0, 7); ctx.fill();
  // finger bumps, curled over the seeds, plus a thumb bump on the side
  ctx.fillStyle = rgba(PAL.skinDark, .95);
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(HX - 22 + i * 22, HY - 4, 10, 0, 7); ctx.fill();
  }
  ctx.beginPath(); ctx.arc(HX + 42, HY + 22, 9, 0, 7); ctx.fill();
  // a few seeds in the palm
  ctx.fillStyle = rgba(PAL.soilDark, .95);
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(HX - 12 + i * 13, HY + 16, 4, 0, 7); ctx.fill();
  }
  ctx.restore();
}

// ---------- seeds and shoots: planted 17.5–23 s, rising 31–46 s ----------
// ---------- seeds and shoots: planted 17.5–23 s, rising 31–46 s ----------
function drawSeedsShoots(t, cx, cy) {
  for (let i = 0; i < SEEDS.length; i++) {
    const s = SEEDS[i];
    const sx = s.x - cx, sy = s.y + cy;
    // seed dot appears as the hand passes (staggered 17.5–23 s)
    const sp = ss(seg(t, 17.5 + i * 0.6, 18.5 + i * 0.6));
    if (sp > 0) {
      ctx.save(); ctx.globalAlpha = sp;
      ctx.fillStyle = rgba(PAL.soilDark, .95);
      ctx.beginPath(); ctx.arc(sx, sy, 5, 0, 7); ctx.fill();
      ctx.restore();
    }
    // shoot grows from the seed, staggered 31–46 s, two tiny leaves
    const gp = ss(seg(t, 31 + i * 1.4, 35 + i * 1.4));
    if (gp > 0) {
      const h = 62 * gp;
      const sway = Math.sin(t * 1.2 + i) * 3 * gp;
      ctx.save(); ctx.globalAlpha = gp;
      ctx.strokeStyle = rgba(PAL.shoot, .95); ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + sway, sy - h * 0.6, sx + sway * 1.4, sy - h); ctx.stroke();
      // two tiny leaves at the tip (the shoot itself, not filler)
      const tipX = sx + sway * 1.4, tipY = sy - h;
      ctx.fillStyle = rgba(PAL.shootLite, .95);
      ctx.beginPath(); ctx.ellipse(tipX - 10, tipY - 4, 12, 5, -0.5, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(tipX + 10, tipY - 4, 12, 5, 0.5, 0, 7); ctx.fill();
      ctx.restore();
    }
  }
}

// ---------- pollen motes drifting in the light (foreground) ----------
// ---------- pollen motes drifting in the light (foreground) ----------
function drawFg(t, cx, cy) {
  ctx.save();
  for (const m of MOTES) {
    const mx = m.x + Math.sin(t * 0.2 + m.ph) * 14 - cx * 1.4;
    const my = m.y - ((t * m.sp) % 90) + cy * 1.4;
    const a = 0.3 + 0.3 * Math.sin(t * 1.1 + m.ph);
    ctx.globalAlpha = Math.max(0, a);
    ctx.fillStyle = '#f7dc9a';
    ctx.beginPath(); ctx.arc(mx, my, m.r, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- mono label: YOUR FENCE LINE, 31–40.5 s ----------
// Clear cream sky band at y 260, above the plot (starts y 920).
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 31.0, 32.0)) * (1 - ss(seg(t, 39.5, 40.5))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba('#f6ead2', .9); ctx.shadowBlur = 8;
  ctx.fillText('YOUR FENCE LINE', 540 - cx, 260 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in DARK ink (light ground), max 4 ----------
// ---------- annotations: hand notes in DARK ink (light ground), max 4 ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba('#f6ead2', .9); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || PAL.note, (o.a ?? .95)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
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
  note(t, 8.5, 16.4, 350 - cx, 190 + cy, 60, 640, 'the weather is not yours', { align: 'left', bend: 40, size: 28 });
  note(t, 17.5, 23.0, 540 - cx, 1270 + cy, 60, 860, 'your hands, your effort', { align: 'left', bend: 30, size: 28 });
  note(t, 24.0, 28.1, 920 - cx, 1230 + cy, 1020, 900, 'water it', { align: 'right', bend: 30, size: 28 });
  note(t, 37.0, 41.6, 250 - cx, 200 + cy, 60, 640, 'let the rest go', { align: 'left', bend: 40, size: 28 });
}

// ---------- per-word subtitles: DARK ink on a light halo ----------
// The subtitle zone sits over the sage earth, so a translucent light band
// sits behind the text (light ground, dark ink — film 20/23 approach).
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
  ctx.fillStyle = 'rgba(246,234,210,0.78)';
  roundRect(60, y0 - 52, 960, bandH, 18); ctx.fill();
  ctx.shadowColor = rgba('#f6ead2', .9); ctx.shadowBlur = 10;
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
  drawPlot(t, cx, cy);
  drawCan(t, cx, cy);
  drawTrowel(t, cx, cy);
  drawHand(t, cx, cy);
  drawSeedsShoots(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
