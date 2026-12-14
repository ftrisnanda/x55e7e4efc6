// Sharpen the Axe Before You Swing — film 50 (SERIES 2, batch 2, 14 Dec 2026)
// Ember-lit workshop, steel-grey + orange: an axe blade on a turning
// grindstone, sparks flying. HOOK: sparks already flying at t=0, stone
// already turning. Pale ink notes over dark halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 4.816, "You have been swinging a dull, tired axe at the same stubborn tree all year long."],
  ['v02', 6.5, 5.359, "Every single swing costs you more strength, and the tree barely notices that you are there."],
  ['v03', 13.0, 5.93, "The old woodcutters knew a secret: sharpening is not quitting. Sharpening is simply working smarter, friend."],
  ['v04', 19.0, 5.035, "One quiet, patient hour at the stone saves you a whole day of bruised hands."],
  ['v05', 25.0, 4.992, "Rest, learn, plan, heal. That is not delay. That is you honing your own edge."],
  ['v06', 31.0, 5.119, "A sharp, ready blade does in one clean stroke what force alone could never do."],
  ['v07', 37.0, 4.698, "So stop swinging for a moment, and let the bright sparks teach you patience today."],
  ['v08', 52.0, 1.791, "Sharpen the axe before you swing."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 38.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  wallTop: '#3d3833', wallBot: '#211d1a', floor: '#2c2622', bench: '#4c3a28', benchTop: '#6b5138',
  stone: '#8a8d90', stoneDark: '#63666a', stoneHi: '#b4b8bc', frame: '#4a3626',
  steel: '#c8ccd2', steelDark: '#8f959e', edge: '#f4f7fa', handle: '#a8743f', handleDark: '#7d5430',
  spark: '#ffb84a', sparkHi: '#ffe9a8', ember: '#f2762e',
  log: '#7d5a38', logEnd: '#c9a877', skin: '#9a6a44', sleeve: '#5e4a3a',
  lamp: '#ffd98a', night: '#26324a',
  ink: '#f2ead8', note: '#f2ead8', mono: '#e8dcc2', subInk: '#fdf3e0', halo: '#14100c',
  subBand: 'rgba(24,18,12,0.78)',
};
const MONO_TXT = 'SHARPENING IS WORKING.', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 430;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const SPARKS = [], DUST = [];
function build() {
  withSeed(50, () => {
    for (let i = 0; i < 90; i++) SPARKS.push({ ph: rnd(0, 1), ang: rnd(-.5, .9), sp: rnd(260, 640), life: rnd(.35, .8), r: rnd(1.6, 3.6) });
    for (let i = 0; i < 24; i++) DUST.push({ x: rnd(80, 1000), y: rnd(300, 1500), r: rnd(1.2, 3), ph: rnd(0, 6.28) });
  });
  window.PL_COUNTS = { workshop: 18, grindstone: 8, axe: 6, sparks: 90, logs: 10, dust: 24, notes: 4, mono: 1, totalObjects: 59 };
}
function drawWorkshop(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, rgba(PAL.wallTop, .98)); g.addColorStop(1, rgba(PAL.wallBot, .98));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = rgba(PAL.floor, .98); ctx.fillRect(0, 1560 + cy, W, 360);
  ctx.strokeStyle = 'rgba(10,8,6,0.5)'; ctx.lineWidth = 4;
  for (const x of [-60, 240, 540, 840, 1140]) { ctx.beginPath(); ctx.moveTo(540 + (x - 540) * .6 - cx, 1560 + cy); ctx.lineTo(x - cx, 1920); ctx.stroke(); }
  // window top-right, cool light shaft
  const WX = 806 - cx, WY = 140 + cy;
  ctx.fillStyle = rgba(PAL.frame, .97); ctx.fillRect(WX - 12, WY - 12, 216, 296);
  const wg = ctx.createLinearGradient(WX, WY, WX, WY + 272);
  wg.addColorStop(0, 'rgba(150,175,205,0.95)'); wg.addColorStop(1, 'rgba(90,115,150,0.95)');
  ctx.fillStyle = wg; ctx.fillRect(WX, WY, 192, 272);
  ctx.strokeStyle = rgba(PAL.frame, .97); ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(WX + 96, WY); ctx.lineTo(WX + 96, WY + 272); ctx.moveTo(WX, WY + 136); ctx.lineTo(WX + 192, WY + 136); ctx.stroke();
  const sg = ctx.createLinearGradient(900, 300, 420, 1400);
  sg.addColorStop(0, 'rgba(190,210,235,0.20)'); sg.addColorStop(1, 'rgba(190,210,235,0)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.moveTo(806 - cx, 420 + cy); ctx.lineTo(998 - cx, 420 + cy); ctx.lineTo(640 - cx, 1500 + cy); ctx.lineTo(300 - cx, 1500 + cy); ctx.closePath(); ctx.fill();
  // pegboard with tool silhouettes, left wall (main layer)
  ctx.fillStyle = 'rgba(70,56,42,0.95)'; ctx.fillRect(56 - cx, 470 + cy, 252, 560);
  withSeed(501, () => {
    ctx.fillStyle = 'rgba(30,22,14,0.6)';
    for (let r = 0; r < 12; r++) for (let c = 0; c < 6; c++) { ctx.beginPath(); ctx.arc(84 + c * 42 - cx, 500 + r * 44 + cy, 3.4, 0, 7); ctx.fill(); }
  });
  ctx.fillStyle = rgba(PAL.steelDark, .95); ctx.strokeStyle = rgba(PAL.steelDark, .95); ctx.lineCap = 'round';
  // hand saw
  ctx.beginPath();
  ctx.moveTo(84 - cx, 560 + cy); ctx.lineTo(262 - cx, 560 + cy); ctx.lineTo(246 - cx, 612 + cy); ctx.lineTo(84 - cx, 612 + cy);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.handle, .97); ctx.fillRect(84 - cx, 548 + cy, 44, 76);
  // hammers + wrench + square
  const hammer = (x, y, s) => {
    ctx.strokeStyle = rgba(PAL.handle, .97); ctx.lineWidth = 13 * s;
    ctx.beginPath(); ctx.moveTo(x - cx, y + cy); ctx.lineTo(x - cx, y + 130 * s + cy); ctx.stroke();
    ctx.fillStyle = rgba(PAL.steel, .95); ctx.fillRect(x - 34 * s - cx, y - 20 * s + cy, 68 * s, 34 * s);
  };
  hammer(130, 700, 1); hammer(216, 716, .82);
  ctx.strokeStyle = rgba(PAL.steel, .92); ctx.lineWidth = 11;
  ctx.beginPath(); ctx.moveTo(268 - cx, 700 + cy); ctx.lineTo(268 - cx, 812 + cy); ctx.stroke();
  ctx.beginPath(); ctx.arc(268 - cx, 688 + cy, 17, .6, 5.4); ctx.stroke();
  ctx.strokeStyle = rgba(PAL.handle, .95); ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(96 - cx, 900 + cy); ctx.lineTo(96 - cx, 1010 + cy); ctx.lineTo(196 - cx, 1010 + cy); ctx.stroke();
  // hanging lantern, ember glow
  const flick = .92 + .08 * Math.sin(t * 9.7) * Math.sin(t * 5.3);
  const lg = ctx.createRadialGradient(430 - cx, 330 + cy, 16, 430 - cx, 330 + cy, 520);
  lg.addColorStop(0, `rgba(255,170,80,${.30 * flick})`); lg.addColorStop(1, 'rgba(255,170,80,0)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = rgba(PAL.frame, .97); ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(430 - cx, 0); ctx.lineTo(430 - cx, 268 + cy); ctx.stroke();
  ctx.fillStyle = rgba(PAL.frame, .97); ctx.fillRect(396 - cx, 268 + cy, 68, 14);
  ctx.fillStyle = `rgba(255,201,106,${.92 * flick})`;
  ctx.beginPath(); ctx.roundRect(402 - cx, 282 + cy, 56, 84, 10); ctx.fill();
  ctx.fillStyle = rgba(PAL.ember, .95);
  ctx.beginPath(); ctx.ellipse(430 - cx, 336 + cy, 13, 22 + Math.sin(t * 8) * 3, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.frame, .97); ctx.fillRect(396 - cx, 366 + cy, 68, 13);
  // workbench right with logs + oil can
  ctx.fillStyle = rgba(PAL.bench, .97); ctx.fillRect(700 - cx, 1330 + cy, 380, 34);
  ctx.fillRect(724 - cx, 1364 + cy, 30, 220); ctx.fillRect(1010 - cx, 1364 + cy, 30, 220);
  ctx.fillStyle = rgba(PAL.benchTop, .97); ctx.fillRect(700 - cx, 1330 + cy, 380, 12);
  const logAt = (x, y, r) => {
    ctx.fillStyle = rgba(PAL.log, .97); ctx.beginPath(); ctx.arc(x - cx, y + cy, r, 0, 7); ctx.fill();
    ctx.fillStyle = rgba(PAL.logEnd, .97); ctx.beginPath(); ctx.arc(x - cx, y + cy, r * .78, 0, 7); ctx.fill();
    ctx.strokeStyle = rgba(PAL.log, .8); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x - cx, y + cy, r * .5, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.arc(x - cx, y + cy, r * .26, 0, 7); ctx.stroke();
  };
  logAt(790, 1286, 46); logAt(884, 1286, 46); logAt(837, 1210, 44);
  ctx.fillStyle = rgba(PAL.steelDark, .95);
  ctx.beginPath(); ctx.roundRect(978 - cx, 1246 + cy, 44, 84, 8); ctx.fill();
  ctx.beginPath(); ctx.moveTo(1000 - cx, 1246 + cy); ctx.lineTo(1030 - cx, 1196 + cy); ctx.lineTo(1040 - cx, 1204 + cy); ctx.lineTo(1014 - cx, 1252 + cy); ctx.closePath(); ctx.fill();
  // split firewood pile bottom-left
  for (const [x, y, a] of [[150, 1620, .2], [250, 1650, -.15], [190, 1560, .4], [330, 1620, .1]]) {
    ctx.save(); ctx.translate(x - cx, y + cy); ctx.rotate(a);
    ctx.fillStyle = rgba(PAL.log, .97); ctx.beginPath(); ctx.roundRect(-86, -24, 172, 48, 20); ctx.fill();
    ctx.fillStyle = rgba(PAL.logEnd, .97); ctx.beginPath(); ctx.ellipse(82, 0, 15, 23, 0, 0, 7); ctx.fill();
    ctx.restore();
  }
  for (const d of DUST) {
    ctx.globalAlpha = .14 + .22 * Math.abs(Math.sin(t * .7 + d.ph));
    ctx.fillStyle = rgba(PAL.lamp, .9);
    ctx.beginPath(); ctx.arc(d.x + Math.sin(t * .5 + d.ph) * 14 - cx, d.y + cy, d.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function drawGrindstone(t, cx, cy) {
  const GX = 500 - cx, GY = 1090 + cy, R = 272;
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath(); ctx.ellipse(GX, 1568 + cy, 300, 34, 0, 0, 7); ctx.fill();
  // wooden frame + treadle
  ctx.strokeStyle = rgba(PAL.frame, .98); ctx.lineCap = 'round'; ctx.lineWidth = 34;
  ctx.beginPath(); ctx.moveTo(GX - 190, 1560 + cy); ctx.lineTo(GX - 40, GY + 60); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(GX + 200, 1560 + cy); ctx.lineTo(GX + 50, GY + 60); ctx.stroke();
  ctx.lineWidth = 22;
  ctx.beginPath(); ctx.moveTo(GX - 230, 1560 + cy); ctx.lineTo(GX + 240, 1560 + cy); ctx.stroke();
  const tread = Math.sin(t * 3.4) * 16;
  ctx.strokeStyle = rgba(PAL.benchTop, .97); ctx.lineWidth = 18;
  ctx.beginPath(); ctx.moveTo(GX - 120, 1506 + tread + cy); ctx.lineTo(GX + 150, 1506 - tread + cy); ctx.stroke();
  // water trough under the stone
  ctx.fillStyle = rgba(PAL.bench, .97);
  ctx.beginPath(); ctx.roundRect(GX - 240, 1408 + cy, 480, 96, 14); ctx.fill();
  ctx.fillStyle = 'rgba(110,160,185,0.85)';
  ctx.beginPath(); ctx.ellipse(GX, 1416 + cy, 216, 20, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(220,240,250,0.6)'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    const w = 60 + i * 52 + Math.sin(t * 3 + i * 2) * 10;
    ctx.beginPath(); ctx.ellipse(GX, 1416 + cy, w, 8 + i * 4, 0, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  }
  // THE STONE — turning, already at speed at t=0
  const sg = ctx.createRadialGradient(GX - 70, GY - 80, 40, GX, GY, R);
  sg.addColorStop(0, rgba(PAL.stoneHi, .98)); sg.addColorStop(.7, rgba(PAL.stone, .98)); sg.addColorStop(1, rgba(PAL.stoneDark, .98));
  ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(GX, GY, R, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.stoneDark, .8); ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(GX, GY, R - 4, 0, 7); ctx.stroke();
  // rotation marks + speckle arcs
  const rot = t * 2.6;
  ctx.strokeStyle = 'rgba(70,72,76,0.55)'; ctx.lineWidth = 9;
  for (let k = 0; k < 5; k++) {
    const a = rot + k * Math.PI * 2 / 5;
    ctx.beginPath(); ctx.arc(GX, GY, R * .72, a, a + .7); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(240,244,248,0.35)'; ctx.lineWidth = 5;
  for (let k = 0; k < 4; k++) {
    const a = rot * 1.0 + k * Math.PI / 2 + .5;
    ctx.beginPath(); ctx.arc(GX, GY, R * .45, a, a + .9); ctx.stroke();
  }
  withSeed(502, () => {
    ctx.fillStyle = 'rgba(60,62,66,0.5)';
    for (let i = 0; i < 40; i++) { const a = rnd(0, 6.28), r = rnd(40, R - 22); ctx.beginPath(); ctx.arc(GX + Math.cos(a) * r, GY + Math.sin(a) * r, rnd(1.6, 3.4), 0, 7); ctx.fill(); }
  });
  // hub + axle
  ctx.fillStyle = rgba(PAL.frame, .98); ctx.beginPath(); ctx.arc(GX, GY, 44, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.steelDark, .98); ctx.beginPath(); ctx.arc(GX, GY, 19, 0, 7); ctx.fill();
  // wet sheen where blade meets stone
  const contactA = -0.72;
  const cX = GX + Math.cos(contactA) * R, cY = GY + Math.sin(contactA) * R;
  const cg = ctx.createRadialGradient(cX, cY, 4, cX, cY, 150);
  cg.addColorStop(0, 'rgba(255,190,90,0.55)'); cg.addColorStop(1, 'rgba(255,190,90,0)');
  ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cX, cY, 150, 0, 7); ctx.fill();
  // SPARKS streaming off the contact point, from the first frame
  ctx.lineCap = 'round';
  for (const s of SPARKS) {
    const life = ((t / s.life + s.ph) % 1);
    const d = s.sp * life * s.life;
    const ang = contactA + 1.85 + s.ang; // tangential spray, down-right
    const x = cX + Math.cos(ang) * d;
    const y = cY + Math.sin(ang) * d + 340 * (life * s.life) ** 2;
    const a = (1 - life) * .95;
    ctx.strokeStyle = life < .35 ? `rgba(255,233,168,${a})` : `rgba(255,150,60,${a})`;
    ctx.lineWidth = s.r;
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.lineTo(x - Math.cos(ang) * 26 * (1 - life * .5), y - Math.sin(ang) * 26 * (1 - life * .5) - 6);
    ctx.stroke();
  }
  // THE AXE held to the stone, edge brightening as it sharpens
  const sharp = ss(seg(t, 4, 52));
  const bob = Math.sin(t * 2.2) * 5;
  ctx.save(); ctx.translate(cX, cY + bob); ctx.rotate(-.62);
  // handle going up-right out of frame-ish
  const hg = ctx.createLinearGradient(0, 0, 560, 0);
  hg.addColorStop(0, rgba(PAL.handleDark, .98)); hg.addColorStop(1, rgba(PAL.handle, .98));
  ctx.fillStyle = hg;
  ctx.beginPath(); ctx.roundRect(26, -17, 540, 34, 16); ctx.fill();
  // axe head: wedge with poll
  ctx.fillStyle = rgba(PAL.steelDark, .98);
  ctx.beginPath();
  ctx.moveTo(-6, -66); ctx.lineTo(96, -40); ctx.lineTo(96, 40); ctx.lineTo(-6, 66);
  ctx.quadraticCurveTo(-34, 0, -6, -66); ctx.closePath(); ctx.fill();
  const bg2 = ctx.createLinearGradient(-40, 0, 96, 0);
  bg2.addColorStop(0, rgba(PAL.steel, .98)); bg2.addColorStop(1, rgba(PAL.steelDark, .98));
  ctx.fillStyle = bg2;
  ctx.beginPath();
  ctx.moveTo(-30, -58); ctx.lineTo(30, -46); ctx.lineTo(30, 46); ctx.lineTo(-30, 58);
  ctx.quadraticCurveTo(-52, 0, -30, -58); ctx.closePath(); ctx.fill();
  // the brightening edge
  ctx.strokeStyle = `rgba(244,247,250,${.45 + .55 * sharp})`; ctx.lineWidth = 5 + 4 * sharp;
  ctx.beginPath(); ctx.moveTo(-30, -58); ctx.quadraticCurveTo(-52, 0, -30, 58); ctx.stroke();
  if (sharp > .55) {
    ctx.globalAlpha = (sharp - .55) * 1.6 * (.6 + .4 * Math.sin(t * 5));
    star(-46, -30, 26, PAL.edge, .95);
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  // hands gripping the handle
  const handAt = (hx, hy) => {
    ctx.strokeStyle = rgba(PAL.sleeve, .97); ctx.lineWidth = 54; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(hx + 210, hy - 130); ctx.quadraticCurveTo(hx + 110, hy - 60, hx + 30, hy - 8); ctx.stroke();
    ctx.fillStyle = rgba(PAL.skin, .98);
    ctx.beginPath(); ctx.ellipse(hx, hy, 44, 34, -.62, 0, 7); ctx.fill();
    ctx.strokeStyle = rgba('#7d5434', .95); ctx.lineWidth = 12;
    for (let f = 0; f < 4; f++) {
      ctx.beginPath();
      ctx.moveTo(hx - 26 + f * 15, hy - 26);
      ctx.quadraticCurveTo(hx - 34 + f * 15, hy + 8, hx - 18 + f * 15, hy + 26);
      ctx.stroke();
    }
  };
  handAt(cX + 268, cY - 196 + bob);
  handAt(cX + 408, cY - 296 + bob);
}
function star(x, y, r, col, a) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = rgba(col, a);
  ctx.beginPath();
  for (let k = 0; k < 8; k++) {
    const ang = k * Math.PI / 4, rr = k % 2 ? r * .32 : r;
    k ? ctx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr) : ctx.moveTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
  }
  ctx.closePath(); ctx.fill(); ctx.restore();
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawWorkshop(t, cx, cy);
  drawGrindstone(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 640 - cx, 880 + cy, 730, 720, 'dull axe, bruised hands', { size: 32 });
  note(t, 20.0, 26.0, 380 - cx, 960 + cy, 110, 1120, 'sharpening is not quitting', { size: 32 });
  note(t, 32.0, 38.0, 660 - cx, 830 + cy, 740, 700, 'hone your edge', { size: 32 });
  note(t, 38.0, 45.0, 620 - cx, 900 + cy, 700, 760, 'one clean stroke', { size: 32 });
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
