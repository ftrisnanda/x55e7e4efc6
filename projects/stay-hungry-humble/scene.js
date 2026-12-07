// Stay Hungry, Stay Humble — film 25 of 40 (NEW DIRECTION, 7 Dec 2026)
// TWO bowls on a wooden table, tracked the whole film. One empty bowl on the
// left and one full bowl of steaming amber rice on the right — hunger is the
// empty bowl that keeps you reaching, humility is remembering the bowl was
// once empty too. A hand refills the empty bowl grain by grain as the film
// goes on, so the empty bowl is not a failure, it is the engine.
// Palette: simple kitchen table — soft cream wall, warm wood table, pale
// morning light through a window; the ONLY strong colours are the warm amber
// rice in the full bowl and one small red apple. No gold wash, no garden.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: cream wall + window + two bowls +
// rice sack + wooden spoon + red apple + chopsticks + hand + scoop.
// LESSON from film 8: mid-layer parallax (0.55) shifts objects toward centre
// — objects beside the focus live on the MAIN layer (or much wider world-x).
// Camera nearly fixed. LIGHT FILM: the wall is soft cream and the table is
// warm wood, so subtitles, hand notes and end-card text are DARK ink over
// a light halo (film 20's approach) — the inverse of film 18's dark film.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 5.226, 'Look at these two bowls. One is full — and one is empty. Both of them are yours.'],
  ['v02', 7.0, 5.675, 'Hunger is the empty bowl. It is the part of you that keeps reaching, keeps asking for more.'],
  ['v03', 14.5, 4.960, 'Humility is remembering the bowl was once empty too — and could be again tomorrow.'],
  ['v04', 21.5, 5.333, 'Success fills the bowl. But it never fills the hunger — and that is a gift, not a curse.'],
  ['v05', 28.5, 4.462, 'So stay hungry for more, and stay humble about how far you have already come.'],
  ['v06', 35.0, 5.045, 'The full bowl is a gift, not a guarantee. It is borrowed from tomorrow\u2019s work.'],
  ['v07', 42.5, 4.842, 'Eat slowly. Say thank you. Then pick up the spoon and reach for the next bowl.'],
  ['v08', 49.0, 1.695, 'Stay hungry, stay humble.'],
];
window.VO = VO;
// Bowls reveal ~1 s. Spoon clink ~20 s. Hand + scoop ~30 s. Rice pour 32–44 s.
// Empty bowl half full ~44 s. End card ~49 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 7.0, type: 'pencil' },
  { t: 14.0, type: 'pencil' },
  { t: 20.0, type: 'clink' },
  { t: 27.0, type: 'pencil' },
  { t: 30.0, type: 'scrape' },
  { t: 32.0, type: 'pour' },
  { t: 36.0, type: 'patter' },
  { t: 44.0, type: 'spoon' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: cream wall, warm wood, amber rice, one red apple ----------
const PAL = {
  wallTop: '#f2e9d8', wallLow: '#e8dcc2',
  woodTop: '#8a5a34', woodLow: '#6b4226', woodDark: '#5a3520',
  bowl: '#e8e0d0', bowlRim: '#d8cbb2', bowlShade: '#b8a888', bowlIn: '#8a7a62',
  rice: '#d99a3a', riceDark: '#c9822a', riceLite: '#e8b45a',
  apple: '#c33a2a', appleDark: '#a82e20', appleLite: '#d95a44',
  sack: '#c9a86a', sackDark: '#a8854a', sackTie: '#8a6a42',
  spoonWood: '#a8763e', spoonDark: '#8a5f30',
  sky: '#b8d0de', skyLow: '#e6eef0', sun: '#f2c96a',
  frame: '#6b4a2e', frameDark: '#54371f',
  ink: '#2b2520',            // DARK ink for subtitles/title on light ground
  note: '#3d3129',           // dark brown for hand notes
  mono: '#5a4a38',           // warm dark mono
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

// ---------- world: the two bowls, built once ----------
// Table top y 1150. Empty bowl centre (330, 1400), full bowl centre (750, 1400).
// Window top-right x 620–1000, y 120–560. Rice sack back-left (60–210, 1180–1330).
const MOTES = [];
const GRAINS = [];
function build() {
  withSeed(25, () => {
    for (let i = 0; i < 8; i++) MOTES.push({ x: rnd(650, 1000), y: rnd(600, 1100), r: rnd(1.5, 3.5), ph: rnd(0, 6.28), sp: rnd(6, 14) });
    for (let i = 0; i < 24; i++) GRAINS.push({ dx: rnd(-14, 14), dy: rnd(0, 90), ph: rnd(0, 6.28), r: rnd(2, 3.5) });
  });
  window.PL_COUNTS = { far: 8, mid: 0, main: 26, fg: 1, motes: 8, notes: 4, mono: 1, totalObjects: 48 };
}

// ---------- sun glow strengthening, 34–49 s ----------
const sunF = t => 0.55 + 0.45 * ss(seg(t, 34, 49));
// ---------- empty bowl filling: 0 → 1 over 32–44 s ----------
const fillF = t => ss(seg(t, 32, 44));
// ---------- hand + scoop: slide in 30–31.5 s, out 46–48 s ----------
const handF = t => ss(seg(t, 30, 31.5)) * (1 - ss(seg(t, 46, 48)));

// ---------- wall, window, table ----------
function drawSkyGround(t, cx, cy) {
  // cream wall
  const wg = ctx.createLinearGradient(0, 0, 0, 1150);
  wg.addColorStop(0, rgba(PAL.wallTop, .97));
  wg.addColorStop(1, rgba(PAL.wallLow, .97));
  ctx.fillStyle = wg; ctx.fillRect(0, 0, W, 1150);
  // soft vertical lightening toward the window
  const vg = ctx.createLinearGradient(620, 0, 1080, 0);
  vg.addColorStop(0, 'rgba(255,250,235,0)');
  vg.addColorStop(1, 'rgba(255,250,235,0.18)');
  ctx.fillStyle = vg; ctx.fillRect(620, 0, 460, 1150);
  // window: frame + pale morning sky + sun glow, top-right
  const WX0 = 620 - cx * .25, WY0 = 120 + cy * .25, WX1 = 1000 - cx * .25, WY1 = 560 + cy * .25;
  const sg = ctx.createLinearGradient(0, WY0, 0, WY1);
  sg.addColorStop(0, rgba(PAL.sky, .97));
  sg.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(WX0, WY0, WX1 - WX0, WY1 - WY0);
  // sun glow in the top-right pane
  const SX = 950 - cx * .25, SY = 190 + cy * .25;
  const sunG = ctx.createRadialGradient(SX, SY, 4, SX, SY, 120);
  sunG.addColorStop(0, `rgba(242,201,106,${(0.5 * sunF(t)).toFixed(3)})`);
  sunG.addColorStop(1, 'rgba(242,201,106,0)');
  ctx.fillStyle = sunG; ctx.fillRect(SX - 120, SY - 120, 240, 240);
  ctx.fillStyle = rgba(PAL.sun, .95);
  ctx.beginPath(); ctx.arc(SX, SY, 26, 0, 7); ctx.fill();
  // one small cloud drifting in the window
  ctx.fillStyle = 'rgba(246,242,232,0.75)';
  ctx.beginPath(); ctx.ellipse(700 + t * 1.2 - cx * .25, 300 + cy * .25, 48, 11, 0, 0, 7); ctx.fill();
  // window frame: outer + centre bars
  ctx.fillStyle = rgba(PAL.frame, .97);
  ctx.fillRect(WX0 - 10, WY0 - 10, WX1 - WX0 + 20, 14);
  ctx.fillRect(WX0 - 10, WY1 - 4, WX1 - WX0 + 20, 14);
  ctx.fillRect(WX0 - 10, WY0 - 10, 14, WY1 - WY0 + 20);
  ctx.fillRect(WX1 - 4, WY0 - 10, 14, WY1 - WY0 + 20);
  ctx.fillRect((WX0 + WX1) / 2 - 6, WY0, 12, WY1 - WY0);
  ctx.fillRect(WX0, (WY0 + WY1) / 2 - 6, WX1 - WX0, 12);
  // light shaft from the window onto the wall, subtle
  ctx.fillStyle = 'rgba(255,248,225,0.10)';
  ctx.beginPath();
  ctx.moveTo(640 - cx * .25, 560 + cy * .25); ctx.lineTo(1000 - cx * .25, 560 + cy * .25);
  ctx.lineTo(1080 - cx * .25, 1150 + cy * .25); ctx.lineTo(760 - cx * .25, 1150 + cy * .25);
  ctx.closePath(); ctx.fill();
  // the table: warm wood band from y 1150
  const gg = ctx.createLinearGradient(0, 1150, 0, H);
  gg.addColorStop(0, rgba(PAL.woodTop, .97));
  gg.addColorStop(1, rgba(PAL.woodLow, .97));
  ctx.fillStyle = gg; ctx.fillRect(0, 1150, W, H - 1150);
  // wood grain: a few soft horizontal strokes
  ctx.strokeStyle = 'rgba(90,53,32,0.25)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  const grainYs = [1240, 1560, 1700, 1850];
  for (const gy of grainYs) {
    ctx.beginPath(); ctx.moveTo(40, gy + cy); ctx.quadraticCurveTo(540, gy + 14 + cy, 1040, gy + cy); ctx.stroke();
  }
  // a soft shadow where the table meets the wall
  ctx.fillStyle = 'rgba(90,53,32,0.35)';
  ctx.fillRect(0, 1146, W, 6);
}

// ---------- one ceramic bowl: body + rim + interior ----------
function drawBowl(x, y, cx, cy) {
  const bx = x - cx, by = y + cy;
  // body: tapered, gradient ceramic
  const bg = ctx.createLinearGradient(bx - 150, 0, bx + 150, 0);
  bg.addColorStop(0, rgba(PAL.bowlShade, .97));
  bg.addColorStop(.5, rgba(PAL.bowl, .97));
  bg.addColorStop(1, rgba(PAL.bowlShade, .97));
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(bx - 150, by);
  ctx.quadraticCurveTo(bx - 140, by + 95, bx - 70, by + 105);
  ctx.lineTo(bx + 70, by + 105);
  ctx.quadraticCurveTo(bx + 140, by + 95, bx + 150, by);
  ctx.closePath(); ctx.fill();
  // foot ring
  ctx.fillStyle = rgba(PAL.bowlShade, .9);
  ctx.beginPath(); ctx.ellipse(bx, by + 105, 62, 10, 0, 0, 7); ctx.fill();
  // rim: light band + dark interior
  ctx.fillStyle = rgba(PAL.bowlRim, .97);
  ctx.beginPath(); ctx.ellipse(bx, by, 150, 34, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.bowlIn, .95);
  ctx.beginPath(); ctx.ellipse(bx, by, 128, 25, 0, 0, 7); ctx.fill();
}

// ---------- rice mound: amber dome above a bowl rim ----------
function drawRiceMound(x, y, cx, cy, h, a = 1) {
  if (h <= 0) return;
  const bx = x - cx, by = y + cy;
  ctx.save(); ctx.globalAlpha = a;
  const rg = ctx.createLinearGradient(bx, by - h, bx, by + 10);
  rg.addColorStop(0, rgba(PAL.riceLite, .97));
  rg.addColorStop(.55, rgba(PAL.rice, .97));
  rg.addColorStop(1, rgba(PAL.riceDark, .97));
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(bx - 122, by);
  ctx.quadraticCurveTo(bx - 118, by - h, bx, by - h - 8);
  ctx.quadraticCurveTo(bx + 118, by - h, bx + 122, by);
  ctx.closePath(); ctx.fill();
  // a few grain dots on the dome
  ctx.fillStyle = rgba(PAL.riceLite, .9);
  const dots = [[-60, -22], [-20, -34], [30, -26], [70, -18], [0, -12], [-85, -8], [90, -6]];
  for (const [dx, dy] of dots) {
    ctx.beginPath(); ctx.ellipse(bx + dx, by + dy * (h / 46), 7, 3.5, dx * 0.01, 0, 7); ctx.fill();
  }
  ctx.restore();
}

// ---------- steam wisps above a bowl ----------
function drawSteam(x, y, t, cx, cy, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  ctx.strokeStyle = 'rgba(248,246,240,0.55)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let k = 0; k < 3; k++) {
    const ox = (k - 1) * 34, ph = t * 0.9 + k * 2.1;
    ctx.beginPath();
    ctx.moveTo(x + ox - cx, y + cy);
    ctx.quadraticCurveTo(x + ox + Math.sin(ph) * 14 - cx, y - 45 + cy, x + ox + Math.sin(ph + 1.2) * 20 - cx, y - 90 + cy);
    ctx.stroke();
  }
  ctx.restore();
}

// ---------- the two bowls, painted in 0.8–3.0 s ----------
function drawBowls(t, cx, cy) {
  const p = ss(seg(t, 0.8, 3.0)); if (p <= 0) return;
  ctx.save();
  const topY = 1920 - (1920 - 1150) * p;
  ctx.beginPath(); ctx.rect(0, topY, W, H - topY); ctx.clip();
  // empty bowl (left) + its filling rice
  drawBowl(330, 1400, cx, cy);
  drawRiceMound(330, 1400, cx, cy, 46 * fillF(t), fillF(t));
  // full bowl (right) + amber rice mound
  drawBowl(750, 1400, cx, cy);
  drawRiceMound(750, 1400, cx, cy, 46, 1);
  ctx.restore();
  // steam: full bowl always; refilled bowl after it fills
  drawSteam(750, 1330, t, cx, cy, 0.5 + 0.2 * Math.sin(t * 0.7));
  drawSteam(330, 1330, t, cx, cy, fillF(t) * 0.45);
}

// ---------- rice sack with scoop, spoon, apple, chopsticks, napkin ----------
function drawProps(t, cx, cy) {
  const p = ss(seg(t, 1.6, 3.4)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  // rice sack, back-left on the table
  const sx = 130 - cx, sy = 1180 + cy;
  ctx.fillStyle = rgba(PAL.sack, .97);
  ctx.beginPath();
  ctx.moveTo(sx - 70, sy + 130); ctx.lineTo(sx - 78, sy + 40);
  ctx.quadraticCurveTo(sx - 60, sy - 10, sx, sy - 14);
  ctx.quadraticCurveTo(sx + 60, sy - 10, sx + 78, sy + 40);
  ctx.lineTo(sx + 70, sy + 130);
  ctx.closePath(); ctx.fill();
  // sack tie + fold
  ctx.fillStyle = rgba(PAL.sackTie, .95);
  ctx.fillRect(sx - 34, sy - 6, 68, 10);
  // gathered folds so the sack reads as cloth, not a bun
  ctx.strokeStyle = 'rgba(138,106,66,0.55)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(sx - 30, sy + 20); ctx.quadraticCurveTo(sx - 38, sy + 70, sx - 30, sy + 120); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(sx + 30, sy + 20); ctx.quadraticCurveTo(sx + 38, sy + 70, sx + 30, sy + 120); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(sx, sy + 16); ctx.lineTo(sx, sy + 120); ctx.stroke();
  ctx.fillStyle = rgba(PAL.sackDark, .9);
  ctx.beginPath(); ctx.ellipse(sx, sy + 130, 70, 10, 0, 0, 7); ctx.fill();
  // scoop leaning on the sack
  ctx.strokeStyle = rgba(PAL.spoonDark, .95); ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(sx + 46, sy + 10); ctx.lineTo(sx + 96, sy - 52); ctx.stroke();
  ctx.fillStyle = rgba(PAL.spoonWood, .97);
  ctx.beginPath(); ctx.ellipse(sx + 104, sy - 60, 16, 12, 0.6, 0, 7); ctx.fill();
  // wooden spoon lying between the bowls
  ctx.save(); ctx.translate(540 - cx, 1520 + cy); ctx.rotate(0.5);
  ctx.fillStyle = rgba(PAL.spoonWood, .97);
  roundRect(-70, -7, 120, 14, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(62, 0, 26, 15, 0, 0, 7); ctx.fill();
  ctx.restore();
  // red apple, right of the full bowl
  const ax = 950 - cx, ay = 1420 + cy;
  const ag = ctx.createRadialGradient(ax - 12, ay - 14, 6, ax, ay, 46);
  ag.addColorStop(0, rgba(PAL.appleLite, .97));
  ag.addColorStop(.6, rgba(PAL.apple, .97));
  ag.addColorStop(1, rgba(PAL.appleDark, .97));
  ctx.fillStyle = ag;
  ctx.beginPath(); ctx.arc(ax, ay, 42, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.appleDark, .9);
  ctx.beginPath(); ctx.ellipse(ax, ay + 38, 20, 6, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.sackTie, .95); ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(ax, ay - 40); ctx.quadraticCurveTo(ax + 4, ay - 56, ax + 12, ay - 58); ctx.stroke();
  // chopsticks below the bowls
  ctx.strokeStyle = rgba(PAL.spoonDark, .95); ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(390 - cx, 1568 + cy); ctx.lineTo(690 - cx, 1552 + cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(390 - cx, 1592 + cy); ctx.lineTo(690 - cx, 1578 + cy); ctx.stroke();
  // folded napkin, clear of the bowl, left of the chopsticks
  ctx.fillStyle = 'rgba(240,234,220,0.95)';
  ctx.beginPath();
  ctx.moveTo(90 - cx, 1560 + cy); ctx.lineTo(170 - cx, 1530 + cy);
  ctx.lineTo(186 - cx, 1560 + cy); ctx.lineTo(106 - cx, 1590 + cy);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(180,168,140,0.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(98 - cx, 1558 + cy); ctx.lineTo(168 - cx, 1536 + cy); ctx.stroke();
  ctx.restore();
}

// ---------- hand + scoop pouring rice into the empty bowl, 30–48 s ----------
function drawHand(t, cx, cy) {
  const f = handF(t); if (f <= 0) return;
  ctx.save(); ctx.globalAlpha = f;
  // forearm reaching in from the left edge, above the rice sack
  ctx.strokeStyle = 'rgba(232,196,160,0.97)'; ctx.lineWidth = 50; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-10 - cx, 1085 + cy); ctx.lineTo(300 - cx, 1175 + cy); ctx.stroke();
  // hand: palm + finger bumps gripping the scoop handle
  ctx.fillStyle = 'rgba(232,196,160,0.97)';
  ctx.beginPath(); ctx.ellipse(322 - cx, 1180 + cy, 32, 24, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(306 - cx, 1198 + cy, 11, 16, 0.3, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(330 - cx, 1202 + cy, 11, 16, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(352 - cx, 1196 + cy, 11, 15, -0.3, 0, 7); ctx.fill();
  // scoop: tilted bowl + handle up to the hand
  ctx.save(); ctx.translate(345 - cx, 1235 + cy); ctx.rotate(0.5);
  ctx.fillStyle = rgba(PAL.spoonWood, .97);
  ctx.beginPath(); ctx.ellipse(0, 0, 40, 24, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.rice, .97);
  ctx.beginPath(); ctx.ellipse(0, -4, 30, 14, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.spoonDark, .95); ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(-6, -72); ctx.stroke();
  ctx.restore();
  ctx.restore();
  // falling grains, 32–44 s: a stream from the scoop tip into the empty bowl
  const pf = seg(t, 32, 32.4) * (1 - seg(t, 43.6, 44)); if (pf > 0) {
    ctx.save(); ctx.globalAlpha = pf * 0.9;
    ctx.fillStyle = rgba(PAL.riceLite, .95);
    for (const g of GRAINS) {
      const dy = ((t * 320 + g.ph * 40) % 110);
      ctx.beginPath(); ctx.arc(352 + g.dx * 0.4 - cx, 1262 + dy + cy, g.r, 0, 7); ctx.fill();
    }
    // a thin grain stream
    ctx.strokeStyle = 'rgba(217,154,58,0.7)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(352 - cx, 1262 + cy); ctx.lineTo(340 - cx, 1372 + cy); ctx.stroke();
    ctx.restore();
  }
}

// ---------- dust motes drifting in the window light (foreground) ----------
function drawFg(t, cx, cy) {
  ctx.save();
  for (const m of MOTES) {
    const mx = m.x + Math.sin(t * 0.2 + m.ph) * 14 - cx * 1.4;
    const my = m.y + ((t * m.sp) % 60) - 30 + cy * 1.4;
    const a = 0.25 + 0.25 * Math.sin(t * 1.1 + m.ph);
    ctx.globalAlpha = Math.max(0, a);
    ctx.fillStyle = '#f4ead6';
    ctx.beginPath(); ctx.arc(mx, my, m.r, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- mono label: HUNGER KEEPS YOU REACHING, 31–40.5 s ----------
// Clear wall band at y 700, above the notes, clear of the window (top-right)
// and the bowls (y 1400).
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 31.0, 32.0)) * (1 - ss(seg(t, 39.5, 40.5))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba('#f6ead6', .9); ctx.shadowBlur = 8;
  ctx.fillText('HUNGER KEEPS YOU REACHING', 540 - cx, 700 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in DARK ink (light ground), max 4 ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba('#f6ead6', .9); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || PAL.note, (o.a ?? .95)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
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
  note(t, 7.0, 14.0, 300 - cx, 1370 + cy, 60, 1330, 'hunger is the empty bowl', { align: 'left', bend: 20, size: 28 });
  note(t, 14.0, 21.0, 780 - cx, 1370 + cy, 1020, 1240, 'the bowl was once empty too', { align: 'right', bend: 40, size: 28 });
  note(t, 20.0, 27.0, 800 - cx, 1320 + cy, 1020, 980, 'a gift, not a guarantee', { align: 'right', bend: 30 });
  note(t, 34.0, 41.0, 330 - cx, 1180 + cy, 60, 1000, 'reach for the next bowl', { align: 'left', bend: 30 });
}

// ---------- per-word subtitles: DARK ink on a light halo ----------
// The subtitle zone sits over the warm wood table, so a translucent
// light band sits behind the text (light ground, dark ink — film 20 lesson).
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
  ctx.fillStyle = 'rgba(246,242,232,0.72)';
  roundRect(60, y0 - 52, 960, bandH, 18); ctx.fill();
  ctx.shadowColor = rgba('#f6ead6', .9); ctx.shadowBlur = 10;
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
  drawBowls(t, cx, cy);
  drawProps(t, cx, cy);
  drawHand(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
