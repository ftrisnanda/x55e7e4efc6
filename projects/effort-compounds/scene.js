// Your Effort Compounds — film 34 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE stack of gold coins beside a piggy bank, tracked the whole film.
// A hand drops one coin at a time, the stack grows taller coin by coin
// until it towers, the piggy bank filling beside it. Small efforts compound
// like interest — the stack you can see is the proof.
// Palette: warm desk morning — soft cream walls, warm wood desk, pale
// morning light; the ONLY strong colours are the gold coins and one small
// red piggy bank. No gold wash over the whole scene, no garden.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: cream wall + window + wood desk
// + coin stack + piggy bank + notebook + pencil + loose coins + hand.
// LESSON from film 8: mid-layer parallax (0.55) shifts objects toward centre
// — objects beside the focus live on the MAIN layer (or much wider world-x).
// Camera nearly fixed. MIXED film: notes, mono label and end card sit over
// the PALE wall (dark ink over a light halo, film 20/23/30's approach);
// subtitles sit over the mid-dark WOOD desk (pale ink over a dark halo,
// film 18/27/31's approach).
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 3.925, 'Look at this stack. One coin a day — it seems like nothing at all.'],
  ['v02', 5.5, 5.583, 'But a coin is never just a coin. It is a promise you kept, one small day at a time.'],
  ['v03', 12.5, 7.478, 'Drop one coin in the jar today. Tomorrow, drop another. The stack does not ask how big — only that you come back.'],
  ['v04', 21.5, 6.071, 'Week by week, the coins pile up. What was flat on the desk now stands taller than your hand.'],
  ['v05', 29.0, 6.312, 'Small efforts compound like interest. A little, every day, grows into more than you ever planned.'],
  ['v06', 36.5, 5.475, 'The piggy bank that gets one coin a day ends up heavy — too heavy to lift with one hand.'],
  ['v07', 43.0, 5.425, 'So keep dropping the coin. The stack is growing, even on the days you cannot see it.'],
  ['v08', 50.0, 1.339, 'Your effort compounds.'],
];
window.VO = VO;
// One coin dropped on the stack every 3 s from 6 s to 45 s (14 coins);
// three coins drop into the piggy bank at 38 / 41 / 44 s.
// End card ~49.5 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 7.5, type: 'pencil' },
  { t: 16.5, type: 'pencil' },
  { t: 32.0, type: 'pencil' },
  { t: 44.0, type: 'pencil' },
  { t: 58.5, type: 'page' },
];
const DROPS = [6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45];
const PIGGY_DROPS = [38, 41, 44];
const STACK_X = 520, STACK_BASE = 1560, COIN_H = 15, COIN_RX = 56;

// ---------- palette: warm desk morning — cream wall, wood desk ----------
const PAL = {
  wallTop: '#f7ecd4', wallLow: '#efe0c0',
  skyTop: '#bcd4e0', skyLow: '#dcebf2',
  sun: '#f2a63a', sunCore: '#ffd98a',
  cloud: '#f7ead3',
  frame: '#7a5a38', frameDark: '#5f452a',
  deskTop: '#a97c50', deskLow: '#8a6238',
  grain: '#7d5a33',
  coin: '#e8b64a', coinHi: '#f4cf7d', coinRim: '#b8862e', coinDark: '#8a6520',
  piggy: '#c33a2a', piggyDark: '#9e2a1e', piggyHi: '#d95a44',
  paper: '#f7f2e6', book: '#6d5236',
  pencil: '#e8b64a', pencilTip: '#3d3129', eraser: '#c96a5a',
  skin: '#e9c39a', skinDark: '#c99a6a', sleeve: '#5a6b7a', sleeveDark: '#46545f',
  ink: '#2b2520',            // DARK ink for notes/title/mono over the pale wall
  note: '#2b2520',
  mono: '#3d3129',
  subInk: '#f7ead3',         // PALE ink for subtitles over the dark wood desk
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

// ---------- world: the desk, built once ----------
const MOTES = [];
const COIN_JIT = [];
function build() {
  withSeed(34, () => {
    for (let i = 0; i < 8; i++) MOTES.push({ x: rnd(720, 1010), y: rnd(420, 700), r: rnd(1.5, 3.5), ph: rnd(0, 6.28), sp: rnd(6, 14) });
    for (let k = 0; k < 14; k++) COIN_JIT.push((hash(k * 7 + 3) - 0.5) * 8);
  });
  window.PL_COUNTS = { far: 10, mid: 0, main: 29, fg: 1, motes: 8, notes: 4, mono: 1, totalObjects: 53 };
}

// ---------- wall + morning window ----------
function drawWall(t, cx, cy) {
  const sg = ctx.createLinearGradient(0, 0, 0, 1150);
  sg.addColorStop(0, rgba(PAL.wallTop, .97));
  sg.addColorStop(1, rgba(PAL.wallLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, 1150);
  // the morning window, top-right: pale blue sky, amber sun rising slowly
  const WX = 780 - cx * .25, WY = 60 + cy * .25, WW = 260, WH = 320;
  ctx.save();
  ctx.beginPath(); ctx.rect(WX, WY, WW, WH); ctx.clip();
  const wg = ctx.createLinearGradient(0, WY, 0, WY + WH);
  wg.addColorStop(0, rgba(PAL.skyTop, .97));
  wg.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = wg; ctx.fillRect(WX, WY, WW, WH);
  const SX = WX + 170, SY = WY + 150 - 30 * seg(t, 0, 60);
  const halo = ctx.createRadialGradient(SX, SY, 8, SX, SY, 120);
  halo.addColorStop(0, 'rgba(242,166,58,0.4)');
  halo.addColorStop(1, 'rgba(242,166,58,0)');
  ctx.fillStyle = halo; ctx.fillRect(SX - 130, SY - 130, 260, 260);
  ctx.fillStyle = rgba(PAL.sun, .95);
  ctx.beginPath(); ctx.arc(SX, SY, 28, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.sunCore, .95);
  ctx.beginPath(); ctx.arc(SX, SY, 17, 0, 7); ctx.fill();
  // one small cloud drifting inside the top-left pane
  const cyp = WY + 60, cxp = WX + 40 + t * 1.5;
  ctx.fillStyle = rgba(PAL.cloud, .9);
  ctx.beginPath(); ctx.ellipse(cxp, cyp, 34, 10, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cxp - 20, cyp + 4, 22, 8, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cxp + 22, cyp + 4, 24, 8, 0, 0, 7); ctx.fill();
  ctx.restore();
  // window frame + cross bars
  ctx.fillStyle = rgba(PAL.frame, .95);
  ctx.fillRect(WX - 8, WY - 8, WW + 16, 12);
  ctx.fillRect(WX - 8, WY + WH - 4, WW + 16, 12);
  ctx.fillRect(WX - 8, WY - 8, 12, WH + 16);
  ctx.fillRect(WX + WW - 4, WY - 8, 12, WH + 16);
  ctx.fillRect(WX + WW / 2 - 5, WY, 10, WH);
  ctx.fillRect(WX, WY + WH / 2 - 5, WW, 10);
  // soft sill shadow under the window
  ctx.fillStyle = 'rgba(125,90,51,0.18)';
  ctx.fillRect(WX - 8, WY + WH + 4, WW + 16, 10);
}
// ---------- warm wood desk + grain ----------
function drawDesk(t, cx, cy) {
  const p = ss(seg(t, 0.5, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const sg = ctx.createLinearGradient(0, 1150, 0, H);
  sg.addColorStop(0, rgba(PAL.deskTop, .97));
  sg.addColorStop(1, rgba(PAL.deskLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 1150 + cy, W, H - 1150);
  // soft shadow where the wall meets the desk
  const sh = ctx.createLinearGradient(0, 1150, 0, 1210);
  sh.addColorStop(0, 'rgba(93,66,38,0.35)');
  sh.addColorStop(1, 'rgba(93,66,38,0)');
  ctx.fillStyle = sh; ctx.fillRect(0, 1150 + cy, W, 60);
  // three wood grain lines
  ctx.strokeStyle = rgba(PAL.grain, .35); ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (const gy of [1330, 1660, 1840]) {
    ctx.beginPath();
    for (let x = 0; x <= 1080; x += 60) {
      const y = gy + Math.sin(x * 0.006 + gy) * 4 + cy;
      x === 0 ? ctx.moveTo(x - cx, y) : ctx.lineTo(x - cx, y);
    }
    ctx.stroke();
  }
  ctx.restore();
}
// ---------- one gold coin, flat on the desk ----------
function drawCoin(x, y, p, rx = COIN_RX, ry = 13) {
  if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  ctx.fillStyle = rgba(PAL.coinRim, .95);
  ctx.beginPath(); ctx.ellipse(x, y + 2, rx, ry, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.coin, .95);
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.coinHi, .9);
  ctx.beginPath(); ctx.ellipse(x - 8, y - 3, rx * 0.55, ry * 0.5, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.coinDark, .8); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(x, y, rx * 0.72, ry * 0.62, 0, 0, 7); ctx.stroke();
  ctx.restore();
}
// ---------- the growing stack: 14 coins, one per drop ----------
function drawStack(t, cx, cy) {
  // soft shadow under the stack
  ctx.save();
  ctx.fillStyle = 'rgba(93,66,38,0.35)';
  ctx.beginPath(); ctx.ellipse(STACK_X - cx, STACK_BASE + 12 + cy, 66, 12, 0, 0, 7); ctx.fill();
  ctx.restore();
  for (let k = 0; k < DROPS.length; k++) {
    const p = ss(seg(t, DROPS[k], DROPS[k] + 0.25)); if (p <= 0) continue;
    const y = STACK_BASE - 7 - k * COIN_H + cy;
    drawCoin(STACK_X + COIN_JIT[k] - cx, y, p);
  }
}
// ---------- the red piggy bank ----------
function drawPiggy(t, cx, cy) {
  const p = ss(seg(t, 1.0, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const X = 770 - cx, Y = 1480 + cy;
  // tail curl, left
  ctx.strokeStyle = rgba(PAL.piggyDark, .9); ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(X - 112, Y - 6, 12, 0.6, 5.2); ctx.stroke();
  // legs
  ctx.fillStyle = rgba(PAL.piggyDark, .95);
  ctx.fillRect(X - 78, Y + 58, 18, 26);
  ctx.fillRect(X - 30, Y + 62, 18, 22);
  ctx.fillRect(X + 22, Y + 62, 18, 22);
  ctx.fillRect(X + 66, Y + 58, 18, 26);
  // body
  ctx.fillStyle = rgba(PAL.piggy, .95);
  ctx.beginPath(); ctx.ellipse(X, Y, 112, 76, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.piggyHi, .8);
  ctx.beginPath(); ctx.ellipse(X - 20, Y - 18, 70, 44, 0, 0, 7); ctx.fill();
  // head + snout, right
  ctx.fillStyle = rgba(PAL.piggy, .95);
  ctx.beginPath(); ctx.arc(X + 96, Y - 14, 40, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.piggyHi, .9);
  ctx.beginPath(); ctx.ellipse(X + 128, Y - 10, 17, 13, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.piggyDark, .9);
  ctx.beginPath(); ctx.arc(X + 124, Y - 12, 2.5, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(X + 133, Y - 8, 2.5, 0, 7); ctx.fill();
  // ear
  ctx.fillStyle = rgba(PAL.piggyDark, .95);
  ctx.beginPath(); ctx.moveTo(X + 66, Y - 48); ctx.lineTo(X + 78, Y - 76); ctx.lineTo(X + 96, Y - 46); ctx.closePath(); ctx.fill();
  // eye
  ctx.fillStyle = 'rgba(43,37,32,0.9)';
  ctx.beginPath(); ctx.arc(X + 92, Y - 28, 4, 0, 7); ctx.fill();
  // coin slot on top
  ctx.fillStyle = rgba(PAL.piggyDark, .95);
  ctx.beginPath(); ctx.ellipse(X - 6, Y - 74, 24, 5, 0, 0, 7); ctx.fill();
  ctx.restore();
}
// ---------- coins dropping into the piggy bank slot (38 / 41 / 44 s) ----------
function drawPiggyDrops(t, cx, cy) {
  const SX = 764 - cx, SLOT_Y = 1406 + cy;
  for (const td of PIGGY_DROPS) {
    const f = seg(t, td, td + 0.4); if (f <= 0 || f >= 1) continue;
    const y = 1300 + (SLOT_Y - 1300) * f * f + cy;
    drawCoin(SX, y, 1, 20, 20);
  }
}
// ---------- open notebook with tally marks, one per stack drop ----------
function drawNotebook(t, cx, cy) {
  const p = ss(seg(t, 1.0, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const X = 140 - cx, Y = 1180 + cy;
  // cover
  ctx.fillStyle = rgba(PAL.book, .95);
  ctx.beginPath(); ctx.rect(X - 8, Y - 8, 276, 166); ctx.fill();
  // two pages
  ctx.fillStyle = rgba(PAL.paper, .97);
  ctx.beginPath(); ctx.rect(X, Y, 128, 150); ctx.fill();
  ctx.beginPath(); ctx.rect(X + 132, Y, 128, 150); ctx.fill();
  // spine
  ctx.strokeStyle = rgba(PAL.book, .8); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(X + 130, Y); ctx.lineTo(X + 130, Y + 150); ctx.stroke();
  // a few ruled lines on the left page
  ctx.strokeStyle = 'rgba(61,49,41,0.35)'; ctx.lineWidth = 1.5;
  for (let k = 0; k < 5; k++) {
    ctx.beginPath(); ctx.moveTo(X + 12, Y + 30 + k * 22); ctx.lineTo(X + 116, Y + 30 + k * 22); ctx.stroke();
  }
  // tally marks on the right page: groups of 5, one per coin drop
  ctx.strokeStyle = rgba(PAL.ink, .9); ctx.lineWidth = 3; ctx.lineCap = 'round';
  const n = DROPS.filter(d => t >= d).length;
  for (let k = 0; k < n; k++) {
    const g = Math.floor(k / 5), j = k % 5;
    const bx = X + 150 + g * 42, by = Y + 30 + (j < 4 ? 0 : 0);
    const tx = bx + j * 8, ty0 = by + 8, ty1 = by + 34;
    if (j < 4) {
      ctx.beginPath(); ctx.moveTo(tx, ty0); ctx.lineTo(tx + 2, ty1); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(bx - 2, ty1); ctx.lineTo(bx + 34, ty0); ctx.stroke();
    }
  }
  ctx.restore();
}
// ---------- pencil on the desk ----------
function drawPencil(t, cx, cy) {
  const p = ss(seg(t, 1.0, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.translate(140 - cx, 1600 + cy); ctx.rotate(0.5);
  ctx.fillStyle = rgba(PAL.eraser, .95); ctx.fillRect(-70, -7, 14, 14);
  ctx.fillStyle = rgba(PAL.pencil, .95); ctx.fillRect(-56, -7, 104, 14);
  ctx.fillStyle = rgba('#f7ead3', .9); ctx.fillRect(48, -7, 8, 14);
  ctx.fillStyle = rgba(PAL.pencilTip, .95);
  ctx.beginPath(); ctx.moveTo(56, -7); ctx.lineTo(76, 0); ctx.lineTo(56, 7); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// ---------- loose coins on the desk ----------
function drawLoose(t, cx, cy) {
  drawCoin(620 - cx, 1600 + cy, ss(seg(t, 1.0, 2.5)), 34, 9);
  drawCoin(668 - cx, 1632 + cy, ss(seg(t, 1.2, 2.7)), 30, 8);
  drawCoin(258 - cx, 1600 + cy, ss(seg(t, 1.4, 2.9)), 30, 8);
}
// ---------- the hand, entering from the left edge, dropping one coin ----------
// per drop tk: approach tk-0.8 → tk (palm slides to above the stack top),
// retreat tk → tk+0.6. The coin is held until tk, then it joins the stack.
function drawHand(t, cx, cy) {
  for (let k = 0; k < DROPS.length; k++) {
    const tk = DROPS[k];
    if (t < tk - 0.8 || t > tk + 0.6) continue;
    const topY = STACK_BASE - (k + 1) * COIN_H - 45 + cy;
    let px, py = topY;
    if (t <= tk) {
      const p = ss(seg(t, tk - 0.8, tk));
      px = 120 + (490 - 120) * p - cx;
    } else {
      const p = ss(seg(t, tk, tk + 0.6));
      px = 490 - (490 - 120) * p - cx;
    }
    ctx.save();
    // sleeve: blue slate forearm from the left edge to the wrist
    ctx.fillStyle = rgba(PAL.sleeve, .95);
    ctx.beginPath(); ctx.rect(-20, py - 26, px - 40 + 20, 52); ctx.fill();
    ctx.fillStyle = rgba(PAL.sleeveDark, .9);
    ctx.beginPath(); ctx.rect(px - 52, py - 26, 14, 52); ctx.fill();
    // palm
    ctx.fillStyle = rgba(PAL.skin, .95);
    ctx.beginPath(); ctx.ellipse(px, py, 40, 28, 0, 0, 7); ctx.fill();
    // finger bumps gripping the coin below the palm
    ctx.fillStyle = rgba(PAL.skinDark, .95);
    for (let f = -1; f <= 1; f++) {
      ctx.beginPath(); ctx.arc(px + 8 + f * 14, py + 26, 8, 0, 7); ctx.fill();
    }
    // the held coin, visible until the drop moment
    if (t < tk) {
      ctx.fillStyle = rgba(PAL.coinRim, .95);
      ctx.beginPath(); ctx.arc(px + 8, py + 34, 19, 0, 7); ctx.fill();
      ctx.fillStyle = rgba(PAL.coin, .95);
      ctx.beginPath(); ctx.arc(px + 8, py + 34, 17, 0, 7); ctx.fill();
      ctx.fillStyle = rgba(PAL.coinHi, .9);
      ctx.beginPath(); ctx.arc(px + 3, py + 30, 8, 0, 7); ctx.fill();
    }
    ctx.restore();
    break;
  }
}
// ---------- dust motes drifting in the window light (foreground) ----------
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
// ---------- mono label: ONE COIN A DAY, 25–31 s ----------
// Clear pale wall band at y 520, above the desk (1150).
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 25.0, 26.0)) * (1 - ss(seg(t, 30.0, 31.0))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba('#f7ead3', .9); ctx.shadowBlur = 8;
  ctx.fillText('ONE COIN A DAY', 540 - cx, 520 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in DARK ink (pale wall), max 4 ----------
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
  // notes live in the quiet wall band, one at a time, never overlapping;
  // leaders are kept SHORT (film 33 lesson: a 1000 px leader reads as a
  // scratch across the frame) — each text sits near its anchor
  note(t, 7.5, 14.2, 200 - cx, 1200 + cy, 140, 1135, 'one coin a day', { align: 'left', bend: 40, size: 28 });
  note(t, 16.5, 23.0, 830 - cx, 1410 + cy, 1020, 1300, 'small, every day', { align: 'right', bend: 40, size: 28 });
  note(t, 32.0, 35.9, 545 - cx, 1400 + cy, 700, 1120, 'it grows taller than you think', { align: 'left', bend: 40, size: 28 });
  note(t, 44.0, 48.2, 800 - cx, 1420 + cy, 1020, 1180, 'too heavy to lift', { align: 'right', bend: 40, size: 28 });
}

// ---------- per-word subtitles: PALE ink on a dark halo ----------
// The subtitle zone sits over the mid-dark wood desk, so a translucent dark
// band sits behind the text (dark ground, pale ink — film 18/27/31 lesson).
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
  ctx.fillStyle = 'rgba(43,37,32,0.62)';
  roundRect(60, y0 - 52, 960, bandH, 18); ctx.fill();
  ctx.shadowColor = rgba('#2b2520', .9); ctx.shadowBlur = 10;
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
  drawDesk(t, cx, cy);
  drawStack(t, cx, cy);
  drawPiggy(t, cx, cy);
  drawPiggyDrops(t, cx, cy);
  drawNotebook(t, cx, cy);
  drawPencil(t, cx, cy);
  drawLoose(t, cx, cy);
  drawHand(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
