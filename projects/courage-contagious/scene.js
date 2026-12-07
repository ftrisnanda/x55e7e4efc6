// Courage Is Contagious — film 31 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE row of candles on a wooden table, tracked the whole film.
// One lit candle in the centre, its flame passed one by one to unlit
// candles until the whole row glows. The passing flame is the idea in one
// image: courage spreads like light — shared, never spent — and it starts
// with the first one who dares to shine.
// Palette: dark evening room — deep indigo-blue darkness, warm cream table;
// the ONLY strong light is the candle flames — one amber flame at first,
// then more and more glowing. No gold wash, no garden.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: dark wall + night window + stars
// + moon + table + seven candles + taper hand + matchbox.
// LESSON from film 8: mid-layer parallax (0.55) shifts objects toward centre
// — objects beside the focus live on the MAIN layer (or much wider world-x).
// Camera nearly fixed. DARK FILM: the wall is deep indigo and the table is
// dark wood, so subtitles, hand notes and end-card text are PALE ink over a
// dark halo (film 18/27's approach) — the inverse of film 26/30's light film.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 5.739, 'Look at this candle. One flame — and it is about to light another without losing any of its own.'],
  ['v02', 7.5, 5.007, 'That is how courage works. It does not run out when you share it. It multiplies.'],
  ['v03', 14.5, 6.581, 'You think you have to be brave alone. But the first person to stand makes it easier for the next one to stand.'],
  ['v04', 23.0, 6.176, 'Your brave step is permission. Someone in the dark is watching you, waiting for one small sign.'],
  ['v05', 31.0, 5.156, 'So light your candle first. Speak up, step forward — and watch the room change.'],
  ['v06', 38.0, 6.302, 'One flame becomes two. Two become four. Soon the whole room is glowing — and it started with you.'],
  ['v07', 45.5, 6.777, 'Courage is not the absence of fear. It is deciding to shine anyway, so others can find their light too.'],
  ['v08', 53.0, 1.429, 'Courage is contagious.'],
];
window.VO = VO;
// Match strikes ~1 s and lights the centre candle. The taper hand appears
// ~11 s and lights the other candles one by one: 14 / 20 / 26 / 32 / 38 / 44 s.
// End card ~52.5 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 1.0, type: 'match' },
  { t: 2.0, type: 'catch' },
  { t: 8.5, type: 'pencil' },
  { t: 14.0, type: 'whoosh' },
  { t: 20.0, type: 'whoosh' },
  { t: 23.0, type: 'pencil' },
  { t: 26.0, type: 'whoosh' },
  { t: 31.0, type: 'pencil' },
  { t: 32.0, type: 'whoosh' },
  { t: 38.0, type: 'whoosh' },
  { t: 44.0, type: 'whoosh' },
  { t: 45.5, type: 'pencil' },
  { t: 58.5, type: 'page' },
];
// candle centres (x), heights, and the second each one lights.
// idx 3 (centre, x 540) is lit by the match at ~1 s; the taper lights the rest.
const CX = [180, 300, 420, 540, 660, 780, 900];
const CH = [180, 220, 160, 200, 170, 210, 150];
const LIGHTS = [44, 32, 20, 1, 14, 26, 38];
// taper hand waypoints: [time, target candle index] — the hand travels to
// each candle about a second before its lighting time, then moves on.
const WAY = [[11, 3], [13, 4], [19, 2], [25, 5], [31, 1], [37, 6], [43, 0]];

// ---------- palette: dark evening room — indigo wall, amber flames ----------
const PAL = {
  wallTop: '#1b2138', wallLow: '#141828',
  skyTop: '#0e1226', skyLow: '#1a2038',
  moon: '#e8e2c8', moonGlow: '#d8d2b8',
  star: '#f2e9d8',
  tableTop: '#6e5232', tableLow: '#4a3520',
  floorTop: '#4a3520', floorLow: '#2e2114',
  frame: '#3a2a18', frameDark: '#2a1e10', frameLite: '#5a4632',
  wax: '#f2e6c8', waxShade: '#d8c8a0', waxDark: '#b8a888',
  flame: '#f2a63a', flameCore: '#ffd98a', flameDeep: '#e8641e',
  glow: '#f2a63a',
  matchbox: '#8a3a2a', matchHead: '#c33a2a',
  sleeve: '#a05a3a',           // warm rust — distinct from the indigo wall
  skin: '#e8b89a', skinDark: '#d19a76',
  taperWax: '#f7ecd2',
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

// ---------- world: the row of candles, built once ----------
const MOTES = [];
const STARS = [];
function build() {
  withSeed(31, () => {
    for (let i = 0; i < 8; i++) MOTES.push({ x: rnd(200, 880), y: rnd(950, 1150), r: rnd(1.5, 3.5), ph: rnd(0, 6.28), sp: rnd(8, 16) });
    for (let i = 0; i < 7; i++) STARS.push({ x: rnd(800, 1000), y: rnd(110, 420), r: rnd(1.5, 3), ph: rnd(0, 6.28) });
  });
  window.PL_COUNTS = { far: 11, mid: 0, main: 25, fg: 1, motes: 8, notes: 4, mono: 1, totalObjects: 50 };
}

// ---------- wall, floor, table, window ----------
// Deep indigo wall full frame. Dark window top-right (780–1020, 90–480) with
// night sky, a pale moon and twinkling stars. Wooden table from y 1150 to
// y 1560, full width. Dark wood floor from y 1560.
function drawWall(t, cx, cy) {
  const wg = ctx.createLinearGradient(0, 0, 0, 1150);
  wg.addColorStop(0, rgba(PAL.wallTop, .97));
  wg.addColorStop(1, rgba(PAL.wallLow, .97));
  ctx.fillStyle = wg; ctx.fillRect(0, 0, W, 1150);
  // the warm glow of the candles washes up the wall, growing as more light
  const lit = LIGHTS.filter(tt => t >= tt).length;
  if (lit > 0) {
    const wash = ctx.createRadialGradient(540 - cx, 1050 + cy, 10, 540 - cx, 1050 + cy, 720);
    wash.addColorStop(0, `rgba(242,166,58,${(0.05 * lit).toFixed(3)})`);
    wash.addColorStop(1, 'rgba(242,166,58,0)');
    ctx.fillStyle = wash; ctx.fillRect(0, 300, W, 850);
  }
  // wooden table from y 1150 to y 1560
  const dg = ctx.createLinearGradient(0, 1150, 0, 1560);
  dg.addColorStop(0, rgba(PAL.tableTop, .97));
  dg.addColorStop(1, rgba(PAL.tableLow, .97));
  ctx.fillStyle = dg; ctx.fillRect(0, 1150, W, 410);
  // table front edge
  ctx.fillStyle = 'rgba(42,30,16,0.55)';
  ctx.fillRect(0, 1556, W, 8);
  // table plank seams
  ctx.strokeStyle = 'rgba(42,30,16,0.35)'; ctx.lineWidth = 3;
  for (const py of [1280, 1410]) {
    ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(W, py); ctx.stroke();
  }
  // warm candlelight pooling on the table top, growing with the lit count
  if (lit > 0) {
    const pool = ctx.createRadialGradient(540 - cx, 1150 + cy, 10, 540 - cx, 1150 + cy, 520);
    pool.addColorStop(0, `rgba(242,166,58,${(0.04 * lit).toFixed(3)})`);
    pool.addColorStop(1, 'rgba(242,166,58,0)');
    ctx.fillStyle = pool; ctx.fillRect(0, 1150, W, 410);
  }
  // dark wood floor from y 1560
  const fg = ctx.createLinearGradient(0, 1560, 0, H);
  fg.addColorStop(0, rgba(PAL.floorTop, .97));
  fg.addColorStop(1, rgba(PAL.floorLow, .97));
  ctx.fillStyle = fg; ctx.fillRect(0, 1560, W, H - 1560);
  // floor plank seams
  ctx.strokeStyle = 'rgba(42,30,16,0.35)'; ctx.lineWidth = 3;
  for (const py of [1680, 1800]) {
    ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(W, py); ctx.stroke();
  }
  drawWindow(t, cx, cy);
}
function drawWindow(t, cx, cy) {
  const WX = 780 - cx * .25, WY = 90 + cy * .25, WW = 240, WH = 390;
  ctx.save();
  ctx.beginPath(); ctx.rect(WX + 10, WY + 10, WW - 20, WH - 20); ctx.clip();
  const sg = ctx.createLinearGradient(0, WY, 0, WY + WH);
  sg.addColorStop(0, rgba(PAL.skyTop, .97));
  sg.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(WX, WY, WW, WH);
  // pale moon, upper right of the window, with a soft halo
  const MX = 940 - cx * .25, MY = 180 + cy * .25;
  const halo = ctx.createRadialGradient(MX, MY, 8, MX, MY, 90);
  halo.addColorStop(0, 'rgba(232,226,200,0.35)');
  halo.addColorStop(1, 'rgba(232,226,200,0)');
  ctx.fillStyle = halo; ctx.fillRect(MX - 100, MY - 100, 200, 200);
  ctx.fillStyle = rgba(PAL.moon, .95);
  ctx.beginPath(); ctx.arc(MX, MY, 32, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.moonGlow, .7);
  ctx.beginPath(); ctx.arc(MX - 10, MY - 8, 8, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(MX + 12, MY + 10, 5, 0, 7); ctx.fill();
  // seven stars, twinkling slowly
  for (const s of STARS) {
    const a = 0.45 + 0.45 * Math.sin(t * 1.4 + s.ph);
    ctx.globalAlpha = Math.max(0.1, a);
    ctx.fillStyle = PAL.star;
    ctx.beginPath(); ctx.arc(s.x - cx * .25, s.y + cy * .25, s.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.restore();
  // window frame: outer + mullions
  ctx.fillStyle = rgba(PAL.frame, .97);
  ctx.fillRect(WX, WY, WW, 12); ctx.fillRect(WX, WY + WH - 12, WW, 12);
  ctx.fillRect(WX, WY, 12, WH); ctx.fillRect(WX + WW - 12, WY, 12, WH);
  ctx.fillRect(WX + WW / 2 - 6, WY, 12, WH);
  ctx.fillRect(WX, WY + WH / 2 - 6, WW, 12);
  // sill
  ctx.fillStyle = rgba(PAL.frameDark, .95);
  ctx.fillRect(WX - 12, WY + WH, WW + 24, 16);
}

// ---------- one candle flame: teardrop, flickering ----------
function drawFlame(x, y, s, t, ph) {
  // x, y = wick tip (flame base); s = size scale
  const fl = s * (1 + 0.07 * Math.sin(t * 7 + ph) + 0.05 * Math.sin(t * 13 + ph * 2));
  const sway = 3 * Math.sin(t * 5 + ph);
  const fx = x + sway;
  // warm glow around the flame
  const glow = ctx.createRadialGradient(fx, y - 30 * fl, 4, fx, y - 30 * fl, 170 * fl);
  glow.addColorStop(0, `rgba(242,166,58,${(0.30).toFixed(3)})`);
  glow.addColorStop(1, 'rgba(242,166,58,0)');
  ctx.fillStyle = glow; ctx.fillRect(fx - 180, y - 200, 360, 360);
  // outer amber teardrop
  ctx.fillStyle = rgba(PAL.flame, .95);
  ctx.beginPath();
  ctx.moveTo(fx, y - 64 * fl);
  ctx.bezierCurveTo(fx + 20 * fl, y - 30 * fl, fx + 16 * fl, y - 2 * fl, fx, y);
  ctx.bezierCurveTo(fx - 16 * fl, y - 2 * fl, fx - 20 * fl, y - 30 * fl, fx, y - 64 * fl);
  ctx.fill();
  // deep orange base
  ctx.fillStyle = rgba(PAL.flameDeep, .9);
  ctx.beginPath();
  ctx.ellipse(fx, y - 8 * fl, 12 * fl, 10 * fl, 0, 0, 7);
  ctx.fill();
  // pale core
  ctx.fillStyle = rgba(PAL.flameCore, .95);
  ctx.beginPath();
  ctx.moveTo(fx, y - 38 * fl);
  ctx.bezierCurveTo(fx + 10 * fl, y - 18 * fl, fx + 8 * fl, y - 2 * fl, fx, y);
  ctx.bezierCurveTo(fx - 8 * fl, y - 2 * fl, fx - 10 * fl, y - 18 * fl, fx, y - 38 * fl);
  ctx.fill();
}

// ---------- the seven candles in a row ----------
// Each candle paints in 1–3 s; its flame ignites at its LIGHTS time with a
// quick scale-in, then flickers for the rest of the film.
function drawCandles(t, cx, cy) {
  const p = ss(seg(t, 1.0, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  for (let i = 0; i < 7; i++) {
    const X = CX[i] - cx, Hh = CH[i], Y0 = 1150 + cy; // base on the table top
    // wax body: cream, slightly tapered, with a soft gradient
    const wg = ctx.createLinearGradient(X - 28, 0, X + 28, 0);
    wg.addColorStop(0, rgba(PAL.waxShade, .97));
    wg.addColorStop(0.5, rgba(PAL.wax, .97));
    wg.addColorStop(1, rgba(PAL.waxShade, .97));
    ctx.fillStyle = wg;
    ctx.beginPath();
    ctx.moveTo(X - 28, Y0);
    ctx.lineTo(X - 26, Y0 - Hh);
    ctx.quadraticCurveTo(X, Y0 - Hh - 10, X + 26, Y0 - Hh);
    ctx.lineTo(X + 28, Y0);
    ctx.closePath(); ctx.fill();
    // wax drips near the top, subtle — a shade lighter than the wax, not spots
    ctx.fillStyle = rgba(PAL.waxShade, .85);
    ctx.beginPath(); ctx.ellipse(X - 18, Y0 - Hh + 26, 7, 16, 0.15, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(X + 20, Y0 - Hh + 40, 5, 12, -0.1, 0, 7); ctx.fill();
    // wick
    ctx.strokeStyle = 'rgba(43,37,32,0.95)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(X, Y0 - Hh - 8); ctx.lineTo(X + 2, Y0 - Hh - 18); ctx.stroke();
    // flame, once lit
    const fp = ss(seg(t, LIGHTS[i], LIGHTS[i] + 0.6));
    if (fp > 0) {
      ctx.save(); ctx.globalAlpha = p * fp;
      drawFlame(X + 2, Y0 - Hh - 18, 1.0, t, i * 1.7);
      ctx.restore();
    }
  }
  ctx.restore();
}

// ---------- the match: strikes at ~1 s and lights the centre candle ----------
// A matchstick near the centre wick, with a spark burst that fades by 2.5 s.
function drawMatch(t, cx, cy) {
  const mp = ss(seg(t, 0.8, 1.2)) * (1 - ss(seg(t, 2.2, 2.8))); if (mp <= 0) return;
  ctx.save(); ctx.globalAlpha = mp;
  const X = CX[3] - cx, Y = 1150 - CH[3] - 18 + cy;
  // matchstick, angled toward the wick
  ctx.save(); ctx.translate(X + 46, Y + 30); ctx.rotate(-0.7);
  ctx.fillStyle = 'rgba(210,170,110,0.97)';
  ctx.fillRect(-34, -3, 62, 6);
  ctx.fillStyle = rgba(PAL.matchHead, .97);
  ctx.beginPath(); ctx.arc(30, 0, 7, 0, 7); ctx.fill();
  ctx.restore();
  // spark burst at the match head
  const sp = 1 - seg(t, 1.4, 2.4);
  if (sp > 0) {
    const sg = ctx.createRadialGradient(X + 30, Y + 8, 2, X + 30, Y + 8, 60);
    sg.addColorStop(0, `rgba(255,217,138,${(0.8 * sp).toFixed(3)})`);
    sg.addColorStop(1, 'rgba(255,217,138,0)');
    ctx.fillStyle = sg; ctx.fillRect(X - 40, Y - 60, 140, 140);
    ctx.strokeStyle = `rgba(255,217,138,${(0.9 * sp).toFixed(3)})`; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    for (let k = 0; k < 6; k++) {
      const a = k * 1.05 + 0.4;
      ctx.beginPath();
      ctx.moveTo(X + 30 + Math.cos(a) * 8, Y + 8 + Math.sin(a) * 8);
      ctx.lineTo(X + 30 + Math.cos(a) * (22 + 10 * sp), Y + 8 + Math.sin(a) * (22 + 10 * sp));
      ctx.stroke();
    }
  }
  ctx.restore();
}

// ---------- the matchbox on the table, left edge ----------
// ---------- the matchbox on the table, left edge ----------
function drawMatchbox(t, cx, cy) {
  const p = ss(seg(t, 1.4, 3.2)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const X = 60 - cx, Y = 1180 + cy;
  ctx.fillStyle = rgba(PAL.matchbox, .97);
  ctx.fillRect(X, Y, 120, 70);
  ctx.fillStyle = rgba(PAL.wax, .9);
  ctx.fillRect(X + 10, Y + 12, 100, 46);
  ctx.fillStyle = rgba(PAL.matchHead, .95);
  ctx.fillRect(X + 22, Y + 26, 76, 6);
  ctx.fillRect(X + 22, Y + 38, 56, 6);
  // one match lying beside the box
  ctx.save(); ctx.translate(X + 60, Y + 92); ctx.rotate(0.12);
  ctx.fillStyle = 'rgba(210,170,110,0.97)';
  ctx.fillRect(-40, -3, 80, 6);
  ctx.fillStyle = rgba(PAL.matchHead, .97);
  ctx.beginPath(); ctx.arc(42, 0, 6, 0, 7); ctx.fill();
  ctx.restore();
  ctx.restore();
}

// ---------- the hand: forearm from the left edge, carrying a lit taper ----------
// The hand travels between waypoints, arriving at each candle about a second
// before its LIGHTS time. The taper tip lands on the target wick.
function handPos(t) {
  if (t < WAY[0][0]) return null;
  for (let k = 0; k < WAY.length - 1; k++) {
    const [t0, i0] = WAY[k], [t1, i1] = WAY[k + 1];
    if (t >= t0 && t <= t1) {
      const u = eio(seg(t, t0, t1));
      const x = CX[i0] + (CX[i1] - CX[i0]) * u;
      const y = (1150 - CH[i0]) + ((1150 - CH[i1]) - (1150 - CH[i0])) * u;
      return { x, y };
    }
  }
  const [tl, il] = WAY[WAY.length - 1];
  if (t > tl) return { x: CX[il], y: 1150 - CH[il] };
  return null;
}
function drawHand(t, cx, cy) {
  const hp = ss(seg(t, 11, 11.8)) * (1 - ss(seg(t, 45.5, 47))); if (hp <= 0) return;
  const pos = handPos(t); if (!pos) return;
  ctx.save(); ctx.globalAlpha = hp;
  // the taper tip must land on the target wick: palm sits down-left of it.
  // The taper is drawn at rotate(-0.75) from the palm, length 118, so its
  // tip lands at (PX + 88.4, PY - 92.3) — put the palm at (TX - 88, TY + 92).
  const TX = pos.x - cx, TY = pos.y + cy; // wick top of the target candle
  const PX = TX - 88, PY = TY + 92;       // palm centre
  // forearm from the left edge, low and clear of the subtitle band — the
  // sleeve is warm rust so it reads against the dark indigo wall
  ctx.fillStyle = rgba(PAL.sleeve, .97);
  ctx.beginPath();
  ctx.moveTo(-20, PY - 30); ctx.lineTo(PX - 28, PY - 30);
  ctx.lineTo(PX - 28, PY + 30); ctx.lineTo(-20, PY + 30);
  ctx.closePath(); ctx.fill();
  // cuff at the wrist
  ctx.fillStyle = rgba(PAL.wax, .97);
  ctx.fillRect(PX - 36, PY - 30, 12, 60);
  // palm
  ctx.fillStyle = rgba(PAL.skin, .97);
  ctx.beginPath(); ctx.ellipse(PX, PY, 34, 26, 0.2, 0, 7); ctx.fill();
  // the taper: a thin lit candle held up-right from the palm, tip on the wick.
  // rotate(+0.75) sends the tip up-RIGHT to (PX + 88.4, PY - 92.3), which is
  // where drawFlame below puts the taper flame — rotate(-0.75) would send
  // the tip up-left and leave the flame floating detached from the stick.
  ctx.save(); ctx.translate(PX + 8, PY - 6); ctx.rotate(0.75);
  ctx.fillStyle = rgba(PAL.taperWax, .97);
  ctx.fillRect(-4, -118, 9, 118);
  ctx.fillStyle = rgba(PAL.waxShade, .9);
  ctx.fillRect(5, -118, 3, 118);
  // taper flame at the tip
  ctx.restore();
  const tipX = PX + 8 + Math.sin(0.75) * 118, tipY = PY - 6 - Math.cos(0.75) * 118;
  drawFlame(tipX, tipY, 0.62, t, 3.3);
  // fingers wrapped around the taper, as short capsules
  ctx.save(); ctx.translate(PX + 14, PY - 14); ctx.rotate(0.5);
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = rgba(PAL.skin, .97);
    roundRect(0, -18 + i * 11, 28 - i * 2, 9, 4.5); ctx.fill();
  }
  ctx.restore();
  // thumb below
  ctx.fillStyle = rgba(PAL.skin, .97);
  ctx.beginPath(); ctx.ellipse(PX + 20, PY + 22, 13, 8, 0.5, 0, 7); ctx.fill();
  ctx.restore();
}

// ---------- embers drifting up from the candlelight (foreground) ----------
// ---------- embers drifting up from the candlelight (foreground) ----------
function drawFg(t, cx, cy) {
  ctx.save();
  for (const m of MOTES) {
    const mx = m.x + Math.sin(t * 0.2 + m.ph) * 14 - cx * 1.4;
    const my = 1150 - ((t * m.sp + m.y) % 220) + cy * 1.4;
    const a = 0.3 + 0.3 * Math.sin(t * 1.1 + m.ph);
    ctx.globalAlpha = Math.max(0, a);
    ctx.fillStyle = '#ffb347';
    ctx.beginPath(); ctx.arc(mx, my, m.r, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- mono label: LIGHT PASSES ON, 31–38 s ----------
// Clear dark wall band at y 600, above the candles (flames start y ~930).
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 31.0, 32.0)) * (1 - ss(seg(t, 37.0, 38.0))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba('#0a0c18', .9); ctx.shadowBlur = 8;
  ctx.fillText('LIGHT PASSES ON', 540 - cx, 600 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in PALE ink (dark ground), max 4 ----------
// ---------- annotations: hand notes in PALE ink (dark ground), max 4 ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba('#0a0c18', .9); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || PAL.note, (o.a ?? .95)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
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
  note(t, 7.5, 12.5, 540 - cx, 930 + cy, 60, 660, 'one flame lights another', { align: 'left', bend: 40, size: 28 });
  note(t, 23.0, 29.2, 420 - cx, 950 + cy, 1020, 660, 'your step is permission', { align: 'right', bend: 40, size: 28 });
  note(t, 31.0, 36.2, 660 - cx, 940 + cy, 700, 1420, 'one becomes two, two become four', { align: 'left', bend: 30, size: 28 });
  note(t, 45.5, 52.3, 180 - cx, 930 + cy, 240, 1420, 'it started with you', { align: 'left', bend: 30, size: 28 });
}

// ---------- per-word subtitles: PALE ink on a dark halo ----------
// The subtitle zone sits over the dark wood floor, so a translucent dark
// band sits behind the text (dark ground, pale ink — film 18/27 lesson).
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
  drawWall(t, cx, cy);
  drawCandles(t, cx, cy);
  drawMatch(t, cx, cy);
  drawMatchbox(t, cx, cy);
  drawHand(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
