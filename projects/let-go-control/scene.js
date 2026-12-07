// Let Go of What You Can't Control — film 21 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE small paper boat on a slow river at dawn, tracked the whole film. Two
// hands set the boat on the water and open; the boat drifts slowly downstream
// past stones and a distant wooden bridge, never sinking — you cannot control
// the river, only your boat, and letting go is how the boat moves.
// Palette: river at dawn — soft blue-grey water, pale peach dawn sky, gentle
// mist; the ONLY strong colour is one small white paper boat with a single red
// stripe. No gold wash, no garden, no leaves.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: dawn sky + sun + clouds + distant
// bank + bridge + slow river + banks + stones + a few reeds + one paper boat
// + two hands + kingfisher + mist. LESSON from film 8: mid-layer parallax
// (0.55) shifts objects toward centre — objects beside the focus live on the
// MAIN layer (or much wider world-x). Camera nearly fixed. LIGHT FILM:
// subtitles and hand notes are DARK ink, with a light paper halo behind the
// subtitle block (the subtitle zone sits over mid-tone water).
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 4.373, 'Look at this river. You cannot tell it where to flow — and you were never meant to.'],
  ['v02', 7.0, 4.821, 'You grip the banks so tightly, trying to steer a current that was never yours to hold.'],
  ['v03', 14.5, 4.304, 'Holding on does not make the water listen. It only wears out your hands.'],
  ['v04', 21.5, 4.163, 'So open them. Set your little paper boat on the water — and let it go.'],
  ['v05', 27.5, 5.407, 'The river knows the way downstream. Your job was never the current. It was the boat.'],
  ['v06', 34.5, 4.13, 'What is truly yours will find its way back to you, around every bend.'],
  ['v07', 42.5, 4.409, 'Peace begins the moment you stop gripping what was never yours to hold.'],
  ['v08', 49.0, 3.933, "Let go of what you can't control. The river is already carrying you."],
];
window.VO = VO;
// Hands reveal ~1 s. Hands loosening ~14 s. Hands opening ~21 s. Boat on the
// water ~24 s. Boat drifting ~27 s. Kingfisher ~36 s. Bridge ~44 s. End card ~49 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 7.0, type: 'pencil' },
  { t: 14.0, type: 'rustle' },
  { t: 14.0, type: 'pencil' },
  { t: 21.0, type: 'pencil' },
  { t: 24.0, type: 'plop' },
  { t: 27.0, type: 'lap' },
  { t: 27.0, type: 'pencil' },
  { t: 34.0, type: 'pencil' },
  { t: 36.0, type: 'whirr' },
  { t: 41.0, type: 'pencil' },
  { t: 44.0, type: 'lap' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: river at dawn, one white boat with a red stripe ----------
const PAL = {
  skyTop: '#f6d9b8', skyMid: '#ecd3b4', skyLow: '#cfd8de',
  sun: '#f6d488',
  riverTop: '#aebcc4', riverMid: '#7e97a3', riverLow: '#5f7a88',
  bankSand: '#c9b896', bankSage: '#9aa88a', bankEdge: '#8a7a5e',
  stone: '#8a97a0', stoneDark: '#6e7d86',
  reed: '#7d8f6a', reedDark: '#5f7050',
  bridgeWood: '#6b4a2e', bridgeDark: '#4a2f1a',
  boatWhite: '#f6f2e8', boatShade: '#ddd5c2', boatRed: '#c33a2a',
  hand: '#d9a986', handDark: '#b98a64',
  kingOrange: '#d97b2e', kingBlue: '#3a6ea8',
  ink: '#2b2520',            // dark ink for subtitles/title on light film
  note: '#5a4632',           // warm brown for hand notes
  mono: '#5d6b74',           // cool grey-blue mono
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
const MOTES = [];
const CLOUDS = [];
const RIPPLES = [];
function build() {
  withSeed(21, () => {
    for (let i = 0; i < 8; i++) MOTES.push({ x: rnd(120, 960), y: rnd(700, 1550), r: rnd(1.5, 3.5), ph: rnd(0, 6.28), sp: rnd(6, 14) });
    CLOUDS.push({ x: 150, y: 150, rx: 90, ry: 18 });
    CLOUDS.push({ x: 900, y: 140, rx: 70, ry: 15 });
    for (let i = 0; i < 10; i++) RIPPLES.push({ x: rnd(240, 840), y: rnd(700, 1560), len: rnd(60, 150), ph: rnd(0, 6.28), sp: rnd(0.1, 0.3) });
  });
  window.PL_COUNTS = { far: 9, mid: 0, main: 17, fg: 3, motes: 8, notes: 4, mono: 1, totalObjects: 42 };
}

// ---------- the boat: set on the water ~24 s, drifts upstream in frame ----------
// Boat y: 1560 in the hands until 24 s, then drifts to 860 by 48 s (toward the
// distant bridge). Gentle x sway + bob. Never sinks.
const boatY = t => 1560 - 700 * ss(seg(t, 24, 48));
const boatX = t => 540 + 22 * Math.sin(t * 0.22) * ss(seg(t, 24, 48));
const boatBob = t => Math.sin(t * 1.2) * 4 * ss(seg(t, 24, 48));
const boatTilt = t => Math.sin(t * 0.7) * 0.04 * ss(seg(t, 24, 48));
// ---------- hands: cupped under the boat, loosen ~14 s, open ~21–24 s, fade by 27 s ----------
const handsOpen = t => ss(seg(t, 21, 24));
const handsFade = t => 1 - ss(seg(t, 24, 27));
// ---------- dawn light warming, 41–49 s ----------
const warmF = t => ss(seg(t, 41, 49));
// ---------- mist lifting, 41–49 s ----------
const mistF = t => 1 - 0.55 * ss(seg(t, 41, 49));

// ---------- sky + river: pale peach dawn sky, soft blue-grey water ----------
function drawSkyRiver(t, cx, cy) {
  const sg = ctx.createLinearGradient(0, 0, 0, 640);
  sg.addColorStop(0, rgba(PAL.skyTop, .97));
  sg.addColorStop(.6, rgba(mixc(PAL.skyMid, '#f2c48d', warmF(t) * 0.4), .97));
  sg.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, 640);
  const rg = ctx.createLinearGradient(0, 620, 0, H);
  rg.addColorStop(0, rgba(PAL.riverTop, .97)); rg.addColorStop(.5, rgba(PAL.riverMid, .97)); rg.addColorStop(1, rgba(PAL.riverLow, .97));
  ctx.fillStyle = rg; ctx.fillRect(0, 620, W, H - 620);
  // the horizon line where water meets the far bank
  ctx.fillStyle = 'rgba(90,107,116,0.5)'; ctx.fillRect(0, 618, W, 4);
  // slow ripple strokes drifting on the water
  ctx.save(); ctx.lineCap = 'round';
  for (const r of RIPPLES) {
    const rx = r.x + Math.sin(t * r.sp + r.ph) * 18 - cx;
    const ry = r.y + cy;
    ctx.strokeStyle = `rgba(244,242,232,${(0.16 + 0.08 * Math.sin(t * 0.8 + r.ph)).toFixed(3)})`;
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(rx - r.len / 2, ry); ctx.lineTo(rx + r.len / 2, ry); ctx.stroke();
  }
  ctx.restore();
}
// ---------- far: sun, clouds, distant bank + trees + wooden bridge ----------
function drawFar(t, cx, cy) {
  ctx.save();
  // --- low sun, upper right ---
  const SX = 880 - cx * .25, SY = 180 + cy * .25;
  const sunG = ctx.createRadialGradient(SX, SY, 6, SX, SY, 120);
  sunG.addColorStop(0, 'rgba(246,212,136,0.9)'); sunG.addColorStop(1, 'rgba(246,212,136,0)');
  ctx.fillStyle = sunG; ctx.fillRect(SX - 120, SY - 120, 240, 240);
  ctx.fillStyle = rgba(PAL.sun, .95);
  ctx.beginPath(); ctx.arc(SX, SY, 38, 0, 7); ctx.fill();
  // --- two soft clouds drifting slowly ---
  ctx.fillStyle = 'rgba(246,242,232,0.85)';
  for (const c of CLOUDS) {
    const mx = c.x + t * 3 - cx * .25;
    ctx.beginPath(); ctx.ellipse(mx, c.y + cy * .25, c.rx, c.ry, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(mx + c.rx * .5, c.y + c.ry * .5, c.rx * .6, c.ry * .7, 0, 0, 7); ctx.fill();
  }
  // --- distant bank: soft sage band + three small trees ---
  ctx.fillStyle = rgba(PAL.bankSage, .95);
  ctx.fillRect(0, 596 + cy * .25, W, 26);
  ctx.fillStyle = rgba(PAL.reedDark, .9);
  for (const [tx, tr] of [[150, 26], [850, 32], [1000, 22]]) {
    ctx.beginPath(); ctx.ellipse(tx - cx * .25, 590 + cy * .25, tr, tr * 1.3, 0, 0, 7); ctx.fill();
    ctx.fillRect(tx - cx * .25 - 3, 596 + cy * .25, 6, 22);
  }
  // --- wooden bridge in the distance: arched deck + rails + posts ---
  ctx.save();
  ctx.strokeStyle = rgba(PAL.bridgeWood, .95); ctx.fillStyle = rgba(PAL.bridgeWood, .95);
  ctx.lineCap = 'round';
  // deck: a gentle arch from (180, 720) to (900, 720), peaking at (540, 664)
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(180 - cx * .25, 720 + cy * .25);
  ctx.quadraticCurveTo(540 - cx * .25, 656 + cy * .25, 900 - cx * .25, 720 + cy * .25); ctx.stroke();
  // rail: a lighter arc above the deck
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(180 - cx * .25, 696 + cy * .25);
  ctx.quadraticCurveTo(540 - cx * .25, 636 + cy * .25, 900 - cx * .25, 696 + cy * .25); ctx.stroke();
  // posts joining deck and rail
  ctx.lineWidth = 5;
  for (const px of [250, 540, 830]) {
    const py = 720 - 56 * (1 - Math.pow((px - 540) / 360, 2)) + cy * .25;
    ctx.beginPath(); ctx.moveTo(px - cx * .25, py); ctx.lineTo(px - cx * .25, py - 26); ctx.stroke();
  }
  // two end posts down to the bank
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(180 - cx * .25, 720 + cy * .25); ctx.lineTo(180 - cx * .25, 640 + cy * .25); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(900 - cx * .25, 720 + cy * .25); ctx.lineTo(900 - cx * .25, 640 + cy * .25); ctx.stroke();
  ctx.restore();
  ctx.restore();
}
// ---------- banks, stones, reeds (main layer) ----------
function drawBanks(t, cx, cy) {
  ctx.save();
  // left bank: a sandy wedge along the left edge
  const lg = ctx.createLinearGradient(0, 620, 0, H);
  lg.addColorStop(0, rgba(PAL.bankSand, .97)); lg.addColorStop(1, rgba(PAL.bankEdge, .97));
  ctx.fillStyle = lg;
  ctx.beginPath();
  ctx.moveTo(0, 620); ctx.lineTo(150, 700); ctx.lineTo(190, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  // right bank: mirror wedge
  ctx.beginPath();
  ctx.moveTo(W, 620); ctx.lineTo(930, 700); ctx.lineTo(890, H); ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  // bank edge lines where sand meets water
  ctx.strokeStyle = 'rgba(138,122,94,0.7)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(150, 700); ctx.lineTo(190, H); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(930, 700); ctx.lineTo(890, H); ctx.stroke();
  // smooth river stones along both banks
  const stones = [
    [170, 820, 34, 22, 0.2], [185, 1050, 28, 18, -0.3], [160, 1300, 40, 24, 0.1], [180, 1620, 30, 20, 0.4],
    [910, 900, 30, 20, -0.2], [895, 1180, 38, 24, 0.3], [915, 1450, 26, 17, -0.1], [900, 1700, 34, 22, 0.2],
  ];
  for (const [sx, sy, rx, ry, rot] of stones) {
    ctx.save(); ctx.translate(sx - cx, sy + cy); ctx.rotate(rot);
    ctx.fillStyle = rgba(PAL.stone, .95);
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(244,242,232,0.35)';
    ctx.beginPath(); ctx.ellipse(-rx * .3, -ry * .35, rx * .45, ry * .4, 0, 0, 7); ctx.fill();
    ctx.restore();
  }
  // a few reeds at the banks — thin vertical strokes, not filler
  const reedClump = (x0, y0, n, h) => {
    for (let i = 0; i < n; i++) {
      const rx = x0 + (i - (n - 1) / 2) * 14, hh = h * (0.7 + 0.3 * ((i * 37) % 10) / 10);
      const pts = qcurve(rx, y0, rx + 6, y0 - hh, -4, 6);
      drawS(ctx, mk(pts, 5, i % 2 ? PAL.reed : PAL.reedDark, { prof: 'tip', nb: 0, a: .9 }), 1);
    }
  };
  reedClump(120 - cx, 1350 + cy, 5, 110);
  reedClump(960 - cx, 1150 + cy, 4, 90);
  ctx.restore();
}
// ---------- the paper boat: white origami boat, one red stripe ----------
// (bx, by) = boat centre; the boat bobs and tilts gently once it is on the water.
function drawBoat(t, cx, cy) {
  const p = ss(seg(t, 0.8, 2.8)); if (p <= 0) return;
  const bx = boatX(t) - cx, by = boatY(t) + boatBob(t) + cy;
  ctx.save(); ctx.globalAlpha = p;
  ctx.translate(bx, by); ctx.rotate(boatTilt(t));
  // faint reflection under the boat
  ctx.fillStyle = 'rgba(246,242,232,0.18)';
  ctx.beginPath(); ctx.ellipse(0, 52, 66, 10, 0, 0, 7); ctx.fill();
  // hull: a trapezoid, wider at the top
  ctx.fillStyle = rgba(PAL.boatWhite, .97);
  ctx.beginPath();
  ctx.moveTo(-70, 0); ctx.lineTo(70, 0); ctx.lineTo(38, 42); ctx.lineTo(-38, 42);
  ctx.closePath(); ctx.fill();
  // shaded side of the hull
  ctx.fillStyle = rgba(PAL.boatShade, .85);
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(70, 0); ctx.lineTo(38, 42); ctx.lineTo(0, 42);
  ctx.closePath(); ctx.fill();
  // the red stripe across the hull — the film's one strong colour accent
  ctx.fillStyle = rgba(PAL.boatRed, .95);
  ctx.beginPath();
  ctx.moveTo(-54, 14); ctx.lineTo(54, 14); ctx.lineTo(47, 30); ctx.lineTo(-47, 30);
  ctx.closePath(); ctx.fill();
  // two sail triangles meeting at the centre mast
  ctx.fillStyle = rgba(PAL.boatWhite, .97);
  ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(0, -66); ctx.lineTo(-4, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.boatShade, .9);
  ctx.beginPath(); ctx.moveTo(70, 0); ctx.lineTo(0, -66); ctx.lineTo(4, 0); ctx.closePath(); ctx.fill();
  // centre fold line
  ctx.strokeStyle = 'rgba(90,70,50,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, -66); ctx.lineTo(0, 42); ctx.stroke();
  ctx.restore();
  // ripples spreading from the boat once it is on the water
  if (t >= 24) {
    ctx.save();
    ctx.strokeStyle = 'rgba(244,242,232,0.5)'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    for (let k = 0; k < 2; k++) {
      const f = ((t * 0.35 + k * 0.5) % 1);
      ctx.globalAlpha = 0.5 * (1 - f);
      ctx.beginPath(); ctx.ellipse(bx, by + 46, 30 + f * 110, 8 + f * 14, 0, 0, 7); ctx.stroke();
    }
    ctx.restore();
  }
}
// ---------- two cupped hands holding the boat (stylised, from above) ----------
// Palms are shallow bowls under the boat; fingers arc up around it. They loosen
// ~14 s (fingers spread), open ~21–24 s (palms rotate out and sink), fade by 27 s.
function drawHands(t, cx, cy) {
  const p = ss(seg(t, 0.8, 2.8)) * handsFade(t); if (p <= 0) return;
  const open = handsOpen(t);
  const loosen = ss(seg(t, 14, 20));
  const bx = boatX(t) - cx, by = boatY(t) + cy;
  ctx.save(); ctx.globalAlpha = p;
  const hand = (side) => {
    // side: -1 left, +1 right
    const px = bx + side * (62 + open * 34);
    const py = by + 46 - open * 14;
    ctx.save(); ctx.translate(px, py); ctx.rotate(side * (0.10 + open * 0.30));
    // forearm extending down and outward — so the shape reads as a hand, not a bun
    ctx.fillStyle = rgba(PAL.hand, .97);
    ctx.beginPath(); ctx.ellipse(side * 58, 74, 36, 20, side * 0.45, 0, 7); ctx.fill();
    // palm: a flattened cupped bowl (wider than tall)
    ctx.beginPath(); ctx.ellipse(0, 0, 52, 30, 0, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(185,138,100,0.6)';
    ctx.beginPath(); ctx.ellipse(0, 4, 40, 20, 0, 0, 7); ctx.fill();
    // fingers: four longer strokes arcing up around the boat's hull
    ctx.strokeStyle = rgba(PAL.handDark, .9); ctx.lineWidth = 7; ctx.lineCap = 'round';
    for (let k = 0; k < 4; k++) {
      const fx = -30 + k * 20;
      const tipX = fx - side * (10 + k * 3) - side * loosen * 6;
      const tipY = -52 - loosen * 10 - k * 3;
      ctx.beginPath(); ctx.moveTo(fx, 2);
      ctx.quadraticCurveTo(fx + side * 8, -26, tipX, tipY); ctx.stroke();
    }
    // thumb on the outer side, reaching up
    ctx.beginPath(); ctx.moveTo(side * 46, 0);
    ctx.quadraticCurveTo(side * 62, -16, side * 54, -34); ctx.stroke();
    ctx.restore();
  };
  hand(-1); hand(1);
  ctx.restore();
}
// ---------- kingfisher crossing the sky, ~36–40 s ----------
function drawKingfisher(t, cx, cy) {
  const f = seg(t, 36, 40); if (f <= 0 || f >= 1) return;
  const kx = -60 + f * 1200 - cx, ky = 480 + Math.sin(f * Math.PI) * -60 + cy;
  const flap = Math.sin(t * 14) * 0.5;
  ctx.save(); ctx.translate(kx, ky);
  // body: small orange ellipse, blue wing
  ctx.fillStyle = rgba(PAL.kingOrange, .95);
  ctx.beginPath(); ctx.ellipse(0, 0, 16, 8, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.kingBlue, .95);
  ctx.beginPath(); ctx.ellipse(-2, -4, 12, 5, -0.4 + flap * 0.3, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.kingOrange, .95);
  ctx.beginPath(); ctx.moveTo(14, -2); ctx.lineTo(26, 0); ctx.lineTo(14, 3); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// ---------- mist bands + water sparkles (foreground) ----------
function drawFg(t, cx, cy) {
  ctx.save();
  // three mist bands drifting slowly over the water
  const mists = [[540, 820, 420, 26], [540, 1150, 480, 30], [540, 1450, 380, 24]];
  for (const [mx, my, rx, ry] of mists) {
    const drift = Math.sin(t * 0.12 + my) * 30;
    ctx.fillStyle = `rgba(246,242,232,${(0.22 * mistF(t)).toFixed(3)})`;
    ctx.beginPath(); ctx.ellipse(mx + drift - cx * 1.4, my + cy * 1.4, rx, ry, 0, 0, 7); ctx.fill();
  }
  // water sparkles twinkling in the light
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
// ---------- mono label: THE RIVER KNOWS THE WAY, 31–40.5 s ----------
// It sits in the clear upper-river band at y 780, centred — the boat is still
// below y 1000 while the label is up, and the bridge is at y 660–720, clear.
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 31.0, 32.0)) * (1 - ss(seg(t, 39.5, 40.5))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.fillText('THE RIVER KNOWS THE WAY', 540 - cx, 780 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in warm brown, max 4 ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba('#f4ead6', .9); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || PAL.note, (o.a ?? .95)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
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
  // notes live in the quiet water/bank bands, one at a time, never overlapping
  note(t, 7.0, 14.0, 400 - cx, 1300 + cy, 60, 980, 'you cannot steer the current', { align: 'left', bend: 60 });
  note(t, 14.0, 21.0, 500 - cx, 1560 + cy, 60, 1150, 'holding on only wears out your hands', { align: 'left', bend: 60 });
  note(t, 27.0, 34.0, 520 - cx, 1440 + cy, 60, 1150, 'your job was never the current', { align: 'left', bend: 60 });
  note(t, 34.0, 41.0, 560 - cx, 1050 + cy, 1020, 900, 'what is yours will find its way back', { align: 'right', bend: 40 });
}

// ---------- per-word subtitles: DARK ink on a light paper halo ----------
// The subtitle zone sits over mid-tone water, so a translucent cream band sits
// behind the text (light film, dark ink — halo, not a dark film).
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
  // light paper halo behind the whole subtitle block
  const bandH = lines.length * lh + 36;
  ctx.fillStyle = 'rgba(244,234,214,0.88)';
  roundRect(60, y0 - 52, 960, bandH, 18); ctx.fill();
  ctx.shadowColor = rgba('#f4ead6', .9); ctx.shadowBlur = 10;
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
  drawSkyRiver(t, cx, cy);
  drawFar(t, cx, cy);
  drawBanks(t, cx, cy);
  drawHands(t, cx, cy);
  drawBoat(t, cx, cy);
  drawKingfisher(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
