// Small Wins Count Too — film 8 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE glass jar on a wooden shelf, tracked the whole film. A marble drops in
// each day; the jar fills before you notice. Daylight softens through the window
// behind it; a dish of spare marbles, a cup of tea, a notebook and a pencil keep
// it company. Accumulation is shown, not argued — the jar is the proof.
// Palette: warm cream paper + deep teal ONLY, marbles in muted teal/coral/amber
// dots. No gold wash, no garden, no forest, no leaves. Technique is still
// Watercolor Brush (translucent strokes, dry-brush, hand notes, parallax layers,
// painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: ~18 named objects + 49 marble slots.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 2.93, 'A single marble. That is all today asks of you.'],
  ['v02', 4.5, 6.072, 'Drop it in the jar, and listen. That small sound is progress, even if no one else hears it.'],
  ['v03', 11.0, 5.737, 'You do not need a big win to be proud. A page read, a walk taken, a kind word said.'],
  ['v04', 17.5, 3.518, 'Each one is a marble, and the jar keeps every single one.'],
  ['v05', 22.5, 4.373, 'Some days the jar looks almost empty, and you wonder if any of it matters.'],
  ['v06', 28.5, 4.798, 'Then one morning you look again, and the glass is half full, shining in the light.'],
  ['v07', 34.5, 5.414, 'That is how change really happens, not all at once, but one small win at a time.'],
  ['v08', 49.0, 4.117, "Small wins count too. Drop today's marble in, and keep going."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 1.0, type: 'plink' }, { t: 5.5, type: 'pencil' },
  { t: 6.0, type: 'plink' }, { t: 10.0, type: 'brush', d: 2.0 },
  { t: 12.0, type: 'plink' }, { t: 12.0, type: 'pencil' },
  { t: 17.0, type: 'brush', d: 2.0 }, { t: 18.0, type: 'plink' },
  { t: 23.0, type: 'brush', d: 2.0 }, { t: 25.0, type: 'plink' },
  { t: 25.0, type: 'pencil' }, { t: 30.0, type: 'brush', d: 2.0 },
  { t: 31.0, type: 'plink' }, { t: 38.0, type: 'plink' },
  { t: 38.0, type: 'brush', d: 2.4 }, { t: 42.0, type: 'pencil' },
  { t: 43.0, type: 'pour' }, { t: 45.0, type: 'plink' },
  { t: 48.0, type: 'plink' }, { t: 58.5, type: 'page' },
];

// ---------- palette: warm cream paper + deep teal, marbles muted ----------
const PAL = {
  wall: '#efe4cd', wallLow: '#e6d7b8', floor: '#e9dcc0',
  teal: '#14524e', tealMid: '#2f7f7a', tealLight: '#7fb5ad', tealPale: '#cfe3dd',
  wood: '#8a6a4a', woodDark: '#6e5238', woodEdge: '#a5855f',
  skyTop: '#cfe3dd', skyBot: '#f0ecd6', sun: '#f5e9c8',
  coral: '#d97b6c', amber: '#d9a441', cream: '#f5ead6',
  ink: '#173f3b', note: '#2f5a55', mono: '#4a6a66',
  skin: '#e8c39a', skinEdge: '#b98d5f',
};
const MARBLE_COLS = ['#2f7f7a', '#d97b6c', '#d9a441', '#1f5f5c'];
const DROPS = [1, 6, 12, 18, 25, 31, 38, 45, 48]; // hand drops a marble
// marble fill: 49 slots (7 cols x 7 rows), count grows at the drop beats
const FILL_K = [[0, 5], [6, 10], [12, 16], [18, 22], [25, 28], [31, 34], [38, 40], [45, 46], [48, 49], [60, 49]];
function fillCount(t) {
  for (let i = 0; i < FILL_K.length - 1; i++) {
    const [t0, c0] = FILL_K[i], [t1, c1] = FILL_K[i + 1];
    if (t >= t0 && t <= t1) return c0 + (c1 - c0) * ss(seg(t, t0, Math.min(t1, t0 + 0.7)));
  }
  return 49;
}
const slotPos = (i, x0 = 540) => { const c = i % 7, r = Math.floor(i / 7); return [x0 + (c - 3) * 62, 1402 - r * 58]; };
const marbleCol = i => MARBLE_COLS[Math.floor(hash(i * 7 + 3) * 4)];

// ---------- camera: slow drift in one fixed shelf ----------
const LAY = {
  far: { par: .25, gy: 700, alpha: .95 },
  mid: { par: .55, gy: 900, alpha: .97 },
  main: { par: 1, gy: 1500, alpha: 1 },
  fg: { par: 1.4, gy: 1920, alpha: 1 },
};
const camXf = monotone([[0, 0], [20, 12], [40, -10], [60, 5]]);
const camYf = t => 5 * eio(seg(t, 0, 60));
const lx = (l, wx, cx) => 540 + (wx - 540) * LAY[l].par - cx * LAY[l].par;

// ---------- world: stroke lists built once, painted in over time ----------
const OBJ = {};
const CLOUDS = [];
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
  withSeed(9, () => {
    for (let i = 0; i < 2; i++) CLOUDS.push({ x: rnd(380, 700), y: rnd(210, 340), w: rnd(140, 240), sp: rnd(2, 4), ph: rnd(0, 6.28) });
  });
  // ---- mid: the window (top centre) — frame strokes; sky/glass drawn live ----
  addObj('window', 'mid', 540, 330, 0.6, 3.0, L => {
    S(L, qcurve(-230, -190, -230, 190, 0, 6), 10, PAL.teal, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(230, -190, 230, 190, 0, 6), 10, PAL.teal, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(-230, -190, 230, -190, 0, 4), 10, PAL.teal, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(-230, 190, 230, 190, 0, 4), 12, PAL.teal, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(0, -190, 0, 190, 0, 4), 7, PAL.teal, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-230, 0, 230, 0, 0, 4), 7, PAL.teal, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-250, 198, 250, 198, 0, 4), 12, PAL.teal, { prof: 'even', nb: 0, a: .95 });
  });
  // ---- mid: wooden shelf the jar sits on (full width band) + brackets ----
  addObj('shelf', 'main', 540, 1485, 0.5, 2.6, L => {
    S(L, qcurve(-540, -35, 540, -35, 0, 6), 14, PAL.woodEdge, { prof: 'leaf', nb: 0, a: .9 });
    S(L, qcurve(-540, 35, 540, 35, 0, 6), 10, PAL.woodDark, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-540, 0, 540, 0, 0, 6), 60, PAL.wood, { prof: 'leaf', nb: 0, a: .75 });
    for (const bx of [-290, 290]) {
      S(L, qcurve(bx - 40, 35, bx + 40, 35, 0, 3), 8, PAL.woodDark, { prof: 'even', nb: 0, a: .9 });
      S(L, qcurve(bx, 35, bx, 110, 0, 3), 8, PAL.woodDark, { prof: 'even', nb: 0, a: .9 });
    }
  });
  // ---- mid: notebook standing against the wall, left of the jar ----
  addObj('notebook', 'main', 185, 1050, 1.0, 3.0, L => {
    S(L, qcurve(-75, -100, 75, -100, 0, 4), 8, PAL.teal, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-75, 100, 75, 100, 0, 4), 8, PAL.teal, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-75, -100, -75, 100, 0, 4), 8, PAL.teal, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(75, -100, 75, 100, 0, 4), 8, PAL.teal, { prof: 'even', nb: 0, a: .9 });
    for (let k = 0; k < 4; k++) S(L, qcurve(-58, -58 + k * 34, 58, -58 + k * 34, 0, 3), 3, PAL.tealMid, { prof: 'even', nb: 0, a: .55 });
  });
  // ---- mid: small framed tally card on the wall, right of the jar ----
  addObj('tallyCard', 'mid', 875, 720, 1.2, 3.2, L => {
    S(L, qcurve(-85, -60, 85, -60, 0, 4), 7, PAL.woodDark, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-85, 60, 85, 60, 0, 4), 7, PAL.woodDark, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-85, -60, -85, 60, 0, 4), 7, PAL.woodDark, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(85, -60, 85, 60, 0, 4), 7, PAL.woodDark, { prof: 'even', nb: 0, a: .9 });
  });
  // ---- main: THE JAR — glass outline strokes; marbles + label drawn live ----
  addObj('jar', 'main', 540, 1175, 0.5, 3.0, L => {
    S(L, qcurve(-220, -275, -220, 275, 0, 8), 10, PAL.teal, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(220, -275, 220, 275, 0, 8), 10, PAL.teal, { prof: 'even', nb: 0, a: .95 });
    S(L, qcurve(-220, 275, 220, 275, 0, 8), 10, PAL.teal, { prof: 'even', nb: 0, a: .95 });
    // rim ellipse (open mouth)
    S(L, qcurve(-220, -275, 220, -275, 0, 8), 10, PAL.tealMid, { prof: 'even', nb: 0, a: .95 });
    // glass highlight streak
    S(L, qcurve(-160, -240, -160, 240, 0, 8), 14, PAL.tealLight, { prof: 'even', nb: 0, a: .5 });
  });
  // ---- main: dish of spare marbles, left on the shelf ----
  addObj('dish', 'main', 180, 1415, 0.9, 2.8, L => {
    S(L, qcurve(-95, 0, 95, 0, 0, 6), 10, PAL.teal, { prof: 'leaf', nb: 0, a: .9 });
    S(L, qcurve(-95, 0, -60, 26, 0, 4), 8, PAL.tealMid, { prof: 'even', nb: 0, a: .85 });
    S(L, qcurve(95, 0, 60, 26, 0, 4), 8, PAL.tealMid, { prof: 'even', nb: 0, a: .85 });
    S(L, qcurve(-60, 26, 60, 26, 0, 4), 8, PAL.tealMid, { prof: 'even', nb: 0, a: .85 });
  });
  // ---- main: cup of tea, right on the shelf ----
  addObj('cup', 'main', 905, 1405, 1.1, 3.0, L => {
    S(L, qcurve(-42, 0, 42, 0, 0, 3), 8, PAL.cream, { prof: 'leaf', nb: 0, a: .85 });
    S(L, qcurve(-32, 0, -32, -36, 0, 3), 5, PAL.teal, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(32, 0, 32, -36, 0, 3), 5, PAL.teal, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-32, -36, 32, -36, 0, 3), 5, PAL.teal, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(32, -26, 50, -26, 0, 3), 4, PAL.teal, { prof: 'even', nb: 0, a: .85 });
  });
  // ---- main: pencil lying on the shelf, right of the jar ----
  addObj('pencil', 'main', 800, 1485, 1.3, 3.2, L => {
    S(L, qcurve(-55, -8, 55, 8, 0, 4), 12, PAL.amber, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(55, 8, 78, 12, 0, 2), 8, PAL.wood, { prof: 'even', nb: 0, a: .9 });
    S(L, qcurve(-55, -8, -72, -11, 0, 2), 12, PAL.coral, { prof: 'even', nb: 0, a: .9 });
  });
  window.PL_COUNTS = { far: 5, mid: 5, main: 6, fg: 2, marbles: 49, notes: 4, totalObjects: 67 };
}

// ---------- warm cream wash over the paper, texture still showing ----------
function drawCream(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, rgba('#f7efdc', .28)); g.addColorStop(.55, rgba(PAL.wall, .22)); g.addColorStop(1, rgba(PAL.floor, .3));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // soft shadow under the shelf
  ctx.save(); ctx.globalAlpha = .12;
  ctx.beginPath(); ctx.ellipse(540, 1560, 520, 26, 0, 0, 7); ctx.fillStyle = PAL.woodDark; ctx.fill();
  ctx.restore();
}
// ---------- window daylight: pale teal sky, soft sun, slow clouds ----------
function drawWindowSky(t, cx, cy) {
  const X = lx('mid', 540, cx), Y = 330 + cy * LAY.mid.par;
  const x0 = X - 222, y0 = Y - 182, x1 = X + 222, y1 = Y + 182;
  ctx.save();
  ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, rgba(PAL.skyTop, .95)); g.addColorStop(1, rgba(PAL.skyBot, .95));
  ctx.fillStyle = g; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  // soft sun, upper left of the pane
  const sx = X - 110, sy = Y - 90;
  const halo = ctx.createRadialGradient(sx, sy, 8, sx, sy, 130);
  halo.addColorStop(0, rgba(PAL.sun, .8)); halo.addColorStop(1, rgba(PAL.sun, 0));
  ctx.fillStyle = halo; ctx.fillRect(sx - 130, sy - 130, 260, 260);
  ctx.beginPath(); ctx.arc(sx, sy, 38, 0, 7); ctx.fillStyle = rgba(PAL.sun, .85); ctx.fill();
  // two slow cloud washes
  for (const c of CLOUDS) {
    const CX = x0 + ((c.x + t * c.sp) % 420);
    ctx.save(); ctx.globalAlpha = .7;
    drawS(ctx, mk(qcurve(CX, c.y, CX + c.w, c.y + 8, 0, 8), 24, '#ffffff', { prof: 'leaf', nb: 0, a: .8 }));
    ctx.restore();
  }
  ctx.restore();
  // mullion cross over the glass (re-drawn so it stays visible over the sky)
  ctx.save(); ctx.strokeStyle = rgba(PAL.teal, .95); ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(X, y0); ctx.lineTo(X, y1); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x0, Y); ctx.lineTo(x1, Y); ctx.stroke();
  ctx.restore();
}
// ---------- daylight rays slanting from the window down to the jar ----------
function drawRays(t, cx, cy) {
  ctx.save(); ctx.globalAlpha = .05 + .02 * Math.sin(t * .4);
  ctx.fillStyle = '#fff8e0';
  for (const [x0, x1] of [[360, 420], [520, 580], [680, 740]]) {
    ctx.beginPath();
    ctx.moveTo(x0, 520); ctx.lineTo(x1, 520); ctx.lineTo(x1 + 90, 1450); ctx.lineTo(x0 + 30, 1450);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
// ---------- marbles: one circle per slot, plus the falling marble + plink ripple ----------
function drawMarbleAt(x, y, r, col, a = .92) {
  ctx.save(); ctx.globalAlpha = a;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = col; ctx.fill();
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.strokeStyle = rgba(PAL.teal, .5); ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x - r * .35, y - r * .4, r * .28, r * .18, -.6, 0, 7); ctx.fillStyle = rgba('#ffffff', .55); ctx.fill();
  ctx.restore();
}
function drawMarbles(t, cx, cy) {
  const JX = 540 - cx; // jar centre, main-layer parallax
  const c = fillCount(t), n = Math.floor(c), frac = c - n;
  for (let i = 0; i < n && i < 49; i++) {
    const [sx, sy] = slotPos(i, JX);
    drawMarbleAt(sx, sy, 26, marbleCol(i));
  }
  // the newest marble falls from the jar mouth to its slot
  if (frac > 0.02 && n < 49) {
    const [sx, sy] = slotPos(n, JX);
    const p = frac, y = lerp(830, sy, p * p), x = lerp(JX, sx, p) + Math.sin(p * 9) * 6 * (1 - p);
    drawMarbleAt(x, y, 26, marbleCol(n));
    if (p > 0.7) { // plink ripple on the fill surface
      ctx.save(); ctx.globalAlpha = (p - .7) / .3 * .45;
      ctx.beginPath(); ctx.ellipse(sx, sy - 22, 20 + (p - .7) * 120, 7 + (p - .7) * 26, 0, 0, 7);
      ctx.strokeStyle = PAL.tealMid; ctx.lineWidth = 3; ctx.stroke();
      ctx.restore();
    }
  }
}
// ---------- paper label on the jar front ----------
function drawJarLabel(t, cx, cy) {
  const a = ss(seg(t, 2, 4)); if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  const JX = 540 - cx;
  ctx.fillStyle = rgba(PAL.cream, .92);
  ctx.beginPath(); ctx.roundRect(JX - 130, 1300, 260, 62, 10); ctx.fill();
  ctx.strokeStyle = rgba(PAL.teal, .6); ctx.lineWidth = 2; ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '500 32px Caveat'; ctx.fillStyle = PAL.note;
  ctx.fillText('one day at a time', JX, 1332);
  ctx.restore();
}
// ---------- the hand, dropping a marble at each beat ----------
function drawHand(t, cx, cy) {
  const JX = 540 - cx; // hand above the jar, main-layer parallax
  for (const td of DROPS) {
    if (t < td - 0.7 || t > td + 0.6) continue;
    const ain = seg(t, td - 0.7, td - 0.25), aout = 1 - seg(t, td + 0.1, td + 0.6);
    const a = ain * aout; if (a <= 0) continue;
    const yOff = (1 - ain) * -70;
    ctx.save(); ctx.globalAlpha = a;
    // forearm from the top of the frame
    ctx.fillStyle = PAL.skin;
    ctx.beginPath(); ctx.roundRect(JX - 42, 540 + yOff, 84, 210, 30); ctx.fill();
    ctx.strokeStyle = rgba(PAL.skinEdge, .7); ctx.lineWidth = 3; ctx.stroke();
    // palm
    ctx.beginPath(); ctx.ellipse(JX, 782 + yOff, 56, 42, 0, 0, 7); ctx.fillStyle = PAL.skin; ctx.fill();
    ctx.strokeStyle = rgba(PAL.skinEdge, .7); ctx.lineWidth = 3; ctx.stroke();
    // curled fingers holding the marble
    ctx.strokeStyle = rgba(PAL.skinEdge, .85); ctx.lineWidth = 7; ctx.lineCap = 'round';
    for (const [fx, fy] of [[-38, 800], [-14, 812], [12, 812], [36, 800]]) {
      ctx.beginPath(); ctx.moveTo(JX + fx, 772 + yOff); ctx.quadraticCurveTo(JX + fx, fy + 18 + yOff, JX + fx * .7, fy + 26 + yOff); ctx.stroke();
    }
    // thumb
    ctx.beginPath(); ctx.moveTo(JX - 48, 770 + yOff); ctx.quadraticCurveTo(JX - 62, 800 + yOff, JX - 40, 818 + yOff); ctx.stroke();
    // the marble in the fingers, released at td
    const ma = 1 - seg(t, td - 0.05, td + 0.05);
    if (ma > 0) drawMarbleAt(JX, 822 + yOff, 24, marbleCol(Math.min(48, Math.floor(fillCount(t)))), ma);
    ctx.restore();
  }
}
// ---------- cup body: solid pale-sage fill so the cup reads as a cup ----------
function drawCupFill(t, cx, cy) {
  const X = lx('main', 905, cx), Y = 1405 + cy;
  ctx.save();
  ctx.fillStyle = rgba('#dce8dd', .95);
  ctx.beginPath(); ctx.roundRect(X - 32, Y - 36, 64, 38, 6); ctx.fill();
  ctx.strokeStyle = rgba(PAL.teal, .7); ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}
// ---------- tea steam: three curls rising from the cup, stronger after the pour ----------
function drawSteam(t, cx, cy) {
  const X = lx('main', 905, cx), Y = 1405 + cy - 44;
  const boost = .3 + .3 * seg(t, 43, 46);
  for (let k = 0; k < 3; k++) {
    const age = (t * .18 + k / 3) % 1;
    const sx = X - 14 + k * 14 + Math.sin(t * 1.2 + k * 2) * 6 + age * 10;
    const sy = Y - age * 90;
    ctx.save(); ctx.globalAlpha = (1 - age) * boost;
    ctx.beginPath(); ctx.arc(sx, sy, 7 + age * 12, 0, 7); ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.restore();
  }
  // tea surface appears as the cup is poured, ~43–46 s
  const ta = seg(t, 43, 46);
  if (ta > 0) {
    ctx.save(); ctx.globalAlpha = ta;
    ctx.beginPath(); ctx.ellipse(X, Y + 8, 24, 6, 0, 0, 7); ctx.fillStyle = '#c98a4a'; ctx.fill();
    ctx.restore();
  }
}
// ---------- notebook fill + tally-card text, drawn live ----------
function drawNotebookFill(t, cx, cy) {
  const X = lx('main', 185, cx), Y = 1050 + cy;
  ctx.save();
  ctx.fillStyle = rgba(PAL.tealMid, .28); ctx.fillRect(X - 73, Y - 98, 146, 196);
  ctx.fillStyle = rgba(PAL.cream, .85); ctx.fillRect(X - 60, Y - 86, 120, 172);
  ctx.restore();
}
function drawTallyCardText(t, cx, cy) {
  const a = ss(seg(t, 2, 4)); if (a <= 0) return;
  const X = lx('mid', 875, cx), Y = 720 + cy * LAY.mid.par;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = rgba(PAL.cream, .9); ctx.fillRect(X - 80, Y - 55, 160, 110);
  ctx.font = '600 36px Caveat'; ctx.fillStyle = PAL.note;
  ctx.fillText('one a day', X, Y - 12);
  ctx.font = '500 26px Caveat';
  ctx.fillText('it adds up', X, Y + 26);
  ctx.restore();
}
// ---------- tally marks on the shelf front, growing with the jar ----------
function drawTallies(t, cx, cy) {
  const n = Math.min(12, Math.floor(fillCount(t) / 4));
  ctx.save(); ctx.strokeStyle = rgba(PAL.ink, .75); ctx.lineWidth = 3.5; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const g = Math.floor(i / 5), k = i % 5;
    const gx = 420 + g * 130, x = gx + k * 24, y0 = 1578, y1 = 1612;
    ctx.beginPath();
    if (k < 4) { ctx.moveTo(x, y0); ctx.lineTo(x, y1); }
    else { ctx.moveTo(gx - 6, y1); ctx.lineTo(gx + 96, y0); }
    ctx.stroke();
  }
  ctx.restore();
  // measured label: spelled numbers only, fades in before the end card
  const la = ss(seg(t, 45, 46)) * (1 - ss(seg(t, 48, 48.8)));
  if (la > 0) {
    ctx.save(); ctx.globalAlpha = la; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '400 20px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .9);
    ctx.fillText('T W E L V E   D A Y S   ·   F O R T Y - N I N E   M A R B L E S', 540, 1660);
    ctx.restore();
  }
}
// ---------- dish spare marbles ----------
function drawDishMarbles(t, cx, cy) {
  const X = lx('main', 180, cx), Y = 1415 + cy;
  const spots = [[-42, -8], [-8, -16], [26, -8], [-26, 6], [8, 6], [44, -2]];
  spots.forEach(([dx, dy], i) => drawMarbleAt(X + dx, Y + dy, 19, MARBLE_COLS[i % 4], .95));
}

// ---------- annotations: hand notes in deep teal, max 4 ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba(PAPER, .95); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || PAL.note, (o.a ?? .95)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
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
  note(t, 5.5, 11.0, 180, 1415, 60, 1600, 'one marble a day');
  note(t, 12.0, 18.0, 700, 1200, 770, 1050, 'it all adds up');
  note(t, 31.0, 37.0, 620, 1170, 90, 1000, 'half full already');
  note(t, 42.0, 47.0, 800, 1485, 760, 1620, 'keep going');
}

// ---------- per-word subtitles: deep teal ink on the cream paper, paper halo ----------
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
  ctx.shadowColor = rgba(PAPER, .95); ctx.shadowBlur = 18;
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
window.TEXTS = t => {
  for (const [id, s, d, en] of VO) if (t >= s - .15 && t <= s + d + .45) return [{ id: 'sub-' + id, text: en, x0: 60, y0: 1640, x1: 1020, y1: 1820 }];
  return [];
};

// ---------- the frame ----------
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawCream(t);
  drawObj('window', t, cx, cy);
  drawWindowSky(t, cx, cy);
  drawObj('notebook', t, cx, cy);
  drawNotebookFill(t, cx, cy);
  drawObj('tallyCard', t, cx, cy);
  drawTallyCardText(t, cx, cy);
  drawObj('shelf', t, cx, cy);
  drawMarbles(t, cx, cy);
  drawObj('jar', t, cx, cy);
  drawJarLabel(t, cx, cy);
  drawObj('dish', t, cx, cy);
  drawDishMarbles(t, cx, cy);
  drawObj('cup', t, cx, cy);
  drawCupFill(t, cx, cy);
  drawSteam(t, cx, cy);
  drawObj('pencil', t, cx, cy);
  drawHand(t, cx, cy);
  drawRays(t, cx, cy);
  drawTallies(t, cx, cy);
  drawNotes(t, cx, cy);
}
