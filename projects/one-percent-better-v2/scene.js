// One Percent Better Every Day — v2 picture rebuild (NEW DIRECTION, 7 Dec 2026)
// PICTURE ONLY: story, script, VO, music and mix are v1's (unchanged).
// v1's verdict: too monotonous — only plants, all warm yellow/gold, no focus.
// v2 builds this film's OWN world from its own words (1% better every day,
// small daily growth, day 1 -> day 365):
// paper, ink, and sage. Warm paper white, ink black/blue-grey, one muted
// sage green for the growing thing. No gold wash, no garden green mass.
// ONE small sprout in ONE pot on a desk, next to a wall calendar — the same
// sprout tracked day by day, growing a little each day, the calendar's days
// crossed off as they pass. Focus = that one sprout + the calendar.
// Motifs (all from this film's context): a desk, one terracotta pot, one
// sprout (its own few leaves only — it IS the subject, not filler), a wall
// calendar with days crossed off, a ruler with a climbing marker, a pencil,
// a glass of water, a watering can, soft pale window light. No garden, no
// forest, no grove. Technique is still Watercolor Brush (translucent
// strokes, dry-brush, hand notes, painting-in) — the world is film 2's own,
// not the demo's garden, not film 5's night house, not film 0's drought,
// not film 1's dawn sea. ~46 deliberate objects, not 374.
// Painting beats land on the v1 mix's SFX times (brush 0.5/12/17/25/41,
// pencil 5.5/12/25/42, ring 19, rain 32, page 24/58.5, birds 38, bloom 50),
// so the v1 mix is reused unchanged (snapshotted as out/mix-v1.wav).
const DUR = 60; window.DUR = DUR;
// id, start, duration, English (v1 VO table, unchanged — real Kokoro durations).
const VO = [
  ['v01', 0.0, 3.691, 'Day one, the sprout looks exactly the same as yesterday.'],
  ['v02', 3.9, 3.812, 'You water it. You wait. And nothing seems to change at all.'],
  ['v03', 10.0, 6.754, 'But under the soil, one percent is happening. A root reaches a little further, a leaf opens a little wider.'],
  ['v04', 17.0, 4.253, 'One percent is too small to see today, and far too big to ignore.'],
  ['v05', 24.0, 6.921, 'A new leaf today. A taller stem tomorrow. A thin new ring around the trunk, one quiet day at a time.'],
  ['v06', 32.0, 7.079, 'Rain comes, and sun comes, and some days feel like nothing is growing at all. You keep watering it anyway.'],
  ['v07', 41.0, 6.599, 'Keep showing up. Three hundred and sixty-five small days later, you will not recognize the garden you grew.'],
  ['v08', 51.0, 4.777, 'One percent better, every day. That is exactly how a forest begins.'],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 }, { t: 5.5, type: 'pencil' },
  { t: 10.0, type: 'brush', d: 2.0 }, { t: 12.0, type: 'pencil' },
  { t: 17.0, type: 'brush', d: 2.0 }, { t: 19.0, type: 'ring' },
  { t: 24.0, type: 'page' }, { t: 25.0, type: 'brush', d: 2.0 },
  { t: 32.0, type: 'rain' }, { t: 38.0, type: 'birds' },
  { t: 41.0, type: 'brush', d: 2.4 }, { t: 50.0, type: 'bloom' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: paper, ink, sage ----------
const PAL = {
  wallTop: '#f7f1e4', wallBot: '#ece1c9',
  desk: '#d9c3a5', deskDeep: '#c2a37e', deskEdge: '#a8875f',
  ink: '#2b2520', inkSoft: '#4a4238',
  sage: '#7a8b6f', sageDeep: '#5d7a5c', sagePale: '#a8b89a', sageLight: '#c3cdb2',
  pot: '#b0704f', potDeep: '#96573c', potRim: '#c98a67',
  soil: '#6b4a38', soilDeep: '#54382a',
  ruler: '#e8dcc0', rulerMark: '#2b2520',
  pencil: '#d9a441', pencilTip: '#2b2520',
  glass: '#b8c8c4', water: '#9db8b8',
  can: '#7a8b6f', canDeep: '#5d7a5c',
  winSkyTop: '#e4eae6', winSkyBot: '#c3d2d2',
  roof: '#8fa0a4', roofDeep: '#7a8f94',
  rain: '#7d9aa0',
};
// camera: nearly fixed on one place, small drift only (film 0 v4 convention)
const LAY = {
  far: { par: .25, gy: 1150, alpha: .9 },
  mid: { par: .55, gy: 1250, alpha: .95 },
  main: { par: 1, gy: 1330, alpha: 1 },
  fg: { par: 1.55, gy: 1920, alpha: 1 },
};
const camXf = monotone([[0, 0], [16, 0], [26, 10], [34, 30], [42, 50], [50, 30], [60, 40]]);
const camYf = t => -20 * eio(seg(t, 41, 48));
const lx = (l, wx, cx) => 540 + (wx - 540) * LAY[l].par - cx * LAY[l].par;
const w2s = (t, wx, wy) => [wx - camXf(t), wy + camYf(t)];

// ---------- world: stroke lists built once, painted in over time ----------
const OBJ = {};
function S(list, pts, w, col, o = {}) { list.push(mk(pts, w, col, o)); return list; }
function addObj(name, lay, wx, gy, t0, t1, buildFn) {
  const list = []; buildFn(list);
  OBJ[name] = { list, lay, wx, gy, t0, t1 };
  return OBJ[name];
}
function drawObj(name, t, cx, cy, alphaMul = 1) {
  const o = OBJ[name]; if (!o) return;
  const p = ss(seg(t, o.t0, o.t1)); if (p <= 0) return;
  const X = lx(o.lay, o.wx, cx), Y = o.gy + cy * LAY[o.lay].par;
  ctx.setTransform(1, 0, 0, 1, X, Y);
  ctx.globalAlpha = LAY[o.lay].alpha * alphaMul;
  drawList(ctx, o.list, p);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
}

const HERO = {};
function build() {
  // ---- far: the window's outside world — pale sky, rooftops, one cloud ----
  addObj('winSky', 'far', 250, 420, 0.5, 3.0, L => {
    S(L, qcurve(-190, -40, 190, -30, 0, 8), 90, PAL.winSkyTop, { prof: 'leaf', nb: 0, a: .8 });
    S(L, qcurve(-190, 60, 190, 70, 0, 8), 80, PAL.winSkyBot, { prof: 'leaf', nb: 0, a: .7 });
  });
  addObj('rooftops', 'far', 250, 640, 0.8, 3.2, L => {
    // house silhouettes: roof slab + body (triangle outlines read as mountains)
    for (const [x0, x1, col] of [[-180, -60, PAL.roof], [-40, 100, PAL.roofDeep], [110, 190, PAL.roof]]) {
      S(L, qcurve(x0 + 8, -18, x1 - 8, -18, 0, 6), 40, col, { prof: 'leaf', nb: 0, a: .55 });
      S(L, qcurve(x0 + 14, 40, x1 - 14, 40, 0, 6), 58, col, { prof: 'leaf', nb: 0, a: .38 });
    }
    S(L, qcurve(-190, 44, 190, 44, 0, 8), 26, PAL.roof, { prof: 'leaf', nb: 0, a: .4 });
  });
  addObj('winCloud', 'far', 250, 300, 1.0, 3.0, L => {
    S(L, qcurve(-120, -16, 40, -10, 0, 8), 30, '#eef1ec', { prof: 'leaf', nb: 5, a: .5 });
    S(L, qcurve(-90, 10, 70, 14, 0, 8), 24, '#eef1ec', { prof: 'leaf', nb: 5, a: .45 });
  });
  // ---- mid: the window frame (ink-brown, 4 panes, mullion cross) ----
  addObj('winFrame', 'mid', 250, 420, 0.5, 3.0, L => {
    S(L, [[-182, -292], [182, -292]], 14, PAL.inkSoft, { prof: 'even', nb: 0, a: .9 });
    S(L, [[-182, 292], [182, 292]], 14, PAL.inkSoft, { prof: 'even', nb: 0, a: .9 });
    S(L, [[-182, -292], [-182, 292]], 14, PAL.inkSoft, { prof: 'even', nb: 0, a: .9 });
    S(L, [[182, -292], [182, 292]], 14, PAL.inkSoft, { prof: 'even', nb: 0, a: .9 });
    S(L, [[0, -292], [0, 292]], 10, PAL.inkSoft, { prof: 'even', nb: 0, a: .85 });
    S(L, [[-182, 0], [182, 0]], 10, PAL.inkSoft, { prof: 'even', nb: 0, a: .85 });
    S(L, qcurve(-200, 300, 200, 300, 0, 8), 20, PAL.inkSoft, { prof: 'leaf', nb: 0, a: .8 });
  });
  // ---- mid: the calendar — sheet, grid, header; X marks + gauge are drawn live ----
  addObj('calendar', 'mid', 820, 370, 0.6, 3.2, L => {
    S(L, qcurve(-186, -236, 186, -236, 0, 8), 18, '#e5dcc6', { prof: 'leaf', nb: 0, a: .5 });
    // sheet: horizontal wash bands (a single diagonal fill read as a blob
    // and overlapped the window frame in round 1)
    for (let k = 0; k < 5; k++)
      S(L, qcurve(-180, -200 + k * 100, 180, -200 + k * 100, 0, 8), 108, '#fbf6ea', { prof: 'even', nb: 0, a: .92 });
    for (let c = 0; c <= 7; c++) S(L, [[-161 + c * 46, -20], [-161 + c * 46, 210]], 1.6, PAL.ink, { prof: 'even', nb: 0, a: .35 });
    for (let r = 0; r <= 5; r++) S(L, [[-161, -20 + r * 46], [161, -20 + r * 46]], 1.6, PAL.ink, { prof: 'even', nb: 0, a: .35 });
  });
  // ---- mid: the ruler, standing on the desk beside the pot ----
  addObj('ruler', 'mid', 825, 1140, 1.0, 3.0, L => {
    S(L, qcurve(-16, -380, 16, 260, 0, 8), 34, '#e3d3ac', { prof: 'leaf', nb: 0, a: .92 });
    S(L, [[-16, -380], [-16, 260]], 2.5, PAL.rulerMark, { prof: 'even', nb: 0, a: .55 });
    S(L, [[16, -380], [16, 260]], 2.5, PAL.rulerMark, { prof: 'even', nb: 0, a: .55 });
    for (let k = 0; k <= 15; k++) {
      const y = -370 + k * 42, w = k % 3 === 0 ? 22 : 12;
      S(L, [[-16, y], [-16 + w, y]], 2, PAL.rulerMark, { prof: 'even', nb: 0, a: .6 });
    }
  });
  // ---- main: the desk — wash bands + a few grain strokes + shadow under pot ----
  addObj('desk', 'main', 540, 1150, 0.5, 3.5, L => {
    for (let k = 0; k < 4; k++)
      S(L, qcurve(-560, 30 + k * 160, 560, 26 + k * 160, rnd(-8, 8), 8), 140, k % 2 ? PAL.desk : PAL.deskDeep, { prof: 'leaf', nb: 0, a: .4 });
    for (let k = 0; k < 3; k++) {
      const y = 120 + k * 170;
      S(L, qcurve(-520, y, 520, y + rnd(-10, 10), rnd(-6, 6), 10), 2.5, PAL.deskEdge, { prof: 'even', nb: 0, a: .35 });
    }
    S(L, qcurve(-150, 250, 150, 250, 0, 8), 26, PAL.deskEdge, { prof: 'leaf', nb: 0, a: .3 });
  });
  // ---- main: the pot + saucer + soil (terracotta, the sprout's home) ----
  // Body is two stacked wash bands (a single outline stroke read as an
  // empty wireframe trapezoid in round 1).
  addObj('pot', 'main', 540, 1400, 0.8, 3.0, L => {
    S(L, qcurve(-130, 0, 130, 0, 0, 8), 22, '#a8875f', { prof: 'leaf', nb: 0, a: .55 });
    S(L, qcurve(-98, -92, 98, -92, 0, 8), 56, PAL.pot, { prof: 'leaf', nb: 0, a: .88 });
    S(L, qcurve(-84, -45, 84, -45, 0, 8), 72, PAL.potDeep, { prof: 'leaf', nb: 0, a: .8 });
    S(L, [[-104, -118], [104, -118], [78, 0], [-78, 0]], 3.5, PAL.potDeep, { prof: 'even', nb: 0, a: .6 });
    S(L, qcurve(-104, -118, 104, -118, 0, 8), 34, PAL.potRim, { prof: 'leaf', nb: 0, a: .85 });
    S(L, qcurve(-90, -100, 90, -100, 0, 8), 10, PAL.potDeep, { prof: 'leaf', nb: 0, a: .5 });
    S(L, qcurve(-88, -118, 88, -118, 0, 8), 26, PAL.soil, { prof: 'leaf', nb: 0, a: .85 });
    S(L, qcurve(-60, -122, 60, -122, 0, 6), 4, PAL.soilDeep, { prof: 'even', nb: 0, a: .5 });
  });
  // ---- main: the watering can (sage green, spout toward the pot) ----
  // Body is two stacked bands (one fat leaf stroke read as a green blob).
  HERO.can = [];
  HERO.can.push(mk(qcurve(-62, -28, 62, -28, 0, 6), 52, PAL.canDeep, { prof: 'leaf', nb: 2, a: .9 }));
  HERO.can.push(mk(qcurve(-68, 12, 68, 12, 0, 6), 66, PAL.can, { prof: 'leaf', nb: 2, a: .9 }));
  HERO.can.push(mk(qcurve(-68, -52, -104, -58, 10, 6), 11, PAL.canDeep, { prof: 'tip', nb: 0, a: .85 }));
  HERO.can.push(mk(qcurve(62, -28, 106, -78, 12, 8), 12, PAL.canDeep, { prof: 'tip', nb: 0, a: .85 }));
  HERO.can.push(mk(qcurve(100, -84, 124, -72, 0, 4), 12, PAL.canDeep, { prof: 'tip', nb: 0, a: .85 }));
  HERO.canSpr = sprite(HERO.can);
  // ---- main: the pencil, lying on the desk (ochre, one deliberate object) ----
  addObj('pencil', 'main', 270, 1520, 1.2, 3.2, L => {
    S(L, qcurve(-110, 14, 110, -14, 0, 8), 14, PAL.pencil, { prof: 'leaf', nb: 0, a: .85 });
    S(L, qcurve(110, -14, 140, -18, 0, 4), 8, '#e8dcc0', { prof: 'tip', nb: 0, a: .9 });
    S(L, qcurve(140, -18, 152, -20, 0, 3), 4, PAL.pencilTip, { prof: 'tip', nb: 0, a: .9 });
    S(L, qcurve(-110, 14, -122, 16, 0, 3), 10, '#b0704f', { prof: 'tip', nb: 0, a: .8 });
  });
  // ---- main: the glass of water (pale, beside the pot) ----
  addObj('glass', 'main', 890, 1330, 1.0, 3.0, L => {
    S(L, [[-34, -70], [-30, 70], [30, 70], [34, -70]], 6, PAL.glass, { prof: 'even', nb: 0, a: .7 });
    S(L, qcurve(-30, 10, 30, 10, 0, 6), 44, PAL.water, { prof: 'leaf', nb: 0, a: .55 });
    S(L, qcurve(-30, -12, 30, -12, 0, 6), 3, '#eef1ec', { prof: 'even', nb: 0, a: .7 });
  });
  // ---- main: three soil crumbs on the desk by the pot ----
  addObj('crumbs', 'main', 540, 1420, 1.4, 3.0, L => {
    for (const [x, y, r] of [[-180, 30, 6], [190, 44, 5], [150, 90, 4]])
      S(L, qcurve(x - r, y, x + r, y, 0, 4), r * 1.4, PAL.soil, { prof: 'leaf', nb: 0, a: .6 });
  });
  // ---- hero: the sprout — ONE stem in 4 stages, 3 leaves of its own,
  // one thin ring, one top bud. Sage, muted — the pot is terracotta, the
  // wall is paper, the plant is the only green and it stays quiet.
  HERO.stem = [
    [mk(qcurve(0, 0, 2, -140, 6, 10), 13, PAL.sageDeep, { prof: 'tip', nb: 2, a: .92 })],
    [mk(qcurve(2, -140, -4, -260, -6, 10), 12, PAL.sageDeep, { prof: 'tip', nb: 2, a: .92 })],
    [mk(qcurve(-4, -260, 4, -380, 6, 10), 11, PAL.sage, { prof: 'tip', nb: 2, a: .92 })],
    [mk(qcurve(4, -380, 0, -480, -4, 10), 10, PAL.sage, { prof: 'tip', nb: 2, a: .92 })],
  ];
  HERO.stemSpr = HERO.stem.map(s => sprite(s));
  HERO.leaf1 = [mk(qcurve(-4, -120, -84, -168, -16, 8), 11, PAL.sage, { prof: 'leaf', nb: 0, a: .9 })];
  HERO.leaf2 = [mk(qcurve(-2, -240, 88, -292, 16, 8), 11, PAL.sagePale, { prof: 'leaf', nb: 0, a: .9 })];
  HERO.leaf3 = [mk(qcurve(2, -380, -70, -436, -12, 7), 10, PAL.sage, { prof: 'leaf', nb: 0, a: .9 })];
  HERO.leaf1Spr = sprite(HERO.leaf1); HERO.leaf2Spr = sprite(HERO.leaf2); HERO.leaf3Spr = sprite(HERO.leaf3);
  HERO.ring = [];
  for (let k = 0; k < 2; k++)
    HERO.ring.push(mk(qcurve(-26 - k * 8, -30 + k * 6, 26 + k * 8, -30 + k * 6, 0, 8), 2.5, '#8a6a4a', { prof: 'even', nb: 0, a: .7 }));
  HERO.ringSpr = sprite(HERO.ring);
  HERO.bud = [mk(qcurve(-14, -480, 14, -480, 0, 5), 22, PAL.sageLight, { prof: 'leaf', nb: 0, a: .9 }),
              mk(qcurve(0, -482, 0, -512, 0, 4), 8, PAL.sage, { prof: 'tip', nb: 0, a: .9 })];
  HERO.budSpr = sprite(HERO.bud);
  // ---- foreground: desk front edge shadow ----
  addObj('fgEdge', 'fg', 540, 1920, 1.0, 3.0, L => {
    S(L, qcurve(-560, -40, 560, -40, 0, 8), 60, PAL.deskEdge, { prof: 'leaf', nb: 0, a: .28 });
  });
  window.PL_COUNTS = { far: 3, mid: 3, main: 6, fg: 1, sproutParts: 10, notes: 4, rain: 1, birds: 2, totalObjects: 46 };
}

// ---------- the wall: warm paper, pale sage tint low down ----------
function drawWall(t) {
  const g = ctx.createLinearGradient(0, 0, 0, 1150);
  g.addColorStop(0, PAL.wallTop); g.addColorStop(1, PAL.wallBot);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1150);
  const g2 = ctx.createLinearGradient(0, 1150, 0, H);
  g2.addColorStop(0, PAL.wallBot); g2.addColorStop(1, '#e2d3b4');
  ctx.fillStyle = g2; ctx.fillRect(0, 1150, W, H - 1150);
}
// ---------- rain + sun + birds, clipped inside the window ----------
function drawWindowLife(t, cx, cy) {
  const [ox, oy] = [lx('mid', 250, cx), 420 + cy * LAY.mid.par];
  ctx.save();
  ctx.beginPath(); ctx.rect(ox - 172, oy - 282, 344, 564); ctx.clip();
  // pale sun glow after the rain (cool, not golden)
  const sa = ss(seg(t, 40, 44)) * (1 - ss(seg(t, 52, 55)));
  if (sa > 0) {
    const halo = ctx.createRadialGradient(ox + 100, oy - 180, 8, ox + 100, oy - 180, 150);
    halo.addColorStop(0, rgba('#f2f4ea', .7 * sa)); halo.addColorStop(1, rgba('#f2f4ea', 0));
    ctx.fillStyle = halo; ctx.fillRect(ox - 172, oy - 282, 344, 564);
    ctx.beginPath(); ctx.arc(ox + 100, oy - 180, 42, 0, 7); ctx.fillStyle = rgba('#eef1ec', .8 * sa); ctx.fill();
  }
  // rain streaks on the glass, 32–40 s
  const rainA = ss(seg(t, 32, 33)) * (1 - ss(seg(t, 39, 40.5)));
  if (rainA > 0) {
    ctx.strokeStyle = rgba(PAL.rain, .5 * rainA); ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i < 60; i++) {
      const x = ox - 170 + ((hash(i) * 400 - t * 60) % 400 + 400) % 400;
      const y = oy - 290 + ((hash(i + .37) * 700 + t * (700 + hash(i + 2) * 260)) % 700);
      ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 26 + hash(i + 5) * 12);
    }
    ctx.stroke();
  }
  // two tiny birds outside the window, 38–44 s (the mix's birdsong)
  const ba = ss(seg(t, 38, 39)) * (1 - ss(seg(t, 43.5, 44.5)));
  if (ba > 0) {
    ctx.save(); ctx.globalAlpha = ba; ctx.strokeStyle = rgba('#5a6a6e', .8); ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    for (let k = 0; k < 2; k++) {
      const bx = ox - 220 + 460 * seg(t, 38 + k * .8, 44 + k * .8), by = oy - 130 - k * 70 + Math.sin(t * 1.7 + k) * 8;
      const f = Math.sin(t * 14 + k * 2);
      ctx.beginPath(); ctx.moveTo(bx - 12, by - f * 6); ctx.quadraticCurveTo(bx - 5, by - 3, bx, by); ctx.quadraticCurveTo(bx + 5, by - 3, bx + 12, by - f * 6); ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}
// ---------- calendar, live: header, +1% gauge, days crossed off, page curl ----------
function drawCalendarLive(t, cx, cy) {
  const p = ss(seg(t, 0.6, 3.2)); if (p <= 0) return;
  const X = lx('mid', 820, cx), Y = 370 + cy * LAY.mid.par;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, X, Y); ctx.globalAlpha = LAY.mid.alpha * p;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 17px "IBM Plex Mono"'; ctx.fillStyle = rgba(INK, .75);
  ctx.fillText('ONE PERCENT A DAY', 0, -205);
  // "+1%" in mono, not serif — the serif "1" reads like "I" (film 0 v3 quirk)
  ctx.textAlign = 'left';
  ctx.font = '500 46px "IBM Plex Mono"'; ctx.fillStyle = INK;
  ctx.fillText('+1%', -161, -158);
  // gauge bar: dot travels DAY 1 -> DAY 365
  const ga = ss(seg(t, 17, 18.5)) * (1 - ss(seg(t, 50, 52)));
  if (ga > 0) {
    ctx.save(); ctx.globalAlpha = ga;
    const prog = clamp((t - 17) / 34);
    ctx.strokeStyle = rgba('#5d7a5c', .9); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-161, -112); ctx.lineTo(79, -112); ctx.stroke();
    ctx.fillStyle = '#5d7a5c'; ctx.beginPath(); ctx.arc(-161 + 240 * prog, -112, 7, 0, 7); ctx.fill();
    ctx.font = '400 16px "IBM Plex Mono"'; ctx.fillStyle = rgba(INK, .6);
    ctx.fillText('DAY 1', -161, -86); ctx.fillText('DAY 365', 0, -86);
    ctx.restore();
  }
  // days crossed off, one by one as the days pass
  ctx.strokeStyle = rgba(INK, .7); ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (let k = 0; k < 35; k++) {
    if (t < 4 + k * 1.25) break;
    const cx0 = -138 + (k % 7) * 46, cy0 = 3 + Math.floor(k / 7) * 46;
    ctx.beginPath(); ctx.moveTo(cx0 - 9, cy0 - 9); ctx.lineTo(cx0 + 9, cy0 + 9);
    ctx.moveTo(cx0 + 9, cy0 - 9); ctx.lineTo(cx0 - 9, cy0 + 9); ctx.stroke();
  }
  // page curl at 24 s (the mix's page turn): bottom-right corner folds over
  const curl = ss(seg(t, 24, 25));
  if (curl > 0) {
    ctx.save(); ctx.globalAlpha = curl;
    ctx.beginPath(); ctx.moveTo(180, 240); ctx.lineTo(180 - 46 * curl, 240); ctx.lineTo(180, 240 - 46 * curl); ctx.closePath();
    ctx.fillStyle = '#e5dcc6'; ctx.fill();
    ctx.strokeStyle = rgba(INK, .5); ctx.lineWidth = 1.5; ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}
// ---------- ruler marker: climbs as the sprout grows ----------
function drawRulerMarker(t, cx, cy) {
  const p = ss(seg(t, 1.0, 3.0)); if (p <= 0) return;
  const h = 140 * ss(seg(t, 2, 10)) + 120 * ss(seg(t, 14, 22)) + 120 * ss(seg(t, 24, 32)) + 100 * ss(seg(t, 38, 46));
  const X = lx('mid', 825, cx), Y = 1140 + cy * LAY.mid.par;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, X, Y); ctx.globalAlpha = LAY.mid.alpha * p;
  const my = 260 - (h + 120); // marker tracks the sprout top (pot rim is 120 above desk)
  ctx.fillStyle = PAL.sageDeep;
  ctx.beginPath(); ctx.moveTo(20, my); ctx.lineTo(44, my - 9); ctx.lineTo(44, my + 9); ctx.closePath(); ctx.fill();
  ctx.font = '400 17px "IBM Plex Mono"'; ctx.fillStyle = rgba(INK, .75); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  // the ruler measures height, not days (the calendar carries the day count)
  ctx.fillText((h / 40).toFixed(1) + ' cm', 50, my);
  ctx.restore();
}
// ---------- watering: the can tips, droplets arc into the pot ----------
function drawWatering(t, cx, cy) {
  const [bx, by] = w2s(t, 330, 1330);
  const tilt = (seg(t, 4, 4.5) - seg(t, 6, 6.5)) + (seg(t, 37, 37.5) - seg(t, 39, 39.5));
  const p = ss(seg(t, 0.8, 3.0)); if (p <= 0) return;
  ctx.save(); ctx.translate(bx, by); ctx.rotate(-0.3 * tilt);
  if (p < 1) drawList(ctx, HERO.can, p); else ctx.drawImage(HERO.canSpr.cv, HERO.canSpr.x0, HERO.canSpr.y0);
  ctx.restore();
  // droplets during each tip: from the spout tip (455, 1245) into the pot (540, 1285)
  for (const t0 of [4.2, 37.2]) {
    for (let k = 0; k < 5; k++) {
      const dt = (t - t0) * 1.4 - k * 0.14;
      if (dt < 0 || dt > 1) continue;
      const dx = 455 + 85 * dt, dy = 1245 + 40 * dt * dt;
      ctx.save(); ctx.globalAlpha = .85;
      ctx.beginPath(); ctx.ellipse(dx - camXf(t), dy + camYf(t), 4.5, 6.5, 0, 0, 7);
      ctx.fillStyle = PAL.water; ctx.fill(); ctx.restore();
    }
  }
}
// ---------- annotations: 4 hand notes, ink on the pale paper ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba(PAPER, .95); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || INK, (o.a ?? .9)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
  ctx.restore();
}
function leader(x0, y0, x1, y1, p, bend = 20, a = .75) {
  if (p <= 0) return;
  const pts = qcurve(x0, y0, x1, y1, bend, 16), m = Math.max(1, Math.round(16 * clamp(p)));
  ctx.beginPath(); for (let i = 0; i <= m; i++) i ? ctx.lineTo(pts[i][0], pts[i][1]) : ctx.moveTo(pts[i][0], pts[i][1]);
  ctx.strokeStyle = rgba(INK, a); ctx.lineWidth = 1.6; ctx.lineCap = 'round'; ctx.stroke();
  if (p >= 1) { ctx.beginPath(); ctx.arc(x1, y1, 3, 0, 7); ctx.fillStyle = rgba(INK, a); ctx.fill(); }
}
function note(t, t0, t1, ax, ay, lx_, ly_, txt, o = {}) {
  const f = 1 - ss(seg(t, t1 - .5, t1)); if (t < t0 || f <= 0) return;
  ctx.globalAlpha = f;
  leader(lx_ + (o.lead ?? 0), ly_ + 18, ax, ay, seg(t, t0, t0 + .6), o.bend ?? 18);
  hand(txt, lx_, ly_, seg(t, t0 + .3, t0 + 1.3), o);
  ctx.globalAlpha = 1;
}
function drawNotes(t) {
  { const [x, y] = w2s(t, 500, 1240); note(t, 5.5, 9.0, x, y, x - 330, y - 180, 'day one', { size: 34 }); }
  { const [x, y] = w2s(t, 400, 1220); note(t, 12.0, 16.0, x, y, x - 260, y - 300, 'a little water', { size: 34 }); }
  { const [x, y] = w2s(t, 825, 1000); note(t, 25.0, 29.0, x, y, x + 60, y - 150, 'one percent', { size: 34 }); }
  { const [x, y] = w2s(t, 980, 560); note(t, 42.0, 46.0, x, y, x - 120, y + 140, 'day 365', { size: 34 }); }
}

// ---------- per-word subtitles (v1, unchanged: ink on a paper halo) ----------
function wrapWords(words, maxW) {
  const lines = []; let cur = [];
  let w = 0;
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
  const lh = 58, y0 = 1680;
  ctx.shadowColor = rgba(PAPER, 1); ctx.shadowBlur = 18;
  lines.forEach((line, li) => {
    const total = line.reduce((a, wd) => a + ctx.measureText(wd[0] + ' ').width, 0);
    let x = 540 - total / 2;
    for (const wd of line) {
      const spoken = t >= wd[2], current = t >= wd[1] && t < wd[2];
      ctx.fillStyle = current ? INK : spoken ? rgba(INK, .85) : rgba(INK, .45);
      ctx.fillText(wd[0], x, y0 + li * lh); ctx.fillText(wd[0], x, y0 + li * lh);
      x += ctx.measureText(wd[0] + ' ').width;
    }
  });
  ctx.restore();
}
window.TEXTS = t => {
  for (const [id, s, d, en] of VO) if (t >= s - .15 && t <= s + d + .45) return [{ id: 'sub-' + id, text: en, x0: 60, y0: 1620, x1: 1020, y1: 1800 }];
  return [];
};

// ---------- the frame ----------
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawWall(t);
  drawObj('winSky', t, cx, cy);
  drawObj('rooftops', t, cx, cy);
  drawObj('winCloud', t, cx, cy);
  drawObj('winFrame', t, cx, cy);
  drawWindowLife(t, cx, cy);
  drawObj('calendar', t, cx, cy);
  drawCalendarLive(t, cx, cy);
  drawObj('ruler', t, cx, cy);
  drawRulerMarker(t, cx, cy);
  drawObj('desk', t, cx, cy);
  drawObj('pot', t, cx, cy);
  drawObj('pencil', t, cx, cy);
  drawObj('glass', t, cx, cy);
  drawObj('crumbs', t, cx, cy);
  drawWatering(t, cx, cy);
  // the sprout: stem in 4 stages, 3 leaves, a ring, a bud — one plant.
  const [sx, sy] = w2s(t, 540, 1280);
  const sway = t >= 30 ? .012 * Math.sin(t * 1.15) + .005 * Math.sin(t * 2.7) : 0;
  const stemWin = [[2, 10], [14, 22], [24, 32], [38, 46]];
  ctx.save(); ctx.translate(sx, sy); ctx.transform(1, 0, sway, 1, 0, 0);
  stemWin.forEach(([a, b], i) => {
    const p = seg(t, a, b);
    if (p <= 0) return;
    if (p < 1) drawList(ctx, HERO.stem[i], p);
    else ctx.drawImage(HERO.stemSpr[i].cv, HERO.stemSpr[i].x0, HERO.stemSpr[i].y0);
  });
  const parts = [
    [HERO.leaf1, HERO.leaf1Spr, 12, 15], [HERO.leaf2, HERO.leaf2Spr, 20, 23],
    [HERO.leaf3, HERO.leaf3Spr, 24, 27], [HERO.ring, HERO.ringSpr, 28, 30.5],
    [HERO.bud, HERO.budSpr, 41, 45],
  ];
  for (const [L, spr, a, b] of parts) {
    const p = seg(t, a, b);
    if (p <= 0) continue;
    if (p < 1) drawList(ctx, L, p); else ctx.drawImage(spr.cv, spr.x0, spr.y0);
  }
  ctx.restore();
  drawObj('fgEdge', t, cx, cy);
  drawNotes(t);
}
