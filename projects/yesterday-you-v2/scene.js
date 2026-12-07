// Your Only Competition Is Yesterday's You — v2 picture rebuild (NEW DIRECTION, 7 Dec 2026)
// PICTURE ONLY: story, script, VO, score, subtitles are v1's (unchanged).
// v1's verdict: too monotonous — only plants, all warm yellow/gold, no focus.
// v2 builds this film's OWN world from its own words (two paths, same walker,
// yesterday vs today, meeting at a hilltop pond):
// SPLIT PALETTE — yesterday's side cool grey-blue, today's side warm amber,
// meeting at a hilltop in soft neutral light. No gold wash, no green garden mass.
// TWO walkers, the same person — yesterday (grey-blue, heavy pack, slow, flat
// looping path) and today (warm amber, light pack, quicker, climbing steps) —
// BOTH visible side by side in every comparison beat. Focus = the two walkers.
// Motifs (all from this film's context): a fork with a signpost, two parallel
// paths (one flat and looping with a loop-back arrow, one stepped terrace
// climbing), a mirror pond at the hilltop where they meet, footprints on both
// paths, small stones, two bare twigs, a faint ramp trail from the loop to the
// pond. No garden, no forest, no grove. Leaves appear nowhere — there is
// nothing leafy in this film's world.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, painting-in) — the world is film 4's own, not the demo's garden, not
// film 5's night house, not film 0's drought, not film 1's dawn sea, not film
// 2's desk, not film 3's dusk workbench. ~52 deliberate objects, not 348.
const DUR = 60; window.DUR = DUR;
// id, start, duration, English (v1 VO table, unchanged — real Kokoro durations).
const VO = [
  ['v01', 0.0, 3.876, 'Look at the two paths ahead of you. One of them belongs to yesterday.'],
  ['v02', 4.6, 4.407, "Yesterday's you walks it slowly, with a heavier pack, and a longer shadow."],
  ['v03', 10.2, 3.951, 'You are not racing the world. You are only racing the person you were.'],
  ['v04', 16.0, 5.982, 'So take one step further than yesterday. Then another. The path climbs, a little at a time.'],
  ['v05', 24.0, 4.747, "Yesterday's path stays flat. It loops back on itself, again and again."],
  ['v06', 32.0, 4.928, 'But yours climbs. One small step, then another, and the view begins to change.'],
  ['v07', 41.0, 5.688, 'At the top, the two of you meet. And today thanks yesterday, for every step that came before.'],
  ['v08', 51.0, 4.51, "Your only competition is yesterday's you. Walk past them, gently."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 5.5, type: 'pencil' }, { t: 10.0, type: 'brush', d: 2.0 },
  { t: 12.0, type: 'pencil' }, { t: 16.0, type: 'brush', d: 2.0 },
  { t: 17.5, type: 'step' }, { t: 18.4, type: 'step' }, { t: 19.3, type: 'step' },
  { t: 20.2, type: 'step' }, { t: 21.1, type: 'step' }, { t: 22.0, type: 'step' },
  { t: 22.9, type: 'step' }, { t: 24.0, type: 'brush', d: 2.0 },
  { t: 25.0, type: 'pencil' }, { t: 32.0, type: 'brush', d: 2.0 },
  { t: 41.0, type: 'brush', d: 2.4 }, { t: 42.0, type: 'water' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: split — grey-blue yesterday / warm amber today ----------
const PAL = {
  skyGrey: '#97a7ba', skyGreyDeep: '#7c8ca1', skyAmber: '#d9a05a', skyAmberDeep: '#c98a4a',
  skyMid: '#c2ab8d',
  hillGrey: '#7e8ca0', hillAmber: '#b98a52',
  groundTop: '#cfc4ae', groundBot: '#b3a888',
  groundGrey: '#8a97a8', groundAmber: '#d9a05a',
  pathGrey: '#8a97a8', pathGreyDeep: '#6e7d8f', pathAmber: '#c9a06a', pathAmberDeep: '#a87f4e',
  stone: '#b8ab8e', stoneDeep: '#8f8268',
  pond: '#7fa8c8', pondDeep: '#5a8fb0', pondLight: '#e8f0f4',
  wood: '#7a5a3a', woodDeep: '#5a4a34', boardGrey: '#6e7d8f', boardAmber: '#c98a4a',
  mist: '#f1e9da',
};
// ---------- camera: nearly fixed on one place, small drift only ----------
// (Film 3 v2 lesson: room furniture is on the 'main' layer so its wx/gy are
// literal screen coords — the parallax lx() mapping would squeeze far/mid
// objects toward centre and misalign the walkers with their paths.)
const LAY = {
  far: { par: .25, gy: 400, alpha: .9 },
  mid: { par: .55, gy: 760, alpha: .95 },
  main: { par: 1, gy: 1480, alpha: 1 },
  fg: { par: 1.55, gy: 1920, alpha: 1 },
};
const camXf = monotone([[0, 0], [16, 8], [32, 22], [48, 36], [60, 36]]);
const camYf = t => -48 * eio(seg(t, 32, 40)) + 48 * eio(seg(t, 48, 52));
const lx = (l, wx, cx) => 540 + (wx - 540) * LAY[l].par - cx * LAY[l].par;
const w2s = (t, wx, wy) => [wx - camXf(t), wy + camYf(t)];

// ---------- world: stroke lists built once, painted in over time ----------
const OBJ = {};
function S(list, pts, w, col, o = {}) { list.push(mk(pts, w, col, o)); return list; }
function addObj(name, lay, wx, gy, t0, t1, buildFn) {
  const list = []; buildFn(list);
  OBJ[name] = { list, lay, wx, gy, t0, t1, spr: sprite(list) };
  return OBJ[name];
}
function drawObj(name, t, cx, cy, alphaMul = 1) {
  const o = OBJ[name]; if (!o) return;
  const p = ss(seg(t, o.t0, o.t1)); if (p <= 0) return;
  // Literal screen coords for every layer (the parallax lx() mapping would
  // squeeze far/mid objects toward centre and misalign them — film 3 v2
  // lesson). The camera drift is tiny (≤36 px), so parallax is decorative
  // only here; LAY.par survives for alpha only.
  const X = o.wx - cx, Y = o.gy + cy;
  ctx.setTransform(1, 0, 0, 1, X, Y);
  ctx.globalAlpha = LAY[o.lay].alpha * alphaMul;
  if (p < 1) drawList(ctx, o.list, p); else ctx.drawImage(o.spr.cv, o.spr.x0, o.spr.y0);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
}

const HERO = {};
function build() {
  // ---- far: two pale cloud streaks, one per side of the split sky.
  addObj('cloudL', 'far', 220, 210, 1.0, 3.0, L => {
    S(L, qcurve(-130, 0, 130, 0, 6, 10), 16, '#aeb9c6', { prof: 'even', nb: 0, a: .5 });
    S(L, qcurve(-80, 22, 90, 22, -4, 8), 10, '#aeb9c6', { prof: 'even', nb: 0, a: .4 });
  });
  addObj('cloudR', 'far', 880, 170, 1.2, 3.2, L => {
    S(L, qcurve(-120, 0, 120, 0, -6, 10), 16, '#e8c491', { prof: 'even', nb: 0, a: .5 });
    S(L, qcurve(-70, 20, 80, 20, 4, 8), 10, '#e8c491', { prof: 'even', nb: 0, a: .4 });
  });
  // ---- mid: the hills are ONE silhouette in drawRoom (a shared curve with
  // a gradient split), so the two halves can never step at the seam.
  // (Round-1 fix: two separate hill bands stepped at the centre.)
  // ---- main: THE FORK — signpost at the bottom centre, post + two boards.
  // Local origin = signpost base (540, 1330); post rises to -180.
  addObj('fork', 'main', 540, 1330, 0.8, 2.5, L => {
    S(L, qcurve(-4, 0, 4, -180, 0, 8), 9, PAL.wood, { prof: 'even', nb: 0, a: .9 });
    // left board (yesterday): arrow pointing left
    S(L, [[0, -140], [-105, -140], [-105, -108], [0, -108]], 5, PAL.boardGrey, { prof: 'even', nb: 0, a: .85 });
    S(L, [[-105, -140], [-82, -124], [-105, -108]], 4, PAL.boardGrey, { prof: 'even', nb: 0, a: .85 });
    // right board (today): arrow pointing right
    S(L, [[0, -92], [105, -92], [105, -60], [0, -60]], 5, PAL.boardAmber, { prof: 'even', nb: 0, a: .85 });
    S(L, [[105, -92], [82, -76], [105, -60]], 4, PAL.boardAmber, { prof: 'even', nb: 0, a: .85 });
  });
  // ---- main: yesterday's FLAT path — a grey-blue ribbon from the fork
  // leftward to the loop, painted 2–5 s.
  addObj('pathFlat', 'main', 330, 1330, 2.0, 5.0, L => {
    S(L, qcurve(210, 0, -210, 0, -14, 12), 26, PAL.pathGrey, { prof: 'even', nb: 2, a: .8 });
    S(L, qcurve(210, -12, -210, -12, -14, 12), 4, PAL.pathGreyDeep, { prof: 'even', nb: 0, a: .6 });
    S(L, qcurve(210, 12, -210, 12, -14, 12), 3, PAL.pathGreyDeep, { prof: 'even', nb: 0, a: .45 });
  });
  // ---- main: the loop-back arrow — yesterday's path circles back on
  // itself. Paints 24–25.5 s, fades 31–32 s (drawn procedurally in
  // drawLoopArrow, not as an OBJ).
  // ---- main: the TERRACE — the solid diagonal ramp the steps sit on.
  // Round-1 fix: without it the slabs floated like ladder rungs in empty
  // space. Round-2 fix: the terrace was first built as a wide 'even'
  // stroke, which tapers to points at both ends and rendered as a faceted
  // stone column. It is now a filled polygon in drawTerrace() (straight
  // sides, flat top), following the slabs' centre line (640,1320)→(586,762).
  // ---- main: the 7 STEPS — stone slabs ascending from the fork to the
  // hilltop. One OBJ, 14 strokes; drawList paints them in order, one slab
  // per step-thud (17.5 + k*0.9 s in the mix). Slab k centre:
  // (640 - 9k, 1320 - 93k) — slab 0 at the fork, slab 6 at the top (586, 762).
  addObj('steps', 'main', 613, 1008, 17.5, 23.5, L => {
    for (let k = 0; k < 7; k++) {
      const cxk = 27 - 9 * k, cyk = 312 - 93 * k; // relative to OBJ origin (613, 1008)
      S(L, qcurve(cxk - 75, cyk, cxk + 75, cyk, -4, 8), 15, '#d9b98a', { prof: 'leaf', nb: 0, a: .9 });
      S(L, qcurve(cxk - 75, cyk + 7, cxk + 75, cyk + 7, 0, 8), 4, PAL.pathAmberDeep, { prof: 'even', nb: 0, a: .7 });
    }
  });
  // ---- main: footprints — grey pairs along the flat path, amber pairs
  // climbing the steps. Each pair is one small ellipse stroke.
  addObj('printsGrey', 'main', 330, 1330, 5.0, 10.0, L => {
    withSeed(21, () => {
      for (let k = 0; k < 8; k++) {
        const x = 170 - k * 42 + rnd(-6, 6), y = rnd(-8, 8);
        S(L, [[x, y], [x + 4, y]], 7, PAL.pathGreyDeep, { prof: 'even', nb: 0, a: .55 });
      }
    });
  });
  addObj('printsAmber', 'main', 613, 1008, 17.0, 24.0, L => {
    withSeed(22, () => {
      for (let k = 0; k < 7; k++) {
        const cxk = 27 - 9 * k + rnd(-6, 6), cyk = 312 - 93 * k + rnd(-6, 6);
        S(L, [[cxk, cyk - 12], [cxk + 4, cyk - 12]], 7, PAL.pathAmberDeep, { prof: 'even', nb: 0, a: .6 });
      }
      S(L, [[120, 312], [124, 312]], 7, PAL.pathAmberDeep, { prof: 'even', nb: 0, a: .6 });
    });
  });
  // ---- main: the ramp trail — faint footprints from the loop up to the
  // pond, so yesterday's arrival at the top is earned, not teleported.
  addObj('rampTrail', 'main', 305, 1072, 40.0, 42.0, L => {
    withSeed(23, () => {
      for (let k = 0; k < 8; k++) {
        const u = k / 7, x = lerp(-5, 5, u) + rnd(-8, 8), y = lerp(258, -257, u) + rnd(-8, 8);
        S(L, [[x, y], [x + 4, y]], 6, PAL.pathGreyDeep, { prof: 'even', nb: 0, a: .45 });
      }
    });
  });
  // ---- main: the hilltop POND — a small mirror pool where the two meet.
  // Round-1 fix: the old leaf-profile pond (520 px wide, 40 px tall) read as
  // a flat horizon band with the walkers standing ON it. Round-3 fix: the
  // pond first sat CENTRED (540, 880) across the staircase, so the terrace
  // ran through it like a belt. It now sits LEFT of the staircase top
  // (centre 400, 880; rx 190, ry 45), drawn in drawPond(); the walkers
  // stand at its far edge (feet y 815) and their reflections are inside the
  // water below their feet.
  // ---- main: small stones + two bare twigs (no leaves anywhere).
  addObj('stones', 'main', 540, 1410, 2.0, 4.0, L => {
    withSeed(31, () => {
      for (const [x, y, s] of [[-380, -40, 1], [-300, 30, .7], [330, -10, .9], [400, -60, .7]]) {
        S(L, qcurve(x - 16 * s, y, x + 16 * s, y, -6 * s, 6), 14 * s, PAL.stone, { prof: 'leaf', nb: 0, a: .8 });
        S(L, qcurve(x - 12 * s, y - 4, x + 12 * s, y - 4, 0, 6), 3, PAL.stoneDeep, { prof: 'even', nb: 0, a: .6 });
      }
    });
  });
  addObj('twigs', 'main', 540, 1250, 2.0, 4.0, L => {
    S(L, qcurve(-360, 40, -330, -60, 14, 8), 4, PAL.woodDeep, { prof: 'even', nb: 0, a: .7 });
    S(L, qcurve(-340, -10, -310, -30, 6, 6), 3, PAL.woodDeep, { prof: 'even', nb: 0, a: .6 });
    S(L, qcurve(350, 20, 380, -70, -12, 8), 4, PAL.woodDeep, { prof: 'even', nb: 0, a: .7 });
    S(L, qcurve(365, -20, 395, -40, -6, 6), 3, PAL.woodDeep, { prof: 'even', nb: 0, a: .6 });
  });
  // ---- foreground: two large stones, bottom corners (below the subtitle
  // block, y 1870+, so they never sit under the text).
  addObj('fgStoneL', 'fg', 110, 1880, 1.0, 3.0, L => {
    S(L, qcurve(-70, 0, 70, 0, -18, 8), 34, PAL.stone, { prof: 'leaf', nb: 0, a: .9 });
    S(L, qcurve(-50, -10, 50, -10, 0, 8), 5, PAL.stoneDeep, { prof: 'even', nb: 0, a: .6 });
  });
  addObj('fgStoneR', 'fg', 970, 1870, 1.0, 3.0, L => {
    S(L, qcurve(-60, 0, 60, 0, -14, 8), 30, PAL.pathAmber, { prof: 'leaf', nb: 0, a: .85 });
    S(L, qcurve(-42, -8, 42, -8, 0, 8), 4, PAL.pathAmberDeep, { prof: 'even', nb: 0, a: .6 });
  });
  // Counting like film 3 v2 (individual items): far 2 clouds; mid 1 hill
  // silhouette + 1 mist band; main 1 fork + 1 flat path + 1 terrace + 7 step
  // slabs + 16 footprints + 8 ramp prints + 1 pond + 4 stones + 2 twigs +
  // 2 walkers = 43; fg 2 stones.
  window.PL_COUNTS = { far: 2, mid: 2, main: 43, fg: 2, notes: 6, gauge: 1, dimension: 1, totalObjects: 57 };
}

// ---------- the room: flat gradient washes for sky + ground (big surfaces
// are rects, not leaf-profile strokes — a wide leaf-profile wash becomes a
// giant lens/diamond, film 3 v2 round-1 lesson). ----------
// Sky: one horizontal split gradient — grey-blue left, warm amber right,
// neutral seam at the centre where the two meet.
function drawRoom(t, cx, cy) {
  // Sky: one horizontal split gradient, grey-blue → amber, with a WIDE
  // (130 px) blend zone at the centre. Round-1 fix: the narrow mid stop +
  // the ground's hard-edged side washes left a pale vertical seam down the
  // whole frame.
  const g = ctx.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, PAL.skyGrey); g.addColorStop(.44, PAL.skyGreyDeep);
  g.addColorStop(.5, PAL.skyMid); g.addColorStop(.56, PAL.skyAmber);
  g.addColorStop(1, PAL.skyAmberDeep);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 700);
  // lightening toward the top of the sky
  const gv = ctx.createLinearGradient(0, 0, 0, 700);
  gv.addColorStop(0, 'rgba(241,233,218,.28)'); gv.addColorStop(1, 'rgba(241,233,218,0)');
  ctx.fillStyle = gv; ctx.fillRect(0, 0, W, 700);
  // ground: one wide slope, pale neutral, with a single horizontal
  // gradient wash (grey-blue → amber) so the split blends, no hard edge.
  const gg = ctx.createLinearGradient(0, 700, 0, H);
  gg.addColorStop(0, PAL.groundTop); gg.addColorStop(1, PAL.groundBot);
  ctx.fillStyle = gg; ctx.fillRect(0, 700, W, H - 700);
  const gw = ctx.createLinearGradient(0, 0, W, 0);
  gw.addColorStop(0, 'rgba(138,151,168,.30)'); gw.addColorStop(.44, 'rgba(138,151,168,.30)');
  gw.addColorStop(.56, 'rgba(217,160,90,.30)'); gw.addColorStop(1, 'rgba(217,160,90,.30)');
  ctx.fillStyle = gw; ctx.fillRect(0, 700, W, H - 700);
  // the hills: ONE silhouette path with a gradient split — the two halves
  // can never step at the seam (round-1 fix).
  const hg = ctx.createLinearGradient(0, 0, W, 0);
  hg.addColorStop(0, PAL.hillGrey); hg.addColorStop(.44, PAL.hillGrey);
  hg.addColorStop(.56, PAL.hillAmber); hg.addColorStop(1, PAL.hillAmber);
  ctx.fillStyle = hg; ctx.globalAlpha = .55;
  ctx.beginPath(); ctx.moveTo(0, 720); ctx.lineTo(0, 668);
  ctx.quadraticCurveTo(540, 628, 1080, 668); ctx.lineTo(1080, 720); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 1;
  // hilltop light: a soft neutral glow where the two paths meet at the top.
  const rg = ctx.createRadialGradient(400, 880, 20, 400, 880, 420);
  rg.addColorStop(0, 'rgba(241,233,218,.30)'); rg.addColorStop(1, 'rgba(241,233,218,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 460, 820, 840);
  // mist band between hills and ground
  const mg = ctx.createLinearGradient(0, 640, 0, 720);
  mg.addColorStop(0, 'rgba(241,233,218,0)'); mg.addColorStop(.5, 'rgba(241,233,218,.28)'); mg.addColorStop(1, 'rgba(241,233,218,0)');
  ctx.fillStyle = mg; ctx.fillRect(0, 640, W, 80);
}

// ---------- the terrace: the solid ramp under the steps (filled polygon,
// not a stroke — a wide stroke tapers to points at both ends and read as a
// stone column). Paints 17–20 s, just before the first slab. ----------
function drawTerrace(t) {
  const p = ss(seg(t, 17, 20)); if (p <= 0) return;
  const [dx, dy] = w2s(t, 0, 0); // camera drift offset (w2s(0,0) = (-cx, cy))
  ctx.save(); ctx.globalAlpha = p * .75;
  const g = ctx.createLinearGradient(0, 762 + dy, 0, 1320 + dy);
  g.addColorStop(0, PAL.pathAmber); g.addColorStop(1, PAL.pathAmberDeep);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(555 + dx, 1320 + dy); ctx.lineTo(725 + dx, 1320 + dy);
  ctx.lineTo(671 + dx, 762 + dy); ctx.lineTo(501 + dx, 762 + dy); ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = rgba(PAL.pathAmberDeep, .5); ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}

// ---------- the two walkers (v1's procedural walkers, unchanged: leg swing
// + bob). Yesterday: grey-blue, heavy pack, hunched, slow (1.1 Hz). Today:
// warm amber, light pack, upright, quicker (1.6 Hz). ----------
function drawWalker(X, Y, t, o) {
  const ph = t * o.freq * Math.PI * 2 + o.phase;
  const sw = Math.sin(ph), sw2 = Math.sin(ph + Math.PI);
  const bob = Math.abs(Math.cos(ph)) * 5;
  const lean = o.lean;
  ctx.save(); ctx.translate(X, Y - bob); ctx.rotate(lean);
  // long shadow, stretched for yesterday
  ctx.save(); ctx.translate(0, bob); ctx.rotate(-lean);
  ctx.beginPath(); ctx.ellipse(o.shadowDx, 4, 52 * o.shadowLen, 9, 0, 0, 7); ctx.fillStyle = rgba('#5a4a34', .22); ctx.fill();
  ctx.restore();
  const leg = (s, col) => {
    const fx = s * 16;
    const lift = s > 0 ? Math.max(0, sw) * 14 : Math.max(0, sw2) * 14;
    drawS(ctx, mk(qcurve(0, -52, fx * .5, -26, 0, 4), 7, col, { prof: 'even', nb: 0 }));
    drawS(ctx, mk(qcurve(fx * .5, -26, fx, -lift, 0, 4), 6, col, { prof: 'even', nb: 0 }));
    ctx.beginPath(); ctx.ellipse(fx, -lift, 7, 4, 0, 0, 7); ctx.fillStyle = rgba(col, .9); ctx.fill();
  };
  leg(-1, o.legDark); leg(1, o.leg);
  // cloak body
  drawS(ctx, mk(qcurve(-18, -118, 20, -118, 0, 8), 36, o.body, { prof: 'leaf', nb: 0, a: .92 }));
  drawS(ctx, mk(qcurve(-14, -118, -20, -52, 4, 8), 8, o.bodyDark, { prof: 'even', nb: 0, a: .8 }));
  drawS(ctx, mk(qcurve(16, -118, 22, -52, -4, 8), 8, o.bodyDark, { prof: 'even', nb: 0, a: .8 }));
  // arm swinging with the walk
  const armSw = sw * 10;
  drawS(ctx, mk(qcurve(8, -108, 20 + armSw, -72, 4, 4), 6, o.bodyDark, { prof: 'even', nb: 0 }));
  // heavy / light pack on the back
  ctx.save(); ctx.translate(-26, -110);
  ctx.beginPath(); ctx.ellipse(0, 0, o.packW, o.packH, -.15, 0, 7); ctx.fillStyle = rgba(o.pack, .92); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -o.packH * .4, o.packW * .7, o.packH * .45, -.15, 0, 7); ctx.fillStyle = rgba(o.packDark, .8); ctx.fill();
  ctx.restore();
  // head + hat
  ctx.beginPath(); ctx.arc(2, -136, 13, 0, 7); ctx.fillStyle = rgba('#e8c9a0', .95); ctx.fill();
  drawS(ctx, mk(qcurve(-12, -146, 16, -146, 0, 6), 5, o.hat, { prof: 'even', nb: 0 }));
  ctx.beginPath(); ctx.arc(-10, -146, 2, 0, 7); ctx.fillStyle = INK; ctx.fill();
  ctx.restore();
}
const WALK_Y = { grey: { body: '#7a8a99', bodyDark: '#5a6a7a', leg: '#5a6a7a', legDark: '#46525e', pack: '#6a7a8a', packDark: '#4a5a68', packW: 15, packH: 24, hat: '#5a6a7a', freq: 1.1, phase: 0, lean: .12, shadowDx: -34, shadowLen: 1.7 },
  warm: { body: '#c96a3a', bodyDark: '#a8532f', leg: '#8a5a3a', legDark: '#6e4526', pack: '#b8a67e', packDark: '#8a7a58', packW: 13, packH: 19, hat: '#a8532f', freq: 1.6, phase: 1.2, lean: .02, shadowDx: -14, shadowLen: 1.0 } };
// Walker screen paths (world coords; w2s applies the small camera drift).
// Grey: fork → flat path, shuffles on the loop 8–40 s, then walks the faint
// ramp trail up to the pond 40–47 s. Warm: fork → steps, climbs one step
// level at a time 16–40 s, then to the pond 40–47 s. Both stand at the pond
// 47–60 s. Both are on screen, side by side, in every comparison beat.
function greyPos(t) {
  if (t < 1) return [430, 1330];
  if (t < 8) { const p = eio(seg(t, 1, 8)); return [lerp(430, 300, p), 1330]; }
  if (t < 40) return [300 + 30 * Math.sin((t - 8) * 0.9), 1330 + 6 * Math.sin((t - 8) * 1.7)];
  if (t < 47) { const p = eio(seg(t, 40, 47)); return [lerp(300, 310, p), lerp(1330, 815, p)]; }
  return [310, 815];
}
function warmPos(t) {
  if (t < 1) return [650, 1330];
  if (t < 8) { const p = eio(seg(t, 1, 8)); return [lerp(650, 700, p), 1330]; }
  if (t < 16) return [700, 1330];
  if (t < 40) { const s = ss(seg(t, 16, 40)); const q = Math.floor(s * 7) / 7; return [lerp(700, 586, s), 1330 - q * 558]; }
  if (t < 47) { const p = eio(seg(t, 40, 47)); return [lerp(586, 500, p), lerp(772, 815, p)]; }
  return [500, 815];
}
function drawWalkers(t) {
  const a = ss(seg(t, 0.8, 2.0)); if (a <= 0) return;
  ctx.globalAlpha = a;
  const [gx, gy] = w2s(t, ...greyPos(t));
  drawWalker(gx, gy, t, WALK_Y.grey);
  const [wx, wy] = w2s(t, ...warmPos(t));
  drawWalker(wx, wy, t, WALK_Y.warm);
  ctx.globalAlpha = 1;
}
// ---------- the pond: a small mirror pool LEFT of the staircase top
// (centre 400, 880; rx 190, ry 45). The walkers stand at its FAR edge
// (feet y 815) and their reflections are inside the water below their feet.
function drawPond(t) {
  const pa = ss(seg(t, 41, 43)); if (pa <= 0) return;
  const [X, Y] = w2s(t, 400, 880);
  ctx.save(); ctx.globalAlpha = pa;
  ctx.beginPath(); ctx.ellipse(X, Y, 190, 45, 0, 0, 7); ctx.fillStyle = rgba(PAL.pond, .55); ctx.fill();
  ctx.beginPath(); ctx.ellipse(X, Y, 190, 45, 0, 0, 7); ctx.strokeStyle = rgba(PAL.pondDeep, .6); ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(X - 30, Y - 11, 75, 9, 0, 0, 7); ctx.strokeStyle = rgba(PAL.pondLight, .5); ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(X + 50, Y + 13, 58, 7, 0, 0, 7); ctx.strokeStyle = rgba(PAL.pondDeep, .5); ctx.lineWidth = 4; ctx.stroke();
  ctx.restore();
}
function drawPondReflect(t) {
  const pa = ss(seg(t, 41, 43)); if (pa <= 0) return;
  ctx.save(); ctx.globalAlpha = pa * .3;
  for (const [rx, col] of [[310, '#5a6a7a'], [500, '#a8532f']]) {
    const [X, Y] = w2s(t, rx, 870);
    ctx.beginPath(); ctx.ellipse(X, Y, 16, 22, 0, 0, 7); ctx.fillStyle = rgba(col, .8); ctx.fill();
    ctx.beginPath(); ctx.ellipse(X, Y + 18, 10, 12, 0, 0, 7); ctx.fillStyle = rgba(col, .5); ctx.fill();
  }
  ctx.restore();
}
// ---------- yesterday's loop-back arrow (paints 24–25.5 s, fades 31–32 s) ----------
function drawLoopArrow(t) {
  const la = ss(seg(t, 24, 25.5)) * (1 - ss(seg(t, 31, 32))); if (la <= 0) return;
  const [cx0, cy0] = w2s(t, 260, 1330);
  ctx.save(); ctx.globalAlpha = la; ctx.strokeStyle = rgba('#5a6a7a', .85); ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.ellipse(cx0, cy0, 150, 26, 0, Math.PI * .15, Math.PI * 1.85); ctx.stroke();
  const ax = cx0 + 150 * Math.cos(Math.PI * .15), ay = cy0 + 26 * Math.sin(Math.PI * .15);
  ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax - 18, ay - 4); ctx.lineTo(ax - 6, ay + 12); ctx.closePath(); ctx.fillStyle = rgba('#5a6a7a', .85); ctx.fill();
  ctx.restore();
}
// ---------- signpost board labels (painted once the boards are in) ----------
function drawSignText(t) {
  const p = ss(seg(t, 2.5, 3.5)); if (p <= 0) return;
  const [bx, by] = w2s(t, 540, 1330);
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '500 26px Caveat'; ctx.shadowColor = rgba(PAPER, .9); ctx.shadowBlur = 8;
  ctx.fillStyle = rgba('#3d4a5a', .9); ctx.fillText('yesterday', bx - 55, by - 124);
  ctx.fillStyle = rgba('#7a4a22', .9); ctx.fillText('today', bx + 55, by - 76);
  ctx.restore();
}

// ---------- annotations: 6 hand notes, ink on the pale paper ----------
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
  { const [x, y] = w2s(t, 540, 1330); note(t, 1.0, 8.0, x, y - 60, x + 70, y - 210, 'two paths, one walker'); }
  { const [x, y] = w2s(t, ...greyPos(t)); note(t, 5.0, 9.5, x, y - 120, x + 80, y - 280, 'yesterday · slower, heavier'); }
  { const [x, y] = w2s(t, ...warmPos(t)); note(t, 11.0, 15.5, x, y - 120, x - 80, y - 280, 'today · one step more'); }
  { const [x, y] = w2s(t, 260, 1330); note(t, 25.0, 31.0, x, y, x + 160, y - 150, 'the flat path loops back'); }
  { const [x, y] = w2s(t, ...warmPos(t)); note(t, 33.0, 39.0, x, y - 120, x + 130, y - 240, 'the view changes as you climb'); }
  { const [x, y] = w2s(t, 400, 880); note(t, 42.0, 48.0, x, y, x - 280, y + 130, 'thank you, yesterday'); }
  // measured gauge: YESTERDAY vs TODAY (two bars; yesterday fixed, today
  // grows past it as the steps are climbed). Numbers in mono (not serif) —
  // the serif "1" read like "I" in earlier films.
  const ga = (ss(seg(t, 12, 13.5)) * (1 - ss(seg(t, 23, 24.5)))) + (ss(seg(t, 41, 42.5)) * (1 - ss(seg(t, 47, 48))));
  if (ga > 0) {
    const prog = clamp((t - 16) / 24, 0, 1);
    ctx.save(); ctx.globalAlpha = clamp(ga, 0, 1); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.font = '400 20px "IBM Plex Mono"'; ctx.fillStyle = rgba(INK, .75);
    ctx.fillText('Y E S T E R D A Y   v s   T O D A Y', 60, 130);
    ctx.font = '400 18px "IBM Plex Mono"'; ctx.fillStyle = rgba('#5a6a7a', .9);
    ctx.fillText('YESTERDAY', 60, 180);
    ctx.strokeStyle = rgba('#5a6a7a', .9); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(60, 205); ctx.lineTo(180, 205); ctx.stroke();
    ctx.fillStyle = '#5a6a7a'; ctx.beginPath(); ctx.arc(180, 205, 7, 0, 7); ctx.fill();
    ctx.fillStyle = rgba('#c96a3a', .95);
    ctx.fillText('TODAY', 60, 250);
    ctx.strokeStyle = rgba('#c96a3a', .9); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(60, 275); ctx.lineTo(60 + 120 + 180 * prog, 275); ctx.stroke();
    ctx.fillStyle = '#c96a3a'; ctx.beginPath(); ctx.arc(60 + 120 + 180 * prog, 275, 7, 0, 7); ctx.fill();
    ctx.restore();
  }
  // dimension line: one step, ≈ 30 cm — beside the stepped terrace as the
  // steps finish painting (24–29.5 s).
  const da = ss(seg(t, 24, 25)) * (1 - ss(seg(t, 28.5, 29.5)));
  if (da > 0) {
    const [x, y0] = w2s(t, 770, 1000), [, y1] = w2s(t, 770, 1093);
    ctx.save(); ctx.globalAlpha = da; ctx.strokeStyle = rgba(INK, .7); ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1);
    ctx.moveTo(x - 10, y0); ctx.lineTo(x + 10, y0); ctx.moveTo(x - 10, y1); ctx.lineTo(x + 10, y1); ctx.stroke();
    hand('≈ 30 cm a step', x + 20, (y0 + y1) / 2, seg(t, 24.5, 25.5), { size: 34, w: 600 });
    ctx.restore();
  }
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
  drawRoom(t, cx, cy);
  drawObj('cloudL', t, cx, cy);
  drawObj('cloudR', t, cx, cy);
  drawObj('pathFlat', t, cx, cy);
  drawTerrace(t);
  drawObj('steps', t, cx, cy);
  drawObj('printsGrey', t, cx, cy);
  drawObj('printsAmber', t, cx, cy);
  drawObj('rampTrail', t, cx, cy);
  drawObj('stones', t, cx, cy);
  drawObj('twigs', t, cx, cy);
  // The signpost paints AFTER the terrace: its "today" board extends right
  // into the terrace's footprint, and reads as a board mounted on the ramp
  // only when it is on top (round-2 fix — the terrace was covering it).
  drawObj('fork', t, cx, cy);
  drawSignText(t);
  drawPond(t);
  drawPondReflect(t);
  drawWalkers(t);
  drawLoopArrow(t);
  drawObj('fgStoneL', t, cx, cy);
  drawObj('fgStoneR', t, cx, cy);
  drawNotes(t);
}
