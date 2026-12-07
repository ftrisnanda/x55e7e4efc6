// Fear Is a Compass — film 18 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE lantern on a dark forest path, tracked the whole film. The lantern
// moves slowly forward up the path while the trees part ahead — fear is not
// a wall, it is a compass, and you only need light for the next step.
// Palette: deep indigo night + misty grey-blue fog; the ONLY warm colour is
// the amber lantern glow. No gold wash, no garden, no leaves as filler
// (pine silhouettes are the forest, not decoration).
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: sky + moon + path + pines +
// lantern + signpost + compass rose in the dirt. LESSON from film 8:
// mid-layer parallax (0.55) shifts objects toward centre — objects beside
// the focus live on the MAIN layer (or much wider world-x). Camera nearly fixed.
// DARK FILM: subtitles and hand notes are PALE ink over a dark halo.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
// v04 starts at 21.5 because v03 (6.848 s) overruns the 21.0 grid slot.
const VO = [
  ['v01', 0.0, 5.309, 'Look at this path. It is dark, it is narrow, and every part of you wants to turn back.'],
  ['v02', 7.0, 4.768, 'That fear is not a wall. It is a compass — and it points at what matters most.'],
  ['v03', 14.5, 6.848, 'The thing that scares you is usually the thing worth doing. Fear only guards the door to the life you want.'],
  ['v04', 21.5, 4.96, "So don't run from the dark. Walk into it — one step, one breath, one small light."],
  ['v05', 27.5, 6.138, 'The lantern does not light the whole forest. It only lights the next step — and the next step is enough.'],
  ['v06', 34.5, 5.376, 'Every step in the dark makes the path a little less dark. The trees are already parting.'],
  ['v07', 42.5, 3.817, 'On the other side of this fear is the person you are trying to become.'],
  ['v08', 49.0, 1.905, 'Fear is a compass. Follow it.'],
];
window.VO = VO;
// Lantern reveal ~1 s. Lantern moves forward ~8 s. Signpost ~20 s.
// Footsteps in the dirt ~24 s. Pines part ~36 s. Fireflies brighten ~44 s.
// End card ~49 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 7.0, type: 'pencil' },
  { t: 8.0, type: 'crickets' },
  { t: 10.0, type: 'brush', d: 2.0 },
  { t: 14.0, type: 'pencil' },
  { t: 20.0, type: 'brush', d: 2.0 },
  { t: 24.0, type: 'footsteps' },
  { t: 27.0, type: 'pencil' },
  { t: 30.0, type: 'brush', d: 2.4 },
  { t: 36.0, type: 'pencil' },
  { t: 41.0, type: 'pencil' },
  { t: 44.0, type: 'owl' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: deep indigo night, one amber lantern glow ----------
const PAL = {
  skyTop: '#141d33', skyMid: '#1e2c47', skyLow: '#2a3a58',
  groundTop: '#16233a', groundLow: '#0b1220',
  treeLine: '#1a2740',
  pine: '#101a2c', pineEdge: '#2a3a58',
  mist: '#8fa3bd',
  pathTop: '#46382a', pathLow: '#241c15', pathEdge: '#1c150f',
  stone: '#4a3d2c', footprint: '#140e0a',
  lanternGlow: '#ffb347', flame: '#ffcf7a', flameCore: '#fff2c8',
  metal: '#232323', wood: '#4a3626', woodDark: '#33241a',
  ink: '#eef2f6',            // pale ink for subtitles/title on dark sky
  note: '#d8c9a8',           // pale warm brown for hand notes
  mono: '#a8b8cc',           // pale slate mono
  moon: '#e8eef4',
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

// ---------- world: stroke lists built once, painted in over time ----------
const STARS = [];
const FIREFLIES = [];
function build() {
  withSeed(18, () => {
    for (let i = 0; i < 14; i++) STARS.push({ x: rnd(120, 960), y: rnd(120, 600), r: rnd(1, 2.2), a: rnd(.4, .9), ph: rnd(0, 6.28) });
    for (let i = 0; i < 8; i++) FIREFLIES.push({ x: rnd(150, 930), y: rnd(900, 1700), r: rnd(2.5, 4), ph: rnd(0, 6.28), sp: rnd(.3, .7) });
  });
  window.PL_COUNTS = { far: 5, mid: 0, main: 28, fg: 2, motes: 8, notes: 4, mono: 1, totalObjects: 48 };
}

// ---------- the lantern's journey up the path ----------
// progress 0 at t=2 (lantern low, y 1560) to 1 at t=54 (lantern up, y 1020)
const lanPr = t => ss(seg(t, 2, 54));
const lanY = t => 1560 - 540 * lanPr(t);
const lanX = t => 540 + 18 * Math.sin(lanPr(t) * 3.0);
const lanS = t => 1.15 - 0.4 * lanPr(t);
// pines nearest the path part outward after ~36 s
const partF = t => ss(seg(t, 36, 44));

// ---------- night sky + ground: deep indigo gradient ----------
function drawWall(t, cx, cy) {
  const sg = ctx.createLinearGradient(0, 0, 0, 760);
  sg.addColorStop(0, rgba(PAL.skyTop, .97)); sg.addColorStop(.6, rgba(PAL.skyMid, .97)); sg.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, 760);
  const gg = ctx.createLinearGradient(0, 700, 0, H);
  gg.addColorStop(0, rgba(PAL.groundTop, .97)); gg.addColorStop(1, rgba(PAL.groundLow, .97));
  ctx.fillStyle = gg; ctx.fillRect(0, 700, W, H - 700);
  // faint cool wash from the moon across the sky
  const wash = ctx.createRadialGradient(860 - cx * .25, 210 + cy * .25, 20, 860 - cx * .25, 210 + cy * .25, 520);
  wash.addColorStop(0, 'rgba(232,238,244,0.10)'); wash.addColorStop(1, 'rgba(232,238,244,0)');
  ctx.fillStyle = wash; ctx.fillRect(0, 0, W, 760);
}
// ---------- moon, stars, distant tree line, mist bands (far) ----------
function drawFar(t, cx, cy) {
  const p = ss(seg(t, 0.8, 2.8)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  // moon, top-right, clear of the end-card title band (x 300–780)
  const MX = 860 - cx * .25, MY = 210 + cy * .25;
  const halo = ctx.createRadialGradient(MX, MY, 8, MX, MY, 130);
  halo.addColorStop(0, 'rgba(232,238,244,0.28)'); halo.addColorStop(1, 'rgba(232,238,244,0)');
  ctx.fillStyle = halo; ctx.fillRect(MX - 130, MY - 130, 260, 260);
  ctx.fillStyle = rgba(PAL.moon, .95);
  ctx.beginPath(); ctx.arc(MX, MY, 34, 0, 7); ctx.fill();
  // a faint crater shadow so the moon is not a flat disc
  ctx.fillStyle = 'rgba(180,195,215,0.35)';
  ctx.beginPath(); ctx.arc(MX - 10, MY - 6, 8, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(MX + 12, MY + 10, 5, 0, 7); ctx.fill();
  // stars, twinkling gently
  for (const s of STARS) {
    ctx.globalAlpha = p * s.a * (.7 + .3 * Math.sin(t * 1.2 + s.ph));
    ctx.fillStyle = '#e8eef4';
    ctx.beginPath(); ctx.arc(s.x - cx * .25, s.y + cy * .25, s.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = p;
  // distant tree line along the horizon (y ~690–760): low dark triangles
  ctx.fillStyle = rgba(PAL.treeLine, .9);
  ctx.beginPath();
  ctx.moveTo(0, 760);
  withSeed(18, () => {
    let x = -20;
    while (x < 1100) { const w = rnd(50, 110), h = rnd(28, 62); ctx.lineTo(x + w / 2, 760 - h); ctx.lineTo(x + w, 760); x += w; }
  });
  ctx.lineTo(1080, 760); ctx.closePath(); ctx.fill();
  // mist bands drifting slowly across the ground
  ctx.fillStyle = 'rgba(143,163,189,0.07)';
  for (let i = 0; i < 3; i++) {
    const mx = 200 + i * 340 + Math.sin(t * .12 + i * 2.1) * 40 - cx * .25;
    const my = 860 + i * 260 + cy * .25;
    ctx.beginPath(); ctx.ellipse(mx, my, 380, 34, 0, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- one pine silhouette: trunk + 3 stacked triangles ----------
function pine(x, baseY, h, w, cx, cy, dx = 0) {
  const X = x + dx - cx;
  ctx.fillStyle = rgba(PAL.pine, .97);
  // trunk
  ctx.fillRect(X - 8, baseY - 70 + cy, 16, 70);
  // tiers, bottom to top
  const tiers = [[1.0, .45], [.78, .35], [.55, .28]];
  let ty = baseY - 60 + cy;
  for (const [fw, fh] of tiers) {
    const th = h * fh, tw = w * fw / 2;
    ctx.beginPath();
    ctx.moveTo(X - tw, ty); ctx.lineTo(X + tw, ty); ctx.lineTo(X, ty - th); ctx.closePath(); ctx.fill();
    ty -= th * .62;
  }
  // one pale edge on the moon side so the silhouette is not a flat cut-out
  ctx.strokeStyle = rgba(PAL.pineEdge, .45); ctx.lineWidth = 2; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(X + w * .42, baseY - 70 + cy); ctx.lineTo(X + 6, baseY - 70 - h * .72 + cy); ctx.stroke();
}
// ---------- the dirt path winding up to the horizon ----------
function drawPath(t, cx, cy) {
  const p = ss(seg(t, 0.5, 2.5)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const pg = ctx.createLinearGradient(0, 700 + cy, 0, H);
  pg.addColorStop(0, rgba(PAL.pathTop, .97)); pg.addColorStop(1, rgba(PAL.pathLow, .97));
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.moveTo(400 - cx, 1920 + cy);
  ctx.quadraticCurveTo(460 - cx, 1500 + cy, 490 - cx, 1100 + cy);
  ctx.quadraticCurveTo(510 - cx, 900 + cy, 505 - cx, 700 + cy);
  ctx.lineTo(575 - cx, 700 + cy);
  ctx.quadraticCurveTo(585 - cx, 900 + cy, 590 - cx, 1100 + cy);
  ctx.quadraticCurveTo(620 - cx, 1500 + cy, 680 - cx, 1920 + cy);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAL.pathEdge, .6); ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(400 - cx, 1920 + cy);
  ctx.quadraticCurveTo(460 - cx, 1500 + cy, 490 - cx, 1100 + cy);
  ctx.quadraticCurveTo(510 - cx, 900 + cy, 505 - cx, 700 + cy);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(680 - cx, 1920 + cy);
  ctx.quadraticCurveTo(620 - cx, 1500 + cy, 590 - cx, 1100 + cy);
  ctx.quadraticCurveTo(585 - cx, 900 + cy, 575 - cx, 700 + cy);
  ctx.stroke();
  // a few small stones along the path edges
  ctx.fillStyle = rgba(PAL.stone, .9);
  const stones = [[430, 1750, 14, 8], [640, 1620, 11, 7], [500, 1380, 12, 7], [585, 1240, 10, 6], [520, 1010, 9, 6], [570, 860, 8, 5]];
  for (const [sx, sy, rx, ry] of stones) { ctx.beginPath(); ctx.ellipse(sx - cx, sy + cy, rx, ry, 0, 0, 7); ctx.fill(); }
  // footprints appearing behind the lantern, one pair at a time (~24–44 s)
  for (let i = 0; i < 10; i++) {
    const fp = ss(seg(t, 24 + i * 2, 25 + i * 2)); if (fp <= 0) continue;
    const fy = 1760 - i * 58, fx = 540 + (i % 2 ? 13 : -13) - cx;
    ctx.save(); ctx.globalAlpha = p * fp;
    ctx.fillStyle = rgba(PAL.footprint, .55);
    ctx.beginPath(); ctx.ellipse(fx, fy + cy, 9, 15, i % 2 ? .12 : -.12, 0, 7); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
// ---------- pines on both sides of the path (main layer) ----------
// The two pines nearest the path part outward after ~36 s.
function drawPines(t, cx, cy) {
  const p = ss(seg(t, 0.6, 2.6)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const pf = partF(t);
  pine(110, 950, 560, 190, cx, cy);
  pine(250, 1080, 470, 160, cx, cy);
  pine(55, 1200, 640, 220, cx, cy);
  pine(330, 1000, 500, 170, cx, cy, -55 * pf);   // parting pair, left
  pine(960, 980, 540, 200, cx, cy);
  pine(820, 1120, 450, 160, cx, cy);
  pine(1030, 1250, 620, 210, cx, cy);
  pine(750, 1000, 500, 170, cx, cy, 55 * pf);    // parting pair, right
  ctx.restore();
}
// ---------- wooden signpost, right of the path, arrow pointing forward ----------
function drawSignpost(t, cx, cy) {
  const p = ss(seg(t, 18, 20)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  const X = 730 - cx, Y0 = 1040 + cy;
  ctx.fillStyle = rgba(PAL.wood, .97);
  ctx.fillRect(X - 7, Y0, 14, 190);                       // post
  ctx.beginPath();                                         // arrow board, pointing left toward the path
  ctx.moveTo(X - 7, Y0 + 20); ctx.lineTo(X - 110, Y0 + 20);
  ctx.lineTo(X - 135, Y0 + 45); ctx.lineTo(X - 110, Y0 + 70);
  ctx.lineTo(X - 7, Y0 + 70); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.woodDark, .9);
  ctx.fillRect(X - 7, Y0 + 20, 6, 50);                    // board edge shadow
  ctx.beginPath(); ctx.arc(X - 100, Y0 + 45, 4, 0, 7); ctx.fill(); // nail
  ctx.restore();
}
// ---------- compass rose drawn in the dirt, left of the path ----------
function drawCompass(t, cx, cy) {
  const p = ss(seg(t, 2.0, 4.0)); if (p <= 0) return;
  const X = 330 - cx, Y = 1400 + cy;
  ctx.save(); ctx.globalAlpha = p * .9;
  ctx.strokeStyle = rgba(PAL.mono, .85); ctx.lineWidth = 2.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(X, Y, 52, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.arc(X, Y, 8, 0, 7); ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, L = i % 2 ? 12 : 22;
    ctx.beginPath();
    ctx.moveTo(X + Math.cos(a) * (52 - L), Y + Math.sin(a) * (52 - L));
    ctx.lineTo(X + Math.cos(a) * 52, Y + Math.sin(a) * 52);
    ctx.stroke();
  }
  // needle: amber north, pale south — pointing up the path
  ctx.fillStyle = rgba(PAL.lanternGlow, .95);
  ctx.beginPath(); ctx.moveTo(X, Y - 44); ctx.lineTo(X - 9, Y + 4); ctx.lineTo(X + 9, Y + 4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.ink, .8);
  ctx.beginPath(); ctx.moveTo(X, Y + 44); ctx.lineTo(X - 9, Y + 4); ctx.lineTo(X + 9, Y + 4); ctx.closePath(); ctx.fill();
  ctx.font = '400 18px "IBM Plex Mono"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = rgba(PAL.mono, .9);
  ctx.fillText('N', X, Y - 68);
  ctx.restore();
}
// ---------- THE lantern: warm amber glow travelling up the path ----------
function drawLantern(t, cx, cy) {
  const p = ss(seg(t, 0.5, 2.0)); if (p <= 0) return;
  const X = lanX(t) - cx, Y = lanY(t) + cy, s = lanS(t);
  ctx.save(); ctx.globalAlpha = p;
  // warm glow around the lantern, pulsing gently with the flame
  const glow = ctx.createRadialGradient(X, Y, 8, X, Y, 220 * s);
  glow.addColorStop(0, `rgba(255,179,71,${(0.34 * (0.85 + 0.15 * Math.sin(t * 2))).toFixed(3)})`);
  glow.addColorStop(1, 'rgba(255,179,71,0)');
  ctx.fillStyle = glow; ctx.fillRect(X - 220 * s, Y - 220 * s, 440 * s, 440 * s);
  // pool of light on the dirt below the lantern
  ctx.fillStyle = 'rgba(255,179,71,0.16)';
  ctx.beginPath(); ctx.ellipse(X, Y + 95 * s, 90 * s, 18 * s, 0, 0, 7); ctx.fill();
  // handle
  ctx.strokeStyle = rgba(PAL.metal, .97); ctx.lineWidth = 5 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(X, Y - 52 * s, 26 * s, Math.PI, 0); ctx.stroke();
  // cap
  ctx.fillStyle = rgba(PAL.metal, .97);
  ctx.beginPath();
  ctx.moveTo(X - 26 * s, Y - 50 * s); ctx.lineTo(X + 26 * s, Y - 50 * s);
  ctx.lineTo(X + 18 * s, Y - 34 * s); ctx.lineTo(X - 18 * s, Y - 34 * s);
  ctx.closePath(); ctx.fill();
  // glass: warm gradient, brighter at the flame
  const gg = ctx.createLinearGradient(0, Y - 34 * s, 0, Y + 52 * s);
  gg.addColorStop(0, rgba(PAL.flame, .95)); gg.addColorStop(1, rgba(PAL.lanternGlow, .95));
  ctx.fillStyle = gg;
  ctx.beginPath();
  ctx.moveTo(X - 24 * s, Y - 34 * s); ctx.lineTo(X + 24 * s, Y - 34 * s);
  ctx.lineTo(X + 20 * s, Y + 52 * s); ctx.lineTo(X - 20 * s, Y + 52 * s);
  ctx.closePath(); ctx.fill();
  // flame: a small teardrop, flickering
  const fl = 1 + 0.12 * Math.sin(t * 7 + 1);
  ctx.fillStyle = rgba(PAL.flameCore, .98);
  ctx.beginPath();
  ctx.moveTo(X, Y - 18 * s * fl);
  ctx.quadraticCurveTo(X + 11 * s, Y + 6 * s, X, Y + 16 * s);
  ctx.quadraticCurveTo(X - 11 * s, Y + 6 * s, X, Y - 18 * s * fl);
  ctx.fill();
  // frame bars + base
  ctx.fillStyle = rgba(PAL.metal, .97);
  ctx.fillRect(X - 26 * s, Y - 34 * s, 5 * s, 86 * s);
  ctx.fillRect(X + 21 * s, Y - 34 * s, 5 * s, 86 * s);
  ctx.fillRect(X - 28 * s, Y + 52 * s, 56 * s, 10 * s);
  ctx.beginPath(); ctx.arc(X, Y - 60 * s, 5 * s, 0, 7); ctx.fill();
  ctx.restore();
}
// ---------- mist wisps + fireflies in the foreground ----------
function drawFg(t, cx, cy) {
  ctx.save();
  // mist wisps drifting low across the path
  ctx.fillStyle = 'rgba(143,163,189,0.10)';
  for (let i = 0; i < 3; i++) {
    const mx = 300 + i * 260 + Math.sin(t * .15 + i * 1.7) * 60 - cx * 1.4;
    const my = 1050 + i * 300 + cy * 1.4;
    ctx.beginPath(); ctx.ellipse(mx, my, 300, 26, 0, 0, 7); ctx.fill();
  }
  // fireflies: small amber dots pulsing and drifting, brighter after ~44 s
  const bright = 0.6 + 0.4 * ss(seg(t, 40, 48));
  for (const f of FIREFLIES) {
    const fx = f.x + Math.sin(t * f.sp + f.ph) * 26 - cx * 1.4;
    const fy = f.y + Math.cos(t * f.sp * .8 + f.ph) * 18 + cy * 1.4;
    const a = bright * (.35 + .55 * Math.abs(Math.sin(t * 1.4 + f.ph)));
    ctx.globalAlpha = a * .25;
    ctx.fillStyle = PAL.flame;
    ctx.beginPath(); ctx.arc(fx, fy, f.r * 3, 0, 7); ctx.fill();
    ctx.globalAlpha = a;
    ctx.beginPath(); ctx.arc(fx, fy, f.r, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- mono label: FEAR POINTS NORTH, 31–40.5 s ----------
// It sits in the clear sky band at y 180, centred — the moon is at x 860,
// the title band (y 250–550) is untouched, nothing strikes through it
// (film 12 lesson: keep labels out of other objects' way).
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 31.0, 32.0)) * (1 - ss(seg(t, 39.5, 40.5))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.fillText('FEAR POINTS NORTH', 540 - cx, 180 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in pale warm brown, max 4 ----------
// DARK FILM: the halo behind notes is dark, not paper-coloured.
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba('#0b1220', .9); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || PAL.note, (o.a ?? .95)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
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
  // notes live in the quiet ground/sky, one at a time, never overlapping
  note(t, 7.0, 14.0, 545 - cx, 1495 + cy, 1010, 1330, 'fear points at what matters', { align: 'right', bend: 60 });
  note(t, 14.0, 20.0, 540 - cx, 900 + cy, 60, 1300, 'the thing that scares you', { align: 'left', bend: 80 });
  note(t, 27.0, 34.0, 540 - cx, 1250 + cy, 1010, 1560, 'the next step is enough', { align: 'right', bend: 60 });
  note(t, 41.0, 47.0, 770 - cx, 950 + cy, 1010, 1560, 'the trees are already parting', { align: 'right', bend: 60 });
}

// ---------- per-word subtitles: PALE ink on the dark night, dark halo ----------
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
  ctx.shadowColor = rgba('#0b1220', .95); ctx.shadowBlur = 18;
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
  drawWall(t, cx, cy);
  drawFar(t, cx, cy);
  drawPath(t, cx, cy);
  drawPines(t, cx, cy);
  drawSignpost(t, cx, cy);
  drawCompass(t, cx, cy);
  drawLantern(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
