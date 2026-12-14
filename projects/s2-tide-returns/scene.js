// The Tide Always Comes Back — film 49 (SERIES 2, batch 2, 14 Dec 2026)
// Dawn harbour, teal + rope: hands mending a net on the dock while the
// tide creeps back over the mudflats. HOOK: net already spread, hands
// already working at t=0. Dark ink notes over cream halo (dawn light).
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 4.267, "The water went out early this morning, and it took your confidence away with it."],
  ['v02', 6.5, 6.016, "Some days everything you have built feels stranded on the mud, waiting, exposed, and useless."],
  ['v03', 13.0, 4.288, "But low tide is not the end of the sea. It is only the sea breathing."],
  ['v04', 19.0, 4.777, "The old fishermen mend their nets in the quiet, because they know something you forget."],
  ['v05', 25.0, 5.705, "What leaves on a schedule also returns on a schedule. It always has. It always will."],
  ['v06', 31.0, 4.573, "Your season of empty nets is not a verdict on you. It is only timing."],
  ['v07', 37.0, 4.445, "So mend what you can today, and trust the returning water to find you again."],
  ['v08', 52.0, 1.508, "The tide always comes back."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 38.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  skyTop: '#7fb3b0', skyMid: '#cfe3d8', skyBot: '#f7ddba', sun: '#f2a65a', sunCore: '#ffd98a',
  seaTop: '#3e7d84', seaBot: '#2a5a66', foam: '#eef6f2', mud: '#8a7a66', mudDark: '#6e6050',
  boatA: '#c9553e', boatB: '#2e6b7a', boatC: '#e8b64c', sail: '#f2ead8', mast: '#5a4632',
  dock: '#6e5138', dockTop: '#8a6a4a', post: '#4c3826', rope: '#c9b896',
  net: '#e6dcc4', netShadow: '#b8a888', skin: '#9a6a44', skinDark: '#7d5434', sleeve: '#31556b',
  gull: '#f7f3ea', ink: '#23424a', note: '#23424a', mono: '#2a5a66', subInk: '#fdf6ec',
  halo: '#f7ead3', subBand: 'rgba(30,58,66,0.78)',
};
const MONO_TXT = 'LOW TIDE IS ONLY BREATHING.', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 430;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const SPARKLE = [];
function build() {
  withSeed(49, () => {
    for (let i = 0; i < 36; i++) SPARKLE.push({ x: rnd(40, 1040), y: rnd(760, 1300), r: rnd(1.4, 3.2), ph: rnd(0, 6.28) });
  });
  window.PL_COUNTS = { sky: 8, boats: 3, sea: 10, dock: 10, net: 12, hands: 2, sparkle: 36, notes: 4, mono: 1, totalObjects: 57 };
}
function boat(x, y, s, hull, t, ph) {
  const bob = Math.sin(t * 1.3 + ph) * 7 * s, tilt = Math.sin(t * 1.1 + ph) * .035;
  ctx.save(); ctx.translate(x, y + bob); ctx.rotate(tilt); ctx.scale(s, s);
  ctx.strokeStyle = rgba(PAL.mast, .95); ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(0, -190); ctx.stroke();
  ctx.fillStyle = rgba(PAL.sail, .94);
  ctx.beginPath(); ctx.moveTo(6, -184); ctx.quadraticCurveTo(66, -110, 8, -34); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(180,160,130,0.55)';
  ctx.beginPath(); ctx.moveTo(-6, -168); ctx.quadraticCurveTo(-52, -104, -8, -36); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(hull, .97);
  ctx.beginPath();
  ctx.moveTo(-104, -8); ctx.lineTo(108, -8); ctx.lineTo(74, 42); ctx.lineTo(-70, 42);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.sail, .9); ctx.fillRect(-104, -16, 212, 10);
  ctx.restore();
  // reflection shimmer
  ctx.strokeStyle = 'rgba(238,246,242,0.4)'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    const w = (70 - i * 16) * s * (0.85 + .15 * Math.sin(t * 2 + ph + i));
    ctx.beginPath(); ctx.moveTo(x - w, y + 58 * s + i * 16 * s); ctx.lineTo(x + w, y + 58 * s + i * 16 * s); ctx.stroke();
  }
}
function drawHarbour(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 760);
  g.addColorStop(0, rgba(PAL.skyTop, .98)); g.addColorStop(.65, rgba(PAL.skyMid, .98)); g.addColorStop(1, rgba(PAL.skyBot, .98));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 760);
  // sun rising
  const sunY = lerp(660, 470, eio(seg(t, 0, 60))) + cy, sunX = 540 - cx;
  const gg = ctx.createRadialGradient(sunX, sunY, 20, sunX, sunY, 520);
  gg.addColorStop(0, 'rgba(242,166,90,0.5)'); gg.addColorStop(1, 'rgba(242,166,90,0)');
  ctx.fillStyle = gg; ctx.fillRect(0, 0, W, 900);
  ctx.fillStyle = rgba(PAL.sun, .95); ctx.beginPath(); ctx.arc(sunX, sunY, 66, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.sunCore, .95); ctx.beginPath(); ctx.arc(sunX, sunY, 48, 0, 7); ctx.fill();
  // dawn cloud strokes
  withSeed(491, () => {
    for (const [x, y, w] of [[220, 250, 330], [760, 180, 300], [480, 340, 260]]) {
      for (let i = 0; i < 4; i++) {
        const s = mk(qcurve(x - w / 2 - cx, y + rnd(-12, 12) + cy, x + w / 2 - cx, y + rnd(-9, 9) + cy, rnd(-12, 12), 12), rnd(15, 28), '#fdf3e0', { prof: 'leaf', nb: 6, a: rnd(.35, .55) });
        drawS(ctx, s, 1);
      }
    }
  });
  // gulls
  ctx.strokeStyle = rgba(PAL.gull, .95); ctx.lineWidth = 4.4; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const gx = ((i * 230 + t * (26 + i * 5)) % 1240) - 80 - cx;
    const gy = 300 + i * 52 + Math.sin(t * 1.8 + i * 2) * 16 + cy;
    const flap = Math.sin(t * 6 + i * 1.9) * 12;
    ctx.beginPath();
    ctx.moveTo(gx - 30, gy + flap); ctx.quadraticCurveTo(gx - 12, gy - 12, gx, gy);
    ctx.quadraticCurveTo(gx + 12, gy - 12, gx + 30, gy + flap); ctx.stroke();
  }
  // distant headland
  ctx.fillStyle = 'rgba(62,105,110,0.55)';
  ctx.beginPath(); ctx.moveTo(0, 740 + cy);
  ctx.quadraticCurveTo(240 - cx, 660 + cy, 470 - cx, 724 + cy);
  ctx.quadraticCurveTo(760 - cx, 668 + cy, 1080, 736 + cy);
  ctx.lineTo(1080, 770 + cy); ctx.lineTo(0, 770 + cy); ctx.closePath(); ctx.fill();
  // mudflats, then the returning tide creeping up over them
  ctx.fillStyle = rgba(PAL.mud, .98); ctx.fillRect(0, 745 + cy, W, 640);
  withSeed(492, () => {
    ctx.fillStyle = rgba(PAL.mudDark, .5);
    for (let i = 0; i < 22; i++) { ctx.beginPath(); ctx.ellipse(rnd(30, 1050) - cx, rnd(800, 1340) + cy, rnd(40, 110), rnd(7, 15), 0, 0, 7); ctx.fill(); }
  });
  const tideY = lerp(1210, 800, eio(seg(t, 0, 58))) + cy;
  const sg = ctx.createLinearGradient(0, tideY, 0, 1400);
  sg.addColorStop(0, rgba(PAL.seaTop, .96)); sg.addColorStop(1, rgba(PAL.seaBot, .97));
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.moveTo(0, tideY + 14);
  for (let x = 0; x <= W; x += 60) ctx.lineTo(x, tideY + Math.sin(t * 1.7 + x * .012) * 9);
  ctx.lineTo(W, 1400 + cy); ctx.lineTo(0, 1400 + cy); ctx.closePath(); ctx.fill();
  // foam edge + wave strokes
  ctx.strokeStyle = rgba(PAL.foam, .9); ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath();
  for (let x = 0; x <= W; x += 60) { const y = tideY + Math.sin(t * 1.7 + x * .012) * 9; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.stroke();
  ctx.lineWidth = 3.4;
  for (let r = 0; r < 4; r++) {
    const y = tideY + 70 + r * 86;
    if (y > 1360 + cy) continue;
    ctx.strokeStyle = `rgba(238,246,242,${.5 - r * .09})`;
    for (let i = 0; i < 4; i++) {
      const x = ((i * 300 + r * 130 + t * 34) % 1200) - 60 - cx;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 55, y - 11, x + 112, y); ctx.stroke();
    }
  }
  // sun path sparkles on the water
  for (const s of SPARKLE) {
    if (s.y + cy < tideY + 24) continue;
    ctx.globalAlpha = .2 + .45 * Math.abs(Math.sin(t * 2.2 + s.ph));
    ctx.fillStyle = rgba(PAL.sunCore, .95);
    ctx.beginPath(); ctx.ellipse(s.x - cx, s.y + cy, s.r * 3.2, s.r, 0, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // boats: one still stranded on mud early, all afloat as tide returns
  boat(238 - cx, 905 + cy, .82, PAL.boatA, t, 0);
  boat(852 - cx, 880 + cy, .74, PAL.boatB, t, 2.4);
  boat(600 - cx, 800 + cy, .5, PAL.boatC, t, 4.4);
  // mooring posts with rope
  for (const px of [120, 960]) {
    ctx.fillStyle = rgba(PAL.post, .97); ctx.fillRect(px - 13 - cx, 1010 + cy, 26, 330);
    ctx.fillStyle = rgba(PAL.dockTop, .97); ctx.fillRect(px - 17 - cx, 1002 + cy, 34, 16);
    ctx.strokeStyle = rgba(PAL.rope, .9); ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(px - cx, 1050 + cy);
    ctx.quadraticCurveTo(px + (px < 540 ? 120 : -120) - cx, 1140 + cy, px + (px < 540 ? 210 : -210) - cx, 1085 + cy); ctx.stroke();
  }
}
function drawDockNet(t, cx, cy) {
  // dock planks foreground
  ctx.fillStyle = rgba(PAL.dock, .98); ctx.fillRect(0, 1385 + cy, W, 535);
  ctx.fillStyle = rgba(PAL.dockTop, .98); ctx.fillRect(0, 1385 + cy, W, 18);
  ctx.strokeStyle = 'rgba(40,26,14,0.55)'; ctx.lineWidth = 4;
  for (const x of [-80, 190, 460, 730, 1000, 1240]) { ctx.beginPath(); ctx.moveTo(540 + (x - 540) * .62 - cx, 1385 + cy); ctx.lineTo(x - cx, 1920); ctx.stroke(); }
  for (const y of [1520, 1690]) { ctx.beginPath(); ctx.moveTo(0, y + cy); ctx.lineTo(W, y + cy); ctx.stroke(); }
  // coiled rope + bucket + crate on the dock
  ctx.strokeStyle = rgba(PAL.rope, .95); ctx.lineWidth = 11;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(180 - cx, 1565 + cy - i * 13, 78 - i * 13, 24 - i * 3, 0, 0, 7); ctx.stroke(); }
  ctx.fillStyle = rgba(PAL.boatB, .97);
  ctx.beginPath(); ctx.moveTo(872 - cx, 1496 + cy); ctx.lineTo(968 - cx, 1496 + cy); ctx.lineTo(952 - cx, 1596 + cy); ctx.lineTo(888 - cx, 1596 + cy); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAL.post, .9); ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(920 - cx, 1496 + cy, 46, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = rgba(PAL.dockTop, .97); ctx.fillRect(96 - cx, 1246 + cy, 150, 140);
  ctx.strokeStyle = rgba(PAL.post, .85); ctx.lineWidth = 5; ctx.strokeRect(96 - cx, 1246 + cy, 150, 140);
  ctx.beginPath(); ctx.moveTo(96 - cx, 1246 + cy); ctx.lineTo(246 - cx, 1386 + cy); ctx.moveTo(246 - cx, 1246 + cy); ctx.lineTo(96 - cx, 1386 + cy); ctx.stroke();
  // THE NET draped over a rail, diamond mesh, swaying gently
  const railY = 1086 + cy;
  ctx.fillStyle = rgba(PAL.post, .97);
  ctx.fillRect(196 - cx, railY - 12, 688, 24);
  ctx.fillRect(216 - cx, railY, 24, 320); ctx.fillRect(840 - cx, railY, 24, 320);
  const sway = Math.sin(t * 1.2) * 7;
  const netTop = railY + 6, netBot = 1520 + cy, x0 = 238 - cx, x1 = 842 - cx;
  // net backing shadow
  ctx.fillStyle = 'rgba(42,70,76,0.20)';
  ctx.beginPath();
  ctx.moveTo(x0, netTop); ctx.lineTo(x1, netTop);
  ctx.quadraticCurveTo((x0 + x1) / 2 + sway, netBot + 60, x0 + 30, netBot);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAL.net, .92); ctx.lineWidth = 3.2; ctx.lineCap = 'round';
  const cols = 11, rows = 7;
  const pt = (i, j) => {
    const u = i / cols, v = j / rows;
    const sag = Math.sin(u * Math.PI) * 46 * v;
    return [lerp(x0, x1, u) + sway * v, lerp(netTop, netBot, v) + sag];
  };
  for (let j = 0; j <= rows; j++) {
    ctx.beginPath();
    for (let i = 0; i <= cols; i++) { const [x, y] = pt(i, j); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();
  }
  for (let i = 0; i <= cols; i++) {
    ctx.beginPath();
    for (let j = 0; j <= rows; j++) { const [x, y] = pt(i, j); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();
  }
  // diagonal diamonds
  ctx.strokeStyle = rgba(PAL.netShadow, .65); ctx.lineWidth = 2.2;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const [ax, ay] = pt(i, j), [bx, by] = pt(i + 1, j + 1);
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
  }
  // cork floats along the top, lead weights along the bottom
  for (let i = 0; i <= cols; i += 2) {
    const [x, y] = pt(i, 0);
    ctx.fillStyle = rgba(PAL.boatC, .97); ctx.beginPath(); ctx.ellipse(x, y - 4, 15, 11, 0, 0, 7); ctx.fill();
  }
  for (let i = 1; i <= cols; i += 2) {
    const [x, y] = pt(i, rows);
    ctx.fillStyle = rgba(PAL.post, .95); ctx.beginPath(); ctx.arc(x, y + 8, 8, 0, 7); ctx.fill();
  }
  // a torn hole being mended, closing over the film
  const hole = 1 - .8 * ss(seg(t, 6, 50));
  const hx = 560 - cx + sway * .6, hy = 1300 + cy;
  ctx.fillStyle = 'rgba(42,70,76,0.35)';
  ctx.beginPath(); ctx.ellipse(hx, hy, 74 * hole, 54 * hole, .3, 0, 7); ctx.fill();
  // HANDS mending: shuttle weaving through the hole, already working at t=0
  const weave = Math.sin(t * 2.2), weave2 = Math.cos(t * 2.2);
  const hand = (x, y, flip, sleeveX) => {
    // forearm in a rolled sleeve coming from the frame edge
    ctx.strokeStyle = rgba(PAL.sleeve, .97); ctx.lineWidth = 50; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(sleeveX, y + 150); ctx.quadraticCurveTo((sleeveX + x) / 2, y + 96, x - flip * 44, y + 34); ctx.stroke();
    ctx.strokeStyle = rgba(PAL.skin, .97); ctx.lineWidth = 40;
    ctx.beginPath(); ctx.moveTo(x - flip * 52, y + 44); ctx.lineTo(x - flip * 12, y + 12); ctx.stroke();
    // palm + fingers curled around the net
    ctx.fillStyle = rgba(PAL.skin, .98);
    ctx.beginPath(); ctx.ellipse(x, y, 46, 36, flip * .5, 0, 7); ctx.fill();
    ctx.strokeStyle = rgba(PAL.skinDark, .95); ctx.lineWidth = 13;
    for (let f = 0; f < 4; f++) {
      ctx.beginPath();
      ctx.moveTo(x + flip * (18 + f * 4), y - 22 + f * 15);
      ctx.quadraticCurveTo(x + flip * 58, y - 26 + f * 16, x + flip * 52, y - 4 + f * 15);
      ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(x - flip * 6, y + 30); ctx.quadraticCurveTo(x + flip * 34, y + 44, x + flip * 48, y + 24); ctx.stroke();
  };
  hand(hx - 96 + weave * 13, hy + 26 + weave2 * 9, 1, 268 - cx);
  hand(hx + 104 - weave * 15, hy - 18 - weave2 * 10, -1, 828 - cx);
  // wooden shuttle with twine, passing through the mesh
  const shX = hx + weave * 66, shY = hy - 6 + weave2 * 26;
  ctx.save(); ctx.translate(shX, shY); ctx.rotate(.5 + weave * .35);
  ctx.fillStyle = rgba(PAL.dockTop, .98);
  ctx.beginPath(); ctx.ellipse(0, 0, 52, 13, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.net, .98); ctx.beginPath(); ctx.ellipse(0, 0, 30, 8, 0, 0, 7); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = rgba(PAL.net, .95); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(shX, shY); ctx.quadraticCurveTo(hx - 40, hy + 66, hx - 88, hy + 40); ctx.stroke();
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawHarbour(t, cx, cy);
  drawDockNet(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 300 - cx, 960 + cy, 96, 830, 'stranded is not finished', { size: 32 });
  note(t, 20.0, 26.0, 470 - cx, 1330 + cy, 120, 980, 'mend in the quiet', { size: 32 });
  note(t, 32.0, 38.0, 620 - cx, 1240 + cy, 740, 980, 'empty nets, not a verdict', { size: 32 });
  note(t, 38.0, 45.0, 540 - cx, 860 + cy, 700, 700, 'trust the water', { size: 32 });
}
// ---------- mono label ----------
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, MONO_T0, MONO_T0 + 1)) * (1 - ss(seg(t, MONO_T1 - 1, MONO_T1))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba(PAL.halo, .9); ctx.shadowBlur = 8;
  ctx.fillText(MONO_TXT, 540 - cx, MONO_Y + cy);
  ctx.restore();
}
// ---------- annotations: hand notes, max 4 ----------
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
// ---------- per-word subtitles ----------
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
  ctx.fillStyle = PAL.subBand;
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
