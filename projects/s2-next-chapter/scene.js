// Your Next Chapter Starts Mid-Sentence — film 41 (SERIES 2, batch 1, 14 Dec 2026)
// A writer's desk at dusk: indigo wall, amber lamp, ONE open book centre
// frame with wet ink. HOOK RULE (series 2): the scene is COMPLETE at t=0 —
// book already open, pen already mid-line on the right page, lamp already
// lit. No fade-in from empty; supporting notes paint in later only.
// Palette: indigo + amber. Technique: Watercolor Brush (translucent
// strokes, dry-brush, hand notes, parallax, painting-in for support only).
// DARK film: notes, mono label, end card and subtitles are PALE ink over a
// dark halo. LESSON film 8: wall objects beside the focus live on MAIN layer.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 5.372, 'You keep waiting for a clean page. But your next chapter starts right here, mid-sentence.'],
  ['v02', 7.0, 4.885, 'You do not need a new year, a new Monday, or a perfect morning to begin again.'],
  ['v03', 13.5, 5.397, 'The story you are living is messy, unfinished, and still completely yours to write.'],
  ['v04', 20.5, 4.629, 'Pick up the pen in the middle of the mess. That is where real chapters begin.'],
  ['v05', 27.0, 4.731, 'One honest line today is worth more than a perfect plan you keep postponing.'],
  ['v06', 33.5, 4.576, 'Write the next sentence badly if you must. Just do not leave the page blank.'],
  ['v07', 40.0, 5.842, 'Years from now, you will not remember the wait. You will remember the line that changed everything.'],
  ['v08', 52.0, 1.953, 'Your next chapter starts mid-sentence.'],
];
window.VO = VO;
// Pen writes right-page lines 0-46 s (line 0 already ~70% written at t=0.5);
// golden ink sparkle ~46 s; end card ~50.5 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 },
  { t: 3.0, type: 'pen' },
  { t: 8.0, type: 'pencil' },
  { t: 9.0, type: 'pen' },
  { t: 15.0, type: 'pen' },
  { t: 21.0, type: 'pencil' },
  { t: 22.0, type: 'pen' },
  { t: 28.0, type: 'pencil' },
  { t: 29.0, type: 'pen' },
  { t: 34.0, type: 'mug' },
  { t: 36.0, type: 'pen' },
  { t: 40.0, type: 'pencil' },
  { t: 42.0, type: 'pen' },
  { t: 46.0, type: 'spark' },
  { t: 47.0, type: 'page' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: writer's desk at dusk, indigo + amber ----------
const PAL = {
  wallTop: '#232a4a', wallLow: '#171d36',
  deskTop: '#5a3d26', deskLow: '#33220f', plank: '#241708',
  duskTop: '#2c3560', duskMid: '#8a5a6e', duskLow: '#e88a4a',
  roof: '#141a30', moon: '#f2ead8', star: '#f2ead8',
  frameWood: '#3d2c1c', shelfWood: '#4a3524',
  cover: '#5e2f3a', coverDark: '#47222c', coverHi: '#7a4250',
  page: '#f7efdb', pageShade: '#e8dcc0', pageEdge: '#d9c9a4',
  inkLine: '#2a2f5a', inkOld: '#6a7099', inkWet: '#4a55c9',
  lampBrass: '#b0822f', lampShade: '#f2a63a', lampGlow: '#f2a63a',
  mug: '#b34a3a', mugDark: '#8a3628', coffee: '#3a2412',
  bookA: '#2e5a6e', bookB: '#8a6a2f', bookC: '#5e2f3a', bookD: '#3a5a3a',
  spark: '#e8b64a', sparkHi: '#f7d98a',
  penBody: '#1e2438', penGold: '#c99a3a',
  ink: '#f2ead8', note: '#f2ead8', mono: '#e8dcc2', subInk: '#f2ead8', halo: '#0a0c14',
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

// ---------- handwriting lines on the pages (built once, seeded) ----------
// Right page: 9 lines written over 0-46 s; line 0 starts at t=-3 so the pen
// is already ~70% through it at t=0.5 (series-2 hook rule).
const LINE_T = [-3, 2.5, 8, 13.5, 19, 24.5, 30, 35.5, 41];
const LINE_D = 5.0;
const PAGE = { x0: 248, y0: 800, x1: 832, y1: 1272, spine: 540 };
const RL = { x0: 576, x1: 800, y0: 872, dy: 44 };   // right-page writing block
const LL = { x0: 284, x1: 508, y0: 872, dy: 44 };   // left-page old writing
const MOTES = [], STARS = [
  { x: 130, y: 190, r: 2.6 }, { x: 230, y: 160, r: 2.0 }, { x: 340, y: 210, r: 2.4 },
  { x: 180, y: 270, r: 1.8 }, { x: 390, y: 300, r: 2.0 },
];
let rightLines = [], leftLines = [];
function scribble(x0, x1, y, seed) {
  // one handwritten line: word-like wavy segments with gaps
  return withSeed(seed, () => {
    const segs = []; let x = x0;
    while (x < x1 - 18) {
      const wl = rnd(26, 58), pts = [];
      const n = Math.max(4, Math.round(wl / 7));
      for (let i = 0; i <= n; i++) {
        const u = i / n;
        pts.push([x + wl * u, y + Math.sin(u * 9 + seed) * 3.2 - Math.abs(Math.sin(u * 4.5 + seed * 2)) * 5]);
      }
      segs.push(pts); x += wl + rnd(10, 16);
    }
    return segs;
  });
}
function build() {
  for (let i = 0; i < 9; i++) rightLines.push(scribble(RL.x0, RL.x1 - (i === 8 ? 90 : 0), RL.y0 + i * RL.dy, 4100 + i));
  for (let i = 0; i < 9; i++) leftLines.push(scribble(LL.x0, LL.x1 - (i === 8 ? 60 : 0), LL.y0 + i * LL.dy, 4200 + i));
  withSeed(41, () => {
    for (let i = 0; i < 8; i++) MOTES.push({ x: rnd(560, 940), y: rnd(760, 1120), r: rnd(1.5, 3.5), ph: rnd(0, 6.28) });
  });
  window.PL_COUNTS = { far: 11, mid: 0, main: 34, fg: 1, motes: 8, notes: 4, mono: 1, totalObjects: 59 };
}
// pen tip position + current line at time t
function penState(t) {
  for (let i = 0; i < 9; i++) {
    const p = (t - LINE_T[i]) / LINE_D;
    if (p < 1) {
      const y = RL.y0 + i * RL.dy;
      const x = lerp(RL.x0, RL.x1 - (i === 8 ? 90 : 0), clamp(p, 0, 1));
      return { x, y: y - 4 + Math.sin(t * 9) * 1.6, line: i, p: clamp(p, 0, 1), writing: p >= 0 };
    }
  }
  return { x: RL.x1 - 90, y: RL.y0 + 8 * RL.dy - 4, line: 8, p: 1, writing: false };
}

// ---------- indigo wall + dusk window (top-left) + book shelf (top-right) ----------
function drawWall(t, cx, cy) {
  const sg = ctx.createLinearGradient(0, 0, 0, 1120);
  sg.addColorStop(0, rgba(PAL.wallTop, .97));
  sg.addColorStop(1, rgba(PAL.wallLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, 1120);
  // warm wash from the lamp, right side
  const gl = ctx.createRadialGradient(910 - cx * .25, 980 + cy * .25, 10, 910 - cx * .25, 980 + cy * .25, 420);
  gl.addColorStop(0, 'rgba(242,166,58,0.12)');
  gl.addColorStop(1, 'rgba(242,166,58,0)');
  ctx.fillStyle = gl; ctx.fillRect(490 - cx * .25, 560 + cy * .25, 590, 560);
  // ---- dusk window ----
  const WX0 = 70 - cx * .25, WY0 = 120 + cy * .25, WX1 = 430 - cx * .25, WY1 = 560 + cy * .25;
  const sky = ctx.createLinearGradient(0, WY0, 0, WY1);
  sky.addColorStop(0, rgba(PAL.duskTop, .97));
  sky.addColorStop(.55, rgba(PAL.duskMid, .97));
  sky.addColorStop(1, rgba(PAL.duskLow, .97));
  ctx.fillStyle = sky; ctx.fillRect(WX0, WY0, WX1 - WX0, WY1 - WY0);
  for (const s of STARS) {
    const tw = 0.5 + 0.35 * Math.sin(t * 1.3 + s.x);
    ctx.globalAlpha = Math.max(0, tw);
    ctx.fillStyle = rgba(PAL.star, .95);
    ctx.beginPath(); ctx.arc(s.x - cx * .25, s.y + cy * .25, s.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // crescent moon
  const MX = 350 - cx * .25, MY = 205 + cy * .25;
  ctx.fillStyle = rgba(PAL.moon, .95);
  ctx.beginPath(); ctx.arc(MX, MY, 24, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.duskTop, .97);
  ctx.beginPath(); ctx.arc(MX + 12, MY - 6, 20, 0, 7); ctx.fill();
  // rooftops silhouette along the window bottom
  ctx.fillStyle = rgba(PAL.roof, .97);
  ctx.beginPath();
  ctx.moveTo(WX0, WY1); ctx.lineTo(WX0, WY1 - 70); ctx.lineTo(WX0 + 90, WY1 - 118);
  ctx.lineTo(WX0 + 180, WY1 - 70); ctx.lineTo(WX0 + 180, WY1 - 96); ctx.lineTo(WX0 + 262, WY1 - 138);
  ctx.lineTo(WX1, WY1 - 88); ctx.lineTo(WX1, WY1); ctx.closePath(); ctx.fill();
  // two lit windows in the rooftops
  ctx.fillStyle = 'rgba(242,201,138,0.95)';
  ctx.fillRect(WX0 + 60, WY1 - 52, 14, 18);
  ctx.fillRect(WX0 + 238, WY1 - 66, 14, 18);
  // frame + mullions + sill
  ctx.strokeStyle = rgba(PAL.frameWood, .97); ctx.lineWidth = 14;
  ctx.strokeRect(WX0, WY0, WX1 - WX0, WY1 - WY0);
  ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo((WX0 + WX1) / 2, WY0); ctx.lineTo((WX0 + WX1) / 2, WY1); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(WX0, (WY0 + WY1) / 2); ctx.lineTo(WX1, (WY0 + WY1) / 2); ctx.stroke();
  ctx.fillStyle = rgba(PAL.shelfWood, .97);
  ctx.fillRect(WX0 - 18, WY1, WX1 - WX0 + 36, 28);
  // ---- wall shelf with books, top-right (MAIN-layer x, drawn with wall) ----
  const SX = 640 - cx, SY = 470 + cy;
  const spines = [PAL.bookA, PAL.bookB, PAL.bookC, PAL.bookD, PAL.bookA, PAL.bookC, PAL.bookB];
  let bx = SX;
  spines.forEach((c, i) => {
    const bw = 34 + (i % 3) * 7, bh = 150 + ((i * 37) % 40);
    ctx.fillStyle = rgba(c, .97);
    ctx.fillRect(bx, SY - bh, bw, bh);
    ctx.fillStyle = 'rgba(242,234,216,0.75)';
    ctx.fillRect(bx + 5, SY - bh + 16, bw - 10, 5);
    ctx.fillRect(bx + 5, SY - 30, bw - 10, 5);
    bx += bw + 6;
  });
  // one book leaning at the end
  ctx.save(); ctx.translate(bx + 16, SY); ctx.rotate(0.22);
  ctx.fillStyle = rgba(PAL.bookD, .97); ctx.fillRect(-17, -158, 34, 158);
  ctx.restore();
  ctx.fillStyle = rgba(PAL.shelfWood, .97);
  ctx.fillRect(SX - 22, SY, 392, 20);
  ctx.fillRect(SX + 6, SY + 20, 16, 44);
  ctx.fillRect(SX + 330, SY + 20, 16, 44);
}
// ---------- desk surface ----------
function drawDesk(t, cx, cy) {
  const sg = ctx.createLinearGradient(0, 1120, 0, H);
  sg.addColorStop(0, rgba(PAL.deskTop, .97));
  sg.addColorStop(1, rgba(PAL.deskLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 1120 + cy, W, H - 1120);
  ctx.strokeStyle = rgba(PAL.plank, .5); ctx.lineWidth = 3;
  for (const py of [1300, 1500, 1700, 1880]) {
    ctx.beginPath(); ctx.moveTo(0, py + cy); ctx.lineTo(W, py + cy); ctx.stroke();
  }
  // pool of lamplight on the desk, right of the book
  const breathe = 0.5 + 0.08 * Math.sin(t * 0.8);
  const lg = ctx.createRadialGradient(880 - cx, 1180 + cy, 8, 880 - cx, 1180 + cy, 340);
  lg.addColorStop(0, `rgba(242,166,58,${0.30 * breathe})`);
  lg.addColorStop(1, 'rgba(242,166,58,0)');
  ctx.fillStyle = lg;
  ctx.beginPath(); ctx.ellipse(880 - cx, 1200 + cy, 340, 110, 0, 0, 7); ctx.fill();
}
// ---------- the open book: cover, pages, old lines, fresh lines, pen ----------
function drawLineSegs(segs, p, col, a, cx, cy) {
  // draw handwritten segments up to fraction p of total length (by segment)
  const total = segs.reduce((s, sg) => s + (sg[sg.length - 1][0] - sg[0][0]), 0);
  let budget = total * clamp(p);
  ctx.strokeStyle = rgba(col, a); ctx.lineWidth = 3.4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const sg of segs) {
    const len = sg[sg.length - 1][0] - sg[0][0];
    if (budget <= 0) break;
    const f = clamp(budget / len);
    const n = Math.max(2, Math.round((sg.length - 1) * f));
    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
      const pt = sg[Math.min(i, sg.length - 1)];
      i ? ctx.lineTo(pt[0] - cx, pt[1] + cy) : ctx.moveTo(pt[0] - cx, pt[1] + cy);
    }
    ctx.stroke();
    budget -= len;
  }
}
function drawBook(t, cx, cy) {
  // soft shadow
  ctx.fillStyle = 'rgba(0,0,0,0.38)';
  ctx.beginPath(); ctx.ellipse(540 - cx, 1306 + cy, 350, 22, 0, 0, 7); ctx.fill();
  // loose sheet peeking under the book, bottom-left
  ctx.save(); ctx.translate(300 - cx, 1252 + cy); ctx.rotate(-0.06);
  ctx.fillStyle = rgba(PAL.pageShade, .97); ctx.fillRect(-150, -60, 300, 130);
  ctx.restore();
  // cover
  ctx.fillStyle = rgba(PAL.cover, .97);
  ctx.beginPath(); ctx.roundRect(PAGE.x0 - 34 - cx, PAGE.y0 - 26 + cy, (PAGE.x1 - PAGE.x0) + 68, (PAGE.y1 - PAGE.y0) + 52, 14); ctx.fill();
  ctx.fillStyle = rgba(PAL.coverHi, .5);
  ctx.fillRect(PAGE.x0 - 34 - cx, PAGE.y0 - 26 + cy, (PAGE.x1 - PAGE.x0) + 68, 8);
  // page block edges (stacked leaves)
  ctx.fillStyle = rgba(PAL.pageEdge, .97);
  ctx.fillRect(PAGE.x0 - 8 - cx, PAGE.y1 + 2 + cy, (PAGE.x1 - PAGE.x0) + 16, 16);
  // left + right pages with a gentle centre curve shading
  const pg = ctx.createLinearGradient(PAGE.x0 - cx, 0, PAGE.x1 - cx, 0);
  pg.addColorStop(0, PAL.pageShade); pg.addColorStop(.42, PAL.page);
  pg.addColorStop(.5, PAL.pageShade); pg.addColorStop(.58, PAL.page);
  pg.addColorStop(1, PAL.pageShade);
  ctx.fillStyle = pg;
  ctx.beginPath(); ctx.roundRect(PAGE.x0 - cx, PAGE.y0 + cy, PAGE.x1 - PAGE.x0, PAGE.y1 - PAGE.y0, 8); ctx.fill();
  // spine shadow
  const sp = ctx.createLinearGradient(PAGE.spine - 26 - cx, 0, PAGE.spine + 26 - cx, 0);
  sp.addColorStop(0, 'rgba(90,70,40,0)'); sp.addColorStop(.5, 'rgba(90,70,40,0.35)'); sp.addColorStop(1, 'rgba(90,70,40,0)');
  ctx.fillStyle = sp; ctx.fillRect(PAGE.spine - 26 - cx, PAGE.y0 + cy, 52, PAGE.y1 - PAGE.y0);
  // chapter heading on the right page, mono
  ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 21px "IBM Plex Mono"'; ctx.fillStyle = rgba('#8a6a44', .95);
  ctx.fillText('N E X T   C H A P T E R', 688 - cx, 836 + cy);
  ctx.restore();
  // old writing, left page (complete from t=0)
  for (let i = 0; i < 9; i++) drawLineSegs(leftLines[i], 1, PAL.inkOld, .8, cx, cy);
  // fresh writing, right page (line 0 already ~70% at t=0.5)
  for (let i = 0; i < 9; i++) {
    const p = clamp((t - LINE_T[i]) / LINE_D);
    if (p > 0) drawLineSegs(rightLines[i], p, PAL.inkLine, .92, cx, cy);
  }
  // wet-ink sheen at the pen tip
  const ps = penState(t);
  if (ps.writing) {
    const wg = ctx.createRadialGradient(ps.x - cx, ps.y + cy, 1, ps.x - cx, ps.y + cy, 26);
    wg.addColorStop(0, 'rgba(74,85,201,0.5)'); wg.addColorStop(1, 'rgba(74,85,201,0)');
    ctx.fillStyle = wg;
    ctx.beginPath(); ctx.arc(ps.x - cx, ps.y + cy, 26, 0, 7); ctx.fill();
  }
  // the fountain pen, nib at the writing point, angled up-right
  const lift = ps.writing ? 0 : ss(seg(t, 46, 48)) * 26;
  ctx.save();
  ctx.translate(ps.x - cx, ps.y + cy - lift);
  ctx.rotate(-0.62 + Math.sin(t * 9) * 0.012);
  // nib
  ctx.fillStyle = rgba(PAL.penGold, .97);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(9, -34); ctx.lineTo(-9, -34); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(60,44,16,0.8)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(0, -30); ctx.stroke();
  // grip + barrel + cap band
  ctx.fillStyle = rgba(PAL.penBody, .97);
  ctx.beginPath(); ctx.roundRect(-10, -196, 20, 164, 9); ctx.fill();
  ctx.fillStyle = rgba(PAL.penGold, .97);
  ctx.fillRect(-10, -120, 20, 8);
  ctx.fillRect(-10, -196, 20, 10);
  ctx.restore();
}
// ---------- desk props: lamp, mug, book stack, ink bottle, glasses ----------
function drawProps(t, cx, cy) {
  // stack of two books, left of the open book
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(150 - cx, 1168 + cy, 110, 12, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.bookA, .97);
  ctx.beginPath(); ctx.roundRect(52 - cx, 1096 + cy, 196, 62, 8); ctx.fill();
  ctx.fillStyle = rgba(PAL.page, .95); ctx.fillRect(60 - cx, 1106 + cy, 180, 42);
  ctx.fillStyle = rgba(PAL.bookB, .97);
  ctx.beginPath(); ctx.roundRect(70 - cx, 1036 + cy, 168, 60, 8); ctx.fill();
  ctx.fillStyle = rgba(PAL.page, .95); ctx.fillRect(78 - cx, 1046 + cy, 152, 40);
  // mug with steam, far left on the desk
  const MX = 128 - cx, MY = 1360 + cy;
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(MX, MY + 66, 62, 10, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.mug, .97);
  ctx.beginPath(); ctx.roundRect(MX - 48, MY - 58, 96, 122, 12); ctx.fill();
  ctx.fillStyle = rgba(PAL.mugDark, .8); ctx.fillRect(MX - 48, MY + 34, 96, 30);
  ctx.strokeStyle = rgba(PAL.mug, .97); ctx.lineWidth = 13;
  ctx.beginPath(); ctx.arc(MX + 62, MY, 30, -1.2, 1.2); ctx.stroke();
  ctx.fillStyle = rgba(PAL.coffee, .97);
  ctx.beginPath(); ctx.ellipse(MX, MY - 56, 44, 11, 0, 0, 7); ctx.fill();
  // steam curls
  ctx.strokeStyle = 'rgba(242,234,216,0.55)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let k = 0; k < 3; k++) {
    const sx = MX - 24 + k * 24, ph = t * 1.4 + k * 2.1;
    ctx.beginPath();
    for (let i = 0; i <= 10; i++) {
      const u = i / 10;
      const x = sx + Math.sin(ph + u * 5) * 9 * u, y = MY - 72 - u * 86;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke();
  }
  // ink bottle, right of the book
  const IX = 902 - cx, IY = 1246 + cy;
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(IX, IY + 40, 44, 8, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba('#1c2340', .97);
  ctx.beginPath(); ctx.roundRect(IX - 34, IY - 30, 68, 70, 9); ctx.fill();
  ctx.fillStyle = rgba(PAL.inkWet, .9);
  ctx.beginPath(); ctx.ellipse(IX, IY - 30, 24, 7, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.penGold, .95); ctx.fillRect(IX - 34, IY + 6, 68, 7);
  // reading glasses on the desk, bottom centre-left
  const GX = 392 - cx, GY = 1420 + cy;
  ctx.strokeStyle = 'rgba(30,24,18,0.9)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(GX - 52, GY, 44, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.arc(GX + 52, GY, 44, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(GX - 10, GY - 8); ctx.quadraticCurveTo(GX, GY - 22, GX + 10, GY - 8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(GX - 96, GY - 6); ctx.lineTo(GX - 150, GY - 34); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(GX + 96, GY - 6); ctx.lineTo(GX + 150, GY - 34); ctx.stroke();
  // pencil lying by the book
  ctx.save(); ctx.translate(700 - cx, 1408 + cy); ctx.rotate(0.5);
  ctx.fillStyle = rgba('#d98a3a', .97); ctx.fillRect(-90, -6, 150, 12);
  ctx.fillStyle = rgba(PAL.page, .97);
  ctx.beginPath(); ctx.moveTo(60, -6); ctx.lineTo(88, 0); ctx.lineTo(60, 6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba('#2b2520', .97);
  ctx.beginPath(); ctx.moveTo(78, -2.4); ctx.lineTo(88, 0); ctx.lineTo(78, 2.4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba('#b34a3a', .97); ctx.fillRect(-104, -6, 14, 12);
  ctx.restore();
}
// ---------- the desk lamp, right end of the desk (already lit at t=0) ----------
function drawLamp(t, cx, cy) {
  const X = 928 - cx, Y = 1150 + cy;
  const breathe = 0.5 + 0.08 * Math.sin(t * 0.8);
  const gg = ctx.createRadialGradient(X - 40, Y - 190, 6, X - 40, Y - 190, 300);
  gg.addColorStop(0, `rgba(242,166,58,${0.5 * breathe})`);
  gg.addColorStop(1, 'rgba(242,166,58,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(X - 40, Y - 190, 300, 0, 7); ctx.fill();
  // base + angled stem
  ctx.fillStyle = rgba(PAL.lampBrass, .95);
  ctx.beginPath(); ctx.ellipse(X, Y - 4, 46, 10, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.lampBrass, .95); ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(X, Y - 8); ctx.lineTo(X - 6, Y - 150); ctx.lineTo(X - 52, Y - 196); ctx.stroke();
  // amber shade tilted toward the book
  ctx.save(); ctx.translate(X - 62, Y - 204); ctx.rotate(0.5);
  ctx.fillStyle = rgba(PAL.lampShade, .97);
  ctx.beginPath();
  ctx.moveTo(-46, -44); ctx.lineTo(46, -44); ctx.lineTo(64, 26); ctx.lineTo(-64, 26);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,230,180,0.95)';
  ctx.beginPath(); ctx.ellipse(0, 26, 60, 12, 0, 0, 7); ctx.fill();
  ctx.restore();
}
// ---------- golden sparkle as the last line lands, 46-50 s ----------
function drawSparks(t, cx, cy) {
  const g = eio(seg(t, 46, 47.5)) * (1 - ss(seg(t, 49.5, 51)));
  if (g <= 0) return;
  const X = 690 - cx, Y = 1050 + cy;
  ctx.save();
  const gg = ctx.createRadialGradient(X, Y, 4, X, Y, 150);
  gg.addColorStop(0, `rgba(247,217,138,${0.55 * g})`);
  gg.addColorStop(1, 'rgba(232,182,74,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(X, Y, 150, 0, 7); ctx.fill();
  ctx.fillStyle = `rgba(247,217,138,${0.9 * g})`;
  for (let k = 0; k < 8; k++) {
    const a = k * 0.8 + 0.3, r = 40 + 70 * g + k * 7;
    ctx.beginPath(); ctx.arc(X + Math.cos(a) * r, Y + Math.sin(a) * r * 0.75, 3.5, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- golden motes in the lamp light (foreground) ----------
function drawFg(t, cx, cy) {
  ctx.save();
  for (const m of MOTES) {
    const mx = m.x + Math.sin(t * 0.2 + m.ph) * 14 - cx * 1.4;
    const my = m.y + Math.sin(t * 0.15 + m.ph * 2) * 10 + cy * 1.4;
    const a = 0.3 + 0.3 * Math.sin(t * 1.1 + m.ph);
    ctx.globalAlpha = Math.max(0, a);
    ctx.fillStyle = '#f7d98a';
    ctx.beginPath(); ctx.arc(mx, my, m.r, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- mono label, clear band under the shelf ----------
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 34.0, 35.0)) * (1 - ss(seg(t, 39.0, 40.0))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba(PAL.halo, .9); ctx.shadowBlur = 8;
  ctx.fillText('START MID-SENTENCE.', 790 - cx, 600 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in PALE ink (dark room), max 4 ----------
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
  note(t, 8.0, 14.0, 420 - cx, 830 + cy, 90, 660, 'no clean page needed', { align: 'left', bend: 26, size: 30 });
  note(t, 21.0, 27.0, 400 - cx, 1050 + cy, 90, 700, 'messy is still yours', { align: 'left', bend: 26, size: 30 });
  note(t, 28.0, 34.0, 700 - cx, 1010 + cy, 640, 680, 'one honest line', { align: 'left', bend: 26, size: 30 });
  note(t, 40.0, 46.0, 720 - cx, 1180 + cy, 620, 700, 'do not leave it blank', { align: 'left', bend: 26, size: 30 });
}

// ---------- per-word subtitles: PALE ink on a dark halo ----------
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
  const bandH = lines.length * lh + 36;
  ctx.fillStyle = 'rgba(10,12,20,0.72)';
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
  drawDesk(t, cx, cy);
  drawProps(t, cx, cy);
  drawBook(t, cx, cy);
  drawLamp(t, cx, cy);
  drawSparks(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
