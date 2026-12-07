// Don't Compare Your Chapter 1 — film 30 of 40 (NEW DIRECTION, 7 Dec 2026)
// TWO books side by side on a wooden desk, tracked the whole film.
// A thin red book with one page written on the left, a thick deep-blue book
// with hundreds of pages on the right. A hand turns pages in the thin book
// until its pages start to grow. The comparison is the idea in one image:
// your chapter one is not their chapter twenty — and every thick book was
// once a thin one.
// Palette: library morning — soft cream and warm wood, pale light through a
// tall window; the ONLY strong colours are the two book covers — one small
// thin red book, one thick deep-blue book. No gold wash, no garden.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: cream wall + tall window + pale
// light + desk + thin red book + thick blue book + pen + ink + lamp +
// blank paper stack.
// LESSON from film 8: mid-layer parallax (0.55) shifts objects toward centre
// — objects beside the focus live on the MAIN layer (or much wider world-x).
// Camera nearly fixed. LIGHT FILM: the wall is warm cream and the desk is
// warm wood, so subtitles, hand notes and end-card text are DARK ink over a
// light halo (film 20/23's approach) — the inverse of film 27's dark film.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 6.392, 'Look at these two books. Yours is thin — theirs is thick. But every thick book was once a thin one.'],
  ['v02', 8.0, 5.63, 'Your chapter one is not their chapter twenty. You are reading the wrong page of their story.'],
  ['v03', 15.0, 7.509, 'That thick book beside yours is heavy because someone kept writing — one page, one day, one sentence at a time.'],
  ['v04', 24.0, 6.66, 'Stop measuring your first page against their last. The ending you envy was once a beginning like yours.'],
  ['v05', 32.0, 5.451, "Your story moves at its own pace. Some chapters are short. Some take years to write."],
  ['v06', 39.0, 5.589, 'The pen is in your hand. The page is blank. Nobody else can write this chapter for you.'],
  ['v07', 45.0, 5.754, 'So write one page today. Then one more tomorrow. That is how every thick book begins.'],
  ['v08', 52.0, 1.544, "Don't compare your chapter one."],
];
window.VO = VO;
// Books reveal ~1 s. Lamp clicks on ~0.5 s. Page turns in the thin book at
// 17/20/23/26/29/32/35/38/41 s — the thin book's pages grow with each turn.
// Pen writes a line on the open page 24–30 s. End card ~52 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 0.5, type: 'click' },
  { t: 8.0, type: 'pencil' },
  { t: 15.0, type: 'pencil' },
  { t: 17.0, type: 'page' },
  { t: 20.0, type: 'page' },
  { t: 23.0, type: 'page' },
  { t: 24.0, type: 'pen' },
  { t: 26.0, type: 'page' },
  { t: 29.0, type: 'page' },
  { t: 32.0, type: 'page' },
  { t: 35.0, type: 'page' },
  { t: 38.0, type: 'page' },
  { t: 39.0, type: 'pencil' },
  { t: 41.0, type: 'page' },
  { t: 42.0, type: 'setdown' },
  { t: 47.0, type: 'bird' },
  { t: 58.5, type: 'page' },
];
const TURNS = [17, 20, 23, 26, 29, 32, 35, 38, 41];

// ---------- palette: library morning — cream wall, pale light, red + blue books ----------
const PAL = {
  wallTop: '#f6ecda', wallLow: '#eee1c6',
  skyTop: '#e8eef2', skyLow: '#d5e2ea',
  sun: '#f2c98a', sunCore: '#f7e2b0',
  cloud: '#fbf6ea', cloudShade: '#e8dcc2',
  deskTop: '#8a6a44', deskLow: '#6e5232',
  floorTop: '#b07a42', floorLow: '#8a5a2e',
  frame: '#7a5230', frameDark: '#5a3a20', frameLite: '#96703f',
  paper: '#fdf8ec', paperShade: '#f2e8d0',
  redBook: '#b3342a', redDark: '#8a241c', redLite: '#c9503f',
  blueBook: '#2a4a6a', blueDark: '#1c3247', blueLite: '#3d6488',
  ribbon: '#c33a2a',
  pageEdge: '#e8dcc2', pageLine: '#8a7a5e',
  penInk: '#2b2520', penBody: '#3a3a3a', penGold: '#c9a227',
  inkBottle: '#2b3a4a',
  lampShade: '#e8b84a', lampGlow: '#f2c98a',
  sleeve: '#6a7a8a',           // muted slate blue — distinct from cream pages (film 30 gate fix)
  wood: '#8a6a44',
  skin: '#e8b89a', skinDark: '#d19a76',
  ink: '#2b2520',            // DARK ink for subtitles/title on light ground
  note: '#3d3129',           // dark warm for hand notes
  mono: '#6b5a44',           // dark warm mono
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

// ---------- world: the two books, built once ----------
// Warm cream wall full frame. Tall window top-right (780–1020, 90–480) with
// pale morning sky. Wooden desk from y 1150 to y 1560, full width. Thin red
// book, left (180–480, 900–1180): red cover, cream pages, one page written,
// pages growing 17–41 s. Thick deep-blue book, right (600–940, 820–1180):
// blue cover, hundreds of cream page edges, red bookmark ribbon hanging.
// Fountain pen on the desk between the books, ink bottle beside it. Reading
// lamp on the left of the desk. Stack of blank paper on the desk, right edge.
// Warm wood floor from y 1560.
const MOTES = [];
function build() {
  withSeed(30, () => {
    for (let i = 0; i < 8; i++) MOTES.push({ x: rnd(660, 1000), y: rnd(450, 900), r: rnd(1.5, 3.5), ph: rnd(0, 6.28), sp: rnd(6, 14) });
  });
  window.PL_COUNTS = { far: 9, mid: 0, main: 27, fg: 1, motes: 8, notes: 4, mono: 1, totalObjects: 50 };
}

// ---------- wall, floor, desk, window ----------
// ---------- wall, floor, desk, window ----------
function drawWall(t, cx, cy) {
  // warm cream wall, full frame
  const wg = ctx.createLinearGradient(0, 0, 0, 1150);
  wg.addColorStop(0, rgba(PAL.wallTop, .97));
  wg.addColorStop(1, rgba(PAL.wallLow, .97));
  ctx.fillStyle = wg; ctx.fillRect(0, 0, W, 1150);
  // soft warm wash near the window light
  const wash = ctx.createRadialGradient(900 - cx * .25, 250 + cy * .25, 10, 900 - cx * .25, 250 + cy * .25, 340);
  wash.addColorStop(0, 'rgba(242,201,138,0.16)');
  wash.addColorStop(1, 'rgba(242,201,138,0)');
  ctx.fillStyle = wash; ctx.fillRect(540 - cx * .25, -100, 700, 700);
  // wooden desk from y 1150 to y 1560
  const dg = ctx.createLinearGradient(0, 1150, 0, 1560);
  dg.addColorStop(0, rgba(PAL.deskTop, .97));
  dg.addColorStop(1, rgba(PAL.deskLow, .97));
  ctx.fillStyle = dg; ctx.fillRect(0, 1150, W, 410);
  // desk front edge
  ctx.fillStyle = 'rgba(90,58,32,0.55)';
  ctx.fillRect(0, 1556, W, 8);
  // desk plank seams
  ctx.strokeStyle = 'rgba(90,58,32,0.35)'; ctx.lineWidth = 3;
  for (const py of [1280, 1410]) {
    ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(W, py); ctx.stroke();
  }
  // warm wood floor from y 1560
  const fg = ctx.createLinearGradient(0, 1560, 0, H);
  fg.addColorStop(0, rgba(PAL.floorTop, .97));
  fg.addColorStop(1, rgba(PAL.floorLow, .97));
  ctx.fillStyle = fg; ctx.fillRect(0, 1560, W, H - 1560);
  // floor plank seams
  ctx.strokeStyle = 'rgba(90,58,32,0.35)'; ctx.lineWidth = 3;
  for (const py of [1680, 1800]) {
    ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(W, py); ctx.stroke();
  }
  drawWindow(t, cx, cy);
}
function drawWindow(t, cx, cy) {
  const WX = 780 - cx * .25, WY = 90 + cy * .25, WW = 240, WH = 390;
  // pale sky inside the window, brightening slightly toward the end
  const bright = 1 + 0.25 * ss(seg(t, 43, 49));
  ctx.save();
  ctx.beginPath(); ctx.rect(WX + 10, WY + 10, WW - 20, WH - 20); ctx.clip();
  const sg = ctx.createLinearGradient(0, WY, 0, WY + WH);
  sg.addColorStop(0, rgba(PAL.skyTop, .97));
  sg.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(WX, WY, WW, WH);
  // pale sun glow, upper right of the window
  const SY = 180 + cy * .25, SX = 920 - cx * .25;
  const glow = ctx.createRadialGradient(SX, SY, 8, SX, SY, 110 * bright);
  glow.addColorStop(0, `rgba(242,201,138,${(0.5 * bright).toFixed(3)})`);
  glow.addColorStop(1, 'rgba(242,201,138,0)');
  ctx.fillStyle = glow; ctx.fillRect(SX - 120, SY - 120, 240, 240);
  ctx.fillStyle = rgba(PAL.sunCore, .9);
  ctx.beginPath(); ctx.arc(SX, SY, 30, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.sun, .85);
  ctx.beginPath(); ctx.arc(SX, SY, 24, 0, 7); ctx.fill();
  // one small cloud drifting across the window sky
  const cxx = 790 + ((t * 4) % 200) - cx * .25;
  drawCloud(cxx, 300 + cy * .25, 0.45, PAL.cloud, PAL.cloudShade);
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
function drawCloud(x, y, s, col, shade) {
  ctx.fillStyle = rgba(col, .95);
  ctx.beginPath(); ctx.ellipse(x, y, 90 * s, 30 * s, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x - 55 * s, y + 8 * s, 55 * s, 22 * s, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 60 * s, y + 10 * s, 60 * s, 24 * s, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(shade, .8);
  ctx.beginPath(); ctx.ellipse(x, y + 18 * s, 85 * s, 16 * s, 0, 0, 7); ctx.fill();
}

// ---------- the reading lamp on the left of the desk ----------
// ---------- the reading lamp on the left of the desk ----------
function drawLamp(t, cx, cy) {
  const p = ss(seg(t, 0.8, 2.8)); if (p <= 0) return;
  const on = ss(seg(t, 0.5, 1.2)); // lamp clicks on at 0.5 s
  const breathe = 0.85 + 0.15 * Math.sin(t * 0.8);
  ctx.save(); ctx.globalAlpha = p;
  // the lamp stands clear of the red book (book starts x 172, top y 892):
  // base at x 110 on the desk, arm up to y 880, shade above the book top.
  const BX = 110 - cx, BY = 1150 + cy;
  // warm glow under the shade, breathing gently once on
  if (on > 0) {
    const glow = ctx.createRadialGradient(BX + 60, 900 + cy, 10, BX + 60, 900 + cy, 260);
    glow.addColorStop(0, `rgba(242,201,138,${(0.28 * on * breathe).toFixed(3)})`);
    glow.addColorStop(1, 'rgba(242,201,138,0)');
    ctx.fillStyle = glow; ctx.fillRect(BX - 200, 640, 520, 520);
  }
  // base on the desk
  ctx.fillStyle = rgba(PAL.frameDark, .97);
  ctx.beginPath(); ctx.ellipse(BX, BY, 34, 10, 0, 0, 7); ctx.fill();
  // arm: vertical up, then angled toward the books
  ctx.strokeStyle = rgba(PAL.frameDark, .97); ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(BX, BY - 6); ctx.lineTo(BX, 900 + cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(BX, 900 + cy); ctx.lineTo(BX + 52, 868 + cy); ctx.stroke();
  // shade: a warm cone above the book top, tilted toward the books
  ctx.fillStyle = rgba(PAL.lampShade, .97);
  ctx.beginPath();
  ctx.moveTo(BX + 26, 830 + cy); ctx.lineTo(BX + 122, 856 + cy);
  ctx.lineTo(BX + 110, 906 + cy); ctx.lineTo(BX + 40, 880 + cy);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.lampGlow, .9);
  ctx.beginPath(); ctx.ellipse(BX + 80, 888 + cy, 34, 12, 0.3, 0, 7); ctx.fill();
  ctx.restore();
}

// ---------- the thin red book (left): open, pages growing 17–41 s ----------
// ---------- the thin red book (left): open, pages growing 17–41 s ----------
function drawRedBook(t, cx, cy) {
  const p = ss(seg(t, 1.0, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const X0 = 180 - cx, Y0 = 900 + cy, Wd = 300, Ht = 280;
  // how many pages have been turned so far (0–9)
  const turned = TURNS.filter(tt => t >= tt).length;
  // the page block thickens a little as pages are added
  const thick = 8 + turned * 1.4;
  // red cover under the open pages
  ctx.fillStyle = rgba(PAL.redBook, .97);
  ctx.fillRect(X0 - 8, Y0 - 8, Wd + 16, Ht + 16 + thick);
  ctx.fillStyle = rgba(PAL.redDark, .9);
  ctx.fillRect(X0 - 8, Y0 + Ht + 8, Wd + 16, thick);
  // spine line
  ctx.strokeStyle = rgba(PAL.redDark, .8); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(X0 + Wd / 2, Y0 - 8); ctx.lineTo(X0 + Wd / 2, Y0 + Ht + 8); ctx.stroke();
  // page edges at the fore-edge (right side): lines grow with each turn
  ctx.strokeStyle = rgba(PAL.pageEdge, .95); ctx.lineWidth = 2;
  for (let i = 0; i < 3 + turned; i++) {
    const yy = Y0 + Ht - 4 - i * 1.6;
    ctx.beginPath(); ctx.moveTo(X0 + Wd - 2, yy); ctx.lineTo(X0 + Wd + 6, yy); ctx.stroke();
  }
  // left page: a few lines of text, written from the start
  ctx.fillStyle = rgba(PAL.paper, .97);
  ctx.fillRect(X0 + 4, Y0 + 4, Wd / 2 - 8, Ht - 8);
  ctx.strokeStyle = rgba(PAL.pageLine, .75); ctx.lineWidth = 2.5; ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const yy = Y0 + 34 + i * 24;
    ctx.beginPath(); ctx.moveTo(X0 + 22, yy); ctx.lineTo(X0 + 22 + (i % 3 === 2 ? 78 : 108), yy); ctx.stroke();
  }
  // right page: the written lines grow — one new line per page turn
  ctx.fillStyle = rgba(PAL.paper, .97);
  ctx.fillRect(X0 + Wd / 2 + 4, Y0 + 4, Wd / 2 - 8, Ht - 8);
  const lines = 2 + turned;
  for (let i = 0; i < lines && i < 9; i++) {
    const yy = Y0 + 34 + i * 24;
    ctx.beginPath(); ctx.moveTo(X0 + Wd / 2 + 22, yy); ctx.lineTo(X0 + Wd / 2 + 22 + (i % 3 === 2 ? 78 : 108), yy); ctx.stroke();
  }
  // the pen writes a fresh line on the right page, 24–30 s: a nib at the
  // leading edge of a growing ink line
  const wp = ss(seg(t, 24, 30));
  if (wp > 0) {
    const yy = Y0 + 34 + Math.min(lines, 8) * 24;
    const x1 = X0 + Wd / 2 + 22, x2 = x1 + 108 * wp;
    ctx.strokeStyle = rgba(PAL.penInk, .9); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x1, yy); ctx.lineTo(x2, yy); ctx.stroke();
    // nib at the leading edge
    ctx.fillStyle = rgba(PAL.penGold, .97);
    ctx.beginPath(); ctx.moveTo(x2, yy - 7); ctx.lineTo(x2 + 14, yy); ctx.lineTo(x2, yy + 7); ctx.closePath(); ctx.fill();
  }
  // page-turn sweep: a translucent page quad lifts at each turn time
  for (const tt of TURNS) {
    const fp = ss(seg(t, tt, tt + 0.6)) * (1 - ss(seg(t, tt + 0.6, tt + 1.0)));
    if (fp <= 0) continue;
    ctx.save(); ctx.globalAlpha = fp * 0.85;
    ctx.fillStyle = rgba(PAL.paperShade, .95);
    const lift = 40 * Math.sin(Math.PI * ss(seg(t, tt, tt + 1.0)));
    ctx.beginPath();
    ctx.moveTo(X0 + Wd / 2, Y0 + 4);
    ctx.lineTo(X0 + Wd - 4, Y0 + 4 - lift);
    ctx.lineTo(X0 + Wd - 4, Y0 + Ht - 4 - lift);
    ctx.lineTo(X0 + Wd / 2, Y0 + Ht - 4);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

// ---------- the thick deep-blue book (right): hundreds of pages ----------
// ---------- the thick deep-blue book (right): hundreds of pages ----------
function drawBlueBook(t, cx, cy) {
  const p = ss(seg(t, 1.2, 3.2)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const X0 = 600 - cx, Y0 = 820 + cy, Wd = 340, Ht = 360;
  // deep-blue cover, standing upright on the desk
  ctx.fillStyle = rgba(PAL.blueBook, .97);
  ctx.fillRect(X0 - 8, Y0 - 8, Wd + 16, Ht + 16);
  // cover border
  ctx.strokeStyle = rgba(PAL.blueLite, .8); ctx.lineWidth = 3;
  ctx.strokeRect(X0 + 6, Y0 + 6, Wd - 12, Ht - 12);
  // hundreds of cream page edges along the top and right side
  ctx.strokeStyle = rgba(PAL.pageEdge, .9); ctx.lineWidth = 1.5;
  for (let i = 0; i < 26; i++) {
    const xx = X0 + 14 + i * 12;
    ctx.beginPath(); ctx.moveTo(xx, Y0 - 8); ctx.lineTo(xx, Y0 - 2); ctx.stroke();
  }
  for (let i = 0; i < 30; i++) {
    const yy = Y0 + 14 + i * 11;
    ctx.beginPath(); ctx.moveTo(X0 + Wd + 2, yy); ctx.lineTo(X0 + Wd + 8, yy); ctx.stroke();
  }
  // gilt title lines on the cover
  ctx.fillStyle = rgba(PAL.penGold, .85);
  ctx.fillRect(X0 + 40, Y0 + 90, 120, 5);
  ctx.fillRect(X0 + 40, Y0 + 110, 90, 5);
  ctx.fillRect(X0 + 40, Y0 + 300, 150, 4);
  // red bookmark ribbon hanging from the bottom, swaying gently
  const sway = Math.sin(t * 0.7) * 0.04;
  ctx.save(); ctx.translate(X0 + 250, Y0 + Ht + 8); ctx.rotate(sway);
  ctx.fillStyle = rgba(PAL.ribbon, .95);
  ctx.beginPath();
  ctx.moveTo(-9, 0); ctx.lineTo(9, 0); ctx.lineTo(9, 78);
  ctx.lineTo(0, 64); ctx.lineTo(-9, 78);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.restore();
}

// ---------- the fountain pen on the desk + the ink bottle ----------
// ---------- the fountain pen on the desk + the ink bottle ----------
function drawPen(t, cx, cy) {
  const p = ss(seg(t, 1.6, 3.4)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  // pen lying diagonally on the desk between the books
  const PX = 500 - cx, PY = 1240 + cy;
  ctx.save(); ctx.translate(PX, PY); ctx.rotate(0.35);
  ctx.fillStyle = rgba(PAL.penBody, .97);
  ctx.fillRect(-60, -5, 100, 10);
  ctx.fillStyle = rgba(PAL.penGold, .95);
  ctx.fillRect(-60, -5, 100, 3);
  ctx.fillRect(40, -5, 8, 10);
  // nib
  ctx.fillStyle = rgba(PAL.penGold, .97);
  ctx.beginPath(); ctx.moveTo(40, -5); ctx.lineTo(62, 0); ctx.lineTo(40, 5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.penInk, .95);
  ctx.beginPath(); ctx.arc(56, 0, 2, 0, 7); ctx.fill();
  ctx.restore();
  // ink bottle beside the pen
  const IX = 680 - cx, IY = 1210 + cy;
  ctx.fillStyle = rgba(PAL.inkBottle, .97);
  ctx.beginPath(); ctx.ellipse(IX, IY + 30, 26, 8, 0, 0, 7); ctx.fill();
  ctx.fillRect(IX - 26, IY, 52, 32);
  ctx.fillStyle = rgba(PAL.paper, .9);
  ctx.fillRect(IX - 18, IY + 10, 36, 18);
  ctx.fillStyle = rgba(PAL.inkBottle, .97);
  ctx.fillRect(IX - 8, IY - 14, 16, 14);
  ctx.restore();
}

// ---------- stack of blank paper on the desk, right edge ----------
// ---------- stack of blank paper on the desk, right edge ----------
function drawPaperStack(t, cx, cy) {
  const p = ss(seg(t, 2.0, 3.8)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const X0 = 950 - cx, Y0 = 1150 + cy;
  // a small stack of blank sheets, slightly askew
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = rgba(i % 2 ? PAL.paperShade : PAL.paper, .97);
    ctx.save(); ctx.translate(X0 + 50, Y0 + 130 - i * 6); ctx.rotate((i - 2) * 0.02);
    ctx.fillRect(-55, -70, 110, 140);
    ctx.restore();
  }
  ctx.restore();
}

// ---------- the hand: forearm from the left edge, turning pages 17–44 s ----------
// ---------- the hand: forearm from the left edge, turning pages 17–44 s ----------
function drawHand(t, cx, cy) {
  const hp = ss(seg(t, 17, 17.8)) * (1 - ss(seg(t, 43.5, 44.5))); if (hp <= 0) return;
  ctx.save(); ctx.globalAlpha = hp;
  // the hand bobs a little at each page turn
  let bob = 0;
  for (const tt of TURNS) bob += 6 * Math.sin(Math.PI * clamp((t - tt) / 0.6));
  const HX = 430 - cx, HY = 1010 + cy + bob;
  // forearm from the left edge, low and clear of the subtitle band — the
  // sleeve is slate blue so it reads against the cream page, not as the page
  ctx.fillStyle = rgba(PAL.sleeve, .97);
  ctx.beginPath();
  ctx.moveTo(-20, 978 + cy + bob); ctx.lineTo(HX - 28, 978 + cy + bob);
  ctx.lineTo(HX - 28, 1038 + cy + bob); ctx.lineTo(-20, 1038 + cy + bob);
  ctx.closePath(); ctx.fill();
  // cuff at the wrist
  ctx.fillStyle = rgba(PAL.paper, .97);
  ctx.fillRect(HX - 36, 978 + cy + bob, 12, 60);
  // palm
  ctx.fillStyle = rgba(PAL.skin, .97);
  ctx.beginPath(); ctx.ellipse(HX, HY + 5, 34, 26, 0.2, 0, 7); ctx.fill();
  // four fingers as short capsules reaching onto the page corner
  ctx.save(); ctx.translate(HX + 20, HY - 6); ctx.rotate(0.35);
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = rgba(PAL.skin, .97);
    roundRect(0, -18 + i * 11, 30 - i * 2, 9, 4.5); ctx.fill();
  }
  ctx.restore();
  // thumb below
  ctx.fillStyle = rgba(PAL.skin, .97);
  ctx.beginPath(); ctx.ellipse(HX + 22, HY + 24, 13, 8, 0.5, 0, 7); ctx.fill();
  ctx.restore();
}

// ---------- dust motes drifting in the window light (foreground) ----------
// ---------- dust motes drifting in the window light (foreground) ----------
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
// ---------- mono label: YOUR STORY, YOUR PACE, 31–38 s ----------
// Clear cream wall band at y 620, above the books (start y 820).
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 31.0, 32.0)) * (1 - ss(seg(t, 37.0, 38.0))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba('#f6ecda', .9); ctx.shadowBlur = 8;
  ctx.fillText('YOUR STORY, YOUR PACE', 540 - cx, 620 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in DARK ink (light ground), max 4 ----------
// ---------- annotations: hand notes in DARK ink (light ground), max 4 ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba('#f6ecda', .9); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || PAL.note, (o.a ?? .95)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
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
  note(t, 8.0, 13.6, 300 - cx, 890 + cy, 60, 660, 'chapter one, not twenty', { align: 'left', bend: 40, size: 28 });
  note(t, 15.0, 22.5, 770 - cx, 860 + cy, 1020, 660, 'one page at a time', { align: 'right', bend: 30, size: 28 });
  note(t, 24.0, 30.7, 760 - cx, 1180 + cy, 700, 1400, 'their last page was once a first', { align: 'left', bend: 30, size: 28 });
  note(t, 39.0, 44.6, 550 - cx, 1250 + cy, 340, 1400, 'write one page today', { align: 'left', bend: 30, size: 28 });
}

// ---------- per-word subtitles: DARK ink on a light halo ----------
// The subtitle zone sits over the warm wood floor, so a translucent light
// band sits behind the text (light ground, dark ink — film 20/23 approach).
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
  ctx.fillStyle = 'rgba(246,236,218,0.78)';
  roundRect(60, y0 - 52, 960, bandH, 18); ctx.fill();
  ctx.shadowColor = rgba('#f6ecda', .9); ctx.shadowBlur = 10;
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
  drawLamp(t, cx, cy);
  drawRedBook(t, cx, cy);
  drawBlueBook(t, cx, cy);
  drawPen(t, cx, cy);
  drawPaperStack(t, cx, cy);
  drawHand(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
