// Rest Is Part of the Work — film 7 of 40 (NEW DIRECTION, 7 Dec 2026)
// One quiet corner at dusk: ONE armchair by a window, ONE warm lamp beside it.
// The camera stays in the same corner for 60 s; the evening deepens around the
// chair — the lamp is lit, tea steams, the book is set face-down, the clock ticks
// late, rain touches the window, the moon rises. Rest is shown, not argued.
// Palette: dusk lavender + warm amber lamp light ONLY. No gold wash, no garden,
// no forest, no leaves. Technique is still Watercolor Brush (translucent strokes,
// dry-brush, hand notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: ~37 named objects + rain streaks.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 3.555, 'Put the work down for tonight. You are not quitting, you are resting.'],
  ['v02', 5.0, 4.535, 'Your body is not a machine. It does not grow stronger by never stopping.'],
  ['v03', 11.0, 4.906, 'While you sleep, your mind quietly files away everything you learned and lived today.'],
  ['v04', 17.5, 4.122, 'While you sit still, your muscles rebuild, stronger than they were before.'],
  ['v05', 23.0, 5.611, 'Even the strongest people you admire close their eyes at night, breathe out, and let go.'],
  ['v06', 30.5, 4.461, 'Rest is not the opposite of the work. Rest is where the work takes hold.'],
  ['v07', 37.0, 4.796, 'So tonight, let the lamp stay warm, let the book wait, and let yourself breathe.'],
  ['v08', 49.0, 3.648, 'Rest is part of the work. Tomorrow, you come back sharper.'],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 5.5, type: 'pencil' }, { t: 10.0, type: 'brush', d: 2.0 },
  { t: 12.0, type: 'pencil' }, { t: 17.0, type: 'brush', d: 2.0 },
  { t: 19.8, type: 'brush', d: 2.0 }, { t: 23.0, type: 'brush', d: 2.0 },
  { t: 25.0, type: 'pencil' }, { t: 30.0, type: 'brush', d: 2.0 },
  { t: 38.0, type: 'brush', d: 2.4 },
  { t: 42.0, type: 'pencil' }, { t: 44.0, type: 'pour' }, { t: 58.5, type: 'page' },
];

// ---------- palette: dusk lavender + ONE warm lamp ----------
const DUSK = {
  skyTop: '#7a68a8', skyMid: '#6b5b95', skyBot: '#4a3f6b',
  wall: '#5d4f83', wallEdge: '#6e5f9c', wallLow: '#4c4070',
  floor: '#332a52', floorEdge: '#453a68',
  rug: '#4c3f73', rugEdge: '#5f5190',
  chair: '#7e6aa8', chairDark: '#6a5690', chairEdge: '#8d78b8', wood: '#4a3560',
  blanket: '#d9cfee', blanketEdge: '#b7a8d8',
  book: '#8a5a6e', bookPage: '#e8ddc8', cushion: '#c9b8e0',
  warm: '#ffb347', warmDeep: '#e8893c', warmCore: '#ffcf6e',
  rain: '#b9aed6', cloud: '#5a4d85', moon: '#e8e2f2',
  cream: '#f5ead6', note: '#efe3c8', mono: '#c9bfe0',
};
const RAIN_ON = t => ss(seg(t, 22, 26)); // rain touches the window from ~22 s

// ---------- camera: slow drift in one fixed corner ----------
const LAY = {
  far: { par: .25, gy: 700, alpha: .95 },
  mid: { par: .55, gy: 900, alpha: .97 },
  main: { par: 1, gy: 1500, alpha: 1 },
  fg: { par: 1.4, gy: 1920, alpha: 1 },
};
const camXf = monotone([[0, 0], [20, 15], [40, -12], [60, 6]]);
const camYf = t => 5 * eio(seg(t, 0, 60));
const lx = (l, wx, cx) => 540 + (wx - 540) * LAY[l].par - cx * LAY[l].par;

// ---------- world: stroke lists built once, painted in over time ----------
const OBJ = {};
const STARS = [], CLOUDS = [];
function S(list, pts, w, col, o = {}) { list.push(mk(pts, w, col, o)); return list; }
function addObj(name, lay, wx, gy, t0, t1, buildFn) {
  const list = []; buildFn(list);
  OBJ[name] = { list, lay, wx, gy, t0, t1 };
  return OBJ[name];
}
function drawObj(name, t, cx, cy) {
  const o = OBJ[name]; if (!o) return;
  const p = ss(seg(t, o.t0, o.t1)); if (p <= 0) return;
  const X = lx(o.lay, o.wx, cx), Y = o.gy + cy * LAY[o.lay].par;
  ctx.setTransform(1, 0, 0, 1, X, Y);
  ctx.globalAlpha = LAY[o.lay].alpha;
  drawList(ctx, o.list, p);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
}

function build() {
  // ---- far: dusk sky seen through the window (stars + clouds live in drawWindowSky) ----
  withSeed(5, () => {
    for (let i = 0; i < 14; i++) STARS.push({ x: rnd(600, 980), y: rnd(500, 900), r: rnd(1, 2.2), ph: rnd(0, 6.28) });
  });
  withSeed(9, () => {
    for (let i = 0; i < 2; i++) CLOUDS.push({ x: rnd(580, 900), y: rnd(540, 720), w: rnd(180, 300), sp: rnd(3, 6), ph: rnd(0, 6.28) });
  });
  // ---- mid: the window (upper right) — frame strokes; sky/glass drawn live ----
  addObj('window', 'mid', 780, 720, 0.6, 3.0, L => {
    S(L, qcurve(-230, -260, -230, 260, 0, 6), 10, DUSK.wallEdge, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(230, -260, 230, 260, 0, 6), 10, DUSK.wallEdge, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(-230, -260, 230, -260, 0, 4), 10, DUSK.wallEdge, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(-230, 260, 230, 260, 0, 4), 12, DUSK.wallEdge, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(0, -260, 0, 260, 0, 4), 7, DUSK.wallEdge, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-230, 0, 230, 0, 0, 4), 7, DUSK.wallEdge, { prof: 'even', nb: 0, a: .9 });
    // sill
    S(L, qcurve(-250, 268, 250, 268, 0, 4), 12, DUSK.wallEdge, { prof: 'even', nb: 0, a: .95 });
  });
  // ---- mid: curtains, drawn back at the window sides (soft lavender, never warm) ----
  addObj('curtains', 'mid', 780, 720, 1.0, 3.4, L => {
    for (const side of [-1, 1]) {
      for (let k = 0; k < 3; k++) {
        const x = side * (225 + k * 22);
        S(L, qcurve(x, -270, x + side * 14, 270, side * 10, 8), 26, k === 1 ? DUSK.wallLow : DUSK.wall, { prof: 'even', nb: 0, a: .55 });
      }
      S(L, qcurve(side * 215, -280, side * 215, 280, 0, 6), 6, DUSK.wallEdge, { prof: 'even', nb: 0, a: .8 });
    }
  });
  // ---- mid: wall clock (upper left), hands drawn live ----
  addObj('clock', 'mid', 250, 380, 0.8, 2.6, L => {
    // tick marks at 12/3/6/9 (the face itself is a filled circle, drawn live)
    for (const [x, y] of [[0, -72], [72, 0], [0, 72], [-72, 0]])
      S(L, qcurve(x - 6, y, x + 6, y, 0, 2), 4, DUSK.cream, { prof: 'even', nb: 0, a: .85 });
  });
  // ---- mid: small framed moon print on the wall ----
  addObj('picture', 'mid', 250, 760, 1.2, 3.2, L => {
    S(L, qcurve(-90, -110, 90, -110, 0, 4), 8, DUSK.wood, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-90, 110, 90, 110, 0, 4), 8, DUSK.wood, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-90, -110, -90, 110, 0, 4), 8, DUSK.wood, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(90, -110, 90, 110, 0, 4), 8, DUSK.wood, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-70, 60, 70, 60, 0, 4), 30, DUSK.wallLow, { prof: 'leaf', nb: 0, a: .6 });
    S(L, qcurve(-30, -55, -30, -62, 0, 2), 30, DUSK.moon, { prof: 'even', nb: 0, a: .85 });
  });
  // ---- main: THE ARMCHAIR ----
  addObj('chair', 'main', 540, 1500, 0.5, 3.0, L => {
    // back: solid wash (vertical broad strokes) so the chair reads as a chair
    for (let k = 0; k < 5; k++) S(L, qcurve(-220 + k * 110, -60, -220 + k * 110, -560, 0, 6), 74, DUSK.chair, { prof: 'even', nb: 0, a: .8 });
    for (let k = 0; k < 3; k++) S(L, qcurve(-235 + k * 8, -80 - k * 4, 235 - k * 8, -80 - k * 4, -170, 8), 46, DUSK.chair, { prof: 'leaf', nb: 0, a: .75 });
    S(L, qcurve(-250, -60, -250, -560, 0, 8), 10, DUSK.chairEdge, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(250, -60, 250, -560, 0, 8), 10, DUSK.chairEdge, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-250, -560, 250, -560, -40, 8), 10, DUSK.chairEdge, { prof: 'even', nb: 0, a: .9 });
    // arms
    for (const side of [-1, 1]) {
      S(L, qcurve(side * 250, -60, side * 250, -300, 0, 6), 34, DUSK.chairDark, { prof: 'leaf', nb: 0, a: .85 });
      S(L, qcurve(side * 250, -300, side * 210, -300, 0, 4), 8, DUSK.chairEdge, { prof: 'even', nb: 0, a: .9 });
    }
    // seat cushion
    S(L, qcurve(-225, -60, 225, -60, 0, 6), 60, DUSK.chairDark, { prof: 'leaf', nb: 0, a: .85 });
    // seat front edge: the line that says "this is a seat"
    S(L, qcurve(-235, -30, 235, -30, 0, 6), 8, DUSK.chairEdge, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(-225, -95, 225, -95, 0, 6), 6, DUSK.chairEdge, { prof: 'even', nb: 0, a: .8 });
    // wooden legs
    for (const x of [-215, 215]) S(L, qcurve(x, 0, x, 55, 0, 3), 14, DUSK.wood, { prof: 'even', nb: 0, a: .95 });
  });
  // ---- main: folded blanket over the chair's left arm (drape drawn live) ----
  addObj('blanket', 'main', 300, 1200, 1.0, 2.8, L => {
    S(L, qcurve(-45, -14, 45, -14, 0, 6), 26, DUSK.blanket, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-45, 14, 45, 14, 0, 6), 22, DUSK.blanketEdge, { prof: 'even', nb: 0, a: .9 });
  });
  // ---- main: cushion on the chair's right side (fill drawn live) ----
  addObj('cushion', 'main', 700, 1330, 1.1, 2.9, L => {
    S(L, qcurve(-54, -52, 54, -52, 0, 4), 6, DUSK.chairEdge, { prof: 'even', nb: 0, a: .8 });
    S(L, qcurve(-54, 12, 54, 12, 0, 4), 6, DUSK.chairEdge, { prof: 'even', nb: 0, a: .8 });
    S(L, qcurve(-54, -52, -54, 12, 0, 4), 6, DUSK.chairEdge, { prof: 'even', nb: 0, a: .8 });
    S(L, qcurve(54, -52, 54, 12, 0, 4), 6, DUSK.chairEdge, { prof: 'even', nb: 0, a: .8 });
  });
  // ---- main: open book, face-down on the seat (the book can wait) ----
  addObj('book', 'main', 480, 1360, 1.4, 3.4, L => {
    S(L, qcurve(-70, -18, 70, -18, 0, 4), 10, DUSK.book, { prof: 'leaf', nb: 0, a: .9 });
    S(L, qcurve(-70, 18, 70, 18, 0, 4), 10, DUSK.book, { prof: 'leaf', nb: 0, a: .9 });
    S(L, qcurve(-70, -18, -70, 18, 0, 3), 6, DUSK.book, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(70, -18, 70, 18, 0, 3), 6, DUSK.book, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-58, -12, 58, -12, 0, 4), 5, DUSK.bookPage, { prof: 'even', nb: 0, a: .85 });
    S(L, qcurve(-58, 12, 58, 12, 0, 4), 5, DUSK.bookPage, { prof: 'even', nb: 0, a: .85 });
    S(L, qcurve(0, -18, 0, 18, 0, 3), 4, DUSK.bookPage, { prof: 'even', nb: 0, a: .8 });
  });
  // ---- main: THE LAMP (right of the chair) — shade + stem strokes; glow drawn live ----
  addObj('lamp', 'main', 905, 1500, 0.7, 2.4, L => {
    S(L, qcurve(-55, 0, 55, 0, 0, 4), 12, DUSK.wood, { prof: 'leaf', nb: 0, a: .9 });
    S(L, qcurve(0, 0, 0, -260, 0, 6), 10, DUSK.wood, { prof: 'even', nb: 0, a: .95 });
    // shade: warm amber trapezoid
    S(L, [[-75, -260], [75, -260], [55, -400], [-55, -400]], 14, DUSK.warmDeep, { prof: 'leaf', nb: 0, a: .85 });
    S(L, qcurve(-75, -260, 75, -260, 0, 4), 8, DUSK.warm, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-55, -400, 55, -400, 0, 4), 8, DUSK.warmDeep, { prof: 'even', nb: 0, a: .9 });
  });
  // ---- main: side table (left) + tea cup ----
  addObj('table', 'main', 190, 1420, 0.9, 2.8, L => {
    S(L, qcurve(-95, -60, 95, -60, 0, 4), 14, DUSK.wood, { prof: 'leaf', nb: 0, a: .9 });
    S(L, qcurve(-70, -60, -70, 80, 0, 4), 10, DUSK.wood, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(70, -60, 70, 80, 0, 4), 10, DUSK.wood, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(-70, 80, 70, 80, 0, 3), 8, DUSK.wood, { prof: 'even', nb: 0, a: .9 });
  });
  addObj('cup', 'main', 190, 1360, 1.2, 3.0, L => {
    S(L, qcurve(-42, 0, 42, 0, 0, 3), 8, DUSK.bookPage, { prof: 'leaf', nb: 0, a: .85 });
    S(L, qcurve(-30, 0, -30, -34, 0, 3), 5, DUSK.cream, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(30, 0, 30, -34, 0, 3), 5, DUSK.cream, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-30, -34, 30, -34, 0, 3), 5, DUSK.cream, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(30, -24, 48, -24, 0, 3), 4, DUSK.cream, { prof: 'even', nb: 0, a: .85 });
    // tea surface
    S(L, qcurve(-24, -28, 24, -28, 0, 3), 4, '#c98a4a', { prof: 'even', nb: 0, a: .85 });
  });
  // ---- main: a small stack of books on the floor by the chair (fills drawn live) ----
  addObj('floorBooks', 'main', 850, 1620, 1.3, 3.2, L => {
    S(L, qcurve(-60, -8, -60, 8, 0, 2), 4, DUSK.bookPage, { prof: 'even', nb: 0, a: .8 });
  });
  // ---- fg: rug + slippers ----
  addObj('rug', 'fg', 540, 1750, 1.0, 3.0, L => {
    S(L, qcurve(-380, 0, 380, 0, 0, 6), 90, DUSK.rug, { prof: 'leaf', nb: 0, a: .7 });
    S(L, qcurve(-380, 60, 380, 60, 0, 6), 70, DUSK.rug, { prof: 'leaf', nb: 0, a: .7 });
    S(L, qcurve(-360, -30, 360, -30, 0, 6), 6, DUSK.rugEdge, { prof: 'even', nb: 0, a: .8 });
    S(L, qcurve(-360, 90, 360, 90, 0, 6), 6, DUSK.rugEdge, { prof: 'even', nb: 0, a: .8 });
  });
  addObj('slippers', 'fg', 540, 1760, 1.4, 3.4, L => {
    for (const [dx, dy] of [[-75, 0], [65, 28]]) {
      S(L, qcurve(dx - 45, dy + 8, dx + 45, dy - 8, -16, 6), 26, DUSK.blanketEdge, { prof: 'even', nb: 0, a: .9 });
      S(L, qcurve(dx - 24, dy - 2, dx + 24, dy - 10, -6, 3), 8, DUSK.blanket, { prof: 'even', nb: 0, a: .9 });
    }
  });
  window.PL_COUNTS = { far: 3, mid: 4, main: 8, fg: 2, clouds: 2, stars: 14, rain: 60, notes: 4, totalObjects: 37 };
}

// ---------- dusk wash: lavender over the warm paper, texture still showing ----------
function drawDusk(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, rgba(DUSK.skyTop, .9)); g.addColorStop(.45, rgba(DUSK.wall, .93)); g.addColorStop(.8, rgba(DUSK.floor, .95)); g.addColorStop(1, rgba(DUSK.floor, .96));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // wall / floor split line
  ctx.fillStyle = rgba(DUSK.floorEdge, .5); ctx.fillRect(0, 1555, W, 5);
  // soft mist band where wall meets floor
  const mg = ctx.createLinearGradient(0, 1480, 0, 1640);
  mg.addColorStop(0, rgba('#8a97a8', 0)); mg.addColorStop(.5, rgba('#8a97a8', .08)); mg.addColorStop(1, rgba('#8a97a8', 0));
  ctx.fillStyle = mg; ctx.fillRect(0, 1480, W, 160);
}
// ---------- window sky: dusk gradient, moon rising slowly, stars, clouds, rain on glass ----------
function drawWindowSky(t, cx, cy) {
  const X = lx('mid', 780, cx), Y = 720 + cy * LAY.mid.par;
  const x0 = X - 222, y0 = Y - 252, x1 = X + 222, y1 = Y + 252;
  ctx.save();
  ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, rgba(DUSK.skyTop, .95)); g.addColorStop(.6, rgba(DUSK.skyMid, .95)); g.addColorStop(1, rgba(DUSK.skyBot, .97));
  ctx.fillStyle = g; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  // stars (twinkle very slowly)
  for (const s of STARS) {
    ctx.globalAlpha = .3 + .25 * Math.sin(t * .6 + s.ph);
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fillStyle = '#e8e2f2'; ctx.fill();
  }
  ctx.globalAlpha = 1;
  // moon, rising slowly through the evening (cold, dim — the lamp is the warm light)
  const mx = 880 - cx * .05, my = 570 - t * 0.8;
  const halo = ctx.createRadialGradient(mx, my, 8, mx, my, 110);
  halo.addColorStop(0, rgba('#e8e2f2', .25)); halo.addColorStop(1, rgba('#e8e2f2', 0));
  ctx.fillStyle = halo; ctx.fillRect(mx - 110, my - 110, 220, 220);
  ctx.beginPath(); ctx.arc(mx, my, 36, 0, 7); ctx.fillStyle = rgba('#e8e2f2', .65); ctx.fill();
  // two slow cloud washes crossing the moon
  for (const c of CLOUDS) {
    const CX = ((c.x + t * c.sp) % 1200) - 120;
    ctx.save(); ctx.globalAlpha = .75;
    drawS(ctx, mk(qcurve(CX, c.y, CX + c.w, c.y + 8, 0, 8), 26, DUSK.cloud, { prof: 'leaf', nb: 0, a: .85 }));
    ctx.restore();
  }
  // rain streaks on the glass, from ~22 s, quiet
  const ra = RAIN_ON(t);
  if (ra > 0) {
    ctx.save(); ctx.globalAlpha = ra;
    for (let i = 0; i < 12; i++) {
      const dx = x0 + 14 + hash(i + 11) * (x1 - x0 - 28);
      const dy = y0 + ((hash(i + 3) * 300 + t * (14 + hash(i) * 22)) % 460);
      ctx.beginPath(); ctx.ellipse(dx, dy, 3, 5.5, 0, 0, 7); ctx.fillStyle = '#e8f0f4'; ctx.fill();
      ctx.beginPath(); ctx.ellipse(dx, dy + 9, 1.5, 4, 0, 0, 7); ctx.fillStyle = rgba('#e8f0f4', .5); ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();
  // mullion cross over the glass (re-drawn so it stays visible over the sky)
  ctx.save(); ctx.strokeStyle = rgba(DUSK.wallEdge, .95); ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(X, y0); ctx.lineTo(X, y1); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x0, Y); ctx.lineTo(x1, Y); ctx.stroke();
  ctx.restore();
}
// ---------- THE LAMP: the one warm focus, glowing the whole film ----------
function drawLampGlow(t, cx, cy) {
  const X = lx('main', 905, cx), Y = 1500 + cy;
  const lx0 = X, ly0 = Y - 330; // shade centre
  const flick = .88 + .05 * Math.sin(t * .7) + .03 * Math.sin(t * 1.9 + 2); // stays ON, breathes slightly
  // halo spilling onto the wall and the chair
  const halo = ctx.createRadialGradient(lx0, ly0, 20, lx0, ly0, 380);
  halo.addColorStop(0, rgba(DUSK.warm, .32 * flick)); halo.addColorStop(1, rgba(DUSK.warm, 0));
  ctx.fillStyle = halo; ctx.fillRect(lx0 - 380, ly0 - 380, 760, 760);
  // warm shade fill
  ctx.save(); ctx.globalAlpha = .9 * flick;
  ctx.beginPath(); ctx.moveTo(lx0 - 72, Y - 262); ctx.lineTo(lx0 + 72, Y - 262); ctx.lineTo(lx0 + 52, Y - 398); ctx.lineTo(lx0 - 52, Y - 398); ctx.closePath();
  ctx.fillStyle = DUSK.warmCore; ctx.fill();
  ctx.restore();
  // warm pool on the floor under the lamp
  ctx.save(); ctx.globalAlpha = .12 * flick;
  ctx.beginPath(); ctx.ellipse(lx0, Y + 60, 110, 18, 0, 0, 7); ctx.fillStyle = DUSK.warm; ctx.fill();
  ctx.restore();
  // warm spill on the chair's right arm
  ctx.save(); ctx.globalAlpha = .07 * flick;
  ctx.beginPath(); ctx.ellipse(790, 1200, 60, 42, 0, 0, 7); ctx.fillStyle = DUSK.warm; ctx.fill();
  ctx.restore();
}
// ---------- clock hands: late hour, advancing slowly (10:40 -> ~10:47) ----------
function drawClockHands(t, cx, cy) {
  const X = lx('mid', 250, cx), Y = 380 + cy * LAY.mid.par;
  // face: filled circle + cream ring, so it reads as a clock, not a cross
  ctx.save();
  ctx.beginPath(); ctx.arc(X, Y, 88, 0, 7); ctx.fillStyle = rgba(DUSK.wallLow, .85); ctx.fill();
  ctx.beginPath(); ctx.arc(X, Y, 88, 0, 7); ctx.strokeStyle = rgba(DUSK.cream, .9); ctx.lineWidth = 7; ctx.stroke();
  ctx.restore();
  const mins = 40 + t * 0.12; // ~7 minutes over the film
  const hourA = ((10 + mins / 60) / 12) * Math.PI * 2 - Math.PI / 2;
  const minA = (mins / 60) * Math.PI * 2 - Math.PI / 2;
  ctx.save(); ctx.strokeStyle = DUSK.cream; ctx.lineCap = 'round';
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + Math.cos(hourA) * 42, Y + Math.sin(hourA) * 42); ctx.stroke();
  ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + Math.cos(minA) * 64, Y + Math.sin(minA) * 64); ctx.stroke();
  ctx.beginPath(); ctx.arc(X, Y, 6, 0, 7); ctx.fillStyle = DUSK.cream; ctx.fill();
  ctx.restore();
}
// ---------- tea steam: three curls rising from the cup, the whole film ----------
function drawSteam(t, cx, cy) {
  const X = lx('main', 190, cx), Y = 1360 + cy - 40;
  for (let k = 0; k < 3; k++) {
    const age = (t * .18 + k / 3) % 1;
    const sx = X - 14 + k * 14 + Math.sin(t * 1.2 + k * 2) * 6 + age * 10;
    const sy = Y - age * 90;
    ctx.save(); ctx.globalAlpha = (1 - age) * .35;
    ctx.beginPath(); ctx.arc(sx, sy, 7 + age * 12, 0, 7); ctx.fillStyle = '#e8e2f2'; ctx.fill();
    ctx.restore();
  }
}
// ---------- rain on the window, seen from inside (soft streaks across the whole pane) ----------
function drawRain(t, cx) {
  const ra = RAIN_ON(t); if (ra <= 0) return;
  ctx.save(); ctx.globalAlpha = ra;
  ctx.strokeStyle = rgba(DUSK.rain, .3); ctx.lineWidth = 1.5; ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i < 48; i++) {
    const x = 560 + ((hash(i) * 460 - t * 60) % 460 + 460) % 460;
    const y = 470 + ((hash(i + .37) * 480 + t * (120 + hash(i + 2) * 60)) % 480);
    ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 22 + hash(i + 5) * 10);
  }
  ctx.stroke();
  ctx.restore();
}

// ---------- annotations: hand notes in pale cream, max 4 + one measured label ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba('#241a3e', .9); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || DUSK.note, (o.a ?? .92)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
  ctx.restore();
}
function leader(x0, y0, x1, y1, p, bend = 20, a = .7) {
  if (p <= 0) return;
  const pts = qcurve(x0, y0, x1, y1, bend, 16), m = Math.max(1, Math.round(16 * clamp(p)));
  ctx.beginPath(); for (let i = 0; i <= m; i++) i ? ctx.lineTo(pts[i][0], pts[i][1]) : ctx.moveTo(pts[i][0], pts[i][1]);
  ctx.strokeStyle = rgba(DUSK.note, a); ctx.lineWidth = 1.6; ctx.lineCap = 'round'; ctx.stroke();
  if (p >= 1) { ctx.beginPath(); ctx.arc(x1, y1, 3, 0, 7); ctx.fillStyle = rgba(DUSK.note, a); ctx.fill(); }
}
function note(t, t0, t1, ax, ay, lx_, ly_, txt, o = {}) {
  const f = 1 - ss(seg(t, t1 - .5, t1)); if (t < t0 || f <= 0) return;
  ctx.globalAlpha = f;
  leader(lx_ + (o.lead ?? 0), ly_ + 18, ax, ay, seg(t, t0, t0 + .6), o.bend ?? 18);
  hand(txt, lx_, ly_, seg(t, t0 + .3, t0 + 1.3), o);
  ctx.globalAlpha = 1;
}
function drawNotes(t, cx, cy) {
  // lamp note
  note(t, 1.0, 8.0, 905, 1170, 620, 1000, 'one lamp, still lit');
  // window note
  note(t, 11.0, 16.5, 780, 500, 480, 330, 'the mind files it away');
  // book note
  note(t, 25.0, 31.0, 480, 1360, 200, 1520, 'the book can wait');
  // slippers note
  note(t, 42.0, 47.0, 540, 1760, 760, 1630, 'tomorrow starts here');
  // measured label under the clock: spelled time, fades in then out
  const la = ss(seg(t, 6, 7)) * (1 - ss(seg(t, 11, 12)));
  if (la > 0) {
    ctx.save(); ctx.globalAlpha = la; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '400 20px "IBM Plex Mono"'; ctx.fillStyle = rgba(DUSK.mono, .85);
    ctx.fillText('L A T E   ·   T E N   F O R T Y', 250, 510);
    ctx.restore();
  }
}

// ---------- per-word subtitles: cream text on the lavender floor, dark halo ----------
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
  ctx.shadowColor = rgba('#241a3e', .95); ctx.shadowBlur = 18;
  lines.forEach((line, li) => {
    const total = line.reduce((a, wd) => a + ctx.measureText(wd[0] + ' ').width, 0);
    let x = 540 - total / 2;
    for (const wd of line) {
      const spoken = t >= wd[2], current = t >= wd[1] && t < wd[2];
      ctx.fillStyle = current ? DUSK.cream : spoken ? rgba(DUSK.cream, .9) : rgba(DUSK.cream, .5);
      ctx.fillText(wd[0], x, y0 + li * lh); ctx.fillText(wd[0], x, y0 + li * lh);
      x += ctx.measureText(wd[0] + ' ').width;
    }
  });
  ctx.restore();
}
window.TEXTS = t => {
  for (const [id, s, d, en] of VO) if (t >= s - .15 && t <= s + d + .45) return [{ id: 'sub-' + id, text: en, x0: 60, y0: 1640, x1: 1020, y1: 1820 }];
  return [];
};

// ---------- solid fills: watercolor strokes alone taper to points, so the
// big furniture shapes get a filled body first and strokes add texture on top ----------
function drawPictureFill(t, cx, cy) {
  const X = lx('mid', 250, cx), Y = 760 + cy * LAY.mid.par;
  ctx.save();
  ctx.fillStyle = rgba(DUSK.wallLow, .75); ctx.fillRect(X - 88, Y - 108, 176, 216);
  ctx.beginPath(); ctx.arc(X - 30, Y - 55, 13, 0, 7); ctx.fillStyle = rgba(DUSK.moon, .9); ctx.fill();
  ctx.fillStyle = rgba(DUSK.chairDark, .55);
  ctx.beginPath(); ctx.moveTo(X - 88, Y + 108); ctx.quadraticCurveTo(X, Y + 30, X + 88, Y + 108); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function drawChairSolids(t, cx, cy) {
  const X = lx('main', 540, cx), Y = 1500 + cy;
  ctx.save();
  // back panel
  ctx.fillStyle = rgba(DUSK.chair, .88);
  ctx.beginPath(); ctx.roundRect(X - 248, Y - 558, 496, 500, 26); ctx.fill();
  // seat
  ctx.fillStyle = rgba(DUSK.chairDark, .9);
  ctx.beginPath(); ctx.ellipse(X, Y - 60, 235, 55, 0, 0, 7); ctx.fill();
  // cushion: rounded square on the right of the seat
  ctx.fillStyle = rgba(DUSK.cushion, .92);
  ctx.beginPath(); ctx.roundRect(X + 108, Y - 222, 108, 64, 14); ctx.fill();
  ctx.restore();
}
function drawBlanketDrape(t, cx, cy) {
  const X = lx('main', 300, cx), Y = 1200 + cy;
  ctx.save();
  // cloth hanging down the outside of the left arm
  ctx.fillStyle = rgba(DUSK.blanketEdge, .8);
  ctx.beginPath(); ctx.roundRect(X - 18, Y - 16, 72, 150, 12); ctx.fill();
  ctx.fillStyle = rgba(DUSK.blanket, .35);
  ctx.beginPath(); ctx.roundRect(X - 18, Y - 16, 22, 150, 12); ctx.fill();
  // fold lines
  ctx.strokeStyle = rgba(DUSK.chairDark, .45); ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(X + 8, Y - 10); ctx.lineTo(X + 12, Y + 124); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(X + 34, Y - 10); ctx.lineTo(X + 38, Y + 124); ctx.stroke();
  ctx.restore();
}
function drawFloorBooksFill(t, cx, cy) {
  const X = lx('main', 850, cx), Y = 1620 + cy;
  ctx.save();
  ctx.fillStyle = rgba(DUSK.book, .92); ctx.fillRect(X - 60, Y - 8, 120, 16);
  ctx.fillStyle = rgba(DUSK.chairDark, .92); ctx.fillRect(X - 50, Y - 24, 100, 14);
  ctx.fillStyle = rgba(DUSK.bookPage, .9); ctx.fillRect(X - 44, Y - 38, 88, 12);
  ctx.restore();
}

// ---------- the frame ----------
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawDusk(t);
  drawObj('window', t, cx, cy);
  drawWindowSky(t, cx, cy);
  drawObj('curtains', t, cx, cy);
  drawObj('clock', t, cx, cy);
  drawClockHands(t, cx, cy);
  drawPictureFill(t, cx, cy);
  drawObj('picture', t, cx, cy);
  drawChairSolids(t, cx, cy);
  drawObj('chair', t, cx, cy);
  drawObj('blanket', t, cx, cy);
  drawBlanketDrape(t, cx, cy);
  drawObj('cushion', t, cx, cy);
  drawObj('book', t, cx, cy);
  drawObj('lamp', t, cx, cy);
  drawLampGlow(t, cx, cy);
  drawObj('table', t, cx, cy);
  drawObj('cup', t, cx, cy);
  drawSteam(t, cx, cy);
  drawFloorBooksFill(t, cx, cy);
  drawObj('floorBooks', t, cx, cy);
  drawObj('rug', t, cx, cy);
  drawObj('slippers', t, cx, cy);
  drawRain(t, cx);
  drawNotes(t, cx, cy);
}
